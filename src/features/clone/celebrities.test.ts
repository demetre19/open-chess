import { describe, expect, it, vi } from 'vitest'

vi.mock('../../db/db', () => ({ db: { clones: { filter: () => ({ first: async () => undefined }) } } }))

import { celebrityToRow, type CelebrityPlayer } from './celebrities'

const player: CelebrityPlayer = {
  key: 'carlsen',
  name: 'Magnus Carlsen',
  source: 'chesscom',
  username: 'carlsen',
  games: 1200,
  analysedGames: 900,
  elo: 2850,
  book: { 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1': { e2e4: 42 } },
  errors: {
    opening: { moves: 100, inaccuracy: 5, mistake: 1, blunder: 0 },
    middlegame: { moves: 200, inaccuracy: 12, mistake: 3, blunder: 1 },
    endgame: { moves: 100, inaccuracy: 4, mistake: 1, blunder: 0 },
  },
}

describe('celebrityToRow', () => {
  it('maps a prebuilt player onto a celebrity clone row', () => {
    const before = Date.now()
    const row = celebrityToRow(player)
    const after = Date.now()
    expect(row.source).toBe('celebrity')
    expect(row.period).toBe('all')
    expect(row.name).toBe('Magnus Carlsen')
    expect(row.username).toBe('carlsen')
    expect(row.games).toBe(1200)
    expect(row.elo).toBe(2850)
    expect(row.book).toBe(player.book)
    expect(row.errors).toBe(player.errors)
    expect(row.createdAt).toBeGreaterThanOrEqual(before)
    expect(row.createdAt).toBeLessThanOrEqual(after)
    expect(row.id).toBeTruthy()
  })

  it('gives each install its own id', () => {
    expect(celebrityToRow(player).id).not.toBe(celebrityToRow(player).id)
  })
})
