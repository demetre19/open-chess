import { db } from '../../db/db'
import { clearProgressBackup } from '../../sync/progressBackup'

/**
 * Wipes training progress back to a first visit: XP and level, lesson progress, practice reviews,
 * streaks, exams, puzzle rating and attempts, drill and endgame progress, achievements, the league.
 * Kept: settings, the opening lines in the repertoire (their review schedule starts over), bot clones,
 * the opening book cache and the import cursors. Saved games only go when asked.
 */
export async function resetTraining({ games }: { games: boolean }) {
  // import cursors: where the chess.com / Lichess game import left off, not training
  const keep = (id: string) => id.startsWith('autosync-')
  const tables = [db.kv, db.lessonProgress, db.puzzleAttempts, db.drillAttempts, db.endgames, db.repertoire, ...(games ? [db.games] : [])]
  await db.transaction('rw', tables, async () => {
    const ids = (await db.kv.toCollection().primaryKeys()) as string[]
    await db.kv.bulkDelete(ids.filter((id) => !keep(id)))
    await Promise.all([db.lessonProgress.clear(), db.puzzleAttempts.clear(), db.drillAttempts.clear(), db.endgames.clear()])
    await db.repertoire.toCollection().modify({ ease: 2.5, interval: 0, reps: 0, due: Date.now() })
    if (games) await db.games.clear()
  })
  // games in progress belong to the old record too
  for (const k of ['bot', 'local', 'variant']) localStorage.removeItem(`oc-live-${k}`)
  // a deliberate reset must not be undone by the localStorage progress mirror
  clearProgressBackup()
}
