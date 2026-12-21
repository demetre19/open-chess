// Mines the app's own Lichess puzzle buckets (public/data/puzzles/r*.json) for genuine
// brilliancies: rows tagged "sacrifice" whose first solution move really is a sacrifice
// (moved piece en prise, net loss >= 2 pawns), confirmed as the engine's own best move.
// Writes two compact data files, stratified across rating bands:
//   public/data/brilliancy/find.json   — verified brilliant moves for the Find drill
//   public/data/brilliancy/judge.json  — verdict-tagged cases for the Judge drill:
//     's' sound: the sacrifice is best but the mover was already winning (win% >= 97)
//     'b' blunder: a different sac-shaped move in the same position, refuted by the engine
// Run on a machine with the stockfish binary; not part of the build.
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
const JUDGE_BAND_CAP = Number(process.env.JUDGE_BAND_CAP ?? 40)
const BLUNDER_PER_POSITION = 2
// a sac-shaped alternative counts as a blunder case when it costs at least this much
// win% against the best move and leaves the mover no better than this
const BLUNDER_DROP = 20
const BLUNDER_WINAFTER_MAX = 40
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

// the strict sacrifice test with c already in the post-move state — shared by the batch scan
function isSacrificePostMove(c, m, mover) {
  const piece = c.get(m.to)
  if (!piece) return false
  const value = m.promotion ? PIECE_VALUE.p : PIECE_VALUE[piece.type]
  const gained = m.captured ? PIECE_VALUE[m.captured] : 0
  const attackers = [...new Set(c.moves({ verbose: true }).filter((x) => x.to === m.to).map((x) => x.from))]
  if (!attackers.length) return false
  const defenders = c.attackers(m.to, mover)
  const cheapest = Math.min(...attackers.map((sq) => PIECE_VALUE[c.get(sq).type] || 100))
  const netLoss = value - gained
  return netLoss >= 2 && (defenders.length === 0 || cheapest < value)
}

