import { Chess } from 'chess.js'
import { epd, uciOf } from '../../../chess/util'
import { LESSONS, type L10n } from '../lessonData'
import DRILLS from './drills.json'

/**
 * The written reasons of a system's lessons, reachable from any drill position: the note for your
 * move (walk `notes`) and the opponent's idea (walk `theirNotes`), keyed by the position and the
 * move. A drill then explains each move with the same words the lesson taught it with — not a
 * generic "it claims the centre".
 */

export type SystemNote = L10n & { path: string; side: 'mine' | 'theirs' }

const cache = new Map<string, Map<string, SystemNote>>()
const key = (fenBefore: string, uci: string) => `${epd(fenBefore)}|${uci}`

function build(system: string): Map<string, SystemNote> {
  const out = new Map<string, SystemNote>()
  for (const lesson of LESSONS) {
    if (lesson.system !== system) continue
    for (const [i, st] of lesson.steps.entries()) {
      if (st.kind !== 'walk') continue
      const c = new Chess(st.fen)
      for (const [ply, san] of st.line.split(/\s+/).filter(Boolean).entries()) {
        const fen = c.fen()
        const m = c.move(san)
        const mine = st.notes?.[ply]
        const theirs = st.theirNotes?.[ply]
        const k = key(fen, uciOf(m))
        if (out.has(k)) continue
        if (mine) out.set(k, { ...mine, path: `lessons.${lesson.id}.notes.${i}.${ply}`, side: 'mine' })
        else if (theirs) out.set(k, { ...theirs, path: `lessons.${lesson.id}.theirNotes.${i}.${ply}`, side: 'theirs' })
      }
    }
  }
  return out
}

/** The lesson's written reason for `uci` played from `fenBefore`, if the system teaches it. */
export function systemNote(system: string, fenBefore: string, uci: string): SystemNote | null {
  let notes = cache.get(system)
  if (!notes) cache.set(system, (notes = build(system)))
  return notes.get(key(fenBefore, uci)) ?? null
}

const drills = DRILLS as Record<string, { side: 'w' | 'b'; lines: string[] }>

/**
 * What comes next from `fen` in the system's own lines: the following moves numbered as on a
 * score sheet, and the reason for your next move — "we play this because this may follow".
 */
export function whatFollows(system: string, fen: string, plies = 4): { moves: string; next: SystemNote | null } | null {
  const d = drills[system]
  if (!d) return null
  const here = epd(fen)
  for (const line of d.lines) {
    const c = new Chess()
    const sans = line.split(' ')
    for (const [i, san] of sans.entries()) {
      if (epd(c.fen()) === here) {
        const rest = sans.slice(i, i + plies)
        if (!rest.length) return null
        // the continuation with move numbers, and the note on the first move of your side in it
        const t = new Chess(c.fen())
        let text = ''
        let next: SystemNote | null = null
        for (const [j, s] of rest.entries()) {
          const before = t.fen()
          const [, turn, , , , full] = before.split(' ')
          if (turn === 'w') text += `${full}.${s} `
          else text += j === 0 ? `${full}…${s} ` : `${s} `
          const m = t.move(s)
          if (!next && m.color === d.side) next = systemNote(system, before, uciOf(m))
        }
        return { moves: text.trim(), next }
      }
      c.move(san)
    }
  }
  return null
}

/** How many of a system's drill moves have a written reason — the content gate. */
export function noteCoverage(system: string): { mine: number; mineTotal: number; theirs: number; theirsTotal: number } {
  const d = drills[system]
  const seen = new Set<string>()
  const r = { mine: 0, mineTotal: 0, theirs: 0, theirsTotal: 0 }
  for (const line of d?.lines ?? []) {
    const c = new Chess()
    for (const san of line.split(' ')) {
      const fen = c.fen()
      const m = c.move(san)
      const k = key(fen, uciOf(m))
      if (seen.has(k)) continue
      seen.add(k)
      const has = !!systemNote(system, fen, uciOf(m))
      if (m.color === d.side) {
        r.mineTotal++
        if (has) r.mine++
      } else {
        r.theirsTotal++
        if (has) r.theirs++
      }
    }
  }
  return r
}
