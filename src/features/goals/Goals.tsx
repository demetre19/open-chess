import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useLiveQuery } from 'dexie-react-hooks'
import { CaretRight, CheckCircle, Fire, Medal } from '@phosphor-icons/react'
import { PageHeader, Panel, ProgressBar, SkeletonText, useNow } from '../../ui/kit'
import { db } from '../../db/db'
import { botGames } from '../../db/games'
import { useSettings } from '../../settings'
import { GOALS, GOAL_IDS, goalProgress, type GoalId } from './progress'
import { masteryTracks, atlasProgress, type TrackId } from '../mastery/mastery'
import { levelOf, levelProgress, xpTotal } from '../xp'
import { themeProgress } from '../puzzles/curriculum'
import { buildPath, pathKey } from '../endgames/path'
import { loadLeague } from '../league/store'

/** Where each goal is worked on. */
const WHERE: Record<GoalId, string> = { puzzles: '/puzzles/rated', mistakes: '/puzzles/mistakes', games: '/play', cards: '/openings', endgames: '/endgames' }

/** Every ladder points at the surface that raises it: a progress card that cannot be acted on is only decoration. */
const TRACK_WHERE: Record<TrackId, string> = {
  training: '/achievements',
  tactics: '/puzzles/rated',
  calculation: '/puzzles',
  openings: '/openings',
  endgames: '/endgames',
  lessons: '/lessons',
  stars: '/lessons',
  competition: '/league',
  botGames: '/play',
  consistency: '/puzzles/daily',
  mistakes: '/puzzles/mistakes',
  notation: '/lessons/notation',
}

