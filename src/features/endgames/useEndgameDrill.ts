import { preferredSide } from '../../settings'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { fenTurn, parseUci, playUci } from '../../chess/util'
import { play, playMoveSound } from '../../chess/sounds'
import { sharedEngine, type SearchOptions, type SearchResult } from '../../engine/engine'
import { SETUP_DELAY } from '../puzzles/usePuzzle'
import { xpAdd, levelOf } from '../xp'
import { toast } from '../../ui/kit'
import i18n from 'i18next'
import { eloForRow, gradeEndgame, loadEndgameRow, sessionColor } from './schedule'
import { recordAttempt } from '../openings/accuracy'
import { epd } from '../../chess/util'
import { dealPosition, engineValidate, withinMs } from './validate'
import { generatePosition } from './generate'
import { analyzeEndgameFailure, type FailureWhy, type TryMove } from './failureWhy'
import type { EndgamePattern } from './patterns'
import { unlock } from '../achievements/achievements'

/**
 * Drives one endgame pattern session: fresh generated positions one after another, the user plays
 * the training side against the strength-ramped engine. A success grades the SM-2 card, celebrates
 * and deals a new position at once; a failure shows the key idea and offers a retry on a new
 * position — repetition is the point, memorizing positions is impossible.
 */

export type EndgamePhase = 'preparing' | 'playing' | 'thinking' | 'success' | 'failed'

export interface TutorialState {
  /** the engine's solution line in UCI, alternating from the served position */
  script: string[]
  /** SAN per scripted ply, for the step card */
  sans: string[]
  /** index of the ply currently shown (arrow drawn, not yet played); script.length when finished */
  ply: number
  /** the served position: exiting the tutorial re-deals it untouched */
  startFen: string
}

/** Celebration before the next card: long enough to feel the win, short enough to keep flow. */
const SUCCESS_PAUSE = 1400
/** An engine score beyond this (centipawns, for the attacker) means a held draw is not held. */
const HOLD_MARGIN = 150
/** Mate/promote tries end here: endless shuffling is a failure to convert. */
const MOVE_CAP = 60

export interface EndgameScore {
  xp: number
  combo: number
  bestCombo: number
  successes: number
  failures: number
}

export interface XpPop {
  id: number
  amount: number
}

export interface EndgameDrill {
  phase: EndgamePhase
  fen: string
  lastMove: [string, string] | null
  highlights: Map<string, string> | undefined
  userColor: 'w' | 'b'
  elo: number
  score: EndgameScore
  pops: XpPop[]
  /** user moves survived in a hold card */
  holdDone: number
  /** increments with every card, so the board can key on it */
  cardNo: number
  /** why the failed try collapsed, move-level — lands after the failure shows, null when cumulative */
  failureWhy: FailureWhy | null
  onMove: (from: string, to: string, promotion?: string) => void
  retry: () => void
  /** re-serve the failed position exactly as dealt — repetition of what beat you, never a convenient fresh one */
  redoPosition: () => void
  /** take back the last user move plus the engine's answer — free, always */
  undo: () => void
  /** re-play what undo took back, engine answer included — no re-search */
  redo: () => void
  canUndo: boolean
  canRedo: boolean
  hint: () => void
  /** the escalated (second-press) hint arrow, valid only for its own position's FEN */
  hintArrow: { uci: string; fen: string } | null
  /** step-by-step tutorial walkthrough of the engine line, or null when it is off */
  tutorial: TutorialState | null
  startTutorial: () => void
  nextTutorialStep: () => void
  exitTutorial: () => void
}

const freshScore = (): EndgameScore => ({ xp: 0, combo: 0, bestCombo: 0, successes: 0, failures: 0 })

/** A move undo popped, kept so redo can restore it exactly — engine replies included, without re-asking. */
interface UndoneMove {
  uci: string
  san: string
  fenBefore: string
  color: 'w' | 'b'
}

/** Success XP scales with the strength the engine was beaten at; combos multiply. */
export function xpForSuccess(elo: number, combo: number): number {
  const base = 10 + Math.max(0, Math.round((elo - 1320) / 150)) * 5
  return Math.round(base * (1 + Math.min(combo, 20) * 0.05))
}

