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
    return { xp: parsed.xp, rating: parsed.rating, themeSolved: parsed.themeSolved, updatedAt: parsed.updatedAt ?? 0 }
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
