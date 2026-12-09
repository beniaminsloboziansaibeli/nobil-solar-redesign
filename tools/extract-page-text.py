#!/usr/bin/env python3
"""Extract the German copy of live pages into Markdown (one file per page) — source text for the prototype.

Usage: python3 tools/extract-page-text.py <out_dir> <url> [<url> …]
Keeps headings, paragraphs, list items, buttons/links with button classes, image alt texts; skips header/footer/nav,
scripts, styles, forms' hidden fields and cookie banners. Read-only (plain GET).
"""
import html.parser
import os
import re
import sys
import urllib.request

SKIP = {"script", "style", "noscript", "svg", "template", "iframe", "header", "footer", "nav"}
BLOCK = {"h1": "# ", "h2": "## ", "h3": "### ", "h4": "#### ", "h5": "##### ", "p": "", "li": "- ", "blockquote": "> ",
         "summary": "**Q:** ", "dt": "**Q:** ", "dd": "", "figcaption": "_", "td": "| ", "th": "| ", "label": "Label: "}
VOID = {"img", "input", "br", "hr", "meta", "link", "source", "area", "col", "embed", "param", "track", "wbr"}


class Extractor(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.skip, self.lines, self.buf, self.block = [], 0, [], [], None
        self.meta = {}
        self.in_title = False

    def flush(self):
        text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        if text and self.block is not None:
            prefix = BLOCK.get(self.block, "")
            line = prefix + text + ("_" if self.block == "figcaption" else "")
            if not self.lines or self.lines[-1] != line:
                self.lines.append(line)
        self.buf, self.block = [], None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get("class") or "") + " " + (a.get("id") or "")
        if tag == "title" and "title" not in self.meta and not self.skip:
            self.in_title = True
        if tag == "meta" and a.get("name") in ("description", "robots"):
            self.meta[a["name"]] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.meta["canonical"] = a.get("href", "")
        if tag in VOID:
            if tag == "img" and not self.skip and a.get("alt"):
                self.lines.append(f"![{a['alt'].strip()}]")
            if tag == "input" and not self.skip and a.get("placeholder") and a.get("type") != "hidden":
                self.lines.append(f"Feld: {a['placeholder'].strip()}")
            if tag == "br":
                self.buf.append(" ")
            return
        hidden = tag in SKIP or re.search(r"cookie|whatsapp|grecaptcha|screen-reader", cls, re.I)
        self.stack.append((tag, bool(hidden)))
        if hidden:
            self.skip += 1
            return
        if self.skip:
            return
        if tag in BLOCK:
            self.flush()
            self.block = tag
        elif (tag in ("a", "button") and re.search(r"btn|button", cls, re.I)) and self.block is None:
            self.flush()
            self.block = "btn"

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag in VOID:
            return
        while self.stack:
            t, hidden = self.stack.pop()
            if hidden:
                self.skip -= 1
            if t == tag:
                break
        if not self.skip and (tag in BLOCK or tag in ("a", "button")) and self.block in (tag, "btn"):
            if self.block == "btn":
                text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
                if text:
                    self.lines.append(f"[Button: {text}]")
                self.buf, self.block = [], None
            else:
                self.flush()

    def handle_data(self, data):
        if self.in_title:
            self.meta["title"] = self.meta.get("title", "") + data
        elif not self.skip and self.block is not None:
            self.buf.append(data)


def main():
    out, urls = sys.argv[1], sys.argv[2:]
    os.makedirs(out, exist_ok=True)
    for url in urls:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (content inventory)"})
        with urllib.request.urlopen(req, timeout=30) as r:
            status, page = r.status, r.read().decode("utf8", "replace")
        p = Extractor()
        p.feed(page)
        p.flush()
        slug = url.rstrip("/").split("/")[-1] if url.rstrip("/").count("/") > 2 else "home"
        if "/blog/" in url and slug != "blog":
            slug = "blog-" + slug
        m = p.meta
        head = [f"<!-- source: {url} · HTTP {status} · extracted by tools/extract-page-text.py -->",
                f"**Title:** {m.get('title', '').strip()}  ", f"**Description:** {m.get('description', '')}  ",
                f"**Canonical:** {m.get('canonical', '')} · **Robots:** {m.get('robots', '')}", ""]
        with open(os.path.join(out, f"{slug}.md"), "w") as f:
            f.write("\n".join(head + p.lines) + "\n")
        print(f"{slug}.md  {len(p.lines)} lines")


if __name__ == "__main__":
    main()
