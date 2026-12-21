import { describe, expect, it } from 'vitest'
import { decodeTransfer, encodeTransfer, TRANSFER_PREFIX } from './transfer'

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
})
