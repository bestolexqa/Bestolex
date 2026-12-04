import { isAdminRequest } from '~~/server/utils/adminAuth'

/**
 * Server-side protection for every admin API.
 * Public endpoints: reading the blog, the catalogue (nav, category, product) and the product-family model tables, submitting the contact / quote / appointment forms,
 * analytics event tracking, WhatsApp/phone click logging, the Google Ads upload file (its own check), and the login/session endpoints themselves.
 */
const PUBLIC_RULES: Array<{ method: string, test: (path: string) => boolean }> = [
  { method: 'GET', test: p => p === '/api/blog' || p.startsWith('/api/blog/') },
  { method: 'GET', test: p => p === '/api/catalog/nav' || p.startsWith('/api/catalog/category/') || p.startsWith('/api/catalog/product/') || p.startsWith('/api/catalog/family/') },
  { method: 'GET', test: p => p === '/api/gold-mining' || p.startsWith('/api/gold-mining/') },
  { method: 'POST', test: p => p === '/api/contact' },
  { method: 'POST', test: p => p === '/api/book-appointment' },
  { method: 'POST', test: p => p === '/api/analytics/track' },
  // WhatsApp and phone clicks; the Google Ads upload file checks its own access (dashboard session or HTTP Basic).
  { method: 'POST', test: p => p === '/api/contact-click' },
  { method: 'GET', test: p => p === '/api/ads/offline-conversions.csv' },
  { method: 'POST', test: p => p === '/api/auth/login' },
  { method: 'POST', test: p => p === '/api/auth/logout' },
  { method: 'GET', test: p => p === '/api/auth/session' }
]

export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname.replace(/\/+$/, '') || '/'
  if (!path.startsWith('/api/')) return

  const method = event.method.toUpperCase()
  const isPublic = PUBLIC_RULES.some(rule => (rule.method === method || (rule.method === 'GET' && method === 'HEAD')) && rule.test(path))
  if (isPublic) return

  if (!isAdminRequest(event)) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
})
