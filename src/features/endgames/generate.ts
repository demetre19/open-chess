import { Chess } from 'chess.js'
import { PATTERN_BY_ID, userRole, type EndgamePattern, type PieceLetter } from './patterns'

/**
 * Procedural positions for the endgame patterns. Everything is generated in a normalized
 * orientation — the attacker is White and pushes up the board — then mirrored when the user
 * trains the black side. The seed drives the whole stream, so one seed reproduces one position.
 *
 * Legality is by construction plus rejection: kings are never adjacent, pawns never land on the
 * back ranks, the side to move is never in check and the position is never already over.
 */

/** mulberry32: small fast seeded PRNG, plenty for placement randomness. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Role = 'a' | 'd'
interface Placed {
  role: Role
  type: PieceLetter | 'k'
}
/** indexed by square: rank * 8 + file, rank 0 = the attacker's first rank */
type Board = (Placed | null)[]
type Builder = (rng: () => number) => Board | null

export const sq = (file: number, rank: number) => rank * 8 + file
export const fileOf = (s: number) => s % 8
export const rankOf = (s: number) => (s / 8) | 0
const chebyshev = (a: number, b: number) => Math.max(Math.abs(fileOf(a) - fileOf(b)), Math.abs(rankOf(a) - rankOf(b)))
const parity = (s: number) => (fileOf(s) + rankOf(s)) % 2

const ALL: number[] = []
for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) ALL.push(sq(f, r))

const int = (rng: () => number, n: number) => Math.floor(rng() * n)
const pick = <T>(rng: () => number, arr: readonly T[]): T => arr[int(rng, arr.length)]

const where = (pred: (s: number) => boolean) => ALL.filter(pred)
const ranksBetween = (lo: number, hi: number) => where((s) => rankOf(s) >= lo && rankOf(s) <= hi)
/** pawns may never sit on the back ranks */
const pawnRanks = (lo: number, hi: number) => ranksBetween(Math.max(1, lo), Math.min(6, hi))

/** Places one piece on a random free square out of `candidates`; false when none is free. */
function place(board: Board, rng: () => number, role: Role, type: Placed['type'], candidates: number[]): boolean {
  const free = candidates.filter((s) => !board[s])
  if (!free.length) return false
  board[pick(rng, free)] = { role, type }
  return true
}

const empty = (): Board => Array.from({ length: 64 }, () => null)

/** Scattered pieces: the plain random endgame placement every simple pattern starts from. */
function scatter(pieces: { role: Role; type: Placed['type']; on?: number[] }[]): Builder {
  return (rng) => {
    const board = empty()
    for (const p of pieces) if (!place(board, rng, p.role, p.type, p.on ?? ALL)) return null
    return board
  }
}

/** Places `piece` on a square satisfying `pred` relative to already-placed pieces; retries inside. */
function placeNear(
  board: Board,
  rng: () => number,
  role: Role,
  type: Placed['type'],
  candidates: number[],
  pred: (s: number) => boolean,
): boolean {
  return place(board, rng, role, type, candidates.filter(pred))
}

/* --- builders, one per pattern; positions are in the normalized attacker-as-white orientation --- */

