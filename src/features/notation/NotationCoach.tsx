import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Chessground } from '@lichess-org/chessground'
import type { Api } from '@lichess-org/chessground/api'
import type { Key } from '@lichess-org/chessground/types'
import { ArrowRight, GraduationCap } from '@phosphor-icons/react'
import { kvGet, kvSet } from '../../db/db'
import { BoardLayout } from '../../board/BoardLayout'
import { FlashLayer, applyCoords, pushFlash, squareBox, type Flash } from './gymUi'

/**
 * Learn the board — the teaching module the gym stands on. Nobody is born knowing that the
 * columns are lettered from White's left or that a1 is dark; the gym's speed rounds only work
 * once those facts are in the hands, not just the head. Nine short interactive steps, each one
 * a single idea plus taps that prove it, coordinates visible until the steps that take them away.
 * Finishing once is recorded, but the module stays open forever — teaching is never a gate.
 */

const FILES = 'abcdefgh'

function randomSquare(): string {
  return FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8))
}

type Task =
  | { kind: 'explore'; count: number }
  | { kind: 'file'; file: string; count: number }
  | { kind: 'rank'; rank: number; count: number }
  /** tap these squares in order; when `display` is given the big target shows it instead of the bare square —
      that is how a letter or a whole move ("Nf3", "Rxb7") becomes the thing the tap decodes */
  | { kind: 'squares'; squares: string[]; display?: string[] }

interface Step {
  id: string
  orientation: 'white' | 'black'
  coordinates: boolean
  /** persistent teaching overlays: full files/ranks/single squares lit up while the step explains */
  highlight?: { files?: string[]; ranks?: number[]; squares?: string[] }
  /** pieces on the board for this step — the empty board unless the step teaches with pieces */
  fen?: string
  task?: Task
}

const EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1'
const STARTPOS = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
/** one of each piece, spread out so no shape hides behind another */
const PIECES_FEN = '8/8/3q4/8/2b1n3/r6K/4p3/8 w - - 0 1'
/** white attackers with black victims on b7, c6, d5, f5 — every scripted capture here is geometrically true */
const CAPTURES_FEN = '8/1p5p/2n5/3p1p2/B3P3/2N5/8/1R1Q4 w - - 0 1'

const STEPS: Step[] = [
  { id: 'names', orientation: 'white', coordinates: true, task: { kind: 'explore', count: 3 } },
  { id: 'files', orientation: 'white', coordinates: true, highlight: { files: ['e'] }, task: { kind: 'file', file: 'e', count: 3 } },
  { id: 'ranks', orientation: 'white', coordinates: true, highlight: { ranks: [4] }, task: { kind: 'rank', rank: 4, count: 3 } },
  { id: 'read', orientation: 'white', coordinates: true, task: { kind: 'squares', squares: ['e4', 'b3', 'g6'] } },
  { id: 'white', orientation: 'white', coordinates: false, task: { kind: 'squares', squares: ['d2', 'f5', 'a1'] } },
  { id: 'black', orientation: 'black', coordinates: true, task: { kind: 'squares', squares: ['e4', 'h8'] } },
  { id: 'blackoff', orientation: 'black', coordinates: false, task: { kind: 'squares', squares: ['c7', 'f2', 'h1'] } },
  { id: 'corners', orientation: 'white', coordinates: true, highlight: { squares: ['a1', 'h8'] }, task: { kind: 'squares', squares: ['a1', 'h8'] } },
  {
    id: 'pieces',
    orientation: 'white',
    coordinates: true,
    fen: PIECES_FEN,
    task: {
      kind: 'squares',
      squares: ['a3', 'c5', 'e4', 'd6', 'h3'],
      display: ['R', 'B', 'N', 'Q', 'K'],
    },
  },
  {
    id: 'piecemoves',
    orientation: 'white',
    coordinates: true,
    fen: STARTPOS,
    task: {
      kind: 'squares',
      squares: ['f3', 'e4', 'b5', 'a4', 'd4', 'e2'],
      display: ['Nf3', 'e4', 'Bb5', 'Ra4', 'Qd4', 'Ke2'],
    },
  },
  {
    id: 'captures',
    orientation: 'white',
    coordinates: true,
    fen: CAPTURES_FEN,
    task: {
      kind: 'squares',
      squares: ['b7', 'd5', 'f5', 'c6'],
      display: ['Rxb7', 'Nxd5', 'exf5', 'Bxc6'],
    },
  },
  { id: 'notation', orientation: 'white', coordinates: true, fen: STARTPOS },
  { id: 'ready', orientation: 'white', coordinates: true },
]

