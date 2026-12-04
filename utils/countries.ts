// Countries for the gold-mining request forms (/quote and the quick form on family pages):
// every African country and the Middle East (owner request, 3 Dec 2026), then "Other" with a
// free-text field. `dial` fills the phone prefix when the country is chosen.
// Egypt is listed once, under Africa. Israel is not listed (no trade relations with Qatar), and Iran was
// removed on the owner's decision (4 Dec 2026, sanctions screening).
export interface LeadCountry { id: string, ar: string, en: string, dial: string, region: 'africa' | 'middle-east' }

const AF = 'africa' as const
const ME = 'middle-east' as const

export const LEAD_COUNTRIES: LeadCountry[] = [
  // Africa (54)
  { id: 'DZ', ar: 'الجزائر', en: 'Algeria', dial: '+213', region: AF },
  { id: 'AO', ar: 'أنغولا', en: 'Angola', dial: '+244', region: AF },
  { id: 'BJ', ar: 'بنين', en: 'Benin', dial: '+229', region: AF },
  { id: 'BW', ar: 'بوتسوانا', en: 'Botswana', dial: '+267', region: AF },
  { id: 'BF', ar: 'بوركينا فاسو', en: 'Burkina Faso', dial: '+226', region: AF },
  { id: 'BI', ar: 'بوروندي', en: 'Burundi', dial: '+257', region: AF },
  { id: 'CV', ar: 'الرأس الأخضر', en: 'Cabo Verde', dial: '+238', region: AF },
  { id: 'CM', ar: 'الكاميرون', en: 'Cameroon', dial: '+237', region: AF },
  { id: 'CF', ar: 'جمهورية أفريقيا الوسطى', en: 'Central African Republic', dial: '+236', region: AF },
  { id: 'TD', ar: 'تشاد', en: 'Chad', dial: '+235', region: AF },
  { id: 'KM', ar: 'جزر القمر', en: 'Comoros', dial: '+269', region: AF },
  { id: 'CG', ar: 'الكونغو', en: 'Congo (Republic)', dial: '+242', region: AF },
  { id: 'CD', ar: 'الكونغو الديمقراطية', en: 'DR Congo', dial: '+243', region: AF },
  { id: 'CI', ar: 'ساحل العاج', en: 'Côte d’Ivoire', dial: '+225', region: AF },
  { id: 'DJ', ar: 'جيبوتي', en: 'Djibouti', dial: '+253', region: AF },
  { id: 'EG', ar: 'مصر', en: 'Egypt', dial: '+20', region: AF },
  { id: 'GQ', ar: 'غينيا الاستوائية', en: 'Equatorial Guinea', dial: '+240', region: AF },
  { id: 'ER', ar: 'إريتريا', en: 'Eritrea', dial: '+291', region: AF },
  { id: 'SZ', ar: 'إسواتيني', en: 'Eswatini', dial: '+268', region: AF },
  { id: 'ET', ar: 'إثيوبيا', en: 'Ethiopia', dial: '+251', region: AF },
  { id: 'GA', ar: 'الغابون', en: 'Gabon', dial: '+241', region: AF },
  { id: 'GM', ar: 'غامبيا', en: 'Gambia', dial: '+220', region: AF },
  { id: 'GH', ar: 'غانا', en: 'Ghana', dial: '+233', region: AF },
  { id: 'GN', ar: 'غينيا', en: 'Guinea', dial: '+224', region: AF },
  { id: 'GW', ar: 'غينيا بيساو', en: 'Guinea-Bissau', dial: '+245', region: AF },
  { id: 'KE', ar: 'كينيا', en: 'Kenya', dial: '+254', region: AF },
  { id: 'LS', ar: 'ليسوتو', en: 'Lesotho', dial: '+266', region: AF },
  { id: 'LR', ar: 'ليبيريا', en: 'Liberia', dial: '+231', region: AF },
  { id: 'LY', ar: 'ليبيا', en: 'Libya', dial: '+218', region: AF },
  { id: 'MG', ar: 'مدغشقر', en: 'Madagascar', dial: '+261', region: AF },
  { id: 'MW', ar: 'مالاوي', en: 'Malawi', dial: '+265', region: AF },
  { id: 'ML', ar: 'مالي', en: 'Mali', dial: '+223', region: AF },
  { id: 'MR', ar: 'موريتانيا', en: 'Mauritania', dial: '+222', region: AF },
  { id: 'MU', ar: 'موريشيوس', en: 'Mauritius', dial: '+230', region: AF },
  { id: 'MA', ar: 'المغرب', en: 'Morocco', dial: '+212', region: AF },
  { id: 'MZ', ar: 'موزمبيق', en: 'Mozambique', dial: '+258', region: AF },
  { id: 'NA', ar: 'ناميبيا', en: 'Namibia', dial: '+264', region: AF },
  { id: 'NE', ar: 'النيجر', en: 'Niger', dial: '+227', region: AF },
  { id: 'NG', ar: 'نيجيريا', en: 'Nigeria', dial: '+234', region: AF },
  { id: 'RW', ar: 'رواندا', en: 'Rwanda', dial: '+250', region: AF },
  { id: 'ST', ar: 'ساو تومي وبرينسيب', en: 'São Tomé and Príncipe', dial: '+239', region: AF },
  { id: 'SN', ar: 'السنغال', en: 'Senegal', dial: '+221', region: AF },
  { id: 'SC', ar: 'سيشل', en: 'Seychelles', dial: '+248', region: AF },
  { id: 'SL', ar: 'سيراليون', en: 'Sierra Leone', dial: '+232', region: AF },
  { id: 'SO', ar: 'الصومال', en: 'Somalia', dial: '+252', region: AF },
  { id: 'ZA', ar: 'جنوب أفريقيا', en: 'South Africa', dial: '+27', region: AF },
  { id: 'SS', ar: 'جنوب السودان', en: 'South Sudan', dial: '+211', region: AF },
  { id: 'SD', ar: 'السودان', en: 'Sudan', dial: '+249', region: AF },
  { id: 'TZ', ar: 'تنزانيا', en: 'Tanzania', dial: '+255', region: AF },
  { id: 'TG', ar: 'توغو', en: 'Togo', dial: '+228', region: AF },
  { id: 'TN', ar: 'تونس', en: 'Tunisia', dial: '+216', region: AF },
  { id: 'UG', ar: 'أوغندا', en: 'Uganda', dial: '+256', region: AF },
  { id: 'ZM', ar: 'زامبيا', en: 'Zambia', dial: '+260', region: AF },
  { id: 'ZW', ar: 'زيمبابوي', en: 'Zimbabwe', dial: '+263', region: AF },
  // Middle East (14)
  { id: 'BH', ar: 'البحرين', en: 'Bahrain', dial: '+973', region: ME },
  { id: 'CY', ar: 'قبرص', en: 'Cyprus', dial: '+357', region: ME },
  { id: 'IQ', ar: 'العراق', en: 'Iraq', dial: '+964', region: ME },
  { id: 'JO', ar: 'الأردن', en: 'Jordan', dial: '+962', region: ME },
  { id: 'KW', ar: 'الكويت', en: 'Kuwait', dial: '+965', region: ME },
  { id: 'LB', ar: 'لبنان', en: 'Lebanon', dial: '+961', region: ME },
  { id: 'OM', ar: 'عُمان', en: 'Oman', dial: '+968', region: ME },
  { id: 'PS', ar: 'فلسطين', en: 'Palestine', dial: '+970', region: ME },
  { id: 'QA', ar: 'قطر', en: 'Qatar', dial: '+974', region: ME },
  { id: 'SA', ar: 'السعودية', en: 'Saudi Arabia', dial: '+966', region: ME },
  { id: 'SY', ar: 'سوريا', en: 'Syria', dial: '+963', region: ME },
  { id: 'TR', ar: 'تركيا', en: 'Türkiye', dial: '+90', region: ME },
  { id: 'AE', ar: 'الإمارات', en: 'United Arab Emirates', dial: '+971', region: ME },
  { id: 'YE', ar: 'اليمن', en: 'Yemen', dial: '+967', region: ME }
]

