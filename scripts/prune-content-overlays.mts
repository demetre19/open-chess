// Drops every leaf of src/i18n/content/<lang>.json that no content needs any more: a step that was
// removed or turned from a puzzle into a concept leaves its old translation behind, because the
// merge only adds. Run after merging fragments (scripts/integrate.sh does).
//   npx vite-node scripts/prune-content-overlays.mts [--dry] [--files a.ts,b.ts]
// --files limits pruning to those lesson modules' lessons: the integrator commits only them, so the
// keys of every other lesson must stay exactly as HEAD has them, whatever the working tree holds.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { contentKeys } from '../src/i18n/contentKeys'
import type { Lesson } from '../src/features/lessons/lessonData'

const dry = process.argv.includes('--dry')
const filesArg = process.argv.indexOf('--files')
const scope: string[] | null = filesArg > 0 ? [] : null
if (scope)
  for (const f of process.argv[filesArg + 1].split(',').filter(Boolean)) {
    const mod = (await import(resolve(f))) as Record<string, unknown>
    for (const l of Object.values(mod).filter(Array.isArray).flat() as Lesson[]) if (l?.id) scope.push(`lessons.${l.id}`)
  }
const inScope = (path: string) => !scope || scope.some((p) => path === p || path.startsWith(p + '.'))
const expected = contentKeys()
const prefixes = new Set<string>()
for (const k of expected.keys()) {
  const parts = k.split('.')
  for (let i = 1; i < parts.length; i++) prefixes.add(parts.slice(0, i).join('.'))
}

function prune(o: Record<string, unknown>, path: string): string[] {
  const dropped: string[] = []
  for (const [k, v] of Object.entries(o)) {
    const p = path ? `${path}.${k}` : k
    if (expected.has(p)) continue
    // outside the modules being integrated: neither drop it nor descend into it
    if (!inScope(p) && !(scope ?? []).some((s) => s.startsWith(p + '.'))) continue
    if (prefixes.has(p) && v && typeof v === 'object' && !Array.isArray(v)) {
      dropped.push(...prune(v as Record<string, unknown>, p))
      if (!Object.keys(v).length) delete o[k]
      continue
    }
    dropped.push(p)
    delete o[k]
  }
  return dropped
}

for (const lang of ['fr', 'it', 'zh', 'ja', 'pl']) {
  const file = `src/i18n/content/${lang}.json`
  const overlay = JSON.parse(readFileSync(file, 'utf8'))
  const dropped = prune(overlay, '')
  if (!dry && dropped.length) writeFileSync(file, JSON.stringify(overlay, null, 2) + '\n')
  console.log(`${lang}: ${dropped.length} stale leaf(s)${dropped.length ? ' — ' + dropped.slice(0, 5).join(', ') + (dropped.length > 5 ? ', …' : '') : ''}${dry ? ' (dry)' : ''}`)
}
