import { Chess } from 'chess.js'

/**
 * A brilliant puzzle mined offline from the app's Lichess puzzle set by scripts/build-brilliancy.mjs:
 * the first solution move is a verified sacrifice and the engine's own choice, in a position
 * that was not already completely winning. Rows in the data file are compact arrays:
 * [id, fen, solutionUci, lineMovesSpaceJoined, rating, winBefore, gap]
 */
export interface MinedBrilliancy {
  id: string
  fen: string
  solution: string
  san: string
  line: string[]
  rating: number
  winBefore: number
  gap: number | null
}

type Row = [string, string, string, string, number, number, number | null]

let cache: Promise<MinedBrilliancy[]> | null = null

/**
 * The mined pool, fetched once per session and cached by the service worker for offline use.
 * Rows that do not parse or replay are dropped silently — generated data must never break the drill.
 */
export function loadMinedBrilliancies(): Promise<MinedBrilliancy[]> {
  if (!cache) {
    cache = fetch(`${import.meta.env.BASE_URL}data/brilliancy/find.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((rows: Row[]) => {
        const out: MinedBrilliancy[] = []
        for (const [id, fen, solution, lineStr, rating, winBefore, gap] of rows) {
          try {
            const c = new Chess(fen)
            const move = c.move({ from: solution.slice(0, 2), to: solution.slice(2, 4), promotion: solution[4] })
            if (!move) continue
            const line = lineStr.split(' ')
            if (line[0] !== solution || line.length < 2) continue
            // a near-zero margin means a second move is almost as good: accepting only the one
            // solution would punish a correct answer, so the drill never shows those rows
            if (gap !== null && gap < 8) continue
            out.push({ id, fen, solution, san: move.san, line, rating, winBefore, gap })
          } catch {
            continue
          }
        }
        return out
      })
      .catch(() => {
        cache = null // offline or not generated yet: try again on the next visit
        return []
      })
  }
  return cache
}
