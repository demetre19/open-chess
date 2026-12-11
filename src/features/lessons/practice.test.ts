import { beforeEach, describe, expect, it, vi } from 'vitest'
import { LESSONS } from './lessonData'
import { buildExam, buildRound, dueCount, dueItems, gradeItem, itemKey, itemStep, lessonItems, liveStreak, pruneMemory, requeueAt, schedule, type Memory } from './practice'

// gradeItem persists through kvSet: back the store with a Map so tests stay deterministic
const store = vi.hoisted(() => new Map<string, unknown>())
vi.mock('../../db/db', () => ({
  kvGet: async (id: string, fb: unknown) => (store.has(id) ? store.get(id) : fb),
  kvSet: async (id: string, v: unknown) => void store.set(id, v),
}))

const DAY = 24 * 60 * 60 * 1000
const NOW = Date.UTC(2026, 11, 7, 12)
/** a deterministic stand-in for Math.random */
function seeded(seed = 1) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const setup = LESSONS.find((l) => l.id === 'london-setup')!

describe('spaced repetition', () => {
  it('right first time spaces an item out: 1 day, 3 days, then by its ease', () => {
    const a = schedule(undefined, true, NOW)
    expect(a.interval).toBe(1)
    expect(a.due).toBe(NOW + DAY)
    const b = schedule(a, true, NOW)
    expect(b.interval).toBe(3)
    const c = schedule(b, true, NOW)
    expect(c.interval).toBe(Math.round(3 * b.ease))
    expect(c.interval).toBeGreaterThan(3)
  })

  it('a miss brings an item back tomorrow, from the start, and counts a lapse', () => {
    const learned: Memory = { ease: 2.5, interval: 20, due: NOW + 20 * DAY, reps: 4, lapses: 0 }
    const m = schedule(learned, false, NOW)
    expect(m.due).toBe(NOW + DAY)
    expect(m.reps).toBe(0)
    expect(m.lapses).toBe(1)
    expect(m.ease).toBeLessThan(learned.ease)
  })

  it('the daily review returns what is due, most overdue first, and nothing that is not', () => {
    const items = lessonItems(setup)
    const memory = new Map<string, Memory>([
      [itemKey(items[0]), { ease: 2.5, interval: 1, due: NOW - 2 * DAY, reps: 1, lapses: 0 }],
      [itemKey(items[1]), { ease: 2.5, interval: 1, due: NOW - DAY, reps: 1, lapses: 0 }],
      [itemKey(items[2]), { ease: 2.5, interval: 3, due: NOW + DAY, reps: 2, lapses: 0 }],
    ])
    const due = dueItems(memory, NOW)
    expect(due.map(itemKey)).toEqual([itemKey(items[0]), itemKey(items[1])])
    for (const it of due) expect(itemStep(it)).toBeDefined()
  })

  it('the due count only counts entries that still resolve to a real item', () => {
    const items = lessonItems(setup)
    const mem = (due: number): Memory => ({ ease: 2.5, interval: 1, due, reps: 1, lapses: 0 })
    const memory = new Map<string, Memory>([
      [itemKey(items[0]), mem(NOW - DAY)],
      [itemKey(items[1]), mem(NOW + DAY)],
      ['ghost-lesson|0', mem(NOW - DAY)],
      [`${setup.id}|999`, mem(NOW - DAY)],
      [`${setup.id}|pos|8/8/8/8/8/8/8/8 w - - 0 1`, mem(NOW - DAY)],
    ])
    expect(dueCount(memory, NOW)).toBe(1)
    expect(pruneMemory(memory).size).toBe(2)
    expect(dueItems(memory, NOW).map(itemKey)).toEqual([itemKey(items[0])])
  })
})