const builders: Record<string, Builder> = {
  'kqk': scatter([
    { role: 'a', type: 'k' },
    { role: 'a', type: 'q' },
    { role: 'd', type: 'k' },
  ]),
  'krk': scatter([
    { role: 'a', type: 'k' },
    { role: 'a', type: 'r' },
    { role: 'd', type: 'k' },
  ]),
  'two-rooks': scatter([
    { role: 'a', type: 'k' },
    { role: 'a', type: 'r' },
    { role: 'a', type: 'r' },
    { role: 'd', type: 'k' },
  ]),
  'back-rank': (rng) => {
    const board = empty()
    // the boxed king: back rank, its own pawns walling it in
    const kf = 1 + int(rng, 6)
    const dk = sq(kf, 7)
    board[dk] = { role: 'd', type: 'k' }
    for (const f of [kf - 1, kf, kf + 1]) board[sq(f, 6)] = { role: 'd', type: 'p' }
    if (!place(board, rng, 'a', 'r', ranksBetween(0, 5))) return null
    if (!place(board, rng, 'a', 'k', ranksBetween(0, 5))) return null
    return board
  },
  'kbbk': (rng) => {
    const board = empty()
    // the two bishops must cover opposite colors or the mate is impossible
    if (!place(board, rng, 'a', 'k', ALL)) return null
    const b1 = pick(rng, ALL.filter((s) => !board[s]))
    board[b1] = { role: 'a', type: 'b' }
    if (!place(board, rng, 'a', 'b', ALL.filter((s) => parity(s) !== parity(b1)))) return null
    if (!place(board, rng, 'd', 'k', ALL)) return null
    return board
  },
  'kbnk': scatter([
    { role: 'a', type: 'k' },
    { role: 'a', type: 'b' },
    { role: 'a', type: 'n' },
    { role: 'd', type: 'k' },
  ]),

  'opposition': (rng) => {
    const board = empty()
    if (!place(board, rng, 'a', 'p', pawnRanks(1, 3).filter((s) => fileOf(s) >= 1 && fileOf(s) <= 6))) return null
    const dk = pick(rng, ranksBetween(3, 7).filter((s) => !board[s]))
    board[dk] = { role: 'd', type: 'k' }
    // the kings start close: the fight for the opposition is already on
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, dk) >= 2 && chebyshev(s, dk) <= 3)) return null
    return board
  },
  'key-squares': (rng) => {
    const board = empty()
    // a pawn still far back: key squares ahead of it decide everything
    if (!place(board, rng, 'a', 'p', pawnRanks(1, 2).filter((s) => fileOf(s) >= 1 && fileOf(s) <= 6))) return null
    if (!place(board, rng, 'a', 'k', ranksBetween(0, 4))) return null
    if (!place(board, rng, 'd', 'k', ranksBetween(3, 7))) return null
    return board
  },
  'triangulation': (rng) => {
    const board = empty()
    if (!place(board, rng, 'a', 'p', pawnRanks(1, 3))) return null
    if (!place(board, rng, 'a', 'p', pawnRanks(1, 3))) return null
    if (!place(board, rng, 'd', 'p', pawnRanks(4, 5))) return null
    if (!place(board, rng, 'a', 'k', where((s) => fileOf(s) >= 2 && fileOf(s) <= 5 && rankOf(s) >= 1 && rankOf(s) <= 4))) return null
    if (!place(board, rng, 'd', 'k', where((s) => fileOf(s) >= 2 && fileOf(s) <= 5 && rankOf(s) >= 3 && rankOf(s) <= 6))) return null
    return board
  },
  'square-rule': (rng) => {
    const board = empty()
    const pawn = pick(rng, pawnRanks(2, 4))
    board[pawn] = { role: 'a', type: 'p' }
    // both kings start far from the pawn: whether the square rule holds is the whole question
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, pawn) >= 3)) return null
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) >= 2)) return null
    return board
  },
  'breakthrough': (rng) => {
    const board = empty()
    // the classic race structure: three facing three with one empty rank between
    const f0 = int(rng, 6)
    const aRank = pick(rng, [4, 4, 3] as const)
    for (const f of [f0, f0 + 1, f0 + 2]) {
      board[sq(f, aRank)] = { role: 'a', type: 'p' }
      board[sq(f, aRank + 2)] = { role: 'd', type: 'p' }
    }
    // the kings are away from the mass; at least the defender's must not be right behind it
    const center = f0 + 1
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => Math.abs(fileOf(s) - center) >= 2)) return null
    if (!place(board, rng, 'a', 'k', ALL)) return null
    return board
  },
  'outside-passer': (rng) => {
    const board = empty()
    // split wings: the attacker's pawns queenside, the defender's kingside
    const aq = pawnRanks(1, 3).filter((s) => fileOf(s) <= 2)
    const dq = where((s) => fileOf(s) >= 5 && rankOf(s) >= 4 && rankOf(s) <= 6)
    if (!place(board, rng, 'a', 'p', aq)) return null
    if (!place(board, rng, 'a', 'p', aq)) return null
    if (!place(board, rng, 'd', 'p', dq)) return null
    if (!place(board, rng, 'd', 'p', dq)) return null
    const center = where((s) => fileOf(s) >= 2 && fileOf(s) <= 5 && rankOf(s) >= 2 && rankOf(s) <= 5)
    if (!place(board, rng, 'a', 'k', center)) return null
    if (!place(board, rng, 'd', 'k', center)) return null
    return board
  },

  'lucena': (rng) => {
    const board = empty()
    const pawn = pick(rng, pawnRanks(5, 6).filter((s) => fileOf(s) >= 1 && fileOf(s) <= 6))
    board[pawn] = { role: 'a', type: 'p' }
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) <= 2)) return null
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, pawn) <= 3)) return null
    if (!place(board, rng, 'a', 'r', ranksBetween(0, 4))) return null
    if (!place(board, rng, 'd', 'r', ALL)) return null
    return board
  },
  'philidor': (rng) => {
    const board = empty()
    const pawn = pick(rng, pawnRanks(3, 5).filter((s) => fileOf(s) >= 1 && fileOf(s) <= 6))
    board[pawn] = { role: 'a', type: 'p' }
    // the defending king parks itself in front of the pawn: the third-rank defense starts here
    if (
      !placeNear(
        board,
        rng,
        'd',
        'k',
        ALL,
        (s) => rankOf(s) > rankOf(pawn) && Math.abs(fileOf(s) - fileOf(pawn)) <= 1 && chebyshev(s, pawn) <= 3,
      )
    )
      return null
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) <= 2)) return null
    if (!place(board, rng, 'a', 'r', ALL)) return null
    if (!place(board, rng, 'd', 'r', ALL)) return null
    return board
  },
  'vancura': (rng) => {
    const board = empty()
    // a rook pawn far advanced: the rook defends it sideways while the defender checks from in front
    const pawn = sq(pick(rng, [0, 7] as const), 4 + int(rng, 2))
    board[pawn] = { role: 'a', type: 'p' }
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) <= 3)) return null
    if (!place(board, rng, 'd', 'k', ALL)) return null
    if (!place(board, rng, 'a', 'r', ALL)) return null
    if (!place(board, rng, 'd', 'r', ALL)) return null
    return board
  },
  'cutoff': (rng) => {
    const board = empty()
    const pawn = pick(rng, pawnRanks(3, 5).filter((s) => fileOf(s) >= 2 && fileOf(s) <= 5))
    board[pawn] = { role: 'a', type: 'p' }
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) <= 2)) return null
    // the defender's king starts cut off from the pawn's file
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => Math.abs(fileOf(s) - fileOf(pawn)) >= 2)) return null
    if (!place(board, rng, 'a', 'r', ALL)) return null
    if (!place(board, rng, 'd', 'r', ALL)) return null
    return board
  },
  'bridge': (rng) => {
    const board = empty()
    const f0 = 1 + int(rng, 5)
    const r0 = 2 + int(rng, 3)
    board[sq(f0, r0)] = { role: 'a', type: 'p' }
    board[sq(f0 + 1, r0)] = { role: 'a', type: 'p' }
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, sq(f0, r0)) <= 2 || chebyshev(s, sq(f0 + 1, r0)) <= 2)) return null
    if (!place(board, rng, 'd', 'k', ALL)) return null
    if (!place(board, rng, 'a', 'r', ALL)) return null
    if (!place(board, rng, 'd', 'r', ALL)) return null
    return board
  },
  'rook-vs-knight': (rng) => {
    const board = empty()
    // Domination: a knight stranded in a corner, far from its own king. Your king on the
    // inward-diagonal square covers both of its flight squares; your rook either attacks
    // it along its file/rank or harvests it from afar while the enemy king cannot rescue.
    const cf = pick(rng, [0, 7] as const)
    const cr = pick(rng, [0, 7] as const)
    const knightSq = sq(cf, cr)
    board[knightSq] = { role: 'd', type: 'n' }
    board[sq(cf === 0 ? 1 : 6, cr === 0 ? 1 : 6)] = { role: 'a', type: 'k' }
    const flights: number[] = []
    for (const [df, dr] of [
      [1, 2],
      [2, 1],
      [-1, 2],
      [-2, 1],
      [1, -2],
      [2, -1],
      [-1, -2],
      [-2, -1],
    ] as const) {
      const f = cf + df
      const r = cr + dr
      if (f >= 0 && !(f > 7) && r >= 0 && !(r > 7)) flights.push(sq(f, r))
    }
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, knightSq) >= 4)) return null
    const dkSq = ALL.find((s) => board[s]?.type === 'k' && board[s]?.role === 'd')!
    const dkFile = fileOf(dkSq)
    const dkRank = rankOf(dkSq)
    if (0.5 > rng()) {
      const line = ALL.filter((s) => (fileOf(s) === cf || rankOf(s) === cr) && !board[s] && fileOf(s) !== dkFile && rankOf(s) !== dkRank)
      if (!place(board, rng, 'a', 'r', line)) return null
    } else if (
      !placeNear(board, rng, 'a', 'r', ALL, (s) => !flights.includes(s) && chebyshev(s, dkSq) >= 2 && fileOf(s) !== dkFile && rankOf(s) !== dkRank)
    ) {
      return null
    }
    return board
  },
  'wrong-bishop': (rng) => {
    const board = empty()
    // rook pawn + bishop that does not control the corner: drawn by construction, hold it
    const pf = pick(rng, [0, 7] as const)
    const pawn = sq(pf, 2 + int(rng, 4))
    board[pawn] = { role: 'a', type: 'p' }
    const corner = sq(pf, 7)
    if (!place(board, rng, 'a', 'b', ALL.filter((s) => parity(s) !== parity(corner)))) return null
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, corner) <= 2)) return null
    if (!place(board, rng, 'a', 'k', ALL)) return null
    return board
  },
  'bishop-and-pawn': (rng) => {
    const board = empty()
    // Mirror of wrong-bishop with the parity flipped: the bishop controls the corner
    // square, the enemy king starts too far from it, and your king escorts the pawn home.
    const pf = pick(rng, [0, 7] as const)
    const pawn = sq(pf, 2 + int(rng, 4))
    board[pawn] = { role: 'a', type: 'p' }
    const corner = sq(pf, 7)
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, corner) >= 3 && chebyshev(s, pawn) >= 2)) return null
    const dkSq = ALL.find((s) => board[s]?.type === 'k' && board[s]?.role === 'd')!
    if (!placeNear(board, rng, 'a', 'b', ALL, (s) => parity(s) === parity(corner) && fileOf(s) !== pf && chebyshev(s, dkSq) >= 2)) return null
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => !(chebyshev(s, pawn) > 3))) return null
    return board
  },
  'knight-and-pawn': (rng) => {
    const board = empty()
    // Your king escorts the pawn while your knight already watches the queening square,
    // so the defender's king can never take the pawn on its last step.
    const pf = 1 + int(rng, 6)
    const pawn = sq(pf, 3 + int(rng, 3))
    board[pawn] = { role: 'a', type: 'p' }
    const promo = sq(pf, 7)
    const guardSquares = [
      [pf - 1, 5],
      [pf + 1, 5],
      [pf - 2, 6],
      [pf + 2, 6],
    ]
      .filter(([f, r]) => f >= 0 && !(f > 7) && r >= 0 && !(r > 7) && !(chebyshev(sq(f, r), pawn) > 3))
      .map(([f, r]) => sq(f, r))
    if (!guardSquares.length) return null
    const knightSq = pick(rng, guardSquares)
    board[knightSq] = { role: 'a', type: 'n' }
    const akSq = pick(rng, ALL.filter((s) => !board[s] && chebyshev(s, pawn) >= 1 && !(chebyshev(s, pawn) > 2)))
    board[akSq] = { role: 'a', type: 'k' }
    if (
      !placeNear(
        board,
        rng,
        'd',
        'k',
        ALL,
        (s) =>
          chebyshev(s, pawn) >= 2 &&
          !(chebyshev(s, pawn) > 4) &&
          chebyshev(s, promo) >= 2 &&
          chebyshev(s, knightSq) >= 2 &&
          chebyshev(s, akSq) >= 2,
      )
    )
      return null
    return board
  },
  'opposite-bishops': (rng) => {
    const board = empty()
    const wing = pick(rng, [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
    ] as const)
    const files = [...wing]
    const f1 = files.splice(int(rng, files.length), 1)[0]
    const f2 = files.splice(int(rng, files.length), 1)[0]
    board[sq(f1, 2 + int(rng, 3))] = { role: 'a', type: 'p' }
    board[sq(f2, 2 + int(rng, 3))] = { role: 'a', type: 'p' }
    const b1 = pick(rng, ALL.filter((s) => !board[s]))
    board[b1] = { role: 'a', type: 'b' }
    if (!place(board, rng, 'd', 'b', ALL.filter((s) => parity(s) !== parity(b1)))) return null
    const center = where((s) => fileOf(s) >= 1 && fileOf(s) <= 6 && rankOf(s) >= 1 && rankOf(s) <= 6)
    if (!place(board, rng, 'a', 'k', center)) return null
    if (!place(board, rng, 'd', 'k', center)) return null
    return board
  },

  'q-vs-pawn': (rng) => {
    const board = empty()
    // a pawn one step from queen, its king close enough to protect it
    const pawn = sq(int(rng, 8), 1)
    board[pawn] = { role: 'd', type: 'p' }
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, pawn) <= 2)) return null
    if (!place(board, rng, 'a', 'k', ranksBetween(2, 6))) return null
    if (!place(board, rng, 'a', 'q', ALL)) return null
    return board
  },
  'q-vs-rook': scatter([
    { role: 'a', type: 'k' },
    { role: 'a', type: 'q' },
    { role: 'd', type: 'k' },
    { role: 'd', type: 'r' },
  ]),
  'rook-vs-bishop': (rng) => {
    const board = empty()
    // The domination mate (EG36 family): the enemy king is cornered on the back rank, your king
    // covers the flights on the rank in front of it, and the bishop can only delay by interposing
    // next to the corner — where your rook takes it with mate. Your rook attacks the bishop
    // up its file from below (EG36's Rf2!), so the bishop retreats onto the interposition square.
    const cf = pick(rng, [0, 7] as const)
    const inward = cf === 0 ? 1 : -1
    const dkf = pick(rng, [cf, cf + inward] as const)
    board[sq(dkf, 7)] = { role: 'd', type: 'k' }
    const kingFiles = [0, 1, 2, 3].map((k) => dkf + k * inward).filter((f) => f >= 0 && !(f > 7))
    const kingSpots = kingFiles.flatMap((f) => [sq(f, 5), sq(f, 4)]).filter((s) => !board[s])
    board[pick(rng, kingSpots)] = { role: 'a', type: 'k' }
    const interpose = sq(dkf + inward, 7)
    const bishopSpots = ALL.filter(
      (s) =>
        Math.abs(fileOf(s) - fileOf(interpose)) === 7 - rankOf(s) &&
        rankOf(s) >= 2 &&
        rankOf(s) <= 6 &&
        fileOf(s) !== dkf &&
        !board[s],
    )
    if (!bishopSpots.length) return null
    const bishopSq = pick(rng, bishopSpots)
    board[bishopSq] = { role: 'd', type: 'b' }
    const rookSpots = ranksBetween(0, 3).filter(
      (s) => fileOf(s) === fileOf(bishopSq) && rankOf(s) < rankOf(bishopSq) && !board[s],
    )
    if (!place(board, rng, 'a', 'r', rookSpots)) return null
    return board
  },
  'rook-vs-pawn': (rng) => {
    const board = empty()
    // A pawn race against the rook: the pawn is far advanced and escorted by its king.
    // Cut it off, take it, and mate with the rook.
    const pf = int(rng, 8)
    const pawn = sq(pf, pick(rng, [4, 5, 5, 6] as const))
    board[pawn] = { role: 'd', type: 'p' }
    if (!placeNear(board, rng, 'd', 'k', ALL, (s) => chebyshev(s, pawn) <= 2)) return null
    if (!placeNear(board, rng, 'a', 'k', ALL, (s) => chebyshev(s, pawn) >= 3)) return null
    if (!place(board, rng, 'a', 'r', ALL)) return null
    return board
  },
  'queen-and-pawn-vs-queen': (rng) => {
    const board = empty()
    // Lifting the blockade (EG180): the enemy queen sits on the queening square, the enemy king
    // stands far away on a diagonal your queen can check along, and your own king stays clear of
    // the collision. Queen transfers with check, the pawn queens, and the queens trade off.
    const pf = 1 + int(rng, 6)
    const pawn = sq(pf, 6)
    board[pawn] = { role: 'a', type: 'p' }
    board[sq(pf, 7)] = { role: 'd', type: 'q' }
    // the checking square: one step diagonally below the pawn, on either side
    const cf = pick(rng, [pf - 1, pf + 1] as const)
    const onCheckDiagonal = (s: number) => Math.abs(fileOf(s) - cf) === Math.abs(rankOf(s) - 5)
    // the enemy king stands on a diagonal through the checking square, far from the pawn
    const kingSpots = ALL.filter(
      (s) => onCheckDiagonal(s) && rankOf(s) <= 2 && chebyshev(s, pawn) >= 4 && !board[s],
    )
    if (!kingSpots.length) return null
    const dkSq = pick(rng, kingSpots)
    board[dkSq] = { role: 'd', type: 'k' }
    // your king stays near your corner, off both checking diagonals so it never blocks the transfer
    if (
      !placeNear(
        board,
        rng,
        'a',
        'k',
        ALL,
        (s) => rankOf(s) <= 2 && Math.abs(fileOf(s) - pf) <= 3 && chebyshev(s, dkSq) >= 2 && !onCheckDiagonal(s),
      )
    )
      return null
    // your queen starts on a diagonal through the checking square (the transfer is one move away)
    // but must not already check the enemy king along a file, rank or diagonal
    const queenSpots = ALL.filter(
      (s) =>
        onCheckDiagonal(s) &&
        rankOf(s) < 5 &&
        !board[s] &&
        chebyshev(s, dkSq) >= 2 &&
        fileOf(s) !== fileOf(dkSq) &&
        rankOf(s) !== rankOf(dkSq) &&
        Math.abs(fileOf(s) - fileOf(dkSq)) !== Math.abs(rankOf(s) - rankOf(dkSq)),
    )
    if (!queenSpots.length) return null
    board[pick(rng, queenSpots)] = { role: 'a', type: 'q' }
    return board
  },
}


