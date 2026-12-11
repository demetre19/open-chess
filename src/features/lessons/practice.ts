import { Chess } from 'chess.js'
import { kvGet, kvSet } from '../../db/db'
import { uciOf } from '../../chess/util'
import { LESSONS, type Lesson, type LessonStep } from './lessonData'

/**
 * The memory layer behind every lesson: what to practise, in what order, and when to see it again.
 *
 * An item is one thing to recall — a puzzle, a quiz, or ONE move inside a walk (so practice can
 * drop you into the middle of a line, not always at move one). Every item carries a spaced-
 * repetition schedule: right first time pushes it further out (1 day, 3 days, then by its ease),
 * wrong brings it back tomorrow and counts a lapse. Practice rounds are shuffled and weight what
 * you keep getting wrong; the daily review gathers whatever is due across every lesson.
 */

export interface PracticeItem {
  lessonId: string
  /** the step it comes from */
  src: number
  /** walk moves: the position and the move to find there, and the ply of its note */
  fen?: string
  uci?: string
  ply?: number
  /** exams: replay the whole walk from move one instead of one position */
  whole?: boolean
}

export interface Memory {
  ease: number
  /** days */
  interval: number
  due: number
  reps: number
  lapses: number
}

/** an exam is passed with this share of first-time-right answers */
export const EXAM_PASS = 0.85

const DAY = 24 * 60 * 60 * 1000
const SRS_KEY = 'srs'
const STREAK_KEY = 'learnStreak'

export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]))

/**
 * An item's identity. A walk move is identified by its position, not by the step it was met in:
 * the guided and the recall walk of a line share positions, and a miss in either is the same
 * thing to remember.
 */
export const itemKey = (it: PracticeItem) =>
  it.fen ? `${it.lessonId}|pos|${it.fen}` : `${it.lessonId}|${it.src}${it.whole ? '|whole' : ''}`

/** Every recallable item of a lesson: its puzzles, its quizzes, and each learner move of its walks. */
export function lessonItems(lesson: Lesson): PracticeItem[] {
  const out: PracticeItem[] = []
  const seen = new Set<string>()
  for (const [src, st] of lesson.steps.entries()) {
    if (st.kind === 'puzzle' || st.kind === 'quiz') out.push({ lessonId: lesson.id, src })
    if (st.kind !== 'walk') continue
    const c = new Chess(st.fen)
    for (const [ply, san] of st.line.split(/\s+/).filter(Boolean).entries()) {
      const fen = c.fen()
      const m = c.move(san)
      // the same position appears in the guided and the recall walk: practise it once
      if (m.color !== st.side || seen.has(fen)) continue
      seen.add(fen)
      out.push({ lessonId: lesson.id, src, fen, uci: uciOf(m), ply })
    }
  }
  return out
}

/** The whole walks of a lesson, replayed from move one — "play the variation", for exams. */
export function wholeWalks(lesson: Lesson): PracticeItem[] {
  const seen = new Set<string>()
  const out: PracticeItem[] = []
  for (const [src, st] of lesson.steps.entries()) {
    if (st.kind !== 'walk' || seen.has(st.line)) continue
    seen.add(st.line)
    out.push({ lessonId: lesson.id, src, whole: true })
  }
  return out
}

/** The step an item plays: a walk move becomes a one-move puzzle; a whole walk is asked from memory. */
export function itemStep(it: PracticeItem): LessonStep | undefined {
  const base = LESSON_BY_ID.get(it.lessonId)?.steps[it.src]
  if (!base) return undefined
  if (it.fen && it.uci && base.kind === 'walk') return { kind: 'puzzle', fen: it.fen, text: base.text, moves: [it.uci], why: base.notes?.[it.ply ?? -1] }
  if (it.whole && base.kind === 'walk') return { ...base, mode: 'recall' }
  return base
}

/** Shuffles in place (Fisher–Yates). */
export function shuffle<T>(xs: T[], rand = Math.random): T[] {
  for (let i = xs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[xs[i], xs[j]] = [xs[j], xs[i]]
  }
  return xs
}

/**
 * A practice round for one lesson: every item you got wrong (the ones you keep getting wrong
 * twice), filled up with the rest of the lesson to `size`, shuffled so it is never in lesson
 * order. Repeats are spread apart, never back to back.
 */
export function buildRound(lesson: Lesson, memory: Map<string, Memory>, wrongNow: Set<string>, size = 10, rand = Math.random): PracticeItem[] {
  const all = lessonItems(lesson)
  const weak = all.filter((it) => wrongNow.has(itemKey(it)) || (memory.get(itemKey(it))?.lapses ?? 0) > 0)
  const rest = shuffle(all.filter((it) => !weak.includes(it)), rand)
  const picked = [...weak, ...rest.slice(0, Math.max(0, size - weak.length))]
  const round = shuffle([...picked], rand)
  // repeat offenders come back a second time, at least three items later
  for (const it of weak) {
    if ((memory.get(itemKey(it))?.lapses ?? 0) + (wrongNow.has(itemKey(it)) ? 1 : 0) < 2) continue
    // take it out and place both copies: the first anywhere that leaves room, the second 3+ later
    round.splice(round.indexOf(it), 1)
    const n = round.length
    if (n < 2) {
      round.push(it)
      continue
    }
    const first = Math.floor(rand() * (n - 1))
    round.splice(first, 0, it)
    const second = first + 3 + Math.floor(rand() * (n + 1 - (first + 3) + 1))
    round.splice(Math.min(second, round.length), 0, it)
  }
  return round
}

