// Authoring aid for a system's variation tree: every branch edge of its drill lines with what the
// app already says about it — the opening's name, the lesson note on their reply and on your answer,
// and how the line goes on. Start the node text from this dump, never from a blank page.
//   npx vite-node scripts/draft-variations.mts london
import { readFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { epd, uciOf } from '../src/chess/util'
import { branchEdges } from '../src/features/lessons/systems/variations/tree'
import { systemNote, whatFollows } from '../src/features/lessons/systems/notes'
import { SYSTEMS } from '../src/features/lessons/systems'

const system = process.argv[2]
if (!system) throw new Error('usage: draft-variations.mts <system>')
const info = SYSTEMS.find((s) => s.id === system)
if (!info) throw new Error(`unknown system ${system}`)
const names = new Map<string, string>()
for (const [k, v] of Object.entries(JSON.parse(readFileSync('public/data/openings.json', 'utf8')) as Record<string, unknown>)) {
  if (Array.isArray(v)) names.set(k, `${v[0]} ${v[1]}`)
}
console.log(`# ${info.name.en} (${info.side === 'w' ? 'White' : 'Black'}) — ${info.tagline.en}\n`)
for (const { line, san } of branchEdges(system)) {
  const c = new Chess()
  const sans = line.split(' ')
  for (const s of sans.slice(0, -1)) c.move(s)
  const before = c.fen()
  const m = c.move(san)
  const theirs = systemNote(system, before, uciOf(m))
  const ahead = whatFollows(system, c.fen(), 6)
  let name: string | undefined
  const t = new Chess()
  for (const s of sans) {
    t.move(s)
    name = names.get(epd(t.fen())) ?? name
  }
  console.log(`## ${line}`)
  if (name) console.log(`- name: ${name}`)
  if (theirs) console.log(`- their move: ${theirs.en}`)
  if (ahead) console.log(`- then: ${ahead.moves}${ahead.next ? `\n- your next: ${ahead.next.en}` : ''}`)
  console.log()
}
