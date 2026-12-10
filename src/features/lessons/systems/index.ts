import type { L10n, Lesson } from '../lessonData'
import { LONDON, LONDON_INFO } from './london'
import { STONEWALL, STONEWALL_INFO } from './stonewall'
import { QUEENS_GAMBIT, QUEENS_GAMBIT_INFO } from './queens-gambit'
import { CATALAN, CATALAN_INFO } from './catalan'
import { ITALIAN, ITALIAN_INFO } from './italian'
import { VIENNA, VIENNA_INFO } from './vienna'
import { ENGLISH, ENGLISH_INFO } from './english'
import { CARO_KANN, CARO_KANN_INFO } from './caro-kann'
import { SICILIAN, SICILIAN_INFO } from './sicilian'
import { FRENCH, FRENCH_INFO } from './french'
import { PIRC, PIRC_INFO } from './pirc'
import { SLAV, SLAV_INFO } from './slav'
import { KINGS_INDIAN, KINGS_INDIAN_INFO } from './kings-indian'
import { NIMZO, NIMZO_INFO } from './nimzo'
import { DUTCH, DUTCH_INFO } from './dutch'
import { ANTI_LONDON, ANTI_LONDON_INFO } from './anti-london'
import { BEAT_CARO_KANN, BEAT_CARO_KANN_INFO } from './beat-caro-kann'
import { BEAT_CATALAN, BEAT_CATALAN_INFO } from './beat-catalan'
import { BEAT_DUTCH, BEAT_DUTCH_INFO } from './beat-dutch'
import { BEAT_ENGLISH, BEAT_ENGLISH_INFO } from './beat-english'
import { BEAT_FRENCH, BEAT_FRENCH_INFO } from './beat-french'
import { BEAT_ITALIAN, BEAT_ITALIAN_INFO } from './beat-italian'
import { BEAT_KINGS_INDIAN, BEAT_KINGS_INDIAN_INFO } from './beat-kings-indian'
import { BEAT_NIMZO, BEAT_NIMZO_INFO } from './beat-nimzo'
import { BEAT_PIRC, BEAT_PIRC_INFO } from './beat-pirc'
import { BEAT_QUEENS_GAMBIT, BEAT_QUEENS_GAMBIT_INFO } from './beat-queens-gambit'
import { BEAT_SICILIAN, BEAT_SICILIAN_INFO } from './beat-sicilian'
import { BEAT_SLAV, BEAT_SLAV_INFO } from './beat-slav'
import { BEAT_STONEWALL, BEAT_STONEWALL_INFO } from './beat-stonewall'
import { BEAT_VIENNA, BEAT_VIENNA_INFO } from './beat-vienna'
import { RUY_LOPEZ, RUY_LOPEZ_INFO } from './ruy-lopez'
import { ALEKHINE, ALEKHINE_INFO } from './alekhine'
import { KINGS_INDIAN_ATTACK, KINGS_INDIAN_ATTACK_INFO } from './kings-indian-attack'
import { GRUNFELD, GRUNFELD_INFO } from './grunfeld'
import { MORRA_GAMBIT, MORRA_GAMBIT_INFO } from './morra-gambit'
import { PETROFF, PETROFF_INFO } from './petroff'
import { BENONI, BENONI_INFO } from './benoni'
import { BERLIN, BERLIN_INFO } from './berlin'
import { SCANDINAVIAN, SCANDINAVIAN_INFO } from './scandinavian'
import { TROMPOWSKY, TROMPOWSKY_INFO } from './trompowsky'
import { BEAT_SCANDINAVIAN, BEAT_SCANDINAVIAN_INFO } from './beat-scandinavian'
import { BEAT_ALEKHINE, BEAT_ALEKHINE_INFO } from './beat-alekhine'
import { QUEENS_GAMBIT_DECLINED, QUEENS_GAMBIT_DECLINED_INFO } from './queens-gambit-declined'

