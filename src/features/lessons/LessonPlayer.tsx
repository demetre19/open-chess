import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Chess } from 'chess.js'
import { ArrowRight, ArrowUUpLeft, ArrowUUpRight, CaretLeft, CaretRight, CheckCircle, FastForward, GraduationCap, Question, Star } from '@phosphor-icons/react'
import { Board } from '../../board/Board'
import { BoardLayout } from '../../board/BoardLayout'
import { Panel, toast } from '../../ui/kit'
import { NotFound } from '../../ui/NotFound'
import { LESSONS, type LessonStep } from './lessonData'
import { useSettings } from '../../settings'
import { fenTurn, parseUci, playUci } from '../../chess/util'
import { play, playMoveSound } from '../../chess/sounds'
import { sharedEngine } from '../../engine/engine'
import { db, put, type LessonProgressRow } from '../../db/db'
import { localize, localizeList } from '../../i18n/content'
import { usePuzzle, type PuzzleStatus } from '../puzzles/usePuzzle'
import { TrainerStatus } from '../puzzles/TrainerStatus'
import { ActionGrid, HintButton, NextButton, RetryButton } from '../puzzles/PuzzleBoard'
import { useUndoRedoInput } from '../../ui/useUndoRedoInput'
import { analyzeEndgameFailure, type FailureWhy, type TryMove } from '../endgames/failureWhy'
import { unlock } from '../achievements/achievements'
import { describeWhy } from '../review/Coach'
import { uciArrow } from '../../board/shapes'
import { hasDrill, partAvailable } from './systems/drill'
import { useWalk } from './useWalk'
import { kvGet, kvSet } from '../../db/db'
import type { Arrow } from './lessonData'

/**
 * Every progress write is a read-modify-write inside one IndexedDB transaction: Dexie runs
 * transactions on a table one after another, so a step save and a completion landing at the
 * same moment can never overwrite each other (the race that un-completed a skipped lesson).
 */
function updateProgress(lessonId: string, change: (row: LessonProgressRow | undefined) => Partial<LessonProgressRow> | null) {
  return db.transaction('rw', db.lessonProgress, async () => {
    const existing = await db.lessonProgress.where('lessonId').equals(lessonId).first()
    const patch = change(existing)
    if (!patch) return existing
    return put<LessonProgressRow>('lessonProgress', {
      stepsDone: 0,
      completed: false,
      ...existing,
      id: existing?.id ?? lessonId,
      lessonId,
      ...patch,
    })
  })
}

/**
 * A mistake waiting in the lesson's fix round — the Lotus loop: after the last step only the
 * mistakes are replayed, a wrong redo goes back in the queue, and unfixed ones are kept per
 * lesson so the next visit opens with them. Either a whole step (a puzzle, a quiz) or one
 * position of a walk (the right move, asked again on its own).
 */
interface FixItem {
  src: number
  fen?: string
  uci?: string
  ply?: number
}
const mistakesKey = (lessonId: string) => `lessonMistakes:${lessonId}`

type State = 'playing' | 'wrong' | 'stepDone' | 'failed' | 'thinking'
/** teaching arrows in chessground's brushes: plans green, threats red, routes blue, the key idea yellow */
const BRUSH: Record<Arrow['tone'], string> = { plan: 'green', threat: 'red', route: 'blue', key: 'yellow' }
/** An engine score below this (centipawns, for the attacker) means a held draw is really held. */
const HOLD_MARGIN = 150

/** A puzzle step's progress in the lesson's terms: the reply on its way still counts as playing. */
function puzzleState(status: PuzzleStatus): State {
  if (status === 'wrong') return 'wrong'
  if (status === 'solved' || status === 'failed') return 'stepDone'
  return 'playing'
}

