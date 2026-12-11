import { describe, expect, it } from 'vitest'
import { buildJourney, JOURNEY_MAX_STEPS, type JourneyInput } from './plan'

const base: JourneyInput = {
  streak: 0,
  trainedToday: true,
  dailyDone: true,
  dueReviews: 0,
  weakTheme: null,
  weakCount: 0,
  nextThemeId: null,
  endgamePatternId: null,
  lessonInProgress: null,
  rushBest3: 0,
}

describe('buildJourney', () => {
  it('puts the streak first when the day is still untrained', () => {
    const steps = buildJourney({ ...base, streak: 9, trainedToday: false, nextThemeId: 'fork' })
    expect(steps[0]).toMatchObject({ kind: 'streak', to: '/puzzles/rated', count: 9 })
  })

  it('drops the streak step once anything was trained today', () => {
    const kinds = buildJourney({ ...base, streak: 9, trainedToday: true, nextThemeId: 'fork' }).map((s) => s.kind)
    expect(kinds).not.toContain('streak')
  })

  it('shows the daily puzzle until it is known done, then drops it', () => {
    expect(buildJourney({ ...base, dailyDone: null }).map((s) => s.kind)).toContain('daily')
    expect(buildJourney({ ...base, dailyDone: false }).map((s) => s.kind)).toContain('daily')
    expect(buildJourney({ ...base, dailyDone: true, nextThemeId: 'fork' }).map((s) => s.kind)).not.toContain('daily')
  })

  it('orders daily, reviews, weak spot and path theme after the streak', () => {
    const steps = buildJourney({ ...base, dailyDone: false, dueReviews: 4, weakTheme: 'pin', weakCount: 7, nextThemeId: 'fork' })
    expect(steps.map((s) => s.kind)).toEqual(['daily', 'reviews', 'weak', 'theme'])
    expect(steps[1]).toMatchObject({ to: '/practice/review', count: 4 })
    expect(steps[2]).toMatchObject({ to: '/puzzles/rated?theme=pin', theme: 'pin', count: 7 })
  })

  it('does not duplicate the theme when the weak spot is the path next theme', () => {
    const steps = buildJourney({ ...base, weakTheme: 'fork', weakCount: 3, nextThemeId: 'fork', endgamePatternId: 'queen-mate' })
    expect(steps.map((s) => s.kind)).toEqual(['weak', 'endgame'])
    expect(steps[1]).toMatchObject({ to: '/endgames/train/queen-mate', patternId: 'queen-mate' })
  })

  it('caps the day at five steps and always offers something', () => {
    const full = buildJourney({
      ...base,
      streak: 3,
      trainedToday: false,
      dailyDone: false,
      dueReviews: 2,
      weakTheme: 'pin',
      weakCount: 1,
      nextThemeId: 'fork',
      endgamePatternId: 'king-pawn',
      lessonInProgress: 'l1',
      rushBest3: 11,
    })
    expect(full).toHaveLength(JOURNEY_MAX_STEPS)
    expect(buildJourney(base)).toEqual([{ kind: 'play', to: '/play' }])
  })

  it('carries the lesson and sprint best into their steps', () => {
    const steps = buildJourney({ ...base, lessonInProgress: 'scandinavian-1', rushBest3: 14 })
    expect(steps).toContainEqual({ kind: 'lesson', to: '/lessons/scandinavian-1', lessonId: 'scandinavian-1' })
    expect(steps).toContainEqual({ kind: 'rush', to: '/puzzles/rush/3', best: 14 })
  })
})
