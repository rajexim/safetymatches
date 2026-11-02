import { getRecaptchaToken, recaptchaActionFromFields } from './recaptcha'

function isMailSuccess(res, data) {
  return res.ok && (data.success === true || data.success === 'true' || data.ok === true)
}

function scrub(value, max = 500) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max)
}

function foldExtras(baseMessage, extras) {
  const lines = extras.filter((line) => line && !baseMessage.includes(line))
  return [baseMessage, lines.join('\n')].filter(Boolean).join('\n\n') || 'No additional notes provided.'
}

function buildPayload({ type, fields = {} }) {
  const isRfq = type === 'rfq'
  return {
    source: isRfq ? 'rfq' : 'contact',
    type: isRfq ? 'rfq' : 'contact',
    name: scrub(fields.name, 120),
    email: scrub(fields.email, 160),
    phone: scrub(fields.phone, 80),
    company: scrub(fields.company, 160),
    country: scrub(fields.country, 160),
    product: scrub(fields.product, 160),
    orderVolume: scrub(fields.orderVolume, 160),
    customBranding: scrub(fields.customBranding, 200),
    notes: scrub(fields.notes, 4000),
    message: foldExtras(scrub(fields.message, 4000), [
      fields.company && `Company: ${scrub(fields.company, 160)}`,
      fields.country && `Country / Port: ${scrub(fields.country, 160)}`,
      fields.product && `Product: ${scrub(fields.product, 160)}`,
      fields.orderVolume && `Order volume: ${scrub(fields.orderVolume, 160)}`,
      fields.customBranding && `Custom branding: ${scrub(fields.customBranding, 200)}`,
      fields.notes && `Notes: ${scrub(fields.notes, 4000)}`,
    ]),
  }
}

export async function submitInquiry({ type, fields }) {
  const payload = buildPayload({ type, fields })
  const recaptchaToken = await getRecaptchaToken(recaptchaActionFromFields(payload))
  const res = await fetch('/api/inquiry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ ...payload, recaptchaToken }),
  })
  const data = await res.json().catch(() => ({}))
  if (!isMailSuccess(res, data)) {
    throw new Error(data.error || data.message || 'Could not send your inquiry. Please try again or use WhatsApp.')
  }
}
