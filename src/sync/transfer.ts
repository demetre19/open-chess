/**
 * A backup as one copyable string: the json is deflated and base64url-encoded behind a
 * versioned prefix. The string rides inside a link's hash when copied, so it never leaves
 * the device — opening the link on another device is the whole transfer, no server involved.
 */

export const TRANSFER_PREFIX = 'ocb1.'

async function compress(text: string): Promise<Uint8Array<ArrayBuffer>> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

// far beyond any real backup; a crafted bomb is dropped here instead of inflating without bound
const MAX_INFLATED = 64 * 1024 * 1024

async function decompress(data: Uint8Array<ArrayBuffer>): Promise<string> {
  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  const reader = stream.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > MAX_INFLATED) {
      void reader.cancel()
      throw new Error('backup too large')
    }
    chunks.push(value)
  }
  const all = new Uint8Array(total)
  let at = 0
  for (const c of chunks) {
    all.set(c, at)
    at += c.byteLength
  }
  return new TextDecoder().decode(all)
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = ''
  // chunked: spread on the whole array overflows the call stack on large backups
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> {
  const b64 = text.replaceAll('-', '+').replaceAll('_', '/')
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

/** The backup json as one copyable string. */
export async function encodeTransfer(json: string): Promise<string> {
  return TRANSFER_PREFIX + toBase64Url(await compress(json))
}

/**
 * The backup json out of anything pasteable: the whole link, the bare string or a chat
 * message around it. Whitespace goes first because apps line-wrap long strings. Every
 * failure is 'not an Open Chess backup', so restores share the file import's error mapping.
 */
export async function decodeTransfer(pasted: string): Promise<string> {
  // two readings: the paste as-is (whitespace ends the payload, so text around a link is
  // harmless), then collapsed (apps that hard-wrap long strings); the first that decodes wins
  const candidates: string[] = []
  const direct = /ocb1\.[A-Za-z0-9_-]+/.exec(pasted)
  if (direct) candidates.push(direct[0])
  const collapsed = /ocb1\.[A-Za-z0-9_-]+/.exec(pasted.replace(/\s+/g, ''))
  if (collapsed && !candidates.includes(collapsed[0])) candidates.push(collapsed[0])
  for (const c of candidates) {
    try {
      return await decompress(fromBase64Url(c.slice(TRANSFER_PREFIX.length)))
    } catch {
      // that reading was not it: the payload was wrapped, or there is none
    }
  }
  throw new Error('not an Open Chess backup')
}

/** The link that restores straight away: the payload is in the hash, so servers never see it. */
export function transferLink(encoded: string): string {
  return `${location.origin}${location.pathname}#/restore/${encoded}`
}

/**
 * The five-minute relay on the app's own box: the payload is uploaded as-is (already opaque,
 * shape-validated compressed text), stored under a random id and deleted on first read or
 * after five minutes. The short link carries only the id.
 */
export async function uploadTransfer(encoded: string): Promise<string> {
  const res = await fetch('/xfer', { method: 'POST', body: encoded })
  if (!res.ok) throw new Error('relay upload failed')
  const { id } = (await res.json()) as { id?: string }
  if (typeof id !== 'string' || !/^[a-z2-7]{10}$/.test(id)) throw new Error('relay upload failed')
  return id
}

/** One read of the relay; a used-up or expired id is indistinguishable from a wrong one. */
export async function fetchTransfer(id: string): Promise<string> {
  const res = await fetch(`/xfer/${id}`)
  if (!res.ok) throw new Error('link expired')
  return res.text()
}

/** The short link: the payload is on the relay for five minutes, the id is all that travels. */
export function shortLink(id: string): string {
  return `${location.origin}${location.pathname}#/r/${id}`
}

/**
 * Whatever the user pasted to json: a short relay link (fetch, then decode), the bare payload,
 * the long self-contained link or a message around either. 'link expired' is kept distinct so
 * the ui can say the relay copy is gone instead of calling the paste garbage.
 */
export async function resolvePasted(pasted: string): Promise<string> {
  const short = /#\/r\/([a-z2-7]{10})/.exec(pasted.replace(/\s+/g, ''))
  if (short) return decodeTransfer(await fetchTransfer(short[1]))
  return decodeTransfer(pasted)
}
