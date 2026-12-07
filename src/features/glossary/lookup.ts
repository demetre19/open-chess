import type { Lang } from '../../settings'
import { localize, localizeList } from '../../i18n/content'
import { TERMS, type Term } from './terms'

/**
 * The glossary's lookup side: localized texts for a term, and a matcher that finds glossary
 * terms inside any text so they can be underlined with a tooltip. Words are matched whole and
 * case-insensitively; Chinese and Japanese, which have no spaces between words, match by substring.
 */

export const TERM_BY_ID = new Map(TERMS.map((t) => [t.id, t]))

export const termText = (t: Term, lang: Lang) => ({
  term: localize(t.term, lang, `glossary.${t.id}.term`),
  what: localize(t.what, lang, `glossary.${t.id}.what`),
  why: localize(t.why, lang, `glossary.${t.id}.why`),
  features: t.features ? localize(t.features, lang, `glossary.${t.id}.features`) : null,
})

const matchers = new Map<Lang, { re: RegExp; byWord: Map<string, string> } | null>()

/** One regex over every match word of every term in the language, longest words first. */
function matcher(lang: Lang) {
  if (matchers.has(lang)) return matchers.get(lang)!
  const byWord = new Map<string, string>()
  for (const t of TERMS) for (const w of localizeList(t.match, lang, `glossary.${t.id}.match`)) if (w.trim()) byWord.set(w.toLowerCase(), t.id)
  const words = [...byWord.keys()].sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const cjk = lang === 'zh' || lang === 'ja'
  const m = words.length ? { re: new RegExp(cjk ? `(${words.join('|')})` : `(?<![\\p{L}\\p{N}])(${words.join('|')})(?![\\p{L}\\p{N}])`, 'giu'), byWord } : null
  matchers.set(lang, m)
  return m
}

export type Piece = { text: string; termId?: string }

/** Splits a text into plain pieces and glossary hits — each term underlined once per text. */
export function splitTerms(text: string, lang: Lang): Piece[] {
  const m = matcher(lang)
  if (!m || !text) return [{ text }]
  const out: Piece[] = []
  const seen = new Set<string>()
  let last = 0
  for (const hit of text.matchAll(m.re)) {
    const id = m.byWord.get(hit[0].toLowerCase())
    if (!id || seen.has(id)) continue
    seen.add(id)
    if (hit.index! > last) out.push({ text: text.slice(last, hit.index) })
    out.push({ text: hit[0], termId: id })
    last = hit.index! + hit[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}
