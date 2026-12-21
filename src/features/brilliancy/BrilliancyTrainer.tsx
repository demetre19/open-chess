import { useEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Chess } from 'chess.js'
import { CaretLeft, CaretRight, Lightbulb } from '@phosphor-icons/react'
import { Board } from '../../board/Board'
import { BoardLayout } from '../../board/BoardLayout'
import { Panel, Segmented, Toggle } from '../../ui/kit'
import { FIND_PUZZLES, JUDGE_CASES, applyUci, formatLine, lineFens, type JudgeCase, type JudgeVerdict } from './data'
import { harvestBrilliancies, type HarvestedBrilliancy } from './harvest'
import { loadMinedBrilliancies, loadMinedJudgeCases, type MinedBrilliancy, type MinedJudgeCase } from './mined'
import { ENGINEER_CANDIDATE, engineerFen, engineerVerdict, type EngineerState } from './engineer'
import { usePuzzle, type PuzzleLine } from '../puzzles/usePuzzle'

type Mode = 'judge' | 'find' | 'engineer'
type Attempt = (id: string, correct: boolean) => void

/** The Find drill pool: the curated teaching puzzles, then the brilliancies saved from the user's games. */
type FindItem =
  | { kind: 'curated'; id: string; fen: string; solution: string; line: string[]; bodyKey: 'gift' | 'fork' }
  | { kind: 'harvested'; id: string; fen: string; solution: string; line: string[]; harvest: HarvestedBrilliancy }
  | { kind: 'mined'; id: string; fen: string; solution: string; line: string[]; mined: MinedBrilliancy }

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/**
 * Swipe right steps the line forward, swipe left back. Only clearly horizontal swipes count:
 * vertical scrolls and taps must never move the line.
 */
function useSwipeSteps(active: boolean, max: number, setStep: (fn: (step: number) => number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart: (e: TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    },
    onTouchEnd: (e: TouchEvent) => {
      const s = start.current
      start.current = null
      if (!s || !active) return
      const dx = e.changedTouches[0].clientX - s.x
      const dy = e.changedTouches[0].clientY - s.y
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return
      setStep((step) => (dx > 0 ? Math.min(max, step + 1) : Math.max(0, step - 1)))
    },
  }
}

/**
 * Drill mode: the solver plays every move of the line and the opponent replies
 * automatically — the puzzle player with the solver moving first, so a brilliancy
 * drilled here feels exactly like solving a puzzle. The full line stays visible:
 * this is practice for understanding, not an exam.
 */
function PracticeLine({
  fen,
  line,
  side,
  label,
  onStop,
}: {
  fen: string
  line: string[]
  side: 'w' | 'b'
  label: string
  onStop: () => void
}) {
  const { t } = useTranslation()
  const puzzle = useMemo<PuzzleLine>(() => ({ fen, moves: line }), [fen, line])
  // completed, not solved: a drill finished after wrong-move retries is still a finished drill
  const [done, setDone] = useState(false)
  const pz = usePuzzle(puzzle, { setupMove: false, onDone: () => setDone(true) })
  const fens = useMemo(() => lineFens(fen, line), [fen, line])
  // the hook owns the position; ply progress is derived by matching it against the line.
  // sticky: a rejected move leaves the line, and its frozen position must not zero the count
  const matched = pz.fen === fen ? 0 : fens.indexOf(pz.fen) + 1
  const lastProgress = useRef(0)
  if (matched > 0) lastProgress.current = matched
  const progress = matched > 0 ? matched : lastProgress.current
  const shownLine = useMemo(() => formatLine(fen, line), [fen, line])
  return (
    <div className="mt-3">
      <Board
        fen={pz.fen}
        orientation={side}
        movable={pz.status === 'playing' || pz.status === 'correct' ? side : 'none'}
        onMove={pz.onMove}
        lastMove={pz.lastMove}
        highlights={pz.highlights}
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="min-w-12 text-center text-sm font-semibold tabular-nums" data-testid="practice-step">
          {progress}/{line.length}
        </span>
        <span className="order-5 min-w-0 basis-full truncate font-mono text-sm sm:order-none sm:basis-auto sm:flex-1" data-testid="practice-line" title={label}>
          {shownLine}
        </span>
        <button type="button" data-testid="practice-stop" className="btn shrink-0" onClick={onStop}>
          {t('brilliancy.practiceStop')}
        </button>
      </div>
      <p
        className={`mt-1 min-h-5 text-sm font-semibold ${done ? 'text-success-strong' : 'text-danger'}`}
        aria-live="polite"
        data-testid="practice-feedback"
      >
        {done ? t('brilliancy.practiceDone') : pz.status === 'wrong' ? t('brilliancy.practiceWrong') : ''}
      </p>
    </div>
  )
}

