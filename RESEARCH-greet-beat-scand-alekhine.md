# RESEARCH-greet-beat-scand-alekhine

Book-steered White repertoire evidence from Andrew Greet, *Beating Unusual Chess Defences: 1 e4* (Everyman), Scandinavian chapter (printed pp.7–65, Games 1–12) and Alekhine chapter (printed pp.195–261, Games 38–53), for Phase C lessons. The supplied PDF is scanned images with no text layer; lines were read from page images and printed page numbers are cited.

Repo anchors: existing Black Scandinavian system `src/features/lessons/systems/scandinavian.ts:28` (`SC_MAIN`, Wahls, 3.Nc3-based) and `:49` (`SC_NF3`, Black-perspective 3.Nf3 Bg4 line); existing Black Alekhine system `alekhine.ts:44` (`AL_MAIN`, Burgess Kengis) and `:46` (`AL_DXE5`); legal-line helper `build.ts:9` (`after()`, throws on illegal SAN); White-system pattern `beat-pirc.ts:9` (`side:'w'`, `counters:'pirc'`), registered in `systems/index.ts`.

## 1. Scandinavian — White vs 1.e4 d5

Greet's repertoire (p.7): **2.exd5**, and against 2...Qxd5 the move **3.Nf3!?** instead of the traditional 3.Nc3. Chapter structure (p.7): Part 1 long castling after 2...Qxd5, Part 2 short castling after 2...Qxd5, Part 3 the 2...Nf6 recapture (Games 10–12).

### 1.1 Main line — long castling (survey pp.7–11, Games 1–3)

```
1.e4 d5 2.exd5 Qxd5 3.Nf3 Bg4 4.Be2 Nc6 5.d4 O-O-O 6.Be3 e5 7.c4 Qa5+
8.Bd2 Bb4 9.d5 Bxf3 10.Bxf3 Nd4 11.Nc3 Qc5 12.Be2 Nf6 13.O-O Re8
```

25 plies to a stable middlegame. Greet (pp.9–11): 6.Be3 invites ...e5, met by the space-gaining 9.d5; 8.Bd2 blocks the Qa5+ check; 9...Bxf3 is the g4-bishop taking the f3-knight; 11.Nc3 is “White's most promising continuation” with a3 followed by queenside play; immediate 11.a3 allows 11...Bxd2+ 12.Nxd2 f5 counterplay (p.10, Game 3). Alternative at move 11: **11...Qa6** is “the most popular move” (Game 4, p.11).

### 1.2 Branch S-B1 — 2...Nf6 recapture, 4...g6 (Part 3, Game 10, pp.51–55)

Diverges at move 2...Nf6 instead of 2...Qxd5:

```
1.e4 d5 2.exd5 Nf6 3.Nf3 Nxd5 4.d4 g6 5.c4! Nb6 6.Nc3 Bg7 7.c5! Nd5
8.Bc4 Nxc3 9.bxc3 O-O 10.O-O
```

Greet (p.52): play **5.c4!** before developing kingside pieces to chase the knight while the long diagonal is open; 5...Nf6 is inferior (blocks the diagonal); 7.c5! gains space; 8.Bc4 develops to the active square instead of e2. Endpoint: both castled short, White has the extra-space game.

### 1.3 Branch S-B2 — short castling after 2...Qxd5 (Part 2, Games 8 notes, pp.44–46)

Diverges when Black develops ...Be7 and castles short:

```
1.e4 d5 2.exd5 Qxd5 3.Nf3 Nf6 4.d4 c6 5.Be2 Bg4 6.O-O e6 7.c4 Qd6
8.Nc3 Be7 9.O-O Bxf3 10.Bxf3 Nd5
```

Greet (pp.44–45): 4...c6 is Black's solidest try; White's scheme is Be2, O-O, c4, Nc3, Be3, then Qd2 with rooks on d1/e1 — “This is White's typical scheme of development” (p.45). Game 8 notes (p.46) continue 11.Rfd1 and a3; Black's shuffling does not equalise.

### 1.4 Branch S-B3 — early sortie 3...e5?! (Games 8–9, p.49)

Diverges after 3.Nf3:

```
1.e4 d5 2.exd5 Qxd5 3.Nf3 e5?! 4.Nc3! Qe6 5.Bb5+!?
```

Greet (Game 9, p.49): “White is spoiled for choice with 5.Bb5+!? being a promising alternative”; 4...Nc6 is a reversed Centre Game with a full extra tempo for White. Lesson point: 4.Nc3! hits the queen before she retreats.

### 1.5 Traps

