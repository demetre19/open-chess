import type { ReactNode } from 'react'

/**
 * The gamified learning road, shared by every surface that teaches (the endgame path pioneered
 * it): zigzag nodes down one ordered road, mastery dots, a glowing frontier, sealed nodes that
 * say exactly what opens them. The road orders first exposure; it never cages free practice on
 * anything already open.
 */
export type PathState = 'mastered' | 'frontier' | 'open' | 'locked'

/** Zigzag offsets of the snake: the eye walks down the road instead of scanning a shelf. */
export const PATH_ZIGZAG = ['justify-start pl-2', 'justify-center', 'justify-end pr-2', 'justify-center'] as const

/**
 * Node states for an ordered road. A node is mastered when its own bar is met; it opens when
 * every node before it has been passed at least once; the first not-yet-mastered open node is
 * the frontier ("start here"). Passed/mastered are supplied by the surface (belt ≥ 1 / belt ≥ 3
 * for endgames, ≥1 level / all levels for systems, done for lessons).
 */
export function pathStates(items: { passed: boolean; mastered: boolean }[]): PathState[] {
  const frontierIdx = items.findIndex((i) => !i.mastered)
  return items.map((item, i) => {
    if (item.mastered) return 'mastered'
    if (items.slice(0, i).some((p) => !p.passed)) return 'locked'
    return i === frontierIdx ? 'frontier' : 'open'
  })
}

/** Progress pips: `filled` of `total` lit — the road's at-a-glance completion read. */
export function PathDots({ filled, total, label }: { filled: number; total: number; label: string }) {
  return (
    <span className="flex items-center gap-1" aria-label={label} title={label}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i < filled ? 'bg-accent' : 'bg-fg-3/30'}`} />
      ))}
    </span>
  )
}

/** The road's medal circle: accent wash when mastered, a glowing ring at the frontier, dimmed when sealed. */
export function NodeCircle({ state, children }: { state: PathState; children: ReactNode }) {
  return (
    <span
      className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 transition-all ${
        state === 'mastered'
          ? 'border-accent bg-accent/15'
          : state === 'frontier'
            ? 'pop border-accent bg-panel shadow-[0_0_0_4px] shadow-accent/20'
            : state === 'locked'
              ? 'border-line bg-panel-2'
              : 'border-line-strong bg-panel'
      }`}
    >
      {children}
    </span>
  )
}
