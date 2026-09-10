function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Mailer-Key'
    }
  });
}

function scrub(value, max = 500) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);
}

function scrubMultiline(value, max = 8000) {
  return String(value || '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, max);
}

function foldExtras(baseMessage, extras) {
  const lines = extras.filter((line) => line && !baseMessage.includes(line));
  return [baseMessage, lines.join('\n')].filter(Boolean).join('\n\n') || 'No additional notes provided.';
}

export function parseInquiryBody(body = {}) {
  const source = body.fields && typeof body.fields === 'object' ? { ...body, ...body.fields } : body;
  const isRfq = String(source.type || '').toLowerCase() === 'rfq';
  const company = scrub(source.company, 160);
  const country = scrub(source.country, 160);
  const product = scrub(source.product || source.vehicle, 160);
  const orderVolume = scrub(source.orderVolume, 160);
  const customBranding = scrub(source.customBranding, 200);
  const notes = scrub(source.notes, 4000);
  const payload = {
    site: 'safetymatches',
    type: isRfq ? 'rfq' : 'contact',
    name: scrub(source.name, 120),
    email: scrub(source.email, 160),
    phone: scrub(source.phone, 80),
    country,
    vehicle: product,
    message: foldExtras(scrubMultiline(source.message || source.notes, 8000), [
      company && `Company: ${company}`,
      country && `Country / Port: ${country}`,
      product && `Product: ${product}`,
      orderVolume && `Order volume: ${orderVolume}`,
      customBranding && `Custom branding: ${customBranding}`,
      notes && source.message && `Notes: ${notes}`
    ])
  };

  if (!payload.name || !payload.email) {
    return { ok: false, message: 'Name and email are required.' };
  }

  return { ok: true, payload };
}

export async function tryVpsMailer(payload, env = {}) {
  const url = env.MAILER_URL || 'https://contact.rajexim.co.in/api/quote';
  const key = env.MAILER_KEY || env.MAILER_API_KEY || '';
  const originIp = env.MAILER_ORIGIN_IP || '139.59.74.108';
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(key ? { 'X-Mailer-Key': key } : {})
      },
      body: JSON.stringify({
        site: payload.site,
        type: payload.type,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        country: payload.country,
        vehicle: payload.vehicle,
        message: payload.message
      }),
      signal: ac.signal,
      cf: { resolveOverride: originIp }
    });
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    if (res.ok && (data.ok === true || data.success === true || data.success === 'true')) {
      return data;
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function handleInquiryRequest(request, env = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-Mailer-Key'
      }
    });
  }

  if (request.method !== 'POST') {
    return json({ success: false, message: 'Method not allowed.' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: 'Invalid JSON body.' }, 400);
  }

  const parsed = parseInquiryBody(body);
  if (!parsed.ok) {
    return json({ success: false, message: parsed.message }, 400);
  }

  const sent = await tryVpsMailer(parsed.payload, env);
  if (sent) {
    return json({ success: true, ok: true, message: 'Inquiry sent.' });
  }

  return json(
    {
      success: false,
      message: 'Could not send your inquiry. Please try again or use WhatsApp.'
    },
    502
  );
}
