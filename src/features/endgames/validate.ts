import { sharedEngine } from '../../engine/engine'
import { generatePosition, type GeneratedPosition } from './generate'
import type { EndgamePattern, Verdict } from './patterns'

/**
 * Stockfish confirms a generated position keeps the pattern's promise before it is served:
 * win positions must really be winning, hold positions must not be lost. The validator is a
 * parameter everywhere so unit tests stay deterministic (no engine in vitest).
 */

export type ValidateFn = (fen: string, verdict: Verdict, attackerColor: 'w' | 'b') => Promise<boolean>

/** Advantage in centipawns at which the attacker counts as winning. */
const WIN_MARGIN = 250
/** Above this the attacker is clearly winning and a hold position fails validation. */
const DRAW_MARGIN = 200

/** The real validator: one shallow search, a few hundred milliseconds per position. */
export const engineValidate: ValidateFn = async (fen, verdict, attackerColor) => {
  const r = await sharedEngine().search(fen, { depth: 12 })
  const score = r.lines[0]?.score
  if (!score) return false
  const sign = attackerColor === 'w' ? 1 : -1
  const cp = score.cp !== undefined ? score.cp * sign : undefined
  const mateFor = score.mate !== undefined && score.mate * sign > 0
  if (verdict === 'win') return mateFor || (cp !== undefined && cp >= WIN_MARGIN)
  const clearlyWinning = mateFor || (cp !== undefined && cp >= DRAW_MARGIN)
  return !clearlyWinning
}

export interface ValidatedPosition extends GeneratedPosition {
  /** how many seeds were tried; 1 means the first position already validated */
  attempts: number
  /** false only when the attempt cap was hit and the last position is served unvalidated */
  valid: boolean
}

/**
 * Generates and validates, regenerating on failure. After `maxAttempts` the last position is
 * accepted anyway: a slightly mistuned position still trains the technique, an infinite loop trains nothing.
 */
export async function generateValidated(
  pattern: EndgamePattern,
  seed: number,
  userColor: 'w' | 'b',
  validate: ValidateFn,
  maxAttempts = 5,
): Promise<ValidatedPosition> {
  let last: GeneratedPosition | null = null
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const pos = generatePosition(pattern, seed + attempt, userColor)
    last = pos
    if (await validate(pos.fen, pattern.verdict, pos.attackerColor)) return { ...pos, attempts: attempt + 1, valid: true }
  }
  return { ...last!, attempts: maxAttempts, valid: false }
}

/** Resolves null when `p` has not settled within `ms` — a hung engine must not hang its caller. */
export function withinMs<T>(p: Promise<T>, ms: number): Promise<T | null> {
  const { promise, resolve } = Promise.withResolvers<T | null>()
  const t = setTimeout(() => resolve(null), ms)
  p.then(
    (v) => {
      clearTimeout(t)
      resolve(v)
    },
    () => {
      clearTimeout(t)
      resolve(null)
    },
  )
  return promise
}

/**
 * The deal prepare() waits on: validated when the engine answers in time; when it hangs or
 * throws (wasm OOM on a squeezed phone), a raw generated position is served instead —
 * attempts 0 marks the fallback so the caller can stop waiting on the dead engine.
 */
export async function dealPosition(
  pattern: EndgamePattern,
  seed: number,
  userColor: 'w' | 'b',
  validate: ValidateFn,
  timeoutMs = 10_000,
): Promise<ValidatedPosition> {
  const pos = await withinMs(generateValidated(pattern, seed, userColor, validate), timeoutMs)
  if (pos) return pos
  return { ...generatePosition(pattern, seed + 5, userColor), attempts: 0, valid: false }
}
