// Standalone content gate for one lesson module, usable before it is registered anywhere:
//   npx vite-node scripts/check-lessons.mts src/features/lessons/systems/italian.ts [--no-engine]
// Checks, for every exported Lesson[] in the module:
//  1. structure: ids unique, levels 1..n per system, steps well-formed, en+es everywhere
//  2. legality: puzzle lines legal, arrows/marks well-formed squares
//  3. overlays: content-staging/*.{fr,it,zh,ja,pl}.json cover title, intro, steps (same count),
//     why (puzzle/quiz with why), options (same count) — and system name/tagline when given --system
//  4. engine (native stockfish): each puzzle solver move within MARGIN of the best; each quiz whose
//     options all begin with a legal SAN move: the answer is the best option, and every wrong
//     option is at least GAP centipawns worse — so no quiz punishes an equally good move
// Exits 1 on any failure and prints every problem.
import { spawn } from 'node:child_process'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { Chess } from 'chess.js'
import type { Lesson } from '../src/features/lessons/lessonData'

const file = process.argv[2]
if (!file) throw new Error('usage: check-lessons.mts <module.ts> [--no-engine] [--system id]')
const engineOn = !process.argv.includes('--no-engine')
const sysArg = process.argv.indexOf('--system')
const systemIds = sysArg > 0 ? process.argv[sysArg + 1].split(',') : []
const DEPTH = Number(process.env.DEPTH ?? 18)
const MARGIN = Number(process.env.MARGIN ?? 40)
const GAP = Number(process.env.GAP ?? 25)
/** opening moves the learner rehearses by hand may trail the engine's best by this much */
const WALK_MARGIN = Number(process.env.WALK_MARGIN ?? 60)
/** traps: walking INTO a trap rehearses the trapper's dubious moves on purpose (the Englund's 1...e5,
    Scholar's Qh5) — they only must not be outright blunders; the punishing blows stay strict puzzles */
const TRAP_WALK_MARGIN = Number(process.env.TRAP_WALK_MARGIN ?? 250)

const mod = await import(resolve(file))
const lessons: Lesson[] = Object.values(mod).filter(Array.isArray).flat() as Lesson[]
const problems: string[] = []
const bad = (s: string) => problems.push(s)

// 1 + 2: structure and legality
const ids = new Set<string>()
const levels = new Map<string, number[]>()
for (const l of lessons) {
  if (ids.has(l.id)) bad(`duplicate id ${l.id}`)
  ids.add(l.id)
  for (const f of ['title', 'intro'] as const) if (!l[f]?.en || !l[f]?.es) bad(`${l.id} ${f} needs en+es`)
  if (l.category === 'systems') {
    if (!l.system || !l.level || !l.side) bad(`${l.id}: systems lessons need system, level, side`)
    // a system file's lessons all belong to the system it is checked as (copy-paste guard)
    if (systemIds.length && !systemIds.includes(l.system!)) bad(`${l.id}: system "${l.system}" is not ${systemIds.join('/')}`)
    levels.set(l.system!, [...(levels.get(l.system!) ?? []), l.level!])
  }
  if (l.steps.length < 3) bad(`${l.id}: only ${l.steps.length} steps`)
  for (const [i, st] of l.steps.entries()) {
    const tag = `${l.id} step ${i + 1}`
    let c: Chess
    try {
      c = new Chess(st.fen)
    } catch {
      bad(`${tag}: bad fen ${st.fen}`)
      continue
    }
    if (!st.text?.en || !st.text?.es) bad(`${tag}: text needs en+es`)
    if (st.kind === 'walk') {
      const w = new Chess(st.fen)
      const mine = new Set<number>()
      for (const [k, san] of st.line.split(/\s+/).filter(Boolean).entries()) {
        if (w.turn() === st.side) mine.add(k)
        try {
          w.move(san)
        } catch {
          bad(`${tag}: illegal ${san} in ${w.fen()}`)
          break
        }
      }
      if (!mine.size) bad(`${tag}: walk has no moves for ${st.side}`)
      for (const [k, n] of Object.entries(st.notes ?? {})) {
        if (!mine.has(Number(k))) bad(`${tag}: note ${k} is not on a ${st.side} move`)
        if (!n.en || !n.es) bad(`${tag}: note ${k} needs en+es`)
      }
      const plies = st.line.split(/\s+/).filter(Boolean).length
      for (const [k, n] of Object.entries(st.theirNotes ?? {})) {
        const ply = Number(k)
        if (ply < 0 || ply >= plies || mine.has(ply)) bad(`${tag}: theirNote ${k} is not on an opponent move`)
        if (!n.en || !n.es) bad(`${tag}: theirNote ${k} needs en+es`)
      }
    }
    if (st.kind !== 'practice' && st.kind !== 'walk') {
      for (const a of st.arrows ?? []) if (!/^[a-h][1-8][a-h][1-8]$/.test(a.uci)) bad(`${tag}: arrow ${a.uci}`)
      for (const m of st.marks ?? []) if (!/^[a-h][1-8]$/.test(m.square)) bad(`${tag}: mark ${m.square}`)
    }
    if (st.kind === 'quiz') {
      if (st.options.length < 2 || st.answer < 0 || st.answer >= st.options.length) bad(`${tag}: quiz answer/options`)
      for (const o of st.options) if (!o.en || !o.es) bad(`${tag}: option needs en+es`)
      if (!st.why?.en || !st.why?.es) bad(`${tag}: quiz why needs en+es`)
      // the right answer must not stand out by being the long, careful one: distractors are as full as it is
      const lens = st.options.map((o) => o.en.length)
      const others = Math.max(...lens.filter((_, k) => k !== st.answer))
      if (lens[st.answer] > others * 1.15) bad(`${tag}: the answer (${lens[st.answer]} chars) is longer than every distractor (max ${others}) — it gives itself away`)
    }
    if (st.kind === 'puzzle') {
      if (st.why && (!st.why.en || !st.why.es)) bad(`${tag}: why needs en+es`)
      for (const u of st.moves) {
        try {
          c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })
        } catch {
          bad(`${tag}: illegal ${u} in ${c.fen()}`)
          break
        }
      }
    }
  }
}
for (const [sys, lv] of levels) {
  const sorted = [...lv].sort((a, b) => a - b)
  if (sorted.some((v, i) => v !== i + 1)) bad(`${sys}: levels ${sorted} not 1..n`)
}