function highlightSquares(h: NonNullable<Step['highlight']>): string[] {
  const out: string[] = []
  for (const f of h.files ?? []) for (let r = 1; r <= 8; r++) out.push(f + r)
  for (const r of h.ranks ?? []) for (const f of FILES) out.push(f + r)
  out.push(...(h.squares ?? []))
  return out
}

export default function NotationCoach({ tabs, onDone }: { tabs?: ReactNode; onDone?: () => void }) {
  const { t } = useTranslation()
  const [stepIx, setStepIx] = useState(0)
  const [progress, setProgress] = useState(0) // taps banked toward the current task
  const [targetIx, setTargetIx] = useState(0) // which square of a 'squares' task is live
  const [bonusTarget, setBonusTarget] = useState('') // endless practice after the scripted targets
  const [flashes, setFlashes] = useState<Flash[]>([])
  const [explored, setExplored] = useState('')
  const [finished, setFinished] = useState(false)

  const el = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const step = STEPS[stepIx]
  const lastTap = useRef(0)
  const progressRef = useRef(0)
  const bonusRef = useRef('')
  progressRef.current = progress
  bonusRef.current = bonusTarget

  useEffect(() => {
    void kvGet<boolean>('notationCoachDone', false).then(setFinished)
    void kvGet<number>('notationCoachStep', 0).then((s) => {
      if (s > 0 && s < STEPS.length) setStepIx(s)
    })
  }, [])

  useEffect(() => {
    if (!el.current) return
    api.current = Chessground(el.current, {
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'white',
      coordinates: true,
      movable: { free: false, color: undefined },
      draggable: { enabled: false },
      selectable: { enabled: false },
      animation: { enabled: false },
    })
    return () => api.current?.destroy()
  }, [])

  // steps drive the board's orientation and coordinates live — the flip is part of the lesson
  useEffect(() => {
    api.current?.set({ orientation: step.orientation, fen: step.fen ?? EMPTY })
    applyCoords(el.current, step.coordinates)
  }, [step])

  const advance = useCallback(() => {
    if (stepIx < STEPS.length - 1) {
      setStepIx(stepIx + 1)
      void kvSet('notationCoachStep', stepIx + 1) // progress survives reloads, mode switches, everything
      setProgress(0)
      setTargetIx(0)
      setBonusTarget('')
      setExplored('')
    } else {
      setFinished(true)
      void kvSet('notationCoachDone', true)
      void kvSet('notationCoachStep', 0) // finished: a fresh walkthrough starts clean
    }
  }, [stepIx])

  const onPick = useCallback(
    (key: Key) => {
      const now = performance.now()
      if (now - lastTap.current < 200) return // double-tap guard: one idea per tap
      lastTap.current = now
      const task = step.task
      if (!task) return

      // taps after the task is complete: squares tasks become endless practice — a fresh random
      // target every time — because learning volume should never be capped by the script.
      // the other tasks keep flashing names freely; neither path may index past the list (the crash this guards)
      const need = task.kind === 'squares' ? task.squares.length : task.count
      if (progressRef.current >= need) {
        if (task.kind === 'squares' && bonusRef.current) {
          if (key === bonusRef.current) {
            pushFlash(setFlashes, key, 'right')
            setBonusTarget(randomSquare())
          } else {
            pushFlash(setFlashes, key, 'wrong')
            pushFlash(setFlashes, bonusRef.current as Key, 'correct', 900)
          }
        } else {
          pushFlash(setFlashes, key, 'correct')
        }
        return
      }

      if (task.kind === 'explore') {
        setExplored(key)
        pushFlash(setFlashes, key, 'correct')
        setProgress((p) => p + 1)
        return
      }

      const want =
        task.kind === 'file' ? (key[0] === task.file ? key : null)
        : task.kind === 'rank' ? (Number(key[1]) === task.rank ? key : null)
        : task.squares[targetIx] === key
          ? key
          : null

      if (want) {
        pushFlash(setFlashes, key, 'right')
        if (task.kind === 'squares') {
          if (targetIx + 1 >= task.squares.length) setBonusTarget(randomSquare()) // scripted done — endless practice begins
          setTargetIx(targetIx + 1)
        }
        setProgress((p) => p + 1)
      } else {
        pushFlash(setFlashes, key, 'wrong')
        // the correction is the lesson: show where the answer lives, immediately
        if (task.kind === 'squares') pushFlash(setFlashes, task.squares[targetIx] as Key, 'correct', 900)
      }
    },
    [step, targetIx],
  )

  const need = step.task ? (step.task.kind === 'squares' ? step.task.squares.length : step.task.count) : 0
  const taskDone = !step.task || progress >= need
  const isLast = stepIx === STEPS.length - 1

  const liveTarget =
    step.task?.kind === 'squares'
      ? taskDone
        ? bonusTarget || null
        : (step.task.display?.[targetIx] ?? step.task.squares[targetIx])
      : null

  const board = (
    <div
      className="relative w-full"
      data-testid="coach-board"
      onPointerDown={(e) => {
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
      {/* the step's persistent teaching highlights */}
      {step.highlight && (
        <div className="pointer-events-none absolute inset-0">
          {highlightSquares(step.highlight).map((sq) => (
            <div key={sq} className="sq-hl" style={squareBox(sq, step.orientation)} />
          ))}
        </div>
      )}
      <FlashLayer flashes={flashes} orientation={step.orientation} />
      {/* the live target or the explored square name, big — reading it is the skill */}
      {(liveTarget || explored) && stepIx < STEPS.length - 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-2 z-20 flex justify-center">
          <span key={liveTarget || explored} className="pop rounded-xl bg-panel/85 px-4 py-1 text-4xl font-black tracking-tight text-fg backdrop-blur-[2px]" data-testid="coach-target">
            {liveTarget || explored}
          </span>
        </div>
      )}
    </div>
  )

  const taskText = () => {
    const task = step.task
    if (!task) return null
    if (task.kind === 'explore') return t('notation.coach.taskExplore')
    if (task.kind === 'file') return t('notation.coach.taskFile', { file: task.file })
    if (task.kind === 'rank') return t('notation.coach.taskRank', { rank: task.rank })
    return t('notation.coach.taskSquares')
  }

  const side = (
    <div className="flex flex-col gap-4 px-4 pb-4 lg:px-0" data-testid="coach-panel">
      {tabs}
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-fg-3">
        <GraduationCap size={16} weight="bold" />
        {t('notation.coach.progress', { step: stepIx + 1, total: STEPS.length })}
      </div>
      <div>
        <h2 className="text-xl font-extrabold text-fg">{t(`notation.coach.step.${step.id}.title`)}</h2>
        <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-fg-2">{t(`notation.coach.step.${step.id}.text`)}</p>
      </div>
      {step.task && (
        <div className="rounded-ui border border-line bg-raise px-3 py-2.5">
          <p className="text-sm font-bold text-fg">{taskText()}</p>
          <div className="mt-1.5 flex gap-1">
            {Array.from({ length: need }, (_, i) => (
              <span key={i} className={`h-2.5 w-7 rounded-full transition-colors ${i < progress ? 'bg-accent' : 'bg-line'}`} />
            ))}
          </div>
        </div>
      )}
      {isLast ? (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-fg-2">{finished ? t('notation.coach.doneBefore') : t('notation.coach.doneNow')}</p>
          <button className="btn btn-primary btn-lg" onClick={onDone} data-testid="coach-finish">
            {t('notation.coach.toGym')}
          </button>
        </div>
      ) : (
        <button className="btn btn-primary flex items-center justify-center gap-1.5" disabled={!taskDone} onClick={advance} data-testid="coach-next">
          {t('notation.coach.continue')}
          <ArrowRight size={16} weight="bold" />
        </button>
      )}
    </div>
  )

  return <BoardLayout board={board} side={side} />
}
