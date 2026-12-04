import productCategories from '~~/data/products.json'
import { getCachedArticles } from '~~/server/utils/blogStorage'
import { withRepoArticles } from '~~/server/utils/repoArticles'
import { STAGES, stageView } from '~~/server/utils/goldMining'
import lastmodFile from '~~/data/lastmod.json'

// Product, category and gold-mining pages: the day their content last changed (tools/seo/lastmod.py).
// Articles carry their own date; the static pages get none (no single date is true for them).
const LASTMOD: Record<string, { date: string }> = (lastmodFile as any).pages || {}
const lastmodOf = (path: string) => LASTMOD[path]?.date

const BASE = 'https://www.bestolex.com'

// Pages that exist in both languages. Arabic is the default (no prefix), English uses /en.
const STATIC_PATHS = ['/', '/about', '/sourcing', '/services', '/products', '/blog', '/contact', '/training', '/privacy', '/terms']

const xmlEscape = (s: string) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;')

const arUrl = (p: string) => `${BASE}${p === '/' ? '' : p}`
const enUrl = (p: string) => `${BASE}/en${p === '/' ? '' : p}`

// enPath: the English page's path when it differs from the Arabic one (articles with an English slug).
function entry(path: string, lastmod?: string, enPath?: string): string {
  const en = enPath || path
  const alternates = [
    // "ar" and "ar-QA" both point to the Arabic page, as in the pages' own <link rel="alternate"> tags.
    `<xhtml:link rel="alternate" hreflang="ar" href="${xmlEscape(arUrl(path))}"/>`,
    `<xhtml:link rel="alternate" hreflang="ar-QA" href="${xmlEscape(arUrl(path))}"/>`,
    `<xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(enUrl(en))}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(arUrl(path))}"/>`
  ].join('')
  const mod = lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
  return [arUrl(path), enUrl(en)]
    .map(loc => `<url><loc>${xmlEscape(loc)}</loc>${mod}${alternates}</url>`)
    .join('\n')
}

export default defineEventHandler(async (event) => {
  const paths: Array<{ path: string, lastmod?: string, enPath?: string }> = STATIC_PATHS.map(path => ({ path }))

  // Gold mining: its section page and the stage pages that already list families (the others are noindex).
  paths.push({ path: '/gold-mining', lastmod: lastmodOf('/gold-mining') })
  for (const st of STAGES) {
    const path = `/gold-mining/${st.id}`
    if ((stageView(st.id)?.cards.length || 0) > 0) paths.push({ path, lastmod: lastmodOf(path) })
  }

  for (const category of productCategories as any[]) {
    // The old gold-mining category URL redirects to /gold-mining.
    if (category.id !== 'gold-mining') {
      const path = `/products/category/${category.id}`
      paths.push({ path, lastmod: lastmodOf(path) })
    }
    const products = [
      ...(category.products || []),
      ...((category.subcategories || []).flatMap((sub: any) => sub.products || []))
    ]
    for (const product of products) {
      if (product?.id) paths.push({ path: `/products/${product.id}`, lastmod: lastmodOf(`/products/${product.id}`) })
    }
  }

  const articles = await withRepoArticles(await getCachedArticles().catch(() => []))
  for (const article of articles as any[]) {
    const id = article?.id || article?.slug
    if (!id) continue
    if (article.isPublished === false || article.is_published === false) continue
    const raw = article.updatedAt || article.date
    const date = typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : undefined
    const enPath = article.enSlug ? `/blog/${encodeURIComponent(String(article.enSlug))}` : undefined
    paths.push({ path: `/blog/${encodeURIComponent(String(id))}`, lastmod: date, enPath })
  }

  // De-duplicate (some products are listed in more than one sub-category)
  const seen = new Set<string>()
  const unique = paths.filter(p => (seen.has(p.path) ? false : (seen.add(p.path), true)))

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${unique.map(p => entry(p.path, p.lastmod, p.enPath)).join('\n')}
</urlset>`

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400')
  return body
})
