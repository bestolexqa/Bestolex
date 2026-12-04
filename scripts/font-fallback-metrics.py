"""Width of Tajawal/Changa against common system fonts, for the size-adjust values in assets/css/fonts.css.

Shapes the site's own text with HarfBuzz in each font and prints width(our font) / width(system font).
Used on 4 Dec 2026 (mobile layout shift). To redo it after a font or a lot of text changes:

  pip install uharfbuzz fonttools brotli
  npm i @fontsource/noto-sans-arabic @fontsource/noto-naskh-arabic @fontsource/roboto   (in a scratch folder)
  python3 scripts/font-fallback-metrics.py texts_ar.json texts_latin.json <scratch>/node_modules

texts_*.json: {"Family|weight": ["visible text", ...]} collected from the rendered pages
(Arabic pages for texts_ar, English and Arabic for texts_latin). DejaVu Sans and Liberation Sans
(metric-compatible with Arial) are read from /usr/share/fonts.
"""
import io, json, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

FONTS = 'public/fonts/'


def load(path, wght=None):
    f = TTFont(path); f.flavor = None; buf = io.BytesIO(); f.save(buf)
    face = hb.Face(buf.getvalue()); font = hb.Font(face)
    if wght:
        font.set_variations({'wght': wght})
    return font, face.upem


def width(fu, text):
    font, upem = fu
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(font, b, {})
    return sum(p.x_advance for p in b.glyph_positions) / upem


def main(ar_json, la_json, nm):
    dv = '/usr/share/fonts/truetype/dejavu/'; lib = '/usr/share/fonts/truetype/liberation/'
    ar_fb = {'Noto Sans Arabic': {400: load(nm + '/@fontsource/noto-sans-arabic/files/noto-sans-arabic-arabic-400-normal.woff2'),
                                  700: load(nm + '/@fontsource/noto-sans-arabic/files/noto-sans-arabic-arabic-700-normal.woff2')},
             'Noto Naskh Arabic': {400: load(nm + '/@fontsource/noto-naskh-arabic/files/noto-naskh-arabic-arabic-400-normal.woff2'),
                                   700: load(nm + '/@fontsource/noto-naskh-arabic/files/noto-naskh-arabic-arabic-700-normal.woff2')},
             'DejaVu Sans': {400: load(dv + 'DejaVuSans.ttf'), 700: load(dv + 'DejaVuSans-Bold.ttf')}}
    la_fb = {'Roboto': {400: load(nm + '/@fontsource/roboto/files/roboto-latin-400-normal.woff2'),
                        700: load(nm + '/@fontsource/roboto/files/roboto-latin-700-normal.woff2')},
             'Arial (Liberation Sans)': {400: load(lib + 'LiberationSans-Regular.ttf'), 700: load(lib + 'LiberationSans-Bold.ttf')},
             'DejaVu Sans': {400: load(dv + 'DejaVuSans.ttf'), 700: load(dv + 'DejaVuSans-Bold.ttf')}}
    for subset, src, fbs, keep in (('arabic', ar_json, ar_fb, lambda c: '؀' <= c <= 'ۿ' or c == ' '),
                                   ('latin', la_json, la_fb, lambda c: ord(c) < 0x250)):
        texts = json.load(open(src))
        corpus = lambda key: ''.join(c for c in ' '.join(texts.get(key, [])) if keep(c))
        for w in (400, 700, 800):
            t = corpus(f'Tajawal|{w}'); ours = width(load(f'{FONTS}tajawal-{subset}-{w}-normal.woff2'), t)
            print(subset, 'Tajawal', w, {n: f'{ours / width(f[700 if w >= 600 else 400], t) * 100:.1f}%' for n, f in fbs.items()})
        for w in (600, 700, 800):
            t = corpus(f'Changa|{w}'); ours = width(load(f'{FONTS}changa-{subset}-wght-normal.woff2', w), t)
            print(subset, 'Changa', w, {n: f'{ours / width(f[700], t) * 100:.1f}%' for n, f in fbs.items()})


if __name__ == '__main__':
    main(*sys.argv[1:4])
