import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHeader, Panel } from '../../ui/kit'
import type { StyleId } from '../evolution/evolution'

/**
 * Masterclasses: learn principles from the great players' real games. Each teacher is
 * paired with the character style whose portrait represents them; lessons are
 * engine-verified real-game moments (depth 24+ offline), not invented puzzles.
 */
interface Teacher {
  id: string
  styleId: StyleId | null
  piece: string
  lessonId?: string
}

const TEACHERS: Teacher[] = [
  { id: 'tal', styleId: 'eldritch', piece: 'pawn', lessonId: 'tal-school-sacrifice' },
  { id: 'carlsen', styleId: 'winter-fairy', piece: 'king', lessonId: 'masterclass-carlsen-closing' },
  { id: 'kasparov', styleId: 'steampunk', piece: 'king', lessonId: 'masterclass-kasparov-fight' },
  { id: 'fischer', styleId: 'summer-fairy', piece: 'king', lessonId: 'masterclass-fischer-clarity' },
  { id: 'sindarov', styleId: null, piece: 'pawn' },
  { id: 'hikaru', styleId: null, piece: 'pawn' },
]

export default function Masterclass() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-3xl pb-8">
      <PageHeader title={t('masterclass.title')} back="/lessons" />
      <div className="grid gap-5 px-4 lg:px-6">
        <p className="text-sm font-semibold text-fg-2">{t('masterclass.intro')}</p>
        {TEACHERS.map((teacher) => (
          <Panel key={teacher.id} className="p-4" data-testid={`teacher-${teacher.id}`}>
            <div className="flex items-start gap-4">
              {teacher.styleId ? (
                <img
                  src={`${import.meta.env.BASE_URL}pawn/${teacher.styleId}/${teacher.piece}-front.webp?v=2`}
                  alt=""
                  className="h-36 shrink-0 object-contain"
                  draggable={false}
                />
              ) : (
                <span className="grid h-36 w-24 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-line text-2xl font-black text-fg-3" aria-hidden="true">
                  ?
                </span>
              )}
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
                {teacher.lessonId ? (
                  <Link to={`/lessons/${teacher.lessonId}`} className="btn btn-primary mt-3 min-h-11">
                    {t('masterclass.open')}
                  </Link>
                ) : (
                  <span className="mt-3 inline-flex min-h-11 items-center rounded-full bg-panel-2 px-4 text-xs font-extrabold uppercase tracking-wide text-fg-3">
                    {t('masterclass.comingSoon')}
                  </span>
                )}
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
