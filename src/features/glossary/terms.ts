import type { L10n } from '../lessons/lessonData'
import { SYSTEM_TERMS } from './terms/systems'
import { OPENINGS_E4_TERMS } from './terms/openings-e4'
import { OPENINGS_D4_FLANK_TERMS } from './terms/openings-d4-flank'
import { TACTICS_TERMS } from './terms/tactics'
import { STRATEGY_TERMS } from './terms/strategy'
import { ENDGAME_TERMS } from './terms/endgames'
import { GENERAL_TERMS } from './terms/general'

/**
 * The chess glossary: every term the lessons use, with what it is AND why it matters. `match`
 * lists the words that should light the term up inside any text (inflections included), per
 * language; the other languages' words come from the overlays (`glossary.<id>.match`).
 */
export interface Term {
  id: string
  topic: 'opening' | 'system' | 'strategy' | 'tactics' | 'endgame' | 'notation' | 'general'
  term: L10n
  /** what it is */
  what: L10n
  /** why it matters — what it changes in your play */
  why: L10n
  /** systems and openings: their distinguishing features and how they are set up */
  features?: L10n
  match: { en: string[]; es: string[] }
  /** an example position (FEN) shown on the term's card */
  fen?: string
  /** systems and openings: the moves that set them up (SAN from the start), shown on a mini board */
  setup?: string
  /** the system id in the lessons, for links to its levels, drill and exam */
  system?: string
  /** related terms (ids), shown as links on the card */
  see?: string[]
}

export const TERMS: Term[] = [...SYSTEM_TERMS, ...OPENINGS_E4_TERMS, ...OPENINGS_D4_FLANK_TERMS, ...TACTICS_TERMS, ...STRATEGY_TERMS, ...ENDGAME_TERMS, ...GENERAL_TERMS]
