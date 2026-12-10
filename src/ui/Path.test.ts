import { describe, expect, it } from 'vitest'
import { pathStates } from './Path'

const item = (passed: boolean, mastered: boolean) => ({ passed, mastered })

describe('pathStates', () => {
  it('fresh road: first node is the frontier, the rest are sealed', () => {
    expect(pathStates([item(false, false), item(false, false), item(false, false)])).toEqual(['frontier', 'locked', 'locked'])
  })

  it('a passed-but-unmastered node stays open ahead of the frontier', () => {
    // belt-1 free practice ahead of the road: passed, not mastered -> open, not locked, not frontier
    expect(pathStates([item(true, false), item(true, true), item(false, false)])).toEqual(['frontier', 'mastered', 'open'])
  })

  it('sealed until every predecessor has passed at least once', () => {
    expect(pathStates([item(true, true), item(false, false), item(true, false)])).toEqual(['mastered', 'frontier', 'locked'])
  })

  it('all mastered: no frontier, nothing locked', () => {
    expect(pathStates([item(true, true), item(true, true)])).toEqual(['mastered', 'mastered'])
  })
})
