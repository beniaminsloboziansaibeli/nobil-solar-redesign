#!/usr/bin/env python3
"""Inventory of the extracted media library (_backup/uploads) joined with the WP database.

Writes _backup/uploads/_inventory.json: per file → attachment id, title, alt, where it is used, md5 duplicates, size.
"""
import collections
import hashlib
import json
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPLOADS = f"{ROOT}/_backup/uploads"
SQL = f"{ROOT}/_backup/db5019092288_hosting-data_io.sql"
THEME = f"{ROOT}/_backup/old-theme-nobil"

STR = re.compile(r"'((?:[^'\\]|\\.|'')*)'", re.S)
ESC = re.compile(r"\\(.)|''", re.S)
ESC_MAP = {"n": "\n", "r": "\r", "t": "\t", "0": "\0", "Z": "\x1a"}


def unescape(s):
    return ESC.sub(lambda m: "'" if m.group(1) is None else ESC_MAP.get(m.group(1), m.group(1)), s)


def rows(sql, table):
    """Yield dicts for every row of `INSERT INTO `table` (cols) VALUES (...),(...);` statements."""
    head = re.compile(r"INSERT INTO `%s` \(([^)]*)\) VALUES\s*" % re.escape(table))
    for m in head.finditer(sql):
        cols = [c.strip().strip("`") for c in m.group(1).split(",")]
        i = m.end()
        while True:
            while sql[i] in " \n\r\t,":
                i += 1
            if sql[i] == ";":
                break
            assert sql[i] == "(", sql[i - 50 : i + 50]
            i += 1
            row = []
            while True:
                while sql[i] in " \n\r\t":
                    i += 1
                if sql[i] == "'":
                    sm = STR.match(sql, i)
                    row.append(unescape(sm.group(1)))
                    i = sm.end()
                else:
                    j = i
                    while sql[j] not in ",)":
                        j += 1
                    tok = sql[i:j].strip()
                    row.append(None if tok == "NULL" else tok)
                    i = j
                while sql[i] in " \n\r\t":
                    i += 1
                if sql[i] == ",":
                    i += 1
                    continue
                i += 1  # ')'
                break
            yield dict(zip(cols, row))


def dims(path):
    if path.endswith(".svg"):
        head = open(path, "rb").read(4000).decode("utf8", "replace")
        w = re.search(r'\bwidth="([\d.]+)', head)
        h = re.search(r'\bheight="([\d.]+)', head)
        vb = re.search(r'viewBox="[\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)', head)
        if w and h:
            return [round(float(w.group(1))), round(float(h.group(1)))]
        if vb:
            return [round(float(vb.group(1))), round(float(vb.group(2)))]
        return None
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True).stdout
    w = re.search(r"pixelWidth: (\d+)", out)
    h = re.search(r"pixelHeight: (\d+)", out)
    return [int(w.group(1)), int(h.group(1))] if w and h else None


