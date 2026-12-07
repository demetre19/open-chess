import { describe, expect, it } from 'vitest'
import { teachingSquares } from './visualAids'

const tones = (fen: string) => new Set(teachingSquares(fen)?.values())

describe('teachingSquares', () => {
  it('draws the queen box on the trapped king side of her file and rank', () => {
    const box = teachingSquares('8/8/2Q5/4k3/8/8/8/4K3 w - - 0 1')!
    expect(box.has('e5')).toBe(true)
    expect(box.has('h1')).toBe(true)
    expect(box.has('c5')).toBe(false) // her own file is the wall
    expect(box.has('d6')).toBe(false) // her own rank is the wall
  })

  it('pawn square: defender to move inside it catches the pawn', () => {
    // a4 pawn, black Ke3 to move: square a4–e8; Kd4 steps in
    const sq = teachingSquares('8/8/8/8/P7/4k3/8/7K b - - 0 1')!
    expect(sq.has('e8')).toBe(true)
    expect(sq.has('a4')).toBe(true)
    expect(sq.has('f4')).toBe(false)
  })

  it('pawn square: green when the king catches it, amber when the pawn runs', () => {
    expect(tones('8/8/8/3k4/P7/8/8/7K b - - 0 1')).toEqual(new Set(['in-square-caught']))
    // the lesson's own position: Kf5 with White to move — a5 and he is two files short
    expect(tones('8/8/8/5k2/P7/8/8/K7 w - - 0 1')).toEqual(new Set(['in-square-runs']))
  })

  it('the king may step into the square on his move; the pawn side to move pushes first', () => {
    // Kf4 vs a4: Black to move steps into a4–e8 (Ke4); White to move plays a5 and a5–d8 is out of reach
    expect(tones('8/8/8/8/P4k2/8/8/7K b - - 0 1')).toEqual(new Set(['in-square-caught']))
    expect(tones('8/8/8/8/P4k2/8/8/7K w - - 0 1')).toEqual(new Set(['in-square-runs']))
    // Ke4 with White to move: after a5 he steps to d5, inside a5–d8
    expect(tones('8/8/8/8/P3k3/8/8/7K w - - 0 1')).toEqual(new Set(['in-square-caught']))
  })

  it('a start-rank pawn counts its double step', () => {
    const sq = teachingSquares('8/8/8/8/8/5k2/2P5/K7 b - - 0 1')!
    // c2 races like c3: five ranks, files c..h
    expect(sq.has('h8')).toBe(true)
    expect(sq.has('c3')).toBe(true)
    expect(sq.has('c2')).toBe(false)
  })

  it('no race picture when the defender blocks the path (opposition) or more material is on', () => {
    expect(teachingSquares('8/4k3/8/8/4PK2/8/8/8 w - - 0 1')).toBeNull()
    expect(teachingSquares('8/8/8/5k2/P6p/8/8/K7 w - - 0 1')).toBeNull()
    expect(teachingSquares('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')).toBeNull()
  })
})
