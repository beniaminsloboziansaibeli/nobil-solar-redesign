#!/usr/bin/env python3
"""FAQ of a live service page → tools/proto/data/faq-<slug>.json (task 3.10; same shape as faq-photovoltaik.json).
Usage: python3 tools/faq-extract.py <slug> [<slug> …]   (reads docs/content/<slug>.md from tools/extract-page-text.py)
Questions = list lines ending with „?"; a list line without „?" directly followed by a question = category (skipped)."""
import json
import os
import sys

ROOT = os.path.join(os.path.dirname(__file__), '..')
for slug in sys.argv[1:]:
    lines = open(os.path.join(ROOT, 'docs/content', f'{slug}.md'), encoding='utf-8').read().split('\n')
    start = next(i for i, l in enumerate(lines) if l.startswith('## Häufig gestellte Fragen'))
    body = []
    for l in lines[start + 1:]:
        if l.startswith('## ') or l.startswith('Feld:'):
            break
        if l.strip():
            body.append(l.rstrip())
    items, cur = [], None
    for i, l in enumerate(body):
        is_q = l.startswith('- ') and l.endswith('?')
        nxt = body[i + 1] if i + 1 < len(body) else ''
        is_cat = l.startswith('- ') and not l.endswith('?') and nxt.startswith('- ') and nxt.endswith('?') and (cur is None or len(cur['a']) > 0)
        if is_q:
            cur = {'page': slug, 'q': l[2:].strip(), 'a': []}
            items.append(cur)
        elif is_cat:
            continue
        elif cur is not None:
            cur['a'].append(l.strip())
    out = os.path.join(ROOT, 'tools/proto/data', f'faq-{slug}.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=1)
    print(slug, len(items), 'questions')
