/**
 * The mastery atlas: every training surface becomes a visible ten-step ladder. Progress is
 * derived from the training history rather than stored twice, so sync, backups and deletions
 * cannot disagree with what the player really did. Levels only go up; nothing decays.
 */

export interface MasteryInput {
  xp: number
  puzzleCompletions: number
  themeLevels: number
  openingRecalls: number
  endgameBelts: number
  lessonsCompleted: number
  lessonStars: number
  leagueRating: number
  botGames: number
  longestStreak: number
  mistakeSolves: number
  gymDays: number
}

export type TrackId =
  | 'tactics'
  | 'calculation'
  | 'openings'
  | 'endgames'
  | 'lessons'
  | 'stars'
  | 'competition'
  | 'botGames'
  | 'consistency'
  | 'mistakes'
  | 'notation'
  | 'training'

export interface Track {
  id: TrackId
  value: number
  /** 0 before the first threshold, then 1..10 */
  level: number
  /** value at which the next level is reached; null at the cap */
  nextAt: number | null
  /** progress inside the current level, 0..1 */
  ratio: number
  maxed: boolean
}

const LADDERS: Record<TrackId, number[]> = {
  tactics: [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500],
  calculation: [1, 3, 5, 10, 15, 25, 40, 60, 80, 100],
  openings: [1, 3, 5, 10, 20, 35, 60, 100, 150, 250],
  endgames: [1, 3, 5, 8, 12, 18, 28, 42, 60, 84],
  lessons: [1, 3, 5, 10, 15, 25, 40, 60, 90, 120],
  stars: [1, 3, 6, 10, 15, 25, 40, 60, 100, 150],
  competition: [400, 600, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200],
  botGames: [1, 3, 5, 10, 20, 35, 60, 100, 150, 250],
  consistency: [1, 2, 3, 5, 7, 10, 15, 21, 30, 60],
  mistakes: [1, 2, 3, 5, 10, 20, 35, 60, 100, 150],
  notation: [1, 2, 3, 5, 7, 10, 15, 21, 30, 60],
  training: [10, 30, 75, 150, 300, 600, 1000, 1800, 3200, 6000],
}

/** The display order: the player's strongest motivation first, breadth after it. */
export const TRACK_ORDER: TrackId[] = ['training', 'tactics', 'calculation', 'lessons', 'stars', 'openings', 'endgames', 'competition', 'botGames', 'mistakes', 'notation', 'consistency']

export function ladderLevel(value: number, ladder: readonly number[]): Omit<Track, 'id' | 'value'> {
  let level = 0
  for (const step of ladder) if (value >= step) level++
  const maxed = level >= ladder.length
  const floor = level ? ladder[level - 1] : 0
  const nextAt = maxed ? null : ladder[level]
  const span = nextAt === null ? 1 : nextAt - floor
  return { level, nextAt, ratio: maxed ? 1 : Math.max(0, Math.min(1, (value - floor) / span)), maxed }
}

function track(id: TrackId, value: number): Track {
  return { id, value, ...ladderLevel(value, LADDERS[id]) }
}

/** All visible ladders. `training` is the lifetime XP ladder; its levels are separate from the XP level curve. */
export function masteryTracks(input: MasteryInput): Track[] {
  const values: Record<TrackId, number> = {
    tactics: input.puzzleCompletions,
    calculation: input.themeLevels,
    openings: input.openingRecalls,
    endgames: input.endgameBelts,
    lessons: input.lessonsCompleted,
    stars: input.lessonStars,
    competition: input.leagueRating,
    botGames: input.botGames,
    consistency: input.longestStreak,
    mistakes: input.mistakeSolves,
    notation: input.gymDays,
    training: input.xp,
  }
  return TRACK_ORDER.map((id) => track(id, values[id]))
}

/** Total ladder levels earned across the atlas, out of every one currently visible. */
export function atlasProgress(tracks: readonly Track[]): { earned: number; total: number } {
  return { earned: tracks.reduce((n, t) => n + t.level, 0), total: tracks.length * 10 }
}
