import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MagnifyingGlass, TextAa } from '@phosphor-icons/react'
import { PageHeader } from '../../ui/kit'
import SquareSprint from './SquareSprint'
import NotationPlayer from './NotationPlayer'

/**
 * The notation gym: board vision and algebra fluency trained as fast arcade rounds,
 * because literacy comes from volume and volume comes from rounds that take under a minute.
 */
export default function NotationGym() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<'squares' | 'notation'>('squares')

  return (
    <div className="mx-auto max-w-lg pb-8">
      <PageHeader title={t('notation.title')} />
      <div className="px-4 lg:px-0">
        <div className="mb-4 grid grid-cols-2 gap-2">
          <button
            className={`flex items-center justify-center gap-1.5 rounded-ui border px-3 py-2.5 text-sm font-bold transition-colors ${mode === 'squares' ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-raise text-fg-2'}`}
            onClick={() => setMode('squares')}
            data-testid="mode-squares"
          >
            <MagnifyingGlass size={17} weight="bold" />
            {t('notation.mode.squares')}
          </button>
          <button
            className={`flex items-center justify-center gap-1.5 rounded-ui border px-3 py-2.5 text-sm font-bold transition-colors ${mode === 'notation' ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-raise text-fg-2'}`}
            onClick={() => setMode('notation')}
            data-testid="mode-notation"
          >
            <TextAa size={17} weight="bold" />
            {t('notation.mode.notation')}
          </button>
        </div>
      </div>
      {mode === 'squares' ? <SquareSprint /> : <NotationPlayer />}
    </div>
  )
}
