import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Chess } from 'chess.js'
import { ArrowBendUpLeft, Eye, Lightbulb, Warning } from '@phosphor-icons/react'
import type { DrawShape } from '@lichess-org/chessground/draw'
import { epd } from '../../chess/util'
import { kvGet, kvSet } from '../../db/db'
import { uciArrow } from '../../board/shapes'
import { Board } from '../../board/Board'
import { Sheet } from '../../ui/kit'
import { localize } from '../../i18n/content'
import type { Lang } from '../../settings'
import { after } from './systems/build'
import { locate, ownerOf, variationsOf, type VariationSpot } from './systems/variations/tree'
import type { VariationNode } from './systems/variations/types'
import { GlossaryText } from '../glossary/GlossaryText'

/**
 * The variation coach: while the learner trains inside one of their systems, it names the
 * variation they are in and teaches it from their chair — what the opponent's choice means for
 * them, their plan, and what to watch for. The tree's shape comes from the system's drill lines;
 * the teaching is authored per branch. It speaks on entering a variation and when the opponent
 * leaves the system, and otherwise stays a quiet one-line chip.
 */

export interface VariationEvent {
  spot: VariationSpot
  /** the position just entered a new variation (or the walk started inside one) */
  entered: boolean
  /** the last move played took the game off the system's lines */
  justLeft: boolean
}

/** Where the game stands in the system's tree and what just changed — pure, for tests. */
export function variationEvent(system: string, fens: string[]): VariationEvent | null {
  const spot = locate(system, fens)
  if (!spot) return null
  const last = fens.length - 1
  const cur = ownerOf(system, fens[last]) ?? null
  const prev = last > 0 ? (ownerOf(system, fens[last - 1]) ?? null) : null
  const entered = spot.state === 'in' && cur !== null && cur !== 'root' && cur !== prev
  const justLeft = spot.state !== 'in' && last - spot.at === 1
  return { spot, entered, justLeft }
}

/** The card opens itself only while a variation is new: first encounters, or straight after a miss reset. */
export function shouldSpeak(entered: boolean, justLeft: boolean, seen: number): boolean {
  if (justLeft) return true
  return entered && seen < 2
}

const seenKey = (system: string) => `variationSeen:${system}`
const loadSeen = (system: string) => kvGet<Record<string, number>>(seenKey(system), {})

/**
 * The seen counts live in memory once loaded: the decision to open the card must be synchronous
 * with the move that caused it. An async read would land as a re-render in the middle of the
 * learner's own move — two clicks with a beat in between — and kill it. The kv copy is for
 * across sessions only; the cache is the truth while the app runs.
 */
const seenCache = new Map<string, Record<string, number>>()
const seenWarmed = new Set<string>()

function warmSeen(system: string) {
  if (seenWarmed.has(system)) return
  seenWarmed.add(system)
  void loadSeen(system).then((all) => {
    // entries counted while the read was in flight win over the stored record
    seenCache.set(system, { ...all, ...(seenCache.get(system) ?? {}) })
  })
}

function noteSeen(system: string, nodeId: string) {
  const cur = { ...(seenCache.get(system) ?? {}) }
  cur[nodeId] = (cur[nodeId] ?? 0) + 1
  seenCache.set(system, cur)
  void kvSet(seenKey(system), cur)
}

/** A drill miss inside the variation: the teaching comes back next time. */
export function resetVariationSeen(system: string, nodeId: string): void {
  const cur = { ...(seenCache.get(system) ?? {}) }
  if (!(nodeId in cur)) return
  delete cur[nodeId]
  seenCache.set(system, cur)
  void kvSet(seenKey(system), cur)
}

