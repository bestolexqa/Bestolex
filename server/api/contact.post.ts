import { useServerSupabase } from '~~/server/utils/supabase'
import { isMailConfigured, leadRecipients, sendLeadMail } from '~~/server/utils/leadMailer'
import { REQUEST_TYPES, REQUEST_ID_RE, requestNumber, requestTypeLabel } from '~~/utils/leads'
import { ATTRIBUTION_KEYS } from '~~/utils/attribution'

// Receives the product quote form and the contact form.
// Required: a name, plus a phone number or an email (item 21: fewer required fields).
// Optional: company, job title, request type, product, project location, message.

const clip = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Channels: "form" (a form sent from the page), "email" ("send the request" on /quote and /gold-mining/quote),
// "whatsapp" (the same two pages save the request, then open WhatsApp with the same request number).
const CHANNELS = ['form', 'email', 'whatsapp'] as const
const ATTR_EXTRA = ['landing_page', 'referrer', 'first_seen', 'returning', 'visit_landing_page', 'submit_page'] as const

// Only known keys, short strings: the browser sends this, so it is never trusted further.
function cleanAttribution (raw: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (!raw || typeof raw !== 'object') return out
  for (const k of [...ATTRIBUTION_KEYS, ...ATTR_EXTRA]) {
    const v = clip((raw as Record<string, unknown>)[k], 500)
    if (v) out[k] = v
  }
  return out
}

