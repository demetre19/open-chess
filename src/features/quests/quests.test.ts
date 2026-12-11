import { beforeEach, describe, expect, it, vi } from 'vitest'

const store = vi.hoisted(() => new Map<string, unknown>())
const paid = vi.hoisted(() => [] as number[])
vi.mock('../../db/db', () => ({
  kvGet: async (id: string, fb: unknown) => (store.has(id) ? store.get(id) : fb),
  kvSet: async (id: string, v: unknown) => void store.set(id, v),
}))
vi.mock('../xp', () => ({
  xpAdd: async (n: number) => {
    paid.push(n)
    return paid.reduce((a, b) => a + b, 0)
  },
}))

import { QUEST_POOL, claimCompletedQuests, questProgress, questsForDay, type QuestKind } from './quests'

const counts = (over: Partial<Record<QuestKind, number>>): Record<QuestKind, number> => ({
  puzzles: 0,
  cleanPuzzles: 0,
  mistakes: 0,
  cards: 0,
  endgames: 0,
  games: 0,
  lessons: 0,
  practice: 0,
  gym: 0,
  ...over,
})

describe('daily quests', () => {
  beforeEach(() => {
    store.clear()
    paid.length = 0
  })

  it('picks the same 3 quests for a day, every time', () => {
    const a = questsForDay('2026-01-05')
    const b = questsForDay('2026-01-05')
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
    expect(a).toHaveLength(3)
    expect(new Set(a.map((q) => q.id)).size).toBe(3)
    for (const q of a) expect(QUEST_POOL).toContain(q)
  })

  it('rotates through the whole pool over two months', () => {
    const seen = new Set<string>()
    for (let d = 1; d <= 28; d++) for (const m of [1, 2]) questsForDay(`2026-0${m}-${String(d).padStart(2, '0')}`).forEach((q) => seen.add(q.id))
    expect(seen.size).toBe(QUEST_POOL.length)
  })

  it('maps counts to progress and completion', () => {
    const defs = questsForDay('2026-01-05')
    const prog = questProgress(defs, counts({ puzzles: 4, cards: 99 }))
    for (const p of prog) {
      expect(p.have).toBeGreaterThanOrEqual(0)
      expect(p.done).toBe(p.have >= p.def.need)
    }
  })

  it('pays a completed quest exactly once, however often it is checked', async () => {
    const def = QUEST_POOL.find((q) => q.id === 'puzzles5')!
    const prog = questProgress([def], counts({ puzzles: 5 }))
    expect(await claimCompletedQuests('2026-01-05', prog)).toEqual([def])
    expect(paid).toEqual([30])
    expect(await claimCompletedQuests('2026-01-05', prog)).toEqual([])
    expect(paid).toEqual([30])
    expect(store.get('questClaims')).toEqual({ '2026-01-05': ['puzzles5'] })
  })

  it('pays nothing for incomplete quests and only the finished ones', async () => {
    const done = QUEST_POOL.find((q) => q.id === 'gym1')!
    const open = QUEST_POOL.find((q) => q.id === 'game1')!
    const prog = questProgress([done, open], counts({ gym: 1 }))
    expect(await claimCompletedQuests('2026-01-05', prog)).toEqual([done])
    expect(paid).toEqual([20])
  })
})
