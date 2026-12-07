// Enriches the deep book snapshot with engine truth: for every position in
// public/data/book-snapshot.json, asks the lichess cloud-eval cache for the top moves and their
// centipawn evals (white-perspective), writing public/data/book-evals.json as
//   { "<epd>": { "<first-move-uci>": cp, ... , "_": depth } }
// where "_" is the search depth lichess reached — the trust signal. Castling ucis are normalized
// exactly like the frequency builder, so keys line up across both files.
//
// This is what lets the app tell "a sideline" from "a mistake" offline: a move whose eval drops
// a hundred points below the best is punishable, and the punishment is real, not authored.
//
// Usage: node scripts/enrich-book-evals.mjs [--workers 3] [--in public/data/book-snapshot.json] [--out public/data/book-evals.json]
// Resumable the same way: positions already in the output are never re-queried.

import { writeFileSync, readFileSync, existsSync } from 'node:fs'

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 ? process.argv[i + 1] : fallback
}
const WORKERS = Number(arg('workers', 1))
const IN = arg('in', 'public/data/book-snapshot.json')
const OUT = arg('out', 'public/data/book-evals.json')
const FLUSH_EVERY = 25

const fixUci = (uci) => ({ e1h1: 'e1g1', e1a1: 'e1c1', e8h8: 'e8g8', e8a8: 'e8c8' })[uci] ?? uci

async function fetchEval(fen) {
  const params = new URLSearchParams({ fen, multiPv: '3' })
  for (;;) {
    let res
    try {
      res = await fetch(`https://lichess.org/api/cloud-eval?${params}`)
    } catch {
      return null
    }
    if (res.status === 429) {
      // jittered backoff: a fixed beat just re-collides with the limit window
      const wait = 90_000 + Math.random() * 60_000
      console.log(`eval rate limited — backing off ${Math.round(wait / 1000)}s`)
      await new Promise((r) => setTimeout(r, wait))
      continue
    }
    if (!res.ok) return null // 404 means lichess has no cached eval here — skip quietly
    return res.json()
  }
}

async function main() {
  const snap = JSON.parse(readFileSync(IN, 'utf8'))
  let out = {}
  if (existsSync(OUT)) {
    out = JSON.parse(readFileSync(OUT, 'utf8'))
    console.log(`resuming: ${Object.keys(out).length} evals already cached`)
  }
  // epd keys drop the move counters; cloud-eval wants a full fen — reconstruct minimal tails
  const queue = Object.keys(snap).filter((epd) => !out[epd])
  console.log(`${queue.length} positions to evaluate`)
  let done = 0
  let missing = 0

  const flush = () => writeFileSync(OUT, JSON.stringify(out))

  const worker = async () => {
    while (queue.length) {
      const epd = queue.shift()
      const fen = `${epd} 0 1`
      const data = await fetchEval(fen)
      await new Promise((r) => setTimeout(r, 700))
      if (data?.pvs?.length) {
        const entry = {}
        for (const pv of data.pvs) {
          const first = pv.moves.split(' ')[0]
          if (first) entry[fixUci(first)] = pv.cp
        }
        entry._ = data.depth
        out[epd] = entry
      } else {
        missing++
        out[epd] = null // negative cache: do not re-ask positions lichess cannot answer
      }
      done++
      if (done % FLUSH_EVERY === 0) {
        flush()
        console.log(`${done}/${done + queue.length} evaluated (${missing} unevaluable) — object size ${Object.keys(out).length}`)
      }
    }
  }

  await Promise.all(Array.from({ length: WORKERS }, () => worker()))
  flush()
  console.log(`done: ${Object.keys(out).length} positions in ${OUT}, ${missing} had no cached eval`)
}

await main()
