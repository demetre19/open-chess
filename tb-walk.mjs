// walk the TB-best line for KR vs K from the lesson start position
import { Chess } from 'chess.js'

async function tb(fen) {
  const res = await fetch(`https://tablebase.lichess.ovh/standard?fen=${encodeURIComponent(fen)}`)
  if (!res.ok) return null
  return res.json()
}

const start = '8/8/8/4k3/8/8/8/R3K3 w - - 0 1'
const c = new Chess(start)
const line = []
for (let i = 0; i < 40; i++) {
  const data = await tb(c.fen())
  if (!data?.moves?.length) { line.push({ fen: c.fen(), end: data?.category }); break }
  const best = data.moves[0]
  line.push({
    fen: c.fen().split(' ').slice(0, 4).join(' '),
    side: c.turn(),
    san: best.san,
    uci: best.uci,
    dtm: best.dtm,
    category: best.category,
    alternatives: data.moves.filter((m) => m.dtm === best.dtm).length,
  })
  c.move(best.san)
  if (c.isCheckmate()) { line.push({ mate: true }); break }
  await new Promise((r) => setTimeout(r, 150))
}
for (const l of line) console.log(l.mate ? 'MATE' : l.end ? `end: ${l.end}` : `${l.side === 'w' ? 'W' : 'b'} ${l.san} (dtm ${l.dtm}, ${l.alternatives} equally fast)`)
