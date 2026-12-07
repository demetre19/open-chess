import { useEffect, useState } from 'react'
import { useSettings } from '../settings'

/**
 * A short reason floating on the board next to the square a move landed on — the "why" right
 * where the eye already is. It fades after a few seconds and never blocks the board; the side
 * panel keeps the full text. Place it inside a `relative` box laid over the board.
 */
export function BoardNote({ square, orientation, text, tone = 'mine' }: { square: string | null; orientation: 'w' | 'b'; text: string | null; tone?: 'mine' | 'theirs' }) {
  const enabled = useSettings((s) => s.boardNotes)
  const [shown, setShown] = useState(true)
  useEffect(() => {
    setShown(true)
    if (!text) return
    const tm = window.setTimeout(() => setShown(false), 2500 + Math.min(5000, text.length * 45))
    return () => window.clearTimeout(tm)
  }, [square, text])
  if (!enabled || !square || !text || !shown) return null
  const file = square.charCodeAt(0) - 97
  const rank = Number(square[1]) - 1
  const col = orientation === 'w' ? file : 7 - file
  const row = orientation === 'w' ? 7 - rank : rank
  // above the square, or below it on the top two rows; nudged inward near the sides
  const below = row < 2
  const left = Math.min(Math.max(((col + 0.5) / 8) * 100, 22), 78)
  return (
    <div
      className="pointer-events-none absolute z-30 w-[min(46%,22rem)] -translate-x-1/2"
      style={{ left: `${left}%`, ...(below ? { top: `${((row + 1) / 8) * 100 + 1}%` } : { bottom: `${((8 - row) / 8) * 100 + 1}%` }) }}
      data-testid="board-note"
    >
      <div
        className={`pop rounded-xl px-3 py-2 text-sm font-semibold leading-snug shadow-lg backdrop-blur-sm lg:text-base ${tone === 'theirs' ? 'border border-warn/60 bg-panel/95 text-fg' : 'border border-accent/60 bg-panel/95 text-fg'}`}
      >
        {text}
      </div>
    </div>
  )
}
