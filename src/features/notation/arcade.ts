/**
 * The gym's gamification brain, pure and testable: level ladders, in-round streaks,
 * day-in-a-row tracking. The design rule is the product's rule — maximum speed of learning —
 * so the ladder progresses by sensory difficulty (white side, then black, then flipping, then
 * fast) and every level is open from the start: the ladder is a path with mastery stars,
 * not a gate. The player chooses where to train; the stars show where the training is done.
 */

/** ——— square sprint levels ——— */

export interface SprintLevel {
  level: number
  /** which side the board shows: fixed for the early levels, flipping every round after */
  sides: 'white' | 'black' | 'flip'
  roundMs: number
  /** best score at this level that earns its mastery star */
  masteryAt: number
}

export const SPRINT_LEVELS: SprintLevel[] = [
  { level: 1, sides: 'white', roundMs: 30_000, masteryAt: 10 },
  { level: 2, sides: 'black', roundMs: 30_000, masteryAt: 10 },
  { level: 3, sides: 'flip', roundMs: 30_000, masteryAt: 12 },
  { level: 4, sides: 'flip', roundMs: 20_000, masteryAt: 10 },
]

/** ——— notation levels, by how hard the algebra is to read ——— */

/**
 * Reading difficulty of one written move:
 * 1 — a quiet pawn move (e4): one lowercase letter, one digit, nothing else
 * 2 — any quiet move (Nf3, e4): no capture, no castle, no check suffix
 * 3 — everything real games add: captures (exd5, Nxe4), castles (O-O), checks and mates (+, #)
 */
export function sanTier(san: string): 1 | 2 | 3 {
  if (/x|O|\+|#|=/.test(san)) return 3
  if (/^[NBRQK]/.test(san)) return 2
  return 1
}

export interface NotationLevel {
  level: number
  /** highest san tier dealt at this level */
  maxTier: 1 | 2 | 3
  /** best score at this level that earns its mastery star */
  masteryAt: number
}

export const NOTATION_LEVELS: NotationLevel[] = [
  { level: 1, maxTier: 1, masteryAt: 6 },
  { level: 2, maxTier: 2, masteryAt: 6 },
  { level: 3, maxTier: 3, masteryAt: 8 },
]

/** mastery of a level: the best score at that level has reached its target */
export function levelMastered(bests: Record<number, number>, levels: { level: number; masteryAt: number }[], level: number): boolean {
  const def = levels.find((l) => l.level === level)
  if (!def) return false
  return (bests[level] ?? 0) >= def.masteryAt
}

/** the level to try next: the first unmastered rung of the ladder */
export function nextLevel(bests: Record<number, number>, levels: { level: number; masteryAt: number }[]): number {
  for (const l of levels) if (!levelMastered(bests, levels, l.level)) return l.level
  return levels[levels.length - 1].level
}

/** ——— days in a row ——— */

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** add today's key once; the list stays sorted and unique */
export function recordDay(days: string[], today = todayKey()): string[] {
  if (days.includes(today)) return days
  return [...days, today].sort()
}

/** consecutive trained days ending today (or yesterday, if today hasn't landed yet — the streak isn't broken until a full day is missed) */
export function dayStreak(days: string[], today = todayKey()): number {
  if (!days.length) return 0
  const set = new Set(days)
  const cursor = new Date(`${today}T12:00:00`)
  if (!set.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  if (!set.has(todayKey(cursor))) return 0
  let n = 0
  while (set.has(todayKey(cursor))) {
    n++
    cursor.setDate(cursor.getDate() - 1)
  }
  return n
}
