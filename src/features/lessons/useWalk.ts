import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import type { DrawShape } from '@lichess-org/chessground/draw'
import { uciOf } from '../../chess/util'
import { play, playMoveSound } from '../../chess/sounds'
import { uciArrow } from '../../board/shapes'
import { REPLY_DELAY, SNAP_BACK_DELAY } from '../puzzles/usePuzzle'
import type { LessonStep } from './lessonData'

type WalkStep = Extract<LessonStep, { kind: 'walk' }>

/** A move the learner got wrong inside a walk: the position, the right move, and its reason. */
export interface WalkMiss {
  fen: string
  uci: string
  san: string
  /** the line's ply of the expected move — the key of its note */
  ply: number
}

export interface WalkBoard {
  fen: string
  lastMove: [string, string] | null
  highlights: Map<string, string> | undefined
  shapes: DrawShape[] | undefined
  /** the learner's move is awaited, the scripted reply is on its way, or the line is played out */
  phase: 'user' | 'reply' | 'done'
  /** the ply whose note to show: guided shows the coming move's reason, recall the one just played */
  notePly: number | null
  /** learner moves played / to play — the walk's own progress bar */
  progress: { done: number; total: number }
  onMove: (from: string, to: string, promotion?: string) => void
}

/**
 * Plays an opening line move by move from its start: the scripted side answers by itself, the
 * learner plays every move of `step.side`. Guided mode shows each move as an arrow before it is
 * played; recall asks for it from memory and only shows it after a miss. A miss never ends the
 * walk — the right move is drawn and the learner plays it, so the line is always completed by hand.
 */
export function useWalk(step: WalkStep | null, attempt: number, cb: { onMiss: (m: WalkMiss) => void; onDone: () => void }): WalkBoard {
  const cbRef = useRef(cb)
  cbRef.current = cb
  const sans = useMemo(() => step?.line.split(/\s+/).filter(Boolean) ?? [], [step])
  const chess = useRef(new Chess())
  const [ply, setPly] = useState(0)
  const [fen, setFen] = useState(step?.fen ?? '')
  const [lastMove, setLastMove] = useState<[string, string] | null>(null)
  const [highlights, setHighlights] = useState<Map<string, string> | undefined>()
  const [phase, setPhase] = useState<WalkBoard['phase']>('reply')
  const [missedHere, setMissedHere] = useState(false)
  const [lastPlayed, setLastPlayed] = useState<number | null>(null)
  const timers = useRef<number[]>([])

  const mine = useCallback((i: number) => {
    if (!step) return false
    // the side to move at ply i follows from the start position's turn
    const first = new Chess(step.fen).turn()
    const mover = i % 2 === 0 ? first : first === 'w' ? 'b' : 'w'
    return mover === step.side
  }, [step])

  /** plays scripted replies until it is the learner's turn or the line ends */
  const advance = useCallback(
    (from: number) => {
      let i = from
      const next = () => {
        if (i >= sans.length) {
          setPhase('done')
          cbRef.current.onDone()
          return
        }
        if (mine(i)) {
          setPly(i)
          setPhase('user')
          return
        }
        setPhase('reply')
        timers.current.push(
          window.setTimeout(() => {
            const m = chess.current.move(sans[i])
            playMoveSound(m)
            setLastMove([m.from, m.to])
            setFen(chess.current.fen())
            i += 1
            next()
          }, REPLY_DELAY),
        )
      }
      next()
    },
    [sans, mine],
  )

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (!step) return
    chess.current = new Chess(step.fen)
    setFen(step.fen)
    setLastMove(null)
    setHighlights(undefined)
    setMissedHere(false)
    setLastPlayed(null)
    setPly(0)
    advance(0)
    return () => timers.current.forEach(clearTimeout)
  }, [step, attempt, advance])

  const expected = useMemo(() => {
    if (!step || phase !== 'user' || ply >= sans.length) return null
    try {
      const m = new Chess(fen).move(sans[ply])
      return { uci: uciOf(m), san: m.san }
    } catch {
      return null
    }
  }, [step, phase, ply, sans, fen])

  const onMove = useCallback(
    (from: string, to: string, promotion?: string) => {
      if (!step || phase !== 'user' || !expected) return
      let m
      try {
        m = new Chess(chess.current.fen()).move({ from, to, promotion: promotion ?? 'q' })
      } catch {
        return
      }
      if (uciOf(m) === expected.uci || m.san === expected.san) {
        const played = chess.current.move(expected.san)
        playMoveSound(played)
        setLastMove([played.from, played.to])
        setFen(chess.current.fen())
        setHighlights(new Map([[played.to, 'right']]))
        timers.current.push(window.setTimeout(() => setHighlights(undefined), 500))
        setMissedHere(false)
        setLastPlayed(ply)
        advance(ply + 1)
        return
      }
      // a miss: flash it, draw the right move, and wait for the learner to play it
      play('wrong')
      setHighlights(new Map([[to, 'wrong']]))
      timers.current.push(window.setTimeout(() => setHighlights(undefined), SNAP_BACK_DELAY))
      if (!missedHere) cbRef.current.onMiss({ fen: chess.current.fen(), uci: expected.uci, san: expected.san, ply })
      setMissedHere(true)
    },
    [step, phase, expected, ply, advance, missedHere],
  )

  const shapes = useMemo(() => {
    if (!expected || !step) return undefined
    return step.mode === 'guided' || missedHere ? [uciArrow(expected.uci, missedHere ? 'red' : 'green')] : undefined
  }, [expected, step, missedHere])

  const total = useMemo(() => sans.filter((_, i) => mine(i)).length, [sans, mine])
  const done = useMemo(() => sans.slice(0, phase === 'done' ? sans.length : ply).filter((_, i) => mine(i)).length, [sans, ply, phase, mine])

  return {
    fen,
    lastMove,
    highlights,
    shapes,
    phase,
    notePly: step?.mode === 'guided' && phase === 'user' ? ply : lastPlayed,
    progress: { done, total },
    onMove,
  }
}