/** The final exam of a system: a mix from every level plus whole variations from move one. */
export function buildExam(system: string, rand = Math.random, size = 16, walks = 3): PracticeItem[] {
  const lessons = LESSONS.filter((l) => l.system === system)
  const singles = shuffle(lessons.flatMap(lessonItems), rand).slice(0, size)
  const lines = shuffle(lessons.flatMap(wholeWalks), rand).slice(0, walks)
  return shuffle([...singles, ...lines], rand)
}

/** Where a wrong item goes back in: later in the round, never next — so it is recalled, not reflexed. */
export function requeueAt(queueLength: number, rand = Math.random): number {
  if (queueLength <= 1) return queueLength
  return Math.min(queueLength, 2 + Math.floor(rand() * (queueLength - 1)))
}

// --- spaced repetition ---------------------------------------------------------------------

export async function loadMemory(): Promise<Map<string, Memory>> {
  return new Map(Object.entries(await kvGet<Record<string, Memory>>(SRS_KEY, {})))
}

/** SM-2, two grades: right first time, or needed another go. A lapse is due again tomorrow. */
export function schedule(m: Memory | undefined, rightFirstTime: boolean, now = Date.now()): Memory {
  const cur = m ?? { ease: 2.5, interval: 0, due: now, reps: 0, lapses: 0 }
  if (!rightFirstTime) return { ease: Math.max(1.3, cur.ease - 0.2), interval: 1, due: now + DAY, reps: 0, lapses: cur.lapses + 1 }
  const interval = cur.reps === 0 ? 1 : cur.reps === 1 ? 3 : Math.round(cur.interval * cur.ease)
  return { ease: Math.min(3, cur.ease + 0.05), interval, due: now + interval * DAY, reps: cur.reps + 1, lapses: cur.lapses }
}

let gradeChain: Promise<unknown> = Promise.resolve()

/**
 * Grades one answered item and persists it immediately. Sessions used to grade only when the
 * queue emptied, so leaving early — or closing the tab — lost every review already done and
 * the due count never moved. Serialized so rapid answers cannot overwrite each other's save.
 */
export function gradeItem(item: PracticeItem, rightFirstTime: boolean, now = Date.now()): Promise<void> {
  const run = gradeChain.then(async () => {
    const key = itemKey(item)
    const memory = await loadMemory()
    memory.set(key, schedule(memory.get(key), rightFirstTime, now))
    await kvSet(SRS_KEY, Object.fromEntries(pruneMemory(memory)))
  })
  gradeChain = run.catch(() => undefined)
  return run
}

/** Marks items missed during a lesson: due again tomorrow, and weighted in the next round. */
export async function markMissed(items: PracticeItem[], now = Date.now()) {
  if (!items.length) return
  const memory = await loadMemory()
  for (const it of items) memory.set(itemKey(it), schedule(memory.get(itemKey(it)), false, now))
  await kvSet(SRS_KEY, Object.fromEntries(pruneMemory(memory)))
}

/** Everything due for review, most overdue first, as items — only ones that still exist. */
/** The item a memory key points at, or null when the lesson or step no longer exists. */
export function resolveMemoryItem(key: string): PracticeItem | null {
  const [lessonId, second, rest] = key.split('|')
  const lesson = LESSON_BY_ID.get(lessonId)
  if (!lesson) return null
  // a walk position: recover its move (and its step, for the note) from the lesson's walks
  if (second === 'pos') return lessonItems(lesson).find((x) => x.fen === rest) ?? null
  const it: PracticeItem = { lessonId, src: Number(second), whole: rest === 'whole' || undefined }
  return itemStep(it) ? it : null
}

/** How many reviews are actually waiting: due entries that still resolve to a real item. */
export function dueCount(memory: Map<string, Memory>, now = Date.now()): number {
  let n = 0
  for (const [key, m] of memory) if (m.due <= now && resolveMemoryItem(key)) n++
  return n
}

/** Drops stale keys (renamed lessons, edited steps) so they cannot count as due forever. */
export function pruneMemory(memory: Map<string, Memory>): Map<string, Memory> {
  return new Map([...memory].filter(([key]) => resolveMemoryItem(key)))
}

export function dueItems(memory: Map<string, Memory>, now = Date.now(), cap = 20): PracticeItem[] {
  return [...memory]
    .filter(([, m]) => m.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([key]) => resolveMemoryItem(key))
    .filter((x): x is PracticeItem => !!x)
    .slice(0, cap)
}

// --- learning streak -----------------------------------------------------------------------

export interface Streak {
  /** local date of the last day with practice, yyyy-mm-dd */
  last: string
  count: number
  best: number
}

const dayOf = (t: number) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const loadStreak = () => kvGet<Streak>(STREAK_KEY, { last: '', count: 0, best: 0 })

/** The streak as it stands today: a missed day resets it to zero until today's practice. */
export function liveStreak(s: Streak, now = Date.now()): number {
  if (!s.last) return 0
  return s.last === dayOf(now) || s.last === dayOf(now - DAY) ? s.count : 0
}

/** Counts today as a practice day (once). */
export async function touchStreak(now = Date.now()): Promise<Streak> {
  const s = await loadStreak()
  const today = dayOf(now)
  if (s.last === today) return s
  const count = s.last === dayOf(now - DAY) ? s.count + 1 : 1
  const next = { last: today, count, best: Math.max(s.best, count) }
  await kvSet(STREAK_KEY, next)
  return next
}
