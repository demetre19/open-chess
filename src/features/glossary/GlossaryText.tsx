import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useSettings } from '../../settings'
import { TERM_BY_ID, splitTerms, termText } from './lookup'

/**
 * Any teaching text, with its chess terms underlined: hover (desktop) or tap (phone) a term to
 * see what it is and why it matters, with a link to its full glossary entry.
 */
export function GlossaryText({ text }: { text: string }) {
  const lang = useSettings((s) => s.lang)
  const pieces = splitTerms(text, lang)
  return (
    <>
      {pieces.map((p, i) => (p.termId ? <TermTip key={i} id={p.termId} word={p.text} /> : <span key={i}>{p.text}</span>))}
    </>
  )
}

function TermTip({ id, word }: { id: string; word: string }) {
  const { t } = useTranslation()
  const lang = useSettings((s) => s.lang)
  const [at, setAt] = useState<{ x: number; y: number; above: boolean } | null>(null)
  const ref = useRef<HTMLButtonElement>(null)
  const term = TERM_BY_ID.get(id)
  const open = () => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const above = r.bottom > window.innerHeight * 0.6
    setAt({ x: Math.min(Math.max(r.left + r.width / 2, 150), window.innerWidth - 150), y: above ? r.top : r.bottom, above })
  }
  // a scroll or a tap elsewhere closes it
  useEffect(() => {
    if (!at) return
    const close = (e: Event) => {
      if (e.type === 'pointerdown' && ref.current?.contains(e.target as Node)) return
      if ((e.target as Element | null)?.closest?.('[data-term-card]')) return
      setAt(null)
    }
    window.addEventListener('scroll', close, true)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('pointerdown', close)
    }
  }, [at])
  if (!term) return <span>{word}</span>
  const tx = termText(term, lang)
  return (
    <>
      <button
        ref={ref}
        type="button"
        className="cursor-help underline decoration-accent decoration-dotted decoration-2 underline-offset-[3px]"
        onMouseEnter={open}
        onMouseLeave={() => setAt(null)}
        onClick={() => (at ? setAt(null) : open())}
        aria-expanded={!!at}
        data-testid={`term-${id}`}
      >
        {word}
      </button>
      {at && (
        <span
          data-term-card
          role="tooltip"
          className="pop fixed z-[60] w-72 -translate-x-1/2 rounded-xl border border-accent/50 bg-panel p-3 text-left text-sm font-normal leading-snug text-fg shadow-xl"
          style={{ left: at.x, ...(at.above ? { bottom: window.innerHeight - at.y + 6 } : { top: at.y + 6 }) }}
          onMouseEnter={() => setAt(at)}
        >
          <span className="block font-extrabold">{tx.term}</span>
          <span className="mt-1 block text-fg-2">{tx.what}</span>
          <span className="mt-1.5 block">
            <span className="font-bold text-accent">{t('glossary.whyItMatters')}: </span>
            {tx.why}
          </span>
          <Link to={`/lessons/glossary#${id}`} className="mt-1.5 inline-block text-xs font-bold text-accent underline">
            {t('glossary.more')}
          </Link>
        </span>
      )}
    </>
  )
}
