import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { MagnifyingGlassPlus, X } from '@phosphor-icons/react'

const MAX = 4

/**
 * A thumbnail that opens full screen on tap or click. The enlarged view zooms by pinching
 * (two fingers), double-tapping, or the mouse wheel, and pans by dragging once zoomed.
 * `large` renders the enlarged content; it fills the viewport's shorter side.
 */
export function Zoomable({ children, large, label, className = '' }: { children: ReactNode; large: ReactNode; label: string; className?: string }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={`group relative block cursor-zoom-in ${className}`} onClick={() => setOpen(true)} aria-label={t('common.enlarge', { what: label })} data-testid="zoomable">
        {children}
        <span className="absolute bottom-1 right-1 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white opacity-90 group-hover:opacity-100">
          <MagnifyingGlassPlus size={16} weight="bold" />
        </span>
      </button>
      {open && <Lightbox onClose={() => setOpen(false)} label={label}>{large}</Lightbox>}
    </>
  )
}

function Lightbox({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  const { t } = useTranslation()
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<{ dist: number; scale: number; mid: { x: number; y: number }; x: number; y: number } | null>(null)
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null)
  const lastTap = useRef(0)

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    // the page underneath stays put while the picture is open
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const clamp = (s: number) => Math.min(MAX, Math.max(1, s))
  const settle = (v: { scale: number; x: number; y: number }) => (v.scale <= 1.01 ? { scale: 1, x: 0, y: 0 } : v)

  const onDown = (e: React.PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      gesture.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: view.scale, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, x: view.x, y: view.y }
      drag.current = null
    } else if (pointers.current.size === 1) {
      drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }
      const now = Date.now()
      if (now - lastTap.current < 300) {
        // double tap: 2.5× on the tapped spot, or back to fit
        setView(view.scale > 1 ? { scale: 1, x: 0, y: 0 } : zoomAt(e.clientX, e.clientY, 2.5, view))
        drag.current = null
      }
      lastTap.current = now
    }
  }
  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (g && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()]
      const scale = clamp((g.scale * Math.hypot(a.x - b.x, a.y - b.y)) / g.dist)
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      // keep the point under the fingers under the fingers
      const k = scale / g.scale
      setView({ scale, x: mid.x - cx() - (g.mid.x - cx() - g.x) * k, y: mid.y - cy() - (g.mid.y - cy() - g.y) * k })
    } else if (drag.current && view.scale > 1) {
      setView((v) => ({ ...v, x: drag.current!.vx + e.clientX - drag.current!.x, y: drag.current!.vy + e.clientY - drag.current!.y }))
    }
  }
  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) gesture.current = null
    if (!pointers.current.size) {
      drag.current = null
      setView(settle)
    }
  }
  const onWheel = (e: React.WheelEvent) => setView((v) => settle(zoomAt(e.clientX, e.clientY, clamp(v.scale * Math.exp(-e.deltaY / 300)) / v.scale, v)))

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85" role="dialog" aria-modal="true" aria-label={label} data-testid="lightbox" onClick={(e) => e.target === e.currentTarget && view.scale === 1 && onClose()}>
      <button className="absolute right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" onClick={onClose} aria-label={t('common.close')} data-testid="lightbox-close">
        <X size={26} weight="bold" />
      </button>
      <div
        className="touch-none select-none"
        style={{ width: 'min(96vw, 92vh)', transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, transformOrigin: 'center', transition: pointers.current.size ? 'none' : 'transform 120ms ease-out' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onWheel={onWheel}
        data-testid="lightbox-content"
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

const cx = () => window.innerWidth / 2
const cy = () => window.innerHeight / 2

/** zoom by `factor` keeping the screen point (px, py) fixed */
function zoomAt(px: number, py: number, factor: number, v: { scale: number; x: number; y: number }) {
  const scale = Math.min(MAX, Math.max(1, v.scale * factor))
  const k = scale / v.scale
  return { scale, x: px - cx() - (px - cx() - v.x) * k, y: py - cy() - (py - cy() - v.y) * k }
}
