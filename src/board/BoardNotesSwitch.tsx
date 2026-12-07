import { useTranslation } from 'react-i18next'
import { useSettings } from '../settings'

/** The quick switch beside the notes: show a move's reason on the board too, or only here on the side. */
export function BoardNotesSwitch() {
  const { t } = useTranslation()
  const on = useSettings((s) => s.boardNotes)
  const set = useSettings((s) => s.set)
  return (
    <button
      className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors duration-150 ${on ? 'border-accent/60 bg-accent/10 text-fg' : 'border-line text-fg-3 hover:bg-raise'}`}
      onClick={() => set({ boardNotes: !on })}
      aria-pressed={on}
      data-testid="board-notes-switch"
    >
      <span className={`relative h-3.5 w-6 rounded-full transition-colors ${on ? 'bg-accent' : 'bg-raise-2'}`} aria-hidden>
        <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-all ${on ? 'left-3' : 'left-0.5'}`} />
      </span>
      {t('settings.boardNotesShort')}
    </button>
  )
}
