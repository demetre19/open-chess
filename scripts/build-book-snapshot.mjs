// Builds public/data/book-snapshot.json: masters-book frequencies for the openings humans
// actually play, walked deep enough that drilling never needs the network. The walk is a
// priority-queue expansion from the start position — positions with more master games expand
// first, so when the position cap hits, the mainstream lines are the deep ones and the marginal
// ones are the shallow ones, which is exactly the right teaching trade-off.
//
// Usage: node scripts/build-book-snapshot.mjs [--cap 5000] [--depth 20] [--workers 3] [--out public/data/book-snapshot.json]
// Resumable: the output file is rewritten every 25 positions, and positions already in it are
// never queried again — kill and rerun any time.
//
// Format out: { "<epd>": { "<uci>": games } } — exactly what bookCache.warmBook expects.

import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs'
import { Chess } from 'chess.js'

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 ? process.argv[i + 1] : fallback
}
const CAP = Number(arg('cap', 5000))
const MAX_PLY = Number(arg('depth', 20))
const WORKERS = Number(arg('workers', 3))
const OUT = arg('out', 'public/data/book-snapshot.json')
// a move is worth expanding when enough masters play it, or it is the top move regardless —
// the floor keeps trivial sidelines from eating the budget
const SHARE_FLOOR = 0.02
const MAX_CHILDREN = 4
const FLUSH_EVERY = 25

const epdOf = (fen) => fen.split(' ').slice(0, 4).join(' ')

// the explorer writes castling king-takes-rook style (e1h1); chess.js wants e1g1 — mirrored in
// src/chess/util.ts normalizeExplorerUci, keep the two in step
const fixUci = (uci) => ({ e1h1: 'e1g1', e1a1: 'e1c1', e8h8: 'e8g8', e8a8: 'e8c8' })[uci] ?? uci

/** Positions to expand, ordered by how many master games stand behind them. */
class Queue {
  constructor() {
    this.items = [] // { epd, fen, mass, ply }
    this.seen = new Set()
  }
  push(entry) {
    if (this.seen.has(entry.epd)) return false
    this.seen.add(entry.epd)
    this.items.push(entry)
    this.items.sort((a, b) => b.mass - a.mass)
    return true
  }
  shift() {
    return this.items.shift()
  }
  get size() {
    return this.items.length
  }
}

async function fetchMoves(fen) {
  const params = new URLSearchParams({ fen, moves: '12' })
  for (;;) {
    let res
    try {
      res = await fetch(`https://explorer.lichess.ovh/masters?${params}`)
    } catch {
      return null // network failure — leave the position unexpanded, the walk goes on
    }
    if (res.status === 429) {
      console.log('rate limited — backing off 60s')
      await new Promise((r) => setTimeout(r, 60_000))
      continue
    }
    if (!res.ok) return null
    return (await res.json()).moves ?? []
  }
}

async function main() {
  let out = {}
  if (existsSync(OUT)) {
    out = JSON.parse(readFileSync(OUT, 'utf8'))
    console.log(`resuming: ${Object.keys(out).length} positions already cached`)
  }
  const start = new Chess()
  const queue = new Queue()
  // already-cached positions still seed the frontier — their children may be missing
  queue.push({ epd: epdOf(start.fen()), fen: start.fen(), mass: Infinity, ply: 0 })

  let fetched = 0
  let stopped = false
  const flush = () => {
    mkdirSync(OUT.split('/').slice(0, -1).join('/'), { recursive: true })
    writeFileSync(OUT, JSON.stringify(out))
  }

  const worker = async () => {
    while (!stopped) {
      if (Object.keys(out).length >= CAP) break
      const job = queue.shift()
      if (!job) break // frontier exhausted — nothing left humans play
      let moves = null
      if (!out[job.epd]) {
        moves = await fetchMoves(job.fen)
        if (!moves) continue
        const freq = {}
        for (const m of moves) freq[fixUci(m.uci)] = m.white + m.draws + m.black
        out[job.epd] = freq
        fetched++
        if (fetched % FLUSH_EVERY === 0) {
          flush()
          console.log(`${Object.keys(out).length} positions (${fetched} new) — queue ${queue.size} — latest ply ${job.ply}`)
        }
      } else {
        // cached already: reconstruct the moves from the cache to expand the frontier
        moves = Object.entries(out[job.epd]).map(([uci, games]) => ({ uci, white: games, draws: 0, black: 0 }))
      }
      if (job.ply >= MAX_PLY) continue
      const total = moves.reduce((s, m) => s + m.white + m.draws + m.black, 0)
      if (!total) continue
      const ranked = [...moves].sort((a, b) => b.white + b.draws + b.black - (a.white + a.draws + a.black))
      let children = 0
      for (const m of ranked) {
        if (children >= MAX_CHILDREN) break
        const games = m.white + m.draws + m.black
        if (children > 0 && games / total < SHARE_FLOOR) break
        const c = new Chess(job.fen)
        const uci = fixUci(m.uci)
        if (!c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })) continue
        queue.push({ epd: epdOf(c.fen()), fen: c.fen(), mass: games, ply: job.ply + 1 })
        children++
      }
    }
  }

  await Promise.all(Array.from({ length: WORKERS }, () => worker()))
  flush()
  const plies = Object.keys(out).length
  console.log(`done: ${plies} positions written to ${OUT} (${fetched} fetched this run)`)
}

await main()
