import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Chessground } from '@lichess-org/chessground'
import type { Api } from '@lichess-org/chessground/api'
import type { Key } from '@lichess-org/chessground/types'
import { kvGet, kvSet } from '../../db/db'
import { xpAdd } from '../xp'

/**
 * Board vision, the Magnus-Academy way: a square name flashes on a bare board — no printed
 * coordinates, that would defeat the point — and the player taps it. Thirty seconds, score is
 * correct taps, mistakes requeue once near the end so the same square comes back while it is
 * still fresh. The board flips color every round because board vision means both sides.
 */

const FILES = 'abcdefgh'
const ROUND_MS = 30_000

function randomSquare(): string {
  return FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8))
}

type Phase = 'idle' | 'running' | 'done'

export default function SquareSprint() {
  const { t } = useTranslation()
  const [phase, setPhase] = useState<Phase>('idle')
  const [orientation, setOrientation] = useState<'white' | 'black'>('white')
  const [target, setTarget] = useState('')
  const [score, setScore] = useState(0)
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null)
  const [msLeft, setMsLeft] = useState(ROUND_MS)
  const [best, setBest] = useState(0)
  const [newBest, setNewBest] = useState(false)

  const el = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const queue = useRef<string[]>([])
  const endAt = useRef(0)
  const phaseRef = useRef<Phase>('idle')
  phaseRef.current = phase

  useEffect(() => {
    void kvGet<number>('squareSprintBest', 0).then(setBest)
  }, [])

  const nextTarget = useCallback(() => {
    if (!queue.current.length) queue.current.push(randomSquare())
    setTarget(queue.current.shift()!)
  }, [])

  const onPick = useCallback(
    (key: Key) => {
      if (phaseRef.current !== 'running') return
      if (key === target) {
        setScore((s) => s + 1)
        setFlash('right')
        window.setTimeout(() => setFlash(null), 180)
        nextTarget()
      } else {
        setFlash('wrong')
        window.setTimeout(() => setFlash(null), 300)
        // the missed square goes back in near the end — the correction lands while the miss is fresh
        if (!queue.current.includes(target)) queue.current.push(target)
      }
    },
    [target, nextTarget],
  )

  // the bare board: no pieces, no printed coordinates. input is geometric — chessground emits
  // no select events where nothing can move, so taps are read straight off the pixels instead
  useEffect(() => {
    if (!el.current) return
    api.current = Chessground(el.current, {
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation,
      coordinates: false,
      movable: { free: false, color: undefined },
      draggable: { enabled: false },
      selectable: { enabled: false },
      animation: { enabled: false },
    })
    return () => api.current?.destroy()
    // orientation flips are applied live below; rebuilding per round would tear down the board
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    api.current?.set({ orientation })
  }, [orientation])

  // the countdown drives the round; zero ends it, banks the best, pays the xp
  useEffect(() => {
    if (phase !== 'running') return
    const iv = window.setInterval(() => {
      const left = Math.max(0, endAt.current - performance.now())
      setMsLeft(left)
      if (left > 0) return
      window.clearInterval(iv)
      setPhase('done')
      setScore((final) => {
        void xpAdd(final)
        void kvGet<number>('squareSprintBest', 0).then((prev) => {
          if (final > prev) {
            setNewBest(true)
            setBest(final)
            void kvSet('squareSprintBest', final)
          }
        })
        return final
      })
    }, 100)
    return () => window.clearInterval(iv)
  }, [phase])

  const start = () => {
    queue.current = []
    setScore(0)
    setNewBest(false)
    setOrientation((o) => (o === 'white' ? 'black' : 'white'))
    endAt.current = performance.now() + ROUND_MS
    setMsLeft(ROUND_MS)
    nextTarget()
    setPhase('running')
  }

  const secs = Math.ceil(msLeft / 1000)

  return (
    <div className="trainer-board flex flex-col items-stretch gap-3" data-testid="square-sprint">
      <div className="flex w-full items-baseline justify-between px-1">
        <span className="tabular text-2xl font-extrabold" data-testid="sprint-score">
          {score}
        </span>
        <span className={`tabular text-2xl font-extrabold ${secs <= 5 && phase === 'running' ? 'text-warn' : 'text-fg-3'}`}>{phase === 'running' ? secs : '—'}</span>
      </div>

      <div
        className="relative w-full w-full"
        onPointerDown={(e) => {
          if (phaseRef.current !== 'running') return
          const board = el.current?.querySelector('cg-board')
          if (!board) return
          const r = board.getBoundingClientRect()
          const fx = Math.floor(((e.clientX - r.left) / r.width) * 8)
          const fy = Math.floor(((e.clientY - r.top) / r.height) * 8)
          if (fx < 0 || fx > 7 || fy < 0 || fy > 7) return
          const white = api.current?.state.orientation === 'white'
          const file = white ? fx : 7 - fx
          const rank = white ? 8 - fy : fy + 1
          onPick((FILES[file] + rank) as Key)
        }}
      >
        <div ref={el} className="cg-wrap pointer-events-none aspect-square w-full" />
        {/* the square name, big and centered — reading it is half the skill */}
        {phase === 'running' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              key={target}
              className={`pop rounded-2xl px-5 py-2 text-5xl font-black tracking-tight backdrop-blur-[2px] ${
                flash === 'right' ? 'bg-accent/80 text-white' : flash === 'wrong' ? 'bg-error/80 text-white' : 'bg-panel/85 text-fg'
              }`}
            >
              {target}
            </span>
          </div>
        )}
        {phase !== 'running' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-ui bg-panel/80 backdrop-blur-[1px]">
            {phase === 'done' && (
              <>
                <p className="pop text-4xl font-black text-accent">{t('notation.sprint.score', { count: score })}</p>
                {newBest && <p className="pop text-lg font-extrabold text-warn">{t('notation.sprint.newBest')}</p>}
                {!newBest && best > 0 && <p className="text-sm text-fg-3">{t('notation.sprint.best', { count: best })}</p>}
              </>
            )}
            {phase === 'idle' && best > 0 && <p className="text-sm font-bold text-fg-2">{t('notation.sprint.best', { count: best })}</p>}
            <button className="btn btn-primary btn-lg" onClick={start} data-testid="sprint-start">
              {phase === 'done' ? t('notation.sprint.again') : t('notation.sprint.start')}
            </button>
            {phase === 'idle' && <p className="max-w-[30ch] text-center text-sm text-fg-3">{t('notation.sprint.how')}</p>}
          </div>
        )}
      </div>
      <p className="text-sm font-semibold text-fg-3">{t('notation.sprint.playingAs', { side: t(orientation === 'white' ? 'common.white' : 'common.black') })}</p>
    </div>
  )
}
