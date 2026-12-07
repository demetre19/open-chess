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