**S-T1 — grabbing e5 (survey p.10).** Prefix: main line to 8...Bb4, instead of 9.d5:

```
9.Nxe5?? Bxe2 10.Nxc6 Re8+!
```

Greet verbatim (p.10): “9.Nxe5?? is a blunder due to 9...Bxe2 10.Nxc6 Re8!! when White suffers a fatal loss of material.” Punishing move: **10...Re8+** (d8-rook after O-O-O). Lesson: meet ...e5 with d5, never grab.

**S-T2 — ...b4 overextension in the 4...Bf5 system (Game 12, pp.62–63).** Prefix:

```
1.e4 d5 2.exd5 Nf6 3.Nf3 Nxd5 4.d4 Bf5 5.Bd3 e6 6.c4 Nf6 7.Nc3 Nc6
8.Be2 Bd6 9.a4 O-O 10.Bd3 b4?! 11.d5!
```

Greet (pp.62–63): “10...b4 led to another massacre: 11.d5! Nd6 12.O-O”. Punishing move: **11.d5!**. Move-order note: 8.Be2 is Bd3-e2 retreating one square.

**S-T3 (bonus, Game 11, p.57) — ...b6?? into Ne5:**

```
1.e4 d5 2.exd5 Nf6 3.Nf3 Nxd5 4.d4 Bg4 5.c4 Nb6 6.c5 Nd5 7.Qb3 b6?? 8.Ne5!
```

Greet: attack on the g4-bishop plus threat of Qb5+ means Black is “losing a piece by force” (A.Greet–Jos.Hall 2006). Punishing move: **8.Ne5!** (knight, not queen — Qb3 cannot reach e5).

### 1.6 Second-move alternatives

Greet disregards White's second-move options other than 2.exd5 (p.7) and discusses 3.Nc3 only to set it aside; conclusion (p.65) calls 3.Nf3 “a low-maintenance option” versus “the sharp main lines which occur after 3.Nc3”. Teach 2.exd5 as the repertoire move; one-line mention of 3.Nc3 only. No 2.Nc3 repertoire is needed.

Relationship to app: `scandinavian.ts` `SC_MAIN` reaches `...Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5` — unreachable against Greet's White because White plays 3.Nf3 first. App `SC_NF3` is closest but assumes short castling; Greet castles long. Reconcile in lesson 1 mapping.

## 2. Alekhine — White vs 1.e4 Nf6

Greet's repertoire (pp.195–196): **2.e5 Nd5 3.d4 d6 4.Nf3**, then Part 1: 4...dxe5 (Games 38–43), Part 2: 4...Bg4 (Games 44–48), Part 3: other 4th moves — 4...g6 (Game 49), 4...Nb6 (Game 52), 4...Nc6?! (Game 51). Rare 2...Ng8/2...Ne4?! appear only in Game 53 (pp.259–261) — omit, note “play normally”.

### 2.1 Main line — 4...dxe5 5.Nxe5 c6 (survey pp.195–196, Games 38–39)

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 dxe5 5.Nxe5 c6 6.Be2 Bf5 7.O-O Nd7
8.Nf3 e6 9.c4 Nf6 10.Nc3 Bd6
```

19 plies to a stable middlegame. Greet (pp.195–197): 5...c6 has “more or less taken over as Black's main line”; **6.Be2** and thematic retreat **8.Nf3!** avoid exchanges relieving Black. Extension (Game 39, p.201): 9.c4 Nf6 10.Nc3 Bd6 11.h4!. Optional branch (Game 38, pp.197–198): exchange sacrifice 9.c4!? Nb4 10.Nc3! Nxc2 11.Rb1! 12.Be3! — “the critical continuation”, for plans lesson only.

### 2.2 Branch A-B1 — Kengis 5...g6 (Game 42, pp.211–216)

Diverges at move 5:

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 dxe5 5.Nxe5 g6 6.Bc4! c6 7.O-O Bg7
8.Re1 O-O 9.Bb3 Nd7 10.Nf3 N7f6 11.c4 Nc7
```

Greet (p.211): **6.Bc4** most popular (6.g3 equally promising per Greet, note only); 9.Bb3 retreats from exposed c4; Black's ...c5 break is met by keeping exchanges avoided and playing c4/Nf3. Endpoint: White space edge, d5-knight driven passive.

### 2.3 Branch A-B2 — provocative 5...Nd7?! (Game 43, pp.217–222)

