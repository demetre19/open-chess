import { describe, expect, it } from 'vitest'
import { LESSON_BY_ID } from './practice'
import { completionStepCount } from './completion'

describe('lesson completion boundary', () => {
  it('does not make a trailing recap another gate after the last interactive step', () => {
    const london = LESSON_BY_ID.get('london-setup')!
    expect(london.steps).toHaveLength(9)
    expect(london.steps.at(-1)?.kind).toBe('concept')
    expect(completionStepCount(london)).toBe(8)
  })

  it('keeps every step required when the lesson ends interactively', () => {
    const hanging = LESSON_BY_ID.get('hanging-pieces')!
    expect(hanging.steps.at(-1)?.kind).not.toBe('concept')
    expect(completionStepCount(hanging)).toBe(hanging.steps.length)
  })
})
