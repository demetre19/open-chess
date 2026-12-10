import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChatCircle, PaperPlaneRight, X } from '@phosphor-icons/react'
import { Board } from '../../board/Board'
import { useSettings } from '../../settings'
import { LESSONS } from '../lessons/lessonData'
import { after } from '../lessons/systems/build'
import { TERM_BY_ID, termText } from '../glossary/lookup'
import { GlossaryText } from '../glossary/GlossaryText'
import { matchQuestion, matchMeta, CONFIDENT } from './match'
import { META_BY_ID, metaText } from './answers'

/**
 * Ask: a chat-style question box over the glossary — every answer is a pre-written glossary
 * entry, matched offline by keywords. No AI, no network: the widget is a friendlier front
 * door to the same texts the glossary and the lessons already carry.
 */

type Msg = { role: 'user'; text: string } | { role: 'bot'; ids: string[]; also: string[] } | { role: 'bot-meta'; id: string; also: string[] } | { role: 'bot-none'; also: string[] }

/** popular first chips: big systems every learner asks about */
const CHIP_IDS = ['london-system', 'sicilian-system', 'queens-gambit-system', 'fork']

function AnswerCard({ id, onGlossary }: { id: string; onGlossary: () => void }) {
  const { t } = useTranslation()
  const lang = useSettings((s) => s.lang)
  const term = TERM_BY_ID.get(id)
  if (!term) return null
  const tx = termText(term, lang)
  const level1 = term.system ? LESSONS.find((l) => l.system === term.system && l.level === 1) : undefined
  const fen = term.setup ? after(term.setup) : term.fen
  const orientation = level1?.side ?? (term.setup ? 'w' : fen?.split(' ')[1] === 'b' ? 'b' : 'w')
  return (
    <div className="min-w-0">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">{tx.term}</p>
          <p className="mt-1 text-sm leading-snug text-fg">
            <GlossaryText text={tx.what} />
          </p>
        </div>
        {fen && (
          <div className="board-thumb pointer-events-none w-16 shrink-0 sm:w-20">
            <Board fen={fen} orientation={orientation} />
          </div>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-snug text-fg-2">
        <span className="font-bold text-accent">{t('glossary.whyItMatters')}: </span>
        <GlossaryText text={tx.why} />
      </p>
      {tx.features && (
        <p className="mt-1.5 text-sm leading-snug text-fg-2">
          <span className="font-bold text-fg">{t('glossary.features')}: </span>
          <GlossaryText text={tx.features} />
        </p>
      )}
      {term.setup && <p className="tabular mt-1.5 font-mono text-xs font-bold text-fg">{term.setup}</p>}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {level1 && (
          <Link to={`/lessons/${level1.id}`} onClick={onGlossary} className="btn min-h-8 px-2.5 text-xs">
            {t('glossary.learnIt')}
          </Link>
        )}
        {term.system && (
          <Link to={`/openings/trainer/${level1?.side ?? 'w'}?system=${term.system}&part=full`} onClick={onGlossary} className="btn min-h-8 px-2.5 text-xs">
            {t('lessons.drill.title')}
          </Link>
        )}
        <Link to={`/lessons/glossary#${id}`} onClick={onGlossary} className="btn min-h-8 px-2.5 text-xs">
          {t('glossary.more')}
        </Link>
      </div>
    </div>
  )
}

/** A hand-written answer about the app itself, rendered like an AnswerCard: bold-leading question, **bold** segments, link buttons. */
function MetaAnswerCard({ id, onGlossary }: { id: string; onGlossary: () => void }) {
  const lang = useSettings((s) => s.lang)
  const meta = META_BY_ID.get(id)
  if (!meta) return null
  const tx = metaText(meta, lang)
  return (
    <div className="min-w-0">
      <p className="font-extrabold">{tx.q}</p>
      <p className="mt-1 text-sm leading-snug text-fg">
        {tx.a.split(/\*\*(.+?)\*\*/g).map((seg, i) =>
          i % 2 ? (
            <strong key={i}>
              <GlossaryText text={seg} />
            </strong>
          ) : (
            <GlossaryText key={i} text={seg} />
          ),
        )}
      </p>
      {tx.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tx.links.map((l) => (
            <Link key={`${l.to}-${l.label}`} to={l.to} onClick={onGlossary} className="btn min-h-8 px-2.5 text-xs">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function AskHost() {
  const { t } = useTranslation()
  const lang = useSettings((s) => s.lang)
  const enabled = useSettings((s) => s.chatAssistant)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(() => {
    try {
      const p = JSON.parse(localStorage.getItem('ask-pos') ?? 'null')
      if (p && typeof p.x === 'number' && typeof p.y === 'number') return p
    } catch { /* fresh install */ }
    return { x: 10, y: 10 }
  })
  const btnRef = useRef<HTMLButtonElement>(null)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [msgs, open])

  useEffect(() => {
    localStorage.setItem('ask-pos', JSON.stringify(pos))
  }, [pos])

  // drag-anywhere launcher: press and hold to move it, tap to open. Native listeners on
  // window so the drag survives the pointer leaving the button mid-move.
  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return
    const d = { active: false, px: 0, py: 0, x: 0, y: 0, moved: false }
    const down = (e: PointerEvent) => {
      d.active = true
      d.moved = false
      d.px = e.clientX
      d.py = e.clientY
      d.x = pos.x
      d.y = pos.y
    }
    const move = (e: PointerEvent) => {
      if (!d.active) return
      const dx = d.px - e.clientX
      const dy = d.py - e.clientY
      if (!d.moved && Math.hypot(dx, dy) < 6) return
      d.moved = true
      const size = btn.offsetWidth
      setPos({
        x: Math.min(Math.max(0, d.x + dx), window.innerWidth - size),
        y: Math.min(Math.max(0, d.y + dy), window.innerHeight - size),
      })
    }
    const up = () => {
      if (!d.active) return
      d.active = false
      if (!d.moved) setOpen(true)
    }
    btn.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      btn.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    // the drag snapshot reads pos at press time; re-binding per position is fine — no drag is in flight then
  }, [pos])

  const answer = (question: string) => {
    const hits = matchQuestion(question, lang)
    const confident = hits.filter((h) => h.score >= CONFIDENT)
    const meta = matchMeta(question, lang).filter((h) => h.score >= CONFIDENT)[0]
    const userMsg: Msg = { role: 'user', text: question }
    // a confident meta answer wins over the glossary when it scores at least as well (ties go to meta)
    if (meta && (!confident.length || meta.score >= confident[0].score)) {
      setMsgs((m) => [...m, userMsg, { role: 'bot-meta', id: meta.id, also: confident.slice(0, 2).map((h) => h.id) }])
      return
    }
    if (!confident.length) {
      setMsgs((m) => [...m, userMsg, { role: 'bot-none', also: CHIP_IDS.filter((id) => TERM_BY_ID.has(id)) }])
      return
    }
    const [best, ...rest] = confident
    setMsgs((m) => [...m, userMsg, { role: 'bot', ids: [best.id], also: rest.slice(0, 2).map((h) => h.id) }])
  }

  const submit = () => {
    const q = input.trim()
    if (!q) return
    setInput('')
    answer(q)
  }

  const askChip = (id: string) => {
    const term = TERM_BY_ID.get(id)
    if (!term) return
    answer(t('ask.pointOf', { term: termText(term, lang).term }))
  }

  const chips = (ids: string[]) => (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {ids.map((id) => {
        const term = TERM_BY_ID.get(id)
        if (!term) return null
        return (
          <button
            key={id}
            onClick={() => askChip(id)}
            className="rounded-full border border-line bg-panel-2 px-2.5 py-1 text-left text-xs font-semibold text-accent hover:bg-raise"
          >
            {t('ask.pointOf', { term: termText(term, lang).term })}
          </button>
        )
      })}
    </div>
  )

  if (!enabled) return null

  return (
    <>
      {!open && (
        <button
          aria-label={t('ask.title')}
          title={t('ask.title')}
          ref={btnRef}
          data-testid="ask-open"
          style={{ right: pos.x, bottom: pos.y, touchAction: 'none' }}
          className="fixed z-40 grid h-12 w-12 cursor-grab place-items-center rounded-full bg-accent text-white shadow-lg hover:brightness-110 active:cursor-grabbing"
        >
          <ChatCircle size={26} weight="fill" />
        </button>
      )}
      {open && (
        <div
          data-testid="ask-panel"
          className="fixed inset-x-3 bottom-3 top-16 z-40 flex flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl sm:inset-x-auto sm:right-4 sm:w-[26rem] lg:bottom-6 lg:right-6 lg:top-auto lg:h-[32rem]"
        >
          <div className="flex items-center gap-2 border-b border-line bg-panel-2 px-4 py-2.5">
            <ChatCircle size={22} weight="fill" className="text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold">{t('ask.title')}</p>
              <p className="truncate text-[11px] text-fg-3">{t('ask.sub')}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label={t('common.close')} title={t('common.close')} className="btn btn-ghost btn-icon" data-testid="ask-close">
              <X size={18} />
            </button>
          </div>
          <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto p-3" data-testid="ask-log">
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-panel-2 px-3 py-2 text-sm text-fg-2">
              {t('ask.hello')}
              {chips(CHIP_IDS.filter((id) => TERM_BY_ID.has(id)))}
            </div>
            {msgs.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-accent px-3 py-2 text-sm font-semibold text-white">
                  {m.text}
                </div>
              ) : m.role === 'bot-none' ? (
                <div key={i} className="max-w-[92%] rounded-2xl rounded-tl-sm bg-panel-2 px-3 py-2 text-sm text-fg-2">
                  {t('ask.fallback')}
                  {chips(m.also)}
                </div>
              ) : m.role === 'bot-meta' ? (
                <div key={i} className="max-w-[97%] rounded-2xl rounded-tl-sm bg-panel-2 px-3 py-2" data-testid="ask-answer">
                  <MetaAnswerCard id={m.id} onGlossary={() => setOpen(false)} />
                  {m.also.length > 0 && (
                    <div className="mt-2 border-t border-line pt-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-fg-3">{t('ask.alsoAsk')}</p>
                      {chips(m.also)}
                    </div>
                  )}
                </div>
              ) : (
                <div key={i} className="max-w-[97%] rounded-2xl rounded-tl-sm bg-panel-2 px-3 py-2" data-testid="ask-answer">
                  {m.ids.map((id) => (
                    <AnswerCard key={id} id={id} onGlossary={() => setOpen(false)} />
                  ))}
                  {m.also.length > 0 && (
                    <div className="mt-2 border-t border-line pt-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-fg-3">{t('ask.alsoAsk')}</p>
                      {chips(m.also)}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>
          <div className="flex items-center gap-2 border-t border-line p-2.5">
            <input
              className="field min-w-0 flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder={t('ask.placeholder')}
              data-testid="ask-input"
            />
            <button onClick={submit} disabled={!input.trim()} aria-label={t('ask.send')} title={t('ask.send')} className="btn btn-primary btn-icon min-h-10" data-testid="ask-send">
              <PaperPlaneRight size={18} weight="fill" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
