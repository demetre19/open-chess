// verify candidate lesson positions: is the teaching move TB-optimal, and what alternatives count?
import { Chess } from 'chess.js'

async function tb(fen) {
  const res = await fetch(`https://tablebase.lichess.ovh/standard?fen=${encodeURIComponent(fen)}`)
  if (!res.ok) return null
  return res.json()
}

const cases = JSON.parse(process.argv[2])
for (const { label, fen, moves } of cases) {
  const data = await tb(fen)
  if (!data?.moves?.length) { console.log(label + ': NO TB DATA'); continue }
  const best = data.moves[0]
  const bestDtm = best.dtm
  const equallyFast = data.moves.filter((m) => m.dtm === bestDtm).map((m) => m.uci)
  const nearBest = data.moves.filter((m) => m.dtm !== null && bestDtm !== null && Math.abs(m.dtm - bestDtm) <= 2).map((m) => `${m.uci}(dtm${m.dtm})`)
  const verdicts = moves.map((uci) => {
    const tbMove = data.moves.find((m) => m.uci === uci)
    if (!tbMove) return uci + ': ILLEGAL??'
    return uci + ':' + (tbMove.dtm === bestDtm ? 'OPTIMAL' : `slower(dtm${tbMove.dtm} vs ${bestDtm})`)
  })
  console.log(label)
  console.log('  best:', best.uci, best.san, 'dtm', bestDtm, '| equally fast:', equallyFast.join(','))
  console.log('  lesson moves:', verdicts.join(' '))
  if (nearBest.length > equallyFast.length) console.log('  near-best also:', nearBest.join(' '))
  await new Promise((r) => setTimeout(r, 200))
}