// "google / cpc / mining-ar" or "Google Ads (gclid)" or the referring site, for the sales mail.
function sourceLabel (a: Record<string, string>): string {
  const utm = [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(' / ')
  if (utm) return utm + (a.gclid || a.gbraid || a.wbraid ? ' (Google Ads)' : '')
  if (a.gclid || a.gbraid || a.wbraid) return 'Google Ads'
  if (a.referrer) return a.referrer
  return 'مباشر أو غير معروف'
}

// Per-IP limit (strategy 2027, P0): a buyer sends one or two requests; a burst is a script.
// The count lives in the warm server instance, which is enough to stop simple floods without
// a separate store. Lines tagged [lead-alert] are the ones to watch in the Vercel logs.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 8
const hits = new Map<string, number[]>()
function overLimit (ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter(at => now - at < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (!times.some(at => now - at < WINDOW_MS)) hits.delete(key)
  }
  return recent.length > MAX_PER_WINDOW
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (overLimit(ip)) {
    console.warn(`[lead-alert] rate_limited ip=${ip}`)
    throw createError({ statusCode: 429, statusMessage: 'Too many requests, please try again in a few minutes', data: { reason: 'rate_limited' } })
  }
  const body = (await readBody(event)) || {}

  // Honeypot: the forms carry a hidden "website" field that people never see. Bots that fill
  // every field get the normal answer, but nothing is mailed or stored.
  if (clip(body.website, 200)) {
    console.warn('[lead] honeypot field filled; request dropped')
    return { success: true, requestId: REQUEST_ID_RE.test(String(body.requestId || '')) ? body.requestId : requestNumber() }
  }
  const requestId = REQUEST_ID_RE.test(String(body.requestId || '')) ? String(body.requestId) : requestNumber()
  const channel = CHANNELS.includes(body.channel) ? body.channel as typeof CHANNELS[number] : 'form'
  const formName = clip(body.formName, 60)
  const attribution = cleanAttribution(body.attribution)
  // config is read inside the mailer now
  const supabase = useServerSupabase()

  const lead = {
    name: clip(body.name, 120),
    company: clip(body.company, 160),
    jobTitle: clip(body.jobTitle, 120),
    email: clip(body.email, 160),
    phone: clip(body.phone, 40),
    requestType: REQUEST_TYPES.some(r => r.id === body.requestType) ? String(body.requestType) : '',
    location: clip(body.location, 160),
    country: clip(body.country, 80),
    productId: clip(body.productId, 120),
    productName: clip(body.productName, 300),
    categoryTitle: clip(body.categoryTitle, 160),
    productUrl: clip(body.productUrl, 500),
    message: clip(body.message, 5000),
    // Gold-mining project request (/gold-mining/quote with an empty list, and the family quick form)
    equipment: clip(body.equipment, 500),
    capacity: clip(body.capacity, 120),
    oreType: clip(body.oreType, 80),
    powerSource: clip(body.powerSource, 80),
    projectStage: clip(body.projectStage, 80),
    timeline: clip(body.timeline, 80),
    licenseNumber: clip(body.licenseNumber, 120)
  }

  if (!lead.name || (!lead.phone && !lead.email)) {
    throw createError({ statusCode: 400, statusMessage: 'A name and a phone number or email are required' })
  }
  if (lead.email && !EMAIL_RE.test(lead.email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email address' })
  }
  if (lead.productUrl && !/^https?:\/\//.test(lead.productUrl)) lead.productUrl = ''

  const isQuote = !!body.isQuoteRequest || !!lead.productName || lead.requestType === 'quote'
  const typeAr = requestTypeLabel(lead.requestType, 'ar')
  const productName = lead.productName || 'غير محدد'
  const na = 'غير محدد'

  // Details that have no column of their own in quote_requests are kept in the message.
  const extraLines = [
    `رقم الطلب: ${requestId}`,
    lead.country && `الدولة: ${lead.country}`,
    typeAr && `نوع الطلب: ${typeAr}`,
    lead.location && `موقع المشروع: ${lead.location}`,
    lead.company && `مقدم الطلب: ${lead.name}`,
    lead.equipment && `المعدات المطلوبة: ${lead.equipment}`,
    lead.capacity && `الطاقة المطلوبة: ${lead.capacity}`,
    lead.oreType && `نوع الخام: ${lead.oreType}`,
    lead.powerSource && `مصدر الطاقة: ${lead.powerSource}`,
    lead.projectStage && `المشروع: ${lead.projectStage}`,
    lead.timeline && `موعد الشراء المتوقع: ${lead.timeline}`,
    lead.licenseNumber && `رقم الترخيص: ${lead.licenseNumber}`,
    channel === 'whatsapp' && 'القناة: واتساب (فتح العميل واتساب بعد حفظ الطلب)'
  ].filter(Boolean) as string[]
  const storedMessage = [lead.message, extraLines.join('\n')].filter(Boolean).join('\n\n')

  let stored = false
  const storedAttribution = { ...attribution, channel, form_name: formName || null, country: lead.country || null, request_id: requestId }
  if (supabase) {
    try {
      const row: Record<string, unknown> = {
        company_name: lead.company || lead.name,
        job_title: lead.jobTitle || na,
        email: lead.email || na,
        phone: lead.phone || na,
        product_id: lead.productId || null,
        product_name: lead.productName || null,
        category_title: lead.categoryTitle || null,
        product_url: lead.productUrl || null,
        message: storedMessage,
        is_quote_request: isQuote,
        status: 'new',
        attribution: storedAttribution
      }
      let { error: dbError } = await supabase.from('quote_requests').insert([row])
      // The attribution column is added by supabase/migrations/20261203_quote_requests_attribution.sql;
      // until it exists the lead is still stored, without it.
      if (dbError && /attribution/.test(String(dbError.message || ''))) {
        console.warn('[lead] attribution column missing; storing without it')
        delete row.attribution
        ;({ error: dbError } = await supabase.from('quote_requests').insert([row]))
      }
      if (dbError) console.warn('Supabase quote insertion error:', dbError)
      else stored = true
    } catch (dbErr) {
      console.warn('Supabase quote insertion error:', dbErr)
    }
  }

  // Nobody reads the logs in real time, so a lead that missed the database says so in its own mail.
  if (!stored) console.error(`[lead-alert] db_insert_failed ${requestId}`)
  const subject = (stored ? '' : '⚠ غير محفوظ في قاعدة البيانات · ') + (isQuote
    ? `طلب ${typeAr || 'عرض سعر'}: ${productName} - من ${lead.name}`
    : `رسالة جديدة من الموقع${typeAr ? ` (${typeAr})` : ''}: ${lead.name}`) + ` [${requestId}]`

  const rows: [string, string][] = [
    ['رقم الطلب', requestId],
    ...(stored ? [] : [['حفظ الطلب', '⚠ لم يُحفظ في قاعدة البيانات، أضِفه إلى السجل يدوياً'] as [string, string]]),
    ['الاسم', lead.name],
    ['الشركة', lead.company || na],
    ['المسمى الوظيفي', lead.jobTitle || na],
    ['رقم الهاتف', lead.phone || na],
    ['البريد الإلكتروني', lead.email || na],
    ['نوع الطلب', typeAr || na],
    ['موقع المشروع', lead.location || na],
    ['الدولة', lead.country || na],
    ['المنتج', productName],
    ['القسم', lead.categoryTitle || na],
    ['القناة', channel === 'whatsapp' ? 'واتساب' : channel === 'email' ? 'نموذج الطلب (إرسال)' : 'نموذج'],
    ['مصدر الزيارة', sourceLabel(attribution)],
    ['صفحة الدخول', attribution.landing_page || na],
    ['أُرسل من', attribution.submit_page || na]
  ]

  const plainText = [
    '===============================================',
    isQuote ? 'طلب جديد من الموقع (New Website Request)' : 'رسالة جديدة من تواصل معنا (New Contact Message)',
    '===============================================',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    lead.productUrl ? `رابط المنتج: ${lead.productUrl}` : '',
    '',
    'الرسالة:',
    lead.message || 'لا توجد رسالة'
  ].join('\n')

  const htmlRows = rows.map(([k, v], i) => `
            <tr${i ? ' style="border-top: 1px solid #f5f5f5;"' : ''}>
              <td style="padding: 10px 0; color: #777; width: 140px; font-weight: bold;">${esc(k)}:</td>
              <td style="padding: 10px 0; color: #111; font-weight: 600;">${esc(v)}</td>
            </tr>`).join('')

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; direction: rtl; text-align: right; background-color: #f4f6f9; padding: 30px; color: #333;">
      <div style="max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e1e8ed;">
        <div style="background: #191919; padding: 25px 30px; text-align: center; border-bottom: 4px solid #E99E05;">
          <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: bold;">${esc(isQuote ? `طلب ${typeAr || 'عرض سعر'}` : 'رسالة من صفحة تواصل معنا')}</h1>
          <p style="color: #E99E05; margin: 8px 0 0 0; font-size: 14px; font-weight: 600;">موقع بيستوليكس</p>
        </div>
        <div style="padding: 30px;">
          ${lead.productName ? `<div style="background-color: #fff9ed; border: 2px solid #fce3b5; border-radius: 12px; padding: 20px; margin-bottom: 25px;">
            <div style="font-size: 13px; color: #b87500; font-weight: bold; margin-bottom: 6px;">المنتج المطلوب:</div>
            <div style="font-size: 20px; color: #191919; font-weight: 800;">${esc(lead.productName)}</div>
            ${lead.productUrl ? `<div style="font-size: 13px; margin-top: 8px;"><a href="${esc(lead.productUrl)}" style="color: #E99E05; font-weight: bold;">فتح صفحة المنتج</a></div>` : ''}
          </div>` : ''}
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px; font-size: 15px;">${htmlRows}
          </table>
          <h3 style="color: #191919; border-bottom: 2px solid #f0f0f0; padding-bottom: 8px;">الرسالة:</h3>
          <div style="background: #f9fbfd; border-radius: 8px; padding: 15px; border-right: 4px solid #191919; font-size: 14px; line-height: 1.6; color: #444;">
            ${lead.message ? esc(lead.message).replace(/\n/g, '<br>') : '<em style="color: #999;">لا توجد رسالة</em>'}
          </div>
        </div>
      </div>
    </div>`

  console.log('=== WEBSITE REQUEST ===')
  console.log('Subject:', subject)
  console.log(plainText)

  // A lead counts as received only once it is in the mailbox or in the
  // database. Answering "sent" on a failure is what lost every request
  // until 26 Nov 2026, so the handler now fails loudly instead.
  let mailError: unknown = null
  if (isMailConfigured()) {
    try {
      const messageId = await sendLeadMail({
        subject,
        text: plainText,
        html: htmlContent,
        replyTo: lead.email || undefined
      })
      console.log(`[lead] delivered to ${leadRecipients()} (${messageId})`)
      // The customer's confirmation is a courtesy: a failure is logged and the request still counts as sent.
      const confirmed = lead.email ? await sendCustomerConfirmation(lead.email, requestId, isEnglishPage(attribution)) : false
      return { success: true, requestId, messageId, stored, confirmed }
    } catch (error) {
      mailError = error
      console.error('[lead] SMTP delivery failed:', error)
    }
  } else {
    console.error('[lead] SMTP is not configured; no mail was sent')
  }

  if (stored) {
    // The mailbox is down but the request is safe in the database. Mark the row, so the
    // dashboard shows which requests never reached the inbox.
    console.error(`[lead-alert] mail_failed ${requestId} (stored)`)
    const admin = useSupabaseAdmin()
    if (admin) {
      try {
        await admin.from('quote_requests').update({ attribution: { ...storedAttribution, mail_status: 'failed' } }).eq('attribution->>request_id', requestId)
      } catch (markErr) {
        console.warn('[lead] could not mark mail_status on the stored row:', markErr)
      }
    }
    return { success: true, requestId, stored: true, mailDelivered: false }
  }

  console.error(`[lead-alert] lost ${requestId}: neither stored nor mailed`)

  throw createError({
    statusCode: 502,
    statusMessage: 'Lead could not be delivered',
    data: {
      reason: mailError ? 'smtp_failed' : 'smtp_not_configured',
      detail: mailError ? String(mailError) : 'SMTP_USER / SMTP_PASS are not set'
    }
  })
})

// The visitor's language: the page the form was sent from (/en/... is English).
function isEnglishPage (a: Record<string, any>): boolean {
  return /^\/en(\/|\?|$)/.test(String(a.submit_page || a.landing_page || ''))
}

// Customer confirmation with the request number (merged proposal, approved by the owner on 4 Dec 2026).
// It carries the request number and fixed text only: nothing the visitor typed is echoed back, so the form
// cannot be used to send someone else a message through the company's mailbox.
async function sendCustomerConfirmation (to: string, requestId: string, en: boolean): Promise<boolean> {
  const phone = '+974 51505014'
  const subject = en ? `We received your request ${requestId} - Bestolex` : `استلمنا طلبك ${requestId} - بيستوليكس`
  const lines = en
    ? [
        'Hello,',
        `Thank you for contacting Bestolex Trading of Heavy Equipment and Machinery W.L.L. We have received your request. Its number is ${requestId}; please quote it whenever you contact us.`,
        'We reply during Doha business hours (GMT+3): 7:00 to 18:00, Sunday to Thursday and Saturday.',
        `Phone and WhatsApp: ${phone} · info@bestolex.com`,
        `We only ever ask for payment to the company's official bank account. If you receive a request to pay any other account, contact us on ${phone} before you pay.`,
        'Bestolex Team'
      ]
    : [
        'مرحباً،',
        `شكراً لتواصلك مع بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م). استلمنا طلبك ورقمه ${requestId}، فاذكره في أي تواصل معنا.`,
        'نرد عليك خلال ساعات العمل بتوقيت الدوحة (GMT+3): من 7:00 إلى 18:00، الأحد إلى الخميس والسبت.',
        `الهاتف وواتساب: ${phone} · info@bestolex.com`,
        `لا نطلب الدفع إلا إلى الحساب البنكي الرسمي باسم الشركة. إن وصلك طلب دفع إلى حساب آخر، فتواصل معنا على ${phone} قبل أي تحويل.`,
        'فريق بيستوليكس'
      ]
  const html = `<div dir="${en ? 'ltr' : 'rtl'}" style="font-family: ${en ? 'Arial' : 'Tahoma, Arial'}, sans-serif; background: #f4f5f5; padding: 24px; color: #191919;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e1e3e3;">
    <div style="background: #191919; padding: 18px 24px; border-bottom: 4px solid #E99E05;">
      <div style="color: #ffffff; font-size: 18px; font-weight: bold;">${en ? 'Bestolex' : 'بيستوليكس'}</div>
    </div>
    <div style="padding: 24px; font-size: 15px; line-height: 1.8;">
      <p style="margin: 0 0 12px;">${esc(lines[0])}</p>
      <p style="margin: 0 0 12px;">${esc(lines[1])}</p>
      <p style="margin: 0 0 16px; font-size: 20px; font-weight: bold; color: #191919;" dir="ltr">${esc(requestId)}</p>
      <p style="margin: 0 0 12px;">${esc(lines[2])}</p>
      <p style="margin: 0 0 12px;">${esc(lines[3])}</p>
      <p style="margin: 0 0 16px; padding: 12px; background: #fff6e3; border-radius: 8px; font-size: 14px;">${esc(lines[4])}</p>
      <p style="margin: 0;">${esc(lines[5])}</p>
    </div>
  </div>
</div>`
  try {
    await sendLeadMail({ to, subject, text: lines.join('\n\n'), html, fromName: 'Bestolex' })
    return true
  } catch (err) {
    console.warn(`[lead] customer confirmation for ${requestId} failed:`, err)
    return false
  }
}
