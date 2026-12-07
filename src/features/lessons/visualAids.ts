import { Chess } from 'chess.js'

/**
 * Endgame geometry made visible. The board tints the shapes the lessons talk about, computed
 * from the position itself, so every lesson, practice round and engine game shows them:
 * - the queen's box: in king+queen endings, the rectangle the enemy king is trapped in;
 * - the pawn's square: in king+pawn races, the square the defending king must stand in to catch
 *   the pawn — green when he is inside it (caught), amber when he is outside (the pawn runs).
 */
export function teachingSquares(fen: string): Map<string, string> | null {
  let c: Chess
  try {
    c = new Chess(fen)
  } catch {
    return null
  }
  return queenBox(c) ?? pawnSquare(c)
}

const FILES = 'abcdefgh'
type Spot = { x: number; y: number } // x = file 0..7, y = board row 0..7 (row 0 = rank 8)

function queenBox(c: Chess): Map<string, string> | null {
  const board = c.board()
  let queen: Spot | null = null
  let queenColor: 'w' | 'b' | null = null
  const counts = { w: 0, b: 0 }
  for (const [y, row] of board.entries())
    for (const [x, sq] of row.entries()) {
      if (!sq) continue
      counts[sq.color]++
      if (sq.type === 'q') {
        if (queen) return null // one queen only, or the picture stops teaching the method
        queen = { x, y }
        queenColor = sq.color
      }
    }
  if (!queen || !queenColor) return null
  const enemy = queenColor === 'w' ? 'b' : 'w'
  // a queen-ending picture: the enemy king plus at most a pawn or two, nothing else fighting
  if (counts[enemy] > 3) return null
  const king = find(c, 'k', enemy)
  if (!king) return null
  // the queen walls her file and her rank; the king's side of each wall is his box
  const dx = king.x - queen.x
  const dy = king.y - queen.y
  if (dx === 0 || dy === 0) return null
  const xs = range(dx > 0 ? queen.x + 1 : 0, dx > 0 ? 7 : queen.x - 1)
  const ys = range(dy > 0 ? queen.y + 1 : 0, dy > 0 ? 7 : queen.y - 1)
  if (!xs.length || !ys.length) return null
  const out = new Map<string, string>()
  for (const x of xs) for (const y of ys) out.set(FILES[x] + (8 - y), 'in-box')
  return out
}

function pawnSquare(c: Chess): Map<string, string> | null {
  const board = c.board()
  let pawn: (Spot & { color: 'w' | 'b' }) | null = null
  for (const [y, row] of board.entries())
    for (const [x, sq] of row.entries()) {
      if (!sq || sq.type === 'k') continue
      if (sq.type !== 'p' || pawn) return null // kings and exactly one pawn: a pure race
      pawn = { x, y, color: sq.color }
    }
  if (!pawn) return null
  const defender = find(c, 'k', pawn.color === 'w' ? 'b' : 'w')
  if (!defender) return null
  const forward = pawn.color === 'w' ? -1 : 1
  // a defender already standing in the pawn's path is a blockade (opposition lessons), not a race
  const ahead = (defender.y - pawn.y) * forward > 0
  if (ahead && Math.abs(defender.x - pawn.x) <= 1) return null
  // moves to promote; from its start rank the double step makes it one shorter
  const startRow = pawn.color === 'w' ? 6 : 1
  const promoRow = pawn.color === 'w' ? 0 : 7
  const fromRow = pawn.y === startRow ? pawn.y + forward : pawn.y
  const side = Math.abs(promoRow - fromRow)
  // the square leans toward the defending king
  const dir = defender.x >= pawn.x ? 1 : -1
  const xs = range(Math.min(pawn.x, pawn.x + dir * side), Math.max(pawn.x, pawn.x + dir * side)).filter((x) => x >= 0 && x < 8)
  const ys = range(Math.min(fromRow, promoRow), Math.max(fromRow, promoRow))
  // the rule: the king catches the pawn if he can step into its square on his move. With the
  // pawn's side to move, it pushes first, so the race is judged on the next, smaller square.
  const judgeRow = c.turn() === pawn.color ? fromRow + forward : fromRow
  const judgeSide = Math.abs(promoRow - judgeRow)
  const x0 = Math.min(pawn.x, pawn.x + dir * judgeSide)
  const x1 = Math.max(pawn.x, pawn.x + dir * judgeSide)
  const y0 = Math.min(judgeRow, promoRow)
  const y1 = Math.max(judgeRow, promoRow)
  const away = Math.max(x0 - defender.x, defender.x - x1, 0, y0 - defender.y, defender.y - y1)
  const tone = away <= 1 ? 'in-square-caught' : 'in-square-runs'
  const out = new Map<string, string>()
  for (const x of xs) for (const y of ys) out.set(FILES[x] + (8 - y), tone)
  return out
}

function find(c: Chess, type: 'k', color: 'w' | 'b'): Spot | null {
  for (const [y, row] of c.board().entries())
    for (const [x, sq] of row.entries()) if (sq?.type === type && sq.color === color) return { x, y }
  return null
}

function range(a: number, b: number): number[] {
  const out: number[] = []
  for (let i = a; i <= b; i++) out.push(i)
  return out
}