function toFen(board: Board, attackerColor: 'w' | 'b'): string {
  const rows: string[] = []
  for (let r = 7; r >= 0; r--) {
    let row = ''
    let emptyRun = 0
    for (let f = 0; f < 8; f++) {
      const p = board[sq(f, r)]
      if (!p) {
        emptyRun++
        continue
      }
      if (emptyRun) {
        row += emptyRun
        emptyRun = 0
      }
      // 'a' is always the attacker's color, lowercase once the board was mirrored for Black
      const white = (p.role === 'a') === (attackerColor === 'w')
      row += white ? p.type.toUpperCase() : p.type
    }
    if (emptyRun) row += emptyRun
    rows.push(row)
  }
  return `${rows.join('/')} ${attackerColor} - - 0 1`
}

/** Mirrors vertically when the attacker plays Black; roles stay attached to their pieces. */
function normalize(board: Board, attackerColor: 'w' | 'b'): Board {
  if (attackerColor === 'w') return board
  // mirror vertically; the attacker stays 'a' but becomes the black pieces
  const out = empty()
  for (let s = 0; s < 64; s++) {
    const p = board[s]
    if (p) out[sq(fileOf(s), 7 - rankOf(s))] = p
  }
  return out
}

/** The two kings are always present by construction; they may never stand adjacent. */
function kingsApart(board: Board): boolean {
  const kings = ALL.filter((s) => board[s]?.type === 'k')
  return kings.length === 2 && chebyshev(kings[0], kings[1]) >= 2
}

