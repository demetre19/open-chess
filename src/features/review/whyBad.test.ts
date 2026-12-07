import { describe, expect, it } from 'vitest'
import { whyBad } from './explain'
import type { MoveReview } from './classify'

const mv = (over: Partial<MoveReview>): MoveReview => ({
  ply: 1, san: 'x', uci: 'a2a3', color: 'w', quality: 'blunder', loss: 40, accuracy: 10, bestUci: null, bestSan: null, scoreAfter: { cp: 0 }, ...over,
})

describe('why is this move bad', () => {
  it('a hanging queen: the concrete reason first, then the punishing reply and the better move', () => {
    // 1.e4 e5 2.Qh5 Nc6 — and White plays Qxe5+?? into Nxe5
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3'
    const reasons = whyBad(mv({ uci: 'h5e5', san: 'Qxe5+', bestUci: 'f1c4', bestSan: 'Bc4', scoreAfter: { cp: -800 } }), fen, { cp: 20 }, ['c6e5'])
    expect(reasons[0]).toEqual({ key: 'hangs', piece: 'q', square: 'e5' })
    expect(reasons.map((r) => r.key)).toContain('punish')
    expect(reasons.find((r) => r.key === 'punish')).toEqual({ key: 'punish', san: 'Nxe5' })
    expect(reasons.find((r) => r.key === 'betterMove')).toEqual({ key: 'betterMove', san: 'Bc4', nature: 'plain' })
    expect(reasons.length).toBeLessThanOrEqual(3)
  })

  it('with nothing tactical, it still explains: the better move and what was given away', () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
    const reasons = whyBad(mv({ uci: 'g2g4', san: 'g4', quality: 'inaccuracy', bestUci: 'e2e4', bestSan: 'e4', scoreAfter: { cp: -60 } }), fen, { cp: 20 })
    expect(reasons.length).toBeGreaterThanOrEqual(1)
    expect(reasons).toContainEqual({ key: 'betterMove', san: 'e4', nature: 'plain' })
    expect(reasons).toContainEqual({ key: 'evalSwing', pawns: 0.8 })
    expect(new Set(reasons.map((r) => r.key)).size).toBe(reasons.length)
  })

  it('the better move is named for what it does: a capture wins material, a mate mates', () => {
    const fen = '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1'
    const reasons = whyBad(mv({ uci: 'g1f1', san: 'Kf1', quality: 'miss', bestUci: 'a1a8', bestSan: 'Ra8#', scoreAfter: { cp: 400 } }), fen, { mate: 1 })
    expect(reasons).toContainEqual({ key: 'missedMate', n: 1, best: 'Ra8#' })
    // the mate is already the reason: no duplicate "better move" for the same idea
    expect(reasons.filter((r) => r.key === 'betterMove')).toHaveLength(0)
  })

  it('a good move has nothing bad to explain', () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
    expect(whyBad(mv({ uci: 'e2e4', san: 'e4', quality: 'best' }), fen, { cp: 20 })).toEqual([])
  })
})
