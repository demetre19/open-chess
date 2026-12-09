// Content gate for one system's variation tree (src/features/lessons/systems/variations/sys/<system>.ts):
//   npx vite-node scripts/check-variations.mts london [--no-engine]
//  1. structure: ids unique, every line legal, every node on the system's tree (or kind 'trap')
//  2. coverage: every branch edge of the system's drill lines lands in an authored node
//  3. text: en+es everywhere, English within the caps, the trainee's point of view (you/your)
//  4. board: arrows are well-formed squares; example moves legal from the node's position
//  5. overlays: content-staging/<system>-variations.{fr,it,zh,ja,pl}.json hold every text
//  6. engine (native stockfish): your moves in each example, and plan arrows that are legal moves
//     right now, within MARGIN of the engine's best
// Exits 1 on any failure and prints every problem.
import { spawn } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { epd } from '../src/chess/util'
import { after } from '../src/features/lessons/systems/build'
import { branchEdges, ownerOf, variationsOf } from '../src/features/lessons/systems/variations/tree'
import { CAPS, type VariationNode } from '../src/features/lessons/systems/variations/types'
import { SYSTEMS } from '../src/features/lessons/systems'

const system = process.argv[2]
if (!system) throw new Error('usage: check-variations.mts <system> [--no-engine]')
const engineOn = !process.argv.includes('--no-engine')
const DEPTH = Number(process.env.DEPTH ?? 16)
const MARGIN = Number(process.env.MARGIN ?? 80)
const info = SYSTEMS.find((s) => s.id === system)
const v = variationsOf(system)
const problems: string[] = []
const bad = (s: string) => problems.push(s)
if (!info) bad(`unknown system ${system}`)
if (!v) bad(`no variations file exports system '${system}' (src/features/lessons/systems/variations/sys/${system}.ts)`)
if (!info || !v) {
  console.log(problems.join('\n'))
  process.exit(1)
}

const SQ = /^[a-h][1-8][a-h][1-8]$/
const texts: [string, { en: string; es: string } | undefined, number][] = []
texts.push(['root.you', v.root.you, CAPS.you], ['root.plan', v.root.plan, CAPS.plan])
const nodeFen = new Map<string, string>()

// 1 + 4: structure, legality, board
const ids = new Set<string>()
for (const n of v.nodes) {
  if (ids.has(n.id) || n.id === 'root') bad(`duplicate or reserved id ${n.id}`)
  ids.add(n.id)
  for (const line of [n.line, ...(n.also ?? [])]) {
    let fen: string
    try {
      fen = after(line)
    } catch (e) {
      bad(`${n.id}: ${(e as Error).message}`)
      continue
    }
    if (line === n.line) nodeFen.set(n.id, fen)
    if (fen.split(' ')[1] !== info.side) bad(`${n.id}: "${line}" must end just after THEIR move (you to move)`)
    if (n.kind !== 'trap' && ownerOf(system, fen) !== n.id) bad(`${n.id}: "${line}" is not on the system's drill lines (owner ${ownerOf(system, fen)}); mark it kind 'trap' or fix the line`)
  }
  texts.push([`${n.id}.name`, n.name, CAPS.name], [`${n.id}.you`, n.you, CAPS.you], [`${n.id}.plan`, n.plan, CAPS.plan])
  if (n.watch) texts.push([`${n.id}.watch`, n.watch, CAPS.watch])
  if (n.example) texts.push([`${n.id}.example`, n.example.caption, CAPS.caption])
  for (const [f, a] of [['planArrows', n.planArrows], ['watchArrows', n.watchArrows]] as const)
    for (const u of (a ?? '').split(/\s+/).filter(Boolean)) if (!SQ.test(u)) bad(`${n.id}: ${f} "${u}" is not from-to squares`)
  if (n.example && nodeFen.has(n.id))
    try {
      after(n.example.moves, nodeFen.get(n.id))
    } catch (e) {
      bad(`${n.id} example: ${(e as Error).message}`)
    }
}
for (const u of (v.root.planArrows ?? '').split(/\s+/).filter(Boolean)) if (!SQ.test(u)) bad(`root: planArrows "${u}"`)

