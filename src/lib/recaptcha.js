let siteKeyCache = ''
let scriptPromise

async function getSiteKey() {
  if (siteKeyCache) return siteKeyCache
  const res = await fetch('/api/recaptcha-config')
  const data = await res.json().catch(() => ({}))
  if (!data.siteKey) throw new Error('reCAPTCHA is not configured.')
  siteKeyCache = data.siteKey
  return siteKeyCache
}

function loadScript(siteKey) {
  if (window.grecaptcha?.execute) return Promise.resolve()
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load reCAPTCHA'))
    document.head.appendChild(script)
  })
  return scriptPromise
}

export async function getRecaptchaToken(action = 'contact') {
  const siteKey = await getSiteKey()
  await loadScript(siteKey)
  await new Promise((resolve) => {
    if (window.grecaptcha?.ready) window.grecaptcha.ready(resolve)
    else resolve()
  })
  return window.grecaptcha.execute(siteKey, { action })
}

export function recaptchaActionFromFields(fields = {}) {
  const type = String(fields.source || fields.type || '').toLowerCase()
  if (type === 'rfq' || type === 'inquiry') return 'rfq'
  if (type === 'subscribe') return 'subscribe'
  return 'contact'
}
