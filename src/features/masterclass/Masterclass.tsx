import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHeader, Panel, ProgressBar } from '../../ui/kit'
import type { StyleId } from '../evolution/evolution'

/**
 * Masterclasses: learn principles from the great players' real games. Each teacher is a
 * collector card — real portrait (Wikipedia), overall rating, four headline stats, bio,
 * what they are known for, and what you will learn from them. Lessons are engine-verified
 * real-game moments (depth 24+ offline), not invented puzzles.
 */
interface Teacher {
  id: string
  styleId: StyleId | null
  piece: string
  lessonId?: string
  overall: number
  stats: { attack: number; defence: number; endgame: number; speed: number }
}

const TEACHERS: Teacher[] = [
  { id: 'tal', styleId: 'eldritch', piece: 'pawn', lessonId: 'tal-school-sacrifice', overall: 91, stats: { attack: 97, defence: 62, endgame: 70, speed: 78 } },
  { id: 'carlsen', styleId: 'winter-fairy', piece: 'king', lessonId: 'masterclass-carlsen-closing', overall: 97, stats: { attack: 88, defence: 92, endgame: 99, speed: 85 } },
  { id: 'kasparov', styleId: 'steampunk', piece: 'king', lessonId: 'masterclass-kasparov-fight', overall: 95, stats: { attack: 96, defence: 88, endgame: 90, speed: 82 } },
  { id: 'fischer', styleId: 'summer-fairy', piece: 'king', lessonId: 'masterclass-fischer-clarity', overall: 94, stats: { attack: 92, defence: 85, endgame: 98, speed: 70 } },
  { id: 'sindarov', styleId: null, piece: 'pawn', overall: 87, stats: { attack: 90, defence: 68, endgame: 66, speed: 88 } },
  { id: 'hikaru', styleId: null, piece: 'pawn', overall: 89, stats: { attack: 85, defence: 74, endgame: 70, speed: 99 } },
]

function TeacherPhoto({ teacher }: { teacher: Teacher }) {
  const [failed, setFailed] = useState(false)
  const src = failed
    ? teacher.styleId
      ? `${import.meta.env.BASE_URL}pawn/${teacher.styleId}/${teacher.piece}-front.webp?v=2`
      : null
    : `${import.meta.env.BASE_URL}teachers/${teacher.id}.jpg`
  return (
    <span className="relative shrink-0">
      {src ? (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          className="h-28 w-28 rounded-full object-cover"
          style={{ border: '3px solid var(--warn,#c9a227)' }}
        />
      ) : (
        <span className="grid h-28 w-28 place-items-center rounded-full border-2 border-dashed border-line text-3xl font-black text-fg-3" aria-hidden="true">
          ?
        </span>
      )}
      <span
        className="absolute -bottom-1 -right-1 grid h-11 w-11 place-items-center rounded-full border-2 border-panel text-base font-black text-black"
        style={{ background: 'linear-gradient(135deg,#ffe08a,#d9a400 55%,#9a6f00)' }}
        aria-hidden="true"
      >
        {teacher.overall}
      </span>
    </span>
  )
}

export default function Masterclass() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-3xl pb-8">
      <PageHeader title={t('masterclass.title')} back="/lessons" />
      <div className="grid gap-5 px-4 lg:px-6">
        <p className="text-sm font-semibold text-fg-2">{t('masterclass.intro')}</p>
        {TEACHERS.map((teacher) => (
          <div
            key={teacher.id}
            className="rounded-3xl p-[2px]"
            style={{ background: 'linear-gradient(135deg,var(--warn,#c9a227),transparent 45%,var(--warn,#c9a227))' }}
          >
            <Panel className="rounded-[22px] p-4 pr-4 pb-4" data-testid={`teacher-${teacher.id}`}>
              <div className="flex items-start gap-4">
                <TeacherPhoto teacher={teacher} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-fg-3">
                    {t(`masterclass.teachers.${teacher.id}.years`)} · {t(`masterclass.teachers.${teacher.id}.epithet`)}
                  </div>
                  <h2 className="text-xl font-extrabold">{t(`masterclass.teachers.${teacher.id}.name`)}</h2>
                  <p className="mt-1 text-sm font-semibold text-fg-2">{t(`masterclass.teachers.${teacher.id}.bio`)}</p>
                  <p className="mt-2 text-sm">
                    <span className="font-extrabold">{t('masterclass.knownFor')}: </span>
                    {t(`masterclass.teachers.${teacher.id}.knownFor`)}
                  </p>
                  <p className="mt-1 text-sm">
                    <span className="font-extrabold">{t('masterclass.learn')}: </span>
                    {t(`masterclass.teachers.${teacher.id}.learns`)}
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {(['attack', 'defence', 'endgame', 'speed'] as const).map((k) => (
                  <div key={k} className="text-center">
                    <div className="truncate text-[11px] font-bold text-fg-3">{t(`masterclass.stats.${k}`)}</div>
                    <div className="text-sm font-extrabold tabular">{teacher.stats[k]}</div>
                    <ProgressBar value={teacher.stats[k]} max={100} className="mt-1" />
                  </div>
                ))}
              </div>
              {teacher.lessonId ? (
                <Link to={`/lessons/${teacher.lessonId}`} className="btn btn-primary mt-3 min-h-11">
                  {t('masterclass.open')}
                </Link>
              ) : (
                <span className="mt-3 inline-flex min-h-11 items-center rounded-full bg-panel-2 px-4 text-xs font-extrabold uppercase tracking-wide text-fg-3">
                  {t('masterclass.comingSoon')}
                </span>
              )}
            </Panel>
          </div>
        ))}
      </div>
    </div>
  )
}
