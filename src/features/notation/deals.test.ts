import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import { deal, pickWeighted, type Book } from './deals'

// a tiny synthetic book: two real positions with weighted moves, plus junk the deal must skip
const BOOK: Book = {
  // after 1.e4 — black's main replies
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -': { c7c5: 500, e7e5: 400, e7e6: 100 },
  // after 1.e4 e5 — white to move
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -': { g1f3: 900, f1c4: 80, b1c3: 20 },
  // an empty position row must never be dealt
  '8/8/8/8/8/8/8/8 w - -': {},
}

describe('deal', () => {
  it('every deal is a legal move in its position, and the san matches the uci', () => {
    for (let i = 0; i < 40; i++) {
      const d = deal(BOOK)
      expect(d, 'deal never null with valid positions in the book').not.toBeNull()
      const c = new Chess(d!.fen)
      const m = c.move({ from: d!.uci.slice(0, 2), to: d!.uci.slice(2, 4), promotion: d!.uci[4] as 'q' | undefined })
      expect(m, `deal ${d!.uci} legal in ${d!.epd}`).toBeTruthy()
      // the displayed notation is exactly what the student must perform — a mismatch teaches wrong
      expect(m.san).toBe(d!.san)
    }
  })

  it('never deals from positions with no moves', () => {
    const emptyOnly: Book = { '8/8/8/8/8/8/8/8 w - -': {} }
    expect(deal(emptyOnly)).toBeNull()
  })
  it('tier 1 deals only quiet pawn moves, tier 2 only quiet moves', () => {
    for (let i = 0; i < 30; i++) {
      const d1 = deal(BOOK, 1)
      expect(d1, 'the test book has pawn deals').not.toBeNull()
      expect(d1!.san).toMatch(/^[a-h][1-8]$/)
      const d2 = deal(BOOK, 2)
      expect(d2).not.toBeNull()
      expect(d2!.san).not.toMatch(/x|O|\+|#/)
    }
  })

})

describe('pickWeighted', () => {
  it('the distribution follows the frequency mass — the common moves are the drilled ones', () => {
    const counts: Record<string, number> = { c7c5: 0, e7e5: 0, e7e6: 0 }
    const row = { c7c5: 500, e7e5: 400, e7e6: 100 }
    for (let i = 0; i < 2000; i++) counts[pickWeighted(row)!]++
    expect(counts.c7c5).toBeGreaterThan(counts.e7e5)
    expect(counts.e7e5).toBeGreaterThan(counts.e7e6)
    expect(counts.e7e6).toBeGreaterThan(0) // rare moves appear, just rarely
  })

  it('returns null for an empty row instead of dealing garbage', () => {
    expect(pickWeighted({})).toBeNull()
  })
})
