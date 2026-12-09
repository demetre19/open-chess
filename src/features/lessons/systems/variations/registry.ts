import type { SystemVariations } from './types'

/**
 * Every system's variation tree, by system id: each file in ./sys exports `variations`. A system
 * without a file simply has no variation coach — the trees can be authored one system at a time.
 */
const MODULES = import.meta.glob<SystemVariations>('./sys/*.ts', { eager: true, import: 'variations' })

export const VARIATIONS: Record<string, SystemVariations> = Object.fromEntries(Object.values(MODULES).map((v) => [v.system, v]))
