/**
 * The personalised training journey: today's ordered next steps, worked out from the
 * player's own state — the streak at risk first (it dies tonight), then the daily
 * puzzle, due reviews, the weakest theme from their own games, the tactics path's
 * next theme, the endgame frontier, an unfinished lesson and the sprint best to beat.
 * Pure: the screen feeds it plain facts, so the ordering is unit-tested with no database.
 */
export type JourneyKind = 'streak' | 'daily' | 'reviews' | 'weak' | 'theme' | 'endgame' | 'lesson' | 'rush' | 'play'

export interface JourneyStep {
  kind: JourneyKind
  to: string
  /** streak length, mistakes found, cards due — whatever the step's caption needs */
  count?: number
  theme?: string
  patternId?: string
  lessonId?: string
  best?: number
}

export interface JourneyInput {
  streak: number
  /** any goal activity today (a solve, a game, a card): the streak is safe once true */
  trainedToday: boolean
  /** null while the daily puzzle has not loaded yet: the step shows until we know better */
  dailyDone: boolean | null
  dueReviews: number
  /** worst theme from the weakness profile; null without reviewed games to judge from */
  weakTheme: string | null
  weakCount: number
  /** the curriculum theme the tactics path points at next; null when it is maxed out */
  nextThemeId: string | null
  endgamePatternId: string | null
  lessonInProgress: string | null
  rushBest3: number
}

/** At most five steps: a journey you can finish today, not a second inbox. */
export const JOURNEY_MAX_STEPS = 5

export function buildJourney(input: JourneyInput): JourneyStep[] {
  const steps: JourneyStep[] = []
  if (input.streak > 0 && !input.trainedToday) steps.push({ kind: 'streak', to: '/puzzles/rated', count: input.streak })
  if (input.dailyDone !== true) steps.push({ kind: 'daily', to: '/puzzles/daily' })
  if (input.dueReviews > 0) steps.push({ kind: 'reviews', to: '/practice/review', count: input.dueReviews })
  if (input.weakTheme) steps.push({ kind: 'weak', to: `/puzzles/rated?theme=${input.weakTheme}`, theme: input.weakTheme, count: input.weakCount })
  // the weak-spot step already walks this theme when it is also the path's next one
  if (input.nextThemeId && input.nextThemeId !== input.weakTheme) steps.push({ kind: 'theme', to: `/puzzles/rated?theme=${input.nextThemeId}`, theme: input.nextThemeId })
  if (input.endgamePatternId) steps.push({ kind: 'endgame', to: `/endgames/train/${input.endgamePatternId}`, patternId: input.endgamePatternId })
  if (input.lessonInProgress) steps.push({ kind: 'lesson', to: `/lessons/${input.lessonInProgress}`, lessonId: input.lessonInProgress })
  if (input.rushBest3 > 0) steps.push({ kind: 'rush', to: '/puzzles/rush/3', best: input.rushBest3 })
  const out = steps.slice(0, JOURNEY_MAX_STEPS)
  // a finished everything still gets a next thing to do
  if (!out.length) out.push({ kind: 'play', to: '/play' })
  return out
}
