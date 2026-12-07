import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Chess } from 'chess.js'
import { Chessground } from '@lichess-org/chessground'
import type { Api } from '@lichess-org/chessground/api'
import { kvGet, kvSet } from '../../db/db'
import { deal, type Book, type Deal } from './deals'
import { xpAdd } from '../xp'

/**
 * Reading notation against the clock: a real position from the opening book, one of its real
 * moves written in algebra — captures, castles, checks and all — and the player plays it on the
 * board. Sixty seconds, score is correct moves. Every position comes from the deep masters
 * snapshot, so the notation drilled is the notation real games are written in.
 */

const ROUND_MS = 60_000

let bookPromise: Promise<Book> | null = null
function loadBook(): Promise<Book> {
  if (!bookPromise) {
    bookPromise = fetch(`${import.meta.env.BASE_URL}data/book-snapshot.json`).then((r) => (r.ok ? r.json() : {}))
  }
  return bookPromise
}

type Phase = 'idle' | 'running' | 'done'

export default function NotationPlayer() {
  const { t } = useTranslation()
  const [phase, setPhase] = useState<Phase>('idle')
  const [current, setCurrent] = useState<Deal | null>(null)
  const [score, setScore] = useState(0)
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null)
  const [msLeft, setMsLeft] = useState(ROUND_MS)
  const [best, setBest] = useState(0)
  const [newBest, setNewBest] = useState(false)

  const el = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const book = useRef<Book>({})
  const endAt = useRef(0)
  const phaseRef = useRef<Phase>('idle')
  const currentRef = useRef<Deal | null>(null)
  phaseRef.current = phase
  currentRef.current = current

  useEffect(() => {
    void kvGet<number>('notationPlayBest', 0).then(setBest)
    void loadBook().then((b) => (book.current = b))
  }, [])

  const nextDeal = useCallback(() => {
    const d = deal(book.current)
    if (!d) return
    const c = new Chess(d.fen)
    setCurrent(d)
    api.current?.set({
      fen: d.fen,
      orientation: c.turn() === 'w' ? 'white' : 'black',
      turnColor: c.turn() === 'w' ? 'white' : 'black',
      movable: { color: c.turn() === 'w' ? 'white' : 'black', free: false, dests: legalDests(c) as never },
      lastMove: undefined,
    })
  }, [])

  const onMove = useCallback((orig: string, dest: string) => {
    if (phaseRef.current !== 'running' || !currentRef.current) return
    const d = currentRef.current
    const played = `${orig}${dest}`
    const want = d.uci.slice(0, 4)
    if (played === want) {
      setScore((s) => s + 1)
      setFlash('right')
      window.setTimeout(() => setFlash(null), 180)
      nextDeal()
    } else {
      // take it back: the board reverts to the deal and the player reads again
      setFlash('wrong')
      window.setTimeout(() => setFlash(null), 300)
      api.current?.set({ fen: d.fen, lastMove: undefined })
    }
  }, [nextDeal])

  useEffect(() => {
    if (!el.current) return
    api.current = Chessground(el.current, {
      coordinates: true,
      movable: { free: false, color: undefined },
      events: {
        move: (orig, dest) => onMove(orig, dest),
      },
    })
    return () => api.current?.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (phase !== 'running') return
    const iv = window.setInterval(() => {
      const left = Math.max(0, endAt.current - performance.now())
      setMsLeft(left)
      if (left > 0) return
      window.clearInterval(iv)
      setPhase('done')
      setScore((final) => {
        void xpAdd(final * 2)
        void kvGet<number>('notationPlayBest', 0).then((prev) => {
          if (final > prev) {
            setNewBest(true)
            setBest(final)
            void kvSet('notationPlayBest', final)
          }
        })
        return final
      })
    }, 100)
    return () => window.clearInterval(iv)
  }, [phase])

  const start = () => {
    setScore(0)
    setNewBest(false)
    endAt.current = performance.now() + ROUND_MS
    setMsLeft(ROUND_MS)
    nextDeal()
    setPhase('running')
  }

  const secs = Math.ceil(msLeft / 1000)

  return (
    <div className="trainer-board flex flex-col items-stretch gap-3" data-testid="notation-player">
      <div className="flex w-full items-baseline justify-between px-1">
        <span className="tabular text-2xl font-extrabold" data-testid="notation-score">
          {score}
        </span>
        <span className={`tabular text-2xl font-extrabold ${secs <= 5 && phase === 'running' ? 'text-warn' : 'text-fg-3'}`}>{phase === 'running' ? secs : '—'}</span>
      </div>

      {/* the written move, large: reading it fluently is the skill being trained */}
      <div className="flex min-h-[52px] items-center justify-center">
        {phase === 'running' && current && (
          <span
            key={current.uci + current.epd}
            className={`pop rounded-xl px-4 py-1 text-4xl font-black tracking-tight ${flash === 'right' ? 'text-accent' : flash === 'wrong' ? 'text-error' : 'text-fg'}`}
            data-testid="notation-san"
          >
            {current.san}
          </span>
        )}
      </div>

      <div className="relative w-full w-full">
        <div ref={el} className="cg-wrap aspect-square w-full" />
        {phase !== 'running' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-ui bg-panel/80 backdrop-blur-[1px]">
            {phase === 'done' && (
              <>
                <p className="pop text-4xl font-black text-accent">{t('notation.play.score', { count: score })}</p>
                {newBest && <p className="pop text-lg font-extrabold text-warn">{t('notation.play.newBest')}</p>}
                {!newBest && best > 0 && <p className="text-sm text-fg-3">{t('notation.play.best', { count: best })}</p>}
              </>
            )}
            {phase === 'idle' && best > 0 && <p className="text-sm font-bold text-fg-2">{t('notation.play.best', { count: best })}</p>}
            <button className="btn btn-primary btn-lg" onClick={start} data-testid="notation-start">
              {phase === 'done' ? t('notation.play.again') : t('notation.play.start')}
            </button>
            {phase === 'idle' && <p className="max-w-[30ch] text-center text-sm text-fg-3">{t('notation.play.how')}</p>}
          </div>
        )}
      </div>
    </div>
  )
}

function legalDests(c: Chess): Map<string, string[]> {
  const dests = new Map<string, string[]>()
  for (const m of c.moves({ verbose: true })) {
    const list = dests.get(m.from) ?? []
    list.push(m.to)
    dests.set(m.from, list)
  }
  return dests
}
