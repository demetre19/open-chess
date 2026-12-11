import { afterEach, describe, expect, it, vi } from 'vitest'
import { backupKv, backupXp, clearProgressBackup, isMirroredKv, readProgressBackup } from './progressBackup'

function fakeLocalStorage() {
  const map = new Map<string, string>()
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    map,
  }
}

describe('progress kv mirror', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('mirrors curated keys and exam bests only', () => {
    expect(isMirroredKv('srs')).toBe(true)
    expect(isMirroredKv('achievements')).toBe(true)
    expect(isMirroredKv('examBest:dutch')).toBe(true)
    expect(isMirroredKv('xp:total')).toBe(false)
    expect(isMirroredKv('weeklyPlan')).toBe(false)
  })

  it('round-trips a mirrored record through localStorage', () => {
    vi.stubGlobal('localStorage', fakeLocalStorage())
    backupKv('learnStreak', { last: '2026-01-05', count: 4, best: 9 })
    backupKv('examBest:dutch', 80)
    backupXp(1200)
    const b = readProgressBackup()
    expect(b?.xp).toBe(1200)
    expect(b?.kv?.learnStreak?.v).toEqual({ last: '2026-01-05', count: 4, best: 9 })
    expect(b?.kv?.['examBest:dutch']?.v).toBe(80)
    expect(typeof b?.kv?.learnStreak?.t).toBe('number')
  })

  it('a deliberate reset forgets the mirror too', () => {
    const ls = fakeLocalStorage()
    vi.stubGlobal('localStorage', ls)
    backupKv('gymDays', ['2026-01-01'])
    clearProgressBackup()
    expect(ls.getItem('oc-progress-backup')).toBeNull()
    expect(readProgressBackup()).toBeNull()
  })

  it('tolerates a corrupt or shapeless stored mirror', () => {
    const ls = fakeLocalStorage()
    vi.stubGlobal('localStorage', ls)
    ls.setItem('oc-progress-backup', '{broken')
    expect(readProgressBackup()).toBeNull()
    ls.setItem('oc-progress-backup', JSON.stringify({ themeSolved: {}, kv: [1, 2] }))
    expect(readProgressBackup()?.kv).toBeUndefined()
  })
})
