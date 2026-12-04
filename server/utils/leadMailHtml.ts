// HTML body of the internal lead mail (sales@ with a copy to info@).
//
// Owner report, 4 Dec 2026: mails from the gold-mining pages opened on the iPhone with the table pushed
// off the left edge and the values cut off. Cause: «صفحة الدخول» and «أُرسل من» hold the page link with its
// gclid and UTM parameters, about 120 characters with no space, and a table cell grows to fit the longest
// word. Mails sent before the attribution rows existed (PR #78, 3 Dec) had no such row, so they looked fine.
// Any visit from an ad, on any section, carries those parameters.
//
// What keeps the table inside the screen in every mail client:
// - table-layout: fixed with a fixed label column, so the value column cannot grow past the table;
// - long values break (overflow-wrap / word-break) instead of widening the cell;
// - page rows show the path only, linked to the full address: the parameters are already summed up in
//   «مصدر الزيارة», and the plain-text part of the mail keeps the full addresses;
// - numbers, emails and links sit in a left-to-right span, so "+974 51505014" no longer shows as "51505014 974+".

export type LeadMailCell = 'text' | 'ltr' | 'page'
export type LeadMailRow = [label: string, value: string, kind?: LeadMailCell]

export interface LeadMailHtmlInput {
  title: string
  productName?: string
  productUrl?: string
  rows: LeadMailRow[]
  message?: string
  emptyValue: string
  siteUrl?: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const BREAK = 'word-break: break-word; overflow-wrap: anywhere; word-wrap: break-word;'
const LTR = 'direction: ltr; unicode-bidi: embed;'

function pageLink (value: string, siteUrl: string): string {
  const shown = value.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0] || '/'
  const href = /^https?:\/\//i.test(value) ? value : siteUrl + (value.startsWith('/') ? value : `/${value}`)
  return `<a href="${esc(href)}" dir="ltr" style="${LTR} color: #b87500; font-weight: 600; text-decoration: underline;">${esc(shown)}</a>`
}

function cell (value: string, kind: LeadMailCell, emptyValue: string, siteUrl: string): string {
  if (!value || value === emptyValue) return esc(emptyValue)
  if (kind === 'page') return pageLink(value, siteUrl)
  if (kind === 'ltr') return `<span dir="ltr" style="${LTR}">${esc(value)}</span>`
  return esc(value)
}

export function leadMailHtml (input: LeadMailHtmlInput): string {
  const siteUrl = input.siteUrl || 'https://www.bestolex.com'
  const rows = input.rows.map(([label, value, kind = 'text'], i) => `
            <tr>
              <td width="118" style="width: 118px; padding: 10px 0 10px 10px; color: #777777; font-weight: bold; vertical-align: top; text-align: right;${i ? ' border-top: 1px solid #f0f0f0;' : ''}">${esc(label)}:</td>
              <td style="padding: 10px 0; color: #111111; font-weight: 600; vertical-align: top; text-align: right; ${BREAK}${i ? ' border-top: 1px solid #f0f0f0;' : ''}">${cell(value, kind, input.emptyValue, siteUrl)}</td>
            </tr>`).join('')

  const product = input.productName
    ? `<div style="background-color: #fff9ed; border: 2px solid #fce3b5; border-radius: 12px; padding: 16px 18px; margin-bottom: 22px; ${BREAK}">
            <div style="font-size: 13px; color: #b87500; font-weight: bold; margin-bottom: 6px;">المنتج المطلوب:</div>
            <div style="font-size: 19px; color: #191919; font-weight: 800; line-height: 1.5;">${esc(input.productName)}</div>
            ${input.productUrl ? `<div style="font-size: 13px; margin-top: 8px;"><a href="${esc(input.productUrl)}" style="color: #E99E05; font-weight: bold;">فتح صفحة المنتج</a></div>` : ''}
          </div>`
    : ''

  return `
    <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; direction: rtl; text-align: right; background-color: #f4f6f9; padding: 16px 10px; color: #333333;">
      <div style="max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e1e8ed;">
        <div style="background: #191919; padding: 22px 20px; text-align: center; border-bottom: 4px solid #E99E05;">
          <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: bold;">${esc(input.title)}</h1>
          <p style="color: #E99E05; margin: 8px 0 0 0; font-size: 14px; font-weight: 600;">موقع بيستوليكس</p>
        </div>
        <div style="padding: 22px 18px;">
          ${product}
          <table role="presentation" dir="rtl" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 22px; font-size: 15px; line-height: 1.5;">${rows}
          </table>
          <h3 style="color: #191919; border-bottom: 2px solid #f0f0f0; padding-bottom: 8px; margin: 0 0 12px;">الرسالة:</h3>
          <div style="background: #f9fbfd; border-radius: 8px; padding: 14px; border-right: 4px solid #191919; font-size: 14px; line-height: 1.7; color: #444444; ${BREAK}">
            ${input.message ? esc(input.message).replace(/\n/g, '<br>') : '<em style="color: #999999;">لا توجد رسالة</em>'}
          </div>
        </div>
      </div>
    </div>`
}