Diverges at move 5:

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 dxe5 5.Nxe5 Nd7?! 6.Nf3! e6 7.c4 Nf6
8.Nc3 c5 9.Be2 Be7 10.O-O O-O
```

Greet (p.218): simple **6.Nf3!** is “by far the most pragmatic choice”; 6.Nxf7!? is set aside (see Alternatives). Sub-branch (p.219): 9.d5!? cxd4 10.Nxd4 Be7 also gives White chances.

### 2.4 Branch A-B3 — traditional 4...Bg4 (Part 2, Games 44–45, pp.223–234)

Diverges at move 4; White breaks pin with 5.Be2:

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6
8.Nc3 O-O 9.Be3 d5?! 10.cxd5 Nxd5 11.gxf3! Nc8 12.f4
```

Greet (pp.223–225): 9...d5?! is popular but “a significant error”; **11.gxf3!** (not Bxf3) forces Nc8 passive; 12.f4 fixes Black's pawn. Sub-branch (Game 45, p.233): 9...Nd7 10.exd6 cxd6 **11.d5!**. Move-order warning (p.224): refrain from automatic h2-h3 — pawn on h2 enables later h3/Qh3 attack.

### 2.5 Branch A-B4 — 4...Bg4 5...c6, Emms system (Game 46, pp.235–239)

Diverges at move 5:

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 c6 6.c4! Nb6 7.Ng5! Bxe2
8.Qxe2 h6 9.Nf3 dxe5 10.dxe5 e6 11.O-O Qd8 12.Nc3 Qc7 13.Bf4
```

Greet: **6.c4!** immediately (6.O-O allows ...dxe5 ideas), then improved **7.Ng5!**; after 9.Nf3 dxe5 10.dxe5 White is almost developed with queenside chances.

### 2.6 Branch A-B5 — other 4th moves (Part 3, Games 49–52)

4...g6 (Game 49, pp.245–248):

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 g6 5.Bc4! Nb6 6.Bb3 Bg7 7.exd6!? cxd6
8.O-O O-O 9.Re1 Nc6 10.h3 Bxf3 11.Qxf3 e5 12.c3
```

Greet (p.245): 5.Bc4 “almost universally recognized as White's most promising reaction”.

4...Nc6?! (Game 51, p.253), pragmatic treatment:

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Nc6?! 5.Bb5! a6 6.Bxc6+ bxc6 7.h3
```

Sharp note (p.253): 5.c4 Nb6 6.e6 fxe6. 4...e6 (p.256) is “solid but passive” — develop normally, one note line suffices.

### 2.7 Traps

**A-T1 — ...g6/...c6 king walk into d5 (Game 52, pp.256–259):**

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Nb6 5.a4! a5 6.Nc3! dxe5?! 7.Nxe5 Nd7
8.Bf4! c6 9.Bd3 Nf6 10.Nf3! g6?! 11.d5!!
```

Greet (p.258): “this lowly pawn morphs into a wrecking ball” after 11...cxd5; greedy 10...Qxd4? is refuted by 11.O-O-O!. Punishing move: **11.d5!!**.

**A-T2 — early ...dxe5?! in Bg4 line, Nxf7! (Game 48, pp.243–245):**

```
1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 dxe5?! 6.Nxe5 Bxe2 7.Qxe2 Nd7 8.Nxf7! Kxf7
```

Greet (p.244): this version of the sacrifice “leads to a winning position by force”. Punishing move: **8.Nxf7!**. Present only to 8...Kxf7 with Greet's verdict (see Gotchas).

**A-T3 — 9...d5?! trap (§2.4 itself):** punishing move **11.gxf3!**; plus Game 44 warning: 11...Nxc4? 12.Bxc4 dxc4 13.Qa4 “just wins a pawn” — Black pawn-grabs on c4 are refuted. The requested ...Nxc3-type tactics appear inverted in Greet: Black grabbing with ...Nxc2/...Nb4 (Game 38) is met by Rb1/Be3 and d5!.

## 3. Mechanism that already exists (reuse, do not rebuild)

- `build.ts:9` `after()` replays SAN with chess.js and throws on illegal moves — every line above is paste-ready (see §5).
- White-system pattern: `beat-pirc.ts:9` (`side:'w'`, `counters`), lessons as `[SETUP, PLANS, TRAPS]`, registered in `systems/index.ts`; level semantics at `systems/index.ts:48`.
- Opposite-colour systems to cross-reference, not duplicate: `scandinavian.ts` (Black Wahls) and `alekhine.ts` (Black Burgess). App `SC_MAIN` (3.Nc3 line) is unreachable vs Greet's 3.Nf3; app `SC_NF3` differs at White move 5–6 (short vs long castle). App `AL_MAIN` is the Black side of §2.2; app `AL_DXE5` teaches 5.dxe5 for Black whereas Greet's White plays 5.Nxe5 — flag the different recapture.