/** One judge case at runtime: the curated teaching cases and the mined ones share this shape. */
type JudgeItem = {
  kind: 'curated' | 'mined'
  id: string
  fen: string
  candidate: string
  candidateSan: string
  line: string[]
  correctKey: 'brilliant' | 'sound' | 'blunder'
  focusSquare?: string
  /** Curated cases resolve their reveal through the static per-verdict keys. */
  verdict?: JudgeVerdict
  /** Mined cases carry the measured numbers their reveal templates interpolate. */
  winBefore?: number
  margin?: number | null
}

const curatedItem = (c: JudgeCase): JudgeItem => ({
  kind: 'curated',
  id: c.id,
  fen: c.fen,
  candidate: c.candidate,
  candidateSan: c.candidateSan,
  line: c.line,
  correctKey: c.verdict === 'great' ? 'sound' : c.verdict,
  focusSquare: c.focusSquare,
  verdict: c.verdict,
})

type JudgePools = Record<'brilliant' | 'sound' | 'blunder', JudgeItem[]> & {
  cursor: Record<'brilliant' | 'sound' | 'blunder', number>
}

/** Mined cases grouped by verdict: the rotation draws one class at random, in rating order within it. */
function buildJudgePools(mined: MinedBrilliancy[], cases: MinedJudgeCase[]): JudgePools {
  const fromCase = (c: MinedJudgeCase): JudgeItem => ({
    kind: 'mined',
    id: `mj-${c.id}`,
    fen: c.fen,
    candidate: c.candidate,
    candidateSan: c.candidateSan,
    line: c.line,
    correctKey: c.verdict,
    winBefore: c.winBefore,
    margin: c.margin,
  })
  return {
    brilliant: mined.map((b): JudgeItem => ({
      kind: 'mined',
      id: `mb-${b.id}`,
      fen: b.fen,
      candidate: b.solution,
      candidateSan: b.san,
      line: b.line,
      correctKey: 'brilliant',
      winBefore: b.winBefore,
      margin: b.gap,
    })),
    sound: cases.filter((c) => c.verdict === 'sound').map(fromCase),
    blunder: cases.filter((c) => c.verdict === 'blunder').map(fromCase),
    cursor: { brilliant: 0, sound: 0, blunder: 0 },
  }
}

