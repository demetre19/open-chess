/**
 * A second copy of the progress that matters most — XP total, puzzle rating and
 * the per-theme solved puzzles behind the tactics path — mirrored into
 * localStorage. IndexedDB can be evicted under storage pressure or lost with a
 * bad restore; localStorage is a separate store, and between the two an update
 * has no way to eat progress. The mirror only ever grows (unions and maxes):
 * it is never replaced wholesale, so it cannot lower real progress.
 */
export interface ProgressBackup {
  xp?: number
  rating?: number
  /** theme id -> distinct puzzle ids solved clean under that theme */
  themeSolved: Record<string, string[]>
  /** latest write of each mirrored kv record, so an evicted IndexedDB row can be restored */
  kv?: Record<string, { v: unknown; t: number }>
  updatedAt: number
}

const KEY = 'oc-progress-backup'
const MAX_PER_THEME = 5000

export function readProgressBackup(): ProgressBackup | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ProgressBackup
    if (!parsed || typeof parsed.themeSolved !== 'object' || !parsed.themeSolved) return null
    const kv = parsed.kv && typeof parsed.kv === 'object' && !Array.isArray(parsed.kv) ? parsed.kv : undefined
    return { xp: parsed.xp, rating: parsed.rating, themeSolved: parsed.themeSolved, kv, updatedAt: parsed.updatedAt ?? 0 }
  } catch {
    return null
  }
}

function patch(fn: (b: ProgressBackup) => void) {
  const b = readProgressBackup() ?? { themeSolved: {}, updatedAt: 0 }
  fn(b)
  b.updatedAt = Date.now()
  try {
    localStorage.setItem(KEY, JSON.stringify(b))
  } catch {
    // storage full or blocked: the IndexedDB copy still stands
  }
}

/** Remember a clean solve under every theme its puzzle carries. */
export function backupThemeSolves(themes: readonly string[], puzzleId: string) {
  if (!themes.length) return
  patch((b) => {
    for (const theme of themes) {
      let ids = b.themeSolved[theme]
      if (!ids) b.themeSolved[theme] = ids = []
      if (!ids.includes(puzzleId)) ids.push(puzzleId)
      if (ids.length > MAX_PER_THEME) b.themeSolved[theme] = ids.slice(-MAX_PER_THEME)
    }
  })
}

export function backupXp(total: number) {
  patch((b) => {
    b.xp = Math.max(b.xp ?? 0, total)
  })
}

export function backupRating(rating: number) {
  patch((b) => {
    b.rating = rating
  })
}

/** Forget the mirror (a deliberate training reset must not resurrect). */
export function clearProgressBackup() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // nothing to forget in a store we cannot reach
  }
}

/** kv records worth a second copy: everything a streak, a best score or an unlock is made of. */
const MIRRORED_KV = new Set(['srs', 'learnStreak', 'gymDays', 'achievements', 'rushBest', 'sprintBests', 'notationBests', 'questClaims', 'pawnStyle'])
export const isMirroredKv = (id: string) => MIRRORED_KV.has(id) || id.startsWith('examBest:')

const MAX_MIRRORED = 300

/** Mirror the latest write of a progress kv record (called from kvSet). */
export function backupKv(id: string, value: unknown) {
  patch((b) => {
    const kv = (b.kv ??= {})
    kv[id] = { v: value, t: Date.now() }
    const keys = Object.keys(kv)
    if (keys.length > MAX_MIRRORED) {
      keys
        .sort((x, y) => kv[x].t - kv[y].t)
        .slice(0, keys.length - MAX_MIRRORED)
        .forEach((k) => delete kv[k])
    }
  })
}

const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const numRec = (v: unknown): Record<string, number> => {
  const out: Record<string, number> = {}
  if (isRec(v)) for (const [k, x] of Object.entries(v)) if (typeof x === 'number') out[k] = x
  return out
}
const BEST_RECORDS = new Set(['rushBest', 'sprintBests', 'notationBests'])

/**
 * Grow-only merge of two copies of a progress kv record; undefined when the key has no merge
 * rule (plain last-write-wins). Shared by sync (two devices) and the boot restore (IndexedDB
 * copy against the localStorage mirror), so progress cannot regress through either door.
 */
export function mergeKvValues(id: string, local: unknown, remote: unknown): unknown {
  if (id.startsWith('examBest:') && typeof local === 'number' && typeof remote === 'number') {
    return Math.max(local, remote)
  }
  if (BEST_RECORDS.has(id)) {
    const value: Record<string, number> = { ...numRec(local) }
    for (const [k, v] of Object.entries(numRec(remote))) value[k] = Math.max(v, value[k] ?? 0)
    return value
  }
  if (id === 'achievements' && isRec(local) && isRec(remote)) {
    const value: Record<string, unknown> = { ...remote }
    for (const [k, v] of Object.entries(local)) {
      const cur = value[k]
      value[k] = typeof cur === 'number' && typeof v === 'number' ? Math.min(cur, v) : (cur ?? v)
    }
    return value
  }
  if (id === 'gymDays' && Array.isArray(local) && Array.isArray(remote)) {
    return [...new Set([...remote, ...local].filter((x): x is string => typeof x === 'string'))].sort()
  }
  if (id === 'learnStreak' && isRec(local) && isRec(remote)) {
    const l = local as { last?: string; count?: number; best?: number }
    const r = remote as { last?: string; count?: number; best?: number }
    const later = (l.last ?? '') >= (r.last ?? '') ? l : r
    return { last: later.last ?? '', count: later.count ?? 0, best: Math.max(l.best ?? 0, r.best ?? 0) }
  }
  if (id === 'srs' && isRec(local) && isRec(remote)) {
    const value: Record<string, unknown> = { ...remote }
    for (const [k, v] of Object.entries(local)) {
      const cur = value[k]
      if (!cur) {
        value[k] = v
        continue
      }
      const a = cur as { reps?: number; due?: number }
      const b = v as { reps?: number; due?: number }
      if ((b.reps ?? 0) > (a.reps ?? 0) || ((b.reps ?? 0) === (a.reps ?? 0) && (b.due ?? 0) > (a.due ?? 0))) value[k] = v
    }
    return value
  }
  if (id === 'questClaims' && isRec(local) && isRec(remote)) {
    const value: Record<string, unknown> = { ...remote }
    for (const [day, ids] of Object.entries(local)) {
      const cur = Array.isArray(value[day]) ? value[day] : []
      const add = Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : []
      value[day] = [...new Set([...cur, ...add])].sort()
    }
    return value
  }
  return undefined
}
