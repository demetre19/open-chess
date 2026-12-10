import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import { branchEdges, locate, ownerOf, pickSystem, variationsOf } from './tree'
import { variationEvent, shouldSpeak } from '../../VariationCoach'
import { after } from '../build'

/** the positions of a game or walk, the current one last */
function fensOf(line: string): string[] {
  const c = new Chess()
  const out = [c.fen()]
  for (const san of line.split(/\s+/).filter(Boolean)) {
    c.move(san)
    out.push(c.fen())
  }
  return out
}

describe('locate', () => {
  it('places a London main line in its variation', () => {
    const spot = locate('london', fensOf('d4 d5 Bf4 Bf5'))!
    expect(spot.node?.id).toBe('bf5')
    expect(spot.state).toBe('in')
  })

  it('returns the root (null node) before any branch', () => {
    const spot = locate('london', fensOf('d4'))!
    expect(spot.node).toBeNull()
    expect(spot.state).toBe('in')
  })

  it('knows when the opponent leaves the tree, and from which variation', () => {
    // …e6 instead of the drilled …Nc6 after 1.d4 d5 2.Bf4 c5 3.e3
    const spot = locate('london', fensOf('d4 d5 Bf4 c5 e3 e6'))!
    expect(spot.state).toBe('they-left')
    expect(spot.node?.id).toBe('c5')
  })

  it('knows when the learner leaves the tree', () => {
    // White plays e4 instead of the London's e3
    const spot = locate('london', fensOf('d4 d5 Bf4 c5 e4'))!
    expect(spot.state).toBe('you-left')
  })

  it('matches by position, not move order: the same node however you get there', () => {
    const v = variationsOf('london')!
    for (const n of v.nodes) expect(ownerOf('london', after(n.line))).toBe(n.id)
  })

  it('returns null for a game that never touches the system', () => {
    expect(locate('london', fensOf('e4 e5 Nf3 Nc6'))).toBeNull()
  })
})

describe('variationEvent', () => {
  it('fires entered exactly when the opponent branch move lands', () => {
    const before = fensOf('d4 d5 Bf4')
    expect(variationEvent('london', before)!.entered).toBe(false)
    const afterBranch = fensOf('d4 d5 Bf4 Bf5')
    expect(variationEvent('london', afterBranch)!.entered).toBe(true)
    // the next move stays in the same variation: no second announcement
    const later = fensOf('d4 d5 Bf4 Bf5 c4')
    expect(variationEvent('london', later)!.entered).toBe(false)
  })

  it('announces the node once for a walk that starts inside it (part 2 drills)', () => {
    const all = fensOf('d4 d5 Bf4 Bf5 c4 dxc4 Nc3')
    // the walk's first position is already inside the variation: that is the entry
    const mid = all.slice(4, 5)
    const ev = variationEvent('london', mid)!
    expect(ev.spot.node?.id).toBe('bf5')
    expect(ev.entered).toBe(true)
  })

  it('fires justLeft only on the move that leaves the tree', () => {
    const leaving = fensOf('d4 d5 Bf4 c5 e3 e6')
    expect(variationEvent('london', leaving)!.justLeft).toBe(true)
    const further = [...leaving]
    const c = new Chess(further[further.length - 1])
    c.move('Nf3')
    further.push(c.fen())
    expect(variationEvent('london', further)!.justLeft).toBe(false)
  })
})

describe('shouldSpeak', () => {
  it('speaks on the first two meetings, then goes quiet, and always when they leave', () => {
    expect(shouldSpeak(true, false, 0)).toBe(true)
    expect(shouldSpeak(true, false, 1)).toBe(true)
    expect(shouldSpeak(true, false, 2)).toBe(false)
    expect(shouldSpeak(false, true, 5)).toBe(true)
    expect(shouldSpeak(false, false, 0)).toBe(false)
  })
})

describe('pickSystem', () => {
  it('stays silent before the first position exists', () => {
    expect(pickSystem([], 'w')).toBeNull()
  })

  it('recognizes the London from White’s own moves', () => {
    expect(pickSystem(fensOf('d4 d5 Bf4 Nf6'), 'w')).toBe('london')
  })

  it('never hands a Black player a White system', () => {
    expect(pickSystem(fensOf('d4 d5 Bf4 Nf6'), 'b')).toBeNull()
  })

  it('stays silent when the game is no known system', () => {
    expect(pickSystem(fensOf('e4 e5 Nf3 Nc6 Bb5'), 'w')).toBeNull()
  })
})

describe('branch coverage', () => {
  it('every branch edge of the London drills lands in an authored node', () => {
    const v = variationsOf('london')!
    const nodeLines = new Set(v.nodes.flatMap((n) => [n.line, ...(n.also ?? [])]).map((l) => after(l).split(' ').slice(0, 4).join(' ')))
    const edges = branchEdges('london')
    expect(edges.length).toBeGreaterThan(5)
    for (const e of edges) {
      const key = after(e.line).split(' ').slice(0, 4).join(' ')
      expect(nodeLines.has(key), `branch "${e.line}" has no node`).toBe(true)
    }
  })
})