function JudgeDrill({
  onAttempt,
  mined,
  judgeCases,
  switcher,
  sideHeader,
}: {
  onAttempt: Attempt
  mined: MinedBrilliancy[]
  judgeCases: MinedJudgeCase[]
  switcher: ReactNode
  sideHeader: ReactNode
}) {
  const { t } = useTranslation()
  const [item, setItem] = useState<JudgeItem>(() => curatedItem(JUDGE_CASES[0]))
  const [picked, setPicked] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [practicing, setPracticing] = useState(false)
  // the curated teaching cases always come first, in their fixed order; this is the next one to show
  const curatedNext = useRef(1)
  const swipe = useSwipeSteps(!!picked && !practicing, item.line.length, setStep)
  const pools = useMemo(() => buildJudgePools(mined, judgeCases), [mined, judgeCases])
  const correctKey: string = item.correctKey
  const options: { key: string; title: string; sub: string }[] = [
    { key: 'brilliant', title: t('brilliancy.judge.optBrilliant'), sub: t('brilliancy.judge.optBrilliantSub') },
    { key: 'sound', title: t('brilliancy.judge.optSound'), sub: t('brilliancy.judge.optSoundSub') },
    { key: 'blunder', title: t('brilliancy.judge.optBlunder'), sub: t('brilliancy.judge.optBlunderSub') },
  ]
  const side: 'w' | 'b' = item.fen.split(' ')[1] === 'b' ? 'b' : 'w'
  const fens = useMemo(() => lineFens(item.fen, item.line), [item])
  const fen = picked && step > 0 ? fens[step - 1] : item.fen
  // memoized: Board bails out on shallow prop equality, and a fresh Map every render would defeat it.
  // Before the verdict the candidate is marked; while stepping, the move just played.
  const highlights = useMemo(() => {
    const uci = picked && step > 0 ? item.line[step - 1] : item.candidate
    const map = new Map<string, string>([
      [uci.slice(0, 2), 'hint-from'],
      [uci.slice(2, 4), 'hint-to'],
    ])
    // the didactic anchor, kept distinct from the move pair: the square the reveal text inspects
    if (picked && item.focusSquare) map.set(item.focusSquare, 'right')
    return map
  }, [item, picked, step])
  const shownLine = useMemo(() => formatLine(item.fen, item.line.slice(0, step)), [item, step])
  const revealTitle =
    item.kind === 'curated'
      ? t(`brilliancy.judge.reveal${cap(item.verdict ?? 'brilliant')}Title` as never)
      : t(`brilliancy.judge.revealMined${cap(item.correctKey)}Title` as never)
  const revealBody = (() => {
    if (item.kind === 'curated') return t(`brilliancy.judge.reveal${cap(item.verdict ?? 'brilliant')}Body` as never)
    if (item.correctKey === 'brilliant')
      return t(item.margin === null ? 'brilliancy.find.bodyMinedPlain' : 'brilliancy.find.bodyMined', {
        move: item.candidateSan,
        winBefore: item.winBefore,
        gap: item.margin,
      })
    return t(`brilliancy.judge.revealMined${cap(item.correctKey)}Body` as never, {
      move: item.candidateSan,
      winBefore: item.winBefore,
      margin: item.margin,
    })
  })()
  const pick = (key: string) => {
    if (picked) return
    setPicked(key)
    // the candidate goes on the board at once: the line is what follows it
    setStep(1)
    onAttempt(`judge-${item.id}`, key === correctKey)
  }
  const advance = () => {
    setPicked(null)
    setStep(0)
    setPracticing(false)
    if (curatedNext.current < JUDGE_CASES.length) {
      setItem(curatedItem(JUDGE_CASES[curatedNext.current]))
      curatedNext.current += 1
      return
    }
    const classes = (['brilliant', 'sound', 'blunder'] as const).filter((k) => pools[k].length)
    if (!classes.length) {
      // the mined files have not arrived yet (or failed to load): wrap the curated teaching cases
      curatedNext.current = 1
      setItem(curatedItem(JUDGE_CASES[0]))
      return
    }
    // a random verdict class each time — a fixed rotation would make the answer predictable;
    // within a class the cases come in rating order, easiest first
    let cls = classes[Math.floor(Math.random() * classes.length)]
    let next = pools[cls][pools.cursor[cls] % pools[cls].length]
    if (next.fen.split(' ').slice(0, 2).join(' ') === item.fen.split(' ').slice(0, 2).join(' ')) {
      // the same position with a different candidate back to back reads as a mistake, not a lesson
      pools.cursor[cls] += 1
      cls = classes[Math.floor(Math.random() * classes.length)]
      next = pools[cls][pools.cursor[cls] % pools[cls].length]
    }
    pools.cursor[cls] += 1
    setItem(next)
  }
  return (
    <BoardLayout
      top={switcher}
      board={
        <>
          <div className="flex items-baseline justify-between gap-3 px-1 pt-1">
            <p className="text-sm text-fg-2">
              {t(side === 'b' ? 'brilliancy.judge.promptBlack' : 'brilliancy.judge.prompt', { move: item.candidateSan })}
            </p>
            <p className="shrink-0 text-xs font-semibold tabular-nums text-fg-3" data-testid="judge-pool">
              {t('brilliancy.judge.cases', { total: pools.brilliant.length + pools.sound.length + pools.blunder.length + JUDGE_CASES.length })}
            </p>
          </div>
          <div className="mt-2" onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
            {picked && practicing ? (
              <PracticeLine fen={item.fen} line={item.line} side={side} label={t('brilliancy.judge.lineLabel')} onStop={() => setPracticing(false)} />
            ) : (
              <Board fen={fen} orientation={side} movable="none" highlights={highlights} />
            )}
          </div>
        </>
      }
      bottom={
        // stepping lives directly under the board: the line is watched on the board, not scrolled to.
        // always rendered so the board never resizes when the verdict lands
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {picked && !practicing && (
            <>
              <button
                type="button"
                className="btn btn-icon"
                aria-label={t('common.back')}
                data-testid="judge-line-prev"
                disabled={step <= 0}
                onClick={() => setStep(step - 1)}
              >
                <CaretLeft size={18} weight="bold" aria-hidden />
              </button>
              <span className="min-w-12 text-center text-sm font-semibold tabular-nums" data-testid="judge-line-step">
                {step}/{item.line.length}
              </span>
              <button
                type="button"
                className="btn btn-icon"
                aria-label={t('common.next')}
                data-testid="judge-line-next"
                disabled={step >= item.line.length}
                onClick={() => setStep(step + 1)}
              >
                <CaretRight size={18} weight="bold" aria-hidden />
              </button>
              <span className="order-5 min-w-0 basis-full truncate font-mono text-sm sm:order-none sm:basis-auto sm:flex-1" data-testid="judge-line">
                {shownLine}
              </span>
              <button type="button" data-testid="judge-practice" className="btn shrink-0" onClick={() => setPracticing(true)}>
                {t('brilliancy.practice')}
              </button>
            </>
          )}
        </div>
      }
      side={
        <div className="flex flex-col gap-4">
          {sideHeader}
          <div className="flex flex-col gap-2">
            {options.map((o) => {
              // the lesson quiz palette: a tinted border and wash, never a saturated fill
              const tone = !picked
                ? 'border-line bg-panel-2 hover:bg-raise'
                : o.key === correctKey
                  ? 'border-success-strong bg-success-strong/15'
                  : o.key === picked
                    ? 'border-danger bg-danger/10 opacity-70'
                    : 'border-line bg-panel-2 opacity-60'
              return (
                <button
                  key={o.key}
                  type="button"
                  data-testid={`judge-option-${o.key}`}
                  disabled={!!picked}
                  onClick={() => pick(o.key)}
                  className={`flex w-full flex-col items-stretch gap-1 whitespace-normal rounded-xl border-2 px-4 py-3 text-left transition-colors duration-150 ${tone}`}
                >
                  <span className="block w-full text-left font-bold">{o.title}</span>
                  <span className="block w-full text-left text-sm font-normal opacity-80">{o.sub}</span>
                </button>
              )
            })}
          </div>
          {picked && (
            <Panel className="p-4" data-testid="judge-reveal">
              <h2 className="text-base font-extrabold">{revealTitle}</h2>
              <p className="mt-2 text-sm text-fg-2">{revealBody}</p>
              <button type="button" data-testid="judge-next" className="btn btn-primary mt-4 w-full" onClick={advance}>
                {t('brilliancy.nextCase')}
              </button>
            </Panel>
          )}
        </div>
      }
    />
  )
}

