import type { Lang } from '../settings'

/**
 * Lesson and bot texts live next to their data in Spanish and English; the
 * other languages come from overlay files in ./content, keyed by a dotted path
 * (e.g. "lessons.forks.title"). Anything missing falls back to English, and so
 * does a language with no overlay yet (Turkish).
 */
// Overlay JSONs are several megabytes: only the language in use downloads, never the whole set.
const loaders: Partial<Record<Lang, () => Promise<{ default: unknown }>>> = {
  fr: () => import('./content/fr.json'),
  it: () => import('./content/it.json'),
  zh: () => import('./content/zh.json'),
  ja: () => import('./content/ja.json'),
  pl: () => import('./content/pl.json'),
}
const OVERLAYS: Partial<Record<Lang, unknown>> = {}
const loading = new Map<Lang, Promise<void>>()

/** Loads the content overlay of a language once; English and Spanish need none. */
export function ensureContentLang(lang: Lang): Promise<void> {
  if (OVERLAYS[lang]) return Promise.resolve()
  const load = loaders[lang]
  if (!load) return Promise.resolve()
  let job = loading.get(lang)
  if (!job) {
    job = load().then(
      (m) => {
        OVERLAYS[lang] = m.default
        loading.delete(lang)
      },
      (e) => {
        loading.delete(lang)
        throw e
      },
    )
    loading.set(lang, job)
  }
  return job
}

function lookup(lang: Lang, path: string): unknown {
  let node = OVERLAYS[lang]
  for (const part of path.split('.')) {
    if (node == null || typeof node !== 'object') return undefined
    node = (node as Record<string, unknown>)[part]
  }
  return node
}

export function localize(v: { es: string; en: string }, lang: Lang, path: string): string {
  if (lang === 'es' || lang === 'en') return v[lang]
  const hit = lookup(lang, path)
  return typeof hit === 'string' ? hit : v.en
}

export function localizeList(v: { es: string[]; en: string[] }, lang: Lang, path: string): string[] {
  if (lang === 'es' || lang === 'en') return v[lang]
  const hit = lookup(lang, path)
  return Array.isArray(hit) && hit.length ? (hit as string[]) : v.en
}
