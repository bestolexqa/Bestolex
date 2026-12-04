#!/usr/bin/env python3
"""Real <lastmod> dates for the sitemap: data/lastmod.json.

Each sitemap page below gets a fingerprint of the data it is built from. The date in data/lastmod.json is the
day (Doha time) that fingerprint last changed, so a page's lastmod moves only when its own content moves.

  /products/<id>             the product object in data/products.json, its family table
                             (server/assets/catalog/mining/<id>.json) and its photos (public/products/<id>/)
  /products/category/<id>    the category's text and the names and card images of its products
  /gold-mining/<stage>       the stage's family cards, server/utils/goldMining.ts and pages/gold-mining/[stage].vue
  /gold-mining               pages/gold-mining/index.vue, server/utils/goldMining.ts and utils/miningCounts.ts

Articles take their date from the article itself (updatedAt or date). The static pages (home, about, contact...)
get no lastmod: their content is spread over components and the latest articles, so no single date is true.

Usage (from the repo root):
  python3 tools/seo/lastmod.py            update: pages whose fingerprint changed get today's date (Doha)
  python3 tools/seo/lastmod.py --check    exit 1 if data/lastmod.json is out of date (run before a PR)
  python3 tools/seo/lastmod.py --seed     rebuild every date from git history (needs the full history:
                                          git fetch --depth=1000 origin main)

Run it in every PR that changes product, category or gold-mining content, and commit data/lastmod.json.
"""
import argparse
import hashlib
import json
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'data', 'lastmod.json')
DOHA = timezone(timedelta(hours=3))

PRODUCTS = 'data/products.json'
TABLES = 'server/assets/catalog/mining'
PHOTOS = 'public/products'
HUB_FILES = ['pages/gold-mining/index.vue', 'server/utils/goldMining.ts', 'utils/miningCounts.ts']
STAGE_FILES = ['server/utils/goldMining.ts', 'pages/gold-mining/[stage].vue']
WATCHED = [PRODUCTS, TABLES, PHOTOS, *HUB_FILES, *STAGE_FILES]


def git(*args: str) -> str:
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def digest(obj) -> str:
    raw = json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(raw.encode('utf-8')).hexdigest()[:12]


def products_of(cat: dict) -> list:
    return [*(cat.get('products') or []), *[p for s in (cat.get('subcategories') or []) for p in (s.get('products') or [])]]


def card(p: dict) -> dict:
    return {k: p.get(k) for k in ('id', 'name', 'cardImage', 'image', 'stats')}


def fingerprints(catalog: list, blobs: dict) -> dict:
    """catalog: parsed products.json. blobs: {repo path: blob id} for the watched files and folders."""
    def files_under(prefix: str) -> list:
        return sorted((k, v) for k, v in blobs.items() if k.startswith(prefix))

    def files(names: list) -> list:
        return [(n, blobs.get(n)) for n in names]

    fp = {}
    for cat in catalog:
        if not isinstance(cat, dict) or not cat.get('id'):
            continue
        if cat['id'] != 'gold-mining':
            text = {k: v for k, v in cat.items() if k not in ('products', 'subcategories')}
            subs = [{k: v for k, v in s.items() if k != 'products'} for s in (cat.get('subcategories') or [])]
            fp[f"/products/category/{cat['id']}"] = digest([text, subs, [card(p) for p in products_of(cat)]])
        for p in products_of(cat):
            if not p.get('id'):
                continue
            pid = p['id']
            fp[f'/products/{pid}'] = digest([p, files_under(f'{TABLES}/{pid}.json'), files_under(f'{PHOTOS}/{pid}/')])
        if cat['id'] == 'gold-mining':
            for s in cat.get('subcategories') or []:
                head = {k: v for k, v in s.items() if k != 'products'}
                fp[f"/gold-mining/{s['id']}"] = digest([head, [card(p) for p in s.get('products') or []], files(STAGE_FILES)])
            fp['/gold-mining'] = digest(files(HUB_FILES))
    return fp


