import { describe, expect, it } from 'vitest'
import { loadEvalData, measureDeviation } from './evalCache'

// a position with black to move (after 1.e4): black's best is the lowest cp, and a move far
// above it concedes real centipawns
const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -'
const AFTER_E4E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -'

describe('measureDeviation', () => {
  loadEvalData({
    [AFTER_E4]: { e7e5: 22, c7c5: 32, a7a5: 150, _: 60 },
    [AFTER_E4E5]: { g1f3: 25, a2a3: -40, _: 55 },
    // a position lichess could not evaluate is negative-cached as null: no verdicts there
    '8/8/8/8/8/8/8/8 w - -': null,
  })

  it('returns null for positions it has no evals for', () => {
    expect(measureDeviation('8/8/8/8/8/8/8/8 w - - 0 1', 'a2a3')).toBeNull()
  })

  it('a black sideline measures its drop in centipawns against black’s best', () => {
    // black plays a7a5 (cp 150 for white) where e7e5 keeps it to 22 — a 128cp concession
    const d = measureDeviation(`${AFTER_E4} 0 1`, 'a7a5')
    expect(d).not.toBeNull()
    expect(d!.evalDrop).toBe(128)
    expect(d!.bestUci).toBe('e7e5')
  })

  it('a best move measures zero drop — the main line is never a mistake', () => {
    const d = measureDeviation(`${AFTER_E4} 0 1`, 'e7e5')
    expect(d!.evalDrop).toBe(0)
  })

  it('a white concession measures against white’s best, not black’s', () => {
    // white to move: a2a3 (cp -40) versus the best g1f3 (cp 25) — 65cp given away
    const d = measureDeviation(`${AFTER_E4E5} 0 1`, 'g1f3')
    expect(d!.evalDrop).toBe(0)
    const bad = measureDeviation(`${AFTER_E4E5} 0 1`, 'a2a3')
    expect(bad!.evalDrop).toBe(65)
  })

  it('a move the evals do not know gives no verdict', () => {
    expect(measureDeviation(`${AFTER_E4} 0 1`, 'h2h4')).toBeNull()
  })
})