/**
 * Opening systems taught as paths of levels: level 1 is the setup and the WHY behind every
 * move, level 2 the middlegame plans, level 3 the traps and tactics the system breeds. Each
 * system is one file exporting its lessons; register it here and in SYSTEMS below.
 */
export interface SystemInfo {
  id: string
  /** who plays it */
  side: 'w' | 'b'
  /** what it is played against: 1.e4 or 1.d4 defences, or White's own first move */
  family: 'white-d4' | 'white-e4' | 'white-flank' | 'vs-e4' | 'vs-d4' | 'beat'
  /** 'beat' systems: the system this one is played against — its logic seen from across the board */
  counters?: string
  name: L10n
  /** one line: the system's point, shown on its card */
  tagline: L10n
}

export const SYSTEMS: SystemInfo[] = [
  LONDON_INFO,
  STONEWALL_INFO,
  QUEENS_GAMBIT_INFO,
  CATALAN_INFO,
  ITALIAN_INFO,
  VIENNA_INFO,
  ENGLISH_INFO,
  CARO_KANN_INFO,
  SICILIAN_INFO,
  FRENCH_INFO,
  PIRC_INFO,
  SLAV_INFO,
  KINGS_INDIAN_INFO,
  NIMZO_INFO,
  DUTCH_INFO,
  ANTI_LONDON_INFO,
  BEAT_CARO_KANN_INFO,
  BEAT_CATALAN_INFO,
  BEAT_DUTCH_INFO,
  BEAT_ENGLISH_INFO,
  BEAT_FRENCH_INFO,
  BEAT_ITALIAN_INFO,
  BEAT_KINGS_INDIAN_INFO,
  BEAT_NIMZO_INFO,
  BEAT_PIRC_INFO,
  BEAT_QUEENS_GAMBIT_INFO,
  BEAT_SICILIAN_INFO,
  BEAT_SLAV_INFO,
  BEAT_STONEWALL_INFO,
  BEAT_VIENNA_INFO,
  RUY_LOPEZ_INFO,
  ALEKHINE_INFO,
  KINGS_INDIAN_ATTACK_INFO,
  GRUNFELD_INFO,
  MORRA_GAMBIT_INFO,
  PETROFF_INFO,
  BENONI_INFO,
  BERLIN_INFO,
  SCANDINAVIAN_INFO,
  TROMPOWSKY_INFO,
  BEAT_SCANDINAVIAN_INFO,
  BEAT_ALEKHINE_INFO,
  QUEENS_GAMBIT_DECLINED_INFO,
]

export const SYSTEM_LESSONS: Lesson[] = [...LONDON, ...STONEWALL, ...QUEENS_GAMBIT, ...CATALAN, ...ITALIAN, ...VIENNA, ...ENGLISH, ...CARO_KANN, ...SICILIAN, ...FRENCH, ...PIRC, ...SLAV, ...KINGS_INDIAN, ...NIMZO, ...DUTCH, ...ANTI_LONDON, ...BEAT_CARO_KANN, ...BEAT_CATALAN, ...BEAT_DUTCH, ...BEAT_ENGLISH, ...BEAT_FRENCH, ...BEAT_ITALIAN, ...BEAT_KINGS_INDIAN, ...BEAT_NIMZO, ...BEAT_PIRC, ...BEAT_QUEENS_GAMBIT, ...BEAT_SICILIAN, ...BEAT_SLAV, ...BEAT_STONEWALL, ...BEAT_VIENNA, ...RUY_LOPEZ, ...ALEKHINE, ...KINGS_INDIAN_ATTACK, ...GRUNFELD, ...MORRA_GAMBIT, ...PETROFF, ...BENONI, ...BERLIN, ...SCANDINAVIAN, ...TROMPOWSKY, ...BEAT_SCANDINAVIAN, ...BEAT_ALEKHINE, ...QUEENS_GAMBIT_DECLINED]
