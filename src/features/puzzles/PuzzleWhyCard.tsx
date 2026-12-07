import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import { puzzleWhy, type PuzzleWhy } from './puzzleWhy'
import type { Puzzle } from './puzzlesData'

/** The teaching sentence for a finished puzzle, with pieces named as "the knight on c6" in each language. */
export function whySentence(why: PuzzleWhy, t: TFunction, lang: string): string {
  const on = (x: { piece: string; square: string }) => t(`review.pieceOn.${x.piece}`, { square: x.square })
  switch (why.key) {
    case 'fork':
      return t('puzzles.why.fork', { san: why.san, targets: new Intl.ListFormat(lang, { type: 'conjunction' }).format(why.targets.map(on)) })
    case 'pin':
      return t('puzzles.why.pin', { san: why.san, pinned: on(why.pinned), behind: on(why.behind) })
    case 'discovered':
      return t('puzzles.why.discovered', { san: why.san, sniper: on(why.sniper), target: on(why.target) })
    case 'trapped':
      return t('puzzles.why.trapped', { san: why.san, piece: on(why.piece) })
    case 'backRank':
      return t('puzzles.why.backRank')
    case 'mate':
      return t('puzzles.why.mate')
  }
}

/**
 * The card that names what the puzzle was really about, shown the moment the attempt ends —
 * solved or failed. A puzzle the player cannot name is a puzzle not yet learned.
 */
export function PuzzleWhyCard({ puzzle }: { puzzle: Puzzle }) {
  const { t, i18n } = useTranslation()
  const why = puzzleWhy(puzzle)
  if (!why) return null
  return (
    <div className="pop mx-4 mb-3 rounded-xl border border-accent/50 bg-panel-2 px-3.5 py-2.5 text-sm font-semibold leading-snug text-fg">
      {whySentence(why, t, i18n.language)}
    </div>
  )
}
