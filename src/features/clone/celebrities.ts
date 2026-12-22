import { db, type CloneRow } from '../../db/db'
import { uid } from '../../chess/util'

/** One prebuilt celebrity clone from `data/celebrity-clones.json`. */
export interface CelebrityPlayer {
  key: string
  name: string
  source: 'chesscom' | 'lichess' | 'pgn'
  username: string
  /** games the clone was learned from */
  games: number
  /** of those, games that passed the engine pass */
  analysedGames: number
  elo: number
  book: CloneRow['book']
  errors: NonNullable<CloneRow['errors']>
}

interface CelebrityFile {
  version: number
  players: CelebrityPlayer[]
}

let cache: Promise<CelebrityPlayer[]> | null = null

/** The prebuilt clones shipped with the app; empty when the file is not there (yet). */
export function loadCelebrities(): Promise<CelebrityPlayer[]> {
  cache ??= fetch(`${import.meta.env.BASE_URL}data/celebrity-clones.json`)
    .then((r) => (r.ok ? r.json() : { version: 1, players: [] }))
    .then((obj: Partial<CelebrityFile>) =>
      (Array.isArray(obj.players) ? obj.players : []).filter(
        (p): p is CelebrityPlayer => !!p && typeof p.key === 'string' && typeof p.name === 'string' && !!p.book && typeof p.book === 'object',
      ),
    )
    .catch(() => {
      cache = null // offline: try again next time
      return []
    })
  return cache
}

/** The prebuilt player as a clone row, ready to store in `db.clones`. */
export function celebrityToRow(player: CelebrityPlayer): CloneRow {
  return {
    id: uid(),
    name: player.name,
    source: 'celebrity',
    // the key, not the original handle: install detection and display never need the handle
    username: player.key,
    period: 'all',
    createdAt: Date.now(),
    games: player.games,
    elo: player.elo,
    book: player.book,
    errors: player.errors,
  }
}

/** Whether this celebrity is already added as a clone. */
export async function alreadyInstalled(key: string): Promise<boolean> {
  return !!(await db.clones.filter((c) => c.source === 'celebrity' && c.username === key).first())
}
