// Countries for the gold-mining request forms (/quote and the quick form on family pages).
// Order agreed in the mining-campaign request list (3 Dec 2026): Sudan and the region first,
// then Africa, then Qatar, then "Other" with a free-text field. `dial` fills the phone prefix.
export interface LeadCountry { id: string, ar: string, en: string, dial: string }

export const LEAD_COUNTRIES: LeadCountry[] = [
  { id: 'SD', ar: 'السودان', en: 'Sudan', dial: '+249' },
  { id: 'SS', ar: 'جنوب السودان', en: 'South Sudan', dial: '+211' },
  { id: 'EG', ar: 'مصر', en: 'Egypt', dial: '+20' },
  { id: 'SA', ar: 'السعودية', en: 'Saudi Arabia', dial: '+966' },
  { id: 'LY', ar: 'ليبيا', en: 'Libya', dial: '+218' },
  { id: 'TD', ar: 'تشاد', en: 'Chad', dial: '+235' },
  { id: 'MR', ar: 'موريتانيا', en: 'Mauritania', dial: '+222' },
  { id: 'OM', ar: 'عُمان', en: 'Oman', dial: '+968' },
  { id: 'AE', ar: 'الإمارات', en: 'United Arab Emirates', dial: '+971' },
  { id: 'DZ', ar: 'الجزائر', en: 'Algeria', dial: '+213' },
  { id: 'GH', ar: 'غانا', en: 'Ghana', dial: '+233' },
  { id: 'ZW', ar: 'زيمبابوي', en: 'Zimbabwe', dial: '+263' },
  { id: 'TZ', ar: 'تنزانيا', en: 'Tanzania', dial: '+255' },
  { id: 'ZA', ar: 'جنوب أفريقيا', en: 'South Africa', dial: '+27' },
  { id: 'ZM', ar: 'زامبيا', en: 'Zambia', dial: '+260' },
  { id: 'NG', ar: 'نيجيريا', en: 'Nigeria', dial: '+234' },
  { id: 'KE', ar: 'كينيا', en: 'Kenya', dial: '+254' },
  { id: 'UG', ar: 'أوغندا', en: 'Uganda', dial: '+256' },
  { id: 'SL', ar: 'سيراليون', en: 'Sierra Leone', dial: '+232' },
  { id: 'LR', ar: 'ليبيريا', en: 'Liberia', dial: '+231' },
  { id: 'ET', ar: 'إثيوبيا', en: 'Ethiopia', dial: '+251' },
  { id: 'MZ', ar: 'موزمبيق', en: 'Mozambique', dial: '+258' },
  { id: 'MW', ar: 'مالاوي', en: 'Malawi', dial: '+265' },
  { id: 'RW', ar: 'رواندا', en: 'Rwanda', dial: '+250' },
  { id: 'ML', ar: 'مالي', en: 'Mali', dial: '+223' },
  { id: 'BF', ar: 'بوركينا فاسو', en: 'Burkina Faso', dial: '+226' },
  { id: 'GN', ar: 'غينيا', en: 'Guinea', dial: '+224' },
  { id: 'NE', ar: 'النيجر', en: 'Niger', dial: '+227' },
  { id: 'QA', ar: 'قطر', en: 'Qatar', dial: '+974' }
]

export const OTHER_COUNTRY = 'OTHER'

export const findCountry = (id: string) => LEAD_COUNTRIES.find(c => c.id === id)

// "السودان / Sudan" for the mail and the WhatsApp message; the free text for "Other".
export function countryLabel (id: string, other = ''): string {
  if (id === OTHER_COUNTRY) return other.trim() ? `${other.trim()} (بلد آخر / Other)` : 'بلد آخر / Other'
  const c = findCountry(id)
  return c ? `${c.ar} / ${c.en}` : ''
}

// Phone prefix follows the chosen country while the visitor has not typed a number yet.
export function nextPhone (phone: string, fromId: string, toId: string): string {
  const prev = findCountry(fromId)?.dial || ''
  const next = findCountry(toId)?.dial || ''
  const p = phone.trim()
  if (!p || p === prev || p === '+') return next ? `${next} ` : p
  return phone
}
