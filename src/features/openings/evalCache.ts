import { epd } from '../../chess/util'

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
  /** centipawns the played move concedes versus the best, from the mover's perspective */
  evalDrop: number
  /** the engine's best move in the position */
  bestUci: string
  /** eval of the best move and of the played move, white-perspective */
  bestCp: number
  playedCp: number
  depth: number
}

/**
 * How much a move concedes in a position, measured against the cached engine evals. Null when
 * the position or the move is unknown to the snapshot — never a verdict the data cannot back.
 */
export function measureDeviation(fenBefore: string, uci: string): DeviationInfo | null {
  const evals = evalsAt(epd(fenBefore))
  if (!evals) return null
  const entries = Object.entries(evals.moves)
  if (entries.length < 2) return null
  const whiteToMove = fenBefore.split(' ')[1] === 'w'
  // white wants the highest cp, black the lowest — the best move is the extreme for the mover
  const ranked = entries.sort((a, b) => (whiteToMove ? b[1] - a[1] : a[1] - b[1]))
  const [bestUci, bestCp] = ranked[0]
  const playedCp = evals.moves[uci]
  if (playedCp === undefined) return null
  const evalDrop = whiteToMove ? bestCp - playedCp : playedCp - bestCp
  return { evalDrop, bestUci, bestCp, playedCp, depth: evals.depth }
}

/** Visible for tests: how many positions carry evals. */
export function evalSize(): number {
  return mem.size
}
