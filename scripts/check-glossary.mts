// Validates the glossary: every term, or just one author's file.
//   npx vite-node scripts/check-glossary.mts [terms-file-stem]     e.g. tactics, openings-e4
// Checks: unique ids; en+es texts present; legal example FENs and setup lines; real system ids;
// `see` links resolve; no match word claimed by two terms; no over-generic match words; and,
// when content-staging/glossary-<stem>.<lang>.json fragments exist, that they cover every term
// of the file in fr/it/zh/ja/pl. Prints `OK glossary <stem> (<n> terms)` per clean file.
import { existsSync, readFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { TERMS, type Term } from '../src/features/glossary/terms'
import { SYSTEMS } from '../src/features/lessons/systems'
import { after } from '../src/features/lessons/systems/build'
import { SYSTEM_TERMS } from '../src/features/glossary/terms/systems'
import { OPENINGS_E4_TERMS } from '../src/features/glossary/terms/openings-e4'
import { OPENINGS_D4_FLANK_TERMS } from '../src/features/glossary/terms/openings-d4-flank'
import { TACTICS_TERMS } from '../src/features/glossary/terms/tactics'
import { STRATEGY_TERMS } from '../src/features/glossary/terms/strategy'
import { ENDGAME_TERMS } from '../src/features/glossary/terms/endgames'
import { GENERAL_TERMS } from '../src/features/glossary/terms/general'

const FILES: Record<string, Term[]> = {
  systems: SYSTEM_TERMS,
  'openings-e4': OPENINGS_E4_TERMS,
  'openings-d4-flank': OPENINGS_D4_FLANK_TERMS,
  tactics: TACTICS_TERMS,
  strategy: STRATEGY_TERMS,
  endgames: ENDGAME_TERMS,
  general: GENERAL_TERMS,
}
const LANGS = ['fr', 'it', 'zh', 'ja', 'pl'] as const
// everyday chess words that would underline half of every sentence
const TOO_GENERIC = new Set(
  'move moves piece pieces pawn pawns square squares king kings queen queens rook rooks bishop bishops knight knights board game games white black attack attacks attacking defend defends defence defense play plays player win wins lose draw take takes capture captures check line lines side sides position positions plan plans idea ideas threat threats trade trades open opening openings center centre file files rank ranks diagonal diagonals mate'
    .split(' '),
)

const only = process.argv[2]
if (only && !FILES[only]) {
  console.error(`unknown file ${only}; one of ${Object.keys(FILES).join(', ')}`)
  process.exit(2)
}
const errors: string[] = []
const err = (id: string, msg: string) => errors.push(`${id}: ${msg}`)

// global checks: ids and match words across all files
const ids = new Map<string, number>()
for (const t of TERMS) ids.set(t.id, (ids.get(t.id) ?? 0) + 1)
const owner = new Map<string, string>()
for (const t of TERMS)
  for (const lang of ['en', 'es'] as const)
    for (const w of t.match[lang]) {
      const k = `${lang}:${w.toLowerCase()}`
      if (owner.has(k) && owner.get(k) !== t.id) err(t.id, `match word "${w}" (${lang}) is already ${owner.get(k)}'s`)
      owner.set(k, t.id)
    }
const systemIds = new Set(SYSTEMS.map((s) => s.id))

for (const [stem, terms] of Object.entries(FILES)) {
  if (only && stem !== only) continue
  const before = errors.length
  const frag = Object.fromEntries(
    LANGS.map((l) => {
      const p = `content-staging/glossary-${stem}.${l}.json`
      return [l, existsSync(p) ? (JSON.parse(readFileSync(p, 'utf8')).glossary ?? {}) : null]
    }),
  )
  for (const t of terms) {
    if (ids.get(t.id)! > 1) err(t.id, 'duplicate id')
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id)) err(t.id, 'id must be kebab-case')
    for (const f of ['term', 'what', 'why', ...(t.features ? ['features'] : [])] as const)
      for (const l of ['en', 'es'] as const) if (!(t as never as Record<string, Record<string, string>>)[f]?.[l]?.trim()) err(t.id, `${f}.${l} missing`)
    if (!t.match.en.length || !t.match.es.length) err(t.id, 'match needs en and es words')
    for (const w of t.match.en) if (TOO_GENERIC.has(w.toLowerCase())) err(t.id, `match word "${w}" is too generic`)
    if (t.fen) {
      try {
        new Chess(t.fen)
      } catch (e) {
        err(t.id, `bad fen: ${(e as Error).message}`)
      }
    }
    if (t.setup) {
      try {
        after(t.setup)
      } catch (e) {
        err(t.id, `bad setup "${t.setup}": ${(e as Error).message}`)
      }
    }
    if (t.system && !systemIds.has(t.system)) err(t.id, `unknown system ${t.system}`)
    for (const s of t.see ?? []) if (!ids.has(s)) err(t.id, `see → unknown term ${s}`)
    for (const l of LANGS) {
      const g = frag[l]
      if (!g) continue
      const e = g[t.id]
      if (!e) {
        err(t.id, `missing in glossary-${stem}.${l}.json`)
        continue
      }
      for (const f of ['term', 'what', 'why', ...(t.features ? ['features'] : [])]) if (typeof e[f] !== 'string' || !e[f].trim()) err(t.id, `${l}.${f} missing`)
      if (!Array.isArray(e.match) || !e.match.length) err(t.id, `${l}.match missing`)
    }
  }
  for (const l of LANGS) if (!frag[l]) err(stem, `content-staging/glossary-${stem}.${l}.json missing`)
  if (errors.length === before) console.log(`OK glossary ${stem} (${terms.length} terms)`)
}
for (const e of errors) console.error('ERR', e)
console.log(`${TERMS.length} terms total, ${errors.length} problem(s)`)
process.exit(errors.length ? 1 : 0)
