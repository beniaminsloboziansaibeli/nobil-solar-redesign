#!/usr/bin/env python3
"""Clean the live blog articles into semantic HTML for the prototype (task 3.6) — and as the plan for the WP migration (4.6).

Usage: python3 tools/blog-import.py <dir-with-saved-live-article-html> [out-dir]
  The input files are the live pages saved as <slug>.html (curl https://nobil-solar.de/blog/<slug>/ -o <slug>.html).
  Output: one JSON per article in tools/proto/data/blog/ (meta + body HTML).

What it does to the article body (the editors wrote everything with inline styles in the Classic Editor):
  - drops every style/class attribute, colours, empty paragraphs, <hr>, comments, images (AI pictures — DESIGN §6b-6)
  - boxes become semantic components: „Kurz gesagt" → .callout--answer · labelled / coloured boxes → .callout ·
    „Quellen…" box → .sources · closing Nobil box (h3 + service link) → .callout--cta · blockquote → .pullquote
  - the hand-made in-article table of contents is dropped (the page builds its own from the h2)
  - tables get a scrollable wrapper (role=region, keyboard focusable) · h2 get ids for the table of contents
  - absolute nobil-solar.de links become root-relative · CleanTalk-obfuscated e-mail → info@example.com
"""
import html
import json
import math
import os
import re
import sys
from html.parser import HTMLParser

SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), 'proto/data/blog')
os.makedirs(OUT, exist_ok=True)

KEEP = {'p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'a', 'strong', 'em', 'br',
        'blockquote', 'sup', 'sub', 'div'}
DROP_WITH_CONTENT = {'script', 'style', 'svg', 'img', 'figure', 'noscript'}
VOID = {'br', 'hr', 'img'}
CATEGORY = [('klimaanlage', 'Klimaanlage', '/klimaange/'), ('speicher', 'Stromspeicher', '/stromspeicher/'),
            ('waermepumpe', 'Wärmepumpe', '/warmepumpen/'), ('', 'Photovoltaik', '/photovoltaik/')]
MONTHS = 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split()


class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs or {}), parent, []

    def text(self):
        return ''.join(c if isinstance(c, str) else c.text() for c in self.children)


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.cur = Node('root')
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if self.skip or tag in DROP_WITH_CONTENT:
            if tag not in VOID:
                self.skip += 1
            return
        node = Node(tag, attrs, self.cur)
        self.cur.children.append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        if not self.skip and tag not in DROP_WITH_CONTENT:
            self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if self.skip:
            if tag not in VOID:
                self.skip -= 1
            return
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        if not self.skip:
            self.cur.children.append(data)


