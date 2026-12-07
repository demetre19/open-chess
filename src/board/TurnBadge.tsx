import { useTranslation } from 'react-i18next'

/** "White to move" / "Black to move", read from the position itself, so a flipped board never hides whose turn it is. */
export function TurnBadge({ fen, className = '' }: { fen: string; className?: string }) {
  const { t } = useTranslation()
  const white = fen.split(' ')[1] !== 'b'
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-base font-extrabold ${white ? 'border-fg/30 bg-white text-black' : 'border-fg/30 bg-black text-white'} ${className}`}
      data-testid="turn-badge"
      data-turn={white ? 'w' : 'b'}
    >
      <span aria-hidden className="text-xl leading-none">
        {white ? '♔' : '♚'}
      </span>
      {white ? t('common.whiteToMove') : t('common.blackToMove')}
    </span>
  )
}
