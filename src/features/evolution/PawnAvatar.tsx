import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Brain, Crown, Flame, GraduationCap, Medal, Shield, Star, Sword } from '@phosphor-icons/react'
import { GEAR, STAGE_GLYPHS, stagePiece, type GearIconKey, type StyleId } from './evolution'

export const GEAR_ICON: Record<GearIconKey, typeof Sword> = {
  sword: Sword,
  crown: Crown,
  shield: Shield,
  flame: Flame,
  medal: Medal,
  brain: Brain,
  cap: GraduationCap,
  star: Star,
}

const SLOTS = [
  { top: 2, right: 2 },
  { top: 2, left: 2 },
  { bottom: 2, right: 2 },
] as const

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
 * Your learning piece rendered from the character sheets (public/pawn/<style>/): drag or tap
 * to spin through front / three-quarter / side / back frames on its pedestal. The Golden
 * Pawn is the pawn sprite under a gold filter. Falls back to the piece glyph if a sprite
 * fails to load.
 */
export function PawnAvatar({
  stage,
  styleId,
  gear,
  glow,
  height = 220,
}: {
  stage: number
  styleId: StyleId
  gear: string[]
  glow: string
  height?: number
}) {
  const { t } = useTranslation()
  const [frame, setFrame] = useState(0)
  const [broken, setBroken] = useState(false)
  const drag = useRef<{ x: number; base: number; moved: boolean } | null>(null)
  const shown = GEAR.filter((g) => gear.includes(g.id)).slice(0, 3)
  const piece = stagePiece(stage)
  const f = FRAMES[mod(frame)]
  const src = `${import.meta.env.BASE_URL}pawn/${styleId}/${piece}-${f.view}.webp`
  const gold = stage >= 6
  useEffect(() => setBroken(false), [src])
  const turn = (delta: number) => setFrame((v) => mod(v + delta))
  return (
    <span
      className="relative grid touch-none place-items-center select-none"
      style={{ height, cursor: 'grab', minWidth: height * 0.7 }}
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
      <span className="absolute rounded-full" style={{ width: height * 0.66, height: height * 0.66, background: glow, opacity: 0.16 }} aria-hidden="true" />
      <span
        className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          width: height * 0.74,
          height: height * 0.15,
          background: 'radial-gradient(ellipse at 50% 35%, #3d434f, #22262f 75%)',
          border: '1.5px solid #4a515f',
        }}
        aria-hidden="true"
      />
      {broken ? (
        <span className="relative z-[1] leading-none" style={{ fontSize: height * 0.62, color: glow }}>
          {STAGE_GLYPHS[stage] ?? STAGE_GLYPHS[0]}
        </span>
      ) : (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setBroken(true)}
          className="relative z-[1]"
          style={{
            height: height * 0.94,
            transform: f.flip ? 'scaleX(-1)' : undefined,
            filter: `${gold ? 'sepia(1) saturate(2.4) hue-rotate(6deg) brightness(1.03) ' : 'contrast(1.05) saturate(1.07) '}drop-shadow(0 12px 10px rgba(0,0,0,0.55))`,
          }}
        />
      )}
      {shown.map((g, i) => {
        const Icon = GEAR_ICON[g.icon]
        return (
          <Icon
            key={g.id}
            size={Math.round(height * 0.15)}
            weight="fill"
            className="absolute z-[2] text-[var(--warn,#c9a227)] drop-shadow"
            style={SLOTS[i]}
            aria-hidden="true"
          />
        )
      })}
    </span>
  )
}
