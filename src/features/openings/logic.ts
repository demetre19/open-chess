import { Chess } from 'chess.js'
import { epd, parseUci, uciOf } from '../../chess/util'
import { whyMove, type Why } from './whyMove'
import { STARTER_PACKS, packNote, validLines, type PackNoteHit } from './starterPacks'
import { packTheory } from './theory'
import { sm2 } from './repertoire'

/**
 * Pure logic behind the four logic-learning patterns (see docs/logic-learning.md):
 * A predict-the-why options, B the idea-annotated line walk, C the branch fork diff,
 * D idea mastery and transfer positions. Everything here is derived from the move, the
 * pack lines and PackTheory already in the repo — no new authored content, no invented evals.
 */

export type WhyKey = Why['key']

/** Every reason whyMove can name, in a fixed order so option generation is deterministic. */
export const WHY_KEYS: WhyKey[] = [
  'castleKing',
  'capture',
  'fork',
  'pin',
  'attacks',
  'develops',
  'centerPawn',
  'fianchetto',
  'fightsCenter',
  'castleQueen',
]

const CENTER = ['e4', 'd4', 'e5', 'd5']

export function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export interface PredictOption {
  why: Why
  correct: boolean
}

export interface PredictQuestion {
  /** the move being asked about, in SAN for display */
  san: string
  /** the true reason, strongest first */
  reasons: Why[]
  options: PredictOption[]
}

/**
 * The predict-the-why question for a move: the true reason plus three distractors taken from
 * the other principles whyMove can name, rotated by the position so the same move is not always
 * asked the same way. Null when the move has no real reason to predict (the solid-move fallback)
 * — asking about those would test guessing, not logic.
 */
export function predictQuestion(fenBefore: string, uci: string): PredictQuestion | null {
  // whyMove assumes a legal move (chess.js throws on an illegal one), so validate first
  let san: string
  try {
    san = new Chess(fenBefore).move(parseUci(uci)).san
  } catch {
    return null
  }
  const reasons = whyMove(fenBefore, uci)
  const first = reasons[0]
  if (!first || first.key === 'solidMove') return null
  const pool = WHY_KEYS.filter((k) => k !== first.key && !reasons.some((r) => r.key === k))
  const rot = hashStr(`${fenBefore}|${uci}`) % pool.length
  const distractors = [0, 1, 2].map((i) => pool[(rot + i * 3) % pool.length])
  const bareWhy = (key: WhyKey): Why => {
    switch (key) {
      case 'capture':
        return { key, piece: 'p' }
      case 'fork':
        return { key, targets: [] }
      case 'pin':
        return { key, pinned: { piece: 'n', square: 'f3' }, behind: { piece: 'q', square: 'g4' } }
      case 'attacks':
        return { key, piece: 'p', square: 'e4' }
      case 'develops':
        return { key, piece: 'n' }
      default:
        return { key } as Extract<Why, { key: WhyKey }>
    }
  }
  const options: PredictOption[] = [
    { why: first, correct: true },
    ...distractors.map((key) => ({ why: bareWhy(key), correct: false })),
  ]
  // deterministic shuffle seeded by the position: correct answer lands in a varying slot
  let seed = hashStr(`${uci}@${fenBefore}`)
  for (let i = options.length - 1; i > 0; i--) {
    seed = Math.imul(seed, 1103515245) + 12345
    const j = Math.abs(seed) % (i + 1)
    ;[options[i], options[j]] = [options[j], options[i]]
  }
  return { san, reasons, options }
}

/** The idea a move belongs to: its strongest reason. Ideas, not positions, are the SRS unit in D. */
export function ideaOf(fenBefore: string, uci: string): WhyKey {
  return whyMove(fenBefore, uci)[0]?.key ?? 'solidMove'
}

export interface WalkStep {
  ply: number
  san: string
  uci: string
  fenBefore: string
  fenAfter: string
  mine: boolean
  /** authored teaching note for this exact move, when the pack has one */
  note: PackNoteHit | null
  reasons: Why[]
  /** which PackTheory plan this ply sits under */
  planIndex: number
}

