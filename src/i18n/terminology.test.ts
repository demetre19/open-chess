import { describe, expect, it } from 'vitest'
import contentFr from './content/fr.json'
import contentIt from './content/it.json'
import contentPl from './content/pl.json'
import { LESSONS } from '../features/lessons/lessonData'
import { leaves } from './contentKeys'

/**
 * Chess words a literal machine translation gets wrong: the everyday sense instead of the chess
 * one (a church bishop, a knight in armour, a castle building). Each language's chess term is in
 * the comment. Whole words only, so compounds and other senses are not caught by accident.
 */
const WRONG: Record<string, RegExp> = {
  // alfil, caballo, dama, enroque
  es: /\b(obispos?|caballeros?|reinas?|castillos?)\b/i,
  // fou, cavalier, dame, roque
  fr: /\b(évêques?|chevaliers?|reines?|châteaux?|château)\b/i,
  // alfiere, donna ("cavalieri" stays: it is the Two Knights' Italian name)
  it: /\b(vescov[oi]|regin[ae])\b/i,
  // goniec, skoczek, hetman
  pl: /(?<![\p{L}])(biskup\p{L}*|rycerz\p{L}*|królow(?!i\b|ie\b)\p{L}*)/iu,
}

const strings = (o: unknown) => [...leaves(o)].filter(([, v]) => typeof v === 'string') as [string, string][]
const lists = (o: unknown, path = ''): [string, string][] =>
  Array.isArray(o) ? o.flatMap((x, i) => (typeof x === 'string' ? [[`${path}[${i}]`, x] as [string, string]] : [])) : typeof o === 'object' && o ? Object.entries(o).flatMap(([k, v]) => lists(v, path ? `${path}.${k}` : k)) : []

describe('chess terminology in translations', () => {
  it('Spanish lesson text says alfil, caballo, dama and enroque', () => {
    const bad: string[] = []
    const check = (where: string, s?: string) => s && WRONG.es.test(s) && bad.push(`${where}: ${s.slice(0, 90)}`)
    for (const l of LESSONS) {
      check(`${l.id} title`, l.title.es)
      check(`${l.id} intro`, l.intro.es)
      for (const [i, st] of l.steps.entries()) {
        const s = st as unknown as Record<string, unknown>
        check(`${l.id}#${i}`, (s.text as { es?: string })?.es)
        check(`${l.id}#${i} why`, (s.why as { es?: string } | undefined)?.es)
        for (const o of (s.options as { es: string }[] | undefined) ?? []) check(`${l.id}#${i} option`, o.es)
        for (const m of [s.notes, s.theirNotes] as (Record<string, { es: string }> | undefined)[]) for (const n of Object.values(m ?? {})) check(`${l.id}#${i} note`, n.es)
      }
    }
    expect(bad).toEqual([])
  })

  for (const [lang, json] of Object.entries({ fr: contentFr, it: contentIt, pl: contentPl })) {
    it(`${lang} content uses the chess words, not their everyday senses`, () => {
      const bad = [...strings(json), ...lists(json)].filter(([, v]) => WRONG[lang].test(v)).map(([k, v]) => `${k}: ${v.slice(0, 90)}`)
      expect(bad).toEqual([])
    })
  }
})
