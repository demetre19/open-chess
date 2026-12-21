// Mines the app's own Lichess puzzle buckets (public/data/puzzles/r*.json) for genuine
// brilliancies: rows tagged "sacrifice" whose first solution move really is a sacrifice
// (moved piece en prise, net loss >= 2 pawns), confirmed as the engine's own best move.
// Writes public/data/brilliancy/find.json: compact rows for the Find drill, stratified
// across rating bands. Run on a machine with the stockfish binary; not part of the build.
//
//   node scripts/build-brilliancy.mjs            # full run
//   SAMPLE=200 node scripts/build-brilliancy.mjs # quick yield probe
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { Chess } from 'chess.js'

const DEPTH = Number(process.env.DEPTH ?? 15)
const WORKERS = Number(process.env.WORKERS ?? 8)
const SAMPLE = Number(process.env.SAMPLE ?? 0)
const PER_BAND_CAP = Number(process.env.PER_BAND_CAP ?? 120)
const PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

function playUci(chess, uci) {
  return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })
}

// faithful port of src/features/review/classify.ts isSacrifice — keep them in sync
function isSacrifice(fenBefore, uci) {
  const c = new Chess(fenBefore)
  const mover = c.turn()
  const captured = c.get(uci.slice(2, 4))
  let move
  try {
    move = playUci(c, uci)
  } catch {
    return false
  }
  if (!move) return false
  const to = move.to
  const piece = c.get(to)
  if (!piece || piece.type === 'p' || piece.type === 'k') return false
  const value = move.promotion ? PIECE_VALUE.p : PIECE_VALUE[piece.type]
  const gained = captured ? PIECE_VALUE[captured.type] : 0
  const attackers = [...new Set(c.moves({ verbose: true }).filter((m) => m.to === to).map((m) => m.from))]
  if (!attackers.length) return false
  const defenders = c.attackers(to, mover)
  const cheapest = Math.min(...attackers.map((sq) => PIECE_VALUE[c.get(sq).type] || 100))
  const netLoss = value - gained
  return netLoss >= 2 && (defenders.length === 0 || cheapest < value)
}

// lichess win%: cp from the side to move's POV
function winPercent(cp) {
  const x = Math.max(-1000, Math.min(1000, cp))
  return Math.round((50 + 50 * (2 / (1 + Math.exp(-0.00368208 * x)) - 1)) * 10) / 10
}

/* ---------------------------------- stockfish worker pool ---------------------------------- */

class SF {
  constructor() {
    this.proc = spawn('stockfish', [])
    this.buf = ''
    this.queue = []
    this.current = null
    this.proc.stdout.setEncoding('utf8')
    this.proc.stdout.on('data', (d) => this.onData(d))
    this.proc.stderr.on('data', () => {})
    this.send('uci')
  }
  send(s) {
    this.proc.stdin.write(s + '\n')
  }
  onData(d) {
    this.buf += d
    let i
    while ((i = this.buf.indexOf('\n')) !== -1) {
      const line = this.buf.slice(0, i)
      this.buf = this.buf.slice(i + 1)
      this.onLine(line)
    }
  }
  onLine(line) {
    const cur = this.current
    if (!cur) return
    if (line.startsWith('info') && line.includes(' multipv ')) {
      const mpv = +(/ multipv (\d+)/.exec(line)?.[1] ?? 0)
      const depth = +(/ depth (\d+)/.exec(line)?.[1] ?? 0)
      const scoreM = / score (cp|mate) (-?\d+)/.exec(line)
      if (scoreM && mpv >= 1 && mpv <= 2) {
        // mate scores: report as big cp from the side to move
        let cp = +scoreM[2]
        if (scoreM[1] === 'mate') cp = cp === 0 ? 0 : (cp > 0 ? 1 : -1) * (10000 - Math.abs(cp) * 10)
        if (!cur.scores[mpv] || depth > cur.scores[mpv].depth) cur.scores[mpv] = { cp, depth }
      }
      const pvM = / pv ((?:[a-h][1-8][a-h][1-8][qrbn]?\s*)+)/.exec(line)
      if (mpv === 1 && pvM) cur.pv = pvM[1].trim().split(/\s+/)
    }
    if (line.startsWith('bestmove')) {
      const { resolve } = cur
      this.current = null
      resolve({ scores: cur.scores, pv: cur.pv ?? [] })
      this.pump()
    }
  }
  analyze(fen) {
    return new Promise((resolve) => {
      this.queue.push({ fen, resolve })
      this.pump()
    })
  }
  pump() {
    if (this.current || !this.queue.length) return
    const job = this.queue.shift()
    this.current = { ...job, scores: {}, pv: [] }
    this.send(`setoption name MultiPV value 2`)
    this.send(`position fen ${job.fen}`)
    this.send(`go depth ${DEPTH}`)
  }
  close() {
    this.proc.kill()
  }
}

