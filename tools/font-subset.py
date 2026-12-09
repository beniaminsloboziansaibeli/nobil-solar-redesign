#!/usr/bin/env python3
"""Rebuild the self-hosted Geist subset (src/assets/fonts/geist-{300,400,500}.woff2) from the full Geist WOFF2 files.

Usage:  python3 tools/font-subset.py [full-font-dir]      (default: presentation/fonts — full Geist 1.800, OFL)
Needs:  fonttools + brotli (pip install fonttools brotli), e.g. in a throwaway venv.

Glyphs = the original latin subset (Basic Latin, Latin-1, „ “ ‚ ‘ – — … € etc.) + the symbols the site uses
(task 3b.4: ← → ≤ ≥ ≈ ₂). U+2011 (non-breaking hyphen, „N‑Typ") has no glyph in Geist → mapped to the hyphen glyph.
Run `python3 tools/font-subset.py --check` to list characters on the prototype pages that the subset still lacks.
"""
import glob
import html
import re
import sys
import unicodedata

from fontTools import subset
from fontTools.ttLib import TTFont

OUT = 'src/assets/fonts'
WEIGHTS = (300, 400, 500)
FEATURES = ['ccmp', 'locl', 'liga', 'kern', 'mark', 'mkmk', 'tnum', 'pnum', 'frac', 'numr', 'dnom']
# = the original 225-character subset (2026-10-05): Basic Latin, Latin-1 (without the soft hyphen), quotes, dashes, …, €, ™, ↑ ↓
BASE = [*range(0x20, 0x7F), *(u for u in range(0xA0, 0x100) if u != 0xAD), 0x102, 0x131, 0x152, 0x153, 0x2BC, 0x2C6,
        0x2DA, 0x2DC, 0x300, 0x301, 0x303, 0x304, 0x308, 0x309, 0x323, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C,
        0x201D, 0x201E, 0x2022, 0x2026, 0x2032, 0x2033, 0x2039, 0x203A, 0x2044, 0x20AC, 0x2122, 0x2191, 0x2193, 0x2212]
EXTRA = [0x2190, 0x2192, 0x2264, 0x2265, 0x2248, 0x2082]
ALIASES = {0x2011: 0x2D}  # non-breaking hyphen → hyphen glyph
IGNORABLE = {0xAD, 0x200B, 0x200C, 0x200D, 0x2060, 0xFEFF}  # invisible, no glyph needed


def build(src_dir):
    for w in WEIGHTS:
        font = TTFont(f'{src_dir}/geist-{w}.woff2')
        cmap = font.getBestCmap()
        opts = subset.Options()
        opts.flavor = 'woff2'
        opts.layout_features = FEATURES
        opts.hinting = False  # like the original subset (no fpgm/cvt)
        opts.desubroutinize = True
        opts.name_IDs = ['*']
        opts.notdef_outline = True
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=[u for u in BASE + EXTRA if u in cmap])
        sub.subset(font)
        for table in font['cmap'].tables:
            if table.isUnicode():
                for alias, target in ALIASES.items():
                    table.cmap[alias] = table.cmap[target]
        path = f'{OUT}/geist-{w}.woff2'
        font.save(path)
        print(path, len(font.getBestCmap()), 'chars')


def check():
    have = set(TTFont(f'{OUT}/geist-400.woff2').getBestCmap()) | IGNORABLE
    pages = [f for f in glob.glob('prototype/**/*.html', recursive=True) if '-kombi' not in f]
    missing = {}
    for f in pages:
        t = re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>|<!--.*?-->|<meta[^>]*>', '', open(f).read(), flags=re.S)
        text = re.sub(r'<[^>]+>', ' ', t) + ' '.join(re.findall(r'(?:alt|aria-label|title|placeholder)="([^"]*)"', t))
        for c in html.unescape(text):
            if ord(c) > 32 and ord(c) not in have:
                missing.setdefault(c, set()).add(f)
    for c, fs in sorted(missing.items()):
        print(f'U+{ord(c):04X} {c} {unicodedata.name(c, "?")} — {len(fs)} page(s), e.g. {sorted(fs)[0]}')
    print('missing:', len(missing))


if __name__ == '__main__':
    check() if '--check' in sys.argv else build(sys.argv[1] if len(sys.argv) > 1 else 'presentation/fonts')