def slugify(t):
    t = t.lower().translate(str.maketrans({'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}))
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return t if len(t) <= 60 else t[:60].rsplit('-', 1)[0]


def esc(t):
    return html.escape(t, quote=False)


def first_text(node):
    return re.sub(r'\s+', ' ', node.text()).strip()


def is_label(node):  # <span style="font-weight: bold; font-size: 13px; text-transform: uppercase">Tipp</span>
    return isinstance(node, Node) and node.tag == 'span' and 'uppercase' in node.attrs.get('style', '')


class Writer:
    def __init__(self):
        self.ids = set()
        self.toc = []
        self.tables = 0  # numbered labels: one landmark name per table (5.2 axe landmark-unique)

    def kids(self, node):
        return ''.join(self.render(c) for c in node.children)

    def render(self, n):
        if isinstance(n, str):
            return esc(n)
        tag, a, style = n.tag, n.attrs, n.attrs.get('style', '')
        cls = a.get('class', '') or ''
        if 'apbct-email-encoder' in cls:
            return 'info@example.com'
        if tag == 'a':
            href = a.get('href', '')
            if href.startswith('mailto:') or 'apbct' in (a.get('title') or '') or 'cleantalk' in href:
                return '<a href="mailto:info@example.com">info@example.com</a>'
            href = re.sub(r'^https?://(www\.)?nobil-solar\.de', '', href) or '/'
            ext = href.startswith('http')
            return f'<a href="{html.escape(href)}"{" rel=\"noopener\"" if ext else ""}>{self.kids(n)}</a>'
        if tag in ('h2', 'h3', 'h4'):
            text = first_text(n)
            if not text:
                return ''
            if tag == 'h2':
                base = slugify(text) or 'abschnitt'
                hid, i = base, 2
                while hid in self.ids:
                    hid, i = f'{base}-{i}', i + 1
                self.ids.add(hid)
                self.toc.append((hid, text))
                return f'<h2 id="{hid}">{self.inline(n)}</h2>'
            return f'<{tag}>{self.inline(n)}</{tag}>'
        if tag == 'table':
            self.tables += 1
            return f'<div class="table-wrap" role="region" aria-label="Tabelle {self.tables}" tabindex="0"><table>{self.kids(n)}</table></div>'
        if tag == 'blockquote':
            body, cite = '', ''
            for c in n.children:
                if isinstance(c, Node) and c.tag == 'p':
                    for cc in c.children:
                        if isinstance(cc, Node) and cc.tag == 'span' and 'block' in cc.attrs.get('style', ''):
                            cite = first_text(cc)
                            c.children.remove(cc)
                            break
                body += self.render(c)
            return f'<blockquote class="pullquote">{body}{f"<footer>{esc(cite)}</footer>" if cite else ""}</blockquote>'
        if tag == 'div':
            return self.box(n, style, cls)
        if tag == 'span':
            if is_label(n):
                return f'<span class="callout__label">{esc(first_text(n))}</span>'
            return self.kids(n)  # colour spans, numbering spans, highlight → plain text
        if tag == 'p':
            inner = self.kids(n).strip()
            if not re.sub(r'<br>|\s|&nbsp;', '', inner):
                return ''
            if re.fullmatch(r'<span class="callout__label">[^<]*</span>', inner):
                return f'<p class="callout__label">{re.sub(r"</?span[^>]*>", "", inner)}</p>'
            return f'<p>{inner}</p>'
        if tag == 'br':
            return '<br>'
        if tag in ('b',):
            return f'<strong>{self.kids(n)}</strong>'
        if tag in ('i',):
            return f'<em>{self.kids(n)}</em>'
        if tag in KEEP:
            return f'<{tag}>{self.kids(n)}</{tag}>'
        return self.kids(n)  # hr, font, section … → unwrap / drop

    def inline(self, n):
        return re.sub(r'\s+', ' ', self.kids(n)).strip()

    def box(self, n, style, cls):
        text = first_text(n)
        inner = self.kids(n).strip()
        has = lambda t: any(isinstance(c, Node) and c.tag == t for c in n.children)
        styled = any(k in style for k in ('border', 'background')) or cls in ('data-box', 'warn-box')
        if not styled or not text:
            return inner  # layout wrapper
        if 'href="#' in inner:
            return ''  # the article's own hand-made table of contents — replaced by the page TOC
        if re.match(r'(Kurz gesagt|Kurze Einschätzung|Kurzantwort)', text):
            return f'<div class="callout callout--answer">{wrap(inner)}</div>'
        h3 = next((c for c in n.children if isinstance(c, Node) and c.tag == 'h3'), None)
        if h3 is not None and re.match(r'Quellen', first_text(h3)):
            return f'<aside class="sources">{inner}</aside>'
        if h3 is not None and has('p') and re.search(r'href="/(photovoltaik|warmepumpen|stromspeicher|klimaange|wallbox|energiemanagement|kontakt)/', inner):
            return f'<aside class="callout callout--cta">{inner}</aside>'
        return f'<div class="callout">{wrap(inner)}</div>'


def wrap(inner):  # a box whose text sits directly in the div gets a paragraph
    return inner if re.search(r'<(p|ul|ol|h3|h4|div|table)\b', inner) else f'<p>{inner}</p>'


def meta(page, name):
    m = re.search(rf'<meta (?:name|property)="{name}" content="([^"]*)"', page)
    return html.unescape(m.group(1)).strip() if m else ''


for file in sorted(os.listdir(SRC)):
    if not file.endswith('.html'):
        continue
    slug = file[:-5]
    page = open(os.path.join(SRC, file), encoding='utf-8').read()
    if 'single-content' not in page:
        continue
    start = page.index('<div class="single-content')
    start = page.index('>', start) + 1
    end = page.index('<!-- Share -->', start)
    tree = Tree()
    tree.feed(page[start:end])
    w = Writer()
    body = w.kids(tree.root)
    body = re.sub(r'\s*\n\s*', '\n', body)
    body = re.sub(r'(<p>\s*</p>)', '', body)
    words = len(re.sub(r'<[^>]+>', ' ', body).split())
    lead_m = re.match(r'\s*<p>(.*?)</p>', body, re.S)
    h1 = html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>', page, re.S).group(1)).strip()
    date = re.search(r'single-author-inline__date">\s*(\d+)\. (\w+) (\d{4})', page)
    iso = f'{date.group(3)}-{MONTHS.index(date.group(2)) + 1:02d}-{int(date.group(1)):02d}' if date else ''
    cat = next(c for c in CATEGORY if c[0] in slug)
    data = {
        'slug': slug, 'url': f'/blog/{slug}/', 'h1': h1,
        'title': re.sub(r'\s*-\s*Nobil$', '', html.unescape(re.search(r'<title>(.*?)</title>', page).group(1))).strip(),
        'description': meta(page, 'description'),
        'date': iso, 'dateText': f'{int(date.group(1))}. {date.group(2)} {date.group(3)}' if date else '',
        'minutes': max(1, math.ceil(words / 200)), 'words': words,
        'category': cat[1], 'categoryUrl': cat[2],
        'lead': re.sub(r'<[^>]+>', '', lead_m.group(1)).strip() if lead_m else meta(page, 'description'),
        'toc': [{'id': i, 'text': t} for i, t in w.toc],
        'body': body[lead_m.end():].strip() if lead_m else body.strip(),
    }
    with open(os.path.join(OUT, f'{slug}.json'), 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print(f'{slug}: {words} words, {len(w.toc)} h2, {data["minutes"]} min, {data["category"]}, {iso}')
