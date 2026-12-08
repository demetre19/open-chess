import { describe, expect, it } from 'vitest'
import { optionOrder, shuffled } from './quizOrder'

describe('quiz option order', () => {
  it('is a permutation, stable for one seed', () => {
    const o = optionOrder(4, 'london-1|3|0')
    expect([...o].sort()).toEqual([0, 1, 2, 3])
    expect(optionOrder(4, 'london-1|3|0')).toEqual(o)
  })

  it('puts the authored first option everywhere, not first: its place gives nothing away', () => {
    const places = new Map<number, number>()
    for (let s = 0; s < 600; s++) {
      const at = optionOrder(3, `lesson|${s}|0`).indexOf(0)
      places.set(at, (places.get(at) ?? 0) + 1)
    }
    for (const p of [0, 1, 2]) expect(places.get(p)).toBeGreaterThan(150)
  })

  it('keeps each label with its original index, so the answer check is unchanged', () => {
    const pairs = shuffled(['a', 'b', 'c'], 'x')
    for (const [label, i] of pairs) expect(['a', 'b', 'c'][i]).toBe(label)
  })
})
