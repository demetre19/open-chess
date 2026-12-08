import { beforeEach, describe, expect, it, vi } from 'vitest'
import { clearLiveGame, loadLiveGame, saveLiveGame } from './liveGame'

const base = { kind: 'bot' as const, botId: 'pip', userColor: 'w' as const, tc: 'none' }

describe('live game slot', () => {
  beforeEach(() => {
    // the test runner has no browser storage: a Map stands in for it
    const m = new Map<string, string>()
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => m.set(k, v), removeItem: (k: string) => m.delete(k) })
    clearLiveGame('bot')
  })

  it('resumes a game in progress with the assists it already spent', () => {
    saveLiveGame({ ...base, sans: ['e4', 'e5', 'Bc4'], assists: { hints: 2, undos: 1 } })
    expect(loadLiveGame('bot')?.assists).toEqual({ hints: 2, undos: 1 })
  })

  it('never resumes a finished game: a reload must not end it, and pay it out, a second time', () => {
    // Scholar's mate: the slot still holds the mating move when the page reloads
    saveLiveGame({ ...base, sans: ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'] })
    expect(loadLiveGame('bot')).toBeNull()
  })

  it('treats a stalemated or unreadable slot as finished too', () => {
    saveLiveGame({ ...base, fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', sans: ['Qf8+', 'Kh7', 'Qf7+', 'Kh8', 'Qg6'] })
    expect(loadLiveGame('bot')).toBeNull()
    saveLiveGame({ ...base, sans: ['e4', 'Ke7??x'] })
    expect(loadLiveGame('bot')).toBeNull()
  })
})