describe('practice rounds', () => {
  it('a walk becomes one item per learner move, each a position to find the move in', () => {
    const items = lessonItems(setup).filter((it) => it.fen)
    expect(items.length).toBeGreaterThan(8)
    // the guided and the recall walk of the same line share positions: each is practised once
    expect(new Set(items.map((it) => it.fen)).size).toBe(items.length)
    for (const it of items) {
      const st = itemStep(it)!
      expect(st.kind).toBe('puzzle')
    }
  })

  it('every mistake is in the round, repeat offenders twice and never back to back', () => {
    const all = lessonItems(setup)
    const missed = [all[3], all[9]]
    const memory = new Map<string, Memory>([[itemKey(all[9]), { ease: 2.3, interval: 1, due: NOW, reps: 0, lapses: 2 }]])
    for (let seed = 1; seed < 40; seed++) {
      const round = buildRound(setup, memory, new Set(missed.map(itemKey)), 10, seeded(seed))
      const keys = round.map(itemKey)
      for (const m of missed) expect(keys).toContain(itemKey(m))
      // all[9] has lapsed before and was missed again: it comes twice, at least three apart
      const at = keys.flatMap((k, i) => (k === itemKey(all[9]) ? [i] : []))
      expect(at.length).toBe(2)
      expect(at[1] - at[0]).toBeGreaterThanOrEqual(3)
    }
  })

  it('a miss in the recall walk is the same item as that position in the guided walk', () => {
    // the item list keeps a shared position under the guided walk (step 1); the lesson records the
    // miss where it happened — the recall walk (step 2). Both must be one item to remember.
    const guided = lessonItems(setup).find((it) => it.fen && it.src === 1)!
    const missedInRecall = { ...guided, src: 2 }
    expect(itemKey(missedInRecall)).toBe(itemKey(guided))
    const round = buildRound(setup, new Map(), new Set([itemKey(missedInRecall)]), 10, seeded(5))
    expect(round.map(itemKey)).toContain(itemKey(guided))
    const memory = new Map<string, Memory>([[itemKey(missedInRecall), { ease: 2.3, interval: 1, due: NOW - DAY, reps: 0, lapses: 1 }]])
    expect(dueItems(memory, NOW).map(itemKey)).toEqual([itemKey(guided)])
  })

  it('rounds are shuffled — not the lesson order every time', () => {
    const orders = new Set<string>()
    for (let seed = 1; seed < 8; seed++) orders.add(buildRound(setup, new Map(), new Set(), 10, seeded(seed)).map(itemKey).join(','))
    expect(orders.size).toBeGreaterThan(1)
  })

  it('a wrong item goes back later in the queue, never straight next', () => {
    for (let n = 2; n < 12; n++) for (let seed = 1; seed < 20; seed++) {
      const at = requeueAt(n, seeded(seed))
      expect(at).toBeGreaterThanOrEqual(Math.min(2, n))
      expect(at).toBeLessThanOrEqual(n)
    }
  })

  it('a final exam mixes every level and includes whole variations from move one', () => {
    const exam = buildExam('london', seeded(3))
    expect(exam.some((it) => it.whole)).toBe(true)
    const lessons = new Set(exam.map((it) => it.lessonId))
    expect(lessons.size).toBeGreaterThan(1)
  })
})

describe('learning streak', () => {
  it('counts practice yesterday or today, and drops to zero after a missed day', () => {
    const today = '2026-12-07'
    const local = new Date(2026, 11, 7, 15).getTime()
    expect(liveStreak({ last: today, count: 4, best: 4 }, local)).toBe(4)
    expect(liveStreak({ last: '2026-12-06', count: 4, best: 4 }, local)).toBe(4)
    expect(liveStreak({ last: '2026-12-05', count: 4, best: 4 }, local)).toBe(0)
  })
})

describe('incremental grading (gradeItem)', () => {
  beforeEach(() => store.clear())
  const items = lessonItems(setup)
  const mem = () => store.get('srs') as Record<string, Memory>

  it('persists a right answer immediately: scheduled out of due, reps up', async () => {
    await gradeItem(items[0], true, NOW)
    expect(mem()[itemKey(items[0])]).toMatchObject({ reps: 1, due: NOW + DAY })
    expect(dueCount(new Map(Object.entries(mem())), NOW)).toBe(0)
  })

  it('persists a wrong answer as a lapse due tomorrow', async () => {
    await gradeItem(items[0], false, NOW)
    expect(mem()[itemKey(items[0])]).toMatchObject({ reps: 0, lapses: 1, due: NOW + DAY })
  })

  it('two rapid grades both persist (serialized, no lost update)', async () => {
    await Promise.all([gradeItem(items[0], true, NOW), gradeItem(items[1], false, NOW)])
    expect(mem()[itemKey(items[0])]?.reps).toBe(1)
    expect(mem()[itemKey(items[1])]?.lapses).toBe(1)
  })
})
