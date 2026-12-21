import { describe, expect, it } from 'vitest'
import { extractGameBrilliancies } from './harvest'
import { winPercent } from '../review/classify'
import type { GameRow } from '../../db/db'
import type { MoveReview } from '../review/classify'
import type { PvLine } from '../../engine/engine'

// Morphy's Opera game: 10.Nxb5 is a genuine piece sacrifice (the knight takes a pawn and can be recaptured)
const PGN =
  '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0'

const move = (over: Partial<MoveReview>): MoveReview => ({
  ply: 19,
  san: 'Nxb5',
  uci: 'c3b5',
  color: 'w',
  quality: 'brilliant',
  loss: 0,
  accuracy: 100,
  bestUci: 'c3b5',
  bestSan: 'Nxb5',
  scoreAfter: { cp: 120 },
  ...over,
})

function game(over: Partial<GameRow> & { reviewMoves?: MoveReview[]; reviewLines?: PvLine[][] }): GameRow {
  const { reviewMoves, reviewLines, ...rest } = over
  return {
    id: 'g1',
    updatedAt: 1,
    source: 'bot',
    pgn: PGN,
    white: 'You',
    black: 'The Count',
    result: '1-0',
    userColor: 'w',
    date: 1000,
    review: {
      depth: 14,
      accuracy: { white: 90, black: 80 },
      moves: reviewMoves ?? [move({})],
      // indices 18 and 19: before/after ply 19 — a rising curve for a working sacrifice
      curve: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 45, 68],
      lines: reviewLines,
      ...rest.review,
    },
    ...rest,
  } as GameRow
}

describe('extractGameBrilliancies', () => {
  it('harvests the user brilliant move with the game continuation as fallback line', () => {
    const items = extractGameBrilliancies(game({}))
    expect(items).toHaveLength(1)
    const it0 = items[0]
    expect(it0.solution).toBe('c3b5')
    expect(it0.san).toBe('Nxb5')
    expect(it0.line[0]).toBe('c3b5')
    // no lines on the review: the game's own continuation follows the move
    expect(it0.line[1]).toBe('c6b5')
    expect(it0.line.length).toBe(7) // the move plus six game plies
    expect(it0.opponent).toBe('The Count')
    expect(it0.piece).toBe('knight')
    expect(it0.net).toBe(2) // knight for the b5 pawn
    expect(it0.winBefore).toBe(45)
    expect(it0.winAfter).toBe(68)
    expect(it0.gap).toBeNull()
    // the position is the one before ply 10: Black to move was 9...b5, White answers on move 10
    expect(it0.fen.split(' ')[1]).toBe('w')
  })

  it('prefers the engine continuation and computes the margin over the second-best move', () => {
    const lines: PvLine[][] = []
    // before the move: best line and a clearly worse second choice
    lines[18] = [
      { multipv: 1, depth: 14, score: { cp: 80 }, pv: ['c3b5', 'c6b5'] },
      { multipv: 2, depth: 14, score: { cp: -60 }, pv: ['d1d2'] },
    ]
    // after the move: the engine's best continuation (the game's own first reply is legal here)
    lines[19] = [{ multipv: 1, depth: 14, score: { cp: 130 }, pv: ['c6b5', 'c4b5', 'b8d7'] }]
    const items = extractGameBrilliancies(game({ reviewLines: lines }))
    expect(items).toHaveLength(1)
    expect(items[0].line.slice(0, 4)).toEqual(['c3b5', 'c6b5', 'c4b5', 'b8d7'])
    // gap: outcome win% (68) minus the second-best move's win%, white POV here
    expect(items[0].gap).toBe(Math.max(0, Math.round(68 - winPercent({ cp: -60 }))))
  })

  it('flips the win% point of view when the user played Black', () => {
    // 10...cxb5 as a black brilliancy: curve values are White POV, so the mover sees them inverted
    const blackMove = move({ ply: 20, san: 'cxb5', uci: 'c6b5', color: 'b' })
    const g = game({ reviewMoves: [blackMove], userColor: 'b', white: 'The Count', black: 'You' })
    const items = extractGameBrilliancies(g)
    expect(items).toHaveLength(1)
    expect(items[0].winBefore).toBe(100 - 68) // curve[19] inverted
    expect(items[0].winAfter).toBe(50) // no curve[20] entry: the ?? 50 fallback inverted stays 50
    expect(items[0].opponent).toBe('The Count')
  })

  it('ignores the opponent brilliancies, non-brilliant moves and broken games', () => {
    expect(extractGameBrilliancies(game({ reviewMoves: [move({ color: 'b' })] }))).toHaveLength(0)
    expect(extractGameBrilliancies(game({ reviewMoves: [move({ quality: 'great' })] }))).toHaveLength(0)
    expect(extractGameBrilliancies(game({ reviewMoves: [move({ quality: 'best' })] }))).toHaveLength(0)
    expect(extractGameBrilliancies(game({ pgn: 'not a pgn at all [' }))).toHaveLength(0)
    expect(extractGameBrilliancies({ ...game({}), review: undefined })).toHaveLength(0)
    expect(extractGameBrilliancies({ ...game({}), userColor: undefined })).toHaveLength(0)
  })

  it('skips a harvest whose line does not replay legally', () => {
    const lines: PvLine[][] = []
    lines[19] = [{ multipv: 1, depth: 14, score: { cp: 130 }, pv: ['a2a9'] }] // illegal continuation
    expect(extractGameBrilliancies(game({ reviewLines: lines }))).toHaveLength(0)
  })
})
