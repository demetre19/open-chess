import { describe, expect, it } from 'vitest'
import { levelOf, levelProgress, puzzleSolveXp } from './xp'

describe('levels', () => {
  it('starts at level 1', () => {
    expect(levelOf(0)).toBe(1)
    expect(levelOf(99)).toBe(1)
  })

  it('grows on the square curve', () => {
    expect(levelOf(100)).toBe(2)
    expect(levelOf(400)).toBe(3)
    expect(levelOf(900)).toBe(4)
  })

  it('reports progress inside the level', () => {
    const p = levelProgress(150)
    expect(p.level).toBe(2)
    expect(p.into).toBe(50)
    expect(p.span).toBe(300)
  })
})

describe('puzzle solve XP', () => {
  it('pays double for a solve inside 15 seconds', () => {
    expect(puzzleSolveXp(5_000, true, true)).toEqual({ amount: 20, mult: 2 })
    expect(puzzleSolveXp(15_000, true, true)).toEqual({ amount: 20, mult: 2 })
  })

  it('pays half again up to 45 seconds', () => {
    expect(puzzleSolveXp(15_001, true, true)).toEqual({ amount: 15, mult: 1.5 })
    expect(puzzleSolveXp(45_000, true, true)).toEqual({ amount: 15, mult: 1.5 })
  })

  it('pays the flat base after that', () => {
    expect(puzzleSolveXp(45_001, true, true)).toEqual({ amount: 10, mult: 1 })
    expect(puzzleSolveXp(600_000, true, true)).toEqual({ amount: 10, mult: 1 })
  })

  it('pays a flat completion reward when helped, nothing on failure', () => {
    expect(puzzleSolveXp(1_000, false, true)).toEqual({ amount: 4, mult: 1 })
    expect(puzzleSolveXp(1_000, false, false)).toEqual({ amount: 0, mult: 1 })
  })
})
