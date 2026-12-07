import { Chess } from 'chess.js'
import type { Arrow, L10n, Mark } from '../lessonData'

/**
 * Authoring helpers for system lessons. Positions are written as the moves that reach them,
 * never as hand-typed FENs: a system is a sequence of ideas, and a typo in a FEN is a lesson
 * that silently teaches the wrong board. Every helper throws on an illegal move, so a broken
 * line fails the content test instead of shipping.
 */

/** The position after a line of SAN moves from the start (or from `from`). */
export function after(line: string, from?: string): string {
  const c = new Chess(from)
  for (const san of line.split(/\s+/).filter(Boolean)) {
    // move numbers like "1." or "12..." are allowed in authored lines and skipped
    if (/^\d+\.+$/.test(san)) continue
    try {
      c.move(san)
    } catch {
      throw new Error(`illegal ${san} after "${line}" in ${c.fen()}`)
    }
  }
  return c.fen()
}

/** The move that ends a line — puzzle and concept positions light it like a played game. */
export function lastMoveOf(line: string, from_?: string): [string, string] | null {
  const c = new Chess(from_)
  let last: [string, string] | null = null
  for (const san of line.split(/\s+/).filter(Boolean)) {
    if (/^\d+\.+$/.test(san)) continue
    try {
      const m = c.move(san)
      last = [m.from, m.to]
    } catch {
      break
    }
  }
  return last
}

/** SAN moves played from `fen`, as the UCI list puzzle steps expect. */
export function uci(fen: string, sans: string): string[] {
  const c = new Chess(fen)
  return sans
    .split(/\s+/)
    .filter(Boolean)
    .map((san) => {
      let m
      try {
        m = c.move(san)
      } catch {
        throw new Error(`illegal ${san} in ${c.fen()}`)
      }
      return m.from + m.to + (m.promotion ?? '')
    })
}

/** Arrows written compactly: 'g1f3 e2e4' with one tone. */
export function arrows(tone: Arrow['tone'], ucis: string): Arrow[] {
  return ucis
    .split(/\s+/)
    .filter(Boolean)
    .map((u) => ({ uci: u, tone }))
}

/** Marks written compactly: 'e5 d4' with one tone. */
export function marks(tone: Mark['tone'], squares: string): Mark[] {
  return squares
    .split(/\s+/)
    .filter(Boolean)
    .map((square) => ({ square, tone }))
}

export const l = (en: string, es: string): L10n => ({ en, es })
