/**
 * Arcade-style piece motion, layered over chessground without touching it. The flight itself
 * is a perfectly straight, upright glide — chessground's own — and the speed illusion lives
 * entirely in the landing: the piece's top stays centred on the square while the bottom
 * swings a tiny bit in the direction of travel, like momentum skidding the base forward
 * before it settles. Sideways travel swings the base sideways (a rotation pivoted at the
 * top), vertical travel stretches the base a touch further along the push — the only way a
 * 2d glyph can follow through vertically.
 *
 * Two seams make this safe:
 *  - the swing runs as a web animation whose keyframes embed chessground's own resting
 *    translate, so the position never warps; the moment chessground writes a new position
 *    (a new flight, a grab) the swing is cancelled and the glide owns the piece again
 *  - the pulse rings live in a plain overlay sibling, never inside chessground's own tree
 */

const SWING_ROT = 2.2 // degrees of base sway at full horizontal travel
const SWING_STRETCH = 0.025 // lengthwise follow-through at full vertical travel
const SWING_MS = 240 // one critically damped swing: out fast, back smooth, never a wobble
const MIN_TRAVEL = 8 // px below which a drop never really went anywhere

interface Tracked {
  x0: number
  y0: number
  x: number
  y: number
}

export function attachBoardMotion(host: HTMLElement, fx: HTMLElement): () => void {
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const tracked = new Map<HTMLElement, Tracked>()
  const swings = new Map<HTMLElement, Animation>()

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

  /**
   * The landing follow-through: pivot at the top (transform-origin 50% 0 in styles.css), so
   * the top of the piece stays centred on the square while the base kicks along the travel
   * direction and settles back. One swing, no oscillation — the rotation sign is negative
   * for rightward travel because a clockwise rotation about the top swings the base left.
   */
  function swing(p: HTMLElement, st: Tracked) {
    const dx = st.x - st.x0
    const dy = st.y - st.y0
    const len = Math.hypot(dx, dy)
    if (len < MIN_TRAVEL) return
    const base = p.style.transform.match(/^(translate\([^)]*\))/)
    if (!base) return
    const t = base[1]
    const rot = ((-dx / len) * SWING_ROT).toFixed(2)
    const sy = (1 + (dy / len) * SWING_STRETCH).toFixed(4)
    swings.get(p)?.cancel()
    swings.set(
      p,
      p.animate(
        [
          { transform: `${t} rotate(0deg) scale(1, 1)` },
          { transform: `${t} rotate(${rot}deg) scale(1, ${sy})`, offset: 0.35 },
          { transform: `${t} rotate(0deg) scale(1, 1)` },
        ],
        { duration: SWING_MS, easing: 'ease-out' },
      ),
    )
  }

  /**
   * Positions come off the leading translate() of chessground's own transform string. Only
   * the travel vector matters: where the flight started and where it touched down.
   */
  function onStyleWrite(p: HTMLElement) {
    const raw = p.style.transform
    if (raw.includes('rotate(')) return
    const m = raw.match(/^translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/)
    if (!m) return
    // any real position write means chessground owns the piece again: a swing in progress dies
    if (swings.has(p) && (p.classList.contains('anim') || p.classList.contains('dragging'))) {
      swings.get(p)?.cancel()
      swings.delete(p)
    }
    if (!p.classList.contains('anim') && !p.classList.contains('dragging')) return
    const cx = Number(m[1])
    const cy = Number(m[2])
    const prev = tracked.get(p)
    if (!prev) {
      tracked.set(p, { x0: cx, y0: cy, x: cx, y: cy })
      return
    }
    prev.x = cx
    prev.y = cy
  }

  function settle(p: HTMLElement) {
    const st = tracked.get(p)
    if (!st) return
    tracked.delete(p)
    if (!p.isConnected) return
    swing(p, st)
    // a pulse only where the piece truly travelled: drops that never moved and cancelled drags stay quiet
    if (Math.hypot(st.x - st.x0, st.y - st.y0) >= MIN_TRAVEL) pulse(p)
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
    for (const a of swings.values()) a.cancel()
    swings.clear()
    tracked.clear()
    fx.replaceChildren()
  }
}
