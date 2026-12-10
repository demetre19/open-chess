import { describe, expect, it } from 'vitest'
import { atlasProgress, ladderLevel, masteryTracks, TRACK_ORDER } from './mastery'

describe('mastery ladders', () => {
  it('start at level zero and cross thresholds inclusively', () => {
    expect(ladderLevel(0, [5, 15])).toMatchObject({ level: 0, nextAt: 5, ratio: 0, maxed: false })
    expect(ladderLevel(5, [5, 15])).toMatchObject({ level: 1, nextAt: 15, ratio: 0 })
    expect(ladderLevel(10, [5, 15])).toMatchObject({ level: 1, ratio: 0.5 })
    expect(ladderLevel(15, [5, 15])).toMatchObject({ level: 2, nextAt: null, ratio: 1, maxed: true })
  })

  it('builds every track in display order and counts the atlas', () => {
    const tracks = masteryTracks({
      xp: 75,
      puzzleCompletions: 10,
      themeLevels: 5,
      openingRecalls: 5,
      endgameBelts: 5,
      lessonsCompleted: 5,
      lessonStars: 6,
      leagueRating: 800,
      botGames: 5,
      longestStreak: 3,
      mistakeSolves: 3,
      gymDays: 3,
    })
    expect(tracks.map((t) => t.id)).toEqual(TRACK_ORDER)
    expect(tracks.every((t) => t.level === 3)).toBe(true)
    expect(atlasProgress(tracks)).toEqual({ earned: TRACK_ORDER.length * 3, total: TRACK_ORDER.length * 10 })
  })
})