def tree_blobs(rev: str) -> dict:
    out = git('ls-tree', '-r', rev, '--', *WATCHED)
    blobs = {}
    for line in out.splitlines():
        meta, path = line.split('\t', 1)
        blobs[path] = meta.split()[2]
    return blobs


def working_blobs() -> dict:
    # Blob ids of the working tree (committed or not), the same ids git ls-tree gives for a commit.
    paths = [p for p in git('ls-files', '--cached', '--others', '--exclude-standard', '--', *WATCHED).splitlines() if os.path.exists(os.path.join(ROOT, p))]
    if not paths:
        return {}
    ids = subprocess.run(['git', 'hash-object', '--stdin-paths'], cwd=ROOT, check=True, capture_output=True, text=True,
                         input='\n'.join(paths)).stdout.split()
    return dict(zip(paths, ids))


def doha_day(iso: str) -> str:
    return datetime.fromisoformat(iso).astimezone(DOHA).strftime('%Y-%m-%d')


def load() -> dict:
    if not os.path.exists(OUT):
        return {}
    with open(OUT, encoding='utf-8') as f:
        return json.load(f).get('pages', {})


def save(pages: dict) -> None:
    body = {
        '_note': 'Generated by tools/seo/lastmod.py. Do not edit by hand; run the script after changing product, category or gold-mining content.',
        'pages': {k: pages[k] for k in sorted(pages)}
    }
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(body, f, ensure_ascii=False, indent=1)
        f.write('\n')


def current() -> dict:
    with open(os.path.join(ROOT, PRODUCTS), encoding='utf-8') as f:
        return fingerprints(json.load(f), working_blobs())


def seed() -> dict:
    if git('rev-parse', '--is-shallow-repository').strip() == 'true':
        sys.exit('Shallow clone: run `git fetch --depth=1000 origin main` first, or the oldest dates are wrong.')
    commits = git('log', '--first-parent', '--reverse', '--format=%H %cI', 'HEAD', '--', *WATCHED).split('\n')
    pages: dict = {}
    for line in filter(None, commits):
        sha, when = line.split(' ', 1)
        try:
            catalog = json.loads(git('show', f'{sha}:{PRODUCTS}'))
        except (subprocess.CalledProcessError, json.JSONDecodeError):
            continue
        day = doha_day(when)
        for path, h in fingerprints(catalog, tree_blobs(sha)).items():
            if pages.get(path, {}).get('hash') != h:
                pages[path] = {'date': day, 'hash': h}
    # Uncommitted changes count as today.
    today = datetime.now(DOHA).strftime('%Y-%m-%d')
    now = current()
    for path, h in now.items():
        if pages.get(path, {}).get('hash') != h:
            pages[path] = {'date': today, 'hash': h}
    return {k: v for k, v in pages.items() if k in now}


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--seed', action='store_true', help='rebuild all dates from git history')
    ap.add_argument('--check', action='store_true', help='exit 1 if data/lastmod.json is stale')
    ap.add_argument('--date', help='date to stamp on changed pages (YYYY-MM-DD, default today in Doha)')
    a = ap.parse_args()

    if a.seed:
        pages = seed()
        save(pages)
        print(f'seeded {len(pages)} pages from git history')
        return

    old, now = load(), current()
    changed = sorted(p for p, h in now.items() if old.get(p, {}).get('hash') != h)
    removed = sorted(p for p in old if p not in now)
    if a.check:
        if changed or removed:
            print(f'data/lastmod.json is out of date: {len(changed)} changed, {len(removed)} removed. Run tools/seo/lastmod.py.')
            for p in (changed + removed)[:20]:
                print('  ', p)
            sys.exit(1)
        print(f'data/lastmod.json is up to date ({len(now)} pages)')
        return

    day = a.date or datetime.now(DOHA).strftime('%Y-%m-%d')
    pages = {p: old[p] for p in now if p in old}
    for p in changed:
        pages[p] = {'date': day, 'hash': now[p]}
    save(pages)
    print(f'{len(changed)} pages dated {day}, {len(removed)} removed, {len(pages)} in total')


if __name__ == '__main__':
    main()
