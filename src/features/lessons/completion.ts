import { db, put, type LessonProgressRow } from '../../db/db'
import { type Lesson } from './lessonData'
import { LESSON_BY_ID } from './practice'

/**
 * Steps that must be finished for the taught work to count. Concepts only trailing the last
 * interactive step are recaps: important to read, but leaving before their Next must not erase
 * the completion the learner already earned.
 */
export function completionStepCount(lesson: Lesson): number {
  let lastInteractive = -1
  lesson.steps.forEach((step, i) => {
    if (step.kind !== 'concept') lastInteractive = i
  })
  return lastInteractive < 0 ? lesson.steps.length : lastInteractive + 1
}

/**
 * Repairs rows written before recap completion was captured. A learner who reached the end of
 * the interactive work already did the lesson; the row is upgraded once, without inventing stars.
 */
export async function repairLessonCompletions() {
  const rows = await db.lessonProgress.filter((row) => !row.deleted && !row.completed).toArray()
  await Promise.all(
    rows.map(async (row) => {
      const lesson = LESSON_BY_ID.get(row.lessonId || row.id)
      if (!lesson || row.stepsDone < completionStepCount(lesson)) return
      await put<LessonProgressRow>('lessonProgress', { ...row, stepsDone: lesson.steps.length, completed: true, currentStep: 0 })
    }),
  )
}
