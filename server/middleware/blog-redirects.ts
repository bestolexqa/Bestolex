import { blogRedirectTarget, blogEnSlug, blogIdForEnSlug } from '~~/server/utils/repoArticles'
import { isAdminRequest } from '~~/server/utils/adminAuth'

/**
 * 301 for blog articles merged into another article (server/blog-meta/redirects.json):
 *   /blog/<old>, /en/blog/<old>  → the same page of the article it was merged into
 *   GET /api/blog/<old>          → /api/blog/<new> (client-side navigation; not for the signed-in
 *                                  dashboard, which still reads the stored article)
 * and for English URLs of articles whose id is Arabic (server/blog-meta/en-slugs.json):
 *   /en/blog/<arabic id>         → /en/blog/<English slug>
 *   /blog/<English slug>         → /blog/<arabic id>
 * Ids are Arabic, so the path is decoded before the lookup and the target re-encoded.
 */
export default defineEventHandler((event) => {
  const method = event.method.toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') return
  const url = getRequestURL(event)
  if (!url.pathname.includes('/blog/')) return
  let path: string
  try {
    path = decodeURIComponent(url.pathname)
  } catch {
    return
  }
  const m = path.match(/^(\/en|\/api)?\/blog\/([^/]+?)\/?$/)
  if (!m) return
  const scope = m[1] || ''
  if (scope === '/api') {
    const to = blogRedirectTarget(m[2])
    if (!to || isAdminRequest(event)) return
    return sendRedirect(event, `/api/blog/${encodeURIComponent(to)}${url.search}`, 301)
  }

  // Resolve to the article id first (a merged article, or an English slug), then pick the
  // URL that this language uses for it.
  const id = blogRedirectTarget(m[2]) || blogIdForEnSlug(m[2]) || m[2]
  const target = scope === '/en' ? (blogEnSlug(id) || id) : id
  if (target === m[2]) return
  return sendRedirect(event, `${scope}/blog/${encodeURIComponent(target)}${url.search}`, 301)
})
