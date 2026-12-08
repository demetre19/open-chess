import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowCounterClockwise, ArrowRight, Eye, Lightbulb, MagnifyingGlass } from '@phosphor-icons/react'
import { Board } from '../../board/Board'
import { puzzleStartFen, type Puzzle } from './puzzlesData'
import type { PuzzleState } from './usePuzzle'

/** The board of a running puzzle, from the solver's side; give it a `key` to start it afresh. */
export function PuzzleBoard({ pz }: { pz: PuzzleState }) {
  const side = pz.solverColor
  return (
    <Board
      fen={pz.fen}
      orientation={side}
      lastMove={pz.lastMove}
      highlights={pz.highlights}
      movable={pz.status === 'playing' || pz.status === 'correct' ? side : 'none'}
      onMove={pz.onMove}
    />
  )
}

/** The two-column button row under a trainer's panel. */
export function ActionGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-2 border-t border-line p-3">{children}</div>
}

/**
 * Next, small, at the top of a trainer's panel: on a phone that is right under the board, so a
 * solved step moves on without scrolling to the bottom of the page.
 */
export function CompactNext({ onClick, testId }: { onClick: () => void; testId?: string }) {
  const { t } = useTranslation()
  return (
    <button className="btn btn-primary pop min-h-10 shrink-0 gap-1 px-4 text-sm font-extrabold" onClick={onClick} data-testid={testId ?? 'next'}>
      {t('common.next')} <ArrowRight size={16} weight="bold" />
    </button>
  )
}

export function HintButton({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  const { t } = useTranslation()
  return (
    <button className="btn" onClick={onClick} disabled={disabled}>
      <Lightbulb size={20} weight="bold" /> {t('puzzles.hint')}
    </button>
  )
}

export function SolutionButton({ pz }: { pz: PuzzleState }) {
  const { t } = useTranslation()
  return (
    <button className="btn" onClick={pz.showSolution} disabled={pz.status === 'loading'}>
      <Eye size={20} weight="bold" /> {t('puzzles.solution')}
    </button>
  )
}

export function RetryButton({ onClick, children }: { onClick: () => void; children?: ReactNode }) {
  const { t } = useTranslation()
  return (
    <button className="btn" onClick={onClick}>
      <ArrowCounterClockwise size={20} weight="bold" /> {children ?? t('puzzles.retry')}
    </button>
  )
}

/** Opens the position the solver started from in the analysis board. */
export function AnalyzeButton({ puzzle }: { puzzle: Puzzle | null }) {
  const { t } = useTranslation()
  const nav = useNavigate()
  return (
    <button className="btn" onClick={() => nav(`/analysis?fen=${encodeURIComponent(puzzle ? puzzleStartFen(puzzle) : '')}`)}>
      <MagnifyingGlass size={20} weight="bold" /> {t('puzzles.analyze')}
    </button>
  )
}

/**
 * Hint and Solution while the puzzle runs; Retry and the screen's own follow-up (`children`) once
 * it is over. Next is a CompactNext in the panel's header, where a phone shows it without scrolling.
 */
export function PuzzleActions({ pz, onRetry, children }: { pz: PuzzleState; onRetry: () => void; children: ReactNode }) {
  const done = pz.status === 'solved' || pz.status === 'failed'
  return (
    <ActionGrid>
      {done ? (
        <>
          <RetryButton onClick={onRetry} />
          {children}
        </>
      ) : (
        <>
          <HintButton onClick={pz.hint} disabled={pz.status !== 'playing'} />
          <SolutionButton pz={pz} />
        </>
      )}
    </ActionGrid>
  )
}
