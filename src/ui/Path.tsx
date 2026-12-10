import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/**
 * The gamified learning road, shared by every surface that teaches (the endgame path pioneered
 * it): nodes wind down one ordered road, joined by a continuous curved line so the order reads at
 * a glance; sealed nodes say exactly what opens them. The road orders first exposure; it never
 * cages free practice on anything already open.
 */
export type PathState = 'mastered' | 'frontier' | 'open' | 'locked'

/** Zigzag offsets of the snake: the eye walks down the road instead of scanning a shelf. */
export const PATH_ZIGZAG = ['justify-start pl-2', 'justify-center', 'justify-end pr-2', 'justify-center'] as const

type Pt = [number, number]

/**
 * One S-curve between two medallion centres: vertical tangents at both ends, so the line enters
 * every node straight from above and leaves straight down — the winding road of the curriculum.
 */
function segment(a: Pt, b: Pt): string {
  const mid = (b[1] - a[1]) / 2
  return `M ${a[0]} ${a[1]} C ${a[0]} ${a[1] + mid}, ${b[0]} ${b[1] - mid}, ${b[0]} ${b[1]}`
}

/**
 * The road itself: an ordered list whose medallions (anything carrying data-road-node inside)
 * are joined by a measured SVG curve behind the cards. `lit[i]` paints the segment leaving node
 * i in accent once that node has been passed — the road fills in as you walk it. Measurement is
 * live (ResizeObserver + window resize), so winding positions are never guessed from layout math.
 */
export function Road({ lit, className, children }: { lit: boolean[]; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null)
  const [pts, setPts] = useState<Pt[]>([])
  const [box, setBox] = useState<[number, number]>([0, 0])
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current
      if (!el) return
      const host = el.getBoundingClientRect()
      const next: Pt[] = []
      el.querySelectorAll('[data-road-node]').forEach((n) => {
        const r = n.getBoundingClientRect()
        next.push([r.left - host.left + r.width / 2, r.top - host.top + r.height / 2])
      })
      setPts((cur) => (cur.length === next.length && cur.every((p, i) => Math.abs(p[0] - next[i][0]) < 0.5 && Math.abs(p[1] - next[i][1]) < 0.5) ? cur : next))
      setBox((cur) => (Math.abs(cur[0] - host.width) < 0.5 && Math.abs(cur[1] - host.height) < 0.5 ? cur : [host.width, host.height]))
    }
    measure()
    const el = ref.current
    const ro = new ResizeObserver(measure)
    if (el) ro.observe(el)
    const mo = new MutationObserver(measure)
    if (el) mo.observe(el, { childList: true, subtree: true, attributes: true })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])
  return (
    <ol ref={ref} className={`relative ${className ?? ''}`}>
      {pts.length > 1 && (
        <svg aria-hidden className="pointer-events-none absolute inset-0" width={box[0]} height={box[1]} viewBox={`0 0 ${box[0]} ${box[1]}`} fill="none">
          {pts.slice(1).map((b, i) => (
            <path key={i} d={segment(pts[i], b)} strokeWidth="3" strokeLinecap="round" className={lit[i] ? 'stroke-accent/60' : 'stroke-line-strong'} />
          ))}
        </svg>
      )}
      {children}
    </ol>
  )
}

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
      data-road-node
      className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 transition-all ${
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
