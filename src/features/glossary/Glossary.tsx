import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MagnifyingGlass } from '@phosphor-icons/react'
import { PageHeader, Panel } from '../../ui/kit'
import { Board } from '../../board/Board'
import { useSettings } from '../../settings'
import { LESSONS } from '../lessons/lessonData'
import { after } from '../lessons/systems/build'
import { TERMS, type Term } from './terms'
import { TERM_BY_ID, termText } from './lookup'
import { GlossaryText } from './GlossaryText'
import { Zoomable } from '../../ui/Zoomable'

const TOPICS: Term['topic'][] = ['system', 'opening', 'strategy', 'tactics', 'endgame', 'notation', 'general']

/**
 * Every chess term the app teaches, A to Z: what it is, why it matters, and for systems their
 * distinguishing features, how they are set up and links straight into their lessons.
 */
export default function Glossary() {
  const { t } = useTranslation()
  const lang = useSettings((s) => s.lang)
  const { hash } = useLocation()
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState<Term['topic'] | null>(null)

  const entries = useMemo(
    () =>
      TERMS.map((term) => ({ term, tx: termText(term, lang) }))
        .sort((a, b) => a.tx.term.localeCompare(b.tx.term, lang))
        .filter(({ term, tx }) => {
          if (topic && term.topic !== topic) return false
          if (!q.trim()) return true
          const needle = q.trim().toLowerCase()
          return [tx.term, tx.what, tx.why, tx.features ?? ''].some((s) => s.toLowerCase().includes(needle))
        }),
    [lang, q, topic],
  )
  const letters = useMemo(() => [...new Set(entries.map((e) => e.tx.term[0]?.toLocaleUpperCase(lang)))], [entries, lang])

  // a link to one term (#id) scrolls to it
  useEffect(() => {
    const id = hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <div className="mx-auto max-w-4xl pb-10">
      <PageHeader title={t('glossary.title')} right={<span className="tabular text-ui font-semibold text-fg-3">{TERMS.length}</span>} />
      <div className="px-4 lg:px-6">
        <p className="mb-3 max-w-[70ch] text-fg-2">{t('glossary.sub')}</p>
        <label className="relative mb-3 block">
          <MagnifyingGlass size={20} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-3" />
          <input className="field w-full pl-10" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('glossary.search')} data-testid="glossary-search" />
        </label>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {TOPICS.filter((tp) => TERMS.some((x) => x.topic === tp)).map((tp) => (
            <button
              key={tp}
              className={`min-h-9 rounded-full border px-3 text-xs font-bold ${topic === tp ? 'border-accent bg-accent/15 text-fg' : 'border-line text-fg-2 hover:bg-raise'}`}
              onClick={() => setTopic(topic === tp ? null : tp)}
            >
              {t(`glossary.topic.${tp}`)}
            </button>
          ))}
        </div>
        <nav className="sticky top-0 z-10 -mx-1 mb-3 flex flex-wrap gap-1 bg-bg/95 px-1 py-2 backdrop-blur" aria-label="A–Z">
          {letters.map((L) => (
            <a key={L} href={`#letter-${L}`} onClick={(e) => (e.preventDefault(), document.getElementById(`letter-${L}`)?.scrollIntoView({ block: 'start' }))} className="tabular grid h-8 min-w-8 place-items-center rounded-md bg-panel-2 px-1.5 text-sm font-extrabold hover:bg-raise">
              {L}
            </a>
          ))}
        </nav>
        {!entries.length && <p className="text-fg-3">{t('glossary.none')}</p>}
        <div className="grid gap-3" data-testid="glossary-list">
          {entries.map(({ term, tx }, i) => {
            const letter = tx.term[0]?.toLocaleUpperCase(lang)
            const firstOfLetter = i === 0 || entries[i - 1].tx.term[0]?.toLocaleUpperCase(lang) !== letter
            const level1 = term.system ? LESSONS.find((l) => l.system === term.system && l.level === 1) : undefined
            const fen = term.setup ? after(term.setup) : term.fen
            // a system is seen from its player's side, any other opening from White's (as books show
            // it); an example position from the side to move
            const orientation = level1?.side ?? (term.setup ? 'w' : fen?.split(' ')[1] === 'b' ? 'b' : 'w')
            return (
              <div key={term.id} className="scroll-mt-16">
                {firstOfLetter && (
                  <h2 id={`letter-${letter}`} className="scroll-mt-16 px-1 pb-1 pt-2 text-lg font-black text-fg-3">
                    {letter}
                  </h2>
                )}
                <Panel className="flex gap-4 p-4">
                  <div id={term.id} className="min-w-0 flex-1 scroll-mt-16">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-lg font-extrabold">{tx.term}</h3>
                      <span className="rounded-full bg-raise px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-fg-3">{t(`glossary.topic.${term.topic}`)}</span>
                    </div>
                    <p className="mt-1 leading-snug text-fg">
                      <GlossaryText text={tx.what} />
                    </p>
                    <p className="mt-1.5 leading-snug text-fg-2">
                      <span className="font-bold text-accent">{t('glossary.whyItMatters')}: </span>
                      <GlossaryText text={tx.why} />
                    </p>
                    {tx.features && (
                      <p className="mt-1.5 leading-snug text-fg-2">
                        <span className="font-bold text-fg">{t('glossary.features')}: </span>
                        <GlossaryText text={tx.features} />
                      </p>
                    )}
                    {term.setup && <p className="tabular mt-1.5 font-mono text-sm font-bold text-fg">{term.setup}</p>}
                    {term.see?.length ? (
                      <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm">
                        <span className="font-bold text-fg-3">{t('glossary.see')}:</span>
                        {term.see.map((id) => {
                          const other = TERM_BY_ID.get(id)
                          return other ? (
                            <a key={id} href={`#/lessons/glossary#${id}`} onClick={(e) => (e.preventDefault(), document.getElementById(id)?.scrollIntoView({ block: 'start' }))} className="rounded-full bg-raise px-2 py-0.5 font-semibold text-accent hover:underline">
                              {termText(other, lang).term}
                            </a>
                          ) : null
                        })}
                      </p>
                    ) : null}
                    {term.system && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {level1 && (
                          <Link to={`/lessons/${level1.id}`} className="btn min-h-9 px-3 text-xs">
                            {t('glossary.learnIt')}
                          </Link>
                        )}
                        <Link to={`/openings/trainer/${level1?.side ?? 'w'}?system=${term.system}&part=full`} className="btn min-h-9 px-3 text-xs">
                          {t('lessons.drill.title')}
                        </Link>
                        <Link to={`/practice/exam/${term.system}`} className="btn min-h-9 px-3 text-xs">
                          {t('practice.exam')}
                        </Link>
                      </div>
                    )}
                  </div>
                  {fen && (
                    <Zoomable className="w-24 shrink-0 self-start sm:w-36" label={tx.term} large={<Board fen={fen} orientation={orientation} />}>
                      <LazyThumb fen={fen} orientation={orientation} />
                    </Zoomable>
                  )}
                </Panel>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/** A board thumbnail that mounts once it scrolls near: the glossary holds hundreds of them. */
function LazyThumb({ fen, orientation }: { fen: string; orientation: 'w' | 'b' }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setNear(true), { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [near])
  return (
    <div ref={ref} className="board-thumb pointer-events-none aspect-square">
      {near && <Board fen={fen} orientation={orientation} />}
    </div>
  )
}
