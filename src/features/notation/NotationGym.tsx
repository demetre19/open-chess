import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GraduationCap, MagnifyingGlass, TextAa } from '@phosphor-icons/react'
import { kvGet, kvSet } from '../../db/db'
import SquareSprint from './SquareSprint'
import NotationPlayer from './NotationPlayer'
import NotationCoach from './NotationCoach'

/**
 * The notation gym: teach first, then drill. The coach explains what the letters and numbers
 * mean, what changes when the board flips, and how moves are written — because sending a player
 * into timed rounds without that is testing, not teaching. Afterward the two arcade modes turn
 * the knowledge into reflexes. The chosen mode is remembered.
 */

type Mode = 'learn' | 'squares' | 'notation'

export default function NotationGym() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<Mode>('learn')

  useEffect(() => {
    // a player who has finished the coach lands on their last drill; a new player starts at school
    void kvGet<boolean>('notationCoachDone', false).then((done) => {
      void kvGet<Mode>('gymMode', 'squares').then((m) => {
        setMode(done ? m : 'learn')
      })
    })
  }, [])

  const pick = (m: Mode) => {
    setMode(m)
    if (m !== 'learn') void kvSet('gymMode', m)
  }

  const tabs = (
    <div className="grid grid-cols-3 gap-1.5" data-testid="gym-tabs">
      <button
        className={`flex items-center justify-center gap-1.5 rounded-ui border px-2 py-2.5 text-xs font-bold transition-colors ${mode === 'learn' ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-raise text-fg-2'}`}
        onClick={() => pick('learn')}
        data-testid="mode-learn"
      >
        <GraduationCap size={16} weight="bold" />
        {t('notation.mode.learn')}
      </button>
      <button
        className={`flex items-center justify-center gap-1.5 rounded-ui border px-2 py-2.5 text-xs font-bold transition-colors ${mode === 'squares' ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-raise text-fg-2'}`}
        onClick={() => pick('squares')}
        data-testid="mode-squares"
      >
        <MagnifyingGlass size={16} weight="bold" />
        {t('notation.mode.squares')}
      </button>
      <button
        className={`flex items-center justify-center gap-1.5 rounded-ui border px-2 py-2.5 text-xs font-bold transition-colors ${mode === 'notation' ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-raise text-fg-2'}`}
        onClick={() => pick('notation')}
        data-testid="mode-notation"
      >
        <TextAa size={16} weight="bold" />
        {t('notation.mode.notation')}
      </button>
    </div>
  )

  if (mode === 'learn') return <div className="pb-8"><NotationCoach tabs={tabs} onDone={() => pick('squares')} /></div>
  return (
    <div className="pb-8">
      {mode === 'squares' ? <SquareSprint tabs={tabs} /> : <NotationPlayer tabs={tabs} />}
    </div>
  )
}
