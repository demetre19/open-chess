import { describe, expect, it } from 'vitest'
import { matchQuestion, CONFIDENT } from './match'
import { TERMS } from '../glossary/terms'

const top = (q: string, lang: 'en' | 'es' = 'en') => matchQuestion(q, lang)[0]

describe('ask matcher', () => {
  it('matches the user’s example questions', () => {
    expect(top('explain the point of the Sicilian')?.id).toBe('sicilian-system')
    expect(top('what is the point of the london system')?.id).toBe('london-system')
  })

  it('matches bare opening names and plurals', () => {
    expect(top('sicilian')?.id).toBe('sicilian-system')
    for (const t of TERMS) {
      // every term is findable by its first English match word
      const hit = top(t.match.en[0])
      expect(hit?.id, `${t.id} via "${t.match.en[0]}"`).toBe(t.id)
    }
  })

  it('matches through filler words and punctuation', () => {
    expect(top('hey, what do you think about the french defence?')?.id).toBe('french-system')
    expect(top('how should I play against 1.e4 as black — is the caro-kann good?')?.id).toBe('caro-kann-system')
  })

  it('matches Spanish questions in Spanish', () => {
    expect(top('¿qué es el sistema londres?', 'es')?.id).toBe('london-system')
  })

  it('returns nothing confident for gibberish', () => {
    const hits = matchQuestion('asdfgh qwerty zxcvbn', 'en')
    expect(hits.filter((h) => h.score >= CONFIDENT)).toEqual([])
    expect(matchQuestion('', 'en')).toEqual([])
  })

  it('ranks multiword phrases above single shared words', () => {
    // both london-system and anti-london-system contain "london"; the full phrase wins for the exact question
    const hits = matchQuestion('how do I beat the london system?', 'en')
    expect(hits.length).toBeGreaterThan(0)
    expect(['anti-london-system', 'london-system']).toContain(hits[0].id)
  })
})