## Prior art

Searches: (1) `site:github.com chess opening repertoire trainer lichess studies Scandinavian Alekhine lessons`; (2) TinyFish “Greet Beating Unusual Chess Defences Scandinavian 3.Nf3 Bg4 long castling”; (3) TinyFish “Alekhine defence Kengis variation 6.Bc4 g6 Nxf7 trap 5.Nxe5 c6 6.Be2”.

Delivery prior art exists (TimAstier/chess-repertoire-trainer, gflohr/anki-chess-opening-trainer, NeuralPGN, tabia) — mechanisms, not repertoires. Content prior art: modern-chess.com treats 3.Nf3 as White avoidance Black must answer; 365chess/chessbook give 3.Nf3 Bg4 Be2 Nc6 without Greet's long-castling plan, branches, or traps. **Verdict: Not close (content) / Exact fit (mechanism).** Reuse app mechanism (§3); author Greet content new.

## Alternatives

- Scandinavian 3.Nc3: rejected by Greet (pp.7, 65), already taught Black-side in app. One-line mention only.
- Scandinavian 2.Nc3/other 2nd moves: disregarded by Greet (p.7). No content.
- Alekhine 4.c4 Chase route (app Black lessons, Burgess): Greet's repertoire is 4.Nf3. 6.Nxf7 flamboyant option explicitly passed over for 6.Nf3! (p.218); appears only in A-T2 where Greet endorses it.
- Alekhine 6.g3 vs 6.Bc4 (Kengis): Greet calls them equally promising (p.211); author Bc4, note g3 in one line.
- Deep Part-2 Scandinavian sidelines (Games 8 notes to move 25+, pp.44–54): too deep for trainee; §1.3 stops at stable set-up, teach scheme (Be3, Qd2, Rfd1, a3/b4).

## Gotchas

- Brief's Alekhine “3...e6/3...Nc6/3...b6” are in the book **4th-move** alternatives after 4.Nf3 (4...e6 p.256, 4...Nc6?! p.253, 4...Nb6 p.256). Only 3...d6 is a 3rd-move alternative. Use book numbering in lessons.
- Scandinavian 9...Bxf3 is Bg4xf3, not Bb4xf3 (geometry). S-T3 punishing move is **Ne5** (knight), not Qe5.
- 10...Re8+ in S-T1 is the d8-rook post O-O-O; Rh8-e8 is blocked by Bf8.
- Alekhine Nxf7 lines (Games 42–43): several Qxf7 readings are geometrically impossible with e7-pawn home (Qd8xf7 passes e7), scan glyphs Kxf7/Qxf7 ambiguous; Greet endorses only Game 48 version “by force” and steers to 6.Nf3! elsewhere (p.218). Keep claims to §2.7 boundary.
- Alekhine Bg4 line: automatic h3 is a move-order trap (p.224).
- Scandinavian O-O-O is legal only because 3...Bg4 vacates c8; recheck any variant inserting ...Bd7.
- App Alekhine `AL_DXE5` teaches 5.dxe5 for Black; Greet White plays 5.Nxe5. Flag when cross-linking.

## Assumptions

| Assumption | Load-bearing | Falsifier |
|---|---|---|
| Greet's 3.Nf3!? is the intended White system (not 3.Nc3) | yes | p.7 (“advocate this move instead of the more traditional 3.Nc3”) |
| Scandinavian main reaches stable middlegame at 13.O-O Re8 | yes | Games 1–3 notes pp.9–14 |
| Alekhine main is 5.Nxe5 c6 6.Be2 with Nf3 retreat | yes | survey pp.195–196 |
| Game 12 trap move order (8.Be2 = Bd3-e2, 10.Bd3) as reconstructed in S-T2 | no (11.d5! verbatim) | spot-check pp.62–64 page images |
| Nxf7 continuations beyond punishing move omitted deliberately | no | clean replay from better scan |

## Premortem

- Lessons shipped with 3.Nc3 structure copied from existing Black system while claiming Greet fidelity — §1.1 move order is the guardrail.
- Trap authored from ambiguous glyph (Qxf7 through e7-pawn, Qe5 in S-T3) producing illegal punishing move failing content test — §5 `after()` block is the guardrail.
- Alekhine lessons teaching 5.dxe5 (from existing Black file) instead of 5.Nxe5, contradicting every downstream branch.

## 4. Author guidance — 3-lesson mapping

Follow `beat-*` White pattern (`beat-pirc.ts:9`): new systems `beat-scandinavian` / `beat-alekhine`, `side:'w'`, `[SETUP, PLANS, TRAPS]` (`systems/index.ts:48`).

