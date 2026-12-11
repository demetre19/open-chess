/**
 * Pawn Evolution — backend. Your learning piece evolves Pawn -> Knight -> Bishop -> Rook ->
 * Queen -> King -> Golden Pawn. The stage is DERIVED from systems that already exist (XP
 * level, mastery total, achievements), so existing progress is never migrated, reset or
 * lost: a veteran's piece simply wakes up at the stage their learning already earned.
 * The only stored state is cosmetic: 'pawnStyle' kv {color, gear, floor} — the equipped
 * colour/gear and the placement floor (where a first-time answer said you start).
 *
 * The Golden Pawn is the full-circle finale: it replaces the King when the mastery atlas
 * is complete (every track at level 10) — the piece you started as, made gold.
 */
export const STAGE_IDS = ['pawn', 'knight', 'bishop', 'rook', 'queen', 'king', 'golden-pawn'] as const
export type StageId = (typeof STAGE_IDS)[number]

/** XP level at which each form unlocks (levelOf: L3=400xp, L6=2500, L10=8100, L15=19600, L25=57600). */
export const STAGE_MIN_LEVEL = [1, 3, 6, 10, 15, 25]

export const STAGE_GLYPHS = ['♟', '♞', '♝', '♜', '♛', '♚', '♟']

/** mastery total (12 tracks x 10) that completes the atlas and crowns the Golden Pawn */
export const GOLDEN_MASTERY_TOTAL = 120

export function stageForLevel(level: number): number {
  let idx = 0
  STAGE_MIN_LEVEL.forEach((min, i) => {
    if (level >= min) idx = i
  })
  return idx
}

/** Effective evolution: XP stage, never below the placement floor; Golden Pawn at full mastery. */
export function evolutionOf(level: number, floor = 0, masteryTotal = 0): number {
  if (masteryTotal >= GOLDEN_MASTERY_TOTAL) return STAGE_IDS.length - 1
  return Math.max(stageForLevel(level), Math.min(Math.max(0, floor), STAGE_MIN_LEVEL.length - 1))
}

export type PlacementChoice = 'new' | 'knows' | 'regular'

/** Where a first-time answer puts your starting piece, nudged up by signals already stored. */
export function placementFloor(choice: PlacementChoice, signals: { xpLevel: number; lessonsDone: number }): number {
  let floor = choice === 'new' ? 0 : choice === 'knows' ? 1 : 2
  if (signals.lessonsDone >= 5) floor = Math.max(floor, 1)
  if (signals.xpLevel >= 6) floor = Math.max(floor, 2)
  return floor
}

export interface PawnStyle {
  color?: string
  gear?: string[]
  floor?: number
  style?: string
}

export interface ColorDef {
  id: string
  css: string
}

export const COLORS: ColorDef[] = [
  { id: 'classic', css: '#454b57' },
  { id: 'noir', css: '#15151a' },
  { id: 'crimson', css: '#b3352c' },
  { id: 'azure', css: '#2f6fb2' },
  { id: 'emerald', css: '#1f8a5b' },
  { id: 'royal', css: '#c9a227' },
]

export interface DressStats {
  xpLevel: number
  achCount: number
  notationLv: number
  endgameLv: number
}

export function colorUnlocked(id: string, s: DressStats): boolean {
  switch (id) {
    case 'classic':
      return true
    case 'noir':
      return s.xpLevel >= 3
    case 'crimson':
      return s.achCount >= 5
    case 'azure':
      return s.notationLv >= 2
    case 'emerald':
      return s.endgameLv >= 3
    case 'royal':
      return s.xpLevel >= 15
    default:
      return false
  }
}

export type GearIconKey = 'sword' | 'crown' | 'shield' | 'flame' | 'medal' | 'brain' | 'cap' | 'star'

export interface GearDef {
  id: string
  /** the existing achievement that earns this gear */
  achievement: string
  icon: GearIconKey
}

export const GEAR: GearDef[] = [
  { id: 'sword', achievement: 'first-win', icon: 'sword' },
  { id: 'champion-blade', achievement: 'flawless-game', icon: 'sword' },
  { id: 'crown', achievement: 'pawn-promotion', icon: 'crown' },
  { id: 'endgame-crown', achievement: 'first-endgame-convert', icon: 'crown' },
  { id: 'shield', achievement: 'mistakes-5-mastered', icon: 'shield' },
  { id: 'flame', achievement: 'gym-streak-15', icon: 'flame' },
  { id: 'medal', achievement: 'level-5', icon: 'medal' },
  { id: 'brain', achievement: 'puzzle-level-3', icon: 'brain' },
  { id: 'cap', achievement: 'lessons-5', icon: 'cap' },
  { id: 'star', achievement: 'gym-perfect-run', icon: 'star' },
]

/** Gear owned right now: the achievements behind it are already unlocked. */
export function ownedGear(unlocked: Record<string, unknown>): string[] {
  return GEAR.filter((g) => g.achievement in unlocked).map((g) => g.id)
}

/** The training road: each evolution stage's syllabus steps, all existing surfaces. */
export interface RoadStep {
  to: string
  label: string
}

export const ROAD: { stage: StageId; steps: RoadStep[] }[] = [
  {
    stage: 'pawn',
    steps: [
      { to: '/lessons/notation', label: 'notation' },
      { to: '/lessons', label: 'basics' },
    ],
  },
  {
    stage: 'knight',
    steps: [
      { to: '/lessons', label: 'checkmates' },
      { to: '/puzzles/rated?theme=mateIn1', label: 'mate1' },
    ],
  },
  {
    stage: 'bishop',
    steps: [
      { to: '/lessons', label: 'tactics' },
      { to: '/puzzles/rated?theme=hangingPiece', label: 'hanging' },
    ],
  },
  {
    stage: 'rook',
    steps: [
      { to: '/endgames', label: 'endgames' },
      { to: '/puzzles/rated?theme=rookEndgame', label: 'rookEnding' },
    ],
  },
  {
    stage: 'queen',
    steps: [
      { to: '/openings', label: 'openings' },
      { to: '/lessons', label: 'strategy' },
    ],
  },
  {
    stage: 'king',
    steps: [
      { to: '/training', label: 'training' },
      { to: '/puzzles/rush/3', label: 'rush' },
    ],
  },
  {
    stage: 'golden-pawn',
    steps: [{ to: '/journey', label: 'mastery' }],
  },
]

export const STYLE_IDS = ['goblin', 'eldritch', 'steampunk'] as const
export type StyleId = (typeof STYLE_IDS)[number]

/** The chosen character set (stored in pawnStyle); anything unknown falls back to goblin. */
export function resolveStyle(id: string | undefined): StyleId {
  return (STYLE_IDS as readonly string[]).includes(id ?? '') ? (id as StyleId) : 'goblin'
}

/** Which piece sprite a stage renders: the Golden Pawn is the pawn, made gold. */
export function stagePiece(stage: number): string {
  return stage >= STAGE_IDS.length - 1 ? 'pawn' : STAGE_IDS[Math.max(0, stage)]
}
