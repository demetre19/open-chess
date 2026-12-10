import { STARTER_PACKS } from '../features/openings/starterPacks'
import { TERMS } from '../features/glossary/terms'
import { LESSONS } from '../features/lessons/lessonData'
import { SYSTEMS } from '../features/lessons/systems'
import { VARIATIONS } from '../features/lessons/systems/variations/registry'
import { BOTS } from '../features/play/bots'
import { POOLS } from '../features/play/botChat'
import { META_ANSWERS } from '../features/ask/answers'

/**
 * Every leaf a content overlay (src/i18n/content/<lang>.json) must hold, with its expected shape:
 * 'string', 'words' (a non-empty list), or a list length. The coverage test checks the overlays
 * against it, and the overlay pruner drops any leaf not in it.
 */
export function contentKeys(): Map<string, unknown> {
  const expected = new Map<string, unknown>()
  for (const l of LESSONS) {
    expected.set(`lessons.${l.id}.title`, 'string')
    expected.set(`lessons.${l.id}.intro`, 'string')
    expected.set(`lessons.${l.id}.steps`, l.steps.length)
    for (const [i, st] of l.steps.entries()) {
      if ((st.kind === 'puzzle' || st.kind === 'quiz') && st.why) expected.set(`lessons.${l.id}.why.${i}`, 'string')
      if (st.kind === 'quiz') expected.set(`lessons.${l.id}.options.${i}`, st.options.length)
      if (st.kind === 'walk') for (const ply of Object.keys(st.notes ?? {})) expected.set(`lessons.${l.id}.notes.${i}.${ply}`, 'string')
      if (st.kind === 'walk') for (const ply of Object.keys(st.theirNotes ?? {})) expected.set(`lessons.${l.id}.theirNotes.${i}.${ply}`, 'string')
    }
  }
  for (const s of SYSTEMS) {
    expected.set(`systems.${s.id}.name`, 'string')
    expected.set(`systems.${s.id}.tagline`, 'string')
  }
  for (const b of BOTS) {
    expected.set(`bots.${b.id}.bio`, 'string')
    if (b.title) expected.set(`bots.${b.id}.name`, 'string')
    for (const [ev, lines] of Object.entries(b.says ?? {})) expected.set(`bots.${b.id}.says.${ev}`, lines!.en.length)
  }
  for (const [style, pool] of Object.entries(POOLS)) for (const [ev, lines] of Object.entries(pool)) expected.set(`chat.${style}.${ev}`, lines.en.length)
  for (const pack of STARTER_PACKS) for (const n of [...(pack.notes ?? []), ...(pack.theirNotes ?? [])]) expected.set(`packs.${pack.id}.${n.line}x${n.ply}`, 'string')
  for (const [system, v] of Object.entries(VARIATIONS)) {
    for (const f of ['you', 'plan']) expected.set(`variations.${system}.root.${f}`, 'string')
    for (const n of v.nodes) {
      for (const f of ['name', 'you', 'plan']) expected.set(`variations.${system}.${n.id}.${f}`, 'string')
      if (n.watch) expected.set(`variations.${system}.${n.id}.watch`, 'string')
      if (n.example) expected.set(`variations.${system}.${n.id}.example`, 'string')
    }
  }
  for (const term of TERMS) {
    for (const f of ['term', 'what', 'why', ...(term.features ? ['features'] : [])]) expected.set(`glossary.${term.id}.${f}`, 'string')
    expected.set(`glossary.${term.id}.match`, 'words')
  }
  for (const a of META_ANSWERS) {
    expected.set(`askAnswers.${a.id}.q`, 'string')
    expected.set(`askAnswers.${a.id}.a`, 'string')
    expected.set(`askAnswers.${a.id}.match`, 'words')
    expected.set(`askAnswers.${a.id}.links`, (a.links ?? []).length)
  }
  return expected
}

/** Every leaf path with its value; arrays count as one leaf with their length. */
export function leaves(o: unknown, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>()
  if (Array.isArray(o) || typeof o !== 'object' || o === null) return out.set(prefix, Array.isArray(o) ? o.length : o)
  for (const [k, v] of Object.entries(o)) for (const [p, x] of leaves(v, prefix ? `${prefix}.${k}` : k)) out.set(p, x)
  return out
}
