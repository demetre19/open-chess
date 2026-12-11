import { describe, expect, it } from 'vitest'
import { colorUnlocked, evolutionOf, GOLDEN_MASTERY_TOTAL, ownedGear, placementFloor, resolveStyle, stageForLevel, stagePiece, STAGE_IDS, STYLE_IDS, type DressStats } from './evolution'

describe('evolution stages', () => {
  it('maps XP levels onto the piece ladder', () => {
    expect(stageForLevel(1)).toBe(0)
    expect(stageForLevel(2)).toBe(0)
    expect(stageForLevel(3)).toBe(1)
    expect(stageForLevel(6)).toBe(2)
    expect(stageForLevel(10)).toBe(3)
    expect(stageForLevel(15)).toBe(4)
    expect(stageForLevel(25)).toBe(5)
    expect(stageForLevel(99)).toBe(5)
    expect(STAGE_IDS).toHaveLength(7)
    expect(STAGE_IDS[6]).toBe('golden-pawn')
  })

  it('never drops below the placement floor, and the floor is clamped below Golden', () => {
    expect(evolutionOf(1, 2)).toBe(2)
    expect(evolutionOf(10, 0)).toBe(3)
    expect(evolutionOf(1, 99)).toBe(5)
    expect(evolutionOf(5, -3)).toBe(1)
  })

  it('full mastery crowns the Golden Pawn at any level', () => {
    expect(evolutionOf(1, 0, GOLDEN_MASTERY_TOTAL)).toBe(6)
    expect(evolutionOf(30, 0, GOLDEN_MASTERY_TOTAL - 1)).toBe(5)
    expect(evolutionOf(30, 0, GOLDEN_MASTERY_TOTAL)).toBe(6)
  })

  it('placement floors: honest answers, nudged by existing signals', () => {
    const sig = { xpLevel: 1, lessonsDone: 0 }
    expect(placementFloor('new', sig)).toBe(0)
    expect(placementFloor('knows', sig)).toBe(1)
    expect(placementFloor('regular', sig)).toBe(2)
    expect(placementFloor('new', { xpLevel: 1, lessonsDone: 9 })).toBe(1)
    expect(placementFloor('new', { xpLevel: 8, lessonsDone: 0 })).toBe(2)
  })
})

describe('dress-up unlocks', () => {
  const base: DressStats = { xpLevel: 1, achCount: 0, notationLv: 0, endgameLv: 0 }

  it('colours unlock from the stats that already exist', () => {
    expect(colorUnlocked('classic', base)).toBe(true)
    expect(colorUnlocked('noir', { ...base, xpLevel: 3 })).toBe(true)
    expect(colorUnlocked('crimson', { ...base, achCount: 5 })).toBe(true)
    expect(colorUnlocked('azure', { ...base, notationLv: 2 })).toBe(true)
    expect(colorUnlocked('emerald', { ...base, endgameLv: 3 })).toBe(true)
    expect(colorUnlocked('royal', { ...base, xpLevel: 15 })).toBe(true)
    expect(colorUnlocked('royal', base)).toBe(false)
    expect(colorUnlocked('plaid', { ...base, xpLevel: 99, achCount: 99 })).toBe(false)
  })

  it('gear is owned exactly when its achievement is unlocked', () => {
    expect(ownedGear({})).toEqual([])
    expect(ownedGear({ 'first-win': 123, 'level-5': 999, other: 1 })).toEqual(['sword', 'medal'])
    expect(ownedGear({ 'pawn-promotion': 5, 'gym-streak-15': 6 })).toEqual(['crown', 'flame'])
  })
})

describe('character styles', () => {
  it('resolves known styles and falls back to goblin', () => {
    expect(resolveStyle('goblin')).toBe('goblin')
    expect(resolveStyle('eldritch')).toBe('eldritch')
    expect(resolveStyle('steampunk')).toBe('steampunk')
    expect(resolveStyle('sparkly')).toBe('goblin')
    expect(resolveStyle(undefined)).toBe('goblin')
    expect(STYLE_IDS).toHaveLength(3)
  })

  it('the Golden Pawn renders the pawn sprite', () => {
    expect(stagePiece(0)).toBe('pawn')
    expect(stagePiece(3)).toBe('rook')
    expect(stagePiece(5)).toBe('king')
    expect(stagePiece(6)).toBe('pawn')
  })
})
