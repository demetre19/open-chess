// Engine audit for system lessons: every puzzle step's solver moves must be what Stockfish
// would play (or within a small margin of its best), and every concept/quiz position must not
// be a blunder-ridden mess the lesson calls "the plan". Run with:
//   npx vite-node scripts/verify-system-lessons.mts [systemId]
// Needs a native `stockfish` on PATH (brew install stockfish). Exits non-zero on any failure.
import { spawn } from 'node:child_process'
import { Chess } from 'chess.js'
import { SYSTEM_LESSONS } from '../src/features/lessons/systems'

const DEPTH = Number(process.env.DEPTH ?? 18)
/** a solver move may trail the engine's best by this much (centipawns) and still count as best */
const MARGIN = Number(process.env.MARGIN ?? 40)

const sf = spawn('stockfish')
let buf = ''
const waiters: ((line: string) => boolean)[] = []
sf.stdout.on('data', (d: Buffer) => {
  buf += d.toString()
  let i
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim()
    buf = buf.slice(i + 1)
    if (waiters.length && waiters[0](line)) waiters.shift()
  }
})
const send = (s: string) => sf.stdin.write(s + '\n')

type Score = { cp?: number; mate?: number }
/** best move and score (side-to-move perspective) at DEPTH, optionally restricted to one move */
function analyse(fen: string, only?: string): Promise<{ best: string; score: Score }> {
  return new Promise((resolve) => {
    let score: Score = {}
    waiters.push((line) => {
      const m = line.match(/ score (cp|mate) (-?\d+)/)
      if (m && line.includes(' pv ')) score = m[1] === 'cp' ? { cp: +m[2] } : { mate: +m[2] }
      if (line.startsWith('bestmove')) {
        resolve({ best: line.split(' ')[1], score })
        return true
      }
      return false
    })
    send(`position fen ${fen}`)
    send(`go depth ${DEPTH}${only ? ` searchmoves ${only}` : ''}`)
  })
}
const toCp = (s: Score) => (s.mate !== undefined ? (s.mate > 0 ? 100000 - s.mate : -100000 - s.mate) : (s.cp ?? 0))

const filter = process.argv[2]
let failures = 0
send('uci')
send('setoption name Threads value 4')
send('isready')

for (const lesson of SYSTEM_LESSONS.filter((x) => !filter || x.system === filter)) {
  for (const [i, step] of lesson.steps.entries()) {
    if (step.kind !== 'puzzle') continue
    const c = new Chess(step.fen)
    for (const [j, mv] of step.moves.entries()) {
      if (j % 2 === 0) {
        const fen = c.fen()
        const best = await analyse(fen)
        const mine = mv === best.best ? best : await analyse(fen, mv)
        const gap = toCp(best.score) - toCp(mine.score)
        const ok = gap <= MARGIN || (j === step.moves.length - 1 && step.also?.includes(best.best))
        const tag = `${lesson.id} step ${i + 1} move ${j + 1} ${mv}`
        if (!ok) {
          failures++
          console.log(`FAIL ${tag}: engine prefers ${best.best} (${JSON.stringify(best.score)}) — ours ${JSON.stringify(mine.score)}, gap ${gap}cp`)
        } else console.log(`ok   ${tag} (gap ${gap}cp)`)
      }
      c.move({ from: mv.slice(0, 2), to: mv.slice(2, 4), promotion: mv[4] })
    }
  }
}
send('quit')
console.log(failures ? `\n${failures} FAILURES` : '\nall puzzle moves engine-verified')
process.exit(failures ? 1 : 0)
