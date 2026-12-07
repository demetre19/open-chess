import { Chess } from 'chess.js'
import { epd, parseUci } from '../../chess/util'

/**
 * Engine truth for the opening book, loaded once from the bundled book-evals.json: for every
 * position the deep snapshot covers, the cloud-eval depth and the centipawn eval of the top
 * moves (white-perspective, as lichess reports them). This is what lets the drill tell a
 * sideline from a mistake without any engine running on the phone — a move far below the best
 * eval is punishable, and the punishment is measured, not authored.
 */

export interface PositionEvals {
  /** centipawn eval per move uci, white-perspective */
  moves: Record<string, number>
  /** the search depth lichess reached — the trust signal */
  depth: number
}

const mem = new Map<string, PositionEvals>()
let warmed = false

/** Evals for a position already in memory, null when unknown or unevaluable. */
export function evalsAt(epdKey: string): PositionEvals | null {
  return mem.get(epdKey) ?? null
}

/** Parses the bundled file's shape into memory — exported so tests can seed synthetic evals. */
export function loadEvalData(raw: Record<string, (Record<string, number> & { _?: number }) | null>): void {
  for (const [k, v] of Object.entries(raw)) {
    if (!v) continue
    const { _, ...moves } = v
    mem.set(k, { moves, depth: _ ?? 0 })
  }
}

/** Loads the bundled eval snapshot once per session; absence of the file just means no evals. */
export async function warmEvals(): Promise<void> {
  if (warmed) return
  warmed = true
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}data/book-evals.json`)
    if (!res.ok) return
    loadEvalData((await res.json()) as Record<string, (Record<string, number> & { _?: number }) | null>)
  } catch {
    // offline without the file: deviation detection silently stays unused
  }
}

export interface DeviationInfo {
  /** centipawns the played move concedes versus best play, from the mover's perspective */
  evalDrop: number
  /** the engine's best move in the position before the move */
  bestUci: string
  /** position eval before and after the move, white-perspective */
  cpBefore: number
  cpAfter: number
  depth: number
}

/** The position's value is the extreme centipawn for the side to move: white maximizes, black minimizes. */
function positionEval(epdKey: string, whiteToMove: boolean): { cp: number; bestUci: string; depth: number } | null {
  const evals = evalsAt(epdKey)
  if (!evals) return null
  const entries = Object.entries(evals.moves)
  if (!entries.length) return null
  const ranked = entries.sort((a, b) => (whiteToMove ? b[1] - a[1] : a[1] - b[1]))
  return { cp: ranked[0][1], bestUci: ranked[0][0], depth: evals.depth }
}

/**
 * How much a move concedes, measured across the move boundary: the position's engine eval before
 * versus after. Measuring at the resulting position is what makes the verdict possible at all —
 * cloud evals only ever cover the top moves of a position, and a deviation is by definition not
 * one of them. Null whenever either side is unknown — never a verdict the data cannot back.
 */
export function measureDeviation(fenBefore: string, uci: string): DeviationInfo | null {
  let fenAfter: string
  try {
    const c = new Chess(fenBefore)
    const parsed = parseUci(uci)
    if (!c.move({ from: parsed.from, to: parsed.to, promotion: parsed.promotion })) return null
    fenAfter = c.fen()
  } catch {
    return null
  }
  const whiteMoved = fenBefore.split(' ')[1] === 'w'
  const before = positionEval(epd(fenBefore), whiteMoved)
  const after = positionEval(epd(fenAfter), !whiteMoved)
  if (!before || !after) return null
  // black's concession shows as the eval rising for white; white's as it falling
  const evalDrop = whiteMoved ? before.cp - after.cp : after.cp - before.cp
  return { evalDrop, bestUci: before.bestUci, cpBefore: before.cp, cpAfter: after.cp, depth: Math.min(before.depth, after.depth) }
}

/** Visible for tests: how many positions carry evals. */
export function evalSize(): number {
  return mem.size
}
