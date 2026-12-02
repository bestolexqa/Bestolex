#!/usr/bin/env python3
"""Crawl every URL in the live sitemap and report technical SEO health.

Read-only: it only sends GET requests to www.bestolex.com. Used for the weekly report
(docs/seo/weekly-reports) and for before/after evidence on technical changes.

Usage:
  python3 tools/seo/crawl_audit.py                 # live site
  python3 tools/seo/crawl_audit.py --base https://<preview>.vercel.app --out /tmp/crawl.json

Checks per page: HTTP status, redirects, <title>, meta description, robots, canonical,
hreflang links, number of H1, <html lang>, JSON-LD types, GTM/GA tags, visible word count.
Site-wide: duplicate titles/descriptions, length limits, canonical/hreflang mismatches,
sitemap hreflang pairs, and a status check of a sample of image URLs (optimiser, local, srcset).
"""
import argparse, collections, concurrent.futures as cf, html, json, os, random, re, ssl, sys, time, urllib.request

UA = {'User-Agent': 'Mozilla/5.0 (compatible; BestolexAudit/1.0)'}
CA = os.path.expanduser('~/.ccr/ca-bundle.crt')
CTX = ssl.create_default_context(cafile=CA) if os.path.exists(CA) else ssl.create_default_context()


def fetch(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
            return r.status, r.geturl(), r.read().decode('utf-8', 'replace'), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, url, '', dict(e.headers or {})
    except Exception as e:  # network error
        return -1, url, str(e), {}


def first(pattern, text, default=None):
    m = re.search(pattern, text, re.S)
    return m.group(1) if m else default


def parse(url, base):
    st, final, body, headers = fetch(url)
    page = {'url': url, 'status': st, 'final': final, 'xrobots': headers.get('X-Robots-Tag') or headers.get('x-robots-tag')}
    if st != 200 or not body:
        return page
    links = re.findall(r'<link[^>]+>', body)
    canon = [l for l in links if 'rel="canonical"' in l]
    alts = [l for l in links if 'rel="alternate"' in l and 'hreflang=' in l]
    page.update({
        'title': html.unescape(first(r'<title>(.*?)</title>', body, '')),
        'desc': html.unescape(first(r'<meta name="description" content="([^"]*)"', body, '') or ''),
        'robots': first(r'<meta name="robots" content="([^"]*)"', body),
        'canonical': first(r'href="([^"]+)"', canon[0]) if canon else None,
        'hreflang': sorted({(first(r'hreflang="([^"]+)"', l), first(r'href="([^"]+)"', l)) for l in alts}),
        'h1': len(re.findall(r'<h1[\s>]', body)),
        'lang': first(r'<html[^>]*lang="([^"]+)"', body, ''),
        'ld': sorted(set(re.findall(r'"@type":"([A-Za-z]+)"', body))),
        'tags': sorted(set(re.findall(r'\b(GTM-[A-Z0-9]{5,9}|G-[A-Z0-9]{8,12})\b', body))),
        'words': len(re.sub(r'<[^>]+>', ' ', re.sub(r'<script.*?</script>|<style.*?</style>', '', body, flags=re.S)).split()),
        'imgs': list(dict.fromkeys(html.unescape(s) for s in re.findall(r'<img[^>]+src="([^"]+)"', body)))[:30],
        'srcset': [html.unescape(p.strip().split(' ')[0]) for ss in re.findall(r'srcset="([^"]+)"', body) for p in ss.split(',')][:40],
    })
    return page


def status_only(url):
    st, _, _, _ = fetch(url, timeout=30)
    return st


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='https://www.bestolex.com')
    ap.add_argument('--out', default='crawl.json')
    ap.add_argument('--image-sample', type=int, default=300)
    a = ap.parse_args()
    base = a.base.rstrip('/')
    t0 = time.time()
    sitemap = fetch(base + '/sitemap.xml')[2]
    urls = re.findall(r'<loc>([^<]+)</loc>', sitemap)
    if base != 'https://www.bestolex.com':
        urls = [u.replace('https://www.bestolex.com', base) for u in urls]
    pairs = {}
    for block in re.findall(r'<url>(.*?)</url>', sitemap, re.S):
        pairs[first(r'<loc>([^<]+)</loc>', block)] = re.findall(r'hreflang="([^"]+)" href="([^"]+)"', block)
    with cf.ThreadPoolExecutor(10) as ex:
        pages = list(ex.map(lambda u: parse(u, base), urls))
    ok = [p for p in pages if p['status'] == 200]

    def dups(key):
        c = collections.Counter(p.get(key) for p in ok if p.get(key))
        return {k: v for k, v in c.items() if v > 1}

    norm = lambda u: (u or '').rstrip('/')
    summary = {
        'date': time.strftime('%Y-%m-%d'), 'base': base, 'sitemap_urls': len(urls),
        'status': dict(collections.Counter(p['status'] for p in pages)),
        'redirected': [p['url'] for p in pages if norm(p['final']) != norm(p['url'])],
        'ar_en': [sum(1 for u in urls if '/en' not in u.replace(base, '')[:3]), sum(1 for u in urls if u.replace(base, '').startswith('/en'))],
        'duplicate_titles': len(dups('title')), 'duplicate_descriptions': len(dups('desc')),
        'missing_desc': sum(1 for p in ok if not p.get('desc')),
        'title_over_65': [p['url'] for p in ok if len(p.get('title', '')) > 65],
        'desc_over_160': [p['url'] for p in ok if len(p.get('desc', '')) > 160],
        'h1_not_one': [p['url'] for p in ok if p.get('h1') != 1],
        'noindex': [p['url'] for p in ok if 'noindex' in (p.get('robots') or '') or 'noindex' in (p.get('xrobots') or '')],
        'canonical_mismatch': [p['url'] for p in ok if norm(p.get('canonical')).replace('https://www.bestolex.com', base) != norm(p['url'])],
        'no_hreflang': [p['url'] for p in ok if not p.get('hreflang')],
        'sitemap_without_pair': [u for u, v in pairs.items() if len(v) < 2],
        'tags': dict(collections.Counter(','.join(p.get('tags', [])) for p in ok)),
        'ld_types': dict(collections.Counter(t for p in ok for t in p.get('ld', [])).most_common()),
        'thin_under_250_words': [p['url'] for p in ok if p.get('words', 0) < 250],
    }
    random.seed(1)
    imgs = sorted({s for p in ok for s in p.get('imgs', []) + p.get('srcset', []) if s.startswith('/')})
    sample = imgs if len(imgs) <= a.image_sample else random.sample(imgs, a.image_sample)
    with cf.ThreadPoolExecutor(12) as ex:
        res = list(ex.map(lambda s: status_only(base + s), sample))
    summary['images'] = {'sampled': len(sample), 'status': dict(collections.Counter(res)),
                         'failed': [s for s, r in zip(sample, res) if r != 200][:20]}
    summary['seconds'] = round(time.time() - t0)
    json.dump({'summary': summary, 'pages': pages}, open(a.out, 'w'), ensure_ascii=False)
    short = {k: (len(v) if isinstance(v, list) else v) for k, v in summary.items()}
    print(json.dumps(short, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    sys.exit(main())
