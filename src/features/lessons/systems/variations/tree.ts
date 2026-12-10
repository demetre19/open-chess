import { Chess } from 'chess.js'
import { epd } from '../../../../chess/util'
import DRILLS from '../drills.json'
import { VARIATIONS } from './registry'
import type { SystemVariations, VariationNode } from './types'

/**
 * The variation index of a system: which variation every position of its lines belongs to.
 * Built once per system from its drill lines plus the authored nodes; looked up by EPD, so a
 * transposition lands in the same variation as the main move order.
 */

const drills = DRILLS as Record<string, { side: 'w' | 'b'; lines: string[] }>

interface Index {
  side: 'w' | 'b'
  /** every position of the system's lines → id of the variation it belongs to ('root' before any branch) */
  owner: Map<string, string>
  nodes: Map<string, VariationNode>
}

const START = new Chess().fen()
const cache = new Map<string, Index | null>()

/** Positions (as EPD) along a SAN line from the start, the start included. */
function walk(line: string): string[] {
  const c = new Chess()
  const out = [epd(c.fen())]
  for (const san of line.split(/\s+/).filter(Boolean)) {
    c.move(san)
    out.push(epd(c.fen()))
  }
  return out
}

function build(system: string): Index | null {
  const v = VARIATIONS[system]
  const d = drills[system]
  if (!v || !d) return null
  const nodeAt = new Map<string, string>()
  const nodes = new Map<string, VariationNode>()
  for (const n of v.nodes) {
    nodes.set(n.id, n)
    for (const line of [n.line, ...(n.also ?? [])]) nodeAt.set(walk(line).at(-1)!, n.id)
  }
  const owner = new Map<string, string>()
  // drill lines first: they are the tree; node lines add trap and side lines the drills leave out
  for (const line of [...d.lines, ...v.nodes.flatMap((n) => [n.line, ...(n.also ?? [])])]) {
    let current = 'root'
    for (const key of walk(line)) {
      current = nodeAt.get(key) ?? current
      if (!owner.has(key)) owner.set(key, current)
    }
  }
  return { side: d.side, owner, nodes }
}

function indexOf(system: string): Index | null {
  if (!cache.has(system)) cache.set(system, build(system))
  return cache.get(system)!
}

export function variationsOf(system: string): SystemVariations | null {
  return VARIATIONS[system] ?? null
}

export interface VariationSpot {
  system: string
  /** the variation the game is in; null while still in the system's common trunk */
  node: VariationNode | null
  /** 'in': the position is on the system's lines; otherwise who played the move that left them */
  state: 'in' | 'they-left' | 'you-left'
  /** index in `fens` of the last position on the system's lines */
  at: number
}

/**
 * Where a game stands in a system's tree. `fens` are the game's positions in order, the current
 * one last. The latest position on the tree decides — not the deepest node, not the move order.
 */
export function locate(system: string, fens: string[]): VariationSpot | null {
  const ix = indexOf(system)
  if (!ix) return null
  for (let k = fens.length - 1; k >= 0; k--) {
    // the start position is on every system's lines: once the game has left it behind,
    // a scan that reaches it has left the system before the first move, which means nothing
    if (k === 0 && fens.length > 1) return null
    const id = ix.owner.get(epd(fens[k]))
    if (id === undefined) continue
    const node = id === 'root' ? null : ix.nodes.get(id)!
    if (k === fens.length - 1) return { system, node, state: 'in', at: k }
    const mover = fens[k].split(' ')[1]
    return { system, node, state: mover === ix.side ? 'you-left' : 'they-left', at: k }
  }
  return null
}

/**
 * Which of the systems with a variation tree the learner is playing, judged by their own moves:
 * the system whose lines hold the most positions reached right after the learner moved. A tie
 * (say Queen's Gambit and Catalan before g3) names nobody — the coach waits for the next move.
 */
export function pickSystem(fens: string[], color: 'w' | 'b'): string | null {
  if (!fens.length) return null
  let best: string | null = null
  let bestScore = 0
  let tie = false
  for (const system of Object.keys(VARIATIONS)) {
    const ix = indexOf(system)
    if (!ix || ix.side !== color) continue
    // the current position must be on the tree: 3.Bb5 shares the Italian's trunk, but the
    // game has left it — naming Italian there would coach a position the system never plays
    if (!ix.owner.has(epd(fens[fens.length - 1]))) continue
    let score = 0
    for (const fen of fens) if (fen.split(' ')[1] !== color && fen !== START && ix.owner.has(epd(fen))) score++
    if (score > bestScore) {
      best = system
      bestScore = score
      tie = false
    } else if (score === bestScore && score > 0) tie = true
  }
  return tie ? null : best
}

/**
 * The branch edges of a system's drill lines: each reply of the opponent at a position where the
 * lines offer them more than one. Every edge must land in an authored node — the checker's gate.
 */
export function branchEdges(system: string): { line: string; san: string }[] {
  const d = drills[system]
  if (!d) return []
  const children = new Map<string, Map<string, string>>() // parent epd → san → line through it
  for (const line of d.lines) {
    const c = new Chess()
    const sans = line.split(' ')
    for (const [i, san] of sans.entries()) {
      const key = epd(c.fen())
      const toMove = c.turn()
      c.move(san)
      if (toMove === d.side) continue
      const kids = children.get(key) ?? new Map<string, string>()
      if (!kids.has(san)) kids.set(san, sans.slice(0, i + 1).join(' '))
      children.set(key, kids)
    }
  }
  const out: { line: string; san: string }[] = []
  for (const kids of children.values()) if (kids.size > 1) for (const [san, line] of kids) out.push({ line, san })
  return out
}

/** The variation id a position belongs to, for the checker and tests. */
export function ownerOf(system: string, fen: string): string | undefined {
  return indexOf(system)?.owner.get(epd(fen))
}