function FindDrill({
  onAttempt,
  harvested,
  mined,
  switcher,
  sideHeader,
}: {
  onAttempt: Attempt
  harvested: HarvestedBrilliancy[]
  mined: MinedBrilliancy[]
  switcher: ReactNode
  sideHeader: ReactNode
}) {
  const { t } = useTranslation()
  const [idx, setIdx] = useState(0)
  const [hintUsed, setHintUsed] = useState(false)
  const [firstDone, setFirstDone] = useState(false)
  const [solved, setSolved] = useState(false)
  const [wrongTo, setWrongTo] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [practicing, setPracticing] = useState(false)
  const pool = useMemo<FindItem[]>(
    () => [
      ...FIND_PUZZLES.map((x): FindItem => ({ kind: 'curated', id: x.id, fen: x.fen, solution: x.solution, line: x.line, bodyKey: x.bodyKey })),
      ...harvested.map((h): FindItem => ({ kind: 'harvested', id: h.id, fen: h.fen, solution: h.solution, line: h.line, harvest: h })),
      ...mined.map((m): FindItem => ({ kind: 'mined', id: m.id, fen: m.fen, solution: m.solution, line: m.line, mined: m })),
    ],
    [harvested, mined],
  )
  const p = pool[idx % pool.length]
  const swipe = useSwipeSteps(solved && !practicing, p.line.length, setStep)
  const side: 'w' | 'b' = p.fen.split(' ')[1] === 'b' ? 'b' : 'w'
  const fens = useMemo(() => lineFens(p.fen, p.line), [p])
  const fen = solved && step > 0 ? fens[step - 1] : p.fen
  const highlights = useMemo(() => {
    const map = new Map<string, string>()
    if (hintUsed && !solved) map.set(p.solution.slice(0, 2), 'hint-from')
    if (wrongTo && !solved) map.set(wrongTo, 'wrong')
    return map
  }, [hintUsed, solved, wrongTo, p])
  const shownLine = useMemo(() => formatLine(p.fen, p.line.slice(0, step)), [p, step])
  const onMove = (from: string, to: string) => {
    if (solved) return
    if (from + to === p.solution) {
      setSolved(true)
      setStep(1)
      setWrongTo(null)
      onAttempt(`find-${p.id}`, !hintUsed && !firstDone)
      setFirstDone(true)
    } else {
      setWrongTo(to)
      if (!firstDone) {
        onAttempt(`find-${p.id}`, false)
        setFirstDone(true)
      }
    }
  }
  const nextPuzzle = () => {
    setIdx((idx + 1) % pool.length)
    setHintUsed(false)
    setFirstDone(false)
    setSolved(false)
    setWrongTo(null)
    setStep(0)
    setPracticing(false)
  }
  return (
    <BoardLayout
      top={switcher}
      board={
        <>
          <div className="flex items-baseline justify-between gap-3 px-1 pt-1">
            <p className="text-sm text-fg-2">{t(side === 'b' ? 'brilliancy.find.promptBlack' : 'brilliancy.find.prompt')}</p>
            <p className="shrink-0 text-xs font-semibold tabular-nums text-fg-3" data-testid="find-position">
              {t('brilliancy.find.position', { pos: (idx % pool.length) + 1, total: pool.length })}
            </p>
          </div>
          <div className="mt-2" onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
            {solved && practicing ? (
              <PracticeLine fen={p.fen} line={p.line} side={side} label={t('brilliancy.find.lineLabel')} onStop={() => setPracticing(false)} />
            ) : (
              <Board fen={fen} orientation={side} movable={solved ? 'none' : side} onMove={onMove} highlights={highlights} />
            )}
          </div>
        </>
      }
      bottom={
        // stepping lives directly under the board: the line is watched on the board, not scrolled to.
        // always rendered so the board never resizes when the solve lands
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {solved && !practicing && (
            <>
              <button
                type="button"
                className="btn btn-icon"
                aria-label={t('common.back')}
                data-testid="find-line-prev"
                disabled={step <= 0}
                onClick={() => setStep(step - 1)}
              >
                <CaretLeft size={18} weight="bold" aria-hidden />
              </button>
              <span className="min-w-12 text-center text-sm font-semibold tabular-nums" data-testid="find-line-step">
                {step}/{p.line.length}
              </span>
              <button
                type="button"
                className="btn btn-icon"
                aria-label={t('common.next')}
                data-testid="find-line-next"
                disabled={step >= p.line.length}
                onClick={() => setStep(step + 1)}
              >
                <CaretRight size={18} weight="bold" aria-hidden />
              </button>
              <span className="order-5 min-w-0 basis-full truncate font-mono text-sm sm:order-none sm:basis-auto sm:flex-1" data-testid="find-line">
                {shownLine}
              </span>
              <button type="button" data-testid="find-practice" className="btn shrink-0" onClick={() => setPracticing(true)}>
                {t('brilliancy.practice')}
              </button>
            </>
          )}
        </div>
      }
      side={
        <div className="flex flex-col gap-4">
          {sideHeader}
          {!solved && (
            <>
              <p className="mt-3 min-h-5 text-sm font-semibold text-danger" aria-live="polite" data-testid="find-feedback">
                {wrongTo ? t('brilliancy.find.wrongTry') : ''}
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  data-testid="find-hint"
                  className="btn flex-1"
                  disabled={hintUsed}
                  onClick={() => setHintUsed(true)}
                >
                  <Lightbulb size={18} weight="bold" aria-hidden />
                  {hintUsed ? t('brilliancy.find.hintUsed') : t('brilliancy.find.hint')}
                </button>
              </div>
            </>
          )}
          {solved && (
            <Panel className="border-l-4 border-accent p-4">
              <h2 className="text-base font-extrabold text-accent">{t('brilliancy.find.solvedTitle')}</h2>
              <p className="mt-2 text-sm text-fg-2">
                {p.kind === 'harvested'
                  ? t(p.harvest.gap === null ? 'brilliancy.find.bodyHarvestedPlain' : 'brilliancy.find.bodyHarvested', {
                      opponent: p.harvest.opponent,
                      move: p.harvest.san,
                      net: p.harvest.net,
                      winBefore: p.harvest.winBefore,
                      gap: p.harvest.gap,
                    })
                  : p.kind === 'mined'
                    ? t(p.mined.gap === null ? 'brilliancy.find.bodyMinedPlain' : 'brilliancy.find.bodyMined', {
                        move: p.mined.san,
                        winBefore: p.mined.winBefore,
                        gap: p.mined.gap,
                      })
                    : t(`brilliancy.find.body${cap(p.bodyKey)}` as never)}
              </p>
              <button type="button" data-testid="find-next" className="btn btn-primary mt-4 w-full" onClick={nextPuzzle}>
                {t('brilliancy.find.nextPuzzle')}
              </button>
            </Panel>
          )}
        </div>
      }
    />
  )
}