/** chess.js legality plus the trainer's own rules: side to move not in check, game not already over. */
export function playable(fen: string): boolean {
  try {
    const c = new Chess(fen)
    if (c.inCheck()) return false
    if (c.isGameOver()) return false
    return true
  } catch {
    return false
  }
}

export interface GeneratedPosition {
  fen: string
  /** the color the user plays */
  userColor: 'w' | 'b'
  /** the color of the attacking side (the engine in hold goals) */
  attackerColor: 'w' | 'b'
  seed: number
}

/**
 * One reproducible position for the pattern: same seed and user color, same FEN. Internal retries
 * (illegal placements rejected by chess.js) consume the seeded stream, so positions never depend
 * on wall-clock randomness.
 */
export function generatePosition(pattern: EndgamePattern, seed: number, userColor: 'w' | 'b'): GeneratedPosition {
  const build = builders[pattern.id]
  if (!build) throw new Error(`no generator for pattern ${pattern.id}`)
  const rng = mulberry32(seed)
  const attackerColor = userRole(pattern) === 'attacker' ? userColor : userColor === 'w' ? 'b' : 'w'
  for (let attempt = 0; attempt < 500; attempt++) {
    const board = build(rng)
    if (!board) continue
    const oriented = normalize(board, attackerColor)
    if (!kingsApart(oriented)) continue
    const fen = toFen(oriented, attackerColor)
    if (playable(fen)) return { fen, userColor, attackerColor, seed }
  }
  throw new Error(`could not generate a legal position for ${pattern.id}`)
}

/** Every pattern id must have a builder: exported for the curriculum integrity test. */
export function hasBuilder(patternId: string): boolean {
  return patternId in builders && PATTERN_BY_ID.has(patternId)
}

/** Piece multiset of one color in a FEN board section, kings included — for tests. */
export function pieceCounts(fen: string, color: 'w' | 'b'): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const ch of fen.split(' ')[0]) {
    if (!/[kqrbnp]/i.test(ch)) continue
    const white = ch === ch.toUpperCase()
    if ((color === 'w') === white) {
      const t = ch.toLowerCase()
      counts[t] = (counts[t] ?? 0) + 1
    }
  }
  return counts
}
