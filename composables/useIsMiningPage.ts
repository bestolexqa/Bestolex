// True on the gold-mining pages: /gold-mining, its stages and /gold-mining/quote, and the product pages of gold-mining
// families (known from the shared catalogue menu data, so the header renders right on the server too).
// Used by the header and footer, which speak to export buyers there instead of Qatar customers.
export function useIsMiningPage () {
  const route = useRoute()
  const { data: nav } = useCatalogNav()
  const families = computed(() => {
    const gm: any = (nav.value || []).find((c: any) => c.id === 'gold-mining')
    const all = [...(gm?.products || []), ...(gm?.subcategories || []).flatMap((s: any) => s.products || [])]
    return new Set(all.map((p: any) => p.id))
  })
  return computed(() => {
    const path = route.path.replace(/^\/en(?=\/|$)/, '') || '/'
    if (/^\/gold-mining(\/|$)/.test(path)) return true
    const m = path.match(/^\/products\/([^/]+)\/?$/)
    return !!m && families.value.has(decodeURIComponent(m[1]))
  })
}