// 3: overlays
const LANGS = ['fr', 'it', 'zh', 'ja', 'pl']
const staged = existsSync('content-staging') ? readdirSync('content-staging') : []
for (const lang of LANGS) {
  const merged: Record<string, any> = { lessons: {}, systems: {} }
  for (const f of staged.filter((x) => x.endsWith(`.${lang}.json`))) {
    const j = JSON.parse(readFileSync(`content-staging/${f}`, 'utf8'))
    Object.assign(merged.lessons, j.lessons ?? {})
    Object.assign(merged.systems, j.systems ?? {})
  }
  for (const l of lessons) {
    const o = merged.lessons[l.id]
    const tag = `${lang} ${l.id}`
    if (!o) {
      bad(`${tag}: no overlay`)
      continue
    }
    if (typeof o.title !== 'string' || typeof o.intro !== 'string') bad(`${tag}: title/intro`)
    if (!Array.isArray(o.steps) || o.steps.length !== l.steps.length) bad(`${tag}: steps ${o.steps?.length} vs ${l.steps.length}`)
    for (const [i, st] of l.steps.entries()) {
      const needWhy = (st.kind === 'puzzle' || st.kind === 'quiz') && !!st.why
      if (needWhy && typeof o.why?.[i] !== 'string') bad(`${tag}: why.${i} missing`)
      if (!needWhy && o.why?.[i] !== undefined) bad(`${tag}: why.${i} has no source`)
      if (st.kind === 'quiz' && o.options?.[i]?.length !== st.options.length) bad(`${tag}: options.${i}`)
      if (st.kind === 'walk') for (const k of Object.keys(st.notes ?? {})) if (typeof o.notes?.[i]?.[k] !== 'string') bad(`${tag}: notes.${i}.${k} missing`)
      if (st.kind === 'walk') for (const k of Object.keys(st.theirNotes ?? {})) if (typeof o.theirNotes?.[i]?.[k] !== 'string') bad(`${tag}: theirNotes.${i}.${k} missing`)
    }
  }
  for (const s of systemIds) if (typeof merged.systems[s]?.name !== 'string' || typeof merged.systems[s]?.tagline !== 'string') bad(`${lang} systems.${s} name/tagline`)
}

