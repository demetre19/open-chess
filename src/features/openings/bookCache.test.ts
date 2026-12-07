import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import { normalizeExplorerUci } from '../../chess/util'
import { bookKey } from './bookCache'

describe('bookKey', () => {
  it('keeps masters rows bare — the pre-band cache history stays valid', () => {
    expect(bookKey('epd-xyz', 'masters')).toBe('epd-xyz')
  })

  it('prefixes band rows so the same position can coexist per model', () => {
    expect(bookKey('epd-xyz', '1600')).toBe('l1600|epd-xyz')
    expect(bookKey('epd-xyz', '1600')).not.toBe(bookKey('epd-xyz', '2200'))
  })
})

describe('normalizeExplorerUci', () => {
  it('rewrites king-takes-rook castling into the two-square king move chess.js plays', () => {
    expect(normalizeExplorerUci('e1h1')).toBe('e1g1')
    expect(normalizeExplorerUci('e8a8')).toBe('e8c8')
    expect(normalizeExplorerUci('g1f3')).toBe('g1f3')
  })

  it('the normalized castling move actually plays on a real position', () => {
    // italian-ish position with castling rights intact: e1g1 must be legal
    const c = new Chess()
    for (const san of ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5']) c.move(san)
    const m = c.move({ from: 'e1', to: 'g1' })
    expect(m?.san).toBe('O-O')
  })
})
