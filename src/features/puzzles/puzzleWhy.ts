import { Chess } from 'chess.js'
import { backRankMate, discoveredAfter, forkAfter, pinAfter, trappedAfter, type Target } from '../../chess/tactics'
import { playUci } from '../../chess/util'
import { puzzleStartFen, type Puzzle } from './puzzlesData'

/**
 * Why the puzzle's solution works, read off the moves themselves. Solving a puzzle teaches
 * almost nothing if the pattern stays nameless — the moment of success (or failure) is exactly
 * when "that was a fork, and this is what a fork means" sticks. The detectors are the same ones
 * the game review uses, run over the solver's own winning moves instead of the mistakes.
 */

export type PuzzleWhy =
  | { key: 'fork'; san: string; targets: Target[] }
  | { key: 'pin'; san: string; pinned: Target; behind: Target }
  | { key: 'discovered'; san: string; sniper: Target; target: Target }
  | { key: 'trapped'; san: string; piece: Target }
  | { key: 'backRank' }
  | { key: 'mate' }

function sanOf(fen: string, uci: string): string | null {
  const c = new Chess(fen)
  const m = playUci(c, uci)
  return m?.san ?? null
}

/** The tactic the solution demonstrates, or null when the moves show nothing nameable. */
export function puzzleWhy(puzzle: Puzzle): PuzzleWhy | null {
  const startFen = puzzleStartFen(puzzle)
  const line = puzzle.moves.slice(1) // the opponent's setup move is already inside startFen

  // mate patterns name themselves first — a fork on the way to mate is not the point
  if (line.length) {
    const c = new Chess(startFen)
    let mated = false
    for (const uci of line) {
      if (!playUci(c, uci)) break
      if (c.isCheckmate()) mated = true
    }
    if (mated) return backRankMate(startFen, line) ? { key: 'backRank' } : { key: 'mate' }
  }

  // walk the line; the solver moves first, then alternately — the first nameable hit is the point
  const c = new Chess(startFen)
  for (let i = 0; i < line.length; i++) {
    const uci = line[i]
    const fen = c.fen()
    if (i % 2 === 0) {
      const fork = forkAfter(fen, uci)
      if (fork) return { key: 'fork', san: sanOf(fen, uci) ?? uci, targets: fork.targets }
      const pin = pinAfter(fen, uci)
      if (pin) return { key: 'pin', san: sanOf(fen, uci) ?? uci, pinned: pin.pinned, behind: pin.behind }
      const disc = discoveredAfter(fen, uci)
      if (disc) return { key: 'discovered', san: sanOf(fen, uci) ?? uci, sniper: disc.sniper, target: disc.target }
      const trapped = trappedAfter(fen, uci)
      if (trapped) return { key: 'trapped', san: sanOf(fen, uci) ?? uci, piece: trapped }
    }
    if (!playUci(c, uci)) break
  }
  return null
}
