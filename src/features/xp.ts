import { kvGet, kvSet } from '../db/db'
import { unlock } from './achievements/achievements'

/**
 * Persistent XP across sessions: the gamification backbone. Levels grow on a square-root curve —
 * fast early wins, long tail later, no cap. ADHD design rule: XP is only ever added, nothing
 * decays, nothing punishes a missed day.
 */
const KEY = 'xp:total'

export async function xpTotal(): Promise<number> {
  return kvGet(KEY, 0)
}

export async function xpAdd(amount: number): Promise<number> {
  const before = await xpTotal()
  const next = before + amount
  await kvSet(KEY, next)
  // the level achievement fires at the crossing, once — the popup belongs to the moment it happened
  if (levelOf(before) < 5 && levelOf(next) >= 5) void unlock('level-5')
  return next
}

/** Level from lifetime XP: L1 at 0, L2 at 100, L3 at 400, L4 at 900 — n² × 100 per level. */
export function levelOf(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

/** XP into the current level and its size, for the progress fill. */
export function levelProgress(xp: number): { into: number; span: number; level: number } {
  const level = levelOf(xp)
  const base = (level - 1) ** 2 * 100
  const span = level ** 2 * 100 - base
  return { into: xp - base, span, level }
}

/**
 * Puzzle XP: a clean solve pays 10 x a speed multiplier (<=15s x2, <=45s x1.5); a helped
 * completion (played to the end after a miss, hint or the tutorial) pays a flat 4; a failed
 * line pays nothing. Speed only ever adds — a slow solve still pays the base.
 */
export function puzzleSolveXp(elapsedMs: number, clean: boolean, completed: boolean): { amount: number; mult: number } {
  if (clean) {
    const mult = elapsedMs <= 15_000 ? 2 : elapsedMs <= 45_000 ? 1.5 : 1
    return { amount: Math.round(10 * mult), mult }
  }
  return completed ? { amount: 4, mult: 1 } : { amount: 0, mult: 1 }
}
