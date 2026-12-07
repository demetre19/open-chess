import { Chess, type PieceSymbol, type Square } from 'chess.js'
import type { Score } from '../../engine/engine'
import type { GameRow } from '../../db/db'
import type { THEMES } from '../puzzles/puzzlesData'
import { playUci } from '../../chess/util'
import { backRankMate, forkAfter, isEndgame, pinAfter, shelterLoss, structureDamage, trappedAfter, tradeIntoEndgame, type Target } from '../../chess/tactics'
import { BAD_QUALITIES, isSacrifice, scoreFromWin, winPercent, type MoveReview } from './classify'

export type Explanation =
  | { key: 'allowsMate'; n: number }
  | { key: 'backRank'; n: number }
  | { key: 'missedMate'; n: number; best: string }
  | { key: 'hangs'; piece: PieceSymbol; square: string }
  | { key: 'allowsFork' | 'missedFork'; san: string; targets: Target[] }
  | { key: 'allowsPin' | 'missedPin'; san: string; pinned: Target; behind: Target }
  | { key: 'trapped'; san: string; piece: Target }
  | { key: 'losingTrade' }
  | { key: 'exposesKing' }
  | { key: 'weakensPawns'; kind: 'isolated' | 'doubled'; square: string }
  /** engine-grounded reasons, used to complete a "why is this bad" answer */
  | { key: 'punish'; san: string }
  | { key: 'betterMove'; san: string; nature: 'mate' | 'capture' | 'check' | 'plain' }
  | { key: 'evalSwing'; pawns: number }

export type Theme = (typeof THEMES)[number]

export type StoredReview = NonNullable<GameRow['review']>

/** Score of the game's position `i`; the first one comes from its stored lines, or older reviews' win%. */
export function positionScore(review: StoredReview, i: number): Score {
  if (i > 0) return review.moves[i - 1].scoreAfter
  return review.lines?.[0]?.[0]?.score ?? scoreFromWin(review.curve[0] ?? 50)
}

/** The engine's best line from position `i`, or just its best move for reviews made before lines were kept. */
export function bestLineAt(review: StoredReview, i: number): string[] | undefined {
  const stored = review.lines?.[i]?.[0]?.pv
  if (stored?.length) return stored
  const best = review.moves[i]?.bestUci
  return best ? [best] : undefined
}

/** explainMove for the move that led to position `ply` of a reviewed game; `fens` are the game's positions. */
export function explainPly(review: StoredReview, fens: string[], ply: number): Explanation | null {
  const move = review.moves[ply - 1]
  return move ? explainMove(move, fens[ply - 1], positionScore(review, ply - 1), bestLineAt(review, ply)) : null
}

function sanOf(fen: string, uci: string): string | null {
  return playUci(new Chess(fen), uci)?.san ?? null
}

/**
 * A concrete reason for a bad move, when one can be read off the review: the first of
 * explainMoveAll, in its order of importance.
 */
export function explainMove(move: MoveReview, fenBefore: string, before?: Score, line?: string[]): Explanation | null {
  return explainMoveAll(move, fenBefore, before, line)[0] ?? null
}

/**
 * Every concrete reason for a bad move that can be read off the review, in this order: it allows
 * mate (on the back rank, if so), misses a mate, leaves the moved piece en prise, allows a fork,
 * gets a piece trapped, allows a pin, trades into a lost-looking ending, or missed a fork or pin.
 * `before` is the score of the position before the move (the previous move's scoreAfter);
 * `line` is the engine's best line after the move, starting with the opponent's reply.
 */
