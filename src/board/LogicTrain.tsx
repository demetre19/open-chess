import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { GlossaryText } from '../features/glossary/GlossaryText'

export interface LogicStep {
  /** unique per move in the line */
  key: string
  /** the move as on a score sheet: "3.Nc3", "3…Bg7" */
  label: string
  text: string
  tone: 'mine' | 'theirs'
}

/**
 * The whole chain of reasoning of the line being played, move by move, both sides — newest at the
 * bottom, the last few in view, scroll up to read it from the first move.
 */
export function LogicTrain({ steps }: { steps: LogicStep[] }) {
  const { t } = useTranslation()
  const box = useRef<HTMLOListElement>(null)
  // follow the newest reason as the line grows
  useEffect(() => {
    const el = box.current
    if (el) el.scrollTop = el.scrollHeight
  }, [steps.length])
  if (!steps.length) return null
  return (
    <div className="mt-2 rounded-xl border border-line bg-panel-2" data-testid="logic-train">
      <p className="border-b border-line px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('openings.drill.logicTrain')}</p>
      <ol ref={box} className="max-h-48 overflow-y-auto px-3 py-2 lg:max-h-64" aria-live="polite">
        {steps.map((s, i) => (
          // the newest reason stands out: it is the one about the move just played
          <li key={s.key} className={`flex gap-2 py-1 leading-snug ${i === steps.length - 1 ? 'pop text-base font-semibold lg:text-lg' : 'text-sm text-fg-2 lg:text-base'}`}>
            <span className={`tabular shrink-0 font-mono font-extrabold ${s.tone === 'mine' ? 'text-accent' : 'text-warn'}`}>{s.label}</span>
            <span className="text-fg">
              <GlossaryText text={s.text} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** "3.Nc3" / "3…Bg7" for a move played from `fen`. */
export function moveLabel(fen: string, san: string): string {
  const [, turn, , , , full] = fen.split(' ')
  return turn === 'w' ? `${full}.${san}` : `${full}…${san}`
}