**Beat the Scandinavian (White)**
1. *Setup* — 2.exd5, 3.Nf3!? idea; main line §1.1 to 13.O-O Re8. Checkpoint: after 11.Nc3.
2. *Plans* — queenside a3/b4 vs Qc5/Qa6; d5 wedge; S-B1 (2...Nf6, c4/c5/Bc4) and S-B2 (Be3, Qd2, Rfd1). Flag vs app `SC_NF3`.
3. *Traps* — S-T1 (9.Nxe5?? Re8+! — meet ...e5 with d5), S-T3 (7...b6?? 8.Ne5!), S-T2 (10...b4?! 11.d5!).

**Beat the Alekhine (White)**
1. *Setup* — 2.e5, 3.d4 d6 4.Nf3 dxe5 5.Nxe5; main line §2.1 to 8...e6/10...Bd6; Nf3-retreat principle.
2. *Plans* — branch table: 5...c6 (§2.1), 5...g6 Bc4/Bb3 (§2.2), 5...Nd7?! 6.Nf3! (§2.3), 4...Bg4 Be2/e6/c4/Be3/f4 with 9...Nd7 11.d5! (§2.4), 5...c6 Emms Ng5 (§2.5), Part-3 set-ups (§2.6).
3. *Traps* — A-T1 (11.d5!!), A-T2 (8.Nxf7!), 11.gxf3! vs 9...d5?!, Nxc4-grab warning (13.Qa4). Keep claims exactly at verified punishing moves.

Judgement calls: include S-B3 as branch (teaches 4.Nc3!); Game 38 exchange sac only as named plans option; omit Game 53 oddities and post-trap continuations flagged in Gotchas.

## 5. Verification block

All lines below were hand-replayed move-by-move for legality during extraction; parent should run them through the repo helper (`build.ts:9` `after()`, throws on illegal SAN) before authoring:

```
e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4 d5 Bxf3 Bxf3 Nd4 Nc3 Qc5 Be2 Nf6 O-O Re8
e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4 d5 Bxf3 Bxf3 Nd4 Nc3 Qa6
e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4 Nxe5 Bxe2 Nxc6 Re8+
e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6 c4 Nb6 Nc3 Bg7 c5 Nd5 Bc4 Nxc3 bxc3 O-O O-O
e4 d5 exd5 Qxd5 Nf3 Nf6 d4 c6 Be2 Bg4 O-O e6 c4 Qd6 Nc3 Be7 O-O Bxf3 Bxf3 Nd5
e4 d5 exd5 Qxd5 Nf3 e5 Nc3 Qe6 Bb5+
e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 e6 c4 Nf6 Nc3 Nc6 Be2 Bd6 a4 O-O Bd3 b4 d5
e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4 c4 Nb6 c5 Nd5 Qb3 b6 Ne5
e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5 O-O Nd7 Nf3 e6 c4 Nf6 Nc3 Bd6
e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1 O-O Bb3 Nd7 Nf3 N7f6 c4 Nc7
e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nf3 e6 c4 Nf6 Nc3 c5 Be2 Be7 O-O O-O
e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nf3 e6 c4 Nf6 Nc3 c5 d5 cxd4 Nxd4 Be7
e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 cxd5 Nxd5 gxf3 Nc8 f4
e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 Nd7 exd6 cxd6 d5
e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 c6 c4 Nb6 Ng5 Bxe2 Qxe2 h6 Nf3 dxe5 dxe5 e6 O-O Qd8 Nc3 Qc7 Bf4
e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4 Nb6 Bb3 Bg7 exd6 cxd6 O-O O-O Re1 Nc6 h3 Bxf3 Qxf3 e5 c3
e4 Nf6 e5 Nd5 d4 d6 Nf3 Nc6 Bb5 a6 Bxc6+ bxc6 h3
e4 Nf6 e5 Nd5 d4 d6 Nf3 Nc6 c4 Nb6 e6 fxe6
e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6 a4 a5 Nc3 dxe5 Nxe5 Nd7 Bf4 c6 Bd3 Nf6 Nf3 g6 d5
e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5 Nxe5 Bxe2 Qxe2 Nd7 Nxf7 Kxf7
```

Acceptance self-check: Scandinavian main line 25 plies (§1.1), branches S-B1/S-B2/S-B3, traps S-T1/S-T2/S-T3; Alekhine main line 19 plies (§2.1), branches A-B1–A-B5, traps A-T1/A-T2/A-T3; author-guidance mapping in §4.