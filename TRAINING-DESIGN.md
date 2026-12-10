# Training design — the reference implementations and how Learn Chess Free mirrors them

This file is the durable memory of what the user asked for and why, with the exact mechanics of the
two reference apps. Read this first after any context reset. It is product truth, not implementation
notes — the implementation moves, the loop stays.

## The user's standing requirements (verbatim, in their order)

1. "I need the TRAINING and the LOGIC for how to complete something like this" — bare practice
   against an engine with no taught method is worthless. Every technique must be taught step by
   step, interactively, before it is drilled.
2. "I need an UNDO button with the 3 stars like in chess.com" — undo is free and universal:
   buttons, Cmd/Ctrl+Z (desktop), swipe-left = undo / swipe-right = redo (touch).
3. "teach technique through repetition and going over worst moves exactly like they do in Lotus
   chess" — repetition of the exact position that beat you, plus move-level review of the worst
   move, while the position is still warm.
4. "during openings I need to somehow know the LOGIC behind what the FINAL goal or strategy behind
   each move is — WHY are we playing this way and not that way" — every move in opening training
   must carry its purpose. Not what — why. **This is the current top priority.**
5. "GAMIFY EVERYTHING like examples I showed you" — the feedback density, stars, combos, XP pops,
   streak forgiveness from the gamification system (PRD §4b) applied to every training surface.

## Reference 1: chess.com lessons

- Interactive steps: a position, a short instruction, you play the move yourself. Wrong moves snap
  back with explanation, never punishment.
- Undo always available, free, unlimited.
- 1–3 stars per lesson by performance (mistakes/hints cost stars). Stars visible during the lesson
  and on completion. Replaying for a better score is normal behavior.
- Teaching text explains WHY a move works, not just which move.

## Reference 2: Lotus Chess (mobile trainer, verified from lotuschess.com + user reviews 2026)

- **Playouts, not solutions**: endgames are trained by playing positions out against a human-like
  engine, never by reading the answer. (60+ endgame lessons, 180+ positions.)
- **Spaced repetition**: "positions come back until you can apply them in a real game."
- **Repetition within a session**: the same line/position repeats until it sticks; users ask for
  even more of this ("repeat the same basic line 5–6 times").
- **Worst-move review from your own games**: analysis finds mistakes move by move and training
  follows your real weaknesses.
- Duolingo-grade feedback density: daily goals, streaks, short sessions, everything celebrates.
- Openings: lines picked from 100M+ real games — "what people actually play", built from YOUR games.

## Reference 3: Dr. Wolf (the coaching model — THE PRIMARY LENS)

The user's words: "TEACH ME as we go the way Dr Wolf does. This is primarily a TEACHING ENGINE."

Dr. Wolf's method — a coach present during the activity, not a grader after it:

- **In-the-moment explanations**: while you play, the coach explains what just happened and why —
  "your opponent's queen is undefended", "this move is strong because it attacks two pieces".
  Feedback lands with the move that caused it, never in a post-game summary only.
- **Mistake intervention with takeback**: blunder and the coach stops you, explains what you missed,
  and offers to take it back — the lesson happens AT the decision point, and undo is the vehicle.
- **Hints that teach**: a hint is not the move — it is the idea ("look at the back rank") so the
  user still finds the move himself.
- **Named concepts in context**: when a fork/pin/zwischenzug appears, the coach names it there and
  then — vocabulary attaches to live positions, not to flashcards.
- **Warmth without judgement**: the coach never scolds, always explains. Praise names what was done
  right ("you developed with tempo") so it reinforces the concept, not the ego.

Every training surface in Learn Chess Free should be measured against this: does the user learn WHY at
the moment of decision? If a surface only grades, it is unfinished.

## How Learn Chess Free implements the loop today (merged, verified)

- **Lessons teach**: interactive puzzle steps with scripted replies walk the technique end to end
  before any engine practice. Teaching text explains the why. Every position/move in KQ-vs-K is
  tablebase-verified optimal — chess correctness is non-negotiable (verify against
  `https://tablebase.lichess.ovh/standard?fen=…`, moves[] is best-first, most-negative dtm = slowest).
- **The endgame trainer drills**: generated fresh positions (never memorizable), SM-2 scheduling
  brings patterns back, the defending engine strength-ramps with your successes.
- **Failure → worst-move review → redo the SAME position**: `analyzeEndgameFailure` re-scores the
  try's last moves at full strength and shows the biggest win%-drop with the best move; the primary
  button re-serves the exact failed position (repair rep: half XP, no re-grade, no combo). Only
  after converting it does the stream move on. This is the Lotus loop, verbatim.
