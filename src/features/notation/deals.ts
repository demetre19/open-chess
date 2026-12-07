import { Chess } from 'chess.js'
import { sanTier } from './arcade'

/** A position and one of its real book moves, written in algebra for the player to perform. */
export interface Deal {
  fen: string
  uci: string
  san: string
  epd: string
}

export type Book = Record<string, Record<string, number>>

export function pickWeighted(moves: Record<string, number>): string | null {
  const total = Object.values(moves).reduce((s, n) => s + n, 0)
  if (!total) return null
  let r = Math.random() * total
  for (const [uci, n] of Object.entries(moves)) {
    r -= n
    if (r <= 0) return uci
  }
  return null
}

export function deal(book: Book, maxTier: 1 | 2 | 3 = 3): Deal | null {
  const keys = Object.keys(book)
  // restricted tiers reject deals, so the retry budget grows with the restriction — a pawn-only
  // round must not starve just because pieces dominate the book
  const tries = maxTier === 3 ? 12 : 60
  for (let i = 0; i < tries; i++) {
    const epd = keys[Math.floor(Math.random() * keys.length)]
    const uci = pickWeighted(book[epd])
    if (!uci) continue
    const c = new Chess(`${epd} 0 1`)
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] as 'q' | undefined })
    if (m && sanTier(m.san) <= maxTier) return { fen: `${epd} 0 1`, uci, san: m.san, epd }
  }
  return null
}

