import type { Lang } from '../../settings'
import { localize, localizeList } from '../../i18n/content'
import { TERMS } from '../glossary/terms'

/**
 * The Ask widget's question matcher — no AI, no network: the same trick the glossary's
 * in-text linker uses, run in reverse. The question is normalised (lowercase, no accents,
 * no punctuation) and scored against every term's `match` phrases, its name and its text;
 * the strongest terms answer. Chinese and Japanese have no spaces between words, so there
 * a phrase hits by substring instead of whole words.
 */

export interface Hit {
  id: string
  score: number
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')

const tokens = (s: string) => norm(s).split(' ').filter((w) => w.length > 2)

/** words too common in questions to mean anything on their own */
const STOP = new Set(
  'what whats the point of how does do is are why when should explain explain the meaning mean means tell about chess opening openings system systems defence defense variation variations play played playing best good bad for and or vs against with you your move moves first learn use used'.split(' '),
)

function phraseHit(query: string, phrase: string, cjk: boolean): boolean {
  if (!phrase) return false
  if (cjk) return query.replace(/\s/g, '').includes(phrase.replace(/\s/g, ''))
  return new RegExp(`(?<![\\p{L}\\p{N}])${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(query)
}

/** Scores every glossary term against a free-text question, strongest first. */
export function matchQuestion(rawQuery: string, lang: Lang, limit = 3): Hit[] {
  const q = norm(rawQuery)
  if (!q) return []
  const cjk = lang === 'zh' || lang === 'ja'
  const qTokens = new Set(tokens(rawQuery).filter((w) => !STOP.has(w)))
  const hits: Hit[] = []
  for (const t of TERMS) {
    // every distinct match phrase that hits, longest first — the longest is the score,
    // overlaps under it must not pile up ("caro-kann" / "caro kann" / "caro" are one hit)
    const seen = new Set<string>()
    const lengths: number[] = []
    for (const w of localizeList(t.match, lang, `glossary.${t.id}.match`)) {
      const nw = norm(w)
      if (!nw || seen.has(nw)) continue
      seen.add(nw)
      if (phraseHit(q, nw, cjk) || (!cjk && !nw.includes(' ') && qTokens.has(nw)))
        lengths.push(cjk ? Math.max(1, Math.round(nw.replace(/\s/g, '').length / 2)) : nw.split(' ').length)
    }
    if (!lengths.length) continue
    lengths.sort((a, b) => b - a)
    let score = lengths[0] * 6 + lengths.slice(1).reduce((s) => s + 2, 0)
    // the term's own name, token by token — "sicilian defence" hits on "sicilian"
    for (const tok of tokens(localize(t.term, lang, `glossary.${t.id}.term`))) {
      if (!STOP.has(tok) && (cjk ? q.includes(tok) : qTokens.has(tok))) score += 3
    }
    // tiebreak: content words shared with the term's prose
    const proseSet = new Set(
      tokens([localize(t.what, lang, `glossary.${t.id}.what`), localize(t.why, lang, `glossary.${t.id}.why`)].join(' ')),
    )
    let overlap = 0
    for (const tok of qTokens) if (proseSet.has(tok)) overlap += 0.1
    hits.push({ id: t.id, score: score + Math.min(overlap, 1) })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}

/** A hit is confident when a match phrase or the name itself drove it — not just tiebreak prose. */
export const CONFIDENT = 6
