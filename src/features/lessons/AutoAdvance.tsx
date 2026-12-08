import { useEffect, useRef } from 'react'

/**
 * How long a right answer stays on screen before moving on: with nothing to read, just long enough
 * to see the move land; otherwise long enough to read the reason (about 30 ms a character), within 2.5–7 s.
 */
export function readDelay(text?: string | null): number {
  if (!text) return 350
  return Math.min(7000, Math.max(2500, 1500 + text.length * 30))
}

/**
 * A right answer moves on by itself — no Next to press. The thin bar shows the time left to read
 * the reason; tapping Next still goes at once. `active` false (a wrong answer, a concept to read)
 * means it waits.
 */
export function useAutoAdvance(active: boolean, ms: number, go: () => void, key: unknown) {
  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => {
    if (!active) return
    const tm = window.setTimeout(() => goRef.current(), ms)
    return () => window.clearTimeout(tm)
  }, [active, ms, key])
}

export function AutoAdvanceBar({ ms, runKey }: { ms: number; runKey: unknown }) {
  return (
    <div className="mt-2 h-1 overflow-hidden rounded-full bg-raise" aria-hidden data-testid="auto-advance">
      <div key={String(runKey)} className="h-full rounded-full bg-accent" style={{ animation: `auto-advance ${ms}ms linear forwards` }} />
    </div>
  )
}
