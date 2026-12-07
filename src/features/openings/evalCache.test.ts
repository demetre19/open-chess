import { describe, expect, it } from 'vitest'
import { loadEvalData, measureDeviation } from './evalCache'

// real positions so the moves are legal. the evals are synthetic but plausible:
// white is a bit better out of the italian; a passive reply lets the edge grow.
const ITALIAN_BEFORE = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -'
// after the passive ...a6 — the positions the verdict compares
const AFTER_A6 = 'r1bqkbnr/1ppp1ppp/p1n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -'
// white to move in the italian: testing the other side of the arithmetic
const WHITE_TO_MOVE = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -'
const AFTER_C3 = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -'
const AFTER_H3 = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N1P/PPPP1PP1/RNBQK2R b KQkq -'

describe('measureDeviation', () => {
  loadEvalData({
    [ITALIAN_BEFORE]: { f8c5: 22, g8f6: 25, a7a6: 60, _: 50 },
    [AFTER_A6]: { c2c3: 100, _: 45 },
    [WHITE_TO_MOVE]: { c2c3: 24, e1g1: 20, _: 48 },  // same square as after ...Bc5
    [AFTER_C3]: { g8f6: 26, _: 40 },
    [AFTER_H3]: { g8f6: -30, _: 40 },
    '8/8/8/8/8/8/8/8 w - -': null,
  })

  it('a main-line move measures no meaningful drop — best play is never a mistake', () => {
    // ...Bc5 holds the eval roughly steady: 22 before, 24 after — noise, not a concession
    const d = measureDeviation(`${ITALIAN_BEFORE} 0 1`, 'f8c5')
    expect(d).not.toBeNull()
    expect(Math.abs(d!.evalDrop)).toBeLessThanOrEqual(10)
  })

  it('a passive move measures the concession across the move boundary', () => {
    // ...a6: black drifts and white's edge jumps from 22 to 100 — a 78cp concession
    const d = measureDeviation(`${ITALIAN_BEFORE} 0 1`, 'a7a6')
    expect(d).not.toBeNull()
    expect(d!.evalDrop).toBe(78)
    expect(d!.bestUci).toBe('f8c5')
  })

  it('white concessions fall, black concessions rise — the signs are pinned both ways', () => {
    // white plays the pointless h3: the eval swings from 24 for white to -30 — a 54cp gift
    const d = measureDeviation(`${WHITE_TO_MOVE} 0 1`, 'h2h3')
    expect(d).not.toBeNull()
    expect(d!.evalDrop).toBe(54)
    const good = measureDeviation(`${WHITE_TO_MOVE} 0 1`, 'c2c3')
    expect(Math.abs(good!.evalDrop)).toBeLessThanOrEqual(10)
  })

  it('returns null when either position is unknown — never a verdict the data cannot back', () => {
    expect(measureDeviation('8/8/8/8/8/8/8/8 w - - 0 1', 'a2a3')).toBeNull()
    // after ...Bc5 the position is known, but a move landing somewhere unevaluated stays silent
    const d = measureDeviation(`${ITALIAN_BEFORE} 0 1`, 'g8f6')
    expect(d).toBeNull()
  })
})
