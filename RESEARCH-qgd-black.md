# RESEARCH-qgd-black — Black QGD repertoire depth beyond `beat-queens-gambit`

Sources (scanned-image PDFs, read as page images; Rizzitano PDF page = book page + 1, McDonald PDF page = book page):
- James Rizzitano, *Chess Explained: The Queen's Gambit Declined* (Everyman) — Ch.3 Exchange & Blackburne (book pp.35–56), Ch.4 Ragozin & Vienna (pp.57–71), Ch.5 Semi-Tarrasch (pp.72–82), Ch.7 Tartakower (pp.96–108).
- Neil McDonald, *Starting Out: Queen's Gambit Declined* (Everyman 2006) — Ch.2 Tartakower (pp.25–63), Ch.6 Exchange Variation (pp.122–158).
- Existing in-repo system: `src/features/lessons/systems/beat-queens-gambit.ts` — main walk (`d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 b5`), Exchange recall walk (only to `...O-O O-O Re8`), traps lesson = Bxb5 grab + Ne4/Bxg5. This artifact is scoped to depth that file does **not** walk: Exchange minority mechanics, Vienna (`dxc4`), Semi-Tarrasch `...c5`, Tartakower hanging pawns, and two new traps. Do not re-walk the e3 Orthodox line.

## 1. Exchange Variation — main tabiya + minority attack

### 1A. Main tabiya (both books agree)
Rizzitano Ch.3 intro (book p.35): Exchange = `1 d4 d5 2 c4 e6 3 Nc3 Nf6 4 cxd5 exd5 5 Bg5 c6 6 e3 Be7 7 Nf3 Nbd7 8 Bd3 O-O`. McDonald Ch.6 intro (p.123) gives the identical sequence with the move-order note `5...c6 6 Qc2!` (White tries to stop `...Bf5`), then `6...Be7 7 e3 O-O 8 Bd3 Nbd7` (Diagram 1).

