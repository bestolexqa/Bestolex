import enSlugs from '~~/server/blog-meta/en-slugs.json'

// English URL slugs for articles whose id is Arabic (server/blog-meta/en-slugs.json).
const EN_SLUGS: Record<string, string> = (enSlugs as any).slugs || {}

// The path segment of an article for a language: on /en the English slug when the article has
// one (sent by the API as `enSlug`, or looked up here for cards that come without it),
// otherwise the article id.
export function blogSlug(article: any, locale: string): string {
  const id = String(article?.id || article?.slug || '')
  if (locale !== 'en') return id
  return String(article?.enSlug || EN_SLUGS[id] || id)
}
