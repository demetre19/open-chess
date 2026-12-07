import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Chessground } from '@lichess-org/chessground'
import type { Api } from '@lichess-org/chessground/api'
import { kvGet, kvSet } from '../../db/db'
import { BoardLayout } from '../../board/BoardLayout'

/**
 * Board-vision trainer: a square name flashes, the player taps it on a bare board — no
 * coordinates printed, that would defeat the point. Thirty seconds, score is correct taps,
 * mistakes requeue once near the end. The board flips color every round because board vision
 * means both sides of the board. Best score lives in kv like the rush modes.
 */

const FILES = 'abcdefgh'
const ROUND_MS = 30_000

function randomSquare(): string {
  return FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8))
}

type Phase = 'idle' | 'running' | 'done'

export default function Coordinates() {
  const { t } = useTranslation()
  const [phase, setPhase] = useState<Phase>('idle')
  const [orientation, setOrientation] = useState<'white' | 'black'>('white')
  const [target, setTarget] = useState<string>('')
  const [score, setScore] = useState(0)
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null)
  const [msLeft, setMsLeft] = useState(ROUND_MS)
  const [best, setBest] = useState(0)

  const el = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const queue = useRef<string[]>([])
  const endAt = useRef(0)

  useEffect(() => {
    void kvGet<Record<string, number>>('rushBest', {}).then(() => {})
    void kvGet<number>('coordsBest', 0).then(setBest)
  }, [])

  // the bare board: no pieces, no printed coordinates, movable nothing — only taps matter
  useEffect(() => {
    if (!el.current) return
    api.current = Chessground(el.current, {
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation,
      coordinates: false,
      movable: { free: false, color: undefined },
      draggable: { enabled: false },
      selectable: { enabled: false },
      events: {
        select: (key) => onPick(key),
      },
      animation: { enabled: false },
    })
    return () => api.current?.destroy()
    // orientation is set inside the game loop, not here — rebuilding per flip would reset nothing anyway
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    api.current?.set({ orientation })
  }, [orientation])

  const nextTarget = useCallback(() => {
    if (!queue.current.length) queue.current = [randomSquare()]
    setTarget(queue.current.shift()!)
  }, [])

  const finish = useCallback(() => {
    setPhase('done')
    setScore((final) => {
      void kvGet<number>('coordsBest', 0).then(async (cur) => {
        if (final > cur) {
          await kvSet('coordsBest', final)
          setBest(final)
        }
      })
      return final
    })
  }, [])

  // the clock: visible countdown, counted in seconds because the round itself is the commitment
  useEffect(() => {
    if (phase !== 'running') return
    const id = window.setInterval(() => {
      const left = endAt.current - Date.now()
      setMsLeft(Math.max(0, left))
      if (left <= 0) {
        window.clearInterval(id)
        finish()
      }
    }, 200)
    return () => window.clearInterval(id)
  }, [phase, finish])

  const start = useCallback(() => {
    setScore(0)
    queue.current = []
    setOrientation(Math.random() < 0.5 ? 'white' : 'black')
    endAt.current = Date.now() + ROUND_MS
    setMsLeft(ROUND_MS)
    nextTarget()
    setPhase('running')
  }, [nextTarget])

  const onPick = useCallback(
    (square: string) => {
      if (phase !== 'running') return
      if (square === target) {
        setScore((s) => s + 1)
        setFlash('right')
        api.current?.set({ drawable: { shapes: [] } })
      } else {
        setFlash('wrong')
        // the correct square, circled once — the only teaching moment the game needs
        api.current?.set({
          drawable: {
            shapes: [{ orig: target as never, brush: 'green' }],
          },
        })
        // requeue once, near the end: the miss returns while the round is young
        if (queue.current.length < 6) queue.current.push(target)
      }
      window.setTimeout(() => setFlash(null), 350)
      window.setTimeout(nextTarget, square === target ? 120 : 600)
    },
    [phase, target, nextTarget],
  )

  const secs = Math.ceil(msLeft / 1000)

  return (
    <BoardLayout
      board={
        <div className="relative">
          <div ref={el} className="cg-wrap aspect-square w-full" />
          {phase !== 'running' && (
            <div className="absolute inset-0 z-10 grid place-items-center rounded bg-panel/90 backdrop-blur-sm">
              <div className="grid justify-items-center gap-3 p-4 text-center">
                {phase === 'done' ? (
                  <>
                    <div className="text-4xl font-extrabold tabular">{score}</div>
                    <div className="text-fg-2">{t('puzzles.coords.score', { count: score })}</div>
                    <div className="text-sm text-fg-3 tabular">{t('puzzles.coords.best', { best })}</div>
                  </>
                ) : (
                  <p className="max-w-52 text-fg-2">{t('puzzles.coords.howto')}</p>
                )}
                <button className="btn btn-primary btn-lg" onClick={start}>
                  {phase === 'done' ? t('puzzles.coords.again') : t('common.start')}
                </button>
              </div>
            </div>
          )}
        </div>
      }
      side={
        <div className="grid content-start gap-3 p-4">
          <div className="flex items-baseline justify-between">
            <div className="tabular text-sm font-bold text-fg-3">
              {phase === 'running' ? t('puzzles.coords.time', { secs }) : ' '}
            </div>
            <div className="tabular text-sm font-bold text-accent">{score}</div>
          </div>
          <div
            className={`grid min-h-20 place-items-center rounded-ui text-4xl font-extrabold transition-colors ${
              flash === 'right' ? 'bg-accent/25 text-accent' : flash === 'wrong' ? 'bg-warn/25 text-warn' : 'bg-panel-2'
            }`}
          >
            {phase === 'running' ? target : ' '}
          </div>
        </div>
      }
    />
  )
}

