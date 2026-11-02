import { onRequestPost } from '../inquiry.js'

export async function onRequest(context) {
  return onRequestPost(context)
}
