/**
 * Arcade-style piece motion, layered over chessground without touching it: pieces lean into
 * their flight (the harder the move, the stronger the lean) and land on a soft pulse ring,
 * whether the move was clicked, dragged, played by a bot or fired from a premove.
 *
 * Two seams make this safe:
 *  - chessground owns `transform` and writes it every frame; the individual `rotate`/`scale`
 *    css properties compose with it, so tilting never fights the glide
 *  - the pulse rings live in a plain overlay sibling, never inside chessground's own tree
 */

// small enough to read as a lean, never a wobble: a knight's hop peaks near 3 degrees
const MAX_TILT = 3.5
const MIN_DRIFT = 0.07 // px/ms of horizontal drift below which the piece stays upright
const MIN_SPEED = 0.05 // px/ms below which the piece reads as settled

interface Tracked {
  x: number
  y: number
  t: number
  tilt: number
  moved: boolean
}

/**
 * Only horizontal travel can lean in 2d: a piece sliding sideways tilts into the run like a
 * running animal, a purely vertical push stays upright — leaning it sideways would be noise.
 */
function tiltOf(vx: number): number {
  if (Math.abs(vx) < MIN_DRIFT) return 0
  return Math.max(-MAX_TILT, Math.min(MAX_TILT, vx * 4))
}

export function attachBoardMotion(host: HTMLElement, fx: HTMLElement): () => void {
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const tracked = new Map<HTMLElement, Tracked>()
  let raf = 0

  const activePieces = () => host.querySelectorAll<HTMLElement>('piece.anim, piece.dragging')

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

  function frame() {
    const active = new Set(activePieces())
    const now = performance.now()
    for (const p of active) {
      // positions come off chessground's own translate matrix: a bounding box would pick up
      // the very tilt being written and feed it back as velocity, oscillating frame to frame
      const m = getComputedStyle(p).transform.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),\s*([^)]+)\)/)
      if (!m) continue
      const cx = Number(m[1])
      const cy = Number(m[2])
      const prev = tracked.get(p)
      if (!prev) {
        tracked.set(p, { x: cx, y: cy, t: now, tilt: 0, moved: false })
        continue
      }
      const dt = Math.max(now - prev.t, 1)
      const vx = (cx - prev.x) / dt
      const vy = (cy - prev.y) / dt
      const speed = Math.hypot(vx, vy)
      // drags follow the finger: the tilt belongs to chessground's own flights, not the user's hand
      if (!p.classList.contains('dragging')) {
        prev.tilt += (tiltOf(vx) - prev.tilt) * 0.45
        p.style.rotate = `${prev.tilt.toFixed(2)}deg`
      }
      if (speed > MIN_SPEED) prev.moved = true
      prev.x = cx
      prev.y = cy
      prev.t = now
    }
    for (const [p, st] of tracked) {
      if (active.has(p)) continue
      tracked.delete(p)
      p.style.rotate = '0deg'
      // a pulse only where the piece truly travelled: drops that never moved and cancelled drags stay quiet
      if (st.moved && p.isConnected) pulse(p)
    }
    raf = tracked.size || active.size ? requestAnimationFrame(frame) : 0
  }

  function kick() {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  // class flips on pieces are the only signals needed: anim starts and ends, drags start and end
  const observer = new MutationObserver(kick)
  const watch = () => {
    const b = host.querySelector('cg-board')
    if (b) observer.observe(b, { attributes: true, attributeFilter: ['class'], subtree: true })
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
    observer.disconnect()
    if (raf) cancelAnimationFrame(raf)
    for (const p of tracked.keys()) p.style.rotate = ''
    tracked.clear()
    fx.replaceChildren()
  }
}
