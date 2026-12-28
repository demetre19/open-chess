import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Lightbulb } from '@phosphor-icons/react'
import { predictQuestion, ideaOf, type WhyKey } from './logic'
import { whyText } from './whyMove'
import { GlossaryText } from '../glossary/GlossaryText'

/**
 * Pattern A: ask for the reason before the move. The correct reason unlocks the move;
 * a wrong reason is refuted with the true one named, but the learner still has to pick
 * it themselves. Renders nothing when the move has no nameable reason.
 */
export function PredictWhy({
  fenBefore,
  uci,
  unlocked = false,
  onCorrect,
  onAttempt,
}: {
  fenBefore: string
  uci: string
  /** this position's why was already answered this session (e.g. after undoing a miss): start unlocked */
  unlocked?: boolean
  /** the correct reason was picked: the move is unlocked */
  onCorrect?: () => void
  /** every pick, for idea-level grading (pattern D) */
  onAttempt?: (idea: WhyKey, correct: boolean) => void
}) {
  const { t } = useTranslation()
  const question = useMemo(() => predictQuestion(fenBefore, uci), [fenBefore, uci])
  const [wrong, setWrong] = useState<Set<number>>(new Set())
  const [done, setDone] = useState(unlocked)
  if (!question) return null
  const idea = ideaOf(fenBefore, uci)
  const rightText = whyText(question.reasons[0], t)

  const pick = (i: number, correct: boolean) => {
    if (done) return
    onAttempt?.(idea, correct)
    if (correct) {
      setDone(true)
      onCorrect?.()
    } else {
      setWrong((w) => new Set(w).add(i))
    }
  }

  return (
    <div className="pop mt-2 rounded-xl border border-accent/40 bg-accent/5 p-3" data-testid="predict-why">
      <p className="flex items-start gap-2 text-base font-bold leading-snug text-fg">
        <Lightbulb size={20} weight="fill" className="mt-0.5 shrink-0 text-accent" />
        <span>{t('openings.logic.whyQuestion', { san: question.san })}</span>
      </p>
      <p className="mt-1 text-sm text-fg-3">{t('openings.logic.whyHint')}</p>
      <div className="mt-2 grid gap-1.5" role="group" aria-label={t('openings.logic.whyQuestion', { san: question.san })}>
        {question.options.map((opt, i) => {
          const isWrong = wrong.has(i)
          const reveal = done || wrong.size > 0
          return (
            <button
              key={i}
              type="button"
              disabled={done}
              data-why-correct={opt.correct ? 'true' : undefined}
              onClick={() => pick(i, opt.correct)}
              aria-pressed={done && opt.correct ? true : undefined}
              className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-semibold leading-snug transition-colors duration-200 motion-reduce:transition-none ${
                opt.correct && reveal
                  ? 'border-accent bg-accent/15 text-fg'
                  : isWrong
                    ? 'border-danger/60 bg-danger/10 text-fg-2 line-through decoration-danger/70'
                    : 'border-line bg-panel-2 text-fg hover:border-accent/60'
              }`}
            >
              <GlossaryText text={whyText(opt.why, t)} />
            </button>
          )
        })}
      </div>
      {done && (
        <p className="pop mt-2 text-sm font-bold text-accent" data-testid="predict-why-unlocked">
          {t('openings.logic.whyCorrect', { san: question.san })}
        </p>
      )}
      {!done && wrong.size > 0 && (
        <p className="pop mt-2 text-sm font-semibold leading-snug text-fg-2" data-testid="predict-why-refuted">
          {t('openings.logic.whyRefuted', { right: rightText })}
        </p>
      )}
    </div>
  )
}
