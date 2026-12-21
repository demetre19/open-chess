import { deflateRawSync } from 'node:zlib'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { decodeTransfer, encodeTransfer, resolvePasted, shortLink, TRANSFER_PREFIX } from './transfer'

const sample = JSON.stringify({ app: 'open-chess', version: 1, tables: { kv: [{ id: 'a', value: 1, updatedAt: 2 }] }, clones: [], settings: {} })

describe('transfer encoding', () => {
  it('round-trips a backup', async () => {
    expect(await decodeTransfer(await encodeTransfer(sample))).toBe(sample)
  })
  it('round-trips large backups past the chunk size', async () => {
    const big = JSON.stringify({ app: 'open-chess', blob: 'x'.repeat(200_000) })
    expect(await decodeTransfer(await encodeTransfer(big))).toBe(big)
  })
  it('compresses repetitive json well below its size', async () => {
    const big = JSON.stringify({ app: 'open-chess', blob: 'x'.repeat(200_000) })
    const encoded = await encodeTransfer(big)
    expect(encoded.length).toBeLessThan(big.length / 10)
  })
  it('extracts the payload out of a full link', async () => {
    const encoded = await encodeTransfer(sample)
    const link = `https://chess.massiveorganic.com.au/#/restore/${encoded}`
    expect(await decodeTransfer(link)).toBe(sample)
  })
  it('ignores chat text around an intact payload', async () => {
    const encoded = await encodeTransfer(sample)
    expect(await decodeTransfer(`hey, here is my backup: ${encoded} open it!`)).toBe(sample)
  })
  it('survives hard line wraps inside the payload', async () => {
    const encoded = await encodeTransfer(sample)
    const wrapped = `here is my backup:\n${encoded.slice(0, 20)}\n${encoded.slice(20)}`
    expect(await decodeTransfer(wrapped)).toBe(sample)
  })
  it('rejects text without a payload', async () => {
    await expect(decodeTransfer('hello world')).rejects.toThrow('not an Open Chess backup')
    await expect(decodeTransfer('')).rejects.toThrow('not an Open Chess backup')
  })
  it('rejects damaged payloads', async () => {
    const encoded = await encodeTransfer(sample)
    await expect(decodeTransfer(encoded.slice(0, -10))).rejects.toThrow('not an Open Chess backup')
    await expect(decodeTransfer(TRANSFER_PREFIX + 'aaaa')).rejects.toThrow('not an Open Chess backup')
  })
  it('rejects a deflate bomb instead of inflating without bound', async () => {
    // zeros compress to almost nothing: a tiny payload claiming to be a backup but inflating past the cap
    const bomb = deflateRawSync(Buffer.alloc(80 * 1024 * 1024))
    const encoded = TRANSFER_PREFIX + bomb.toString('base64').replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
    expect(encoded.length).toBeLessThan(200_000)
    await expect(decodeTransfer(encoded)).rejects.toThrow('not an Open Chess backup')
  })
})

describe('pasted text resolution', () => {
  it('treats ordinary pastes as self-contained payloads', async () => {
    const encoded = await encodeTransfer(sample)
    expect(await resolvePasted(encoded)).toBe(sample)
    const link = `https://chess.massiveorganic.com.au/#/restore/${encoded}`
    expect(await resolvePasted(`try this ${link}`)).toBe(sample)
  })
  afterEach(() => vi.unstubAllGlobals())
  it('fetches the payload from the relay for a short link', async () => {
    const encoded = await encodeTransfer(sample)
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        expect(url).toBe('/xfer/abcdef2abc')
        return new Response(encoded)
      }),
    )
    expect(await resolvePasted(`paste this: https://chess.massiveorganic.com.au/#/r/abcdef2abc`)).toBe(sample)
  })
  it('propagates the expired meaning when the relay copy is gone', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })))
    await expect(resolvePasted(`https://chess.massiveorganic.com.au/#/r/abcdef2abc`)).rejects.toThrow('link expired')
  })
  it('builds a short link carrying only the id', async () => {
    vi.stubGlobal('location', { origin: 'https://chess.massiveorganic.com.au', pathname: '/' })
    expect(shortLink('abcdef2abc')).toBe('https://chess.massiveorganic.com.au/#/r/abcdef2abc')
    expect(shortLink('abcdef2abc')).not.toContain('ocb1.')
  })
})
