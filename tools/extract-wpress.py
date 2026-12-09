#!/usr/bin/env python3
"""Extract files from an All-in-One WP Migration (.wpress) archive.

Usage: python3 tools/extract-wpress.py <archive.wpress> <out_dir> [path_prefix_filter]
Example: python3 tools/extract-wpress.py _backup/nobil-*.wpress _backup/wp-content uploads
"""
import os
import sys

HEADER = 4377  # name(255) + size(14) + mtime(12) + prefix(4096)


def main():
    archive, out = sys.argv[1], sys.argv[2]
    only = sys.argv[3] if len(sys.argv) > 3 else ""
    count = 0
    with open(archive, "rb") as f:
        while True:
            h = f.read(HEADER)
            if len(h) < HEADER or h == b"\0" * HEADER:
                break
            name = h[:255].split(b"\0")[0].decode("utf8", "replace")
            size = int(h[255:269].split(b"\0")[0] or 0)
            prefix = h[281:].split(b"\0")[0].decode("utf8", "replace")
            rel = os.path.normpath(os.path.join(prefix, name))
            if "@eaDir" in rel or rel.startswith("..") or not rel.startswith(only):
                f.seek(size, 1)
                continue
            dest = os.path.join(out, rel)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            with open(dest, "wb") as o:
                o.write(f.read(size))
            count += 1
    print(f"Extracted {count} files to {out}")


if __name__ == "__main__":
    main()
