import { onRequestPost } from './functions/api/inquiry.js'

function isMailPath(pathname) {
  return (
    pathname === '/api/inquiry' ||
    pathname === '/api/inquiry/' ||
    pathname === '/api/quote' ||
    pathname === '/api/quote/' ||
    pathname === '/api/cms/contact' ||
    pathname === '/api/cms/contact/'
  )
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/recaptcha-config' || pathname === '/api/recaptcha-config/') {
      if (request.method !== 'GET') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } })
      }
      return Response.json({ siteKey: env.RECAPTCHA_SITE_KEY || '' })
    }
    if (isMailPath(pathname)) {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } })
      }
      return onRequestPost({ request, env })
    }
    return env.ASSETS.fetch(request)
  },
}
