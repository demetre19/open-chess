import type { Lesson } from '../lessonData'
import { STRATEGY_LESSONS } from './strategy'
import { TACTICS_LESSONS } from './tactics'

/**
 * Lessons distilled from books and video courses that are not opening systems: strategy
 * (imbalances, structures, plans), tactics (patterns and how to calculate them) and endgames.
 * Each track is one file exporting Lesson[] in the flat categories; register it here.
 */
export const TRACK_LESSONS: Lesson[] = [...STRATEGY_LESSONS, ...TACTICS_LESSONS]
