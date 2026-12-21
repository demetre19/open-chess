/**
 * Arcade-style piece motion, layered over chessground without touching it. The geometry is
 * base-anchored on purpose: transform-origin sits at the piece's bottom centre, so the base
 * never leaves chessground's perfectly straight glide path while the top leans into the run
 * and the piece stretches a touch along its direction of travel — sideways slides lean,
 * straight pushes stretch taller, diagonals do both.
 *
 * Two seams make this safe:
 *  - chessground owns `transform` and rewrites it every frame. The tilt is composed INTO that
 *    very string — `translate(x, y) rotate(t) scale(sx, sy)` — never into the individual
 *    `rotate`/`scale` css properties: those multiply chessground's translation vector itself
 *    (spec order puts `transform` innermost), which bends the piece off its straight line.
 *    Inside one transform list the translation stays outermost and perfectly straight, while
 *    rotate/scale pivot the glyph about its base. Composition happens in a mutation observer
 *    on the style attribute — a microtask right after chessground's own write, inside the
 *    same frame, so the two never fight and no frame ever renders without the lean.
 *  - the pulse rings live in a plain overlay sibling, never inside chessground's own tree
 */

// small enough to read as a lean, never a wobble: a knight's hop peaks under 2 degrees
const MAX_TILT = 2.5
const MIN_DRIFT = 0.07 // px/ms of horizontal drift below which the piece does not lean
const MAX_STRETCH = 0.035 // 3.5% lengthwise give at full speed, anchored at the base
const MIN_SPEED = 0.05 // px/ms below which the piece reads as settled

interface Tracked {
  x: number
  y: number
  t: number
  tilt: number
  sx: number
  sy: number
  moved: boolean
}

/**
 * Only horizontal travel can lean in 2d: a piece sliding sideways tilts into the run like a
 * running animal, a purely vertical push stays upright — leaning it sideways would be noise.
 */
function tiltOf(vx: number): number {
  if (Math.abs(vx) < MIN_DRIFT) return 0
  return Math.max(-MAX_TILT, Math.min(MAX_TILT, vx * 3))
}

/** Cartoon stretch along the direction of travel: speed along an axis lengthens the piece on it. */
function stretchOf(v: number): number {
  return 1 + Math.min(MAX_STRETCH, Math.abs(v) * 0.022)
}

export function attachBoardMotion(host: HTMLElement, fx: HTMLElement): () => void {
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const tracked = new Map<HTMLElement, Tracked>()

  function pulse(p: HTMLElement) {
    const pr = p.getBoundingClientRect()
    const lr = fx.getBoundingClientRect()
    if (!pr.width) return
    const ring = document.createElement('div')
    ring.className = 'move-fx-ring'
    const board = host.querySelector('cg-board')?.getBoundingClientRect()
    if (board) {
      const sq = board.width / 8
      const col = Math.floor((pr.left + pr.width / 2 - board.left) / sq)
      const rowUp = 7 - Math.floor((pr.top + pr.height / 2 - board.top) / sq)
      ring.classList.add((col + rowUp) % 2 === 0 ? 'on-dark' : 'on-light')
    }
    ring.style.width = `${pr.width}px`
    ring.style.height = `${pr.height}px`
    ring.style.left = `${pr.left - lr.left}px`
    ring.style.top = `${pr.top - lr.top}px`
    ring.addEventListener('animationend', () => ring.remove(), { once: true })
    fx.appendChild(ring)
    // the ring is decorative: if the event never fires it still must not pile up
    setTimeout(() => ring.remove(), 600)
  }

  /** Settling strips the compose back to chessground's own translate — blanking the transform
   *  instead would teleport the piece, since the translate IS its position. */
  function strip(p: HTMLElement) {
    const rest = p.style.transform.match(/^(translate\([^)]*\))/)
    if (rest) p.style.transform = rest[1]
  }

  /**
   * Runs on every chessground transform write, in the same frame. Positions come off the
   * leading translate() of the string: exact chessground values even after composition, and
   * immune to the feedback a bounding box or computed matrix would pick up from the tilt.
   */
  function onStyleWrite(p: HTMLElement) {
    const raw = p.style.transform
    // our own compose echoes back through the observer; chessground never writes rotate
    if (raw.includes('rotate(')) return
    const m = raw.match(/^translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/)
    if (!m) return
    const animating = p.classList.contains('anim')
    const dragging = p.classList.contains('dragging')
    if (!animating && !dragging) return
    const cx = Number(m[1])
    const cy = Number(m[2])
    const now = performance.now()
    const prev = tracked.get(p)
    if (!prev) {
      tracked.set(p, { x: cx, y: cy, t: now, tilt: 0, sx: 1, sy: 1, moved: false })
      return
    }
    const dt = Math.max(now - prev.t, 1)
    const vx = (cx - prev.x) / dt
    const vy = (cy - prev.y) / dt
    if (Math.hypot(vx, vy) > MIN_SPEED) prev.moved = true
    prev.x = cx
    prev.y = cy
    prev.t = now
    // drags follow the finger: the lean belongs to chessground's own flights, not the user's hand
    if (!animating || dragging) return
    prev.tilt += (tiltOf(vx) - prev.tilt) * 0.45
    prev.sx += (stretchOf(vx) - prev.sx) * 0.45
    prev.sy += (stretchOf(vy) - prev.sy) * 0.45
    p.style.transform = `${m[0]} rotate(${prev.tilt.toFixed(2)}deg) scale(${prev.sx.toFixed(4)}, ${prev.sy.toFixed(4)})`
  }

  function settle(p: HTMLElement) {
    const st = tracked.get(p)
    if (!st) return
    tracked.delete(p)
    strip(p)
    // a pulse only where the piece truly travelled: drops that never moved and cancelled drags stay quiet
    if (st.moved && p.isConnected) pulse(p)
  }

  const styleObs = new MutationObserver((recs) => {
    const pieces = new Set<HTMLElement>()
    for (const r of recs) {
      const el = r.target as HTMLElement
      if (el.tagName === 'PIECE') pieces.add(el)
    }
    for (const p of pieces) onStyleWrite(p)
  })
  const classObs = new MutationObserver((recs) => {
    for (const r of recs) {
      const p = r.target as HTMLElement
      if (p.tagName !== 'PIECE') continue
      if (!p.classList.contains('anim') && !p.classList.contains('dragging')) settle(p)
    }
  })
  const watch = () => {
    const b = host.querySelector('cg-board')
    if (b) {
      styleObs.observe(b, { attributes: true, attributeFilter: ['style'], subtree: true })
      classObs.observe(b, { attributes: true, attributeFilter: ['class'], subtree: true })
    }
    return b
  }
  if (!watch()) {
    // chessground mounts asynchronously on the first pass; observe once it exists
    const boot = new MutationObserver(() => {
      if (watch()) boot.disconnect()
    })
    boot.observe(host, { childList: true, subtree: true })
  }

  return () => {
    styleObs.disconnect()
    classObs.disconnect()
    for (const p of tracked.keys()) strip(p)
    tracked.clear()
    fx.replaceChildren()
  }
}