/* ---------------------------------- scan ---------------------------------- */

function* candidates() {
  for (const f of readdirSync('public/data/puzzles').filter((f) => /^r\d+\.json$/.test(f)).sort()) {
    for (const row of JSON.parse(readFileSync(`public/data/puzzles/${f}`, 'utf8'))) {
      const [id, fen, movesStr, rating, themes] = row
      if (!themes.split(' ').includes('sacrifice')) continue
      const moves = movesStr.split(' ')
      if (moves.length < 2) continue
      yield { id, fen, moves, rating }
    }
  }
}

const epd = (fen) => fen.split(' ').slice(0, 4).join(' ')

async function main() {
  const all = [...candidates()]
  console.log(`sacrifice-tagged rows: ${all.length}`)
  const pool = Array.from({ length: WORKERS }, () => new SF())
  await new Promise((r) => setTimeout(r, 400)) // uci handshake

  // cheap pre-filter: the first solution move must pass the strict sacrifice test
  const pre = []
  const seen = new Set()
  for (const c of all) {
    try {
      const chess = new Chess(c.fen)
      playUci(chess, c.moves[0]) // opponent setup
      const solverFen = chess.fen()
      if (!isSacrifice(solverFen, c.moves[1])) continue
      const key = epd(solverFen)
      if (seen.has(key)) continue
      seen.add(key)
      pre.push({ ...c, solverFen })
    } catch {
      continue
    }
  }
  console.log(`strict sacrifice pre-filter: ${pre.length}`)
  const work = SAMPLE ? pre.slice(0, SAMPLE) : pre

  let done = 0
  let kept = 0
  const keptRows = []
  const bandCounts = new Map()
  // bounded parallelism across the worker pool
  const lanes = Array.from({ length: WORKERS }, async (_, lane) => {
    for (let i = lane; i < work.length; i += WORKERS) {
      // each lane uses its own stockfish instance: rebind analyze to the lane's worker
      const item = work[i]
      const w = pool[lane]
      const { scores, pv } = await w.analyze(item.solverFen)
      done++
      const best = scores[1]
      const second = scores[2]
      if (!best || best.depth < DEPTH - 2) continue
      if (!pv.length || pv[0] !== item.moves[1]) continue
      const winBefore = winPercent(best.cp)
      if (winBefore >= 97) continue
      const gap = second ? Math.max(0, Math.round(winBefore - winPercent(second.cp))) : null
      const band = Math.floor(Math.max(400, Math.min(2900, item.rating)) / 100) * 100
      keptRows.push({
        band,
        row: [item.id, item.solverFen, item.moves[1], item.moves.slice(1).join(' '), item.rating, Math.round(winBefore), gap],
      })
      kept++
      if (kept % 200 === 0) console.log(`kept ${kept} (analyzed ${done}/${work.length})`)
    }
  })
  await Promise.all(lanes)

  // stratified cap per rating band, preferring higher-rated variety within each band
  const byBand = new Map()
  for (const k of keptRows) {
    if (!byBand.has(k.band)) byBand.set(k.band, [])
    byBand.get(k.band).push(k.row)
  }
  const out = []
  for (const [band, rows] of [...byBand.entries()].sort((a, b) => a[0] - b[0])) {
    rows.sort((a, b2) => a[4] - b2[4])
    const take = rows.slice(0, PER_BAND_CAP)
    out.push(...take)
    bandCounts.set(band, take.length)
  }
  out.sort((a, b) => a[4] - b[4]) // rating ladder for the drill
  mkdirSync('public/data/brilliancy', { recursive: true })
  writeFileSync('public/data/brilliancy/find.json', JSON.stringify(out))
  console.log(`written ${out.length} rows (${(JSON.stringify(out).length / 1024).toFixed(0)} KB)`)
  console.log('bands:', Object.fromEntries(bandCounts))
  for (const w of pool) w.close()
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
