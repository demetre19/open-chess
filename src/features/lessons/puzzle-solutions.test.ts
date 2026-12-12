import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import { LESSONS } from './lessonData'

const en = (v: unknown) => (typeof v === 'string' ? v : ((v as { en?: string })?.en ?? ''))

/** Every authored puzzle solution must replay legally from its position; a "mate in N"
 * claim must end in checkmate after exactly N solver moves. (Engine-best-move quality
 * is audited offline; this guards the data from ever rotting again.) */
describe('authored puzzle solutions', () => {
  it('all puzzle step solutions replay legally', () => {
    let checked = 0
    for (const lesson of LESSONS) {
      lesson.steps.forEach((st, i) => {
        if (st.kind !== 'puzzle') return
        checked++
        const c = new Chess(st.fen)
        for (const uci of st.moves) {
          try {
            c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })
          } catch {
            expect.unreachable(`${lesson.id}#${i}: illegal solution move ${uci} at ${c.fen()}`)
          }
        }
        const claim = /mate in (\d+)/i.exec(en(st.text))
        if (claim) {
          expect(c.isCheckmate(), `${lesson.id}#${i}: claims mate in ${claim[1]} but solution does not mate`).toBe(true)
          expect(Math.ceil(st.moves.length / 2), `${lesson.id}#${i}: claimed mate count vs solution length`).toBe(Number(claim[1]))
        }
      })
    }
    expect(checked).toBeGreaterThan(500)
  })
})
