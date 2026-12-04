import { getCachedArticles } from '~~/server/utils/blogStorage'
import { withRepoArticles } from '~~/server/utils/repoArticles'
import { BLOG_CATEGORIES } from '~~/server/utils/blogCategories'

// GET /api/blog/menu → the header's blog menu: the fixed categories that have articles, in house order,
// each with its article count and its four newest article cards. The header used to bundle a stale copy
// of the articles and download the full list after every page load to replace it (blocking time,
// 4 Dec 2026); this small payload renders right on the server instead.
const PER_CATEGORY = 4

const catAr = (a: any): string => {
  const c = a?.category
  return String((c && typeof c === 'object' ? c.ar : (typeof c === 'string' ? c : '')) || a?.category_ar || '').trim()
}
const catEn = (a: any): string => {
  const c = a?.category
  return String((c && typeof c === 'object' ? c.en : '') || a?.category_en || '').trim()
}
const card = (a: any) => ({
  id: a.id || a.slug,
  enSlug: a.enSlug,
  title: a.title,
  title_ar: a.title_ar,
  date: a.date,
  readTime: a.readTime,
  read_time_ar: a.read_time_ar,
  image: a.image
})

export default defineEventHandler(async (event) => {
  const articles: any[] = await withRepoArticles(await getCachedArticles().catch(() => []))
  const groups = new Map<string, { name_en: string, items: any[] }>()
  for (const a of articles) {
    const ar = catAr(a)
    if (!ar) continue
    const g = groups.get(ar) || { name_en: '', items: [] }
    g.name_en ||= catEn(a)
    g.items.push(a)
    groups.set(ar, g)
  }
  const categories = BLOG_CATEGORIES
    .filter(c => groups.has(c.name_ar))
    .map((c) => {
      const g = groups.get(c.name_ar)!
      const newest = g.items.slice().sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')))
      return { name_ar: c.name_ar, name_en: g.name_en || c.name_en, count: g.items.length, articles: newest.slice(0, PER_CATEGORY).map(card) }
    })
  setHeader(event, 'Cache-Control', 'public, max-age=300, s-maxage=600')
  return categories
})