export default function LessonPlayer() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const nav = useNavigate()
  const lang = useSettings((s) => s.lang)
  const idx = LESSONS.findIndex((l) => l.id === id)
  const lesson = LESSONS[idx]
  const [stepIdx, setStepIdx] = useState(0)
  // stepsDone is already written after every step — reading it back is what makes a reload,
  // a phone call or a week away cost nothing: an unfinished lesson resumes at its step
  // which lesson's saved step has been read back: tied to the id, so moving to the next lesson
  // can never save step 0 over that lesson's place before its own read lands
  const [resumedId, setResumedId] = useState<string | null>(null)
  const resumed = !!lesson && resumedId === lesson.id
  useEffect(() => {
    if (!lesson) return
    let live = true
    void db.lessonProgress
      .where('lessonId')
      .equals(lesson.id)
      .first()
      .then((row) => {
        if (!live) return
        // the step you were on, wherever that was — forward or back, finished lesson or not
        const at = row?.currentStep ?? (row && !row.completed ? row.stepsDone : 0)
        setStepIdx(at >= 0 && at < lesson.steps.length ? at : 0)
        setResumedId(lesson.id)
      })
    return () => {
      live = false
    }
  }, [lesson])
  const [finished, setFinished] = useState(false)
  const [mistakes, setMistakes] = useState<FixItem[]>([])
  const [fixQueue, setFixQueue] = useState<FixItem[] | null>(null)
  const fixItem = fixQueue?.length ? fixQueue[0] : null
  const fixing = !!fixItem
  const fixingRef = useRef(false)
  fixingRef.current = fixing
  /** a wrong answer while redoing the current fix item: it goes back in the queue */
  const fixMissed = useRef(false)
  const baseStep: LessonStep | undefined = lesson?.steps[fixItem ? fixItem.src : stepIdx]
  // a walk position redone on its own is a one-move puzzle, its reason the walk's note for that move
  const step: LessonStep | undefined = useMemo(
    () =>
      fixItem?.fen && fixItem.uci && baseStep?.kind === 'walk'
        ? { kind: 'puzzle', fen: fixItem.fen, text: { en: '', es: '' }, moves: [fixItem.uci], why: baseStep.notes?.[fixItem.ply ?? -1] }
        : baseStep,
    [fixItem, baseStep],
  )
  /** the index the step's texts are keyed by: the original step, also while redoing it */
  const keyIdx = fixItem ? fixItem.src : stepIdx

  // stored mistakes of this lesson: those that still match its steps
  useEffect(() => {
    setFixQueue(null)
    setMistakes([])
    if (!lesson) return
    let live = true
    void kvGet<FixItem[]>(mistakesKey(lesson.id), []).then((items) => {
      if (!live) return
      setMistakes(
        items.filter((it) => {
          const st = lesson.steps[it.src]
          if (!st) return false
          if (!it.fen) return st.kind === 'puzzle' || st.kind === 'quiz'
          if (st.kind !== 'walk' || !it.uci) return false
          return !!playUci(new Chess(it.fen), it.uci)
        }),
      )
    })
    return () => {
      live = false
    }
  }, [lesson])
  const storeMistakes = (items: FixItem[]) => {
    setMistakes(items)
    if (lesson) void kvSet(mistakesKey(lesson.id), items)
  }
  const sameItem = (a: FixItem, b: FixItem) => a.src === b.src && (a.fen ?? '') === (b.fen ?? '')
  const addMistake = (item: FixItem) => {
    if (fixingRef.current) return
    setMistakes((cur) => {
      const next = cur.some((m) => sameItem(m, item)) ? cur : [...cur, item]
      if (lesson && next !== cur) void kvSet(mistakesKey(lesson.id), next)
      return next
    })
  }
  const [attempt, setAttempt] = useState(0)
  /** bumped with each try, so an engine reply still on its way is dropped */
  const round = useRef(0)
  useEffect(() => () => {
    round.current++
  }, [stepIdx, attempt])
  // practice steps play against the engine here; puzzle steps run through usePuzzle below
  const chess = useRef(new Chess())
  const [fen, setFen] = useState(step?.fen ?? '')
  const [lastMove, setLastMove] = useState<[string, string] | null>(null)
  const [practiceState, setState] = useState<State>('playing')
  const [highlights, setHighlights] = useState<Map<string, string> | undefined>()

  const solver = step ? fenTurn(step.fen) : 'w'

  // scoring: mistakes and hints cost stars, undo never does — taking a move back is how learning works
  const errors = useRef({ mistakes: 0, hints: 0 })
  const [starsNow, setStarsNow] = useState(3)
  const starsRef = useRef(3)
  starsRef.current = starsNow
  const penalty = (kind: 'mistakes' | 'hints') => {
    if (fixingRef.current) {
      fixMissed.current = true
      return
    }
    errors.current[kind]++
    const lost = errors.current.mistakes * 2 + errors.current.hints
    setStarsNow(lost === 0 ? 3 : lost <= 2 ? 2 : 1)
  }
  useEffect(() => {
    errors.current = { mistakes: 0, hints: 0 }
    setStarsNow(3)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a fresh lesson is a fresh scorecard
  }, [lesson?.id])

  useEffect(() => {
    if (!step) return
    chess.current = new Chess(step.fen)
    redoStack.current = []
    tryMoves.current = []
    setFailureWhy(null)
    setFen(step.fen)
    setLastMove(null)
    setHighlights(undefined)
    // a concept is read, not solved: it opens finished, with Next waiting
    setState(step.kind === 'concept' ? 'stepDone' : 'playing')
    setQuizPick(null)
    setStacks({ canUndo: false, canRedo: false })
    if (step.kind === 'practice') void sharedEngine().newGame()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- redoStack/setStacks are stable refs
  }, [step, attempt])

  const saveProgress = useCallback(
    async (stepsDone: number, completed: boolean, skipped = false) => {
      if (!lesson) return
      await updateProgress(lesson.id, (existing) => ({
        stepsDone: Math.max(stepsDone, existing?.stepsDone ?? 0),
        completed: completed || !!existing?.completed,
        // the best run ever counts — a perfect replay always improves the record; a skip earns none
        stars: completed && !skipped ? Math.max(starsRef.current, existing?.stars ?? 0) : existing?.stars,
        // a finished lesson reopens at its start, for review
        ...(completed ? { currentStep: 0 } : {}),
      }))
      if (completed && !skipped) {
        if (starsRef.current >= 3) void unlock('first-3star-lesson')
        const doneCount = await db.lessonProgress.filter((l) => !l.deleted && l.completed).count()
        if (doneCount >= 5) void unlock('lessons-5')
      }
    },
    [lesson],
  )

  const saveStep = () => {
    if (fixingRef.current) return
    void saveProgress(stepIdx + 1, stepIdx === lesson!.steps.length - 1)
  }

  // where the learner is, saved on every step change: leaving, reloading or switching screens
  // returns you to this exact step. A finished lesson reopens at its start, for review.
  useEffect(() => {
    if (!lesson || !resumed) return
    const at = finished ? 0 : stepIdx
    void updateProgress(lesson.id, (existing) => (existing?.currentStep === at ? null : { currentStep: at }))
  }, [lesson, resumed, stepIdx, finished])

  const stepComplete = () => {
    play('correct')
    setState('stepDone')
    saveStep()
  }

  // puzzle mistakes count once per wrong flash — the status flaps through it on every miss
  const wrongSeen = useRef(false)
  // a fresh line per try: Retry restarts it
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `attempt` is the retry counter
  const line = useMemo(() => (step?.kind === 'puzzle' ? { ...step } : null), [step, attempt])
  // usePuzzle plays the success sound itself
  const pz = usePuzzle(line, { setupMove: false, onDone: saveStep })
  useEffect(() => {
    if (!line) return
    if (pz.status === 'wrong' && !wrongSeen.current) {
      wrongSeen.current = true
      penalty('mistakes')
      addMistake({ src: stepIdx })
    } else if (pz.status !== 'wrong') wrongSeen.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps -- penalty is stable scoring logic
  }, [pz.status, line])
  const walkStep = step?.kind === 'walk' ? step : null
  const wk = useWalk(walkStep, attempt, {
    onMiss: (m) => {
      penalty('mistakes')
      addMistake({ src: stepIdx, fen: m.fen, uci: m.uci, ply: m.ply })
    },
    onDone: () => stepComplete(),
  })
  const state: State = line ? puzzleState(pz.status) : practiceState
  const board = line ? pz : walkStep ? { fen: wk.fen, lastMove: wk.lastMove, highlights: wk.highlights } : { fen, lastMove, highlights }

  // quiz: one tap answers; right or wrong, the reason is shown — a wrong pick costs a star, never the lesson
  const [quizPick, setQuizPick] = useState<number | null>(null)
  const answerQuiz = (i: number) => {
    if (!step || step.kind !== 'quiz' || quizPick !== null) return
    setQuizPick(i)
    if (i === step.answer) play('correct')
    else {
      play('wrong')
      penalty('mistakes')
      addMistake({ src: stepIdx })
    }
    setState('stepDone')
    saveStep()
  }

  // the board's teaching layer: concept and quiz steps draw at once, a puzzle once its move is found
  const drawn = step && (step.kind === 'concept' || step.kind === 'quiz' || (step.kind === 'puzzle' && state === 'stepDone')) ? step : null
  const shapes = useMemo(() => (walkStep ? wk.shapes : drawn?.arrows?.map((a) => uciArrow(a.uci, BRUSH[a.tone]))), [walkStep, wk.shapes, drawn])
  const boardHighlights = useMemo(() => {
    if (!drawn?.marks?.length) return board.highlights
    const out = new Map(board.highlights)
    for (const m of drawn.marks) out.set(m.square, m.tone === 'key' ? 'mark-key' : 'mark-weak')
    return out
  }, [drawn, board.highlights])

  const engineReply = async () => {
    if (!step || step.kind !== 'practice') return
    setState('thinking')
    const mine = round.current
    try {
      await engineMove(step, mine)
    } catch {
      // a crashed engine must not leave the board waiting: fail the try so Retry restarts the step
      if (mine !== round.current) return
      toast(t('common.error'), 'error')
      setState('failed')
    }
  }

  const engineMove = async (step: Extract<LessonStep, { kind: 'practice' }>, mine: number) => {
    const r = await sharedEngine().search(chess.current.fen(), { movetime: 350, elo: step.elo })
    if (!r.bestmove || mine !== round.current) return
    const m = playUci(chess.current, r.bestmove)
    if (m) {
      playMoveSound(m)
      setLastMove([m.from, m.to])
      setFen(chess.current.fen())
      syncStacks()
    }
    if (chess.current.isGameOver()) {
      // a draw the engine's move forces still meets a draw goal; being mated never does
      if (step.goal === 'draw' && !chess.current.isCheckmate()) return stepComplete()
      play('wrong')
      setState('failed')
      return
    }
    // a promote goal with no pawn left (captured, or promoted somewhere it does not count) cannot be met
    if (step.goal === 'promote' && !chess.current.board().some((row) => row.some((sq) => sq?.type === 'p' && sq.color === solver))) {
      play('wrong')
      setState('failed')
      return
    }
    // a drawn ending rarely ends by itself: after holding long enough, ask the engine whether it still sees a win
    if (step.goal === 'draw' && step.hold && Math.ceil(chess.current.history().length / 2) >= step.hold) {
      const check = await sharedEngine().search(chess.current.fen(), { depth: 16 })
      if (mine !== round.current) return
      const score = check.lines[0]?.score
      const sign = solver === 'w' ? -1 : 1
      const attackerWins = score && (score.mate !== undefined ? score.mate * sign > 0 : (score.cp ?? 0) * sign > HOLD_MARGIN)
      if (score && !attackerWins) return stepComplete()
    }
    setState('playing')
  }

  // a failed practice try is a mistake on the scorecard — but only once per try, not per render.
  // and the post-mortem starts at once: the worst move of the try, re-scored at full strength,
  // so going over it happens while the position is still warm — exactly the repetition loop
  const failedSeen = useRef(false)
  useEffect(() => {
    if (practiceState === 'failed' && !line && !failedSeen.current) {
      failedSeen.current = true
      penalty('mistakes')
      const mine = round.current
      void analyzeEndgameFailure(sharedEngine(), tryMoves.current, solver, () => mine === round.current)
        .then((why) => {
          if (mine === round.current) setFailureWhy(why)
        })
        .catch(() => undefined)
    } else if (practiceState !== 'failed') {
      failedSeen.current = false
      setFailureWhy(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- penalty is stable scoring logic
  }, [practiceState, line, solver])

  // undo/redo: take back the last user move plus the engine's answer — free, always. The popped
  // moves wait on the redo stack and replay exactly, engine answer included, without re-searching.
  const redoStack = useRef<{ uci: string; san: string; fenBefore: string; userMove: boolean }[]>([])
  /** the practice try's user moves in order — the failure post-mortem re-scores them */
  const tryMoves = useRef<TryMove[]>([])
  const [failureWhy, setFailureWhy] = useState<FailureWhy | null>(null)
  const [stacks, setStacks] = useState({ canUndo: false, canRedo: false })
  const syncStacks = useCallback(() => {
    setStacks({ canUndo: chess.current.history().length > 0, canRedo: redoStack.current.length > 0 })
  }, [])
  const undo = useCallback(() => {
    if (!step || step.kind !== 'practice') return
    if (!chess.current.history().length) return
    // drop any reply still on its way, then rewind to the player's own decision point
    round.current++
    const popped: { uci: string; san: string; fenBefore: string; userMove: boolean }[] = []
    const pack = (mv: ReturnType<Chess['undo']>) => {
      if (mv) popped.unshift({ uci: mv.from + mv.to + (mv.promotion ?? ''), san: mv.san, fenBefore: mv.before, userMove: mv.color === solver })
    }
    pack(chess.current.undo())
    // when the engine already answered, its move went first — the user undoes their own choice too
    if (chess.current.turn() !== solver && chess.current.history().length > 0) pack(chess.current.undo())
    if (!popped.length) return
    redoStack.current = popped
    // the undone user move leaves the post-mortem record — it never happened now
    tryMoves.current.pop()
    setFen(chess.current.fen())
    setLastMove(null)
    setHighlights(undefined)
    setState('playing')
    syncStacks()
  }, [step, solver, syncStacks])
  const redo = useCallback(() => {
    if (!step || step.kind !== 'practice' || !redoStack.current.length) return
    let last: ReturnType<typeof playUci> = null
    for (const mv of redoStack.current) {
      const m = playUci(chess.current, mv.uci)
      if (!m) break
      if (mv.userMove) tryMoves.current.push({ fenBefore: mv.fenBefore, uci: mv.uci, san: mv.san })
      last = m
    }
    redoStack.current = []
    if (last) {
      playMoveSound(last)
      setLastMove([last.from, last.to])
    }
    setFen(chess.current.fen())
    setState('playing')
    syncStacks()
    // an undo taken while the engine was still thinking leaves it to move after the replay
    if (chess.current.turn() !== solver && !chess.current.isGameOver()) void engineReply()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- engineReply is re-created per step, this uses the live one
  }, [step, solver, syncStacks])
  const canUndo = !line && stacks.canUndo && (practiceState === 'playing' || practiceState === 'failed')
  const canRedo = !line && stacks.canRedo && practiceState === 'playing'
  useUndoRedoInput(undo, redo)

  const onMove = (from: string, to: string, promotion?: string) => {
    if (!step || state !== 'playing') return
    if (step.kind === 'puzzle') return pz.onMove(from, to, promotion)
    if (step.kind === 'walk') return wk.onMove(from, to, promotion)
    if (step.kind !== 'practice') return
    // practice against the engine
    const fenBefore = chess.current.fen()
    const m = playUci(chess.current, from + to + (promotion ?? ''))
    if (!m) return
    tryMoves.current.push({ fenBefore, uci: from + to + (promotion ?? ''), san: m.san })
    // a real move buries the redo stack — the future undo kept no longer exists
    redoStack.current = []
    syncStacks()
    setHighlights(undefined)
    playMoveSound(m)
    setLastMove([m.from, m.to])
    setFen(chess.current.fen())
    if (chess.current.isCheckmate()) return stepComplete()
    if (chess.current.isGameOver()) {
      if (step.goal === 'draw') return stepComplete()
      play('wrong')
      return setState('failed')
    }
    // a promotion the defender cannot capture at once is the point of a promote goal
    if (step.goal === 'promote' && m.promotion === 'q' && !chess.current.moves({ verbose: true }).some((x) => x.to === m.to)) return stepComplete()
    void engineReply()
  }
  // Board keeps the handler from its last render; a puzzle step starts with identical board props
  // before and after usePuzzle's reset, so the call goes through a ref to reach the current one
  const onMoveRef = useRef(onMove)
  onMoveRef.current = onMove
  const boardMove = useCallback((from: string, to: string, promotion?: string) => onMoveRef.current(from, to, promotion), [])

  const hint = () => {
    if (!step || state !== 'playing') return
    penalty('hints')
    if (step.kind === 'puzzle') {
      pz.hint()
    } else {
      // a hint that arrives after the position moved on (the user played, the engine replied) is stale
      const asked = chess.current.fen()
      const mine = round.current
      void sharedEngine()
        .search(asked, { depth: 14 })
        .then((r) => {
          if (r.bestmove && mine === round.current && chess.current.fen() === asked) setHighlights(new Map([[parseUci(r.bestmove).from, 'hint-from']]))
        })
        .catch(() => undefined)
    }
  }

  // the resume read is one IndexedDB hop; rendering step one before it lands would flash and re-initialize
  if (lesson && !resumed) return null

  if (!lesson || !step) {
    return (
      <NotFound
        title={t('lessons.notFound')}
        action={
          <Link to="/lessons" className="btn btn-primary">
            {t('nav.learn')}
          </Link>
        }
      />
    )
  }

  const startFix = (items: FixItem[]) => {
    fixMissed.current = false
    setFinished(false)
    setFixQueue(items)
    setAttempt((a) => a + 1)
  }
  /** one fix item answered: right drops it for good, wrong sends it to the back of the queue */
  const fixNext = () => {
    if (!fixQueue?.length) return
    const [head, ...rest] = fixQueue
    const ok = !fixMissed.current
    fixMissed.current = false
    if (ok) storeMistakes(mistakes.filter((m) => !sameItem(m, head)))
    const queue = ok ? rest : [...rest, head]
    if (queue.length) {
      setFixQueue(queue)
      setAttempt((a) => a + 1)
    } else {
      setFixQueue(null)
      play('correct')
      setFinished(true)
    }
  }
  const next = () => {
    if (fixing) return fixNext()
    // a concept has no move to complete it: reading it and moving on is the completion
    if (step.kind === 'concept') saveStep()
    if (stepIdx < lesson.steps.length - 1) setStepIdx((s) => s + 1)
    // the lesson is done; its mistakes are not — they are replayed, and only they, until right
    else if (mistakes.length) startFix(mistakes)
    else setFinished(true)
  }
  const nextLesson = LESSONS[idx + 1]
  /** jump to any step, forward or back — no gate: progress lives on one device, so knowing it is enough */
  const goTo = (i: number) => {
    setFixQueue(null)
    setFinished(false)
    setStepIdx(Math.max(0, Math.min(i, lesson.steps.length - 1)))
  }
  const skip = () => {
    if (stepIdx < lesson.steps.length - 1) goTo(stepIdx + 1)
    else {
      void saveProgress(lesson.steps.length, true, true)
      setFinished(true)
    }
  }
  /** "I know this one": the lesson counts as done (without stars) and the next one opens */
  const skipLesson = () => {
    void saveProgress(lesson.steps.length, true, true)
    if (nextLesson) {
      setFinished(false)
      nav(`/lessons/${nextLesson.id}`)
    } else nav('/lessons')
  }

  return (
    <BoardLayout
      board={
        <Board
          key={`${stepIdx}-${attempt}`}
          fen={board.fen}
          orientation={step.kind === 'walk' ? step.side : step.kind === 'concept' || step.kind === 'quiz' ? (lesson.side ?? solver) : solver}
          lastMove={board.lastMove}
          highlights={boardHighlights}
          shapes={shapes}
          movable={
            finished || state !== 'playing'
              ? 'none'
              : step.kind === 'walk'
                ? wk.phase === 'user'
                  ? step.side
                  : 'none'
                : step.kind === 'puzzle' || step.kind === 'practice'
                  ? solver
                  : 'none'
          }
          onMove={boardMove}
        />
      }
      side={
        <Panel className="overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line p-4">
            <Link to="/lessons" className="btn btn-ghost -ml-2 min-h-11 shrink-0 px-2" aria-label={t('lessons.toList')} title={t('lessons.toList')} data-testid="lesson-back">
              <CaretLeft size={22} weight="bold" />
            </Link>
            <GraduationCap size={22} weight="fill" className="shrink-0 text-[#3d8fd1]" />
            <h1 className="min-w-0 flex-1 text-lg font-extrabold leading-tight">{localize(lesson.title, lang, `lessons.${lesson.id}.title`)}</h1>
            <span className="tabular text-sm text-fg-3">{t('lessons.step', { n: stepIdx + 1, total: lesson.steps.length })}</span>
            <span className="flex shrink-0" aria-label={t('lessons.stars', { count: starsNow })}>
              {[1, 2, 3].map((i) => (
                <Star key={i} size={18} weight={i <= starsNow ? 'fill' : 'bold'} className={i <= starsNow ? 'text-warn' : 'text-fg-3 opacity-40'} />
              ))}
            </span>
          </div>
          {/* each bar is a button: jump to any step, back to re-read or ahead to skip */}
          <div className="flex gap-1 px-4 pt-1">
            {lesson.steps.map((_, i) => (
              <button key={i} className="flex-1 py-2" onClick={() => goTo(i)} aria-label={t('lessons.goToStep', { n: i + 1 })} aria-current={i === stepIdx ? 'step' : undefined}>
                <span
                  className={`block h-1.5 rounded-full ${i === stepIdx && !finished ? 'outline-2 outline-offset-1 outline-accent' : ''} ${i < stepIdx || (i === stepIdx && (state === 'stepDone' || finished)) ? 'bg-accent' : 'bg-raise'}`}
                />
              </button>
            ))}
          </div>
          <div className="p-4">
            {finished ? (
              <div className="pop text-center">
                <CheckCircle size={44} weight="fill" className="mx-auto text-accent" />
                <p className="mt-2 text-xl font-extrabold">{t('lessons.finished')}</p>
                <div className="mt-2 flex justify-center gap-1" aria-label={t('lessons.stars', { count: starsNow })}>
                  {[1, 2, 3].map((i) => (
                    <Star key={i} size={30} weight={i <= starsNow ? 'fill' : 'bold'} className={i <= starsNow ? 'text-warn' : 'text-fg-3 opacity-40'} />
                  ))}
                </div>
                <div className="mt-4 grid gap-2">
                  {mistakes.length > 0 && (
                    <button className="btn btn-lg border-2 border-danger/50 bg-danger/10 font-bold" onClick={() => startFix(mistakes)} data-testid="fix-again">
                      {t('lessons.fix.waiting', { count: mistakes.length })} · {t('lessons.fix.start')}
                    </button>
                  )}
                  {nextLesson && (
                    <button
                      className="btn btn-primary btn-lg"
                      onClick={() => {
                        setStepIdx(0)
                        setFinished(false)
                        nav(`/lessons/${nextLesson.id}`)
                      }}
                    >
                      {t('lessons.nextLesson')} <ArrowRight size={20} weight="bold" />
                    </button>
                  )}
                  {lesson.system && hasDrill(lesson.system) && (
                    <button
                      className="btn btn-primary btn-lg"
                      onClick={() => {
                        // the setup and the first ideas drill the opening moves; the plans level the rest; traps the whole line
                        const lv = lesson.level ?? 1
                        const part = lv <= 2 && partAvailable(lesson.system!, '1') ? '1' : lv === 3 && partAvailable(lesson.system!, '2') ? '2' : 'full'
                        nav(`/openings/trainer/${lesson.side}?system=${lesson.system}&part=${part}`)
                      }}
                      data-testid="drill-system"
                    >
                      {t('lessons.drill.cta')} <ArrowRight size={20} weight="bold" />
                    </button>
                  )}
                  {lesson.drill && (
                    <button className="btn col-span-2 border border-accent/40 bg-accent/10 font-bold text-accent" onClick={() => nav(`/endgames/train/${lesson.drill}`)}>
                      {t('lessons.drillNow')} <ArrowRight size={20} weight="bold" />
                    </button>
                  )}
                  <button className="btn" onClick={() => nav('/lessons')}>
                    {t('lessons.title')}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {stepIdx === 0 && <p className="mb-3 max-w-[60ch] text-ui text-fg-2">{localize(lesson.intro, lang, `lessons.${lesson.id}.intro`)}</p>}
                {step.kind === 'quiz' && (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-warn/20 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-fg" data-testid="quiz-badge">
                    <Question size={16} weight="bold" />
                    {t('lessons.question')}
                  </span>
                )}
                {fixing && (
                  <div className="pop mb-3 rounded-xl border border-danger/40 bg-danger/10 px-3 py-2" data-testid="fix-banner">
                    <p className="font-extrabold">{t('lessons.fix.title', { count: fixQueue!.length })}</p>
                    <p className="text-sm text-fg-2">{t('lessons.fix.sub')}</p>
                  </div>
                )}
                {!fixing && mistakes.length > 0 && stepIdx === 0 && (
                  <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-warn/50 bg-warn/10 px-3 py-2" data-testid="fix-offer">
                    <p className="min-w-0 flex-1 text-sm font-bold">{t('lessons.fix.waiting', { count: mistakes.length })}</p>
                    <button className="btn btn-primary min-h-10 px-3 text-sm" onClick={() => startFix(mistakes)}>
                      {t('lessons.fix.start')}
                    </button>
                  </div>
                )}
                <p className="text-lg font-bold">
                  {fixItem?.fen ? t('lessons.fix.movePrompt') : localize(step.text, lang, `lessons.${lesson.id}.steps.${keyIdx}`)}
                </p>
                {step.kind === 'walk' && (
                  <div className="mt-2" data-testid="walk-panel">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-accent/15 px-2.5 py-1 uppercase tracking-wide text-accent">{t(`lessons.walk.${step.mode}`)}</span>
                      <span className="tabular text-fg-3">{t('lessons.walk.progress', { done: wk.progress.done, total: wk.progress.total })}</span>
                    </div>
                    {wk.notePly !== null && step.notes?.[wk.notePly] && (
                      <div key={wk.notePly} className="pop mt-2 rounded-xl border border-accent/50 bg-panel-2 px-3.5 py-2.5" data-testid="walk-note">
                        <p className="text-ui font-semibold leading-snug text-fg">{localize(step.notes[wk.notePly], lang, `lessons.${lesson.id}.notes.${keyIdx}.${wk.notePly}`)}</p>
                      </div>
                    )}
                  </div>
                )}
                {step.kind === 'practice' && (
                  <p className="mt-1 text-sm text-fg-3">
                    {t('lessons.practice')} · {t('lessons.practiceGoal', { goal: t(`lessons.goal.${step.goal}`) })}
                  </p>
                )}
                {step.kind === 'quiz' && (
                  <>
                    {quizPick === null && (
                      <p className="mt-2 text-sm font-bold text-fg-2" data-testid="quiz-choose">
                        {t('lessons.quizChoose', {
                          options: new Intl.ListFormat(i18n.language, { type: 'disjunction' }).format(step.options.map((_, i) => String(i + 1))),
                        })}
                      </p>
                    )}
                    <div className="mt-2 grid gap-2" data-testid="quiz-options">
                      {localizeList({ en: step.options.map((o) => o.en), es: step.options.map((o) => o.es) }, lang, `lessons.${lesson.id}.options.${keyIdx}`).map((label, i) => {
                        const picked = quizPick !== null
                        const tone = !picked ? 'border-line bg-panel-2 hover:bg-raise' : i === step.answer ? 'border-success-strong bg-success-strong/15' : i === quizPick ? 'border-danger bg-danger/10' : 'border-line bg-panel-2 opacity-60'
                        const badge = !picked ? 'bg-raise-2 text-fg' : i === step.answer ? 'bg-success-strong text-white' : i === quizPick ? 'bg-danger text-white' : 'bg-raise text-fg-3'
                        return (
                          <button key={i} className={`flex items-center gap-3 rounded-ui-lg border-2 px-3 py-2.5 text-left text-ui font-semibold transition-colors duration-150 ${tone}`} onClick={() => answerQuiz(i)} disabled={picked}>
                            {/* the number is how the question is answered: "choose 1, 2 or 3" */}
                            <span className={`tabular grid h-8 w-8 shrink-0 place-items-center rounded-full text-base font-extrabold ${badge}`} aria-hidden>
                              {i + 1}
                            </span>
                            <span className="min-w-0">{label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}
                <div className="mt-4 min-h-10">
                  {state === 'wrong' && <TrainerStatus size="sm" tone="wrong" title={t('lessons.tryAgain')} />}
                  {state === 'stepDone' && step.kind === 'quiz' && quizPick !== null && (
                    <TrainerStatus size="sm" tone={quizPick === step.answer ? 'right' : 'wrong'} title={quizPick === step.answer ? t('lessons.quizRight') : t('lessons.quizWrong')} />
                  )}
                  {state === 'stepDone' && (step.kind === 'puzzle' || step.kind === 'practice' || step.kind === 'walk') && (
                    <TrainerStatus size="sm" tone="right" title={step.kind === 'practice' ? t('lessons.success') : t('lessons.wellDone')} />
                  )}
                  {state === 'failed' && <TrainerStatus size="sm" tone="wrong" title={t('lessons.failure')} />}
                  {state === 'stepDone' && (step.kind === 'quiz' || (step.kind === 'puzzle' && step.why)) && (
                    <div className="pop mt-2 rounded-xl border border-accent/50 bg-panel-2 px-3.5 py-2.5" data-testid="lesson-why">
                      <p className="text-ui font-semibold leading-snug text-fg">
                        {localize(step.why!, lang, fixItem?.fen ? `lessons.${lesson.id}.notes.${keyIdx}.${fixItem.ply}` : `lessons.${lesson.id}.why.${keyIdx}`)}
                      </p>
                    </div>
                  )}
                  {state === 'failed' && failureWhy && (
                    <div className="pop mt-2 rounded-xl border border-danger/40 bg-danger/10 p-3">
                      <p className="text-ui font-semibold text-fg">{describeWhy(failureWhy.explanation, t, i18n.language)}</p>
                      {failureWhy.bestSan && <p className="mt-0.5 text-sm text-fg-3">{t('review.bestWas', { san: failureWhy.bestSan })}</p>}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
          {fixing && (
            <div className="flex items-center gap-2 px-4 pb-3">
              <button
                className="btn btn-ghost ml-auto min-h-11 px-3 text-sm text-fg-2"
                onClick={() => {
                  setFixQueue(null)
                  setFinished(true)
                }}
              >
                {t('lessons.fix.later')}
              </button>
            </div>
          )}
          {!finished && !fixing && (
            <div className="flex items-center gap-2 px-4 pb-3" data-testid="lesson-nav">
              <button className="btn min-h-11 px-3" onClick={() => goTo(stepIdx - 1)} disabled={stepIdx === 0}>
                <CaretLeft size={18} weight="bold" /> {t('lessons.prevStep')}
              </button>
              <button className="btn min-h-11 px-3" onClick={skip}>
                {t('lessons.skip')} <CaretRight size={18} weight="bold" />
              </button>
              <button className="btn btn-ghost ml-auto min-h-11 px-3 text-sm text-fg-2" onClick={skipLesson}>
                <FastForward size={18} weight="bold" /> {t('lessons.skipLesson')}
              </button>
            </div>
          )}
          {!finished && (state === 'stepDone' || step.kind === 'puzzle' || step.kind === 'practice') && (
            <ActionGrid>
              {state === 'stepDone' ? (
                <NextButton onClick={next}>{t('common.next')}</NextButton>
              ) : (
                <>
                  {!line && (
                    <>
                      <button className="btn" onClick={undo} disabled={!canUndo} aria-label={t('lessons.undo')} title={t('lessons.undo')} data-testid="undo">
                        <ArrowUUpLeft size={18} weight="bold" /> {t('lessons.undo')}
                      </button>
                      <button className="btn" onClick={redo} disabled={!canRedo} aria-label={t('lessons.redo')} title={t('lessons.redo')} data-testid="redo">
                        <ArrowUUpRight size={18} weight="bold" /> {t('lessons.redo')}
                      </button>
                    </>
                  )}
                  <HintButton onClick={hint} disabled={state !== 'playing'} />
                  <RetryButton onClick={() => setAttempt((a) => a + 1)}>{t('common.retry')}</RetryButton>
                </>
              )}
            </ActionGrid>
          )}
        </Panel>
      }
    />
  )
}
