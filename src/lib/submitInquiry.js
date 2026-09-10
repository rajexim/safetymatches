function isMailSuccess(res, data) {
  return res.ok && (data.success === true || data.success === 'true' || data.ok === true);
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000)
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  return { res, data };
}

function scrub(value, max = 500) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);
}

function foldExtras(baseMessage, extras) {
  const lines = extras.filter((line) => line && !baseMessage.includes(line));
  return [baseMessage, lines.join('\n')].filter(Boolean).join('\n\n') || 'No additional notes provided.';
}

function buildPayload({ type, fields = {} }) {
  const isRfq = type === 'rfq';
  return {
    site: 'safetymatches',
    type: isRfq ? 'rfq' : 'contact',
    name: scrub(fields.name, 120),
    email: scrub(fields.email, 160),
    phone: scrub(fields.phone, 80),
    company: scrub(fields.company, 160),
    country: scrub(fields.country, 160),
    product: scrub(fields.product, 160),
    vehicle: scrub(fields.product, 160),
    orderVolume: scrub(fields.orderVolume, 160),
    customBranding: scrub(fields.customBranding, 200),
    notes: scrub(fields.notes, 4000),
    message: foldExtras(scrub(fields.message, 4000), [
      fields.company && `Company: ${scrub(fields.company, 160)}`,
      fields.country && `Country / Port: ${scrub(fields.country, 160)}`,
      fields.product && `Product: ${scrub(fields.product, 160)}`,
      fields.orderVolume && `Order volume: ${scrub(fields.orderVolume, 160)}`,
      fields.customBranding && `Custom branding: ${scrub(fields.customBranding, 200)}`,
      fields.notes && `Notes: ${scrub(fields.notes, 4000)}`
    ]),
    fields
  };
}

async function postQuote(payload) {
  try {
    const { res, data } = await postJson('/api/quote', payload);
    if (isMailSuccess(res, data)) return true;
  } catch {
    /* try mailer next */
  }
  try {
    const { res, data } = await postJson('/api/cms/contact', payload);
    if (isMailSuccess(res, data)) return true;
  } catch {
    /* try origin mailer next */
  }
  try {
    const { res, data } = await postJson('https://contact.rajexim.co.in/api/quote', payload);
    return isMailSuccess(res, data);
  } catch {
    return false;
  }
}

export async function submitInquiry({ type, fields }) {
  const payload = buildPayload({ type, fields });
  const sent = await postQuote(payload);
  if (!sent) {
    throw new Error('Could not send your inquiry. Please try again or use WhatsApp.');
  }
}
