import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Eye, EyeSlash, Fire, Star } from '@phosphor-icons/react'
import type { Key } from '@lichess-org/chessground/types'
import { kvGet, kvSet } from '../../db/db'
import { dayStreak, recordDay, todayKey } from './arcade'

/**
 * Shared arcade chrome for the gym's two drills: the on-board answer flashes, the floating
 * coordinates eye, the level picker, the streak flame, and the day-in-a-row bookkeeping.
 * Everything visual is geometric percent positioning over the square board, so it scales
 * exactly with the board at every screen size.
 */

export interface Flash {
  sq: Key
  kind: 'right' | 'wrong' | 'correct'
  id: number
}

let flashSeq = 0
export function nextFlashId(): number {
  return ++flashSeq
}

const FILES = 'abcdefgh'

/** percent box of one square for the given orientation — the same math the tap input uses */
export function squareBox(sq: string, orientation: 'white' | 'black'): { left: string; top: string } {
  const file = FILES.indexOf(sq[0])
  const rank = sq.charCodeAt(1) - 49 // '1' → 0
  const x = orientation === 'white' ? file : 7 - file
  const y = orientation === 'white' ? 7 - rank : rank
  return { left: `${x * 12.5}%`, top: `${y * 12.5}%` }
}

/**
 * green for the right answer, red for the wrong tap, gold pulse where the correct square was —
 * and the square's name inside every one of them. Always enforcing visually, always teaching:
 * a wrong tap tells you what you actually hit, the correction tells you where the answer lives.
 */
export function FlashLayer({ flashes, orientation }: { flashes: Flash[]; orientation: 'white' | 'black' }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {flashes.map((f) => (
        <div key={f.id} className={`sq-flash sq-flash-${f.kind}`} style={{ position: 'absolute', width: '12.5%', height: '12.5%', ...squareBox(f.sq, orientation) }}>
          <span>{f.sq}</span>
        </div>
      ))}
    </div>
  )
}

/** push a flash and schedule its cleanup — caller keeps the array in state */
export function pushFlash(set: React.Dispatch<React.SetStateAction<Flash[]>>, sq: Key, kind: Flash['kind'], ms = 650) {
  const id = nextFlashId()
  set((fs) => [...fs, { sq, kind, id }])
  window.setTimeout(() => set((fs) => fs.filter((f) => f.id !== id)), ms)
}

/** the floating eye: coordinates on/off, live on the board, persisted per drill */
export function EyeToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  const { t } = useTranslation()
  return (
    <button
      className="absolute right-1.5 top-1.5 z-20 grid h-10 w-10 place-items-center rounded-full border border-line bg-panel/80 text-fg-2 shadow backdrop-blur-[2px] transition-colors hover:text-fg"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        onChange(!on)
      }}
      aria-label={t('notation.coords')}
      title={t('notation.coords')}
      data-testid="coords-eye"
    >
      {on ? <Eye size={20} weight="bold" /> : <EyeSlash size={20} weight="bold" />}
    </button>
  )
}

/** level chips with mastery stars — every level is open, the stars mark the path already beaten */
export function LevelPicker<T extends { level: number; masteryAt: number }>({
  levels,
  names,
  current,
  bests,
  onPick,
}: {
  levels: T[]
  names: (level: number) => string
  current: number
  bests: Record<number, number>
  onPick: (level: number) => void
}) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-wrap gap-1.5" data-testid="level-picker">
      {levels.map((l) => {
        const mastered = (bests[l.level] ?? 0) >= l.masteryAt
        const active = l.level === current
        return (
          <button
            key={l.level}
            onClick={() => onPick(l.level)}
            className={`flex items-center gap-1 rounded-ui border px-2.5 py-1.5 text-xs font-extrabold transition-colors ${
              active ? 'border-accent bg-accent/15 text-accent' : 'border-line bg-raise text-fg-2 hover:text-fg'
            }`}
            title={mastered ? t('notation.level.mastered') : t('notation.level.masterAt', { count: l.masteryAt })}
            data-testid={`level-${l.level}`}
          >
            {mastered && <Star size={12} weight="fill" className="text-warn" />}
            {l.level} · {names(l.level)}
            {bests[l.level] > 0 && <span className="tabular text-fg-3">{bests[l.level]}</span>}
          </button>
        )
      })}
    </div>
  )
}

/** the in-round streak flame — visible only once it means something */
export function StreakFlame({ streak, suffix = '' }: { streak: number; suffix?: string }) {
  if (streak < 2) return null
  return (
    <span key={streak} className={`pop flex items-center gap-1 font-extrabold ${streak >= 10 ? 'text-error' : streak >= 5 ? 'text-warn' : 'text-fg-2'}`} data-testid={`streak-flame${suffix}`}>
      <Fire size={streak >= 5 ? 22 : 18} weight="fill" />
      <span className="tabular text-lg">{streak}</span>
    </span>
  )
}

/** days-in-a-row bookkeeping: record today's visit, return the running streak */
export async function touchGymDays(): Promise<{ streak: number; days: number }> {
  const days = await kvGet<string[]>('gymDays', [])
  const next = recordDay(days, todayKey())
  if (next !== days) await kvSet('gymDays', next)
  return { streak: dayStreak(next), days: next.length }
}


/** preference hook: persisted boolean kv toggle */
export function useKvBool(key: string, initial: boolean): [boolean, (v: boolean) => void] {
  const [val, setVal] = useState(initial)
  useEffect(() => {
    void kvGet<boolean>(key, initial).then(setVal)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return [
    val,
    (v: boolean) => {
      setVal(v)
      void kvSet(key, v)
    },
  ]
}

/**
 * chessground renders coordinates only when the board is first built — they cannot be
 * toggled through the api. So the gym boards are always built with them and visibility
 * is this class: the only reliable on/off switch there is.
 */
export function applyCoords(el: HTMLElement | null, visible: boolean) {
  el?.classList.toggle('cg-no-coords', !visible)
}

/** the round countdown, shared by both drills: begin(ms) arms it, timeUp fires once at zero */
export function useRoundClock(phase: 'idle' | 'running' | 'done', onTimeUp: () => void) {
  const endAt = useRef(0)
  const [msLeft, setMsLeft] = useState(0)
  const cb = useRef(onTimeUp)
  cb.current = onTimeUp
  useEffect(() => {
    if (phase !== 'running') return
    const iv = window.setInterval(() => {
      const left = Math.max(0, endAt.current - performance.now())
      setMsLeft(left)
      if (left > 0) return
      window.clearInterval(iv)
      cb.current()
    }, 100)
    return () => window.clearInterval(iv)
  }, [phase])
  return {
    msLeft,
    begin: (ms: number) => {
      endAt.current = performance.now() + ms
      setMsLeft(ms)
    },
  }
}