// every legal move in the position that passes the strict sacrifice shape, minus exclusions.
// Cost discipline: one Chess instance with move/undo, and the expensive legal-capture scan only
// runs when the moved piece is attacked at all — most piece moves are not, and skip it.
function sacrificeShapedMoves(fen, excludeUci) {
  let c
  let moves
  try {
    c = new Chess(fen)
    moves = c.moves({ verbose: true })
  } catch {
    return []
  }
  const mover = c.turn()
  const enemy = mover === 'w' ? 'b' : 'w'
  const out = []
  for (const m of moves) {
    if (m.piece === 'p' || m.piece === 'k') continue
    const uci = m.from + m.to + (m.promotion ?? '')
    if (uci === excludeUci) continue
    try {
      c.move({ from: m.from, to: m.to, promotion: m.promotion })
    } catch {
      continue
    }
    // a blunder case must tempt: random piece exposures teach nothing, so only captures
    // and checks qualify — the moves a user could actually mistake for brilliancies
    const tempting = m.captured || c.inCheck()
    const attacked = tempting ? c.attackers(m.to, enemy) : []
    if (attacked.length && isSacrificePostMove(c, m, mover)) out.push(uci)
    c.undo()
  }
  return [...new Set(out)]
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
const band = (rating) => Math.floor(Math.max(400, Math.min(2900, rating)) / 100) * 100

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
      // other sac-shaped moves in the same position feed the blunder case mining
      const alts = sacrificeShapedMoves(solverFen, c.moves[1]).slice(0, BLUNDER_PER_POSITION)
      pre.push({ ...c, solverFen, alts })
    } catch {
      continue
    }
  }
  const withAlts = pre.filter((p) => p.alts.length).length
  console.log(`strict sacrifice pre-filter: ${pre.length} (positions with alt sacs: ${withAlts})`)
  // SAMPLE takes every kth row so probes span all bands instead of the first file only
  const work = SAMPLE ? pre.filter((_, i) => i % Math.ceil(pre.length / SAMPLE) === 0) : pre

  let done = 0
  let kept = 0
  let soundCount = 0
  let blunderCount = 0
  const drops = { shallow: 0, pvMismatch: 0, altEval: 0, altGate: 0 }
  const keptRows = []
  const judgeRows = []
  const lanes = Array.from({ length: WORKERS }, async (_, lane) => {
    for (let i = lane; i < work.length; i += WORKERS) {
      const item = work[i]
      const w = pool[lane]
      const { scores, pv } = await w.analyze(item.solverFen)
      done++
      const best = scores[1]
      const second = scores[2]
      if (!best || best.depth < DEPTH - 2) {
        drops.shallow++
        continue
      }
      if (!pv.length || pv[0] !== item.moves[1]) {
        drops.pvMismatch++
        continue
      }
      const winBefore = winPercent(best.cp)
      const gap = second ? Math.max(0, Math.round(winBefore - winPercent(second.cp))) : null
      const b = band(item.rating)
      if (winBefore >= 97) {
        // correct but not brave: the mover was already winning — a sound case for the Judge drill
        judgeRows.push({
          band: b,
          row: [item.id, item.solverFen, item.moves[1], 's', item.moves.slice(1).join(' '), item.rating, Math.round(winBefore), gap],
        })
        soundCount++
      } else {
        keptRows.push({
          band: b,
          row: [item.id, item.solverFen, item.moves[1], item.moves.slice(1).join(' '), item.rating, Math.round(winBefore), gap],
        })
        kept++
      }
      // blunder cases: tempting sac-shaped alternatives in the same position that the engine refutes
      for (let a = 0; a < item.alts.length; a++) {
        const alt = item.alts[a]
        try {
          const after = new Chess(item.solverFen)
          playUci(after, alt)
          const res = await w.analyze(after.fen())
          const rb = res.scores[1]
          if (!rb || rb.depth < DEPTH - 2) {
            drops.altEval++
            continue
          }
          // the eval is from the defender's POV: flip it back to the mover
          const winAfter = 100 - winPercent(rb.cp)
          const drop = Math.round(winBefore - winAfter)
          if (drop < BLUNDER_DROP || winAfter > BLUNDER_WINAFTER_MAX) {
            drops.altGate++
            continue
          }
          const line = [alt, ...res.pv.slice(0, 6)].join(' ')
          judgeRows.push({
            band: b,
            row: [`${item.id}-x${a}`, item.solverFen, alt, 'b', line, item.rating, Math.round(winBefore), drop],
          })
          blunderCount++
        } catch {
          continue
        }
      }
      if (kept % 200 === 0 && kept > 0) console.log(`kept ${kept} sound ${soundCount} blunder ${blunderCount} (analyzed ${done}/${work.length})`)
    }
  })
  await Promise.all(lanes)

  // stratified cap per rating band, preferring lower-rated variety within each band
  function stratify(rows, cap, ratingIdx) {
    const byBand = new Map()
    for (const k of rows) {
      if (!byBand.has(k.band)) byBand.set(k.band, [])
      byBand.get(k.band).push(k.row)
    }
    const out = []
    const counts = {}
    for (const [bb, rws] of [...byBand.entries()].sort((x, y) => x[0] - y[0])) {
      rws.sort((a, b2) => a[ratingIdx] - b2[ratingIdx])
      const take = rws.slice(0, cap)
      out.push(...take)
      counts[bb] = take.length
    }
    out.sort((a, b2) => a[ratingIdx] - b2[ratingIdx])
    return { out, counts }
  }

  mkdirSync('public/data/brilliancy', { recursive: true })

  const find = stratify(keptRows, PER_BAND_CAP, 4)
  writeFileSync('public/data/brilliancy/find.json', JSON.stringify(find.out))
  console.log(`find.json: ${find.out.length} rows (${(JSON.stringify(find.out).length / 1024).toFixed(0)} KB)`)
  console.log('find bands:', find.counts)

  const judge = stratify(judgeRows, JUDGE_BAND_CAP, 5)
  writeFileSync('public/data/brilliancy/judge.json', JSON.stringify(judge.out))
  console.log(`judge.json: ${judge.out.length} rows (${(JSON.stringify(judge.out).length / 1024).toFixed(0)} KB)`)
  console.log('judge bands:', judge.counts)
  console.log(`totals: kept ${kept} sound ${soundCount} blunder ${blunderCount}`)
  console.log('drops:', drops)
  for (const w of pool) w.close()
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
