import { useTranslation } from 'react-i18next'
import { Lightbulb, Compass } from '@phosphor-icons/react'
import { GlossaryText } from '../glossary/GlossaryText'
import type { ShownMove } from '../puzzles/usePuzzle'

/**
 * Learning, not guessing: the lesson's method stays on screen, and after a miss (or on request)
 * the right move is drawn and named with its logic — then it has to be played.
 */

/** The method the lesson teaches (its intro), always in view while practising it. */
export function MethodCard({ text }: { text: string }) {
  const { t } = useTranslation()
  return (
    <div className="mb-3 rounded-xl border border-line bg-panel-2 px-3 py-2" data-testid="method-card">
      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-fg-3">
        <Compass size={14} weight="bold" /> {t('practice.method')}
      </p>
      <p className="mt-0.5 text-sm leading-snug text-fg-2">
        <GlossaryText text={text} />
      </p>
    </div>
  )
}

/** "Show me" before a guess, or the revealed move with its logic after a miss. */
export function ShowMe({ shown, logic, onShow, buttonClassName }: { shown: ShownMove | null; logic: string | null; onShow?: () => void; buttonClassName?: string }) {
  const { t } = useTranslation()
  if (!shown)
    return onShow ? (
      <button className={`btn mt-2 min-h-11 w-full justify-start gap-2 text-sm font-bold ${buttonClassName ?? ''}`} onClick={onShow} data-testid="show-me">
        <Lightbulb size={18} weight="bold" className="text-warn" /> {t('practice.showMe')}
      </button>
    ) : null
  return (
    <div className="pop mt-2 rounded-xl border-2 border-success-strong/60 bg-success-strong/10 px-3.5 py-2.5" data-testid="shown-move">
      <p className="text-base font-extrabold text-fg">{t('practice.rightMove', { san: shown.san })}</p>
      {logic && (
        <p className="mt-1 text-ui font-semibold leading-snug text-fg">
          <span className="text-accent">{t('practice.logic')}: </span>
          <GlossaryText text={logic} />
        </p>
      )}
    </div>
  )
}
