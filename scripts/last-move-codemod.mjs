// Lights the last move everywhere: annotates authored positions with the move that produced them.
//   const X = after('line')          →  + const X_LAST = lastMoveOf('line')
//   fen: X,                          →  + before: X_LAST,
//   fen: after('line'),              →  + before: lastMoveOf('line'),
// Idempotent: skips constants already twinned and steps already carrying before.
//   node scripts/last-move-codemod.mjs <files...>
import { readFileSync, writeFileSync } from 'node:fs'

let total = 0
for (const p of process.argv.slice(2)) {
  let s = readFileSync(p, 'utf8')
  if (!/import \{[^}]*after/.test(s) && !/lastMoveOf/.test(s)) { console.log('skip (no after import)', p); continue }
  const names = []
  // 1) twin the line constants
  s = s.replace(/^(const [A-Z_0-9]+) = after\(([^;\n]+)\)$/gm, (all, decl, args) => {
    const name = decl.match(/const ([A-Z_0-9]+)/)[1]
    if (s.includes(`const ${name}_LAST`)) return all
    names.push(name)
    total++
    return `${all}\nconst ${name}_LAST = lastMoveOf(${args})`
  })
  // 2) fen: NAME, use sites — only those without a before already nearby
  for (const nm of names) {
    s = s.replace(new RegExp(`(fen: ${nm},)(?!\\s*\\n\\s*before:)`, 'g'), `$1\n          before: ${nm}_LAST,`)
  }
  // 3) inline fen: after(...), — args copied into lastMoveOf, whatever they are (string or line variable)
  s = s.replace(/fen: after\((('[^']*'|[A-Z_0-9]+)(?:, [A-Z_0-9']+)?)\),(?!\s*\n\s*before:)/g, (all, args) => {
    if (args === "''") return all
    total++
    return `fen: after(${args}),\n          before: lastMoveOf(${args}),`
  })
  // 4) import lastMoveOf
  if (names.length || s.includes('lastMoveOf(')) {
    if (!/import \{[^}]*lastMoveOf/.test(s)) {
      s = s.replace(/import \{ ([^}]*)after/, (all, pre) => `import { ${pre}after, lastMoveOf`)
    }
  }
  writeFileSync(p, s)
  console.log('annotated', p, names.length, 'constants')
}
console.log('total twins/inlines:', total)