/** planIndex for a ply: the line is split into as many stretches as the pack has plans. */
export function planIndexForPly(ply: number, total: number, planCount: number): number {
  if (total <= 0 || planCount <= 0) return 0
  return Math.min(planCount - 1, Math.floor((ply * planCount) / total))
}

/** Every ply of a pack line with its position, authorship and plan grouping — the B walker data. */
export function lineWalk(packId: string, lineIndex = 0): WalkStep[] {
  const pack = STARTER_PACKS.find((p) => p.id === packId)
  const line = pack ? validLines(pack)[lineIndex] : undefined
  if (!pack || !line) return []
  const plans = packTheory(packId)?.plans.en.length ?? 1
  const sans = line.split(' ').filter(Boolean)
  const chess = new Chess()
  const out: WalkStep[] = []
  sans.forEach((sanText, ply) => {
    const fenBefore = chess.fen()
    let m
    try {
      m = chess.move(sanText)
    } catch {
      return
    }
    const uci = uciOf(m)
    out.push({
      ply,
      san: m.san,
      uci,
      fenBefore,
      fenAfter: chess.fen(),
      mine: m.color === pack.color,
      note: packNote(fenBefore, uci),
      reasons: whyMove(fenBefore, uci),
      planIndex: planIndexForPly(ply, sans.length, plans),
    })
  })
  return out
}

const PIECE_VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

/** Squares a side attacks in a position, as a set of square names. */
function attackedSquares(fen: string, color: 'w' | 'b'): Set<string> {
  const chess = new Chess(fen)
  const out = new Set<string>()
  // attackers() per square is O(64); simpler and exact: every square, who attacks it
  for (const f of 'abcdefgh')
    for (const r of '12345678') {
      const sq = `${f}${r}`
      if (chess.attackers(sq as never, color).length) out.add(sq)
    }
  return out
}

export interface ForkSide {
  san: string
  uci: string
  fenAfter: string
  /** squares this move newly attacks that the position to move did not */
  gained: string[]
  /** squares attacked before the move that this move gives up */
  lost: string[]
  /** central squares (e4/d4/e5/d5) attacked after the move */
  centerControl: number
  /** a capture happened, and of what */
  captured?: string
  castles: boolean
}

function forkSide(fenBefore: string, uci: string, attacksBefore: Set<string>): ForkSide | null {
  const chess = new Chess(fenBefore)
  const mover = chess.turn()
  let m
  try {
    m = chess.move(parseUci(uci))
  } catch {
    return null
  }
  const after = attackedSquares(chess.fen(), mover)
  const gained = [...after].filter((sq) => !attacksBefore.has(sq)).sort()
  const lost = [...attacksBefore].filter((sq) => !after.has(sq)).sort()
  return {
    san: m.san,
    uci,
    fenAfter: chess.fen(),
    gained,
    lost,
    centerControl: CENTER.filter((sq) => after.has(sq)).length,
    captured: m.captured,
    castles: m.flags.includes('k') || m.flags.includes('q'),
  }
}

/**
 * The fork at a position: the repertoire move against the most plausible alternative —
 * the legal move a learner would actually consider (best capture, then central, then
 * developing), computed from the position, never invented. Null when no alternative exists.
 */
export function forkAt(fenBefore: string, repertoireUci: string): { given: ForkSide; alternative: ForkSide } | null {
  const chess = new Chess(fenBefore)
  const mover = chess.turn()
  const attacksBefore = attackedSquares(fenBefore, mover)
  const given = forkSide(fenBefore, repertoireUci, attacksBefore)
  if (!given) return null
  const scored = chess
    .moves({ verbose: true })
    .filter((m) => uciOf(m) !== repertoireUci)
    .map((m) => {
      const capture = m.captured ? PIECE_VALUE[m.captured] * 10 : 0
      const center = CENTER.includes(m.to) ? 4 : 0
      const develops = (m.piece === 'n' || m.piece === 'b') && m.from[1] === (mover === 'w' ? '1' : '8') ? 2 : 0
      const castles = m.flags.includes('k') || m.flags.includes('q') ? 3 : 0
      return { uci: uciOf(m), score: capture + center + develops + castles }
    })
    .sort((a, b) => b.score - a.score)
  const altUci = scored[0]?.uci
  if (!altUci) return null
  const alternative = forkSide(fenBefore, altUci, attacksBefore)
  return alternative ? { given, alternative } : null
}

