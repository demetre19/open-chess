import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchGames } from './build'

const NOW = 1_700_000_000_000

const game = (id: string, createdAt: number, variant: string) =>
  JSON.stringify({
    id,
    variant,
    status: 'mate',
    winner: 'white',
    createdAt,
    players: { white: { user: { name: 'ana' }, rating: 1500 }, black: { user: { name: 'bob' }, rating: 1400 } },
    pgn: '1. e4 e5',
  })

const ndjson = (lines: string[]) => new Response(lines.join('\n'), { status: 200 })

afterEach(() => vi.unstubAllGlobals())

describe('fetchGames from Lichess', () => {
  it('keeps paging past a full page that held only variant games', async () => {
    const variants = Array.from({ length: 50 }, (_, i) => game(`v${i}`, NOW - 1000 * (i + 1), 'chess960'))
    const standard = [game('s1', NOW - 100_000, 'standard'), game('s2', NOW - 101_000, 'standard')]
    const fetch = vi.fn().mockResolvedValueOnce(ndjson(variants)).mockResolvedValueOnce(ndjson(standard))
    vi.stubGlobal('fetch', fetch)
    const games = await fetchGames(
      { source: 'lichess', username: 'ana', period: 'all', name: 'ana' },
      { from: 0, to: NOW },
      new AbortController().signal,
      () => undefined,
    )
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(games).toHaveLength(2)
  })

  it('stops when the next page would be older than the period', async () => {
    const variants = Array.from({ length: 50 }, (_, i) => game(`v${i}`, NOW - 1000 * (i + 1), 'chess960'))
    const fetch = vi.fn().mockResolvedValue(ndjson(variants))
    vi.stubGlobal('fetch', fetch)
    const games = await fetchGames(
      { source: 'lichess', username: 'ana', period: 'recent', name: 'ana' },
      { from: NOW - 10_000, to: NOW },
      new AbortController().signal,
      () => undefined,
    )
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(games).toHaveLength(0)
  })
})

describe('buildClone engine pass depth', () => {
  // a legal game of 80 plies: knights shuffle back and forth, so nobody wins and every move counts
  const dance = '1. Nf3 Nf6 2. Ng1 Ng8 3. Nf3 Nf6 4. Ng1 Ng8 5. Nf3 Nf6 6. Ng1 Ng8 7. Nf3 Nf6 8. Ng1 Ng8 9. Nf3 Nf6 10. Ng1 Ng8 11. Nf3 Nf6 12. Ng1 Ng8 13. Nf3 Nf6 14. Ng1 Ng8 15. Nf3 Nf6 16. Ng1 Ng8 17. Nf3 Nf6 18. Ng1 Ng8 19. Nf3 Nf6 20. Ng1 Ng8 21. Nf3 Nf6 22. Ng1 Ng8 23. Nf3 Nf6 24. Ng1 Ng8 25. Nf3 Nf6 26. Ng1 Ng8 27. Nf3 Nf6 28. Ng1 Ng8 29. Nf3 Nf6 30. Ng1 Ng8 31. Nf3 Nf6 32. Ng1 Ng8 33. Nf3 Nf6 34. Ng1 Ng8 35. Nf3 Nf6 36. Ng1 Ng8 37. Nf3 Nf6 38. Ng1 Ng8 39. Nf3 Nf6 40. Ng1 Ng8 *'
  // the dance above alternates out-and-back: plies per game 80, of which the player (white) moves 35 after the opening skip

  const longGame = (id: string, createdAt: number) =>
    JSON.stringify({
      id,
      variant: 'standard',
      status: 'mate',
      winner: 'white',
      createdAt,
      players: { white: { user: { name: 'ana' }, rating: 1500 }, black: { user: { name: 'bob' }, rating: 1400 } },
      pgn: dance,
    })

  const engine = { search: () => Promise.resolve({ lines: [{ score: { cp: 0 }, moves: [] }] }) } as never

  const build = async (n: number) => {
    const { buildClone } = await import('./build')
    const games = Array.from({ length: n }, (_, i) => longGame(`g${i}`, NOW - 1000 * (i + 1)))
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(ndjson(games)))
    const events: { step: string; done: number; total: number }[] = []
    await buildClone(
      { source: 'lichess', username: 'ana', period: 'all', name: 'ana' },
      engine,
      (p) => {
        if (p.step === 'analyse') events.push({ step: p.step, done: p.done, total: p.total })
      },
      new AbortController().signal,
    )
    return events
  }

  it('measures at least 50 games even when the move target is already met', async () => {
    const events = await build(60)
    expect(events).toHaveLength(50)
  })

  it('measures every game the player has when there are fewer than 50', async () => {
    const events = await build(30)
    expect(events).toHaveLength(30)
  })
})
