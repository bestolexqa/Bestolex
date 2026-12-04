// The header's blog menu (categories, counts, four newest articles each), one request shared by the
// desktop and phone menus (same key), resolved during server rendering.
export const useBlogMenu = () =>
  useFetch('/api/blog/menu', { key: 'blog-menu', default: () => [] as any[] })