export function useEndgameDrill(pattern: EndgamePattern): EndgameDrill {
  const [phase, setPhase] = useState<EndgamePhase>('preparing')
  const [fen, setFen] = useState('8/8/8/8/8/8/8/8 w - - 0 1')
  const [lastMove, setLastMove] = useState<[string, string] | null>(null)
  const [highlights, setHighlights] = useState<Map<string, string> | undefined>()
  const [hintArrow, setHintArrow] = useState<{ uci: string; fen: string } | null>(null)
  const [tutorial, setTutorial] = useState<TutorialState | null>(null)
  const tutorialRef = useRef(tutorial)
  tutorialRef.current = tutorial
  const [userColor, setUserColor] = useState<'w' | 'b'>('w')
  const [elo, setElo] = useState(pattern.baseElo)
  const [score, setScore] = useState<EndgameScore>(freshScore)
  const [pops, setPops] = useState<XpPop[]>([])
  const [holdDone, setHoldDone] = useState(0)
  const [cardNo, setCardNo] = useState(0)
  const [failureWhy, setFailureWhy] = useState<FailureWhy | null>(null)
  const [colorReady, setColorReady] = useState(false)
  /** undo/redo availability mirrored into state — the chess instance itself lives in a ref */
  const [stacks, setStacks] = useState({ canUndo: false, canRedo: false })

  const chess = useRef(new Chess())
  /** bumped with every card and on unmount: stale engine answers are dropped */
  const round = useRef(0)
  const timers = useRef<number[]>([])
  const popId = useRef(0)
  const shownAt = useRef(0)
  const userMoves = useRef(0)
  /** the try's user moves in order, for the post-mortem */
  const tryMoves = useRef<TryMove[]>([])
  /** the served position, kept so a failed card can be re-dealt exactly */
  const posFen = useRef('')
  /** history length at the user's first decision point — undo never rewinds past it */
  const floorMoves = useRef(0)
  /** moves undo popped, in original play order — redo replays them without re-asking the engine */
  const redoStack = useRef<UndoneMove[]>([])
  /** a re-dealt failed position: success repairs but does not re-grade the card or grow the combo */
  const repair = useRef(false)
  const seedUsed = useRef(0)
  /** set once the engine times out or throws: deals and replies stop waiting on it */
  const engineDead = useRef(false)
  const scoreRef = useRef(score)
  scoreRef.current = score
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])
  useEffect(() => {
    const timersAtMount = timers
    const roundAtMount = round
    return () => {
      roundAtMount.current++
      timersAtMount.current.forEach(clearTimeout)
    }
  }, [])

  const pop = useCallback((amount: number) => {
    const id = ++popId.current
    setPops((p) => [...p, { id, amount }])
    window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1100)
  }, [])

  /** the undo/redo buttons mirror the real stacks after every board mutation */
  const syncStacks = useCallback(() => {
    setStacks({
      canUndo: chess.current.history().length > floorMoves.current,
      canRedo: redoStack.current.length > 0,
    })
  }, [])

  const succeed = useCallback(
    (mine: number, ms: number) => {
      if (mine !== round.current) return
      play('correct')
      setPhase('success')
      // a repair rep pays base XP at half rate: converting what beat you is real work and must feel
      // like it — but the card is not re-graded (the failure already rescheduled it) and the combo
      // the failure broke stays broken
      const gained = repair.current ? Math.ceil(xpForSuccess(elo, 0) / 2) : xpForSuccess(elo, scoreRef.current.combo)
      pop(gained)
      // endgame work feeds the same persistent levels as openings — XP is only ever added;
      // a crossing is celebrated the moment it happens, endgame sessions never end formally
      void xpAdd(gained).then((total) => {
        if (levelOf(total) > levelOf(total - gained)) toast(i18n.t('common.levelUp', { level: levelOf(total) }), 'success')
      })
      setScore((s) => {
        if (repair.current) return { ...s, xp: s.xp + gained }
        const combo = s.combo + 1
        return { ...s, combo, bestCombo: Math.max(s.bestCombo, combo), successes: s.successes + 1, xp: s.xp + gained }
      })
      void unlock('first-endgame-convert')
      if (scoreRef.current.combo + (repair.current ? 0 : 1) >= 5) void unlock('endgame-combo-5')
      if (!repair.current) void gradeEndgame(pattern.id, userColor, true, ms, seedUsed.current)
      // grading skips the repair because the failure already rescheduled the card; the training
      // telemetry does not — converting the position after the repair is still a success
      recordAttempt(epd(chess.current.fen()), userColor, true, ms, 'endgame')
      repair.current = false
      later(() => prepareRef.current?.(), SUCCESS_PAUSE)
    },
    [elo, later, pattern.id, pop, userColor],
  )

  const fail = useCallback(
    (mine: number, ms: number) => {
      if (mine !== round.current) return
      play('wrong')
      setPhase('failed')
      setScore((s) => ({ ...s, combo: 0, failures: s.failures + 1 }))
      // a failed repair does not grade the card down twice for the same position — the first
      // failure already rescheduled it; the attempt is still recorded honestly
      if (!repair.current) void gradeEndgame(pattern.id, userColor, false, ms, seedUsed.current)
      recordAttempt(epd(chess.current.fen()), userColor, false, ms, 'endgame')
      // the post-mortem lands when it is ready: the general technique steps are already up,
      // the concrete why-this-move joins them without making the failure wait for the engine
      void analyzeEndgameFailure(sharedEngine(), tryMoves.current, userColor, () => mine === round.current)
        .then((why) => {
          if (mine === round.current) setFailureWhy(why)
        })
        .catch(() => undefined)
    },
    [pattern.id, userColor],
  )


  /** Search with a bound: a hung/dead engine resolves null instead of freezing the card, and once
   * known dead every later search short-circuits so play continues engine-free. */
  const engineSearch = useCallback(
    async (fen: string, opts: SearchOptions, ms: number): Promise<SearchResult | null> => {
      if (engineDead.current) return null
      const r = await withinMs(sharedEngine().search(fen, opts), ms)
      if (r === null) engineDead.current = true
      return r
    },
    [],
  )

  /** A legal move at random — the engine's stand-in once it is known dead. */
  const randomUci = useCallback((): string | null => {
    const moves = chess.current.moves({ verbose: true })
    const m = moves[Math.floor(Math.random() * moves.length)]
    return m ? m.from + m.to + (m.promotion ?? '') : null
  }, [])
  /** The engine (attacker in hold goals, defender otherwise) answers the user's move. */
  const engineReply = useCallback(
    async (mine: number) => {
      setPhase('thinking')
      try {
        const r = await engineSearch(chess.current.fen(), { movetime: 350, elo }, 4000)
        if (mine !== round.current) return
        const bestmove = r?.bestmove ?? randomUci()
        if (!bestmove) {
          setPhase('playing')
          return
        }
        const m = playUci(chess.current, bestmove)
        if (m) {
          playMoveSound(m)
          setLastMove([m.from, m.to])
          setFen(chess.current.fen())
        }
        const ms = performance.now() - shownAt.current
        if (chess.current.isGameOver()) {
          // checkmate is always a failure for the user; a draw holds a hold goal but nothing else
          if (!chess.current.isCheckmate() && pattern.goal === 'hold') return succeed(mine, ms)
          return fail(mine, ms)
        }
        // without the material the goal needs, the try is hopeless: a mate piece captured, the last pawn gone
        const userPieces = chess.current.board().flat().filter((sq) => sq && sq.color === userColor && sq.type !== 'k')
        if (pattern.goal === 'promote' && !userPieces.some((sq) => sq!.type === 'p')) return fail(mine, ms)
        if (pattern.goal === 'mate' && !userPieces.length) return fail(mine, ms)
        if (userMoves.current >= MOVE_CAP) return fail(mine, ms)
        // a held position rarely ends by itself: after holding long enough, ask the engine if it still sees a win
        if (pattern.goal === 'hold' && pattern.hold && userMoves.current >= pattern.hold) {
          const check = await engineSearch(chess.current.fen(), { depth: 16 }, 8000)
          if (mine !== round.current) return
          const scoreLine = check?.lines[0]?.score
          const sign = userColor === 'w' ? -1 : 1
          const attackerWins =
            scoreLine && (scoreLine.mate !== undefined ? scoreLine.mate * sign > 0 : (scoreLine.cp ?? 0) * sign > HOLD_MARGIN)
          if (scoreLine && !attackerWins) return succeed(mine, ms)
        }
        // the engine's opening answer in a hold goal is part of the deal: the undo floor rises past it
        if (userMoves.current === 0) floorMoves.current = chess.current.history().length
        setPhase('playing')
        syncStacks()
      } catch {
        // a crashed engine must not freeze the card: count it as a failed try, the retry deals fresh
        if (mine === round.current) fail(mine, performance.now() - shownAt.current)
      }
    },
    [elo, fail, pattern, succeed, userColor, syncStacks, engineSearch, randomUci],
  )

  /** Puts a position on the board and starts the try — shared by fresh deals and same-position redos. */
  const serveFen = useCallback(
    (serveThis: string, mine: number) => {
      posFen.current = serveThis
      chess.current = new Chess(serveThis)
      setFen(serveThis)
      floorMoves.current = 0
      redoStack.current = []
      userMoves.current = 0
      tryMoves.current = []
      setFailureWhy(null)
      setHoldDone(0)
      shownAt.current = performance.now()
      setCardNo((n) => n + 1)
      // hold goals: the attacker moves first and the user answers
      if (fenTurn(serveThis) !== userColor) {
        setPhase('thinking')
        syncStacks()
        later(() => {
          if (round.current === mine) void engineReply(mine)
        }, SETUP_DELAY)
      } else {
        setPhase('playing')
        syncStacks()
      }
    },
    [userColor, engineReply, later, syncStacks],
  )

  /** Deals a fresh generated position: validated by the engine before it is served. */
  const prepare = useCallback(async () => {
    setTutorial(null)
    const mine = ++round.current
    clearTimers()
    repair.current = false
    setPhase('preparing')
    setHighlights(undefined)
    setLastMove(null)
    const row = await loadEndgameRow(pattern.id, userColor)
    if (mine !== round.current) return
    setElo(eloForRow(pattern, row))
    // dealPosition bounds the wait and falls back to a raw generated position: a hung engine
    // (wasm never answering on a squeezed phone) must never strand the card in 'preparing'.
    // Once the engine is known dead, deals skip validation entirely and serve raw positions.
    const pos = engineDead.current
      ? { ...generatePosition(pattern, row.seed + 5, userColor), attempts: 0, valid: false }
      : await dealPosition(pattern, row.seed, userColor, engineValidate)
    if (pos.attempts === 0) engineDead.current = true
    if (mine !== round.current) return
    // generateValidated returns the seed of the served position: every seed up to it was consumed
    seedUsed.current = pos.seed
    serveFen(pos.fen, mine)
  }, [pattern, userColor, clearTimers, serveFen])
  const prepareRef = useRef(prepare)
  prepareRef.current = prepare

  // the session color is picked once from the two cards' repetition counts, then the first deal
  useEffect(() => {
    let live = true
    void Promise.all([loadEndgameRow(pattern.id, 'w'), loadEndgameRow(pattern.id, 'b')]).then(([w, b]) => {
      if (!live) return
      setUserColor(preferredSide(() => sessionColor(w, b)))
      setColorReady(true)
    })
    return () => {
      live = false
    }
  }, [pattern.id])

  // the first card deals once the session color is known; the stream restarts if it ever changes
  useEffect(() => {
    if (colorReady) void prepareRef.current?.()
  }, [userColor, colorReady])

  const onMove = useCallback(
    (from: string, to: string, promotion?: string) => {
      if (phaseRef.current !== 'playing' || tutorialRef.current) return
      const mine = round.current
      const fenBefore = chess.current.fen()
      const uci = from + to + (promotion ?? '')
      const m = playUci(chess.current, uci)
      if (!m) return
      tryMoves.current.push({ fenBefore, uci, san: m.san })
      // a real move buries the redo stack — the future the undo kept no longer exists
      redoStack.current = []
      setHighlights(undefined)
      playMoveSound(m)
      setLastMove([m.from, m.to])
      setFen(chess.current.fen())
      userMoves.current++
      setHoldDone(userMoves.current)
      syncStacks()
      const ms = performance.now() - shownAt.current
      if (chess.current.isCheckmate()) return succeed(mine, ms)
      if (chess.current.isGameOver()) {
        // stalemate or a repetition draw holds a hold goal; anything else is a wasted win
        if (pattern.goal === 'hold') return succeed(mine, ms)
        return fail(mine, ms)
      }
      // a promotion the defender cannot simply take back is the point of a promote goal
      if (pattern.goal === 'promote' && m.promotion && !chess.current.moves({ verbose: true }).some((x) => x.to === m.to && x.captured)) {
        return succeed(mine, ms)
      }
      void engineReply(mine)
    },
    [engineReply, fail, pattern.goal, succeed, syncStacks],
  )

  const retry = useCallback(() => {
    void prepareRef.current?.()
  }, [])

  /**
   * The failed position again, exactly as it was dealt: repetition is how a technique becomes a
   * reflex, and you repeat the one that beat you — never a convenient fresh one. The repair rep
   * pays reduced XP and neither re-grades the card nor grows the combo; the fresh stream grades.
   */
  const redoPosition = useCallback(() => {
    if (!posFen.current) return
    setTutorial(null)
    repair.current = true
    const mine = ++round.current
    clearTimers()
    setHighlights(undefined)
    setLastMove(null)
    serveFen(posFen.current, mine)
  }, [clearTimers, serveFen])

  /**
   * Take back the last user move — and the engine's answer with it, so the position returns to the
   * exact decision point. Free, always: taking a move back is how learning works, never a penalty.
   * The popped moves wait on the redo stack for a swipe right.
   */
  const undo = useCallback(() => {
    if (phaseRef.current !== 'playing' && phaseRef.current !== 'thinking') return
    if (tutorialRef.current) return
    if (chess.current.history().length <= floorMoves.current) return
    // drop any engine reply still on its way
    round.current++
    const popped: UndoneMove[] = []
    const pack = (mv: { from: string; to: string; promotion?: string; san: string; before: string; color: 'w' | 'b' } | null) => {
      if (mv) popped.unshift({ uci: mv.from + mv.to + (mv.promotion ?? ''), san: mv.san, fenBefore: mv.before, color: mv.color })
    }
    pack(chess.current.undo() ?? null)
    // when the engine already answered, its move went first — the user undoes their own choice too
    if (chess.current.turn() !== userColor && chess.current.history().length > floorMoves.current) {
      pack(chess.current.undo() ?? null)
    }
    if (!popped.length) return
    redoStack.current = popped
    // the undone user moves leave the post-mortem record — they never happened now
    const undoneUser = popped.filter((mv) => mv.color === userColor).length
    for (let i = 0; i < undoneUser; i++) tryMoves.current.pop()
    userMoves.current = tryMoves.current.length
    setHoldDone(userMoves.current)
    setFen(chess.current.fen())
    setLastMove(null)
    setHighlights(undefined)
    setPhase('playing')
    syncStacks()
  }, [userColor, syncStacks])

  /** Re-play what undo took back — the engine's recorded answer comes with it, no re-search. */
  const redo = useCallback(() => {
    if (phaseRef.current !== 'playing' || !redoStack.current.length) return
    if (tutorialRef.current) return
    let last: ReturnType<typeof playUci> = null
    for (const mv of redoStack.current) {
      const m = playUci(chess.current, mv.uci)
      if (!m) break
      if (mv.color === userColor) tryMoves.current.push({ fenBefore: mv.fenBefore, uci: mv.uci, san: mv.san })
      last = m
    }
    redoStack.current = []
    userMoves.current = tryMoves.current.length
    setHoldDone(userMoves.current)
    if (last) {
      playMoveSound(last)
      setLastMove([last.from, last.to])
    }
    setFen(chess.current.fen())
    syncStacks()
    // an undo taken while the engine was still thinking leaves the engine to move after the
    // replay — its answer was never recorded, so it must actually move now
    if (chess.current.turn() !== userColor && !chess.current.isGameOver()) void engineReply(round.current)
  }, [userColor, syncStacks, engineReply])

  /**
   * The step-by-step tutorial: the engine's best line for the served position, walked one ply
   * at a time — the arrow draws the move, Next plays it. Finishing or exiting re-deals the
   * served position untouched: watch first, then play it yourself, for real this time.
   */
  const startTutorial = useCallback(() => {
    if (phaseRef.current !== 'playing' || tutorialRef.current || engineDead.current) return
    if (chess.current.turn() !== userColor) return
    const startFen = chess.current.fen()
    void withinMs(sharedEngine().search(startFen, { depth: 16 }), 8000).then((r) => {
      if (!r || phaseRef.current !== 'playing' || chess.current.fen() !== startFen) return
      const trial = new Chess(startFen)
      const script: string[] = []
      const sans: string[] = []
      for (const uci of r.lines[0]?.pv ?? []) {
        if (script.length >= 16) break
        const m = playUci(trial, uci)
        if (!m) break
        script.push(uci)
        sans.push(m.san)
      }
      if (!script.length) return
      setHintArrow(null)
      setHighlights(undefined)
      setTutorial({ script, sans, ply: 0, startFen })
    })
  }, [userColor])

  const exitTutorial = useCallback(() => {
    const t = tutorialRef.current
    if (!t) return
    setTutorial(null)
    serveFen(t.startFen, round.current)
  }, [serveFen])

  const nextTutorialStep = useCallback(() => {
    const t = tutorialRef.current
    if (!t || phaseRef.current !== 'playing') return
    const uci = t.script[t.ply]
    if (!uci) return exitTutorial()
    const m = playUci(chess.current, uci)
    if (!m) return exitTutorial()
    playMoveSound(m)
    setLastMove([m.from, m.to])
    setFen(chess.current.fen())
    if (t.ply + 1 >= t.script.length || chess.current.isGameOver()) {
      // the line's end: linger on the final position a beat, then hand the clean position back
      setTutorial({ ...t, ply: t.script.length })
      later(() => exitTutorial(), 1400)
    } else {
      setTutorial({ ...t, ply: t.ply + 1 })
    }
  }, [exitTutorial, later])

  // first press marks the piece; the second press on the same position draws the whole move —
  // green arrow plus the destination square — the same escalation lessons and puzzles use
  const hint = useCallback(() => {
    if (phaseRef.current !== 'playing') return
    const asked = chess.current.fen()
    const mine = round.current
    const escalate = hintArrow?.fen === asked || (highlights?.size ?? 0) > 0
    void sharedEngine()
      .search(asked, { depth: 14 })
      .then((r) => {
        if (!r.bestmove || mine !== round.current || chess.current.fen() !== asked) return
        const { from, to } = parseUci(r.bestmove)
        if (escalate) {
          setHintArrow({ uci: r.bestmove, fen: asked })
          setHighlights(new Map([[from, 'hint-from'], [to, 'hint-to']]))
        } else {
          setHighlights(new Map([[from, 'hint-from']]))
        }
      })
      .catch(() => undefined)
  }, [hintArrow, highlights])

  return {
    phase,
    fen,
    lastMove,
    highlights,
    hintArrow,
    tutorial,
    startTutorial,
    nextTutorialStep,
    exitTutorial,
    userColor,
    elo,
    score,
    pops,
    holdDone,
    cardNo,
    failureWhy,
    onMove,
    retry,
    redoPosition,
    undo,
    redo,
    canUndo: stacks.canUndo,
    canRedo: stacks.canRedo,
    hint,
  }
}
