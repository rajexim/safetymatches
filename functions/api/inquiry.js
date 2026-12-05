import { connect } from 'cloudflare:sockets'
import { isMatchProduct, matchProductId } from '../../src/data/matchProducts.js'

const FROM_ADDRESS = 'ecommerce@rajexim.co.in'
const FROM_NAME = 'Safety Matches Web'
const FROM = `${FROM_NAME} <${FROM_ADDRESS}>`
const RECIPIENTS = ['export@glovel.in', 'sales@glovel.in']
const EHLO_HOST = 'safetymatches.in'
const SUPPORT_HINT = 'sales@glovel.in'

const LIMITS = {
  name: 120,
  email: 160,
  phone: 40,
  company: 160,
  country: 80,
  product: 160,
  quantity: 80,
  message: 4000,
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json()
    if (oneLine(body.website, 200)) {
      return json({ ok: true })
    }

    const inquiry = normalize(body)
    const error = validate(inquiry)
    if (error) return json({ error }, 400)

    const recaptchaError = await verifyRecaptcha(context.env, body.recaptchaToken, context.request)
    if (recaptchaError) return json({ error: recaptchaError }, 400)

    if (!context.env.GMAIL_APP_PASSWORD) {
      console.error('Missing GMAIL_APP_PASSWORD secret')
      return json({ error: 'Email is not configured yet.' }, 500)
    }

    await sendGmail(context.env, inquiry)
    if (inquiry.source === 'contact' || inquiry.source === 'rfq') {
      await createGalaxyLead(context.env, inquiry)
    }
    return json({ ok: true })
  } catch (error) {
    console.error('Inquiry email failed:', error)
    return json({ error: `Could not send your inquiry. Please try again or email ${SUPPORT_HINT}.` }, 500)
  }
}

export async function handleQuoteRequest(request, env = {}) {
  return onRequestPost({ request, env })
}

export const handleInquiryRequest = handleQuoteRequest

async function verifyRecaptcha(env, token, request) {
  const secret = String(env.RECAPTCHA_SECRET_KEY || '').trim()
  if (!secret) {
    console.error('Missing RECAPTCHA_SECRET_KEY secret')
    return 'Email is not configured yet.'
  }
  if (!String(token || '').trim()) {
    return 'Please complete verification and try again.'
  }

  const params = new URLSearchParams()
  params.set('secret', secret)
  params.set('response', String(token).trim())
  const ip = request?.headers?.get('CF-Connecting-IP')
  if (ip) params.set('remoteip', ip)

  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params,
  })
  const data = await res.json().catch(() => ({}))
  const score = Number(data.score)
  const action = String(data.action || '')
  const allowed = !action || action === 'contact' || action === 'rfq' || action === 'subscribe'
  if (!data.success || !(score >= 0.5) || !allowed) {
    return 'Please complete verification and try again.'
  }
  return ''
}

function sourceOf(body) {
  const type = String(body.source || body.type || '').toLowerCase()
  if (type === 'rfq') return 'rfq'
  if (type === 'subscribe') return 'subscribe'
  return 'contact'
}

function normalize(body) {
  return {
    source: sourceOf(body),
    name: oneLine(body.name, LIMITS.name),
    email: oneLine(body.email, LIMITS.email).toLowerCase(),
    phone: oneLine(body.phone, LIMITS.phone),
    company: oneLine(body.company, LIMITS.company),
    country: oneLine(body.country, LIMITS.country),
    product: oneLine(body.product || body.vehicle || body.subject, LIMITS.product),
    quantity: oneLine(body.quantity || body.orderVolume, LIMITS.quantity),
    message: String(body.message || body.notes || '').replace(/\r\n/g, '\n').trim().slice(0, LIMITS.message),
  }
}

function validate(inquiry) {
  if (!inquiry.name) return 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return 'Please enter a valid email address.'
  if (inquiry.source !== 'subscribe' && !isMatchProduct(inquiry.product)) {
    return 'Please select a product.'
  }
  if (!inquiry.message) return 'Please enter your requirements.'
  return ''
}

