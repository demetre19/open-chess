import { db, kvGet, kvSet, type GameRow, type PuzzleAttemptRow } from '../../db/db'
import { BAD_QUALITIES, type Quality } from '../review/classify'
import { parseGame } from '../review/analyze'
import type { Puzzle } from './puzzlesData'
import { Chess } from 'chess.js'
import { sharedEngine, type Score } from '../../engine/engine'
import { playUci } from '../../chess/util'
import { mistakeSchedule, type MemorySchedule } from './mistakeSchedule'
import { themeOfPly, type MistakeTheme, type MistakeThemeCount } from './mistakeThemes'
import { reviewedUserGames } from '../../db/games'

export interface MistakePuzzle extends Puzzle {
  gameId: string
  /** the move that was played instead */
  san: string
  /** SAN of the correct move (`moves[1]`), computed from the position so the trainer can name it */
  bestSan: string
  /** the played move as UCI, so the label can be re-verified before the puzzle is offered */
  playedUci: string
  /** the recurring-mistake theme this puzzle trains */
  theme: MistakeTheme
  quality: Quality
  opponent: string
}

/** A mistake puzzle with the day it comes back for review. */
export interface ScheduledMistake extends MistakePuzzle {
  schedule: MemorySchedule
}

const BAD: Quality[] = ['blunder', 'miss', 'mistake']

interface Extraction {
  /** the id:updatedAt pairs of the games this was extracted from — a hit means nothing relevant changed */
  fingerprint: string
  puzzles: MistakePuzzle[]
  counts: MistakeThemeCount[]
}

/**
 * One pass over the reviewed games producing both the puzzles and the theme counts: parsing a
 * game with chess.js is the expensive part, so no move is ever replayed twice. Counting follows
 * countMistakeThemes (every bad move, inaccuracies included); puzzles follow mistakesFromGame
 * (inaccuracies and truncated reviews cannot be drilled, so they build no puzzle).
 */
function extractMistakes(games: GameRow[]): { puzzles: MistakePuzzle[]; counts: MistakeThemeCount[] } {
  const counts = new Map<MistakeTheme, number>()
  const puzzles: MistakePuzzle[] = []
  for (const game of [...games].sort((a, b) => b.date - a.date)) {
    const review = game.review
    if (!review || !game.userColor) continue
    let parsed: ReturnType<typeof parseGame>
    try {
      parsed = parseGame(game.pgn)
    } catch {
      continue
    }
    for (const m of review.moves) {
      if (m.color !== game.userColor || !BAD_QUALITIES.includes(m.quality)) continue
      const theme = themeOfPly(review, parsed.fens, m.ply)
      counts.set(theme, (counts.get(theme) ?? 0) + 1)
      if (!BAD.includes(m.quality) || !m.bestUci || m.ply < 2) continue
      // puzzles start one move earlier: the opponent's move is the setup, as in the Lichess set
      puzzles.push({
        id: `m:${game.id}:${m.ply}`,
        fen: parsed.fens[m.ply - 2],
        moves: [parsed.moves[m.ply - 2].uci, m.bestUci],
        rating: 0,
        themes: [],
        gameId: game.id,
        san: m.san,
        bestSan: playUci(new Chess(parsed.fens[m.ply - 1]), m.bestUci)?.san ?? m.bestSan ?? '',
        playedUci: parsed.moves[m.ply - 1].uci,
        theme,
        quality: m.quality,
        opponent: game.userColor === 'w' ? game.black : game.white,
      })
    }
  }
  return { puzzles, counts: [...counts.entries()].map(([theme, count]) => ({ theme, count })).sort((a, b) => b.count - a.count) }
}

/**
 * Exercises from the user's own reviewed games: the position after the opponent's move,
 * where the user went wrong, and the engine's best move as the answer.
 */
export function mistakesFromGame(game: GameRow): MistakePuzzle[] {
  return extractMistakes([game]).puzzles
}

const EXTRACTION_KEY = 'mistakeExtraction-v1'

async function loadExtraction(): Promise<Extraction> {
  const games = await reviewedUserGames()
  // exact rather than hashed: a false hit would serve stale puzzles until the next review
  const fingerprint = games.map((g) => `${g.id}:${g.updatedAt}`).sort().join('|')
  const cached = await kvGet<Extraction | null>(EXTRACTION_KEY, null)
  if (cached?.fingerprint === fingerprint) return cached
  const fresh: Extraction = { fingerprint, ...extractMistakes(games) }
  await kvSet(EXTRACTION_KEY, fresh)
  return fresh
}

// the hub asks twice at once (theme panel and due count): one computation serves both
let inflight: Promise<Extraction> | null = null

/**
 * The extracted mistakes of the reviewed games, cached in kv: reviews never change once written,
 * so the expensive replay of every game happens once per new review instead of once per visit.
 */
export function mistakeExtraction(): Promise<Extraction> {
  inflight ??= loadExtraction().then(
    (x) => {
      inflight = null
      return x
    },
    (e) => {
      inflight = null
      throw e
    },
  )
  return inflight
}