function EngineerDrill({ switcher, sideHeader }: { switcher: ReactNode; sideHeader: ReactNode }) {
  const { t } = useTranslation()
  const [state, setState] = useState<EngineerState>({ knightGuard: true, rookGuard: false, targetPawn: true })
  const [played, setPlayed] = useState(false)
  const verdict = engineerVerdict(state)
  const baseFen = useMemo(() => engineerFen(state), [state])
  const fen = useMemo(() => {
    if (!played) return baseFen
    const chess = new Chess(baseFen)
    applyUci(chess, ENGINEER_CANDIDATE)
    return chess.fen()
  }, [played, baseFen])
  const highlights = useMemo(() => {
    const map = new Map<string, string>()
    if (state.targetPawn && !played) {
      map.set('d3', 'hint-from')
      map.set('h7', 'hint-to')
    }
    return map
  }, [state.targetPawn, played])
  const set = (patch: Partial<EngineerState>) => {
    setState((s) => ({ ...s, ...patch }))
    setPlayed(false)
  }
  const border =
    verdict.kind === 'blunder' ? 'border-danger' : verdict.kind === 'noTarget' ? 'border-line-strong' : 'border-accent'
  return (
    <BoardLayout
      top={switcher}
      board={
        <>
          <p className="px-1 pt-1 text-sm text-fg-2">{t('brilliancy.engineer.intro')}</p>
          <div className="mt-2">
            <Board fen={fen} orientation="w" movable="none" highlights={highlights} />
          </div>
        </>
      }
      side={
        <div className="flex flex-col gap-4">
          {sideHeader}
          <Panel className="divide-y divide-line px-4">
            <div data-testid="engineer-toggle-knight">
              <Toggle
                checked={state.knightGuard}
                onChange={(v) => set({ knightGuard: v })}
                label={t('brilliancy.engineer.togKnight')}
                hint={t('brilliancy.engineer.togKnightHint')}
              />
            </div>
            <div data-testid="engineer-toggle-rook">
              <Toggle
                checked={state.rookGuard}
                onChange={(v) => set({ rookGuard: v })}
                label={t('brilliancy.engineer.togRook')}
                hint={t('brilliancy.engineer.togRookHint')}
              />
            </div>
            <div data-testid="engineer-toggle-pawn">
              <Toggle
                checked={state.targetPawn}
                onChange={(v) => set({ targetPawn: v })}
                label={t('brilliancy.engineer.togPawn')}
                hint={t('brilliancy.engineer.togPawnHint')}
              />
            </div>
          </Panel>
          <Panel className={`border-l-4 ${border} p-4`} data-testid="engineer-verdict">
            {played ? (
              <>
                <h2 className="text-base font-extrabold">{t('brilliancy.engineer.playedTitle', { move: 'Bxh7' })}</h2>
                <p className="mt-2 text-sm text-fg-2">{t('brilliancy.engineer.playedBody')}</p>
              </>
            ) : (
              <>
                <h2 className="text-base font-extrabold">{t(`brilliancy.engineer.verdict${cap(verdict.kind)}Title` as never)}</h2>
                <p className="mt-2 text-sm text-fg-2">{t(`brilliancy.engineer.verdict${cap(verdict.kind)}Body` as never)}</p>
              </>
            )}
          </Panel>
          <button
            type="button"
            data-testid="engineer-play"
            className="btn btn-primary w-full"
            disabled={played || verdict.kind === 'noTarget' || verdict.kind === 'blunder'}
            onClick={() => setPlayed(true)}
          >
            {verdict.kind === 'brilliant'
              ? t('brilliancy.engineer.playBrilliant', { move: 'Bxh7' })
              : t('brilliancy.engineer.playGreat', { move: 'Bxh7' })}
          </button>
          <Panel className="p-4">
            <h2 className="mb-2 text-base font-extrabold">{t('brilliancy.engineer.recipeTitle')}</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-fg-2">
              <li>{t('brilliancy.engineer.recipe1')}</li>
              <li>{t('brilliancy.engineer.recipe2')}</li>
              <li>{t('brilliancy.engineer.recipe3')}</li>
              <li>{t('brilliancy.engineer.recipe4')}</li>
            </ul>
          </Panel>
        </div>
      }
    />
  )
}

