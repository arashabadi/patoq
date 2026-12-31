#!/usr/bin/env python3
"""Check the public section catalogue and search payloads after a full build."""
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

import lessons as L


class PageAddresses(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.anchors = set()
        self.canonical = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.anchors.add(attrs['id'])
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs.get('href')


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def check(docs):
    directory = docs / 'knowledge'
    manifest = json.loads((directory / 'manifest.json').read_bytes())
    offline = json.loads((docs / 'offline.json').read_bytes())
    require(manifest['schema'] == 1, 'Unexpected catalogue schema')
    require(manifest['bookVersion'] == offline['version'], 'Catalogue and offline versions differ')
    files = {row['name']: row for row in manifest['files']}
    require(len(files) == len(manifest['files']) == 2, 'Expected one catalogue per language')
    sources = {page.id: f'{page.place}/text.qmd' for page in L.PAGES}
    prefix = L.SITE.rstrip('/') + '/'
    languages = {}
    with ZipFile(docs / 'downloads' / 'patoq-offline.zip') as archive:
        for lang in ('en', 'fa'):
            name = f'sections-{lang}.jsonl'
            header = files[name]
            content = (directory / name).read_bytes()
            require(header['bytes'] == len(content) and header['sha256'] == sha256(content).hexdigest(),
                    f'{name}: wrong byte count or digest')
            records = [json.loads(line) for line in content.splitlines()]
            ids = {row['id'] for row in records}
            require(len(ids) == len(records) == header['records'], f'{name}: wrong count or duplicate IDs')
            languages[lang] = ids
            search_file = f'assets/find-{lang}.js'
            search_bytes = (docs / search_file).read_bytes()
            require(search_bytes == archive.read(f'patoq/{search_file}'), f'{search_file}: wrong ZIP version')
            require(offline['files'][search_file] == [sha256(search_bytes).hexdigest()[:12], len(search_bytes)],
                    f'{search_file}: wrong offline digest or length')
            search = json.loads(search_bytes.decode().split(' = ', 1)[1].strip().removesuffix(';'))
            for row, entry in zip(records, search, strict=True):
                page, _, anchor = row['id'].partition('#')
                expected = {'p': page, 'id': anchor, 't': row['title'], 'x': row['text']}
                if 'questions' in row:
                    expected['questions'] = row['questions']
                require(row['lang'] == lang and row['source'] == sources.get(page) and entry == expected,
                        f'{lang}/{row["id"]}: catalogue and search disagree')
                require(set(row.get('related', ())) <= ids, f'{lang}/{row["id"]}: unknown related section')
            pages = {}
            for row in records:
                page, _, anchor = row['id'].partition('#')
                url = row['url']
                href, _, fragment = url.partition('#')
                expected = f'{prefix}{lang}/{page}.html'
                require(href == expected and unquote(fragment) == anchor, f'{url}: wrong section URL')
                if href not in pages:
                    filename = Path(unquote(urlsplit(href).path)).name
                    pages[href] = PageAddresses((docs / lang / filename).read_text())
                found = pages[href]
                require(found.canonical == href and (not anchor or anchor in found.anchors),
                        f'{url}: missing canonical page or HTML anchor')
    require(languages['en'] == languages['fa'], 'The two catalogues disagree on section identities')
    require('knowledge/manifest.json' in (docs / 'llms.txt').read_text(), 'llms.txt is missing the catalogue link')
    print(f'Catalogue, HTML and offline search agree on {len(languages["en"])} records per language')


if __name__ == '__main__':
    check(L.BUILD / 'docs')
