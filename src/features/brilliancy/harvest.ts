import { Chess, type Square } from 'chess.js'
import { kvGet, kvSet, type GameRow } from '../../db/db'
import { reviewedUserGames } from '../../db/games'
import { parseGame } from '../review/analyze'
import { winPercent } from '../review/classify'
import { PIECE_VALUE, epd } from '../../chess/util'
import { ROLE_BY_LETTER, type Role } from '../../chess/pieces'

/**
 * A brilliant move saved from one of the user's own reviewed games: the position it was played in,
 * the move, the engine continuation, and the measurements that prove the verdict — what the
 * Find drill shows when it explains why the move is brilliant.
 */
export interface HarvestedBrilliancy {
  id: string
  /** the position the user must move in: just before the brilliant move */
  fen: string
  /** the brilliant move, uci and san */
  solution: string
  san: string
  /** the move plus the engine's best continuation (or the game's, on older reviews), for stepping */
  line: string[]
  opponent: string
  date: number
  /** mover's win% before/after, whole numbers */
  winBefore: number
  winAfter: number
  /** win% margin of the played outcome over the second-best move; null when older reviews carry no lines */
  gap: number | null
  /** the sacrificed piece */
  piece: Role
  /** material in pawns lost if the piece is simply taken (piece value minus what it captured) */
  net: number
}

interface GameHarvest {
  updatedAt: number
  items: HarvestedBrilliancy[]
}

export interface Harvest {
  fingerprint: string
  items: HarvestedBrilliancy[]
}

/**
 * The brilliancies of one reviewed game. Only the user's own moves: a brilliancy is worth
 * re-finding deliberately, and the opponent's rare ones are noise in a personal collection.
 */
export function extractGameBrilliancies(game: GameRow): HarvestedBrilliancy[] {
  const review = game.review
  if (!review || !game.userColor) return []
  let parsed: ReturnType<typeof parseGame>
  try {
    parsed = parseGame(game.pgn)
  } catch {
    return []
  }
  const out: HarvestedBrilliancy[] = []
  for (const m of review.moves) {
    if (m.quality !== 'brilliant' || m.color !== game.userColor) continue
    const idx = m.ply - 1 // positions index before the move; fens/curve/lines all align to it
    const fen = parsed.fens[idx]
    if (!fen) continue
    // the steppable line: the move, then the engine's best continuation in the position it leaves.
    // Older reviews carry no lines — the game's own continuation is the fallback, however imperfect.
    const engineCont = review.lines?.[m.ply]?.[0]?.pv ?? []
    const gameCont = parsed.moves.slice(m.ply, m.ply + 6).map((mv) => mv.uci)
    const line = [m.uci, ...(engineCont.length ? engineCont : gameCont).slice(0, 7)]
    // legality guard: a corrupt row must never break the drill, so the line must replay cleanly
    try {
      const probe = new Chess(fen)
      for (const uci of line) {
        if (!probe.move({ from: uci.slice(0, 2) as Square, to: uci.slice(2, 4) as Square, promotion: uci[4] })) throw new Error('illegal')
      }
    } catch {
      continue
    }
    const pov = (w: number) => (m.color === 'w' ? w : 100 - w)
    const winBefore = Math.round(pov(review.curve[idx] ?? 50))
    const winAfter = Math.round(pov(review.curve[m.ply] ?? 50))
    const second = review.lines?.[idx]?.[1]
    const gap = second ? Math.max(0, Math.round(winAfter - pov(winPercent(second.score)))) : null
    const chess = new Chess(fen)
    const moved = chess.get(m.uci.slice(0, 2) as Square)
    const captured = chess.get(m.uci.slice(2, 4) as Square)
    if (!moved) continue
    const net = PIECE_VALUE[moved.type] - (captured ? PIECE_VALUE[captured.type] : 0)
    out.push({
      id: `b:${game.id}:${m.ply}`,
      fen,
      solution: m.uci,
      san: m.san,
      line,
      opponent: game.userColor === 'w' ? game.black : game.white,
      date: game.date,
      winBefore,
      winAfter,
      gap,
      piece: ROLE_BY_LETTER[moved.type],
      net,
    })
  }
  return out
}

const HARVEST_KEY = 'brilliancyHarvest-v1'

/** A macrotask yield so a long extraction never freezes the screen it was triggered from. */
const yieldToUi = () => new Promise<void>((resolve) => setTimeout(resolve, 0))

async function loadHarvest(): Promise<Harvest> {
  const games = await reviewedUserGames()
  // exact rather than hashed: a false hit would serve stale puzzles until the next review
  const fingerprint = games.map((g) => `${g.id}:${g.updatedAt}`).sort().join('|')
  // a repeat visit within the session answers from memory: no IndexedDB round-trips at all
  if (settled?.fingerprint === fingerprint) return settled
  const cache = await kvGet<{ games: Record<string, GameHarvest> } | null>(HARVEST_KEY, null)
  const perGame = new Map<string, GameHarvest>()
  const dirty: GameRow[] = []
  for (const game of games) {
    const hit = cache?.games[game.id]
    if (hit && hit.updatedAt === game.updatedAt) perGame.set(game.id, hit)
    else dirty.push(game)
  }
  // only the new or re-reviewed games are replayed, in time slices that keep the screen alive
  let slice = performance.now()
  for (const game of dirty) {
    perGame.set(game.id, { updatedAt: game.updatedAt, items: extractGameBrilliancies(game) })
    if (performance.now() - slice > 30) {
      await yieldToUi()
      slice = performance.now()
    }
  }
  // newest games first, and a position already saved from an earlier game is not offered twice
  const sorted = [...games].sort((a, b) => b.date - a.date)
  const seen = new Set<string>()
  const items: HarvestedBrilliancy[] = []
  for (const g of sorted) {
    for (const it of perGame.get(g.id)?.items ?? []) {
      const key = epd(it.fen)
      if (seen.has(key)) continue
      seen.add(key)
      items.push(it)
    }
  }
  const fresh: Harvest = { fingerprint, items }
  if (dirty.length > 0 || Object.keys(cache?.games ?? {}).length !== games.length || !cache) {
    await kvSet(HARVEST_KEY, { games: Object.fromEntries(perGame) })
  }
  return fresh
}

// the trainer asks once per mount: one computation serves every simultaneous caller
let inflight: Promise<Harvest> | null = null
let settled: Harvest | null = null

/**
 * The brilliant moves of the user's reviewed games, cached per game in kv: reviews never change
 * once written, so only newly reviewed games are ever replayed — the full-library pass happens once.
 */
export function harvestBrilliancies(): Promise<Harvest> {
  inflight ??= loadHarvest().then(
    (x) => {
      inflight = null
      settled = x
      return x
    },
    (e) => {
      inflight = null
      throw e
    },
  )
  return inflight
}