export function explainMoveAll(move: MoveReview, fenBefore: string, before?: Score, line?: string[]): Explanation[] {
  const out: Explanation[] = []
  if (!BAD_QUALITIES.includes(move.quality)) return out
  const sign = move.color === 'w' ? 1 : -1
  const after = move.scoreAfter
  const fenAfter = (() => {
    const c = new Chess(fenBefore)
    return playUci(c, move.uci) ? c.fen() : null
  })()
  const reply = line?.[0]

  // scores are from White's view: a negative mate for the mover's side means the opponent mates
  if (after.mate !== undefined && after.mate * sign < 0) {
    const n = Math.abs(after.mate)
    out.push(fenAfter && line && backRankMate(fenAfter, line) ? { key: 'backRank', n } : { key: 'allowsMate', n })
  }
  if (before?.mate !== undefined && before.mate * sign > 0 && (after.mate === undefined || after.mate * sign <= 0) && move.bestSan)
    out.push({ key: 'missedMate', n: before.mate * sign, best: move.bestSan })
  if (isSacrifice(fenBefore, move.uci)) {
    const piece = new Chess(fenBefore).get(move.uci.slice(0, 2) as Square)
    if (piece) out.push({ key: 'hangs', piece: piece.type, square: move.uci.slice(2, 4) })
  }

  if (fenAfter && reply) {
    const san = sanOf(fenAfter, reply)
    if (san) {
      const fork = forkAfter(fenAfter, reply)
      if (fork) out.push({ key: 'allowsFork', san, targets: fork.targets })
      const trapped = trappedAfter(fenAfter, reply)
      if (trapped) out.push({ key: 'trapped', san, piece: trapped })
      const pin = pinAfter(fenAfter, reply)
      if (pin) out.push({ key: 'allowsPin', san, ...pin })
    }
  }

  if (before && reply && tradeIntoEndgame(fenBefore, move.uci, reply)) {
    const pov = (s: Score) => (move.color === 'w' ? winPercent(s) : 100 - winPercent(s))
    if (pov(before) >= 80 && pov(after) <= 60) out.push({ key: 'losingTrade' })
  }

  if (move.bestUci && move.bestSan && move.bestUci !== move.uci) {
    const fork = forkAfter(fenBefore, move.bestUci)
    if (fork) out.push({ key: 'missedFork', san: move.bestSan, targets: fork.targets })
    const pin = pinAfter(fenBefore, move.bestUci)
    if (pin) out.push({ key: 'missedPin', san: move.bestSan, ...pin })
  }

  // the structural damage it does, too — the whole reason when nothing tactical was found.
  // king exposure stops mattering once few attackers remain, so endgames are exempt.
  if (!isEndgame(new Chess(fenBefore)) && shelterLoss(fenBefore, move.uci)) out.push({ key: 'exposesKing' })
  const damage = structureDamage(fenBefore, move.uci)
  if (damage) out.push({ key: 'weakensPawns', ...damage })
  return out
}

/**
 * "Why is this move bad?" — one to three distinct reasons, the concrete ones first (mate allowed,
 * a piece left hanging, a fork or pin allowed, a weakness created …), then what the engine shows:
 * the opponent's punishing reply, the better move and what it does, how much was given away.
 */
export function whyBad(move: MoveReview, fenBefore: string, before?: Score, line?: string[]): Explanation[] {
  const out = explainMoveAll(move, fenBefore, before, line)
  if (!BAD_QUALITIES.includes(move.quality)) return out
  const has = (k: Explanation['key']) => out.some((e) => e.key === k)
  const fenAfter = (() => {
    const c = new Chess(fenBefore)
    return playUci(c, move.uci) ? c.fen() : null
  })()
  const reply = line?.[0]
  // the reply that punishes it — unless a reason above is already about that reply
  if (out.length < 3 && fenAfter && reply && !out.some(aboutReply)) {
    const san = sanOf(fenAfter, reply)
    if (san) out.push({ key: 'punish', san })
  }
  // the better move, and what kind of move it was
  if (out.length < 3 && move.bestUci && move.bestSan && move.bestUci !== move.uci && !has('missedMate') && !has('missedFork') && !has('missedPin')) {
    const c = new Chess(fenBefore)
    const m = playUci(c, move.bestUci)
    const nature = c.isCheckmate() ? 'mate' : m?.captured ? 'capture' : c.inCheck() ? 'check' : 'plain'
    out.push({ key: 'betterMove', san: move.bestSan, nature })
  }
  // how much it cost, in pawns, from the mover's side — only when no mate is involved
  if (out.length < 3 && before && before.mate === undefined && move.scoreAfter.mate === undefined && before.cp !== undefined && move.scoreAfter.cp !== undefined) {
    const sign = move.color === 'w' ? 1 : -1
    const lost = ((before.cp - move.scoreAfter.cp) * sign) / 100
    if (lost >= 0.3) out.push({ key: 'evalSwing', pawns: Math.round(lost * 10) / 10 })
  }
  return out.slice(0, 3)
}

/** The explanation is about the opponent's reply, which is worth drawing on the board. */
export function aboutReply(e: Explanation): boolean {
  switch (e.key) {
    case 'allowsFork':
    case 'allowsPin':
    case 'trapped':
    case 'backRank':
      return true
    default:
      return false
  }
}

/** The puzzle theme an explanation belongs to, for training what went wrong. */
export function explanationTheme(e: Explanation): Theme | null {
  switch (e.key) {
    case 'allowsMate':
    case 'missedMate':
      return e.n <= 4 ? (`mateIn${e.n}` as Theme) : 'mate'
    case 'backRank':
      return 'backRankMate'
    case 'hangs':
      return 'hangingPiece'
    case 'allowsFork':
    case 'missedFork':
      return 'fork'
    case 'allowsPin':
    case 'missedPin':
      return 'pin'
    case 'trapped':
      return 'trappedPiece'
    case 'losingTrade':
      return 'endgame'
    case 'exposesKing':
      return 'exposedKing'
    // pawn-structure damage has no puzzle theme to train it with
    case 'weakensPawns':
    case 'punish':
    case 'betterMove':
    case 'evalSwing':
      return null
  }
}
