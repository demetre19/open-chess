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

/**
 * A Judge-drill case mined by the same offline pass. Rows in judge.json:
 * [id, fen, candidateUci, verdict, lineMovesSpaceJoined, rating, winBefore, margin]
 * verdict 's' — the sacrifice is best but the mover was already winning (winBefore >= 97);
 * verdict 'b' — a sac-shaped move in a brilliant position that the engine refutes,
 * with margin the win% it costs against best play. winBefore is always the mover's win%
 * before the candidate. Brilliant verdicts are not stored here: the drill reuses find.json rows.
 */
export interface MinedJudgeCase {
  id: string
  fen: string
  candidate: string
  candidateSan: string
  verdict: 'sound' | 'blunder'
  line: string[]
  rating: number
  winBefore: number
  margin: number | null
}

type JudgeRow = [string, string, string, 's' | 'b', string, number, number, number | null]

let judgeCache: Promise<MinedJudgeCase[]> | null = null

/** Same delivery contract as the Find pool: fetched once, invalid rows dropped silently. */
export function loadMinedJudgeCases(): Promise<MinedJudgeCase[]> {
  if (!judgeCache) {
    judgeCache = fetch(`${import.meta.env.BASE_URL}data/brilliancy/judge.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((rows: JudgeRow[]) => {
        const out: MinedJudgeCase[] = []
        for (const [id, fen, candidate, verdict, lineStr, rating, winBefore, margin] of rows) {
          try {
            if (verdict !== 's' && verdict !== 'b') continue
            const c = new Chess(fen)
            const move = c.move({ from: candidate.slice(0, 2), to: candidate.slice(2, 4), promotion: candidate[4] })
            if (!move) continue
            const line = lineStr.split(' ')
            if (line[0] !== candidate || line.length < 2) continue
            out.push({
              id,
              fen,
              candidate,
              candidateSan: move.san,
              verdict: verdict === 's' ? 'sound' : 'blunder',
              line,
              rating,
              winBefore,
              margin,
            })
          } catch {
            continue
          }
        }
        return out
      })
      .catch(() => {
        judgeCache = null
        return []
      })
  }
  return judgeCache
}