Verified SAN (diverges from existing trainee only after `5...c6`; existing file never plays White's `Qc2`/minority setup):
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. e3 Be7 7. Bd3 Nbd7 8. Nf3 O-O 9. O-O Re8`

Structure (Rizzitano p.37): pawns `c3/d4` vs `c6/d5` = Carlsbad. White's extra centre pawn (d4) + e3–e4/f2–f3 break vs Black's minority attack `b4-b5` vs c6. McDonald p.125 (quoting John Cox): White has two real breaks (minority attack; `e4` with `f3`) and Black has **none** — no `...e5/...c5` pawn break exists because the e- and c-pawns are gone. Black's strategy (McDonald p.125): centralise, trade pieces, wait.

### 1B. Minority-attack branch (diverges at White move 10–13)
Book example, fully legible — McDonald Game 32, Steinitz–Lee, London 1899 (p.126). Note the older move order (`6.Bxf6` before `cxd5`), teaching point for the pawn author: minority works against c6 in both move orders.
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Bxf6 Bxf6 7. cxd5 exd5 8. Qb3 c6 9. Bd3 Re8 10. Nge2 Nd7 11. Qc2 Nf8 12. O-O g6 13. b4 a6 14. a4 Be7 15. b5 axb5 16. axb5 Rxa1 17. Rxa1 f5?!`
McDonald p.126 verdict: `17...f5?!` is unmodern — Black should centralise pieces first: `17...Bd6` best; `17...c5! 18. dxc5 Bxc5 19. Rd1` gives White only IQP pressure. Include `17...c5` as the branch; treat `17...f5` as the trap-adjacent mistake (kingside pawn thrust before development).

Modern antidote sketch (Rizzitano Game 7 notes, book pp.42–44, after tabiya 1A): White prepares minority with `Rab1`+`b4`; Black answers `10...a5` (space, prepares `...b5` counter — Rizzitano p.39 credits Kramnik's early `...b5!?` then `...c5` with equal chances), `...Bd6` supporting `...c5`, and `...Ne6/Ng7` centralisation. Verified branch:
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. e3 Be7 7. Bd3 Nbd7 8. Nf3 O-O 9. O-O Re8 10. Rab1 a5 11. a3 Bd6 12. b4 c5 13. dxc5 Bxc5`
Judgement: **branch** (core minority-antidote lesson). The Game-7 `11.h3 g6 12.Bf4 Ne6 13.Ne5 Ng7` tabiya (p.44) is real but its glyphs are dense — re-read book pp.43–44 before encoding moves 11+; do not guess from this artifact.

### 1C. Blackburne sideline — the allowed `...c5` break (book p.35)
When White plays `5.Bf4` (instead of `5.Bg5`), Black gets the freeing break for free because nothing pins/attacks from g5:
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bf4 Be7 5. e3 O-O 6. Nf3 c5 7. dxc5 Bxc5`
Judgement: **branch** (one-line contrast: `Bg5` forbids this, `Bf4` allows it). Rizzitano p.35: the drawdown is that the f4-bishop exerts no pressure on d5.

### 1D. Queenside-castling branch — gotcha
Rizzitano Game 6 (Rowson–Adly, book pp.36–41): White castles queenside only **after** `9.Qc2` — `O-O-O` from the tabiya with the queen still on d1 is illegal. If this branch is wanted, the SAN must be `... 8.Nf3 O-O 9.Qc2 O-O 10.O-O-O Re8 11.f3 ...` (diverges at White move 9). Judgement: **omit from first 3 lessons** (sharp, long, glyph-dense pp.40–41); log as future depth.

## 2. Vienna Variation — `dxc4` early

Rizzitano Ch.4 intro (book p.57): Vienna motivation — Black exchanges `...dxc4` **before** `...c5`, avoiding an isolated d5-pawn after `cxd5`; White grabs the centre with e-pawn, Black gets queenside majority + open lines. Book's tabiya order is the Ragozin pin first (Game 12, Vallejo Pons–Topalov, book p.67):
`1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Bb4 5. Bg5 dxc4 6. e4 c5 7. Bxc4 cxd4 8. Nxd4 Qa5`
(`8...Qa5!` breaks the g5-bishop's pin on Nf6 and pressures Nc3 — book p.64.) Main alternatives per book p.68: `6...c5` is the break (tabiya above); `6...b5` transposes to a Semi-Slav sideline; `6...h6` sideline. White's 7th-move alternative `7.e5` is sharp (p.68) — **omit** initially.
Truncation flag: book moves `9.Qc2 ... 10.Bf5 O-O 11.O-O Re8 12.Nd2 g6` (p.64) could not be glyph-verified (the pawn move to c4/b5 and the Bf5-bishop's origin are ambiguous in the scan). Encode only through `9.Qc2` + plan prose (`...c4/b5` queenside expansion, book p.64), or re-read p.64 before going deeper.

Assignment move order (Three Knights Vienna), verified:
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 dxc4 5. e3 b5 6. Bxf6 Qxf6 7. Nf3 Bb7 8. Bd3 Be7`
(`5...b5` gains the queenside space the e3-Vienna concedes; note Black cannot castle at move 8 — the f8-bishop is still home.) Sharp branch:
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 dxc4 5. e4 Bb4 6. Bxf6 Qxf6 7. Bd2 Bxc3 8. Bxc3 c5`
Judgement: **branch** for the `5.e3 b5` line (quiet, teachable); `5.e4` line = concept/sideline mention only (sharp, long theory).

## 3. Break-square chapter — Semi-Tarrasch `...c5` (Marshall-style improved defence)

Rizzitano Ch.5 intro (book p.72): Semi-Tarrasch = `1 d4 d5 2 c4 e6 3 Nc3 Nf6 4 Nf3 c5` — the "Improved Tarrasch": unlike Tarrasch, Black recaptures on d5 with a knight (no isolated pawn). Transposition note (Ch.3, book p.36): the Marshall-style `4...Nxd5 5.e4 cxd4 6.bxc3 c5 7.Nf3` reaches Semi-Tarrasch lines — cite as transposition, do not teach as separate system.

### 3A. Symmetrical tabiya (Game 13, Aronian–Ftačnik, book p.73)
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 c5 5. e3 Nc6 6. a3 a5 7. Bd3 cxd4 8. exd4 Bd6 9. O-O O-O`
Plans (book pp.73–74): `...dxc4 Bxc4 b5` queenside expansion; rook battery `...Re7/...Rd8` and central `...d4!` break (Ftačnik's concept at move 12, p.74 — exact SAN of the break move could not be glyph-verified from the scan; teach the `...dxc4/...b5` plan, re-read p.74 for the `d4` follow-up).
Alternatives at move 6 (book p.73): `6...cxd4 7.cxd5 Nxd5` transposes to Tarrasch; `6...Bb4 7.cxd5 Nxd5 8.Qc2 exd5` transposes to Caro-Kann Panov — **omit** both (cross-opening).

### 3B. Sharp `g3` line (Game 14, P.H. Nielsen–Wedberg, book p.76)
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 c5 5. cxd5 Nxd5 6. g3 Nc6 7. Bg2 Ndb4`
(`7...Ndb4!?` immediate pressure on d4 — book's sharp line.) Verified alternative at move 6 (break tabiya):
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 c5 5. cxd5 Nxd5 6. g3 cxd4 7. Nxd5 exd5 8. Bg2 Bb4+ 9. Bd2 Bxd2+ 10. Nxd2 Nc6`
Judgement: **branch** — this is the `...c5` break chapter's tabiya. `...e5` break note: in the Exchange (1A) `...e5` is impossible (McDonald p.125); the `...e5` break belongs to Semi-Tarrasch/Tartakower structures after `...cxd4 exd4` — teach it there, not in Exchange.

## 4. Tartakower / Carlsbad tabiya + hanging pawns

McDonald Ch.2 intro (p.26) and Rizzitano Ch.7 intro (book p.96) agree:
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. Bd3 Bb7`
Plan (McDonald p.26): `...Bb7` frees the c8-bishop after `...c5`/`...dxc4` dismantles White's centre; bishop stays a light-square guardian behind pawns. Rizzitano p.96: paradox — White often plays `8.Bd3 Bb7 9.O-O Nbd7 10.Rg3` (Romanishin line, Game 19) to transform the structure so d5 is occupied by an immobilised pawn. Judgement: Romanishin = **concept mention only**.
Hanging pawns (Rizzitano Game 21, Kasimdzhanov–Bologan, book p.97): Black expands `...c5`; White's `dxc5` presents hanging c5/d5 pawns or an isolated d5; Bologan provokes `...dxc4` to reach the isolated-d5 version. Concrete SAN beyond the tabiya could not be glyph-verified (the `9.Bxe7` capture is illegal from h4 with Nf6 home — the book's move order differs from the tabiya above); teach as plan-level concept, re-read book p.97 before encoding.

## 5. Traps (new — distinct from existing Bxb5/Ne4 traps)

### Trap 1 — early `...Bf5` in the Exchange loses on b7/d5 (McDonald p.124, Diagram 2)
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Nf3 Bf5?? 8. Bxf6 Bxf6 9. Qb3`
`Qb3` attacks b7 (open b-file) and d5 (diagonal via emptied c4) — both can't be defended. Moral (book): play `5...c6` first; `6.Qc2!` exists precisely to punish `...Bf5`. Teach as Black-trainee warning + White-punishment quiz.

### Trap 2 — premature Tartakower fianchetto (McDonald pp.28–29, Diagrams 2–3)
`1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb7? 5. cxd5 exd5 6. e4! dxe4 7. Ne5 Bd6 8. Qg4 Kf8 9. Bc4 Bxe5 10. dxe5 Qd4! 11. Bd5! c6 12. Bxe4 Qxe5`
Book verdict (p.28): "already gone wrong for Black" — the b7-bishop is shut out of the a2–g8 diagonal; `6.e4!` opens the f7 attack immediately. (`11...Bxd5` walking into queen checks is noted p.29; encode only to 12...Qxe5.) Teach as: develop kingside (`...Be7`, `...O-O`, `...Nf6`) before `...b6/...Bb7`.

## 6. Judgement calls (branch / trap / omit)

| Line | Verdict | Reason |
|---|---|---|
| Exchange tabiya 1A + minority 1B | branch (Lesson 1 core) | Acceptance requirement; distinct from existing walk |
| Blackburne `5.Bf4` 1C | branch (1 line) | Single-move contrast, free `...c5` |
| Queenside castling Game 6 | omit v1 | Sharp, long, glyph-dense; illegal-O-O-O gotcha only |
| Vienna `5.e3 b5` | branch (Lesson 2) | Quiet, verified end-to-end |
| Vienna Ragozin `...Bb4` tabiya | branch to `9.Qc2` | Book main; deeper moves unverified → truncate |
| Vienna `5.e4` sharp | sideline mention | Theory-heavy |
| Semi-Tarrasch 3A | branch (Lesson 2) | Symmetrical tabiya verified to castling |
| Semi-Tarrasch 3B `...Bb4+` | branch (Lesson 2 tabiya) | The `...c5` break chapter |
| Tartakower tabiya | branch (plan concept) | Hanging-pawns SAN unverified → prose only |
| Romanishin `10.Rg3` | omit (name-drop ok) | Sideline nuance |
| Traps T1, T2 | traps (Lesson 3) | Both book-diagrammed, fully verified above |

## 7. Lesson mapping (3 lessons, no duplication of the e3 walk)

- **Lesson A — "The Exchange: swallow the centre, attack c6"** (setup): tabiya 1A via guided walk diverging at `4...exd5 5.Bg5 c6`; concept = Carlsbad pawn pairs; minority branch 1B (Steinitz line to `17...c5` antidote) as recall walk; quiz on why `...Bf5` is premature (foreshadows Trap 1).
- **Lesson B — "Two ways to free your bishops: Vienna `dxc4` and Tartakower `...Bb7`"** (plans): Vienna assignment-order branch + Ragozin tabiya to `9.Qc2`; Semi-Tarrasch 3B `...Bb4+` break tabiya; Tartakower plan concept (`...c5`/`...dxc4` dismantling, hanging pawns prose). Common thread taught explicitly: capture c4 **before** `...c5` (Vienna) or expand `...c5` **after** fianchetto (Tartakower) — never both passively.
- **Lesson C — "Poisoned gifts: `...Bf5` and early `...Bb7`"** (traps): Trap 1 and Trap 2 as puzzles (Black to move at the `??`), morals quoted above. Existing Bxb5/Ne4 traps stay in the old system — do not re-teach.

## Gotchas

- **Castling legality:** `O-O-O` needs `Qc2` first (queen on d1 blocks); Tartakower/Vienna Black cannot castle while the f8-bishop is home (Trap-2 line, §2 note).
- **No `...e5` in the Exchange** (McDonald p.125) — any Exchange lesson copy must not promise an e5 break; the break there is `...c5` only via specific orders (Blackburne, Steinitz antidote) or `...f5` (bad, 1B).
- **Move-order traps:** `5...Be7` without `5...c6` enables Trap 1; `...Bb7` before `...Be7/...O-O` enables Trap 2; `6.Qc2!` is White's anti-`...Bf5` weapon in both books.
- **Book glyph ambiguity:** Rizzitano's dense game notes (pp.40–41, 43–44, 64, 74, 97) contain move glyphs that do not survive OCR-style reading at this resolution. Every line in §§1–5 marked "truncated/unverified" must be re-read from the page image (or a second source) before encoding — the parent gate (chess.js replay) will catch illegal SAN but not wrong-but-legal moves.