function arrowsOf(ucis: string | undefined, brush: string): DrawShape[] {
  return (ucis ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .map((u) => uciArrow(u, brush))
}

const fenOf = (node: VariationNode) => after(node.line)

export interface VariationCoachState {
  ev: VariationEvent
  node: VariationNode | null
  open: boolean
  setOpen: (v: boolean) => void
  showArrows: boolean
  setShowArrows: (v: boolean) => void
  shapes: DrawShape[] | undefined
}

/**
 * Everything a training surface needs to host the coach. `shapes` is merged into the board's
 * shapes: the plan in green, their threat in red, only while the learner asked to see them.
 */
export function useVariationCoach(system: string | null, fens: string[], opts?: { passive?: boolean }): VariationCoachState | null {
  const ev = useMemo(() => (system && fens.length ? variationEvent(system, fens) : null), [system, fens])
  const v = system ? variationsOf(system) : null
  const node = ev?.spot.node ?? null
  const [open, setOpen] = useState(false)
  const [showArrows, setShowArrows] = useState(false)
  useEffect(() => {
    if (system) warmSeen(system)
  }, [system])
  // the card opens in the same render pass as the position that causes it — React applies a state
  // adjustment during render before anything paints, so the board is never disturbed mid-move;
  // an async open would land between the two clicks of the learner's answer and swallow one
  const [handled, setHandled] = useState('')
  const eventKey = ev && fens.length ? `${system}:${epd(fens[fens.length - 1])}` : ''
  if (ev && eventKey && eventKey !== handled) {
    setHandled(eventKey)
    const seen = node ? (seenCache.get(system!)?.[node.id] ?? 0) : 0
    if (!opts?.passive && shouldSpeak(ev.entered, ev.justLeft, seen)) setOpen(true)
  }
  // an entry counts once per arrival at the node's position, never per render; counting is
  // fire-and-forget and has no visual effect, so it may be async
  const counted = useRef('')
  useEffect(() => {
    if (!ev || !system || !node || !ev.entered || opts?.passive) return
    const key = `${system}:${node.id}:${epd(fenOf(node))}`
    if (counted.current === key) return
    counted.current = key
    noteSeen(system, node.id)
  }, [ev, system, node])
  // the arrows belong to the position they were drawn for: a new position clears them
  const fensKey = fens.length ? epd(fens[fens.length - 1]) : ''
  useEffect(() => setShowArrows(false), [fensKey])
  const shapes = useMemo(() => {
    if (!showArrows || !node) return undefined
    return [...arrowsOf(node.planArrows, 'green'), ...arrowsOf(node.watchArrows, 'red')]
  }, [showArrows, node])
  if (!ev || !v) return null
  return { ev, node, open, setOpen, showArrows, setShowArrows, shapes }
}

/**
 * The chip and the card. The chip is one quiet line naming the variation; the card teaches.
 * It opens itself the first times a variation is met and when the opponent leaves the system —
 * after that it waits for a tap, exactly like a coach who only repeats themselves while the idea is new.
 */
export function VariationCoach({ coach, side }: { coach: VariationCoachState; side: 'w' | 'b' }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as Lang
  const { ev, node, open, setOpen, showArrows, setShowArrows } = coach
  const system = ev.spot.system
  const v = variationsOf(system)!
  const [exampleOn, setExampleOn] = useState(false)
  const path = (field: string) => `variations.${system}.${node?.id ?? 'root'}.${field}`
  const text = (l10n: { en: string; es: string }, field: string) => localize(l10n, lang, path(field))
  const rootText = (l10n: { en: string; es: string }, field: string) => localize(l10n, lang, `variations.${system}.root.${field}`)
  // off the system's lines: the card says so once, with the system's general plan — the variation's
  // own plan is stale advice here, its position never came — and once the answer is played the
  // moment has passed and the coach goes quiet again
  const left = ev.spot.state !== 'in'
  if (!node && !left) return null
  if (left && !ev.justLeft) return null
  const label = node && !left ? text(node.name, 'name') : t('variations.outOfBook')
  return (
    <div className="pop" data-testid="variation-coach">
      <button
        className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-accent/30 bg-accent/5 px-3 py-1.5 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        data-testid="variation-chip"
      >
        <Lightbulb size={18} weight="fill" className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1 text-sm font-bold leading-tight text-fg">{label}</span>
        <span className="shrink-0 text-xs font-bold text-accent">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="mt-2 rounded-xl border border-accent/40 bg-panel-2 p-3" data-testid="variation-card">
          {left ? (
            <>
              <p className="text-sm font-extrabold text-warn">{t(ev.spot.state === 'they-left' ? 'variations.outOfBook' : 'variations.youLeft')}</p>
              <p className="mt-1 leading-snug text-fg">
                <GlossaryText text={`${t('variations.stillWorks')} ${rootText(v.root.you, 'you')} ${rootText(v.root.plan, 'plan')}`} />
              </p>
            </>
          ) : node ? (
            <>
              <p className="leading-snug text-fg">
                <GlossaryText text={text(node.you, 'you')} />
              </p>
              <div className="mt-2 rounded-lg bg-accent/10 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-fg-3">{t('variations.yourPlan')}</p>
                  {(node.planArrows || node.watchArrows) && (
                    <button
                      className="btn btn-ghost flex items-center gap-1 px-2 py-1 text-xs font-bold text-accent"
                      onClick={() => setShowArrows(!showArrows)}
                      data-testid="variation-showme"
                    >
                      <Eye size={14} weight="bold" /> {t(showArrows ? 'variations.hideArrows' : 'variations.showMe')}
                    </button>
                  )}
                </div>
                <p className="mt-0.5 font-semibold leading-snug text-fg">
                  <GlossaryText text={text(node.plan, 'plan')} />
                </p>
              </div>
              {node.watch && (
                <p className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-fg-2">
                  <Warning size={16} weight="fill" className="mt-0.5 shrink-0 text-warn" />
                  <span>
                    <GlossaryText text={text(node.watch, 'watch')} />
                  </span>
                </p>
              )}
              {node.example && (
                <button className="btn mt-2 min-h-11 w-full font-bold" onClick={() => setExampleOn(true)} data-testid="variation-example-open">
                  {t('variations.example')}
                </button>
              )}
            </>
          ) : null}
        </div>
      )}
      {node?.example && <ExampleSheet node={node} open={exampleOn} onClose={() => setExampleOn(false)} side={side} lang={lang} system={system} />}
    </div>
  )
}

