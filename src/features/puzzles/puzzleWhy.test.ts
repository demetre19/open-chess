import { describe, expect, it } from 'vitest'
import { puzzleWhy } from './puzzleWhy'
import type { Puzzle } from './puzzlesData'

function pz(fen: string, moves: string, themes = ''): Puzzle {
  return { id: 'x', fen, moves: moves.split(' '), rating: 1000, themes: themes.split(' ').filter(Boolean) }
}

describe('puzzleWhy', () => {
  it('names a back-rank mate', () => {
    // black knight shuffles where it cannot interfere, Ra8 lands the back-rank mate
    const w = puzzleWhy(pz('6k1/5ppp/7n/8/8/8/8/R5K1 b - - 0 1', 'h6f5 a1a8'))
    expect(w).toEqual({ key: 'backRank' })
  })
  it('names a plain mate that is not back-rank', () => {
    // queen takes the h7 pawn mating on h7 — defended by the king on g6; a mate, but not back-rank
    const w = puzzleWhy(pz('1n5k/7p/6K1/7Q/8/8/8/8 b - - 0 1', 'b8a6 h5h7'))
    expect(w).toEqual({ key: 'mate' })
  })

  it('names a knight fork with its targets', () => {
    // black pawn shuffles; Nf7+ forks the king on h8 and the queen on d8
    const w = puzzleWhy(pz('3q3k/p7/8/4N3/8/8/8/6K1 b - - 0 1', 'a7a6 e5f7'))
    expect(w?.key).toBe('fork')
    if (w?.key === 'fork') {
      expect(w.san).toContain('Nf7')
      const squares = w.targets.map((t) => t.square).sort()
      expect(squares).toEqual(['d8', 'h8'])
    }
  })

  it('returns null for a quiet positional solution', () => {
    // black shuffles a rook, white just improves a rook — no tactic to name
    const w = puzzleWhy(pz('4r1k1/5ppp/8/8/8/8/5PPP/R5K1 b - - 0 1', 'e8e7 a1e1'))
    expect(w).toBeNull()
  })

  it('names the mate when it lands on a later solver move, not the first', () => {
    // the rook must first capture the blocker on a5 — the mate comes two solver moves in
    const w = puzzleWhy(pz('6k1/5ppp/7n/r7/8/8/8/R5K1 b - - 0 1', 'h6f5 a1a5 f5h6 a5a8'))
    expect(w).toEqual({ key: 'backRank' })
  })
})