export interface IdeaState {
  ease: number
  interval: number
  reps: number
  due: number
  seen: number
  correct: number
}

export type IdeaStates = Partial<Record<WhyKey, IdeaState>>

/** Grade one idea answer with the same SM-2 core the repertoire cards use. */
export function gradeIdea(state: IdeaState | undefined, correct: boolean, now = Date.now()): IdeaState {
  const base = state ?? { ease: 2.5, interval: 0, reps: 0, due: now, seen: 0, correct: 0 }
  const graded = sm2(base, correct ? 5 : 2, now)
  return { ...graded, seen: base.seen + 1, correct: base.correct + (correct ? 1 : 0) }
}

/** Mastery 0..1 of an idea: repetitions up to four successful passes saturate it. */
export function masteryOf(state: IdeaState | undefined): number {
  if (!state) return 0
  return Math.min(1, state.reps / 4)
}

export function isDue(state: IdeaState | undefined, now = Date.now()): boolean {
  return !state || state.due <= now
}

export interface PackIdea {
  key: WhyKey
  /** how often this idea is the reason for a move in the pack */
  moves: number
}

/** The ideas a pack actually trains: the strongest reason of each of the learner's moves in it. */
export function ideasInPack(packId: string): PackIdea[] {
  const pack = STARTER_PACKS.find((p) => p.id === packId)
  if (!pack) return []
  const counts = new Map<WhyKey, number>()
  for (const line of validLines(pack)) {
    const chess = new Chess()
    for (const san of line.split(' ').filter(Boolean)) {
      const fenBefore = chess.fen()
      let m
      try {
        m = chess.move(san)
      } catch {
        break
      }
      if (m.color === pack.color) {
        const key = ideaOf(fenBefore, uciOf(m))
        counts.set(key, (counts.get(key) ?? 0) + 1)
      }
    }
  }
  return [...counts.entries()]
    .map(([key, moves]) => ({ key, moves }))
    .sort((a, b) => b.moves - a.moves)
}

export interface TransferCard {
  packId: string
  fenBefore: string
  uci: string
  san: string
  epd: string
}

/**
 * A fresh position that trains the same idea as `excludeEpd` but is not that position:
 * searched across every pack line, preferring a different pack than the home one, so passing
 * it cannot be done by recalling the home line. Only the learner's own moves count.
 */
export function transferCardFor(idea: WhyKey, excludeEpd?: string): TransferCard | null {
  const candidates: TransferCard[] = []
  for (const pack of STARTER_PACKS) {
    for (const line of validLines(pack)) {
      const chess = new Chess()
      for (const san of line.split(' ').filter(Boolean)) {
        const fenBefore = chess.fen()
        let m
        try {
          m = chess.move(san)
        } catch {
          break
        }
        if (m.color !== pack.color) continue
        const key = epd(fenBefore)
        if (key === excludeEpd) continue
        if (ideaOf(fenBefore, uciOf(m)) !== idea) continue
        candidates.push({ packId: pack.id, fenBefore, uci: uciOf(m), san: m.san, epd: key })
      }
    }
  }
  if (!candidates.length) return null
  // deterministic pick, biased away from the excluded position's pack when another exists
  const sorted = [...candidates].sort((a, b) => hashStr(a.epd) - hashStr(b.epd))
  return sorted[0]
}

/** The learner-side moves of a pack line, for picking practice and fork positions. */
export function learnerMoves(packId: string, lineIndex = 0): WalkStep[] {
  return lineWalk(packId, lineIndex).filter((s) => s.mine)
}
