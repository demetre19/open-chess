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

describe('loadMinedJudgeCases', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  // sound row shape: [id, fen, candidate, verdict, line, rating, winBefore, margin]
  const SOUND = ['sj-1', ROW[1], 'd3h7', 's', 'd3h7 g8h7 f3g5', 1500, 98, 12]
  const BLUNDER = ['bj-1', ROW[1], 'd3h7', 'b', 'd3h7 h8h7 f3g5', 1500, 74, 26]

  it('parses verdict letters into sound and blunder cases with the candidate SAN', async () => {
    globalThis.fetch = stubFetch([SOUND, BLUNDER])
    const { loadMinedJudgeCases } = await import('./mined')
    const items = await loadMinedJudgeCases()
    expect(items).toHaveLength(2)
    expect(items[0]).toMatchObject({ id: 'sj-1', verdict: 'sound', candidate: 'd3h7', candidateSan: 'Bxh7+', winBefore: 98, margin: 12 })
    expect(items[1]).toMatchObject({ id: 'bj-1', verdict: 'blunder' })
    expect(items[0].line[0]).toBe('d3h7')
  })

  it('drops rows with bad verdict letters, illegal candidates, or inconsistent lines', async () => {
    const badVerdict = ['x', ROW[1], 'd3h7', 'q', 'd3h7 g8h7', 1500, 98, 12]
    const illegal = ['y', ROW[1], 'a1a8', 's', 'a1a8 e2e4', 1500, 98, 12]
    const badLine = ['z', ROW[1], 'd3h7', 'b', 'e2e4 e7e5', 1500, 74, 26]
    globalThis.fetch = stubFetch([badVerdict, illegal, badLine, SOUND])
    const { loadMinedJudgeCases } = await import('./mined')
    expect((await loadMinedJudgeCases()).map((i) => i.id)).toEqual(['sj-1'])
  })

  it('answers empty when the data file is missing, without breaking the drill', async () => {
    globalThis.fetch = stubFetch([], false)
    const { loadMinedJudgeCases } = await import('./mined')
    expect(await loadMinedJudgeCases()).toEqual([])
  })
})