/** The example continuation, stepped through on a small board while the real position waits underneath. */
function ExampleSheet({ node, open, onClose, side, lang, system }: { node: VariationNode; open: boolean; onClose: () => void; side: 'w' | 'b'; lang: Lang; system: string }) {
  const { t } = useTranslation()
  const start = useMemo(() => fenOf(node), [node])
  const sans = useMemo(() => node.example!.moves.split(/\s+/).filter(Boolean), [node])
  const fens = useMemo(() => {
    const c = new Chess(start)
    const out = [start]
    for (const san of sans) {
      try {
        c.move(san)
        out.push(c.fen())
      } catch {
        break
      }
    }
    return out
  }, [start, sans])
  const [ply, setPly] = useState(0)
  useEffect(() => {
    if (!open) {
      setPly(0)
      return
    }
    // the example plays itself, one idea per beat; the learner just watches
    if (ply >= fens.length - 1) return
    const id = setTimeout(() => setPly((p) => p + 1), 1100)
    return () => clearTimeout(id)
  }, [open, ply, fens.length])
  const caption = localize(node.example!.caption, lang, `variations.${system}.${node.id}.example`)
  return (
    <Sheet open={open} onClose={onClose} label={t('variations.example')}>
      <div className="mx-auto w-full max-w-xs p-4" data-testid="variation-example">
        <Board fen={fens[ply]} orientation={side} movable="none" lastMove={ply > 0 ? lastMove(fens[ply - 1], fens[ply]) : null} />
        <p className="mt-3 text-center leading-snug text-fg">
          <GlossaryText text={caption} />
        </p>
        <div className="mt-3 flex gap-2">
          <button className="btn min-h-11 flex-1 font-bold" onClick={() => setPly(0)}>
            <ArrowBendUpLeft size={18} weight="bold" /> {t('variations.replay')}
          </button>
          <button className="btn btn-primary min-h-11 flex-1 font-bold" onClick={onClose}>
            {t('common.close')}
          </button>
        </div>
      </div>
    </Sheet>
  )
}

/** The from-to of the move connecting two positions, for the small board's highlight. */
function lastMove(before: string, afterFen: string): [string, string] | null {
  try {
    const c = new Chess(before)
    for (const m of c.moves({ verbose: true })) {
      const t = new Chess(before)
      t.move(m)
      if (epd(t.fen()) === epd(afterFen)) return [m.from, m.to]
    }
  } catch {
    /* a broken example is the checker's problem, not the player's */
  }
  return null
}
