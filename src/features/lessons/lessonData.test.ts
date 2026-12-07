import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import { LESSONS } from './lessonData'
import { SYSTEMS } from './systems'
import { materialCount, playUci } from '../../chess/util'

describe('lessons content', () => {
  for (const lesson of LESSONS) {
    for (const [i, step] of lesson.steps.entries()) {
      it(`${lesson.id} step ${i + 1} is valid`, () => {
        const c = new Chess(step.fen)
        if (step.kind === 'practice') {
          expect(c.isGameOver()).toBe(false)
          // the learner plays the side to move: ahead to win, about level (a pawn at most) to hold a draw
          const mine = materialCount(c, c.turn())
          const theirs = materialCount(c, c.turn() === 'w' ? 'b' : 'w')
          if (step.hold) expect(step.goal).toBe('draw')
          if (step.goal === 'draw') expect(Math.abs(mine - theirs)).toBeLessThanOrEqual(1)
          else expect(mine).toBeGreaterThan(theirs)
          return
        }
        if (step.kind === 'walk') {
          const w = new Chess(step.fen)
          const mineAt = new Set<number>()
          for (const [k, san] of step.line.split(/\s+/).filter(Boolean).entries()) {
            if (w.turn() === step.side) mineAt.add(k)
            expect(() => w.move(san), `${san} legal in ${w.fen()}`).not.toThrow()
          }
          expect(mineAt.size, 'the learner has moves to play').toBeGreaterThan(0)
          for (const [k, note] of Object.entries(step.notes ?? {})) {
            expect(mineAt.has(Number(k)), `note ${k} is on one of the learner's moves`).toBe(true)
            expect(note.en && note.es).toBeTruthy()
          }
          const plies = step.line.split(/\s+/).filter(Boolean).length
          for (const [k, note] of Object.entries(step.theirNotes ?? {})) {
            const ply = Number(k)
            expect(ply >= 0 && ply < plies && !mineAt.has(ply), `their note ${k} is on one of the opponent's moves`).toBe(true)
            expect(note.en && note.es).toBeTruthy()
          }
          return
        }
        const sq = /^[a-h][1-8]$/
        for (const a of step.arrows ?? []) expect(a.uci, `arrow ${a.uci}`).toMatch(/^[a-h][1-8][a-h][1-8]$/)
        for (const m of step.marks ?? []) expect(m.square, `mark ${m.square}`).toMatch(sq)
        if (step.kind === 'concept') return
        if (step.kind === 'quiz') {
          expect(step.options.length).toBeGreaterThanOrEqual(2)
          expect(step.answer).toBeGreaterThanOrEqual(0)
          expect(step.answer).toBeLessThan(step.options.length)
          for (const o of step.options) expect(o.en && o.es, 'option in en and es').toBeTruthy()
          expect(step.why.en && step.why.es).toBeTruthy()
          return
        }
        for (const [j, u] of step.moves.entries()) {
          // alternatives replace the last move, so they must be legal where it is played
          if (j === step.moves.length - 1)
            for (const alt of step.also ?? []) expect(playUci(new Chess(c.fen()), alt), `${alt} legal in ${c.fen()}`).not.toBeNull()
          expect(playUci(c, u), `${u} legal in ${c.fen()}`).not.toBeNull()
        }
        const name = lesson.id
        if (name.includes('mate')) expect(c.isCheckmate()).toBe(true)
      })
    }
  }
})

describe('system paths', () => {
  it('every system lesson belongs to a registered system, with levels 1..n and no gaps', () => {
    const ids = new Set(SYSTEMS.map((s) => s.id))
    const levels = new Map<string, number[]>()
    for (const l of LESSONS.filter((x) => x.category === 'systems')) {
      expect(ids.has(l.system!), `${l.id} system ${l.system}`).toBe(true)
      expect(l.side).toBeDefined()
      levels.set(l.system!, [...(levels.get(l.system!) ?? []), l.level!])
    }
    for (const [sys, lv] of levels) expect([...lv].sort((a, b) => a - b), sys).toEqual(lv.map((_, i) => i + 1))
    for (const s of SYSTEMS) expect(levels.has(s.id), `${s.id} has lessons`).toBe(true)
  })
})

describe('system drills', () => {
  it('every system has drill lines: legal, and one move per position for the side that plays it', async () => {
    const drills = (await import('./systems/drills.json')).default as Record<string, { side: 'w' | 'b'; lines: string[] }>
    for (const s of SYSTEMS) {
      const d = drills[s.id]
      expect(d?.lines.length, `${s.id} drill lines`).toBeGreaterThan(0)
      expect(d.side).toBe(s.side)
      const answer = new Map<string, string>()
      for (const line of d.lines) {
        const c = new Chess()
        for (const san of line.split(' ')) {
          const key = c.fen().split(' ').slice(0, 4).join(' ')
          const m = c.move(san)
          if (m.color !== d.side) continue
          expect(answer.get(key) ?? m.san, `${s.id}: two answers at ${key}`).toBe(m.san)
          answer.set(key, m.san)
        }
      }
    }
  })
})

describe('walks and drills agree', () => {
  it('every move a walk makes the learner play is the move the system drill asks for there', async () => {
    const drills = (await import('./systems/drills.json')).default as Record<string, { side: 'w' | 'b'; lines: string[] }>
    for (const lesson of LESSONS.filter((l) => l.system)) {
      const d = drills[lesson.system!]
      const answer = new Map<string, string>()
      for (const line of d.lines) {
        const c = new Chess()
        for (const san of line.split(' ')) {
          const key = c.fen().split(' ').slice(0, 4).join(' ')
          const m = c.move(san)
          if (m.color === d.side) answer.set(key, m.san)
        }
      }
      for (const [i, st] of lesson.steps.entries()) {
        if (st.kind !== 'walk') continue
        const c = new Chess(st.fen)
        for (const san of st.line.split(/\s+/).filter(Boolean)) {
          const key = c.fen().split(' ').slice(0, 4).join(' ')
          const m = c.move(san)
          if (m.color !== st.side) continue
          const drilled = answer.get(key)
          if (drilled) expect(m.san, `${lesson.id} step ${i + 1}: walk plays ${m.san}, the drill asks ${drilled}`).toBe(drilled)
        }
      }
    }
  })
})
