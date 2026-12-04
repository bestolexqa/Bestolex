// Start the app after the page has been painted (mobile speed, 4 Dec 2026).
//
// The entry script is a module, so it runs as soon as the HTML is parsed. On a phone its download
// usually finishes first, and hydration (about a second of main-thread work at 4x CPU slowdown) ran
// before the browser drew the content that was already in the HTML. On /products/wet-pan-mills the
// product photo, loaded at 1.0 s, was drawn at 2.1-4.2 s (Chrome, slow 4G, CPU x4).
//
// The <script type="module"> tag is replaced by a small loader that inserts the same script after
// DOMContentLoaded and one painted frame. The modulepreload link stays, so the file still downloads
// from the start. Measured with the same throttling: wet-pan mills LCP 2.1-4.2 → 0.9-1.0 s, mining hub
// 1.7-2.0 → 0.4 s, crushing stage 1.8-1.9 → 0.5 s. Hydration waits for DOMContentLoaded, so it never
// runs on a half-parsed page; a timer starts it in background tabs, where frames are not drawn.

const ENTRY_RE = /<script type="module" src="(\/_nuxt\/[\w-]+\.js)" crossorigin><\/script>/

function loader (src: string): string {
  return '<script>(function(){var d=0;function go(){if(d)return;d=1;var s=document.createElement("script");' +
    `s.type="module";s.crossOrigin="";s.src=${JSON.stringify(src)};document.head.appendChild(s)}` +
    'function ready(){requestAnimationFrame(function(){setTimeout(go,0)});setTimeout(go,150)}' +
    'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready);else ready()})()</script>'
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    for (const part of ['head', 'bodyAppend'] as const) {
      const list = html[part]
      for (let i = 0; i < list.length; i++) {
        const m = list[i].match(ENTRY_RE)
        if (!m) continue
        list[i] = list[i].replace(m[0], loader(m[1]))
        return
      }
    }
  })
})
