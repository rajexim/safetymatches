export const MATCH_PRODUCTS = [
  { id: 71, name: 'BBQ Match' },
  { id: 72, name: 'Book Match' },
  { id: 73, name: 'Fire Lighter / Fire Starter' },
  { id: 74, name: 'Promotional Matches' },
  { id: 75, name: 'Wax Match' },
  { id: 76, name: 'Wooden Stick Matches' },
  { id: 348, name: 'Safety Matches' },
]

const PRODUCT_NAMES = MATCH_PRODUCTS.map((product) => product.name)

export function isMatchProduct(name) {
  const value = String(name || '').trim().toLowerCase()
  return PRODUCT_NAMES.some((product) => product.toLowerCase() === value)
}

export function matchProductId(name) {
  const value = String(name || '').trim().toLowerCase()
  const product = MATCH_PRODUCTS.find((item) => item.name.toLowerCase() === value)
  return product ? product.id : 0
}

export function resolveMatchProduct(raw) {
  const text = String(raw || '').trim()
  if (!text) return ''
  const exact = MATCH_PRODUCTS.find((product) => product.name.toLowerCase() === text.toLowerCase())
  if (exact) return exact.name

  const hay = text.toLowerCase()
  if (hay.includes('wooden household safety matches')) return 'Safety Matches'
  if (/barbeque|\bbbq\b|fireplace/.test(hay)) return 'BBQ Match'
  if (/wax|paraffin|moisture/.test(hay)) return 'Wax Match'
  if (/promotional|hotel/.test(hay)) return 'Promotional Matches'
  if (/book match/.test(hay)) return 'Book Match'
  if (/fire lighter|fire starter/.test(hay)) return 'Fire Lighter / Fire Starter'
  if (/household|kitchen|wooden stick/.test(hay)) return 'Wooden Stick Matches'
  return 'Safety Matches'
}
