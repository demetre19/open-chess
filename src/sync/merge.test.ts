import { describe, expect, it } from 'vitest'
import type { SyncRow } from '../db/db'
import { mergeRow } from './merge'

const row = (id: string, value: unknown, updatedAt: number): SyncRow =>
  ({ id, value, updatedAt }) as unknown as SyncRow
const val = (r: SyncRow | null) => (r as unknown as { value?: unknown } | null)?.value

describe('kv progress merges (never regress)', () => {
  it('best records keep the max per mode and push the merge back', () => {
    const local = row('rushBest', { '3': 12, '5': 4 }, 100)
    const remote = row('rushBest', { '3': 9, '10': 7 }, 200)
    const merged = mergeRow('kv', local, remote)
    expect(val(merged)).toEqual({ '3': 12, '5': 4, '10': 7 })
    expect(merged!.updatedAt).toBeGreaterThan(200)
  })

  it('sprint and notation bests merge the same way', () => {
    expect(val(mergeRow('kv', row('sprintBests', { a: 3 }, 1), row('sprintBests', { a: 9, b: 1 }, 2)))).toEqual({ a: 9, b: 1 })
    expect(val(mergeRow('kv', row('notationBests', { x: 5 }, 9), row('notationBests', { x: 2 }, 1)))).toEqual({ x: 5 })
  })

  it('exam bests keep the higher score whichever side is newer', () => {
    expect(val(mergeRow('kv', row('examBest:dutch', 80, 1), row('examBest:dutch', 65, 2)))).toBe(80)
    expect(val(mergeRow('kv', row('examBest:dutch', 65, 9), row('examBest:dutch', 80, 2)))).toBe(80)
  })

  it('achievements union, keeping the earliest unlock time', () => {
    const merged = mergeRow('kv', row('achievements', { a: 10, b: 20 }, 5), row('achievements', { a: 30, c: 1 }, 9))
    expect(val(merged)).toEqual({ a: 10, b: 20, c: 1 })
  })

  it('gym days union sorted, so a streak cannot lose a day', () => {
    expect(val(mergeRow('kv', row('gymDays', ['2026-01-02', '2026-01-01'], 1), row('gymDays', ['2026-01-03'], 2)))).toEqual([
      '2026-01-01',
      '2026-01-02',
      '2026-01-03',
    ])
  })

  it('learn streak takes the later day and the best count', () => {
    expect(
      val(mergeRow('kv', row('learnStreak', { last: '2026-01-05', count: 2, best: 9 }, 1), row('learnStreak', { last: '2026-01-03', count: 7, best: 4 }, 2))),
    ).toEqual({ last: '2026-01-05', count: 2, best: 9 })
  })

  it('srs memory unions items and keeps the more-reviewed entry', () => {
    const mem = (reps: number, due: number) => ({ ease: 2.5, interval: reps, due, reps, lapses: 0 })
    const merged = mergeRow('kv', row('srs', { a: mem(3, 100), b: mem(1, 50) }, 1), row('srs', { a: mem(1, 999), c: mem(2, 10) }, 2))
    expect(val(merged)).toEqual({ a: mem(3, 100), b: mem(1, 50), c: mem(2, 10) })
  })

  it('quest claims union per day', () => {
    const merged = mergeRow(
      'kv',
      row('questClaims', { '2026-01-01': ['puzzles3'], '2026-01-02': ['gym1'] }, 1),
      row('questClaims', { '2026-01-01': ['game1'] }, 2),
    )
    expect(val(merged)).toEqual({ '2026-01-01': ['game1', 'puzzles3'], '2026-01-02': ['gym1'] })
  })

  it('keys without a merge rule stay last-write-wins', () => {
    expect(mergeRow('kv', row('gymMode', 'learn', 5), row('gymMode', 'read', 3))).toBeNull()
    expect(val(mergeRow('kv', row('gymMode', 'learn', 1), row('gymMode', 'read', 3)))).toBe('read')
    expect(mergeRow('kv', row('srs', {}, 5), row('srs', {}, 3, ))).not.toBeNull() // merged {} equals remote: takes remote
  })
})
