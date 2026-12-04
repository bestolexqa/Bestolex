// Gold-mining catalogue counts: the one place these numbers are written (owner's decision, 4 Dec 2026).
// Families and models are taken from the covers of the current catalogue editions. The stage pages
// (server/utils/goldMining.ts), /about, llms.txt and the hub's figures strip all read them from here, so a new
// catalogue edition is a change to this file only. The hub search box counts what is published on the site
// instead (publishedCounts in server/utils/goldMining.ts).

export type MiningCatalogue = {
  code: string
  catalogues: number    // printed catalogues behind the entry (BXS-01 and BXS-02 share one section)
  families: number
  models: number
  chain: boolean        // the nine downloadable production-chain catalogues (BXC-02 to BXC-10)
  ar: string
  en: string
}

export const MINING_CATALOGUES: MiningCatalogue[] = [
  { code: 'BXC-02', catalogues: 1, families: 15, models: 163, chain: true, ar: 'التنقيب والحفر', en: 'Exploration & drilling' },
  { code: 'BXC-03', catalogues: 1, families: 13, models: 270, chain: true, ar: 'مستهلكات الحفر', en: 'Drilling consumables' },
  { code: 'BXC-04', catalogues: 1, families: 51, models: 1128, chain: true, ar: 'التكسير والطحن والغربلة', en: 'Crushing, grinding & screening' },
  { code: 'BXC-05', catalogues: 1, families: 16, models: 200, chain: true, ar: 'الغسيل وتركيز الذهب', en: 'Washing & gold concentration' },
  { code: 'BXC-06', catalogues: 1, families: 12, models: 325, chain: true, ar: 'معالجة الخام ومحطاتها', en: 'Ore processing & plants' },
  { code: 'BXC-07', catalogues: 1, families: 17, models: 174, chain: true, ar: 'المضخات ونقل اللب', en: 'Pumps & slurry handling' },
  { code: 'BXC-08', catalogues: 1, families: 6, models: 144, chain: true, ar: 'الصهر والتنقية', en: 'Smelting & refining' },
  { code: 'BXC-09', catalogues: 1, families: 16, models: 294, chain: true, ar: 'المختبر والتحليل', en: 'Laboratory & assay' },
  { code: 'BXC-10', catalogues: 1, families: 12, models: 201, chain: true, ar: 'دعم الأسطول', en: 'Fleet support' },
  // Licensed buyers only: a card on the hub, no products or download.
  { code: 'BXC-11', catalogues: 1, families: 2, models: 80, chain: false, ar: 'كيماويات المعالجة', en: 'Process chemicals' },
  { code: 'BXS-01 · BXS-02', catalogues: 2, families: 17, models: 227, chain: false, ar: 'السلامة ومرافق الموقع', en: 'Safety & site facilities' }
]

type Totals = { catalogues: number, families: number, models: number }
const total = (list: MiningCatalogue[]): Totals => list.reduce(
  (t, c) => ({ catalogues: t.catalogues + c.catalogues, families: t.families + c.families, models: t.models + c.models }),
  { catalogues: 0, families: 0, models: 0 })

export const MINING_CHAIN = MINING_CATALOGUES.filter(c => c.chain)

// all: every gold-mining catalogue (12 / 177 / 3,206 on 4 Dec 2026). Every page uses it, worded as the owner set it
// on 4 Dec 2026 12:20: "more than 3,000 products from 12 catalogues". chain: the nine downloadable catalogues
// (9 / 158 / 2,899), kept for reference only; no page prints it.
export const MINING_TOTALS = { all: total(MINING_CATALOGUES), chain: total(MINING_CHAIN) }

/** The largest round thousand below n, for "more than 3,000" (never "more than" an exact count). */
export const thousandsBelow = (n: number): number => Math.floor((n - 1) / 1000) * 1000

/** Families and models of one catalogue entry, for the stage data. */
export const coverCounts = (code: string): { families: number, models: number } => {
  const c = MINING_CATALOGUES.find(x => x.code === code)
  if (!c) throw new Error(`Unknown gold-mining catalogue ${code}`)
  return { families: c.families, models: c.models }
}

export const fmtCount = (n: number): string => n.toLocaleString('en-US')