async function createGalaxyLead(env, inquiry) {
  const token = String(env.GALAXY_LEAD_TOKEN || '').trim()
  if (!token) {
    console.error('Galaxy lead skipped: GALAXY_LEAD_TOKEN is not set')
    return
  }

  try {
    const res = await fetch('https://galaxy.rajexim.co.in/Website_lead/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Galaxy-Lead-Token': token,
      },
      body: JSON.stringify({
        source: inquiry.source,
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        company: inquiry.company,
        country: inquiry.country,
        product: inquiry.product,
        productId: matchProductId(inquiry.product),
        quantity: inquiry.quantity,
        message: inquiry.message,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.ok === false) {
      console.error('Galaxy lead was not created', res.status, data.result || data.error || '')
    }
  } catch (error) {
    console.error('Galaxy lead request failed', error)
  }
}

async function sendGmail(env, inquiry) {
  const subject = inquiry.source === 'rfq'
    ? `RFQ from ${inquiry.name} — ${inquiry.product || 'General inquiry'}`
    : inquiry.source === 'subscribe'
      ? `Newsletter subscription — ${inquiry.email}`
      : `Contact inquiry from ${inquiry.name} — ${inquiry.product || 'General inquiry'}`

  const text = [
    inquiry.source === 'rfq'
      ? 'New wholesale RFQ from the website'
      : inquiry.source === 'subscribe'
        ? 'New newsletter subscription from the website'
        : 'New contact form inquiry from the website',
    '',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || '—'}`,
    `Company: ${inquiry.company || '—'}`,
    `Country: ${inquiry.country || '—'}`,
    `Product: ${inquiry.product || '—'}`,
    `Volume: ${inquiry.quantity || '—'}`,
    '',
    'Message:',
    inquiry.message,
  ].join('\n')

  const mime = [
    `From: ${FROM}`,
    `To: ${RECIPIENTS.join(', ')}`,
    `Reply-To: ${inquiry.email}`,
    `Subject: ${encodeHeader(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    '',
    text,
  ].join('\r\n')

  const user = oneLine(env.GMAIL_USER, 160) || FROM_ADDRESS
  const password = String(env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '')
  await smtpSend({ user, password, mime })
}

async function smtpSend({ user, password, mime }) {
  const socket = connect(
    { hostname: 'smtp.gmail.com', port: 465 },
    { secureTransport: 'on' }
  )
  await socket.opened
  const smtp = new SmtpSession(socket)

  try {
    await smtp.expect(220, await smtp.readReply())
    await smtp.expect(250, await smtp.command(`EHLO ${EHLO_HOST}`))
    await smtp.expect(334, await smtp.command('AUTH LOGIN'))
    await smtp.expect(334, await smtp.command(btoa(user)))
    await smtp.expect(235, await smtp.command(btoa(password)))
    await smtp.expect(250, await smtp.command(`MAIL FROM:<${user}>`))
    for (const recipient of RECIPIENTS) {
      await smtp.expect(250, await smtp.command(`RCPT TO:<${recipient}>`))
    }
    await smtp.expect(354, await smtp.command('DATA'))
    await smtp.write(dotStuff(mime) + '\r\n.\r\n')
    await smtp.expect(250, await smtp.readReply())
    await smtp.command('QUIT')
  } finally {
    await socket.close().catch(() => {})
  }
}

class SmtpSession {
  constructor(socket) {
    this.writer = socket.writable.getWriter()
    this.reader = socket.readable.getReader()
    this.buffer = ''
  }

  async command(line) {
    await this.write(line + '\r\n')
    return this.readReply()
  }

  async write(text) {
    await this.writer.write(new TextEncoder().encode(text))
  }

  async readReply() {
    while (true) {
      const lines = this.buffer.split('\n')
      const pending = lines.pop() ?? ''
      const end = lines.findIndex((line) => /^\d{3} /.test(line.replace(/\r$/, '')))
      if (end !== -1) {
        const replyLines = lines.slice(0, end + 1).map((line) => line.replace(/\r$/, ''))
        const leftover = lines.slice(end + 1)
        this.buffer = (leftover.length ? leftover.join('\n') + '\n' : '') + pending
        return {
          code: Number(replyLines.at(-1).slice(0, 3)),
          text: replyLines.join('\n'),
        }
      }
      const { value, done } = await this.reader.read()
      if (done) throw new Error('Gmail closed the SMTP connection')
      this.buffer += new TextDecoder().decode(value, { stream: true })
    }
  }

  async expect(code, reply) {
    if (reply.code !== code) {
      throw new Error(`Gmail SMTP ${reply.code}: ${reply.text}`)
    }
    return reply
  }
}

function dotStuff(message) {
  return message.replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..')
}

function oneLine(value, max) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
}

function encodeHeader(value) {
  if (/^[\u0020-\u007E]*$/.test(value)) return value
  return `=?UTF-8?B?${btoa(unescape(encodeURIComponent(value)))}?=`
}

function json(payload, status = 200) {
  const ok = status < 400 && payload.ok !== false && !payload.error
  const body = {
    ok,
    success: ok,
    ...payload,
  }
  if (payload.error && !payload.message) body.message = payload.error
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}