export default function BrilliancyTrainer() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<Mode>('judge')
  // the personal pool: brilliant moves saved from the user's own reviewed games, appended after the curated set
  const [harvested, setHarvested] = useState<HarvestedBrilliancy[]>([])
  // the volume pool: brilliancies mined offline from the app's Lichess puzzle set, as a rating ladder
  const [mined, setMined] = useState<MinedBrilliancy[]>([])
  // the judge pool: sound and unsound sacrifices mined in the same offline pass
  const [judgeCases, setJudgeCases] = useState<MinedJudgeCase[]>([])
  useEffect(() => {
    let live = true
    harvestBrilliancies()
      .then((h) => {
        if (live) setHarvested(h.items)
      })
      .catch(() => {})
    loadMinedBrilliancies()
      .then((m) => {
        if (live) setMined(m)
      })
      .catch(() => {})
    loadMinedJudgeCases()
      .then((j) => {
        if (live) setJudgeCases(j)
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])
  const [score, setScore] = useState({ asked: 0, right: 0 })
  const counted = useRef<Set<string>>(new Set())
  const attempt: Attempt = (id, correct) => {
    if (counted.current.has(id)) return
    counted.current.add(id)
    setScore((s) => ({ asked: s.asked + 1, right: s.right + (correct ? 1 : 0) }))
  }
  // both board-layout slots are shared by every drill: the mode switcher rides above
  // the board, the title and score head the side panel
  const switcher = (
    <div className="mx-auto w-full max-w-md">
      <Segmented<Mode>
        value={mode}
        label={t('brilliancy.title')}
        onChange={setMode}
        options={[
          { value: 'judge', label: t('brilliancy.modeJudge') },
          { value: 'find', label: t('brilliancy.modeFind') },
          { value: 'engineer', label: t('brilliancy.modeEngineer') },
        ]}
      />
    </div>
  )
  const sideHeader = (
    <div className="flex items-baseline justify-between gap-3">
      <h1 className="text-lg font-extrabold">{t('brilliancy.title')}</h1>
      {score.asked > 0 && (
        <span className="text-ui font-semibold tabular-nums text-fg-3">
          {t('brilliancy.score', { right: score.right, asked: score.asked })}
        </span>
      )}
    </div>
  )
  return (
    <>
      {mode === 'judge' && <JudgeDrill onAttempt={attempt} mined={mined} judgeCases={judgeCases} switcher={switcher} sideHeader={sideHeader} />}
      {mode === 'find' && <FindDrill onAttempt={attempt} harvested={harvested} mined={mined} switcher={switcher} sideHeader={sideHeader} />}
      {mode === 'engineer' && <EngineerDrill switcher={switcher} sideHeader={sideHeader} />}
    </>
  )
}
