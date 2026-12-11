import { db } from '../db/db'
import { mergeKvValues, readProgressBackup } from './progressBackup'

/**
 * Boot restore of the localStorage kv mirror: rows IndexedDB lost come back from the mirror,
 * and rows that survived are merged grow-only (missing unlocks, streak days and SRS items
 * return; nothing regresses). Never throws — a failed restore must not block the app start.
 */
export async function restoreProgressMirror(): Promise<void> {
  try {
    const kv = readProgressBackup()?.kv
    if (!kv) return
    for (const [id, entry] of Object.entries(kv)) {
      const cur = await db.kv.get(id)
      if (!cur || cur.deleted) {
        await db.kv.put({ id, value: entry.v, updatedAt: entry.t })
        continue
      }
      const merged = mergeKvValues(id, cur.value, entry.v)
      if (merged !== undefined && JSON.stringify(merged) !== JSON.stringify(cur.value)) {
        await db.kv.put({ id, value: merged, updatedAt: Date.now() })
      }
    }
  } catch {
    // storage unreachable: the mirror waits for the next boot, the app starts regardless
  }
}
