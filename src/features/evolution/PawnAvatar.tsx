import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GOLDEN_ART_STYLES, STAGE_GLYPHS, stagePiece, type StyleId } from './evolution'

/** Turnaround frames in rotation order; the return half reuses side/three-quarter flipped. */
const FRAMES = [
  { view: 'front', flip: false },
  { view: '34', flip: false },
  { view: 'side', flip: false },
  { view: 'back', flip: false },
  { view: 'side', flip: true },
  { view: '34', flip: true },
] as const

const mod = (n: number) => ((n % FRAMES.length) + FRAMES.length) % FRAMES.length

/**
 * Your learning piece rendered from the character sheets (public/pawn/<style>/): the sprite
 * fills its square box whole (object-fit contain, never cropped). Drag or tap to spin
 * through front / three-quarter / side / back frames. The Golden Pawn is the pawn sprite
 * under a gold filter. Falls back to the piece glyph if a sprite fails to load.
 */
export function PawnAvatar({ stage, styleId, height = 172 }: { stage: number; styleId: StyleId; height?: number }) {
  const { t } = useTranslation()
  const [frame, setFrame] = useState(0)
  const [broken, setBroken] = useState(false)
  const drag = useRef<{ x: number; base: number; moved: boolean } | null>(null)
  const piece = stagePiece(stage)
  const f = FRAMES[mod(frame)]
  const gold = stage >= 6
  const realGold = gold && GOLDEN_ART_STYLES.includes(styleId)
  const stem = realGold ? 'golden' : piece
  const src = `${import.meta.env.BASE_URL}pawn/${styleId}/${stem}-${f.view}.webp?v=2`
  useEffect(() => setBroken(false), [src])
  const turn = (delta: number) => setFrame((v) => mod(v + delta))
  return (
    <span
      className="relative grid touch-none place-items-center select-none"
      style={{ height, width: height, cursor: 'grab' }}
      role="button"
      tabIndex={0}
      aria-label={t('evolution.rotateHint')}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, base: frame, moved: false }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d) return
        const dx = e.clientX - d.x
        if (Math.abs(dx) > 6) d.moved = true
        setFrame(mod(d.base + Math.round(dx / 56)))
      }}
      onPointerUp={() => {
        const d = drag.current
        drag.current = null
        if (d && !d.moved) turn(1)
      }}
      onPointerCancel={() => {
        drag.current = null
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') turn(1)
        if (e.key === 'ArrowLeft') turn(-1)
      }}
    >
      {broken ? (
        <span className="leading-none" style={{ fontSize: height * 0.62 }}>
          {STAGE_GLYPHS[stage] ?? STAGE_GLYPHS[0]}
        </span>
      ) : (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setBroken(true)}
          className="absolute inset-0"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: f.flip ? 'scaleX(-1)' : undefined,
            filter: `${gold && !realGold ? 'sepia(1) saturate(2.4) hue-rotate(6deg) brightness(1.03) ' : 'contrast(1.05) saturate(1.07) '}drop-shadow(0 12px 10px rgba(0,0,0,0.35))`,
          }}
        />
      )}
    </span>
  )
}