export const OTHER_COUNTRY = 'OTHER'

export const findCountry = (id: string) => LEAD_COUNTRIES.find(c => c.id === id)

// Alphabetical order in the visitor's language. Arabic ignores the article "ال" and treats
// أ / إ / آ as ا, so الجزائر sorts under ج and إثيوبيا sorts with the other alif names.
const sortKey = (c: LeadCountry, locale: string) => locale === 'ar'
  ? c.ar.replace(/^ال/, '').replace(/[أإآ]/g, 'ا')
  : c.en
export function countryGroups (locale: string) {
  const sorted = (region: LeadCountry['region']) => LEAD_COUNTRIES
    .filter(c => c.region === region)
    .sort((a, b) => sortKey(a, locale).localeCompare(sortKey(b, locale), locale === 'ar' ? 'ar' : 'en'))
  return [
    { id: 'africa', label: locale === 'ar' ? 'أفريقيا' : 'Africa', countries: sorted(AF) },
    { id: 'middle-east', label: locale === 'ar' ? 'الشرق الأوسط' : 'Middle East', countries: sorted(ME) }
  ]
}

// Option text with the dialling code: "السودان (+249)". Left-to-right marks keep "+249" in
// order inside Arabic; Chrome's closed <select> ignores the isolate characters.
export const countryOption = (c: LeadCountry, locale: string) =>
  locale === 'ar' ? `${c.ar} (\u200E${c.dial}\u200E)` : `${c.en} (${c.dial})`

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
