import { describe, expect, it } from 'vitest'
import { META_ANSWERS } from './answers'
import { matchMeta, matchQuestion, CONFIDENT } from './match'

const topMeta = (q: string, lang: 'en' | 'es' = 'en') => matchMeta(q, lang)[0]

describe('meta answers', () => {
  it('resolves the eight example questions to their meta answers', () => {
    expect(topMeta('what should I learn first?')?.id).toBe('learn-first')
    expect(topMeta('how do paths work?')?.id).toBe('paths')
    expect(topMeta('what is the final exam?')?.id).toBe('exam')
    expect(topMeta('what is the daily puzzle?')?.id).toBe('daily-puzzle')
    expect(topMeta('how do I skip a lesson I already know?')?.id).toBe('skip-lesson')
    expect(topMeta('how do I turn the Ask chat on?')?.id).toBe('turn-chat-on')
    expect(topMeta('what is the glossary?')?.id).toBe('glossary')
    expect(topMeta('what are puzzles and opening drills?')?.id).toBe('puzzles-drills')
  })

  it('finds every meta answer by its first match phrase, in en and es', () => {
    for (const a of META_ANSWERS) {
      expect(topMeta(a.match.en[0])?.id, `${a.id} via en "${a.match.en[0]}"`).toBe(a.id)
      expect(topMeta(a.match.es[0], 'es')?.id, `${a.id} via es "${a.match.es[0]}"`).toBe(a.id)
      // and by its own question text
      expect(topMeta(a.q.en)?.id, `${a.id} via en q`).toBe(a.id)
      expect(topMeta(a.q.es, 'es')?.id, `${a.id} via es q`).toBe(a.id)
    }
  })

  it('wins over the glossary only when its score is genuinely higher or equal', () => {
    // exam is a glossary term too: the meta answer must genuinely outscore it here
    const meta = topMeta('what is the final exam?')
    const gloss = matchQuestion('what is the final exam?', 'en')[0]
    expect(meta?.id).toBe('exam')
    expect(meta!.score).toBeGreaterThanOrEqual(gloss?.score ?? 0)

    // a plain glossary question still scores higher for its term than for any meta answer
    const gloss2 = matchQuestion('what is the point of the Sicilian?', 'en')[0]
    const meta2 = topMeta('what is the point of the Sicilian?')
    expect(gloss2?.id).toBe('sicilian-system')
    expect(gloss2!.score).toBeGreaterThan(meta2?.score ?? 0)
  })

  it('returns nothing confident for gibberish', () => {
    const hits = matchMeta('asdfgh qwerty zxcvbn', 'en')
    expect(hits.filter((h) => h.score >= CONFIDENT)).toEqual([])
    expect(matchMeta('', 'en')).toEqual([])
  })

  it('every meta answer has real en and es text and routed links only', () => {
    const routes = ['/lessons', '/lessons/hanging-pieces', '/lessons/london-1', '/practice/exam/london', '/puzzles/daily', '/puzzles', '/settings', '/lessons/glossary', '/openings']
    for (const a of META_ANSWERS) {
      expect(a.q.en, a.id).toBeTruthy()
      expect(a.q.es, a.id).toBeTruthy()
      expect(a.a.en, a.id).toContain('**')
      expect(a.a.es, a.id).toContain('**')
      for (const l of a.links ?? []) {
        expect(routes, `${a.id} link ${l.to}`).toContain(l.to)
        expect(l.label.en, a.id).toBeTruthy()
        expect(l.label.es, a.id).toBeTruthy()
      }
    }
  })
})
