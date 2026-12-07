import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { START_FEN, epd, playUci, uciOf } from '../../chess/util'
import { play, playMoveSound } from '../../chess/sounds'
import { useSettings } from '../../settings'
import type { RepertoireRow } from '../../db/db'
import { answerQuality, grade } from './repertoire'
import { xpAdd } from '../xp'
import { recordAttempt } from './accuracy'
import { db } from '../../db/db'
import { buildTree, chooseOpponent, freshScore, scoreCorrect, scoreMiss, scoreWalk, type DrillScore, type DrillTree } from './drill'
import { bookMoves, prefetchBook, warmBook } from './bookCache'
import { warmEvals } from './evalCache'
import { REPLY_DELAY, SETUP_DELAY } from '../puzzles/usePuzzle'
import { pickPromotion } from '../puzzles/promotion'
import { unlock } from '../achievements/achievements'

export type DrillPhase = 'starting' | 'user' | 'opponent' | 'missed' | 'walk-done' | 'session-done'

export interface XpPop {
  id: number
  amount: number
}

/** Pacing of the repetition loop: long enough to see the right move, short enough to keep flow. */
const WALK_CELEBRATE_MS = 750

/**
 * A drill scoped to one opening system (from its lessons) instead of the whole repertoire:
 * split into two halves, and replaying every missed position until it is answered.
 */
export interface DrillOptions {
  /** part 1: each walk ends once this many plies are on the board */
  endPly?: number
  /** part 2: each walk starts this many plies in, auto-played along one of the tree's lines */
  startPly?: number
  /** SAN paths from the start to positions missed before: the next walks replay them first */
  replay?: string[][]
  /** a miss: the SAN path to the position the user got wrong */
  onMissPath?: (path: string[]) => void
  /** a replayed position answered correctly: it can leave the replay list */
  onReplayCleared?: (path: string[]) => void
  /** every answer, with the card it was for — system drills count reps without the repertoire DB */
  onAnswer?: (card: RepertoireRow, correct: boolean) => void
  /** mistakes only: walk nothing but the replay paths; a walk ends once its missed move is answered,
      the session once the list is empty */
  onlyReplay?: boolean
}

export interface DrillBoard {
  tree: DrillTree | null
  fen: string
  lastMove: [string, string] | null
  highlights: Map<string, string> | undefined
  correctArrow: string | null
  /** positions of the current walk, for naming the opening being drilled */
  walkFens: string[]
  /** the last correct recall, for explaining why it is the move */
  lastCorrect: { fenBefore: string; uci: string } | null
  /** the opponent's last reply, for explaining what their move does */
  lastOpponent: { fenBefore: string; uci: string } | null
  /** the armed user position, for hinting before the move; reps drives teach-vs-test mode */
  armed: { fen: string; uci: string; reps: number } | null
  phase: DrillPhase
  score: DrillScore
  pops: XpPop[]
  /** the frozen mistake the board still shows: the wrong move, the right one, and where it happened */
  frozen: { wrong: string; correct: string; fenBefore: string } | null
  /** back to the position before the miss: the learner tries the same move again at once */
  undoMiss: () => void
  /** the whole walk from the start, when the miss is understood */
  retryWalk: () => void
  onMove: (from: string, to: string, promotion?: string) => void
  keepGoing: () => void
  userColor: 'w' | 'b'
  target: number
}

/**
 * Drives repetition drilling of a repertoire tree: the user recalls every one of their moves from
 * the root down, the opponent answers frequency-weighted, a miss flashes the right move and
 * restarts the walk at once. XP, combos and clean walks are the score; SM-2 grading underneath.
 */
/** Grades the freshest copy of the card: the session snapshot is stale after its first answer. */
function gradeFresh(card: RepertoireRow, quality: number): void {
  void db.repertoire.get(card.id).then((row) => {
    if (row) void grade(row, quality)
  })
}

