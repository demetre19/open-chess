import { beforeEach, describe, expect, it, vi } from 'vitest'

// the Greek Gift position used across the brilliancy feature: Bxh7+ is legal and a capture
const ROW = [
  'test-1',
  'r2q1rk1/pp1b1ppp/2n1p3/4P3/8/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
  'd3h7',
  'd3h7 g8h7 f3g5',
  1450,
  71,
  18,
]

function stubFetch(rows: unknown, ok = true) {
  return () => Promise.resolve({ ok, json: () => Promise.resolve(rows) }) as Promise<Response>
}

describe('loadMinedBrilliancies', () => {
  beforeEach(() => {
    vi.resetModules() // the loader memoizes per session: each test needs a fresh module
  })

  it('parses compact rows into drill items with the solution SAN', async () => {
    globalThis.fetch = stubFetch([ROW])
    const { loadMinedBrilliancies } = await import('./mined')
    const items = await loadMinedBrilliancies()
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ id: 'test-1', solution: 'd3h7', san: 'Bxh7+', rating: 1450, winBefore: 71, gap: 18 })
    expect(items[0].line).toEqual(['d3h7', 'g8h7', 'f3g5'])
  })

  it('drops rows that do not replay, inconsistent lines, and unfair near-zero margins', async () => {
    const illegal = ['x', ROW[1], 'a1a8', 'a1a8 e2e4', 1500, 60, 10]
    const badLine = ['y', ROW[1], 'd3h7', 'e2e4 e7e5', 1500, 60, 10]
    // a margin under 8 means a second move is almost as good: unfair as a single-solution drill
    const ambiguous = ['z', ROW[1], 'd3h7', 'd3h7 g8h7 f3g5', 1500, 60, 3]
    globalThis.fetch = stubFetch([illegal, badLine, ambiguous, ROW])
    const { loadMinedBrilliancies } = await import('./mined')
    const items = await loadMinedBrilliancies()
    expect(items.map((i) => i.id)).toEqual(['test-1'])
  })

  it('answers empty when the data file is missing, without breaking the drill', async () => {
    globalThis.fetch = stubFetch([], false)
    const { loadMinedBrilliancies } = await import('./mined')
    expect(await loadMinedBrilliancies()).toEqual([])
  })
})
