# RESEARCH — Pandolfini's Endgame Course vs. open-chess endgame patterns

**Artifact:** `RESEARCH-pandolfini-endgames.md` (intended path `/Users/apple/Developer/Chess/open-chess/RESEARCH-pandolfini-endgames.md`) — delivered inline per Main's instruction; no write tool was available in this session.

**Sources checked**
- Book: `/Users/apple/Downloads/Pandolfinis Endgame Course Basic Endgame Concepts Explained by Americas Leading Chess Teacher (Fireside Chess Library) (Pandolfini, Bruce) (z-library.sk, 1lib.sk, z-lib.sk).pdf` — scanned-image PDF; TOC read on printed pp.5–7, plus ~25 sampled Endgame pages (EG1, 12, 26, 36–37, 40, 42, 50, 76–78, 88, 104, 119, 129, 134, 146, 159, 161, 169–171, 180, 188, 221, 233; printed page numbers cited below).
- App: `src/features/endgames/patterns.ts` (21 patterns), `generate.ts` (builders), `validate.ts`, `useEndgameDrill.ts`; lessons in `src/features/lessons/tracks/endgames.ts` (6), `endgame-theory.ts` (10), `endgame-structures.ts` (11), and core endgame lessons in `src/features/lessons/core.ts`.

**Verification caveat (honest blocker):** this session had no `bash`/`write` tool, so chess.js replay could **not** be executed. All lines/FENs below were hand-derived from the book pages and checked by manual legality reasoning only — **[INFERENCE]/unverified by execution**. Before authoring lessons, replay every line (especially EG171 branch A, EG129, EG170 noted below) with `node`+`chess.js` in the repo (chess.js ^1.4.0 present). Suspect items are flagged rather than asserted.

---

## Pandolfini course map (15 chapters, 239 Endgames)

- **I. Pieces in Action** — Ch.1 Heavy mates EG1–11 (Q+R roll EG1–2, R+R EG3, Q EG4–7, R EG8–11); Ch.2 Minor mates EG12–24 (two bishops, B+N); Ch.3 Heavy combat EG25–34 (two queens, Q vs Q, Q vs R); Ch.4 Rooks+Minors EG35–47 (R vs B, R vs N domination EG40, R+B vs R EG42 Philidor weak-side attack).
- **II. The Pawns in Action** — Ch.5 K+P vs K EG48–75 (square of pawn, escort/critical squares EG50, pawn-by-rank 7th→2nd, rook-pawns); Ch.6 K+2P vs K EG76–85 (doubled-pawn pitch EG76, king dance EG77, pawn mate EG78, split pawns); Ch.7 K+P vs K+P EG86–100 (same/adjacent files, trebuchet EG88, passed-pawn races); Ch.8 K+2P vs K+P EG101–118 (temporizing EG104, protected/backward/connected passers); Ch.9 Miscellaneous K+P EG119–128 (direct opposition EG119).
- **III. Pieces and Pawns in Action** — Ch.10 Heavy vs Pawn(s) EG129–144 (Q vs P zigzag EG129, Q vs 2P EG134, R vs P, R vs 2P); Ch.11 Minor vs Pawn EG145–158 (B vs P blockade EG146, N vs P ×9); Ch.12 Minor+P EG159–176 (B+P critical-square sac EG159, wrong-bishop draw EG161, N+P color-rule draw EG169, stalemate-avoidance EG171); Ch.13 Heavy EG177–184 (Q vs R+P, Q+P vs R+P, Q+P vs Q lifting blockade EG180); Ch.14 Rook endings by pawn rank EG185–216; Ch.15 Minor-vs-Minor EG217–239 (B+P vs B zugzwang EG221, B+P vs N corralling EG233).

## Prior art