export function useDrill(cards: RepertoireRow[] | null, color: 'w' | 'b', target: number, opts: DrillOptions = {}): DrillBoard {
  const optsRef = useRef(opts)
  optsRef.current = opts
  const band = useSettings((s) => s.opponentBand)
  const tree: DrillTree | null = useMemo(() => (cards?.length ? buildTree(cards, color) : null), [cards, color])
  const [fen, setFen] = useState(START_FEN)
  const [lastMove, setLastMove] = useState<[string, string] | null>(null)
  const [highlights, setHighlights] = useState<Map<string, string> | undefined>()
  const [correctArrow, setCorrectArrow] = useState<string | null>(null)
  const [lastCorrect, setLastCorrect] = useState<{ fenBefore: string; uci: string } | null>(null)
  const [lastOpponent, setLastOpponent] = useState<{ fenBefore: string; uci: string } | null>(null)
  const [armed, setArmed] = useState<{ fen: string; uci: string; reps: number } | null>(null)
  const [walkFens, setWalkFens] = useState<string[]>([])
  const [phase, setPhase] = useState<DrillPhase>('starting')
  const [frozen, setFrozen] = useState<{ wrong: string; correct: string; fenBefore: string } | null>(null)
  const frozenExp = useRef<{ san: string; uci: string; card: RepertoireRow } | null>(null)
  const [score, setScore] = useState<DrillScore>(freshScore)
  const [pops, setPops] = useState<XpPop[]>([])
  const [endless, setEndless] = useState(false)

  const chess = useRef(new Chess())
  const timers = useRef<number[]>([])
  const popId = useRef(0)
  const shownAt = useRef(0)
  const expected = useRef<{ san: string; uci: string; card: RepertoireRow } | null>(null)
  const walkHadMiss = useRef(false)
  /** missed positions still to replay (SAN paths), and the one this walk is steering to */
  const replayQueue = useRef<string[][]>([])
  const forced = useRef<string[] | null>(null)
  /** the walk's moves in SAN from the start — kept apart from chess.js history, which the board
      copy taken on each correct answer (new Chess(fen)) would otherwise reset */
  const sans = useRef<string[]>([])
  const history = () => sans.current
  const scoreRef = useRef(score)
  scoreRef.current = score

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const sync = useCallback(() => {
    const fen = chess.current.fen()
    setFen(fen)
    setWalkFens((w) => (w[w.length - 1] === fen ? w : [...w, fen]))
  }, [])

  const pop = useCallback((amount: number) => {
    const id = ++popId.current
    setPops((p) => [...p, { id, amount }])
    window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1100)
  }, [])

  const finishWalk = useCallback(() => {
    const clean = !walkHadMiss.current
    setScore((s) => scoreWalk(s, walkHadMiss.current))
    setPhase('walk-done')
    if (clean) {
      play('correct')
      void unlock('perfect-walk')
    }
    // the session-done effect cancels this restart once the target is reached
    later(() => startWalkRef.current?.(), WALK_CELEBRATE_MS)
  }, [later])

  /** The user side is to move: arm the expected repertoire move and wait for input. */
  const userTurn = useCallback(() => {
    const end = optsRef.current.endPly
    if (end && sans.current.length >= end) {
      finishWalk()
      return
    }
    const key = epd(chess.current.fen())
    const exp = tree?.userMoves.get(key) ?? null
    expected.current = exp
    if (!exp) {
      finishWalk()
      return
    }
    shownAt.current = performance.now()
    setArmed({ fen: chess.current.fen(), uci: exp.uci, reps: exp.card.reps })
    setPhase('user')
  }, [tree, finishWalk])

  /** The opponent answers frequency-weighted, or the walk ends where the repertoire does. */
  const opponentTurn = useCallback(() => {
    setPhase('opponent')
    later(() => {
      const end = optsRef.current.endPly
      if (end && sans.current.length >= end) {
        finishWalk()
        return
      }
      const key = epd(chess.current.fen())
      // replaying a miss: the opponent walks the exact line that led to it
      const path = forced.current
      const played = sans.current
      const steer = path && played.length < path.length && played.every((san, i) => path[i] === san) ? path[played.length] : null
      let steerUci: string | null = null
      if (steer) {
        try {
          const m = new Chess(chess.current.fen()).move(steer)
          steerUci = uciOf(m)
        } catch {
          steerUci = null
        }
      }
      const uci = steerUci ?? chooseOpponent(tree?.oppMoves.get(key), bookMoves(key, band))
      const fenBeforeOpp = chess.current.fen()
      const m = uci ? playUci(chess.current, uci) : null
      if (m && uci) {
        setLastOpponent({ fenBefore: fenBeforeOpp, uci })
        sans.current = [...sans.current, m.san]
      }
      if (!m) {
        finishWalk()
        return
      }
      playMoveSound(m)
      setLastMove([m.from, m.to])
      sync()
      userTurn()
    }, REPLY_DELAY)
  }, [tree, band, later, sync, userTurn, finishWalk])

  const startWalk = useCallback(() => {
    walkHadMiss.current = false
    chess.current = new Chess()
    setWalkFens([])
    setLastMove(null)
    setLastOpponent(null)
    setHighlights(undefined)
    setCorrectArrow(null)
    forced.current = replayQueue.current.shift() ?? null
    sans.current = []
    if (optsRef.current.onlyReplay && !forced.current) {
      clearTimers()
      setPhase('session-done')
      return
    }
    // part 2: jump in mid-line — the first plies are played for you, along the replay path or a random line
    const start = optsRef.current.startPly
    if (start && tree) {
      const candidates = forced.current && forced.current.length >= start ? [forced.current] : tree.lines.map((l) => l.split(' ')).filter((l) => l.length > start)
      const pick = candidates[Math.floor(Math.random() * candidates.length)]
      if (pick) {
        let last = null
        for (const san of pick.slice(0, start)) last = chess.current.move(san)
        sans.current = pick.slice(0, start)
        if (last) setLastMove([last.from, last.to])
      }
    }
    sync()
    if (chess.current.turn() === color) {
      later(() => userTurn(), SETUP_DELAY / 2)
    } else {
      opponentTurn()
    }
  }, [color, sync, later, userTurn, opponentTurn, tree, clearTimers])
  const startWalkRef = useRef(startWalk)
  startWalkRef.current = startWalk

  // prefetch the masters book for every opponent position once the tree is known
  useEffect(() => {
    if (!tree) return
    void warmBook().then(() => prefetchBook([...tree.oppMoves.keys()].slice(0, 60), band))
    void warmEvals()
  }, [tree, band])

  // kick off the first walk, after queueing the stored misses that still lead to a drilled position
  useEffect(() => {
    if (!tree) return
    replayQueue.current = (optsRef.current.replay ?? []).filter((path) => {
      const c = new Chess()
      try {
        for (const san of path) c.move(san)
      } catch {
        return false
      }
      return c.turn() === color && tree.userMoves.has(epd(c.fen()))
    })
    setFrozen(null)
    frozenExp.current = null
    setPhase('starting')
    const id = window.setTimeout(() => startWalkRef.current(), 300)
    return () => window.clearTimeout(id)
  }, [tree, color])

  // timers die with the component
  useEffect(() => clearTimers, [clearTimers])

  // target reached: the session offers its summary unless the user chose to keep going
  useEffect(() => {
    if (!endless && score.cleanWalks >= target && target > 0 && phase !== 'session-done') {
      clearTimers()
      setPhase('session-done')
    }
  }, [score, target, endless, phase, clearTimers])

  const onMove = useCallback(
    (from: string, to: string, promotion?: string) => {
      if (phase !== 'user' || !expected.current) return
      const exp = expected.current
      const trial = new Chess(chess.current.fen())
      const m = playUci(trial, from + to + pickPromotion(from, to, promotion, exp.uci, useSettings.getState().autoQueen))
      if (!m) return
      const uci = uciOf(m)
      const ms = performance.now() - shownAt.current

      if (uci === exp.uci) {
        const path = forced.current
        const at = history()
        const hitTarget = !!path && at.length === path.length && at.every((san, i) => path[i] === san)
        if (hitTarget) optsRef.current.onReplayCleared?.(path)
        optsRef.current.onAnswer?.(exp.card, true)
        setArmed(null)
        setLastCorrect({ fenBefore: chess.current.fen(), uci })
        chess.current = trial
        sans.current = [...sans.current, m.san]
        playMoveSound(m)
        setLastMove([m.from, m.to])
        setHighlights(new Map([[m.to, 'right']]))
        sync()
        // input is closed the moment a move lands: 'user' strictly means the drill awaits one
        setPhase('opponent')
        const next = scoreCorrect(scoreRef.current, ms)
        setScore(next.score)
        pop(next.gained)
        void xpAdd(next.gained)
        recordAttempt(epd(chess.current.fen()), color, true, ms)
        gradeFresh(exp.card, answerQuality(true, ms))
        later(() => {
          setHighlights(undefined)
          // mistakes only: the missed move is answered — that walk has done its job
          if (hitTarget && optsRef.current.onlyReplay) finishWalk()
          else opponentTurn()
        }, REPLY_DELAY)
        return
      }

      // a miss: the position freezes on the mistake — the wrong move stays on the board with the
      // right one drawn over it, and only the learner moves on: back to the position to try again,
      // or the walk from the start. The exact line is replayed next walk either way, and remembered
      // for the next session.
      play('wrong')
      setHighlights(new Map([[m.to, 'wrong']]))
      setFen(trial.fen())
      setLastMove([m.from, m.to])
      setPhase('missed')
      frozenExp.current = exp
      setFrozen({ wrong: uci, correct: exp.uci, fenBefore: chess.current.fen() })
      setArmed(null)
      walkHadMiss.current = true
      const missPath = history()
      replayQueue.current = [missPath, ...replayQueue.current.filter((p) => p.join(' ') !== missPath.join(' '))]
      optsRef.current.onMissPath?.(missPath)
      optsRef.current.onAnswer?.(exp.card, false)
      recordAttempt(epd(chess.current.fen()), color, false, Date.now() - shownAt.current)
      setScore((s) => scoreMiss(s))
      gradeFresh(exp.card, answerQuality(false, 0))
      setCorrectArrow(exp.uci)
    },
    [phase, sync, later, opponentTurn, pop, finishWalk],
  )

  /** back to the position before the miss: the learner tries the same move again at once */
  const undoMiss = useCallback(() => {
    setFrozen(null)
    setCorrectArrow(null)
    setHighlights(undefined)
    sync()
    const prev = chess.current.history({ verbose: true }).at(-1)
    setLastMove(prev ? [prev.from, prev.to] : null)
    if (frozenExp.current) {
      const fx = frozenExp.current
      expected.current = fx
      setArmed({ fen: chess.current.fen(), uci: fx.uci, reps: fx.card.reps })
      shownAt.current = Date.now()
    }
    setPhase('user')
  }, [sync])

  /** the whole walk from the start, when the miss is understood */
  const retryWalk = useCallback(() => {
    setFrozen(null)
    setCorrectArrow(null)
    setHighlights(undefined)
    startWalkRef.current?.()
  }, [])

  const keepGoing = useCallback(() => {
    setEndless(true)
    startWalkRef.current?.()
  }, [])

  return { tree, fen, lastMove, highlights, correctArrow, walkFens, lastCorrect, lastOpponent, armed, phase, score, pops, frozen, undoMiss, retryWalk, onMove, keepGoing, userColor: color, target }
}