def main():
    sql = open(SQL, encoding="utf8", errors="replace").read()
    posts = {r["ID"]: r for r in rows(sql, "wp_posts")}
    meta = list(rows(sql, "wp_postmeta"))
    options = {r["option_name"]: r["option_value"] for r in rows(sql, "wp_options")}

    # Attachments
    att = {pid: p for pid, p in posts.items() if p["post_type"] == "attachment"}
    by_post = collections.defaultdict(dict)
    for r in meta:
        by_post[r["post_id"]][r["meta_key"]] = r["meta_value"]
    file_to_id = {}
    for pid in att:
        f = by_post[pid].get("_wp_attached_file")
        if f:
            file_to_id[f] = pid

    # ACF field key → type (image / gallery / file …)
    field_type = {}
    for p in posts.values():
        if p["post_type"] == "acf-field":
            t = re.search(r's:4:"type";s:\d+:"(\w+)"', p["post_content"] or "")
            field_type[p["post_name"]] = t.group(1) if t else "?"
    media_types = {"image", "gallery", "file"}

    def label(pid):
        p = posts.get(pid)
        if not p:
            return f"post {pid}"
        return f'{p["post_title"] or p["post_name"]} ({p["post_type"]}, {p["post_status"]})'

    uses = collections.defaultdict(set)

    def add_ids(value, where):
        for v in re.findall(r'(?:^|"|:)(\d+)(?:"|;|$)', value or "") if value and not value.isdigit() else [value]:
            if v in att:
                uses[v].add(where)

    # ACF values on posts (sibling meta `_key` holds the field key)
    for pid, m in by_post.items():
        p = posts.get(pid)
        if not p or p["post_type"] in ("revision", "attachment"):
            continue
        for k, v in m.items():
            if k.startswith("_"):
                if k == "_thumbnail_id":
                    add_ids(v, f"{label(pid)} → featured image")
                continue
            if field_type.get(m.get("_" + k, "")) in media_types:
                add_ids(v, f"{label(pid)} → {k}")
    # ACF options page
    for k, v in options.items():
        if k.startswith("options_") and field_type.get(options.get("_" + k, "")) in media_types:
            add_ids(v, f"Theme settings → {k[8:]}")
    if options.get("site_icon") in att:
        uses[options["site_icon"]].add("Site icon")

    # URLs in post content (classic editor, blog) and hard-coded in the old theme
    url = re.compile(r"uploads/(\d{4}/\d{2}/[^\"'\s)<>?]+?)(?:-\d+x\d+)?\.(png|jpe?g|svg|webp|gif)", re.I)
    for pid, p in posts.items():
        if p["post_type"] in ("revision", "attachment") or not p["post_content"]:
            continue
        for m in url.finditer(p["post_content"]):
            f = f"{m.group(1)}.{m.group(2)}"
            if f in file_to_id:
                uses[file_to_id[f]].add(f"{label(pid)} → content")
    for dirpath, _, files in os.walk(THEME):
        for fn in files:
            if fn.endswith((".php", ".js", ".css", ".json")):
                text = open(os.path.join(dirpath, fn), encoding="utf8", errors="replace").read()
                for m in url.finditer(text):
                    f = f"{m.group(1)}.{m.group(2)}"
                    if f in file_to_id:
                        uses[file_to_id[f]].add(f"old theme → {fn}")

    # Files on disk
    out, by_md5 = [], collections.defaultdict(list)
    paths = sorted(
        os.path.relpath(os.path.join(d, f), UPLOADS)
        for d, _, fs in os.walk(UPLOADS)
        for f in fs
        if re.match(r"\d{4}/", os.path.relpath(os.path.join(d, f), UPLOADS))
    )
    for n, rel in enumerate(paths, 1):
        full = os.path.join(UPLOADS, rel)
        data = open(full, "rb").read()
        md5 = hashlib.md5(data).hexdigest()
        pid = file_to_id.get(rel)
        p = att.get(pid, {})
        item = {
            "n": n,
            "path": rel,
            "kb": round(len(data) / 1024),
            "dims": dims(full),
            "id": int(pid) if pid else None,
            "title": p.get("post_title"),
            "alt": by_post[pid].get("_wp_attachment_image_alt") if pid else None,
            "caption": p.get("post_excerpt") or None,
            "parent": label(p["post_parent"]) if p.get("post_parent") not in (None, "0") else None,
            "uses": sorted(uses.get(pid, [])),
            "md5": md5,
        }
        by_md5[md5].append(n)
        out.append(item)
    for item in out:
        same = [x for x in by_md5[item["md5"]] if x != item["n"]]
        item["duplicates"] = same
        del item["md5"]

    json.dump(out, open(os.path.join(UPLOADS, "_inventory.json"), "w"), ensure_ascii=False, indent=1)
    in_db = sum(1 for i in out if i["id"])
    used = sum(1 for i in out if i["uses"])
    dup = sum(1 for i in out if i["duplicates"])
    print(f"{len(out)} files · {in_db} in DB · {used} used somewhere · {dup} with byte-identical duplicates")
    print(f"attachments in DB without file: {len(att) - in_db}")
    print("ACF media fields:", sorted({t for t in field_type.values()}))


main()
