// Responsive variants of the gold-mining images, made once with PIL (mining-campaign batch 2,
// 3 Dec 2026) and served as static files, so they cost nothing on the Vercel image optimiser.
// photo.webp keeps the full size; photo-480.webp / photo-800.webp sit next to it.
const PRESETS: { match: RegExp, widths: number[], full: number }[] = [
  { match: /^\/gold-mining\/stages\/[^/]+-photo\.webp$/, widths: [480, 800], full: 1280 },
  // Support and category images: the owner's 4:3 set of 3 Dec 2026, 1280x960 + 800 + 480.
  { match: /^\/gold-mining\/support\/[^/]+\.webp$/, widths: [480, 800], full: 1280 },
  { match: /^\/gold-mining\/covers\/[^/]+\.webp$/, widths: [800, 1200], full: 1588 },
  // Hub hero: the owner's picture of 4 Dec 2026 with faded edges, 1600x812 + 1200 + 800.
  { match: /^\/gold-mining\/hero\.webp$/, widths: [800, 1200], full: 1600 }
]

const sized = (src: string, w: number) => src.replace(/\.webp$/, `-${w}.webp`)

// srcset for a known image, or undefined (the plain src is used as before).
export function goldSrcset (src?: string): string | undefined {
  if (!src) return undefined
  const p = PRESETS.find(x => x.match.test(src))
  if (!p) return undefined
  return [...p.widths.map(w => `${sized(src, w)} ${w}w`), `${src} ${p.full}w`].join(', ')
}

// The smallest variant, for thumbnails.
export function goldSmall (src?: string): string | undefined {
  if (!src) return src
  const p = PRESETS.find(x => x.match.test(src))
  return p ? sized(src, p.widths[0]) : src
}
