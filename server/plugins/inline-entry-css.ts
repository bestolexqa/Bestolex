// Inline the site stylesheet into every HTML page (mobile speed, 4 Dec 2026).
//
// The page could not paint until /_nuxt/entry.*.css arrived (one more round trip after the HTML,
// 19.7 KB gzipped), and the fonts were only discovered after it. With the rules in a <style> tag the
// browser paints from the HTML alone and starts the fonts at once. The HTML grows by about 20 KB
// gzipped. Lighthouse 12 mobile, local build behind gzip with 400 ms server time and 150 ms per file,
// median of 6 runs, FCP: mining hub 1.6 → 1.2 s, /en/gold-mining 1.6 → 1.1 s, wet-pan mills 1.6 → 1.2 s.
//
// The file is bundled into the server through nitro.serverAssets (nuxt.config.ts). If it is missing
// for any reason, the <link> stays as it was, so the page never loses its styles.

const LINK_RE = /<link rel="stylesheet" href="\/_nuxt\/(entry\.[\w-]+\.css)"[^>]*>/

let cache: { file: string, css: string | null } | undefined

// url(...) in the file is relative to /_nuxt/; in the page it has to be absolute.
function absolutise (css: string): string {
  return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (all, q: string, u: string) => {
    if (/^(data:|https?:|\/|#)/.test(u)) return all
    return `url(${q}${new URL(u, 'https://x/_nuxt/entry.css').pathname}${q})`
  })
}

async function load (file: string): Promise<string | null> {
  if (cache?.file === file) return cache.css
  let css: string | null = null
  try {
    const raw = await useStorage('assets:entry-css').getItemRaw(file)
    const text = typeof raw === 'string' ? raw : raw ? new TextDecoder().decode(raw as Uint8Array) : ''
    if (text && !text.includes('</style')) css = absolutise(text)
  } catch {
    css = null
  }
  cache = { file, css }
  return css
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', async (html) => {
    for (let i = 0; i < html.head.length; i++) {
      const m = html.head[i].match(LINK_RE)
      if (!m) continue
      const css = await load(m[1])
      if (!css) return
      // The rules go at the end of <head>, not in the link's place: 128 KB of CSS ahead of the font,
      // image and script preloads would make the browser wait for it before it finds them. Nothing
      // after the link styled the page, so the cascade order is the same.
      html.head[i] = html.head[i].replace(m[0], '')
      html.head.push(`<style data-entry="${m[1]}">${css}</style>`)
      return
    }
  })
})
