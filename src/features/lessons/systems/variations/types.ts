import type { L10n } from '../../lessonData'

/**
 * A system's variation decision tree, told from the trainee's chair. The tree's shape comes from
 * the system's drill lines (drills.json): every point where the opponent's replies differ is a
 * branch, and each branch reply is a variation node. What is authored here is the teaching per
 * node: what their choice means for YOU, your plan, what to watch for, and an example.
 *
 * Positions are written as the SAN moves that reach them (checked legal), never as FENs, and are
 * matched by EPD — a transposition lands in the same node.
 */
export interface VariationNode {
  /** stable slug, unique in the system: overlay path `variations.<system>.<id>.<field>` */
  id: string
  /** SAN from the start position to the node's position (just after the opponent's defining move) */
  line: string
  /** other lines that land in this variation: sibling replies that teach the same thing */
  also?: string[]
  /** 'trap': the opponent erred — the tone is "punish it", not "your plan" */
  kind?: 'variation' | 'trap'
  /** short name in the trainee's words, ≤ 40 characters: "…g6: they fianchetto" */
  name: L10n
  /** what their choice means for you, ≤ 140 characters, second person */
  you: L10n
  /** your plan from here, ≤ 140 characters, second person */
  plan: L10n
  /** the plan drawn on the board, from the node's position: 'b1c3 e2e4' */
  planArrows?: string
  /** their threat or idea to watch for, ≤ 140 characters */
  watch?: L10n
  /** their idea drawn on the board (red), from the node's position */
  watchArrows?: string
  /** a short example continuation from the node's position, stepped through on a small board */
  example?: { moves: string; caption: L10n }
}

export interface SystemVariations {
  system: string
  /** the system's general plan: shown before any branch and as the fallback off the tree */
  root: { you: L10n; plan: L10n; planArrows?: string }
  nodes: VariationNode[]
}

/** The coach's text caps (English), enforced by the checker so the card never needs truncating. */
export const CAPS = { name: 40, you: 140, plan: 140, watch: 140, caption: 140 } as const
