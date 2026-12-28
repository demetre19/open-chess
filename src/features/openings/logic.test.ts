import { describe, expect, it } from 'vitest'
import { Chess } from 'chess.js'
import {
  forkAt,
  gradeIdea,
  ideaOf,
  ideasInPack,
  isDue,
  learnerMoves,
  lineWalk,
  predictQuestion,
  transferCardFor,
} from './logic'

function fenAfter(sans: string[]): string {
  const c = new Chess()
  for (const san of sans) c.move(san)
  return c.fen()
}

describe('predictQuestion', () => {
  it('offers exactly one correct reason, from whyMove, among four options', () => {
    const fen = fenAfter(['e4', 'e5'])
    const q = predictQuestion(fen, 'g1f3')
    expect(q).not.toBeNull()
    expect(q!.san).toBe('Nf3')
    expect(q!.options).toHaveLength(4)
    expect(q!.options.filter((o) => o.correct)).toHaveLength(1)
    expect(q!.options.find((o) => o.correct)!.why.key).toBe(q!.reasons[0].key)
    // distractors never repeat the true reason
    const keys = q!.options.map((o) => o.why.key)
    expect(new Set(keys).size).toBe(4)
  })

  it('is deterministic for the same position and move', () => {
    const fen = fenAfter(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'])
    const a = predictQuestion(fen, 'e1g1')
    const b = predictQuestion(fen, 'e1g1')
    expect(a).toEqual(b)
  })

  it('returns null for a move with only the solid-move fallback', () => {
    const fen = fenAfter(['e4', 'e5'])
    // h3 develops nothing, attacks nothing, takes nothing: nothing nameable to predict
    expect(predictQuestion(fen, 'h2h3')).toBeNull()
  })

  it('returns null for an illegal move instead of inventing a question', () => {
    expect(predictQuestion(new Chess().fen(), 'e2e5')).toBeNull()
  })
})

describe('lineWalk', () => {
  it('walks the Italian main line with legal positions at every ply', () => {
    const walk = lineWalk('italian-white')
    expect(walk.length).toBe(13)
    expect(walk[0].san).toBe('e4')
    expect(walk.at(-1)!.san).toBe('Re1')
    for (const step of walk) {
      expect(() => new Chess(step.fenAfter)).not.toThrow()
      expect(step.fenBefore.split(' ')[0]).toContain('/')
    }
  })

  it('marks learner moves by pack colour and groups plies under the pack plans', () => {
    const walk = lineWalk('caro-black')
    const mine = walk.filter((s) => s.mine)
    expect(mine.length).toBeGreaterThan(0)
    expect(mine.every((s) => s.fenBefore.split(' ')[1] === 'b')).toBe(true)
    const planIndexes = new Set(walk.map((s) => s.planIndex))
    expect(Math.max(...planIndexes)).toBeGreaterThan(0)
  })

  it('learnerMoves is the mine-only subsequence of the walk', () => {
    expect(learnerMoves('london-white')).toEqual(lineWalk('london-white').filter((s) => s.mine))
  })
})

describe('forkAt', () => {
  it('returns the repertoire move and a different legal alternative', () => {
    const fen = fenAfter(['e4', 'e5', 'Nf3', 'Nc6'])
    const fork = forkAt(fen, 'f1c4')
    expect(fork).not.toBeNull()
    expect(fork!.given.san).toBe('Bc4')
    expect(fork!.alternative.uci).not.toBe('f1c4')
    expect(() => new Chess(fork!.alternative.fenAfter)).not.toThrow()
    // the Italian bishop gains f7 in its attacked squares
    expect(fork!.given.gained).toContain('f7')
  })

  it('never offers the repertoire move as its own alternative', () => {
    const fen = new Chess().fen()
    const fork = forkAt(fen, 'e2e4')
    expect(fork!.alternative.uci).not.toBe('e2e4')
  })
})

describe('idea mastery', () => {
  it('grades a pass with the repertoire SM-2 core and a fail back to zero reps', () => {
    const fresh = gradeIdea(undefined, true, 1_000)
    expect(fresh.reps).toBe(1)
    expect(fresh.seen).toBe(1)
    expect(fresh.correct).toBe(1)
    const failed = gradeIdea(fresh, false, 2_000)
    expect(failed.reps).toBe(0)
    expect(failed.seen).toBe(2)
    expect(failed.correct).toBe(1)
    expect(isDue(failed, 2_000)).toBe(false)
    expect(isDue(failed, 2_000 + 11 * 60_000)).toBe(true)
    expect(isDue(undefined)).toBe(true)
  })

  it('names the idea of a move after its strongest reason', () => {
    expect(ideaOf(new Chess().fen(), 'e2e4')).toBe('centerPawn')
  })

  it('collects the ideas a pack trains from its own learner moves', () => {
    const ideas = ideasInPack('italian-white')
    expect(ideas.map((i) => i.key)).toContain('centerPawn')
    expect(ideas.every((i) => i.moves >= 1)).toBe(true)
  })
})

describe('transferCardFor', () => {
  it('finds a fresh position teaching the same idea at a different position', () => {
    const home = fenAfter(['e4', 'e5'])
    const card = transferCardFor('centerPawn', home.split(' ').slice(0, 4).join(' '))
    expect(card).not.toBeNull()
    expect(card!.epd).not.toBe(home.split(' ').slice(0, 4).join(' '))
    expect(ideaOf(card!.fenBefore, card!.uci)).toBe('centerPawn')
  })

  it('returns null for an idea no pack line teaches', () => {
    expect(transferCardFor('fianchetto')).toBeNull()
  })
})
