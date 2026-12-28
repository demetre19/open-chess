import { kvGet, kvSet } from '../../db/db'
import { gradeIdea, type IdeaStates, type WhyKey } from './logic'

/** Idea-level SM-2 state (pattern D): one record per why-key, kept in kv beside the other progress records. */
const KEY = 'logic-ideas:v1'

export async function loadIdeaStates(): Promise<IdeaStates> {
  try {
    return (await kvGet<IdeaStates>(KEY, {})) ?? {}
  } catch {
    return {}
  }
}

export async function saveIdeaStates(states: IdeaStates): Promise<void> {
  try {
    await kvSet(KEY, states)
  } catch {
    // storage unavailable: the in-memory state still drives the session, the failure stays visible in devtools
    console.warn('idea states could not be saved')
  }
}

/** Grade one idea answer and persist it; returns the updated map for optimistic UI state. */
export async function recordIdeaAnswer(states: IdeaStates, idea: WhyKey, correct: boolean): Promise<IdeaStates> {
  const next: IdeaStates = { ...states, [idea]: gradeIdea(states[idea], correct) }
  void saveIdeaStates(next)
  return next
}
