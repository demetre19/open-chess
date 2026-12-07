// Builds src/features/lessons/systems/drills.json: for each opening system, the move lines its
// drill walks — harvested from the system's own lessons (every `after('…')` position, extended by
// puzzle solutions played from it), so the drill rehearses exactly the play the lessons teach.
//   npx vite-node scripts/build-system-drills.mts
// Rules: one move per position for the system's side (the majority across lines wins; a line that
// disagrees is cut where it disagrees), the system side's moves must be engine-sound (Stockfish
// depth 16, at most LOSS centipawns below best — a lesson may show a mistake, a drill never
// rehearses one), and lines that are prefixes of longer lines are dropped.
import { spawn } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { SYSTEMS } from '../src/features/lessons/systems'

const DIR = 'src/features/lessons/systems'
const LOSS = Number(process.env.LOSS ?? 60)
const DEPTH = Number(process.env.DEPTH ?? 16)

// --- engine
const sf = spawn('stockfish')
let buf = ''
const waiters: ((l: string) => boolean)[] = []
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
send('uci')
send('setoption name Threads value 6')
const evalOf = (fen: string, only?: string) =>
  new Promise<number>((res) => {
    let v = 0
    waiters.push((line) => {
      const m = line.match(/ score (cp|mate) (-?\d+)/)
      if (m && line.includes(' pv ')) v = m[1] === 'cp' ? +m[2] : +m[2] > 0 ? 100000 - +m[2] : -100000 - +m[2]
      if (line.startsWith('bestmove')) {
        res(v)
        return true
      }
      return false
    })
    send(`position fen ${fen}`)
    send(`go depth ${DEPTH}${only ? ` searchmoves ${only}` : ''}`)
  })
const cache = new Map<string, boolean>()
async function sound(fen: string, uci: string): Promise<boolean> {
  const k = fen + uci
  if (!cache.has(k)) cache.set(k, (await evalOf(fen)) - (await evalOf(fen, uci)) <= LOSS)
  return cache.get(k)!
}

// --- harvest
function harvest(src: string): string[][] {
  const lines: string[][] = []
  const consts = new Map<string, string>()
  for (const m of src.matchAll(/const (\w+) = after\((['"])([^'"]+)\2\)/g)) consts.set(m[1], m[3])
  for (const m of src.matchAll(/after\((['"])([^'"]+)\1\)/g)) lines.push(m[2].split(/\s+/).filter((s) => s && !/^\d+\.+$/.test(s)))
  // setup walks are the canonical move order the learner builds by hand: they outvote any lesson
  // position that reaches the same place another way, so the drill never contradicts the walk
  const walkConsts = new Map<string, string>()
  for (const m of src.matchAll(/const (\w+) = (['"])([^'"]+)\2\n/g)) walkConsts.set(m[1], m[3])
  for (const m of src.matchAll(/line: (?:(['"])([^'"]+)\1|(\w+))/g)) {
    const text = m[2] ?? walkConsts.get(m[3] ?? '')
    if (text) for (let k = 0; k < 10; k++) lines.push(text.split(/\s+/).filter(Boolean))
  }
  // puzzle solutions: uci(CONST, 'Ne5 …') or uci(after('…'), '…') extend their position's line
  for (const m of src.matchAll(/uci\((\w+), (['"])([^'"]+)\2\)/g)) {
    const base = consts.get(m[1])
    if (base) lines.push([...base.split(/\s+/), ...m[3].split(/\s+/)].filter((s) => s && !/^\d+\.+$/.test(s)))
  }
  for (const m of src.matchAll(/uci\(after\((['"])([^'"]+)\1\), (['"])([^'"]+)\3\)/g)) lines.push([...m[2].split(/\s+/), ...m[4].split(/\s+/)].filter(Boolean))
  return lines
}

/** SAN list → normalized SAN list (legal prefix only) */
function normalize(sans: string[]): string[] {
  const c = new Chess()
  const out: string[] = []
  for (const s of sans) {
    try {
      out.push(c.move(s).san)
    } catch {
      break
    }
  }
  return out
}

const out: Record<string, { side: 'w' | 'b'; lines: string[] }> = {}
for (const sys of SYSTEMS) {
  const file = readdirSync(DIR).find((f) => f === `${sys.id}.ts`)
  if (!file) continue
  const raw = harvest(readFileSync(`${DIR}/${file}`, 'utf8')).map(normalize).filter((l) => l.length >= 2)
  const side = sys.side
  const mine = (ply: number) => (ply % 2 === 0 ? 'w' : 'b') === side

  // majority move per system-side position
  const votes = new Map<string, Map<string, number>>()
  for (const line of raw) {
    const c = new Chess()
    for (const [ply, san] of line.entries()) {
      if (mine(ply)) {
        const k = c.fen().split(' ').slice(0, 4).join(' ')
        const v = votes.get(k) ?? new Map()
        v.set(san, (v.get(san) ?? 0) + 1)
        votes.set(k, v)
      }
      c.move(san)
    }
  }
  const chosen = new Map([...votes].map(([k, v]) => [k, [...v].sort((a, b) => b[1] - a[1])[0][0]]))

  // cut each line at the first disagreement or unsound system-side move
  const cut: string[][] = []
  for (const line of raw) {
    const c = new Chess()
    const kept: string[] = []
    for (const [ply, san] of line.entries()) {
      if (mine(ply)) {
        const k = c.fen().split(' ').slice(0, 4).join(' ')
        if (chosen.get(k) !== san) break
        const m = new Chess(c.fen()).move(san)
        if (!(await sound(c.fen(), m.from + m.to + (m.promotion ?? '')))) break
      }
      c.move(san)
      kept.push(san)
    }
    // a drill line must end on the system side's move, and contain at least two of them
    while (kept.length && !mine(kept.length - 1)) kept.pop()
    if (kept.filter((_, i) => mine(i)).length >= 2) cut.push(kept)
  }
  // drop duplicates and prefixes of longer lines
  const texts = [...new Set(cut.map((l) => l.join(' ')))]
  const lines = texts.filter((t) => !texts.some((o) => o !== t && o.startsWith(t + ' '))).sort()
  out[sys.id] = { side, lines }
  console.log(`${sys.id}: ${raw.length} harvested → ${lines.length} drill lines, longest ${Math.max(...lines.map((l) => l.split(' ').length))} plies`)
}
send('quit')
writeFileSync(`${DIR}/drills.json`, JSON.stringify(out, null, 1) + '\n')
console.log('wrote', `${DIR}/drills.json`)
process.exit(0)
