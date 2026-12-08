import type { Lesson } from '../lessonData'
import { ENDGAME_LESSONS } from './endgames'
import { STRATEGY_LESSONS } from './strategy'
import { TACTICS_LESSONS } from './tactics'
import { TRAPS_CLASSICS } from './traps-classics'
import { TRAPS_D4 } from './traps-d4'
import { TRAPS_DEFENCES } from './traps-defences'
import { TRAPS_OPEN } from './traps-open'

/**
 * Lessons distilled from books and video courses that are not opening systems: strategy
 * (imbalances, structures, plans), tactics (patterns and how to calculate them) and endgames.
 * Each track is one file exporting Lesson[] in the flat categories; register it here.
 */
export const TRACK_LESSONS: Lesson[] = [...ENDGAME_LESSONS, ...STRATEGY_LESSONS, ...TACTICS_LESSONS, ...TRAPS_CLASSICS, ...TRAPS_D4, ...TRAPS_DEFENCES, ...TRAPS_OPEN]
