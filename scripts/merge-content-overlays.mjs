// Deep-merges staged overlay fragments into src/i18n/content/<lang>.json.
// Fragments live in content-staging/<anything>.<lang>.json with the same shape as the overlay
// ({ "lessons": { "<id>": {...} }, "systems": { "<id>": {...} } }). Each content author writes
// only their own fragment files, so parallel authors never touch the shared overlays; this
// script is the single integration point. Existing keys are overwritten by the fragment.
//   node scripts/merge-content-overlays.mjs [--dry]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'

const LANGS = ['fr', 'it', 'zh', 'ja', 'pl']
const DIR = 'content-staging'
const dry = process.argv.includes('--dry')
// --only a,b: merge just these authors' fragments (others may be mid-edit in the same tree)
const onlyArg = process.argv.indexOf('--only')
const only = onlyArg > 0 ? new Set(process.argv[onlyArg + 1].split(',')) : null
// only fragments of modules the integrator has verified (scripts/verified-lessons.txt) are merged;
const verified = new Set(readFileSync('scripts/verified-lessons.txt', 'utf8').split(/\s+/).filter(Boolean).map((x) => x.split('/').pop()))

function merge(into, from) {
  for (const [k, v] of Object.entries(from)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && into[k] && typeof into[k] === 'object' && !Array.isArray(into[k])) merge(into[k], v)
    else into[k] = v
  }
}

if (!existsSync(DIR)) {
  console.log('nothing staged')
  process.exit(0)
}
for (const lang of LANGS) {
  const files = readdirSync(DIR).filter((f) => f.endsWith(`.${lang}.json`) && verified.has(f.slice(0, -`.${lang}.json`.length)) && (!only || only.has(f.slice(0, -`.${lang}.json`.length))))
  if (!files.length) continue
  const path = `src/i18n/content/${lang}.json`
  const overlay = JSON.parse(readFileSync(path, 'utf8'))
  for (const f of files) merge(overlay, JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8')))
  if (!dry) writeFileSync(path, JSON.stringify(overlay, null, 2) + '\n')
  console.log(`${lang}: merged ${files.length} fragment(s)${dry ? ' (dry)' : ''}`)
}
