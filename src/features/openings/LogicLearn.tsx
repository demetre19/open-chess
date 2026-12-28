import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CaretLeft, Lightbulb } from '@phosphor-icons/react'
import { Board } from '../../board/Board'
import { BoardLayout } from '../../board/BoardLayout'
import { Panel, ProgressBar, Segmented } from '../../ui/kit'
import { STARTER_PACKS } from './starterPacks'
import { packTheory } from './theory'
import { localize, localizeList } from '../../i18n/content'
import type { Lang } from '../../settings'
import {
  forkAt,
  gradeIdea,
  ideasInPack,
  isDue,
  learnerMoves,
  lineWalk,
  masteryOf,
  transferCardFor,
  type ForkSide,
  type IdeaStates,
  type WalkStep,
} from './logic'
import { PredictWhy } from './PredictWhy'
import { whyMove, whyText } from './whyMove'
import { GlossaryText } from '../glossary/GlossaryText'
import { loadIdeaStates, saveIdeaStates } from './ideaStore'
import { evalsAt, warmEvals } from './evalCache'
import { epd } from '../../chess/util'

type Mode = 'predict' | 'line' | 'fork' | 'mastery'

function stepText(step: WalkStep, t: ReturnType<typeof useTranslation>['t'], lang: Lang): string {
  if (step.note) return localize(step.note, lang, step.note.path)
  return step.reasons.map((w) => whyText(w, t)).join(' ')
}

/** Cached engine eval after a move, mover-relative centipawns; null when the book-evals snapshot has no verdict. */
function evalAfter(fenAfter: string, mover: 'w' | 'b'): number | null {
  const evals = evalsAt(epd(fenAfter))
  if (!evals || !Object.keys(evals.moves).length) return null
  const vals = Object.values(evals.moves)
  // after the move the opponent picks their best (white-perspective) eval: white maximizes, black minimizes.
  // the mover's advantage is the mirror of that best reply.
  const opponentBest = mover === 'w' ? Math.min(...vals) : Math.max(...vals)
  // opponentBest is already white-perspective after the opponent's best reply:
  // the mover (white) keeps it as-is, the mover (black) mirrors it
  return mover === 'w' ? opponentBest : -opponentBest
}

function Squares({ label, squares, t }: { label: string; squares: string[]; t: ReturnType<typeof useTranslation>['t'] }) {
  return (
    <div>
      <dt className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{label}</dt>
      <dd className="mt-0.5 text-sm leading-snug text-fg-2">
        {squares.length ? (
          <>
            <span className="tabular font-bold text-fg">{t('openings.logic.squares', { count: squares.length })}</span>
            {' — '}
            <span className="tabular">{squares.slice(0, 10).join(' ')}</span>
            {squares.length > 10 ? '…' : ''}
          </>
        ) : (
          t('openings.logic.nothingChanges')
        )}
      </dd>
    </div>
  )
}

