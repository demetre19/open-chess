import { beforeAll, describe, expect, it } from 'vitest'
import es from './es.json'
import en from './en.json'
import fr from './fr.json'
import itJson from './it.json'
import zh from './zh.json'
import ja from './ja.json'
import pl from './pl.json'
import tr from './tr.json'
import contentFr from './content/fr.json'
import contentIt from './content/it.json'
import contentZh from './content/zh.json'
import contentJa from './content/ja.json'
import contentPl from './content/pl.json'
import { createInstance } from 'i18next'
import { polishPlurals } from './polishPlurals'
import { detectLang } from '../settings'
import { ensureContentLang, localize, localizeList } from './content'
import { contentKeys, leaves } from './contentKeys'
import { LESSONS } from '../features/lessons/lessonData'
import { POOLS } from '../features/play/botChat'
import { BOTS } from '../features/play/bots'


const vars = (s: unknown) => (typeof s === 'string' ? [...s.matchAll(/{{(\w+)}}/g)].map((m) => m[1]).sort() : [])

describe('UI translations', () => {
  const base = leaves(en)
  for (const [lang, json] of Object.entries({ es, fr, it: itJson, zh, ja, pl, tr })) {
    it(`${lang} has the same keys and placeholders as en`, () => {
      const l = leaves(json)
      expect([...l.keys()].sort()).toEqual([...base.keys()].sort())
      for (const [k, v] of base) expect(vars(l.get(k)), k).toEqual(vars(v))
    })
  }

  it('detects Polish and resolves all Polish plural categories', async () => {
    expect(detectLang(['pl-PL'])).toBe('pl')
    const instance = createInstance()
    await instance.init({ lng: 'pl', resources: { pl: { translation: polishPlurals(pl) } } })
    expect(instance.t('play.movesPlayed', { count: 1 })).toBe('1 ruch')
    for (const count of [2, 5, 12, 22]) expect(instance.t('play.movesPlayed', { count })).toBe(`Liczba ruchów: ${count}`)
  })

  it('detects Turkish and resolves its plurals', async () => {
    expect(detectLang(['tr-TR'])).toBe('tr')
    const instance = createInstance()
    await instance.init({ lng: 'tr', resources: { tr: { translation: tr } } })
    expect(instance.t('play.movesPlayed', { count: 1 })).toBe(tr.play.movesPlayed_one.replace('{{count}}', '1'))
    expect(instance.t('play.movesPlayed', { count: 5 })).toBe(tr.play.movesPlayed_other.replace('{{count}}', '5'))
  })
})

describe('content translations', () => {
  beforeAll(async () => {
    await Promise.all((['fr', 'it', 'zh', 'ja', 'pl'] as const).map(ensureContentLang))
  })
  const expected = contentKeys()

  for (const [lang, json] of Object.entries({ fr: contentFr, it: contentIt, zh: contentZh, ja: contentJa, pl: contentPl })) {
    it(`${lang} covers every lesson and bot line`, () => {
      const l = leaves(json)
      expect([...l.keys()].sort()).toEqual([...expected.keys()].sort())
      // match words differ per language: any non-empty list
      for (const [k, v] of expected) expect(v === 'string' ? typeof l.get(k) : v === 'words' ? (l.get(k) as number) > 0 && 'words' : l.get(k), k).toBe(v)
    })
  }

  it('uses Polish lesson and bot overlays', () => {
    expect(localize(LESSONS[0].title, 'pl', `lessons.${LESSONS[0].id}.title`)).toBe(contentPl.lessons['hanging-pieces'].title)
    expect(localizeList(POOLS.kid.greet, 'pl', 'chat.kid.greet')).toEqual(contentPl.chat.kid.greet)
    expect(localize(BOTS[0].bio, 'pl', `bots.${BOTS[0].id}.bio`)).toBe(contentPl.bots.pip.bio)
  })

  it('shows lessons and bots in English for a language with no overlay', () => {
    expect(localize(LESSONS[0].title, 'tr', `lessons.${LESSONS[0].id}.title`)).toBe(LESSONS[0].title.en)
    expect(localizeList(POOLS.kid.greet, 'tr', 'chat.kid.greet')).toEqual(POOLS.kid.greet.en)
  })
})
