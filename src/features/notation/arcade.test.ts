import { describe, expect, it } from 'vitest'
import { dayStreak, levelMastered, nextLevel, NOTATION_LEVELS, recordDay, sanTier, SPRINT_LEVELS } from './arcade'

describe('sanTier', () => {
  it('ranks quiet pawn moves as tier 1', () => {
    expect(sanTier('e4')).toBe(1)
    expect(sanTier('d5')).toBe(1)
    expect(sanTier('a3')).toBe(1)
  })
  it('ranks quiet piece moves as tier 2', () => {
    expect(sanTier('Nf3')).toBe(2)
    expect(sanTier('Bb5')).toBe(2)
    expect(sanTier('Qd2')).toBe(2)
    expect(sanTier('Rad1')).toBe(2)
  })
  it('ranks captures, castles, checks and promotions as tier 3', () => {
    expect(sanTier('exd5')).toBe(3)
    expect(sanTier('Nxe4')).toBe(3)
    expect(sanTier('O-O')).toBe(3)
    expect(sanTier('O-O-O')).toBe(3)
    expect(sanTier('Qh5+')).toBe(3)
    expect(sanTier('e4+')).toBe(3)
    expect(sanTier('Bb5#')).toBe(3)
    expect(sanTier('exd8=Q')).toBe(3)
  })
})

describe('levelMastered', () => {
  it('a level is mastered when its best reaches the target', () => {
    expect(levelMastered({}, SPRINT_LEVELS, 1)).toBe(false)
    expect(levelMastered({ 1: 9 }, SPRINT_LEVELS, 1)).toBe(false)
    expect(levelMastered({ 1: 10 }, SPRINT_LEVELS, 1)).toBe(true)
  })
  it('nextLevel walks the ladder to the first unmastered rung', () => {
    expect(nextLevel({}, SPRINT_LEVELS)).toBe(1)
    expect(nextLevel({ 1: 10 }, SPRINT_LEVELS)).toBe(2)
    expect(nextLevel({ 1: 10, 2: 10 }, SPRINT_LEVELS)).toBe(3)
    expect(nextLevel({ 1: 10, 2: 10, 3: 12 }, SPRINT_LEVELS)).toBe(4)
    expect(nextLevel({ 1: 10, 2: 10, 3: 12, 4: 10 }, SPRINT_LEVELS)).toBe(4) // all mastered: stay at the top
    expect(nextLevel({ 1: 6 }, NOTATION_LEVELS)).toBe(2)
  })
})

describe('recordDay', () => {
  it('appends today once, sorted', () => {
    expect(recordDay([], '2026-12-07')).toEqual(['2026-12-07'])
    expect(recordDay(['2026-12-07'], '2026-12-07')).toEqual(['2026-12-07'])
    expect(recordDay(['2026-12-07'], '2026-12-05')).toEqual(['2026-12-05', '2026-12-07'])
  })
})

describe('dayStreak', () => {
  it('counts consecutive days ending today', () => {
    expect(dayStreak(['2026-12-05', '2026-12-06', '2026-12-07'], '2026-12-07')).toBe(3)
  })
  it('a gap ends the count', () => {
    expect(dayStreak(['2026-12-04', '2026-12-06', '2026-12-07'], '2026-12-07')).toBe(2)
  })
  it('yesterday still holds the streak before today is trained', () => {
    expect(dayStreak(['2026-12-05', '2026-12-06'], '2026-12-07')).toBe(2)
  })
  it('two days missed means the streak is gone', () => {
    expect(dayStreak(['2026-12-04', '2026-12-05'], '2026-12-07')).toBe(0)
  })
  it('empty is zero', () => {
    expect(dayStreak([], '2026-12-07')).toBe(0)
  })
})