function ForkCard({
  side,
  fenBefore,
  tag,
  tagClass,
  mover,
  evalTick,
}: {
  side: ForkSide
  fenBefore: string
  tag: string
  tagClass: string
  mover: 'w' | 'b'
  evalTick: number
}) {
  const { t } = useTranslation()
  void evalTick
  const cp = evalAfter(side.fenAfter, mover)
  const pct = cp === null ? null : Math.max(4, Math.min(96, 50 + cp / 18))
  return (
    <div className="rounded-xl bg-panel-2 p-3" data-testid="fork-side">
      <p className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${tagClass}`}>{tag}</span>
        <span className="font-mono text-base font-bold text-fg">{side.san}</span>
        {side.castles && <span className="text-xs font-bold text-fg-3">{t('openings.logic.castles')}</span>}
      </p>
      <div className="board-thumb mx-auto mt-2 w-full max-w-[340px] overflow-hidden rounded-lg">
        <Board fen={side.fenAfter} orientation={mover} movable="none" />
      </div>
      {cp !== null && pct !== null && (
        <div className="mt-2" data-testid="fork-eval">
          <div className="h-2.5 overflow-hidden rounded-full bg-eval-track" role="img" aria-label={`${(cp / 100).toFixed(1)}`}>
            <div className="h-full bg-accent transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
          </div>
          <p className="tabular mt-1 text-xs text-fg-3">{`${cp > 0 ? '+' : ''}${(cp / 100).toFixed(1)}`}</p>
        </div>
      )}
      <dl className="mt-2 grid gap-2">
        <Squares label={t('openings.logic.gains')} squares={side.gained} t={t} />
        <Squares label={t('openings.logic.costs')} squares={side.lost} t={t} />
        <div>
          <dt className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('openings.logic.ideaTitle')}</dt>
          <dd className="mt-0.5 text-sm leading-snug text-fg-2">
            <GlossaryText text={whyMove(fenBefore, side.uci).map((w) => whyText(w, t)).join(' ')} />
          </dd>
        </div>
      </dl>
    </div>
  )
}

export default function LogicLearn() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as Lang
  const [mode, setMode] = useState<Mode>('predict')
  const [packId, setPackId] = useState(STARTER_PACKS[0].id)
  const pack = STARTER_PACKS.find((p) => p.id === packId) ?? STARTER_PACKS[0]
  const theory = packTheory(packId)
  const walk = useMemo(() => lineWalk(packId), [packId])
  const learner = useMemo(() => learnerMoves(packId), [packId])

  const [aIndex, setAIndex] = useState(0)
  const [aDone, setADone] = useState(false)
  const [bPly, setBPly] = useState<number | null>(null)
  const [cIndex, setCIndex] = useState(0)
  const [ideaStates, setIdeaStates] = useState<IdeaStates>({})
  const [dCursor, setDCursor] = useState(0)
  const [evalTick, setEvalTick] = useState(0)

  useEffect(() => {
    void loadIdeaStates().then(setIdeaStates)
    void warmEvals().then(() => setEvalTick((x) => x + 1))
  }, [])
  useEffect(() => {
    setAIndex(0)
    setADone(false)
    setBPly(null)
    setCIndex(0)
    setDCursor(0)
  }, [packId])

  const recordAttempt = (idea: keyof IdeaStates, correct: boolean) => {
    setIdeaStates((prev) => {
      const next: IdeaStates = { ...prev, [idea]: gradeIdea(prev[idea], correct) }
      void saveIdeaStates(next)
      return next
    })
  }

  const aStep = learner[Math.min(aIndex, Math.max(0, learner.length - 1))]
  const bStep = walk[Math.min(bPly ?? walk.length - 1, Math.max(0, walk.length - 1))]
  const cStep = learner[Math.min(cIndex, Math.max(0, learner.length - 1))]
  const fork = cStep ? forkAt(cStep.fenBefore, cStep.uci) : null

  const ideas = useMemo(() => ideasInPack(packId), [packId])
  const dueIdeas = ideas
    .map((idea) => ({ ...idea, mastery: masteryOf(ideaStates[idea.key]), due: isDue(ideaStates[idea.key]) }))
    .sort((x, y) => x.mastery - y.mastery || Number(y.due) - Number(x.due))
  const weakestDue = dueIdeas.find((i) => i.due) ?? dueIdeas[dCursor % Math.max(1, dueIdeas.length)]
  const transfer = weakestDue ? transferCardFor(weakestDue.key) : null

  const boardFen =
    mode === 'predict' ? (aDone && aStep ? aStep.fenAfter : (aStep?.fenBefore ?? '')) :
    mode === 'line' ? (bStep?.fenAfter ?? '') :
    mode === 'fork' ? (cStep?.fenBefore ?? '') :
    (transfer?.fenBefore ?? '')
  const boardOrientation = mode === 'mastery' && transfer ? (transfer.fenBefore.split(' ')[1] === 'b' ? 'b' : 'w') : pack.color
  const boardLastMove: [string, string] | null =
    mode === 'line' && bStep ? [bStep.uci.slice(0, 2), bStep.uci.slice(2, 4)] :
    mode === 'predict' && aDone && aStep ? [aStep.uci.slice(0, 2), aStep.uci.slice(2, 4)] : null
  // the squares the idea lives on: the destination is the key square, the pieces it aims at are the weaknesses
  const boardHighlights = useMemo(() => {
    if (mode !== 'line' || !bStep) return undefined
    const m = new Map<string, string>()
    m.set(bStep.uci.slice(2, 4), 'mark-key')
    for (const r of bStep.reasons) {
      if (r.key === 'attacks') m.set(r.square, 'mark-weak')
      else if (r.key === 'fork') for (const tg of r.targets) m.set(tg.square, 'mark-weak')
      else if (r.key === 'pin') m.set(r.pinned.square, 'mark-weak')
    }
    return m
  }, [mode, bStep])

  const plans = theory ? localizeList(theory.plans, lang, `theory.${packId}.plans`) : []
  const opponentPlans = theory ? localizeList(theory.opponent, lang, `theory.${packId}.opponent`) : []

  return (
    <BoardLayout
      board={
        <Board
          fen={boardFen}
          orientation={boardOrientation}
          movable="none"
          lastMove={boardLastMove}
          highlights={boardHighlights}
        />
      }
      side={
        <Panel className="flex h-full flex-col overflow-hidden" data-testid="logic-panel">
          <div className="flex items-center gap-2 border-b border-line p-3">
            <Link to="/openings" className="btn btn-ghost btn-icon -ml-1 shrink-0" aria-label={t('common.back')} title={t('common.back')}>
              <CaretLeft size={22} weight="bold" />
            </Link>
            <h1 className="min-w-0 flex-1 truncate text-base font-extrabold">{t('openings.logic.title')}</h1>
            <Lightbulb size={20} weight="fill" className="shrink-0 text-accent" />
          </div>
          <div className="border-b border-line p-3">
            <Segmented
              value={mode}
              onChange={setMode}
              label={t('openings.logic.title')}
              options={[
                { value: 'predict', label: <span className="leading-tight">{t('openings.logic.modePredict')}</span> },
                { value: 'line', label: <span className="leading-tight">{t('openings.logic.modeLine')}</span> },
                { value: 'fork', label: <span className="leading-tight">{t('openings.logic.modeFork')}</span> },
                { value: 'mastery', label: <span className="leading-tight">{t('openings.logic.modeMastery')}</span> },
              ]}
            />
            <label className="mt-3 block text-xs font-extrabold uppercase tracking-wide text-fg-3" htmlFor="logic-pack">
              {t('openings.logic.pack')}
            </label>
            <select
              id="logic-pack"
              className="field mt-1"
              value={packId}
              onChange={(e) => setPackId(e.target.value)}
            >
              {STARTER_PACKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {t(`openings.packs.${p.nameKey}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {mode === 'predict' && aStep && (
              <div data-testid="logic-predict">
                {theory && (
                  <div className="mb-3 rounded-xl bg-panel-2 p-3">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('openings.drill.thePlan')}</p>
                    <p className="mt-1 text-sm leading-snug text-fg-2">{localize(theory.goal, lang, `theory.${packId}.goal`)}</p>
                  </div>
                )}
                {!aDone ? (
                  <PredictWhy
                    key={`${aStep.fenBefore}|${aStep.uci}`}
                    fenBefore={aStep.fenBefore}
                    uci={aStep.uci}
                    onCorrect={() => setADone(true)}
                    onAttempt={recordAttempt}
                  />
                ) : (
                  <div className="pop rounded-xl bg-accent/10 p-3" data-testid="logic-predict-done">
                    <p className="text-base font-semibold leading-snug text-fg">
                      <GlossaryText text={stepText(aStep, t, lang)} />
                    </p>
                  </div>
                )}
                <div className="mt-3 flex items-center gap-2">
                  <span className="tabular text-sm text-fg-3">
                    {t('openings.logic.position', { n: aIndex + 1, total: learner.length })}
                  </span>
                  <button
                    className="btn btn-primary ml-auto min-h-11"
                    disabled={!aDone || aIndex >= learner.length - 1}
                    onClick={() => {
                      setAIndex((i) => Math.min(learner.length - 1, i + 1))
                      setADone(false)
                    }}
                  >
                    {t('common.next')}
                  </button>
                </div>
              </div>
            )}

            {mode === 'line' && (
              <div data-testid="logic-line">
                {[0, 1].map((phase) => {
                  const castleAt = walk.findIndex((step) => step.mine && (step.uci === 'e1g1' || step.uci === 'e1c1' || step.uci === 'e8g8' || step.uci === 'e8c8'))
                  const splitAt = castleAt >= 0 ? castleAt + 1 : Math.ceil(walk.length / 2)
                  const steps = walk.filter((step) => (phase === 0 ? step.ply < splitAt : step.ply >= splitAt))
                  if (!steps.length) return null
                  return (
                    <section key={phase} className="mb-4">
                      <h2 className="text-sm font-extrabold text-fg">
                        {phase === 0 ? t('openings.logic.phaseBuild') : t('openings.logic.phasePlay')}
                      </h2>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {steps.map((step) => (
                          <button
                            key={step.ply}
                            type="button"
                            aria-current={bStep?.ply === step.ply ? 'true' : undefined}
                            onClick={() => setBPly(step.ply)}
                            className={`min-h-9 rounded-md border px-2.5 py-1 font-mono text-sm font-bold transition-colors duration-200 motion-reduce:transition-none ${
                              bStep?.ply === step.ply
                                ? 'border-accent bg-accent-lo text-white'
                                : step.mine
                                  ? 'border-line bg-panel-2 text-fg-2 hover:border-accent/60 hover:text-fg'
                                  : 'border-dashed border-line bg-panel-2 text-fg-3 hover:border-accent/60 hover:text-fg'
                            }`}
                          >
                            {step.san}
                          </button>
                        ))}
                      </div>
                      {phase === 1 && plans.length > 0 && (
                        <ul className="mt-3 grid gap-1">
                          {plans.map((plan, pi) => (
                            <li key={pi} className="flex gap-2 text-sm leading-snug text-fg-3">
                              <span className="text-accent" aria-hidden>•</span>
                              <span>{plan}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  )
                })}
                {bStep && (
                  <div className="pop sticky bottom-0 rounded-xl bg-panel-2 p-3 shadow-lg" data-testid="logic-line-idea">
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-accent-lo px-2 py-0.5 font-mono text-xs font-extrabold text-white">{bStep.san}</span>
                      <span className="text-sm font-bold text-fg-2">{t('openings.logic.ideaTitle')}</span>
                    </p>
                    <p className="mt-2 text-base leading-snug text-fg">
                      <GlossaryText text={stepText(bStep, t, lang)} />
                    </p>
                    <dl className="mt-3 grid gap-2">
                      <div>
                        <dt className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('openings.logic.enables')}</dt>
                        <dd className="mt-0.5 text-sm leading-snug text-fg-2">
                          {(() => {
                            const nextMine = walk.find((s) => s.ply > bStep.ply && s.mine)
                            return nextMine ? <GlossaryText text={`${nextMine.san} — ${stepText(nextMine, t, lang)}`} /> : t('openings.logic.nothingChanges')
                          })()}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('openings.logic.opponent')}</dt>
                        <dd className="mt-0.5 text-sm leading-snug text-fg-2">
                          {opponentPlans[bStep.planIndex % Math.max(1, opponentPlans.length)] ?? t('openings.logic.nothingChanges')}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            )}

            {mode === 'fork' && cStep && fork && (
              <div data-testid="logic-fork">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {learner.map((step, i) => (
                    <button
                      key={step.ply}
                      type="button"
                      aria-current={i === cIndex ? 'true' : undefined}
                      onClick={() => setCIndex(i)}
                      className={`min-h-9 rounded-md border px-2.5 py-1 font-mono text-sm font-bold transition-colors duration-200 motion-reduce:transition-none ${
                        i === cIndex ? 'border-accent bg-accent-lo text-white' : 'border-line bg-panel-2 text-fg-2 hover:border-accent/60 hover:text-fg'
                      }`}
                    >
                      {step.san}
                    </button>
                  ))}
                </div>
                <div className="grid gap-3">
                  <ForkCard side={fork.given} fenBefore={cStep.fenBefore} tag={t('openings.logic.forkThis')} tagClass="bg-accent-lo text-white" mover={pack.color} evalTick={evalTick} />
                  <ForkCard side={fork.alternative} fenBefore={cStep.fenBefore} tag={t('openings.logic.forkAlt')} tagClass="bg-raise-2 text-fg" mover={pack.color} evalTick={evalTick} />
                </div>
                <div className="pop mt-3 rounded-xl bg-accent/10 p-3">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-accent">{t('openings.logic.teachableTitle')}</p>
                  <p className="mt-1 text-base font-semibold leading-snug text-fg">
                    {t('openings.logic.teachable', { a: fork.given.san, b: fork.alternative.san, squares: fork.given.gained.length })}
                  </p>
                </div>
              </div>
            )}

            {mode === 'mastery' && (
              <div data-testid="logic-mastery">
                {transfer && weakestDue && (
                  <div className="mb-5 rounded-xl border border-accent/40 bg-accent/5 p-3" data-testid="logic-transfer">
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wide text-accent">{t('openings.logic.dueTransfer')}</span>
                      <span className="tabular text-xs text-fg-3">{t(`openings.packs.${STARTER_PACKS.find((p) => p.id === transfer.packId)?.nameKey ?? ''}`)}</span>
                    </p>
                    <p className="mt-1 text-sm leading-snug text-fg-2">{t('openings.logic.transferIntro')}</p>
                    <PredictWhy
                      key={`${transfer.epd}|${transfer.uci}`}
                      fenBefore={transfer.fenBefore}
                      uci={transfer.uci}
                      onAttempt={recordAttempt}
                    />
                    <button
                      className="btn mt-3 min-h-11 w-full font-bold"
                      onClick={() => setDCursor((c) => c + 1)}
                    >
                      {t('openings.logic.nextDue')}
                    </button>
                  </div>
                )}
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-fg-3">{t('openings.logic.masteryTitle')}</h2>
                <ul className="mt-2 grid gap-3">
                  {dueIdeas.map((idea) => {
                    const state = ideaStates[idea.key]
                    const trained = !!state
                    return (
                      <li key={idea.key} className="rounded-xl bg-panel-2 p-3">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-fg">
                          {t(`openings.logic.idea.${idea.key}`)}
                          {idea.due && trained && (
                            <span className="rounded-full bg-warn/20 px-2 py-0.5 text-xs font-extrabold text-warn">{t('openings.logic.due')}</span>
                          )}
                          {!trained && <span className="rounded-full bg-raise-2 px-2 py-0.5 text-xs font-bold text-fg-3">{t('openings.logic.notTrained')}</span>}
                        </p>
                        <ProgressBar value={idea.mastery} className="mt-2" />
                        <p className="tabular mt-1 text-xs text-fg-3">
                          {t('openings.logic.masteryPct', { pct: Math.round(idea.mastery * 100), moves: idea.moves })}
                        </p>
                        {state && <p className="tabular mt-0.5 text-xs text-fg-3">{t('openings.logic.ideaRecord', { correct: state.correct, seen: state.seen })}</p>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </Panel>
      }
    />
  )
}