- **Undo/redo everywhere in practice**: undo pops user move + engine reply back to the exact
  decision point; redo replays the recorded sequence without re-searching. cmd/ctrl+z, ctrl+shift+z,
  ctrl+y, swipe left/right, buttons. Free forever — taking back is learning, never a penalty.
- **Stars**: lessons score 1–3 (mistake costs 2, hint costs 1), best-run persisted, live in the
  header, big on completion, on hub cards.
- **Handoff architecture**: lesson teaches → completion links to the endgame drill → SM-2 retains.

## The opening-logic gap (next build, user priority)

Opening training currently grades moves right/wrong with no per-move reasoning. The theory sheets
(PR #34) explain the pack-level plan but the user needs it AT THE MOVE, DURING drilling:

- every trained move should answer "why this move" — what it fights for, what it prevents, what
  the plan is if it lands
- every deviation by the opponent should answer "why punish it this way"
- wrong answers in drill should explain why the repertoire move is the repertoire move

Data sources already in repo: `STARTER_PACKS` notes (`packs.<pack>.<line>x<ply>` overlay keys — the
machinery exists and the i18n test enforces coverage), `suggestLines`, opening explorer weights.
The gap: surfacing per-move explanations inside the drill UI at the moment the move is played or
missed, and filling the content for the lines the user actually trains.

## The audit (2026-12-07) and the build order — Lotus × Dr. Wolf for ADHD brains

The target product in the user's words: "lotus and dr wolf's love child for ADHD people with full
GAMIFICATION." Dr. Wolf's key mechanic they named: "makes a note of where you make mistakes and
positions for me to train."

### What already exists (verified in code)

- openings drill: WhyLine (authored pack note wins, generic principle fallback), OpponentLine,
  Lotus progress bar, XP pops, combos, in-session repetition of misses
- endgames: generated positions, SM-2, strength ramp, undo/redo, redo-this-position, failureWhy
- lessons: interactive teaching steps, undo/redo, stars, worst-move post-mortem, drill handoff
- review: per-move classification + explainMove explanations of game blunders
- drillAttempts table already logs every training answer (epd, correct, kind) — raw mistake data

### The gaps, in build order

1. **THE MISTAKE BOOK** (Dr. Wolf core — nothing surfaces it): mistakes anywhere must become
   trainable positions. Sources: opening drill misses (correct move known free), game blunders
   from review (best move known), puzzle failures. One SM-2 mistake-card deck, one trainer surface
   that re-serves the position as a mini-puzzle until clean, full gamification. Cross-session,
   cross-source — the single keystone that turns grading into teaching.
2. **Opening logic depth** ("most of all during openings I need the LOGIC, the FINAL goal, WHY
   this way and not that way"): only 29 authored notes across 4 packs. Expand notes to every
   instructive move of the lines the user trains (Italian white first — their repertoire), plan
   banner with the line's strategic goal visible through the walk, opponent-deviation logic
   (what their move threatens, why our reply punishes it).
3. **Puzzles teach why**: after solving/failing, name the pattern (fork/pin/skewer — detectors
   already exist in chess/tactics) in one line, so vocabulary attaches to live positions.
4. **Remaining mate lessons** get the KQ-vs-K treatment (kr-vs-k, two-rooks, kbbk…) —
   tablebase-verified interactive steps.
5. **Play-vs-bot coaching** deepened toward Dr. Wolf live commentary (Coach machinery exists,
   audit depth later).

### Non-negotiables when touching training surfaces

- Chess correctness: every taught move must be verified (tablebase ≤7 pieces, engine otherwise).
  Never teach a move that is merely "fine" when a strictly-best one exists; when several moves are
  equally best, either accept all of them or pick a position where the idea is unique.
- Feedback is about moves, never the person. Mistakes cost nothing but a star; undo is free.
- Mobile-first: full text visible, never truncated.
- Content is authored en+es inline; fr/it/zh/ja/pl get overlay translations in
  `src/i18n/content/<lang>.json` — the parity test enforces exact coverage, so a new lesson means
  writing all five overlays in the same commit. Notation stays English algebraic everywhere.
- Verify live in a browser before shipping: drive the actual moves, don't reason about them.
- Never deploy. Commit verified checkpoints on feature branches, squash-merge PRs to the FORK
  (demetre19/open-chess) — never to jupiutrera upstream. `gh pr create --repo demetre19/open-chess`.