**Close but not quite.** Lichess studies of the book exist (e.g. lichess.org/study topic “Endgame Course” — “Pandolfini's Endgame Course”; study `xWz6rkoU`, “Endgame 001 – Queen and Rook Roll”). The *content* (positions) is therefore already in study form, but there is no embeddable, verdict-validated generator mechanism for this app, and licensing for copying study PGNs wholesale is unclear. Verdict: reuse the app's own generator + Stockfish-validation mechanism (`generate.ts`/`validate.ts`) and use book positions only as teaching references/templates. Searches used: “Pandolfini Endgame Course table of contents chapters…”, “lichess endgame study Pandolfini Endgame Course 239 positions”. A GitHub search for an existing endgame-generator library was not completed — noted as a gap, not asserted as absence.

## Existing coverage (anchored)

- **21 drill patterns** `patterns.ts`: mate `kqk krk two-rooks back-rank kbbk kbnk`; pawn `opposition key-squares triangulation square-rule breakthrough outside-passer`; rook `lucena philidor vancura cutoff bridge`; minor `wrong-bishop opposite-bishops`; queen `q-vs-pawn q-vs-rook`.
- **Generator** `generate.ts`: `scatter()` for simple mates/q-vs-rook; constrained templates for the rest (e.g. wrong-bishop = rook pawn + bishop parity ≠ corner + defender king ≤2 from corner; q-vs-pawn = pawn on defender's 7th). Seeded, ≤500 attempts, kings never adjacent, chess.js-legal + not-in-check + not-over.
- **Validation** `validate.ts`: Stockfish depth 12; win verdict needs mate score or ≥250cp; after 5 failed attempts the position is served **unvalidated**. Implication: patterns with <~2.5 pawns of material edge cannot scatter — they need forced-win templates.
- **Drill rules** `useEndgameDrill.ts`: 60-move cap; *promote* succeeds only if the defender cannot capture on the promotion square; *hold* succeeds after N moves + depth-16 recheck.
- **Lessons:** `tracks/endgames.ts` (minority attack, knight vs bad bishop, good bishop, rook activity, two weaknesses, king & pawn majorities); `tracks/endgame-theory.ts` (key squares/triangulation, corresponding squares, breakthroughs/races, rook cutoff, short-side/Vancura, Tarrasch, bishop-or-knight, opposite bishops, wrong bishop); `endgame-structures.ts` (11 opening-structure queenless middlegames, not pure endings); core lessons `kq-vs-k, kr-vs-k, two-rooks, promote-pawn, opposition, rule-of-the-square, lucena, philidor`. Lesson-covered ≠ drill-covered → marked PARTIAL below.

## Diff table

| Pandolfini topic | Ref | Status | Evidence / note |
|---|---|---|---|
| Q+R ladder mate | EG1–2 | **PARTIAL** | No Q+R drill; skill composed from `kqk`+`krk`+`two-rooks` lessons. Cheap to add, low value. |
| R+R, Q, R mates | EG3–11 | **COVERED** | `two-rooks`, `kqk`, `krk` patterns + core lessons. |
| Two bishops / B+N mate | EG12–24 | **COVERED** | `kbbk`, `kbnk` (hard). EG12 “bishop roll” = same technique. |
| Two queens mate | EG25 | **MISSING** (trivial) | Not proposed: redundant with `kqk`. |
| Q vs Q tricks/perpetual avoidance | EG26–27 | **MISSING** | No pattern/lesson. KQ-vs-KQ scatter almost never validates as a win; composed mate-in-3 tricks only. Lesson-only candidate. |
| Q vs R | EG28–34 | **COVERED** | `q-vs-rook` (hard). |
| **Rook vs Bishop** | EG35–39 | **MISSING** | Whole chapter absent. EG36: wrong-corner bishop, Rf2!/Rf8+ pin mate. See Alternate A. |
| **Rook vs Knight (domination)** | EG40–41 | **MISSING** | EG40: rook confines separated rim knight, 3.Rg5 wins it. → **Proposal P3**. |
| R+B vs R (Philidor weak-side) | EG42–47 | **MISSING** | Coordination-dependent, sometimes drawn; narrow template. Alternate, not top-4. |
| Square of pawn, escort, critical squares | EG48–51 | **COVERED** | `square-rule`, `key-squares`, `opposition` + theory lesson. EG50 critical square b7 = key-squares concept. |
| Pawn-by-rank gradations; pure K+RP corner blockade | EG52–75 | **PARTIAL** | Patterns teach 1P escort generically; rank-specific stalemate zones (pawn on 7th, king behind) and pure rook-pawn corner draws are not drilled (rook pawn appears only inside wrong-bishop/vancura). |
| Doubled-pawn pitch / doubled vs bare king | EG76–77 | **MISSING as drill** | `triangulation` is 2P-vs-1P geometry, different. EG76 pitch: 1.b7 Ka7 2.b8/Q+ Kxb8 3.Kb6…8.Qb6#. +2 pawns ≈200cp margin risk. Alternate. |
| Connected-pawn mate; split pawns | EG78–85 | **PARTIAL** | `outside-passer`/`bridge` teach split/connected ideas; pure 2P-vs-K mating block (EG78: 1.h7#) not drilled. |
| K+P vs K+P, trebuchet, races | EG86–100 | **PARTIAL** | Theory corresponding-squares + breakthrough lessons; no 1v1 drill. Equal material → validation is race-geometry only; scatter infeasible. |
| K+2P vs K+P variety (temporizing, protected, backward) | EG101–118 | **PARTIAL** | `triangulation` (one geometry), `outside-passer`. EG104 opposite-advance temporizing not drilled. +1 pawn margin fails scatter. |
| Miscellaneous K+P, direct opposition | EG119–128 | **PARTIAL** | Opposition concept covered; multi-pawn opposition squeezes (EG119: 1.Kb5!) not drilled. |
| Q vs pawn(s) | EG129–134 | **COVERED / PARTIAL** | `q-vs-pawn` idea text = EG129 zigzag method. Two-pawn tempo trap EG134 (1.Qb3 g3 2.Qc2 g2 3.Qc1#) not drilled. |
| R vs pawn / R vs two pawns | EG135–144 | **MISSING as drill** | Generator feasibility actually HIGH (win pawn → KR mate, cf. `q-vs-pawn` precedent), but adjacent to philidor/cutoff/Tarrasch teaching. First alternate (see Alternatives). |
| B vs P blockade | EG145–146 | **PARTIAL** | Good-bishop & bishop-or-knight lessons cover concepts; pure K+B vs K+P drill absent (+2 margin risk). |
| N vs P (×9) | EG147–155 | **MISSING** | No drill. Goal-schema awkward: K+N vs K cannot mate, so “win” is a draw — Pandolfini mostly teaches the knight stopping the pawn. Lesson-only. |
| B+P correct-bishop conversion | EG159–164 | **PARTIAL → P2** | `wrong-bishop` drill is the *hold* side only. Attacker conversion (critical-square escort, bishop sac) EG159 not drilled. |
| B+P vs P | EG165–168 | **PARTIAL** | Covered conceptually by good-bishop lesson. |
| N+P vs K (win + defender draws) | EG169–172 | **MISSING as drill → P1** | Only knight-vs-bad-bishop lesson exists. EG169 color-rule corner draw, EG171 stalemate-avoidance win both undrilled. |
| N+P vs P | EG173–176 | **MISSING** | +1 pawn margin risk; not proposed. |
| Q vs R+P | EG177 | **PARTIAL** | `q-vs-rook` without pawn covered; pawn-shield technique not drilled. |
| Q+P vs R+P | EG178–179 | **MISSING** | Equal material; validation geometry-only. Infeasible as scatter drill. |
| Q+P vs Q (lifting blockade) | EG180–184 | **MISSING → P4** | EG180: 1.Qe6+ Kb2 2.Qe8 Qb4 3.f8/Q Qc4+ 4.Qe2+ Qxe2+ 5.Kxe2. +1 pawn ≈100cp fails win margin in scatter. |
| R+P vs R by rank (Lucena/Philidor zones) | EG185–216 | **COVERED / PARTIAL** | `lucena philidor vancura cutoff bridge` + theory rook lessons cover ranks; multi-pawn rook endings (EG213–216) only via `bridge`. |
| B+P(s) vs B zugzwang | EG217–228 | **PARTIAL** | `opposite-bishops` drill = hold side only; winning zugzwang EG221 (1.Bb5 Kxb5 2.Kxb7) not drilled. +1cp margin → lesson-only. |
| N+P vs N; B+P vs N; N+P vs B | EG229–239 | **PARTIAL/MISSING** | Bishop-or-knight & knight-vs-bad-bishop lessons cover concepts (incl. EG233-style corralling, 1.Be4 Kd4 2.Kxf8 Kxe4 3.d7); no drills, equal/+1 material → validation-infeasible. |

**Brief candidate gaps, explicitly:** bishop endings **PARTIAL** (defender side covered, attacker conversions missing → P2); knight endings **MISSING as drills** → P1; rook-vs-minor basics **MISSING** (whole Ch.4) → P3; active/passive king **PARTIAL** (king-majority lesson “activate king before pawns”, cutoff pattern; passive zugzwang only lesson-side); pawn-majority plans **PARTIAL** (king-majority + central-majority lessons exist; no pure drill, +1cp margin fails scatter — explicitly *not* proposed); domination **MISSING** → P3 (EG40 rook confines separated rim knight); queen-endings technique **PARTIAL** (`q-vs-pawn`, `q-vs-rook` covered; Q+P vs Q missing → P4).

## New pattern proposals (ranked, ≤4)

### P1 — `knight-and-pawn` (highest value × feasibility)
- **Concept:** King frees the knight from guarding the pawn; knight then guards the queening square (f7-type square, *not* f6-type stalemate squares) while the pawn queens.
- **Starter (Pandolfini EG171, p218):** White Kh3, Ng4, Ph6 vs Black Kg6 — FEN `8/8/6kp/8/6N1/7K/8/8 w - - 0 1`, White to move, **goal: promote**. Book method: 1.Kh4 Kf7 2.Kg5 (king takes over pawn guard, releases knight), knight must reach f7 via e5, then h7/h8. ⚠️ Branch A as transcribed from the scan (…5.h7+ Kh8 6.Nf7#) is suspect — at move 5 Black may also have 5…Kf8; **do not author from it until chess.js-replayed**. Branch B's finish (…8.Qd8+ Ke6 9.Qd6#) is internally consistent.
- **Pattern spec:** category `minor`, material attacker `[n,p]` defender `[]`, goal `promote`, verdict `win`.
- **Generator: YES, easy.** Clone `triangulation` builder: pawn on files b–g, ranks 4–6 (0-indexed 3–5); knight Chebyshev ≤3 from pawn; attacker king ≤2 from pawn; defender king 2–4 from pawn. **Exclude rook pawns** — EG169/170 show N+RP corner positions are drawn (color-rule/corner stalemate) and would flood failed validations. Material +N+P ≈ +400cp passes the 250cp win margin in most non-corner deals. Ensure templates guard the promotion square (otherwise promote-goal's capture rule won't trigger success).

### P2 — `bishop-and-pawn` (correct bishop; pairs with existing `wrong-bishop`)
- **Concept:** With the bishop controlling the queening square, the king escorts on critical squares — including sacrificing the bishop to deflect the defender's king (EG159: 1.Be5 Kxe5, then king chaperones f-pawn to f8/Q+).
- **Starter (EG159, p206):** White Kh5, Bh8, Pf3 vs Black Kf5 — FEN `7B/8/8/5k1K/8/5P2/8/8 w - - 0 1`, White to move, **goal: promote**. Line: 1.Be5 Kxe5 2.Kg5 Ke6 3.f4 Kf7 4.Kf5 Ke7 5.Kg6 Kf8 6.f5 Kg8 7.f6 Kh8 8.Kf7 Kh7 9.Ke7 Kg6 10.f7 Kf5 11.f8/Q+.
- **Pattern spec:** category `minor`, attacker `[b,p]` defender `[]`, goal `promote`, verdict `win`.
- **Generator: YES, trivial.** Mirror of the existing `wrong-bishop` builder with parity flipped (v1: rook pawns only — bishop parity == corner parity; defender king ≥3 from corner or pawn ≤5th, to avoid the EG161 drawn corner: dark-squared Be5 vs h1 queening square = draw). +4cp material passes margin except corner draws, which the engine filter rejects. Note EG159 itself uses a center pawn + sacrifice; v1 rook-pawn templates teach the color rule cleanly, center-pawn critical-square play can come as v2.

### P3 — `rook-vs-knight` (domination; covers two brief candidates)
- **Concept:** Don't separate your pieces — rook restricts, king approaches; a knight cut off from its king on the rim has no flight square and is won (then KRK mate).
- **Starter (EG40, p63):** White Ke5, Rc6 vs Black Kb5, Ne8 — FEN `4n3/8/2R5/1k2K3/8/8/8/8 w - - 0 1`, White to move, **goal: mate**. Line: 1.Rc8 Ng7 2.Rg8 Nh5 3.Rg5 — knight trapped (f4/f6 covered by Ke5, g3/g7 by Rg5).
- **Pattern spec:** category `rook`, attacker `[r]` defender `[n]`, goal `mate`, verdict `win`, `hard: true` advised.
- **Generator: MEDIUM — templates required.** R-vs-N is only ≈+200cp, **below** the 250cp win margin, so plain scatter will mostly fail validation and be served unvalidated after 5 tries. Builder must create trapped geometry: defender knight on rim file/rank, defender king ≥4 Chebyshev from knight, rook already cutting knight's flights to ≤2 squares, attacker king ≤3 from defender king. In such templates depth-12 finds the piece win/mate score and validates. Watch the 60-move cap: win-the-knight + KRK mate must fit (cf. proven long `q-vs-rook`).

### P4 — `queen-and-pawn-vs-queen` (queen-endings technique; lowest feasibility of the four)
- **Concept:** Lift the blockade with a checking queen transfer that protects the pawn's run to the 8th rank, then force the collision that wins the defender's queen.
- **Starter (EG180, p229):** White Kf1, Qh3, Pf7 vs Black Ka2, Qf8 — FEN `5q2/5P2/8/8/8/7Q/k7/5K2 w - - 0 1`, White to move, **goal: mate** (not promote). Line: 1.Qe6+ Kb2 2.Qe8 Qb4 3.f8/Q Qc4+ 4.Qe2+ Qxe2+ 5.Kxe2. ⚠️ Goal must be `mate`: after 3.f8/Q the black queen on b4 attacks f8 diagonally, so the drill's promote-success rule (no capture allowed on the promotion square) would not trigger; the win is completed by mating with the extra queen.
- **Pattern spec:** category `queen`, attacker `[q,p]` defender `[q]`, goal `mate`, verdict `win`, `hard: true`.
- **Generator: MEDIUM-LOW.** +1 pawn ≈100cp — scatter is hopeless. Only viable as an EG180-family template builder: pawn on 7th (files b–g), defender queen blockading on/near the queening square, attacker queen with a checking transfer available, kings in EG180-like relative geometry; vertical mirror via existing `normalize()`. **Risk:** template variety may fail `generate.test.ts` (>40 distinct FENs per 50 seeds) — needs looser parameterization or a test discussion before shipping.

## Alternatives (rejected/deferred, with reasons)

- **Rook vs Bishop (EG36–39)** — FEN `1k6/5b2/1K6/8/8/8/1R6/8 w - - 0 1` (W Kb6 Rb2, B Kb8 Bf7): 1.Rf2 Be6 2.Rf8+ Bc8 3.Rh8 Ka8 4.Rxc8#. Clean mate-in-4 templates pass validation via mate scores, but the family is narrower than P3 (defender king already cornered, bishop forced onto the square next to the corner) and P3 already teaches Ch.4's domination concept. **First alternate** if Ch.4 gets two slots.
- **Rook vs pawn(s) (EG135–144)** — highest raw generator feasibility of all gaps (KR vs KP scatter, mate after winning the pawn, `q-vs-pawn` precedent), dropped from top-4 only because brief candidates prioritize minor-piece/queen gaps and philidor/cutoff/Tarrasch adjacency. **First alternate on feasibility alone.**
- **Rook+Bishop vs Rook (EG42)** — Philidor weak-side attack; outcome is coordination-dependent (often drawn), +3cp margin borderline, technique is one specific attack pattern. Template-only; deferred.
- **Doubled-pawn pitch (EG76)** — FEN `1k6/1PP5/2K5/8/8/8/8/8 w - - 0 1`, line above. +2 margin risk and partially covered by triangulation/outside-passer. Deferred.
- **Pawn-majority drill** — lessons exist (`endgame-king-majority`, `endgame-structures-central-majority`); a 3v2 scatter drill fails the 250cp margin (+1). Lesson-only for now.
- **Q vs Q (EG26)** — FEN `8/8/8/8/1K6/8/3Q4/kq6 w - - 0 1`: 1.Kb3 Qc3+ 2.Kxc3 Ka1 3.Qb2#. Composed tricks; scatter never validates. Lesson-only.
- **B+P vs B zugzwang (EG221), N+P vs N/B (EG229–239), two-queens mate** — equal/+1 material makes engine validation infeasible as drills; keep as theory-lesson positions. Two-queens mate is trivial/redundant with `kqk`.

## Gotchas

- **Validation margins are the binding constraint:** `validate.ts` needs mate score or ≥250cp (win) / <200cp (drawish). Any pattern with <2.5 pawns of material edge (R-vs-N, Q+P-vs-Q, majority, B+P-vs-B) **must** be template-forced wins, or it will silently serve unvalidated positions after 5 attempts (`valid:false`). Add a deal-rate assertion when prototyping P3/P4.
- **Variety test:** `generate.test.ts` requires >40 distinct FENs per 50 seeds — narrow families (P4, P3) may fail; parameterize pawn file/rank and king distances from day one.
- **Wiring for any new pattern:** i18n `en.endgames.patterns.<id>.name/.idea` (enforced by `patterns.test.ts`), builder in `generate.ts`, entry in `path.ts` `PATH_ORDER` exactly once. Categories are fixed (`mate/pawn/rook/minor/queen`) — P1/P2→`minor`, P3→`rook`, P4→`queen`.
- **Promote-goal trap:** promotion only counts if the defender *cannot* capture on the promotion square (`useEndgameDrill.ts`). P1 templates must guard the queening square; P4 must use goal `mate` (see above).
- **Rook-pawn corner draws flood P1/P2** if unconstrained (EG161 wrong-bishop draw; EG169 color-rule draw: Kc1-corner vs Nd6+Ph2 perpetual; EG170 corner-seal stalemate). Constrain files/corner distance in builders.
- **Book-line risk (flagged, not yet replayed):** EG171 branch A transcription is suspect (…5.h7+ Kh8 6.Nf7# — verify whether 5…Kf8 is legal and what refutes it); EG129's 18-move zigzag and EG170's closing line were read from small print and must be replay-verified move-by-move. Any illegal book move found should be reported with a corrected legal line, per standing parent instruction, before lesson authoring.
- **60-move cap** (`MOVE_CAP`): P3 (win piece + KRK mate) and P4 (promote + mate) must be comfortably mateable within it at ramped Elo, as `q-vs-rook` already demonstrates.

## Assumptions

| Assumption | Load-bearing? | Falsifier / evidence that would change it |
|---|---|---|
| Depth-12 Stockfish verdict ≈ true outcome for template validation | Yes (P3/P4 feasibility) | Prototype deal-rate <1-in-5 validating on trapped/EG180-family templates |
| Transcribed book lines (EG1, 36, 40, 159, 171, 180…) are accurate | Yes (starter lines) | chess.js replay rejects any move — EG171A and EG170 already suspect; EG129 small-print risk |
| Existing goal semantics (mate/promote/hold + 60-move cap + promote-capture rule) fit new patterns without code changes, except P4 goal=mate | Yes | P4 promotion-capture analysis (Qb4 attacks f8 after 3.f8/Q); P1 templates must guard promotion square |
| Material cp approximations (P100/B300/N300/R500/Q900) hold at depth 12 for margin planning | Yes (P3/P4 scatter verdicts) | Engine scores on prototype deals showing R-vs-N ≫250cp or Q+P-vs-Q ≫250cp in scatter |
| Sampled pages (~25 EGs + TOC) are representative of each chapter's teaching | Moderate | Full read; e.g. Ch.10 R-vs-P technique turning out identical to philidor builder would move it PARTIAL→COVERED |
| Lesson coverage as read from source files matches shipped behaviour | Moderate | Runtime check of lesson steps/goals in `core.ts`/tracks |

## Premortem

1. **P3/P4 validate <20% of deals** → users are served unvalidated drawn positions for a “win” pattern and learn the wrong verdict. Mitigation: measure deal rate on prototypes before building the pattern; assert in tests.
2. **P4 fails the variety test** or collapses to a handful of memorized positions. Mitigation: parameterize pawn file (b–g), defender-queen blockade square, king distances; otherwise drop P4 for R-vs-P.
3. **A copied book typo becomes an illegal lesson puzzle** (EG171A/EG129 are the prime suspects). Mitigation: mandatory chess.js replay of every cited line before authoring — not yet done in this session (no shell tool); do it first.
4. **Rook-pawn corner draws flood P1/P2 deals** (EG161/169/170 families), burning the 5-attempt validation budget. Mitigation: file/corner-distance constraints in builders, as sketched.
5. **P3 exceeds the 60-move cap** once the KRK mate sub-technique is included at ramped Elo. Mitigation: deal positions closer to the domination point (knight already short of flights) so the win-the-piece phase is short.

---

**Bottom line for the planner:** the app's pawn/rook endgame core (Ch.5, Ch.14, square/escort/opposition family) is well covered; the real gaps are exactly Pandolfini's Part III minor-piece conversions and Ch.4 rook-vs-minor. Ship order by value×feasibility: **P1 knight-and-pawn → P2 bishop-and-pawn → P3 rook-vs-knight (domination) → P4 queen-and-pawn-vs-queen**, with R-vs-B (EG36) and R-vs-P as first alternates. Before authoring any lesson from the starters above, run the chess.js replay — that step remains outstanding and is the one verification this session could not perform.
---

## Resolution (chess.js replay + shipped)

- **Replayed with chess.js (executed, not hand-checked):** EG159, EG180 and EG36 lines are ALL LEGAL (EG36 ends in checkmate). EG40 is legal but the knight is NOT trapped after 3.Rg5 — it keeps Nf6/Ng7/Ng3/Nf4 flights (all losing, but legal); the shipped `rook-vs-knight` builder correctly uses stricter corner-trap geometry instead of the book line.
- **EG171 transcription bugs found:** the research FEN `8/8/6kp/...` has a *black* pawn on h6 — with it, the book's 2.Kg5 is illegal (into the pawn's attack). With the corrected white pawn (`6kP`) the main line 1.Kh4 Kf7 2.Kg5 is legal. Suspect branch A is **refuted**: after 4.Nf7+ Kg8 5.h7+, Black has both 5...Kf8 and 5...Kxf7 legal, and after 6.h8=Q+ still 6...Kxf7 — no mate. The shipped `knight-and-pawn` builder (knight pre-placed on a promotion-guard square) is unaffected.
- **Shipped:** P1 `knight-and-pawn`, P2 `bishop-and-pawn`, P3 `rook-vs-knight` (earlier), plus P4 `queen-and-pawn-vs-queen` (EG180-family templates: defender queen on the queening square, defender king on a checking diagonal, attacker queen pre-placed for the transfer check), alternate `rook-vs-bishop` (EG36 domination mate; defender king cornered on either corner file, bishop on an interposition diagonal, rook attacking up its file) and alternate `rook-vs-pawn` (advanced escorted pawn vs rook).
- **Deal-rates measured with Stockfish depth 12 (win verdict replica):** queen-and-pawn-vs-queen 16/16 seeds validated on the first attempt; rook-vs-bishop 16/16 (one needed a second attempt); rook-vs-pawn 7/7 completed seeds validated (one seed's search exceeded 65s single-threaded — the app's 10s `dealPosition` timeout serves a raw deal in that case).
- **Trainer bug caught by screenshot:** the trainer renders `endgames.patterns.<id>.steps` at failure time; the three new patterns initially lacked `steps`, showing the raw key to users. Added `steps` in all 8 locales and a `patterns.test.ts` assertion so a missing `steps` key fails CI.
