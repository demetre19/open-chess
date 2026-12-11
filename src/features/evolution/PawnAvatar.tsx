import { Brain, Crown, Flame, GraduationCap, Medal, Shield, Star, Sword } from '@phosphor-icons/react'
import { GEAR, STAGE_GLYPHS, type GearIconKey } from './evolution'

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
  { top: -2, right: -2 },
  { top: -2, left: -2 },
  { bottom: -2, right: -2 },
] as const

/**
 * Your learning piece at its current evolution. Placeholder art (glyph + gear badges) —
 * designed to be swapped for the commissioned visuals without touching callers.
 */
export function PawnAvatar({ stage, color, gear, size = 72 }: { stage: number; color: string; gear: string[]; size?: number }) {
  const shown = GEAR.filter((g) => gear.includes(g.id)).slice(0, 3)
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} aria-hidden="true">
      <span className="select-none leading-none" style={{ fontSize: size * 0.74, color }}>
        {STAGE_GLYPHS[stage] ?? STAGE_GLYPHS[0]}
      </span>
      {shown.map((g, i) => {
        const Icon = GEAR_ICON[g.icon]
        return (
          <Icon
            key={g.id}
            size={Math.round(size * 0.3)}
            weight="fill"
            className="absolute text-[var(--warn,#c9a227)] drop-shadow"
            style={SLOTS[i]}
          />
        )
      })}
    </span>
  )
}