// 2: coverage
const nodeEpds = new Set(v.nodes.flatMap((n) => [n.line, ...(n.also ?? [])]).flatMap((line) => {
  try {
    return [epd(after(line))]
  } catch {
    return []
  }
}))
const edges = branchEdges(system)
for (const e of edges) if (!nodeEpds.has(epd(after(e.line)))) bad(`branch "${e.line}" has no node (add one, or list it in a node's also)`)

// 3: text
for (const [path, t, cap] of texts) {
  if (!t?.en || !t?.es) {
    bad(`${path}: needs en+es`)
    continue
  }
  if (t.en.length > cap) bad(`${path}: ${t.en.length} chars, cap ${cap}`)
  const field = path.split('.').pop()
  if ((field === 'you' || field === 'plan') && !/\b(you|your)\b/i.test(t.en)) bad(`${path}: speak to the trainee (you/your): "${t.en}"`)
  if (/^(White|Black) (should|must|wants)/.test(t.en)) bad(`${path}: third person — say "you": "${t.en}"`)
}

// 5: overlays
for (const lang of ['fr', 'it', 'zh', 'ja', 'pl']) {
  const f = `content-staging/${system}-variations.${lang}.json`
  if (!existsSync(f)) {
    bad(`${lang}: ${f} missing`)
    continue
  }
  const o = JSON.parse(readFileSync(f, 'utf8'))?.variations?.[system] ?? {}
  for (const [path] of texts) {
    const [id, field] = path.split('.')
    if (typeof o[id]?.[field] !== 'string' || !o[id][field].trim()) bad(`${lang}: variations.${system}.${path} missing`)
  }
}

// 6: engine
if (engineOn && !problems.length) {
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
  send('uci')
  send('setoption name Threads value 4')
  const cp = (fen: string, only?: string) =>
    new Promise<{ best: string; v: number }>((res) => {
      let val = 0
      waiters.push((line) => {
        const m = line.match(/ score (cp|mate) (-?\d+)/)
        if (m && line.includes(' pv ')) val = m[1] === 'cp' ? +m[2] : +m[2] > 0 ? 100000 - +m[2] : -100000 - +m[2]
        if (line.startsWith('bestmove')) {
          res({ best: line.split(' ')[1], v: val })
          return true
        }
        return false
      })
      send(`position fen ${fen}`)
      send(`go depth ${DEPTH}${only ? ` searchmoves ${only}` : ''}`)
    })
  const gap = async (fen: string, uci: string) => {
    const best = await cp(fen)
    if (best.best === uci) return { gap: 0, best: best.best }
    return { gap: best.v - (await cp(fen, uci)).v, best: best.best }
  }
  const check = async (n: VariationNode) => {
    const start = nodeFen.get(n.id)!
    const legalNow = new Set(new Chess(start).moves({ verbose: true }).map((m) => m.from + m.to))
    for (const u of (n.planArrows ?? '').split(/\s+/).filter((x) => legalNow.has(x))) {
      const g = await gap(start, u)
      if (g.gap > MARGIN) bad(`${n.id}: plan arrow ${u} is ${g.gap}cp worse than ${g.best}`)
    }
    if (!n.example) return
    const c = new Chess(start)
    for (const san of n.example.moves.split(/\s+/).filter(Boolean)) {
      const fen = c.fen()
      const m = c.move(san)
      if (m.color !== info.side) continue
      const g = await gap(fen, m.from + m.to + (m.promotion ?? ''))
      if (g.gap > MARGIN) bad(`${n.id} example: ${san} is ${g.gap}cp worse than ${g.best}`)
    }
  }
  for (const n of v.nodes) await check(n)
  sf.kill()
}

if (problems.length) {
  console.log(problems.map((p) => `  - ${p}`).join('\n'))
  console.log(`FAIL: ${problems.length} problem(s) in ${system} variations`)
  process.exit(1)
}
console.log(`OK: ${system} — ${v.nodes.length} variations, ${edges.length} branch edges covered — structure, text, overlays${engineOn ? ', engine' : ''} all green`)