// 4: engine
if (engineOn) {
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
  const cp = (fen: string, only?: string, depth = DEPTH) =>
    new Promise<{ best: string; v: number }>((res) => {
      let v = 0
      waiters.push((line) => {
        const m = line.match(/ score (cp|mate) (-?\d+)/)
        if (m && line.includes(' pv ')) v = m[1] === 'cp' ? +m[2] : +m[2] > 0 ? 100000 - +m[2] : -100000 - +m[2]
        if (line.startsWith('bestmove')) {
          res({ best: line.split(' ')[1], v })
          return true
        }
        return false
      })
      send(`position fen ${fen}`)
      send(`go depth ${depth}${only ? ` searchmoves ${only}` : ''}`)
    })
  /** the gap between the engine's best and `uci`; a gap over `limit` is re-measured deeper before it
      counts — shallow searches swing by tens of centipawns right at the threshold */
  const gapOf = async (fen: string, uci: string, limit: number) => {
    const best = await cp(fen)
    const mine = uci === best.best ? best : await cp(fen, uci)
    if (best.v - mine.v <= limit) return { gap: best.v - mine.v, best: best.best }
    const deepBest = await cp(fen, undefined, DEPTH + 4)
    const deepMine = uci === deepBest.best ? deepBest : await cp(fen, uci, DEPTH + 4)
    return { gap: deepBest.v - deepMine.v, best: deepBest.best }
  }
  for (const l of lessons) {
    for (const [i, st] of l.steps.entries()) {
      const tag = `${l.id} step ${i + 1}`
      if (st.kind === 'puzzle') {
        const c = new Chess(st.fen)
        for (const [j, mv] of st.moves.entries()) {
          if (j % 2 === 0) {
            const g = await gapOf(c.fen(), mv, MARGIN)
            const lastAlt = j === st.moves.length - 1 && st.also?.includes(g.best)
            if (g.gap > MARGIN && !lastAlt) bad(`${tag}: ${mv} is ${g.gap}cp worse than engine ${g.best}`)
          }
          c.move({ from: mv.slice(0, 2), to: mv.slice(2, 4), promotion: mv[4] })
        }
      }
      if (st.kind === 'walk') {
        // every move the learner is made to play must be sound: a drill never rehearses a mistake
        const c = new Chess(st.fen)
        for (const san of st.line.split(/\s+/).filter(Boolean)) {
          const fen = c.fen()
          const m = c.move(san)
          if (m.color !== st.side) continue
          const u = m.from + m.to + (m.promotion ?? '')
          const limit = l.category === 'traps' ? TRAP_WALK_MARGIN : WALK_MARGIN
          const g = await gapOf(fen, u, limit)
          if (g.gap > limit) bad(`${tag}: walk move ${m.san} is ${g.gap}cp worse than engine ${g.best}`)
        }
      }
      if (st.kind === 'quiz') {
        // options written "Nf3 — …" are move choices: the engine must agree with the answer
        const ucis: (string | null)[] = st.options.map((o) => {
          const san = o.en.split(/\s[—-]\s|\s/)[0].replace(/[!?]+$/, '')
          try {
            const m = new Chess(st.fen).move(san)
            return m.from + m.to + (m.promotion ?? '')
          } catch {
            return null
          }
        })
        if (ucis.every(Boolean)) {
          const vals = [] as number[]
          for (const u of ucis) vals.push((await cp(st.fen, u!)).v)
          // a wrong option too close to the answer is re-measured deeper before it fails the quiz
          for (const [k, v] of vals.entries()) {
            if (k !== st.answer && vals[st.answer] - v < GAP) {
              vals[st.answer] = (await cp(st.fen, ucis[st.answer]!, DEPTH + 4)).v
              vals[k] = (await cp(st.fen, ucis[k]!, DEPTH + 4)).v
            }
          }
          const ans = vals[st.answer]
          for (const [k, v] of vals.entries()) {
            if (k !== st.answer && ans - v < GAP) bad(`${tag}: quiz option ${k} (${st.options[k].en.split(' ')[0]}) ${v}cp vs answer ${ans}cp — not clearly worse`)
          }
          console.log(`quiz ${tag}: ${vals.map((v, k) => `${st.options[k].en.split(' ')[0]}=${v}`).join(' ')}`)
        }
      }
    }
  }
  send('quit')
}

if (problems.length) {
  console.log(`\n${problems.length} PROBLEM(S):\n` + problems.map((p) => '  - ' + p).join('\n'))
  process.exit(1)
}
console.log(`\nOK: ${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.steps.length, 0)} steps — structure, overlays${engineOn ? ', engine' : ''} all green`)
process.exit(0)