/** The learner's most common mistake themes across all reviewed games, worst first. */
export async function mistakeThemeCounts(): Promise<MistakeThemeCount[]> {
  return (await mistakeExtraction()).counts
}

/** Whether a puzzle is on today's list: due for review, or never tried. */
export const forToday = (p: ScheduledMistake) => p.schedule.status === 'due' || p.schedule.status === 'new'

const TURN: Record<MemorySchedule['status'], number> = { due: 0, new: 1, upcoming: 2, mastered: 2 }

/** All of them: the ones due for review first, then the new ones; within each, worst first. */
export async function mistakePuzzles(now = Date.now()): Promise<ScheduledMistake[]> {
  const [ext, attempts] = await Promise.all([mistakeExtraction(), db.puzzleAttempts.where('mode').equals('mistakes').toArray()])
  const byPuzzle = new Map<string, PuzzleAttemptRow[]>()
  for (const a of attempts) byPuzzle.set(a.puzzleId, [...(byPuzzle.get(a.puzzleId) ?? []), a])
  const solved = new Set(attempts.filter((a) => a.solved && !a.deleted).map((a) => a.puzzleId))
  const rank = (q: Quality) => BAD.indexOf(q)
  return ext.puzzles
    .map((p) => ({ ...p, schedule: mistakeSchedule(byPuzzle.get(p.id) ?? [], now) }))
    .sort((a, b) => TURN[a.schedule.status] - TURN[b.schedule.status] || Number(solved.has(a.id)) - Number(solved.has(b.id)) || rank(a.quality) - rank(b.quality))
}

/** How much worse than the engine's move another answer may be and still count. */
export const ALT_MARGIN = 50
/** An answer that keeps at least this edge counts even when the best move wins more. */
export const ALT_WINNING = 300

/** A score as centipawns for `color`, mates folded in as huge values (nearer mates higher). */
export function cpFor(score: Score, color: 'w' | 'b'): number {
  const sign = color === 'w' ? 1 : -1
  if (score.mate !== undefined) return sign * (score.mate >= 0 ? 100_000 - score.mate : -100_000 - score.mate)
  return sign * (score.cp ?? 0)
}

/** From here up a score is a forced mate (see cpFor). */
const MATE = 90_000

/** Whether an answer scored `alt` is as good as the best one scored `best` (both for the solver). */
export function goodEnough(best: number, alt: number): boolean {
  // the exercise was a mate: winning material instead is the mistake being practised
  if (best >= MATE && alt < MATE) return false
  return alt >= best - ALT_MARGIN || alt >= ALT_WINNING
}

const DEPTH = 14

/** Score (for `color`, who plays `uci`) of the position after it, or null when the engine gave none. */
async function scoreAfter(fen: string, uci: string, color: 'w' | 'b'): Promise<number | null> {
  const c = new Chess(fen)
  if (!playUci(c, uci)) return null
  if (c.isCheckmate()) return 100_000
  if (c.isDraw()) return 0
  const r = await sharedEngine().search(c.fen(), { depth: DEPTH })
  const line = r.lines[0]
  // a search cut short by another one is no verdict
  if (!line || r.depth < DEPTH - 4) return null
  return cpFor(line.score, color)
}

/**
 * Engine check for a mistake puzzle answer that isn't the stored best move: accepted when it is
 * within ALT_MARGIN of the best move at a quick depth, or still clearly winning and no mate was missed.
 */
export async function isGoodAlternative(fen: string, uci: string, bestUci: string): Promise<boolean> {
  const color = new Chess(fen).turn()
  const alt = await scoreAfter(fen, uci, color)
  if (alt === null) return false
  // the best move is scored even for a winning answer: it may be a forced mate
  const best = await scoreAfter(fen, bestUci, color)
  return best !== null && goodEnough(best, alt)
}

const VERDICTS_KEY = 'mistakeVerdicts-v1'

/**
 * Drops blunder-labelled puzzles whose played move checks out at search depth after all:
 * a review cut short can brand a winning move a blunder and store a weaker "best" move,
 * so the strongest claim is re-verified before it is offered as a lesson. Verdicts are kept
 * in kv keyed by the moves they belong to: two depth-14 searches per blunder are far too
 * slow to run again on every visit, and a re-reviewed game changes the key on its own.
 */
export async function verifyMistakePuzzles(list: ScheduledMistake[]): Promise<ScheduledMistake[]> {
  const verdicts = await kvGet<Record<string, boolean>>(VERDICTS_KEY, {})
  const out: ScheduledMistake[] = []
  let changed = false
  for (const p of list) {
    if (p.quality !== 'blunder' || !p.playedUci) {
      out.push(p)
      continue
    }
    const key = `${p.id}:${p.playedUci}:${p.moves[1]}`
    const known = verdicts[key]
    if (known === false) continue
    if (known === true) {
      out.push(p)
      continue
    }
    const valid = !(await isGoodAlternative(p.fen, p.playedUci, p.moves[1]))
    verdicts[key] = valid
    changed = true
    if (valid) out.push(p)
  }
  if (changed) await kvSet(VERDICTS_KEY, verdicts)
  return out
}