/** Today's goals, mastery ladders, the last week, the streak and badges, all read from the history. */
export default function Goals() {
  const { t } = useTranslation()
  const lang = useSettings((s) => s.lang)
  // `now` only re-runs the query: the day changes at midnight with the screen open
  const now = useNow()
  const state = useLiveQuery(async () => {
    const [attempts, games, drills, lessonRows, endgameRows, xp, league, gymDays] = await Promise.all([
      db.puzzleAttempts.toArray(),
      botGames(),
      db.drillAttempts.toArray(),
      db.lessonProgress.filter((l) => !l.deleted).toArray(),
      db.endgames.toArray(),
      xpTotal(),
      loadLeague(),
      db.kv.get('gymDays'),
    ])
    const progress = goalProgress(attempts, games, drills)
    const distinct = <T,>(rows: T[], key: (row: T) => string) => new Set(rows.map(key)).size
    const completions = attempts.filter((a) => !a.deleted && (a.solved || a.completed))
    const themeCounts = new Map<string, Set<string>>()
    for (const a of attempts) {
      if (a.deleted || !a.solved || !a.theme) continue
      const set = themeCounts.get(a.theme) ?? new Set<string>()
      set.add(a.puzzleId)
      themeCounts.set(a.theme, set)
    }
    const themeLevels = [...themeCounts.values()].reduce((n, set) => n + themeProgress(set.size).level, 0)
    const correctDrills = drills.filter((d) => d.correct)
    const mastery = masteryTracks({
      xp,
      puzzleCompletions: distinct(completions, (a) => a.puzzleId),
      themeLevels,
      openingRecalls: distinct(correctDrills.filter((d) => d.kind !== 'endgame'), (d) => d.epd),
      endgameBelts: buildPath(pathKey(endgameRows)).reduce((n, node) => n + node.belt, 0),
      lessonsCompleted: lessonRows.filter((l) => l.completed).length,
      lessonStars: lessonRows.reduce((n, l) => n + (l.stars ?? 0), 0),
      leagueRating: league?.rating.rating ?? 0,
      botGames: games.filter((g) => !g.deleted && g.result !== '*').length,
      longestStreak: progress.longestStreak,
      mistakeSolves: distinct(completions.filter((a) => a.mode === 'mistakes'), (a) => a.puzzleId),
      gymDays: Array.isArray(gymDays?.value) ? gymDays.value.length : 0,
    })
    return { progress, mastery, xp }
  }, [now])
  const progress = state?.progress
  const weekday = new Intl.DateTimeFormat(lang, { weekday: 'short' })
  const fullDay = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' })
  const total = GOAL_IDS.length

  return (
    <div className="mx-auto max-w-4xl pb-8">
      <PageHeader title={t('goals.title')} back="/" />
      <div className="grid gap-5 px-4 lg:px-6">
        <p className="text-fg-2">{t('goals.intro')}</p>
        {!progress ? (
          <Panel className="space-y-3 p-4">
            <SkeletonText width="60%" />
            <SkeletonText width="80%" />
          </Panel>
        ) : (
          <>
            <section>
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold">{t('goals.today')}</h2>
                <span className={`flex items-center gap-1.5 text-ui font-bold ${progress.streak ? 'text-[var(--accent-mark,var(--win-text))]' : 'text-fg-3'}`}>
                  <Fire size={20} weight="fill" aria-hidden="true" />
                  {t('goals.streak', { count: progress.streak })}
                </span>
              </div>
              <Panel className="divide-y divide-line overflow-hidden">
                {GOAL_IDS.map((id) => {
                  const have = Math.min(progress.today.counts[id], GOALS[id])
                  return (
                    <Link key={id} to={WHERE[id]} className="block px-4 py-3 transition-colors duration-150 hover:bg-raise">
                      <div className="flex items-center gap-3">
                        <span className="min-w-0 flex-1 font-bold">{t(`goals.goal.${id}`, { n: GOALS[id] })}</span>
                        {have >= GOALS[id] ? (
                          <CheckCircle size={22} weight="fill" className="shrink-0 text-[var(--accent-mark,var(--win-text))]" aria-label={t('training.dayDone')} />
                        ) : (
                          <span className="tabular shrink-0 text-sm text-fg-3">
                            {have} / {GOALS[id]}
                          </span>
                        )}
                        <CaretRight size={18} className="shrink-0 text-fg-3" />
                      </div>
                      <ProgressBar value={have} max={GOALS[id]} className="mt-2" />
                    </Link>
                  )
                })}
              </Panel>
              <p className="mt-2 text-sm text-fg-3">{t('goals.streakHelp')}</p>
            </section>

            <section data-testid="mastery-atlas">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold">{t('mastery.title')}</h2>
                <span className="tabular text-sm font-bold text-fg-3">{t('mastery.atlasProgress', atlasProgress(state!.mastery))}</span>
              </div>
              <Panel className="mb-3 p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-fg-3">{t('mastery.playerLevel')}</div>
                    <div className="text-3xl font-black">{t('mastery.level', { level: levelOf(state!.xp) })}</div>
                  </div>
                  <span className="tabular text-sm font-bold text-fg-2">{t('mastery.xp', { xp: state!.xp })}</span>
                </div>
                {(() => {
                  const lp = levelProgress(state!.xp)
                  return (
                    <>
                      <ProgressBar value={lp.into} max={lp.span} className="mt-3" />
                      <div className="tabular mt-1 text-xs text-fg-3">{lp.into} / {lp.span}</div>
                    </>
                  )
                })()}
              </Panel>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {state!.mastery.map((track) => (
                  <Link key={track.id} to={TRACK_WHERE[track.id]} className="block rounded-xl transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                    <Panel className={`h-full p-3 transition-colors duration-150 hover:bg-raise ${track.maxed ? 'border border-warn/50 bg-warn/5' : ''}`}>
                      <div className="flex items-center gap-2">
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-black ${track.level ? 'bg-accent/15 text-accent' : 'bg-raise text-fg-3'}`}>{track.level}</span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-extrabold">{t(`mastery.track.${track.id}`)}</div>
                          <div className="tabular text-xs text-fg-3">
                            {track.maxed ? t('mastery.maxed') : t('mastery.next', { value: track.value, next: track.nextAt })}
                          </div>
                        </div>
                      </div>
                      <ProgressBar value={track.ratio} max={1} className="mt-2" />
                    </Panel>
                  </Link>
                ))}
              </div>
              <p className="mt-2 text-sm text-fg-3">{t('mastery.intro')}</p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-extrabold">{t('goals.week')}</h2>
              <Panel className="p-3">
                <ol className="grid grid-cols-7 gap-1.5">
                  {progress.week.map((d) => (
                    <li key={d.day} className={`flex flex-col items-center gap-2 rounded-lg px-1 py-2.5 ${d.day === progress.today.day ? 'bg-raise' : ''}`}>
                      <span className="sr-only">{t('goals.dayLabel', { date: fullDay.format(d.date), done: d.met, total })}</span>
                      <span aria-hidden="true" className="text-xs font-semibold capitalize text-fg-3">
                        {weekday.format(d.date)}
                      </span>
                      <span aria-hidden="true" className="flex gap-1">
                        {GOAL_IDS.map((id, i) => (
                          <span key={id} className={`h-2 w-2 rounded-full ${i < d.met ? 'bg-[var(--accent-mark,var(--win-text))]' : 'border border-line-strong'}`} />
                        ))}
                      </span>
                    </li>
                  ))}
                </ol>
              </Panel>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-extrabold">{t('goals.badges')}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {progress.badges.map((b) => (
                  <li key={b.id}>
                    <Panel className="flex h-full items-center gap-3 p-4">
                      <Medal size={32} weight={b.earned ? 'fill' : 'regular'} className={`shrink-0 ${b.earned ? 'text-[var(--accent-mark,var(--win-text))]' : 'text-fg-3'}`} aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className={`block font-bold ${b.earned ? '' : 'text-fg-2'}`}>{t(`goals.badge.${b.id}`)}</span>
                        <span className="tabular block text-sm text-fg-3">{b.earned ? t('goals.earned') : `${b.have} / ${b.need}`}</span>
                      </span>
                    </Panel>
                  </li>
                ))}
              </ul>
            </section>

            <p className="text-sm text-fg-3">{t('goals.note')}</p>
          </>
        )}
      </div>
    </div>
  )
}
