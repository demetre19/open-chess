import type { Arrow, L10n, Lesson, Mark } from '../lessonData'
import { after, arrows, l, marks, uci } from '../systems/build'

// Sources studied: Levy Rozman (GothamChess), "How to Win at Chess" vol. 1 (ch. 14 CCA, removing the
// defender, zwischenzug; ch. 10–11 London, Vienna, Alapin, Scandinavian, Caro-Kann, QGD plans) and
// vol. 2 (ch. 1/9 planning — "what if I had several moves in a row?"; ch. 4 spotting the opponent's
// tactics; ch. 5 attacking — same-side and opposite-side castling, the uncastled king, the rule of
// plus two, hooks, rook lifts; ch. 6 defending the king, down material, worse positions; ch. 7
// converting — through attack, through simplification, dominance, the fleeting moment), and
// "Bobby Fischer Teaches Chess" (back-rank awareness). Puzzle positions come from real games in the
// app's CC0 Lichess puzzle corpus (ids in comments); concept boards are reached by real opening
// moves. All teaching text is original.

/** A puzzle from a real game: `last` is the opponent's move that led here (UCI), lit on the board. */
const puzzle = (fen: string, last: string, line: string, text: L10n, why: L10n, draw?: { arrows?: Arrow[]; marks?: Mark[] }) => {
  const moves = uci(fen, line)
  return {
    kind: 'puzzle' as const,
    fen,
    before: [last.slice(0, 2), last.slice(2, 4)] as [string, string],
    text,
    moves,
    why,
    arrows: draw?.arrows ?? arrows('key', moves[0]),
    ...(draw?.marks ? { marks: draw.marks } : {}),
  }
}

// ── 1. The routine ──────────────────────────────────────────────────────────────────────────────
const FRIED_LIVER_THREAT = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5')
const SHILLING = after('e4 e5 Nf3 Nc6 Bc4 Nd4')
const CHECK_FIRST_FORK = '8/6kp/p2p2p1/1p4N1/2pq4/2nn2QP/P2N2PK/5r2 w - - 0 32' // 0CjTF: Ne6+ Kf7 Nxd4
const CHECK_BEFORE_RECAPTURE = 'rn1Qr1k1/pp3ppp/6b1/3p4/3P4/4PN1P/PP1n1PP1/1BR1K2R b K - 0 14' // 0zCLh: Nxf3+ gxf3 Rxd8
const MATE_RACE_BACK_RANK = '1r4kr/p4ppp/2nQ4/8/3P4/2N2q2/PPP4P/4R1Kb w - - 1 19' // 0JOrA: Qxb8+ Nxb8 Re8#
const XRAY_BACK_RANK = '3rr3/p5pk/1ppBR2p/2P2p2/1P1P4/1Q6/3q1PPP/4R1K1 b - - 2 26' // 0Ch44: Qxe1+ Rxe1 Rxe1#

// ── 2. Several moves in a row ───────────────────────────────────────────────────────────────────
const COLLE = after('d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O')
const KNIGHT_JOINS_QUEEN = 'r2q1rk1/pbpn1p1n/1p1bp2Q/8/8/1B1P1NN1/PPP2PPP/R3K2R w KQ - 1 13' // 012wC: Nh5 Qf6 Nxf6+
const QUEEN_THEN_BISHOP = 'r1b2rk1/pp3p1p/1q1p2p1/3Bp3/3bP3/8/PP1Q1PPP/R1B2RK1 w - - 0 14' // 0DqBZ: Qh6 Be6 Bg5 f6 Bxe6+
const DEFLECT_THE_GUARD = 'r4rk1/pp3ppp/8/8/3PQ1b1/5Nq1/PP4P1/R1B1R1K1 b - - 0 21' // 0rw2T: Bxf3 Qxf3 Qxe1+
const CLEAR_THE_SQUARE = 'r2q1rk1/1pp2p1p/p1bb2pQ/3N1p2/3PpN2/8/PPP2PPP/R4RK1 w - - 0 14' // 0JkUu: Nh5 gxh5 Nf6+ Qxf6 Qxf6

// ── 3. Attacking the castled king ───────────────────────────────────────────────────────────────
const RUY_HOOK = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 Bc2 c5 d4 Qc7 Nbd2 Nbd7 Nf1 Bb7 Ng3 g6')
const GREEK_GIFT = after('e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 Nf3 c5 dxc5 Nc6 Bf4 Bxc5 Bd3 O-O')
const ROOK_LIFT_OPERA = '1r4rk/p4p1p/1qp2PpQ/2bpp3/8/2P5/PP4PP/R1B2R1K w - - 4 21' // 0a3kJ: Rf3 Bf8 Qxh7+ Kxh7 Rh3+ Bh6 Rxh6#
const ROOK_SACRIFICE_HFILE = 'r4r1k/pppq2p1/2np1n2/4pp2/2B1P3/2PPR2p/PP3P2/R2Q2K1 w - - 0 18' // 0eVbB: Rxh3+ Nh7 Rxh7+ Kxh7 Qh5#
const MATERIAL_ATTACK = 'r2q1rk1/p1p2ppp/1p6/3bR3/8/P2B4/1P1Q1PPP/R5K1 w - - 0 17' // 0DLXn: Rxd5 Qxd5 Bxh7+ Kxh7 Qxd5
// ── 4. Opposite-side castling ──────────────────────────────────────────────────────────────────
const DRAGON_RACE = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O')
const DRAGON_CONTACT = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O Rc8 h4 Nxd4 Bxd4 Be6 h5')
const BLACK_H_LEVER = '2k5/p1pr1pp1/Ppp3r1/4p2p/4P3/3P1qNP/1PPQ1P2/3R1RK1 b - - 1 21' // 0U7ZE: h4 Kh2 hxg3+ fxg3 Qxg3+
const QUEENSIDE_PAWN_BREAK = '2k4r/1pq2p2/5Rp1/1Pp1n1P1/3rP2p/P1QB4/2P5/5RK1 w - - 0 32' // 0HYm1: b6 Qd7 Qxc5+
const PILLSBURY_MATE = 'r6k/2q1rBpp/5b2/p3p2Q/1p6/B1PR4/PP3PPP/2K5 w - - 2 25' // 0zrOp: Qxh7+ Kxh7 Rh3+ Bh4 Rxh4#
const HFILE_ROOK_SAC = '2kr4/pppn1Rp1/3p4/3P4/3Pp1Br/4q3/PPP1Q1PP/R6K b - - 3 17' // 0ZRvr: Rxh2+ Kxh2 Rh8+
const DEFLECTION_RXG6 = '1rb3k1/5r1p/2p2ppB/3p3Q/1q1P4/8/pP1R1P1P/K5R1 w - - 4 34' // 1CIqf: Rxg6+ hxg6 Qxg6+ Kh8 Qxf7
// ── 5. The king in the centre ──────────────────────────────────────────────────────────────────
const CENTER_KING_ROOK_SAC = 'r3r1k1/ppN2pp1/7p/2p5/3pP1b1/PB1P1q2/1PPQ1P2/R3K1R1 b Q - 2 19' // 09Bs6: Rxe4+ dxe4 Qxe4+ Qe3 dxe3
const CENTER_KING_QH5 = 'r3kb1r/pppq3p/2nppp2/6N1/5P2/2p5/PPP3PP/R1BQK2R w KQkq - 0 11' // 0KDdT: Qh5+ Kd8 Nf7+ Kc8 Nxh8
const CENTER_KING_CHECK = 'r1b1k2r/ppq3pp/4p3/3p1p2/3b4/P2B4/1PP2PPP/R1BQ1RK1 w kq - 0 15' // 0KQMo: Bb5+ Bd7 Bxd7+ Qxd7 Qxd4
const CENTER_KING_EFILE = 'r4b1r/1p2ppp1/p3k1bp/2p5/2P3PP/P2n1N2/3PBP2/R1B2RK1 w - - 0 18' // 0ekPg: Bxd3 Bxd3 Re1+ Kd6 Ne5
// ── 6. Defence under pressure ──────────────────────────────────────────────────────────────────
const CHALLENGE_INVADER = 'r4rk1/ppp2pp1/2np2qp/4p3/2B1P3/1PP1RN1b/P1P2PP1/R2Q2K1 w - - 0 13' // 15en3: Nh4 Qg5 Rxh3
const SHIELD_KNIGHT = 'r4rk1/pppqbpp1/2np1n1p/4p3/4P3/P1NPBN1b/BPP2PP1/R2Q1RK1 w - - 0 11' // 0ydqh: gxh3 Qxh3 Nh2
const TRADE_ATTACKING_QUEEN = 'r4rk1/ppp1nppp/3p2q1/8/2B1P3/1Q3N1b/PP3PPP/R3R1K1 w - - 2 14' // 0FWDc: Nh4 Qg4 Qxh3 Qxh3 gxh3
const ACTIVE_DEFENSE = 'r3kb1r/ppp2p1p/3p1p2/3P4/2P4n/1P2PN1q/P3KP1P/R2Q2R1 w kq - 2 16' // 0MRBq: Rg3 Qf5 Nxh4 Qh5+ Nf3
// ── 7. Converting advantages ───────────────────────────────────────────────────────────────────
const CONVERT_FORCED_TRADE = 'r3r1k1/p1p2pp1/1p1b3p/8/Pq6/1Q3N2/2P2PPP/1R1R2K1 w - - 5 23' // 09Gbm: Qxb4 Bxb4 Rxb4
const CONVERT_QUEEN_TRADE = '5rk1/pR3pp1/6rp/2pBp3/4P3/P1q2P2/4QK1P/6R1 b - - 10 28' // 0pUf9: Qd4+ Qe3 Qxe3+ Kxe3 Rxg1
const CONVERT_ATTACK = '3r1rk1/p3qp2/3p1R1p/2p3pb/2P1P3/1P4P1/PQ4BK/5R2 w - - 2 32' // 03jf1: Rxh6 Qe5 Qxe5 dxe5 Rxh5
const CONVERT_PASSER = '8/3r4/P1k2p1p/1pq1pNp1/2b1P1P1/2P2P1P/3r2BK/R5Q1 w - - 5 41' // 00rL0: Qxc5+ Kxc5 a7 Rxa7 Rxa7 Bf1 Ne3 Bxg2 Nxg2
// ── 8. Opening-family middlegames ──────────────────────────────────────────────────────────────
const LONDON_STRUCTURE = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 c5')
const VIENNA_ACCEPTED = after('e4 e5 Nc3 Nf6 f4 exf4')
const ALAPIN_CENTER = after('e4 c5 c3 Nc6 d4')
const SCANDINAVIAN_QUEEN = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3')
const CARO_ADVANCE = after('e4 c6 d4 d5 e5')
const QGD_STRUCTURE = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 O-O e3')
// ── 9. Punishing typical amateur errors ───────────────────────────────────────────────────────
const GREEDY_KNIGHT = after('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5')
const EARLY_QUEEN = after('e4 e5 Qh5 Nc6 Bc4 g6 Qf3')
const POISONED_B2 = 'r4rk1/pp2pp1p/2n1b1pb/3pP3/3P4/P1N2N1P/1q2BPP1/R2Q1RK1 w - - 0 15' // 0N8mz: Na4 Qxa1 Qxa1
const NO_LUFT = 'rn2r1k1/ppp2ppp/3p4/4q3/4P3/4BQP1/P1P4P/R4RK1 w - - 4 18' // 01vCu: Qxf7+ Kh8 Qf8+ Rxf8 Rxf8#
const GREEDY_FORK = '2kr1bnr/ppp1pNpp/8/8/2Pn4/8/PP2NPPP/R1B1K2R b KQ - 0 11' // 0orK6: Nc2+ Kf1 Rd1#
// ── 10. Practical decisions ────────────────────────────────────────────────────────────────────
const PILE_ON_PIN = 'r5k1/pp3pp1/1q5p/3pr3/2p5/2P1NQ2/PP4PP/R3R1K1 b - - 0 22' // 135QX: Rae8 Qf2 Rxe3
const BIGGER_THREAT = 'r2q1rk1/pbp2pp1/1p2pb2/4N2Q/3n4/2N2R2/PPP3PP/R6K w - - 0 15' // 0M6ky: Rh3 Bh4 Rxh4 Qxh4 Qxh4
const FASTER_MATE = '2r2rk1/p1q2pp1/4p3/1p1p2P1/n4PP1/5P2/PPPQ4/2KR3R w - - 1 21' // 05W3J: Qh2 Qxc2+ Qxc2 Rxc2+ Kxc2
const DIAGONAL_BATTERY = 'r4rk1/2p2p1p/p1pbq3/5p2/2P1p3/1P2P1P1/PBQ2P1P/R4BK1 w - - 0 18' // 0Rvmt: Qc3 f6 c5
const LAST_PIECE = 'r5k1/p1p2ppp/1pp5/2b5/4r1P1/8/PPPP1PPN/RNB2K2 b - - 4 16' // 0oW71: Rae8 Nf3 Re2 d4 Bxd4
export const MIDDLEGAME_PRACTICAL: Lesson[] = [
  {
    id: 'middlegame-practical-routine',
    category: 'strategy',
    title: l('A routine for every move', 'Una rutina para cada jugada'),
    intro: l(
      'Most games below master level are decided by a missed threat or a one-move blunder. A fixed routine, run every single move, catches both: their move, your forcing moves, then a blunder check.',
      'La mayoría de las partidas por debajo del nivel de maestro se deciden por una amenaza no vista o un error de una jugada. Una rutina fija, aplicada en cada jugada, atrapa ambas cosas: su jugada, tus jugadas forzadas y después la revisión de errores.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FRIED_LIVER_THREAT,
        before: ['f3', 'g5'],
        text: l(
          'Step one: what did their move change? Ng5 looks like a lone knight hop, but it joins the bishop on f7 — two attackers on a square only your king guards. Ignore it and Nxf7 forks queen and rook.',
          'Paso uno: ¿qué cambió su jugada? Cg5 parece un salto aislado, pero se une al alfil sobre f7: dos atacantes contra una casilla que solo defiende tu rey. Si lo ignoras, Cxf7 ataca dama y torre a la vez.',
        ),
        arrows: [...arrows('threat', 'g5f7 c4f7')],
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: SHILLING,
        before: ['c6', 'd4'],
        text: l(
          'Step two: your checks, captures and attacks. Nxe5 grabs a pawn. Step three, the blunder check: in the position after your move, what are THEIR checks, captures and attacks? …Qg5 hits the knight and g2 at once.',
          'Paso dos: tus jaques, capturas y ataques. Cxe5 gana un peón. Paso tres, la revisión de errores: en la posición tras tu jugada, ¿cuáles son SUS jaques, capturas y ataques? …Dg5 ataca al caballo y a g2 a la vez.',
        ),
        arrows: [...arrows('plan', 'f3e5'), ...arrows('threat', 'd8g5')],
        marks: marks('weak', 'e5 g2'),
      },
      {
        kind: 'quiz',
        fen: SHILLING,
        before: ['c6', 'd4'],
        text: l('Why does the blunder check reject 4.Nxe5 here?', '¿Por qué la revisión de errores rechaza 4.Cxe5 aquí?'),
        options: [
          l('Black answers …Qg5, hitting e5 and g2 together', 'Las negras responden …Dg5, atacando e5 y g2 a la vez'),
          l('Black answers …Nxc2+, forking king and rook', 'Las negras responden …Cxc2+, atacando rey y torre'),
          l('Black answers …Bc5, trapping the knight on e5', 'Las negras responden …Ac5, atrapando al caballo de e5'),
        ],
        answer: 0,
        why: l(
          'After Nxe5 the queen jumps to g5 and attacks two loose targets: the knight and the g2 pawn guarding your king. Asking “what can they do now?” for ten seconds saves the whole game.',
          'Tras Cxe5 la dama salta a g5 y ataca dos objetivos sueltos: el caballo y el peón de g2 que protege a tu rey. Preguntarte diez segundos “¿qué pueden hacer ahora?” salva la partida entera.',
        ),
        arrows: arrows('threat', 'd8g5'),
        marks: marks('weak', 'e5 g2'),
      },
      puzzle(
        CHECK_FIRST_FORK,
        'f8f1',
        'Ne6+ Kf7 Nxd4',
        l(
          'Black just took your rook and has knights everywhere. Before recapturing, run step two: checks first.',
          'Las negras acaban de tomar tu torre y tienen caballos por todas partes. Antes de recapturar, aplica el paso dos: primero los jaques.',
        ),
        l(
          'Ne6+ forks king and queen, so Black must move the king and the queen falls. The tempting Nxf1 regains the rook but leaves you two pieces down. A check that wins the queen outranks any recapture.',
          'Ce6+ ataca rey y dama, así que las negras deben mover el rey y cae la dama. La tentadora Cxf1 recupera la torre pero te deja con dos piezas menos. Un jaque que gana la dama vale más que cualquier recaptura.',
        ),
        { arrows: [...arrows('key', 'g5e6'), ...arrows('threat', 'e6d4 e6g7')], marks: marks('weak', 'd4 g7') },
      ),
      puzzle(
        CHECK_BEFORE_RECAPTURE,
        'c7d8',
        'Nxf3+ gxf3 Rxd8',
        l(
          'White just took your queen on d8. Recapturing is natural — but scan your checks before you do.',
          'Las blancas acaban de tomar tu dama en d8. Recapturar es lo natural, pero revisa tus jaques antes.',
        ),
        l(
          'Your knight on d2 is attacked. Nxf3+ saves it with tempo, and only then Rxd8 takes the queen back: a whole piece up. Recapturing at once lets Kxd2 win the knight. Check, then recapture.',
          'Tu caballo de d2 está atacado. Cxf3+ lo salva ganando tiempo, y solo después Txd8 recupera la dama: una pieza de más. Recapturar enseguida permite Rxd2 y pierdes el caballo. Primero el jaque, luego la recaptura.',
        ),
        { arrows: [...arrows('key', 'd2f3'), ...arrows('plan', 'e8d8')], marks: marks('weak', 'd2') },
      ),
      puzzle(
        MATE_RACE_BACK_RANK,
        'f8g8',
        'Qxb8+ Nxb8 Re8#',
        l(
          'Black threatens …Qg2 mate. Do not panic into defence: checks come first in the routine.',
          'Las negras amenazan …Dg2 mate. No te refugies en la defensa por pánico: en la rutina, los jaques van primero.',
        ),
        l(
          'Qxb8+ drags the knight away from e8’s guard, then Re8 is mate: the king is boxed in by its own pawns and the h8 rook. Defending with a quiet move gives Black time to mate you first.',
          'Dxb8+ aparta al caballo de la defensa de e8 y Te8 es mate: el rey está encerrado por sus propios peones y la torre de h8. Defenderte con una jugada tranquila da a las negras tiempo para darte mate primero.',
        ),
        { arrows: [...arrows('key', 'd6b8'), ...arrows('plan', 'e1e8')], marks: marks('weak', 'e8') },
      ),
      puzzle(
        XRAY_BACK_RANK,
        'b1e1',
        'Qxe1+ Rxe1 Rxe1#',
        l(
          'White just doubled rooks on the e-file. Run the routine on THEIR back rank: what did that move leave behind?',
          'Las blancas acaban de doblar torres en la columna e. Aplica la rutina a SU última fila: ¿qué dejó atrás esa jugada?',
        ),
        l(
          'The king on g1 has no escape square, and your e8 rook looks through White’s e6 rook. Qxe1+ Rxe1 empties e6, and Rxe1 is mate. White skipped the blunder check: a back rank without luft is always a target.',
          'El rey de g1 no tiene casilla de escape y tu torre de e8 mira a través de la torre blanca de e6. Dxe1+ Txe1 vacía e6 y Txe1 es mate. Las blancas no revisaron: una última fila sin escape siempre es un objetivo.',
        ),
        { arrows: [...arrows('key', 'd2e1'), ...arrows('plan', 'e8e1')], marks: marks('weak', 'e1 g1') },
      ),
      {
        kind: 'quiz',
        fen: SHILLING,
        before: ['c6', 'd4'],
        text: l('Which order makes the routine work under time pressure?', '¿Qué orden hace funcionar la rutina con poco tiempo?'),
        options: [
          l('Their threat, my forcing moves, then a blunder check', 'Su amenaza, mis jugadas forzadas y luego revisar errores'),
          l('My plan first, then their threat if time is left over', 'Mi plan primero, y su amenaza si me sobra tiempo'),
          l('My forcing moves, then my plan, and skip the rest', 'Mis jugadas forzadas, luego mi plan, y omitir lo demás'),
        ],
        answer: 0,
        why: l(
          'Their move can make your plan irrelevant, so it comes first. Forcing moves come next because they limit the replies you must calculate. The blunder check is last because it tests the move you actually chose.',
          'Su jugada puede volver irrelevante tu plan, por eso va primero. Las jugadas forzadas siguen porque limitan las respuestas que debes calcular. La revisión de errores va al final porque pone a prueba la jugada que elegiste de verdad.',
        ),
        arrows: arrows('threat', 'd8g5'),
      },
    ],
  },
  {
    id: 'middlegame-practical-plan',
    category: 'strategy',
    title: l('Plan: several moves in a row', 'Plan: varias jugadas seguidas'),
    intro: l(
      'Stuck for a plan? Ask: “If I could play three moves in a row, how would I mate?” The answer names the target. Then ask what stops it — and attack that piece first.',
      '¿Sin plan? Pregúntate: “Si pudiera jugar tres jugadas seguidas, ¿cómo daría mate?”. La respuesta señala el objetivo. Después pregunta qué lo impide, y ataca primero a esa pieza.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: COLLE,
        text: l(
          'Dream first. With three free moves White would play e4, e5 and Qc2: the pawn kicks the f6 knight, and queen plus bishop give Qxh7 mate. Now you know the target — h7 — and the plan: e4–e5 and the b1–h7 battery.',
          'Primero sueña. Con tres jugadas libres, las blancas jugarían e4, e5 y Dc2: el peón expulsa al caballo de f6 y dama más alfil dan Dxh7 mate. Ya conoces el objetivo, h7, y el plan: e4–e5 y la batería b1–h7.',
        ),
        arrows: [...arrows('plan', 'e3e4 e4e5'), ...arrows('route', 'd1c2'), ...arrows('key', 'd3h7')],
        marks: [...marks('weak', 'h7'), ...marks('key', 'f6')],
      },
      {
        kind: 'concept',
        fen: COLLE,
        text: l(
          'Then wake up: your opponent moves too. The f6 knight is the one piece that holds h7, so your real moves aim at it — e4 to kick it, or a trade that removes it. Hoping they miss the threat stops working as your rating climbs.',
          'Luego despierta: tu rival también mueve. El caballo de f6 es la única pieza que sostiene h7, así que tus jugadas reales apuntan a él: e4 para expulsarlo o un cambio que lo elimine. Esperar que no vea la amenaza deja de funcionar al subir de nivel.',
        ),
        arrows: [...arrows('plan', 'e3e4'), ...arrows('threat', 'f6h7')],
        marks: marks('key', 'f6'),
      },
      puzzle(
        KNIGHT_JOINS_QUEEN,
        'f6h7',
        'Nh5 Qf6 Nxf6+',
        l(
          'Your queen sits on h6. If you had one free move, where would she mate? Find the piece that makes it real.',
          'Tu dama está en h6. Si tuvieras una jugada libre, ¿dónde daría mate? Encuentra la pieza que lo hace realidad.',
        ),
        l(
          'Qg7 would be mate, but g7 has only one attacker. Nh5 adds the second, and the only parry, …Qf6, walks into Nxf6+. Nf5 looks similar but exf5 simply takes it: the knight must go where no pawn can capture it.',
          'Dg7 sería mate, pero g7 tiene un solo atacante. Ch5 añade el segundo, y la única defensa, …Df6, cae en Cxf6+. Cf5 parece parecido, pero exf5 lo captura: el caballo debe ir donde ningún peón pueda tomarlo.',
        ),
        { arrows: [...arrows('key', 'g3h5'), ...arrows('threat', 'h6g7 h5g7')], marks: marks('weak', 'g7') },
      ),
      puzzle(
        QUEEN_THEN_BISHOP,
        'd7d6',
        'Qh6 Be6 Bg5 f6 Bxe6+',
        l(
          'Black’s dark bishop left the kingside. Picture three moves in a row against g7, then start with the first one.',
          'El alfil oscuro negro abandonó el flanco de rey. Imagina tres jugadas seguidas contra g7 y empieza por la primera.',
        ),
        l(
          'The dream is Qh6, Bg5–f6 and Qg7 mate. Qh6 starts it; after Bg5 the bishop is one step from f6. …f6 is the only block, but it stops guarding e6, and Bxe6+ wins a piece with check. Bxf7+ instead just throws the bishop away.',
          'El sueño es Dh6, Ag5–f6 y Dg7 mate. Dh6 lo inicia; tras Ag5 el alfil está a un paso de f6. …f6 es el único bloqueo, pero deja de defender e6, y Axe6+ gana una pieza con jaque. Axf7+ en cambio solo regala el alfil.',
        ),
        { arrows: [...arrows('key', 'd2h6'), ...arrows('route', 'c1g5 g5f6'), ...arrows('threat', 'h6g7')], marks: marks('weak', 'g7') },
      ),
      puzzle(
        DEFLECT_THE_GUARD,
        'c2e4',
        'Bxf3 Qxf3 Qxe1+',
        l(
          'Your queen eyes the e1 rook, but White’s queen guards it. Ask what keeps your idea from working — and remove it.',
          'Tu dama apunta a la torre de e1, pero la dama blanca la defiende. Pregunta qué impide tu idea y elimínalo.',
        ),
        l(
          'Only the e4 queen holds e1. Bxf3 forces a choice: Qxf3 abandons the rook to Qxe1+, and gxf3 rips open the king. Taking on e1 at once fails to Qxe1: the guard has to be pulled away first.',
          'Solo la dama de e4 sostiene e1. Axf3 obliga a elegir: Dxf3 abandona la torre a Dxe1+, y gxf3 abre al rey. Tomar en e1 enseguida falla por Dxe1: primero hay que apartar al defensor.',
        ),
        { arrows: [...arrows('key', 'g4f3'), ...arrows('threat', 'g3e1'), ...arrows('plan', 'e4e1')], marks: marks('weak', 'e1') },
      ),
      puzzle(
        CLEAR_THE_SQUARE,
        'd7c6',
        'Nh5 gxh5 Nf6+ Qxf6 Qxf6',
        l(
          'The dream square is f6 for your knight, with Qg7 to follow. The g6 pawn and the d8 queen stand guard. Open the road.',
          'La casilla soñada para tu caballo es f6, con Dg7 detrás. El peón de g6 y la dama de d8 vigilan. Abre el camino.',
        ),
        l(
          'Nh5 threatens Qg7 mate. Taking it with gxh5 clears the g-file but opens f6 for the other knight: Nf6+ forks king and queen. Nf6+ at once fails to Qxf6, because the queen is not yet overloaded.',
          'Ch5 amenaza Dg7 mate. Tomarlo con gxh5 abre la columna g pero deja f6 al otro caballo: Cf6+ ataca rey y dama. Cf6+ enseguida falla por Dxf6, porque la dama aún no está sobrecargada.',
        ),
        { arrows: [...arrows('key', 'f4h5'), ...arrows('route', 'd5f6'), ...arrows('threat', 'h6g7')], marks: marks('key', 'f6 g7') },
      ),
      {
        kind: 'quiz',
        fen: COLLE,
        text: l('Why ask “how would I mate with several moves in a row?”', '¿Por qué preguntar “cómo daría mate con varias jugadas seguidas”?'),
        options: [
          l('It shows the target and which defender to remove', 'Muestra el objetivo y qué defensor hay que eliminar'),
          l('It finds a forced mate that the opponent cannot stop', 'Encuentra un mate forzado que el rival no puede parar'),
          l('It tells you to move only the queen until mate', 'Te indica mover solo la dama hasta dar mate'),
        ],
        answer: 0,
        why: l(
          'The dream is not a line you will get. It is a map: it names the weak square (h7, g7) and the piece guarding it, so every real move can serve the plan — kick, trade or deflect that guard.',
          'El sueño no es una línea que vayas a conseguir. Es un mapa: señala la casilla débil (h7, g7) y la pieza que la defiende, para que cada jugada real sirva al plan: expulsar, cambiar o desviar a ese defensor.',
        ),
        arrows: arrows('key', 'd3h7'),
        marks: marks('weak', 'h7'),
      },
      {
        kind: 'quiz',
        fen: COLLE,
        text: l('Your plan has one obvious defence. What is the practical choice?', 'Tu plan tiene una defensa obvia. ¿Cuál es la decisión práctica?'),
        options: [
          l('Prepare it so that the defence costs them something', 'Prepararlo para que la defensa les cueste algo'),
          l('Play it at once and hope they overlook the defence', 'Jugarlo ya y esperar que no vean la defensa'),
          l('Drop the idea and trade pieces until it is level', 'Abandonar la idea y cambiar piezas hasta igualar'),
        ],
        answer: 0,
        why: l(
          'A threat that is easy to parry wastes a tempo. Prepare it — chase a defender, add an attacker — so their only defence loosens something else. That is how …Qf6 and …f6 lost material in the puzzles above.',
          'Una amenaza fácil de parar pierde un tiempo. Prepárala, expulsa a un defensor o suma un atacante, para que su única defensa afloje otra cosa. Así es como …Df6 y …f6 perdieron material en los ejercicios de arriba.',
        ),
        arrows: arrows('plan', 'e3e4'),
      },
    ],
  },
  {
    id: 'middlegame-practical-castled-king',
    category: 'strategy',
    title: l('Attack the castled king', 'Ataca al rey enrocado'),
    intro: l(
      'A castled king is safe, not untouchable. Prepare the lever, count the attackers, and only then sacrifice. The same attack often wins material even when mate is defended.',
      'Un rey enrocado está seguro, no es intocable. Prepara la palanca, cuenta los atacantes y solo después sacrifica. El mismo ataque suele ganar material incluso cuando defienden el mate.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: RUY_HOOK,
        text: l(
          'Both kings live on the kingside, so h4–h5 is not free: every pawn step also loosens your own shelter. It becomes a plan only with a stable centre and pieces behind it. Black’s …g6 is the hook your h-pawn can attack.',
          'Ambos reyes están en el flanco de rey, así que h4–h5 no es gratis: cada paso de peón también afloja tu propio refugio. Solo es un plan con centro estable y piezas detrás. El …g6 negro es el gancho que tu peón h puede atacar.',
        ),
        arrows: [...arrows('plan', 'h3h4 h4h5'), ...arrows('route', 'g3f5')],
        marks: [...marks('weak', 'g6'), ...marks('key', 'f5')],
      },
      {
        kind: 'concept',
        fen: GREEK_GIFT,
        before: ['e8', 'g8'],
        text: l(
          'Before sacrificing, count who can join after the first blow. On h7 the bishop strikes at once; the queen can enter through d3 and the f3 knight can jump to g5. If only the king covers the shell, two extra attackers matter.',
          'Antes de sacrificar, cuenta quién puede sumarse tras el primer golpe. El alfil ataca h7 de inmediato; la dama puede entrar por d3 y el caballo de f3 saltar a g5. Si solo el rey cubre la muralla, dos atacantes de más importan.',
        ),
        arrows: [...arrows('threat', 'd3h7'), ...arrows('route', 'd1d3 f3g5')],
        marks: marks('weak', 'h7'),
      },
      puzzle(
        GREEK_GIFT,
        'e8g8',
        'Bxh7+ Kxh7 Ng5+ Kg6 Qd3+ f5 Qg3',
        l(
          'Black has just castled. Open the king’s shelter with the classical bishop sacrifice.',
          'Las negras acaban de enrocarse. Abre el refugio del rey con el sacrificio clásico del alfil.',
        ),
        l(
          'Bxh7+ works because …Kxh7 drags the king out: Ng5+ and Qd3+ add two attackers with check, and Qg3 keeps it exposed. Castling first looks safe but gives Black …f6 and the window closes.',
          'Axh7+ funciona porque …Rxh7 saca al rey: Cg5+ y Dd3+ suman dos atacantes con jaque, y Dg3 lo deja expuesto. Enrocarse primero parece seguro, pero permite …f6 y la ventana se cierra.',
        ),
        { arrows: [...arrows('key', 'd3h7'), ...arrows('route', 'f3g5 d1d3')], marks: marks('weak', 'h7 g6') },
      ),
      puzzle(
        ROOK_LIFT_OPERA,
        'f8g8',
        'Rf3 Bf8 Qxh7+ Kxh7 Rh3+ Bh6 Rxh6#',
        l(
          'Your queen is on h6, but h7 is still covered. Add the missing attacker without rushing the sacrifice.',
          'Tu dama está en h6, pero h7 aún está cubierto. Añade el atacante que falta sin apurar el sacrificio.',
        ),
        l(
          'Rf3 prepares Rh3. After …Bf8, Qxh7+! drags the king onto the h-file and the rook finishes. Qxh7+ at once fails: the king takes and no rook is ready to join.',
          'Tf3 prepara Th3. Tras …Af8, ¡Dxh7+! arrastra al rey a la columna h y la torre remata. Dxh7+ enseguida falla: el rey toma y ninguna torre está lista para sumarse.',
        ),
        { arrows: [...arrows('key', 'f1f3'), ...arrows('route', 'f3h3'), ...arrows('threat', 'h6h7')], marks: marks('weak', 'h7') },
      ),
      puzzle(
        ROOK_SACRIFICE_HFILE,
        'g6f5',
        'Rxh3+ Nh7 Rxh7+ Kxh7 Qh5#',
        l(
          'The rook already stands on the third rank. Use it to strip the king, even though Black can block once.',
          'La torre ya está en la tercera fila. Úsala para desnudar al rey, aunque las negras puedan bloquear una vez.',
        ),
        l(
          'Rxh3+ is a real sacrifice: …Nh7 blocks, but Rxh7+ removes that defender and Qh5 is mate. Qh5 first is met by …Nxh5; the order of the checks decides everything.',
          'Txh3+ es un sacrificio real: …Ch7 bloquea, pero Txh7+ elimina a ese defensor y Dh5 es mate. Si primero Dh5, sigue …Cxh5; el orden de los jaques lo decide todo.',
        ),
        { arrows: [...arrows('key', 'e3h3'), ...arrows('route', 'h3h7'), ...arrows('plan', 'd1h5')], marks: marks('weak', 'h7 h8') },
      ),
      puzzle(
        MATERIAL_ATTACK,
        'b7d5',
        'Rxd5 Qxd5 Bxh7+ Kxh7 Qxd5',
        l(
          'A winning attack does not have to mate. Remove the bishop, then use h7 to pull the king away from the queen.',
          'Un ataque ganador no tiene por qué dar mate. Elimina el alfil y luego usa h7 para alejar al rey de la dama.',
        ),
        l(
          'Rxd5 invites …Qxd5, after which Bxh7+ deflects the king and Qxd5 wins the queen. Bxh7+ first only loses the bishop: the guard on d5 had to be removed before the sacrifice.',
          'Txd5 invita a …Dxd5, después Axh7+ desvía al rey y Dxd5 gana la dama. Axh7+ primero solo pierde el alfil: había que eliminar al defensor de d5 antes del sacrificio.',
        ),
        { arrows: [...arrows('key', 'e5d5'), ...arrows('threat', 'd3h7'), ...arrows('plan', 'd2d5')], marks: marks('key', 'd5 h7') },
      ),
      {
        kind: 'quiz',
        fen: RUY_HOOK,
        text: l('Why is a same-side pawn storm a commitment, not a default?', '¿Por qué una avalancha del mismo lado es un compromiso y no la opción automática?'),
        options: [
          l('It moves the same pawns that shelter your own king', 'Mueve los mismos peones que protegen a tu propio rey'),
          l('It is slow because pawns cannot capture enemy pieces', 'Es lenta porque los peones no pueden capturar piezas'),
          l('It blocks every rook and bishop standing behind them', 'Bloquea a todas las torres y alfiles situados detrás'),
        ],
        answer: 0,
        why: l(
          'With both kings on one flank, your attacking pawns and your defensive shield are the same pawns. Push them only when the centre is stable or their pieces cannot counterattack.',
          'Con ambos reyes en un flanco, tus peones de ataque y tu escudo defensivo son los mismos. Avánzalos solo cuando el centro esté estable o sus piezas no puedan contraatacar.',
        ),
        arrows: arrows('plan', 'h3h4 h4h5'),
        marks: marks('weak', 'g6'),
      },
      {
        kind: 'practice',
        fen: ROOK_LIFT_OPERA,
        text: l(
          'Play the attack: first lift the rook, then open h7 and use the h-file. Do not sacrifice before the rook is ready.',
          'Juega el ataque: primero sube la torre, luego abre h7 y usa la columna h. No sacrifiques antes de que la torre esté lista.',
        ),
        goal: 'win',
        elo: 1200,
      },
    ],
  },
  {
    id: 'middlegame-practical-opposite-castling',
    category: 'strategy',
    title: l('Opposite-side castling races', 'Carreras con enroques opuestos'),
    intro: l(
      'When kings castle on opposite wings, pawn storms become cheap and time becomes the currency. The winner is usually not the pawn farthest advanced, but the side that first opens a line to the king.',
      'Cuando los reyes se enrocan en flancos opuestos, las avalanchas cuestan poco y el tiempo es la moneda. Suele ganar quien primero abre una línea hacia el rey, no quien avanza más un peón.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DRAGON_RACE,
        before: ['e1', 'c1'],
        text: l(
          'Opposite castling changes the price of a pawn storm: the pawns you throw forward are not sheltering your king. White races with h4–h5 against g6; Black answers with …b5 and pressure toward c2 and b2.',
          'El enroque opuesto cambia el precio de la avalancha: los peones que lanzas no protegen a tu rey. Las blancas corren con h4–h5 contra g6; las negras responden con …b5 y presión hacia c2 y b2.',
        ),
        arrows: [...arrows('plan', 'h2h4 h4h5'), ...arrows('plan', 'b7b5')],
        marks: [...marks('weak', 'g6'), ...marks('key', 'c2 b2')],
      },
      {
        kind: 'concept',
        fen: DRAGON_CONTACT,
        before: ['h4', 'h5'],
        text: l(
          'When the pawns touch, the normal choice is to trade, not to push past. hxg6 opens the h-file for the rook; closing the file gives the king time to reorganize. Open lines are the real finish line of the race.',
          'Cuando los peones se tocan, lo normal es cambiar, no pasar de largo. hxg6 abre la columna h para la torre; cerrar la columna da tiempo al rey para reorganizarse. Las líneas abiertas son la verdadera meta.',
        ),
        arrows: [...arrows('key', 'h5g6'), ...arrows('route', 'h1h5')],
        marks: [...marks('weak', 'g6'), ...marks('key', 'h8')],
      },
      puzzle(
        BLACK_H_LEVER,
        'b4d2',
        'h4 Kh2 hxg3+ fxg3 Qxg3+',
        l(
          'Black’s queen and rook are already close, but g3 is still solid. Start the pawn lever that makes it collapse.',
          'La dama y la torre negras ya están cerca, pero g3 sigue sólido. Inicia la palanca de peón que lo hace colapsar.',
        ),
        l(
          '…h4 first is essential: after …hxg3+ White must recapture with the f-pawn, and only then Qxg3+ is safe. Capturing on g3 immediately loses the queen to fxg3.',
          'Primero …h4 es esencial: tras …hxg3+ las blancas deben recapturar con el peón f, y solo entonces Dxg3+ es seguro. Capturar en g3 de inmediato pierde la dama por fxg3.',
        ),
        { arrows: [...arrows('key', 'h5h4'), ...arrows('plan', 'h4g3 f3g3')], marks: marks('weak', 'g3 g1') },
      ),
      puzzle(
        QUEENSIDE_PAWN_BREAK,
        'h5h4',
        'b6 Qd7 Qxc5+',
        l(
          'White’s pawn is already on b5 and Black’s king is on c8. Use the pawn as a battering ram, not as decoration.',
          'El peón blanco ya está en b5 y el rey negro en c8. Usa el peón como ariete, no como decoración.',
        ),
        l(
          'b6 attacks the queen and forces her off the c-file. Then Qxc5+ is safe because the queen no longer guards c5. Playing Qxc5 first simply trades queens and wastes the attacking moment.',
          'b6 ataca a la dama y la obliga a dejar la columna c. Entonces Dxc5+ es seguro porque la dama ya no defiende c5. Jugar Dxc5 primero solo cambia damas y desperdicia el momento de ataque.',
        ),
        { arrows: [...arrows('key', 'b5b6'), ...arrows('plan', 'c3c5')], marks: marks('weak', 'c7 c5 c8') },
      ),
      puzzle(
        PILLSBURY_MATE,
        'e8e7',
        'Qxh7+ Kxh7 Rh3+ Bh4 Rxh4#',
        l(
          'The white rook is on the third rank and the black king has only pawns around it. Choose the correct first check.',
          'La torre blanca está en la tercera fila y el rey negro solo tiene peones alrededor. Elige el primer jaque correcto.',
        ),
        l(
          'Qxh7+ comes first so that …Kxh7 puts the king on the h-file before Rh3+. The reverse order fails: after Rh3 Black can play …h6 and keep the file closed.',
          'Dxh7+ va primero para que …Rxh7 coloque al rey en la columna h antes de Th3+. El orden inverso falla: tras Th3 las negras juegan …h6 y mantienen la columna cerrada.',
        ),
        { arrows: [...arrows('key', 'h5h7'), ...arrows('route', 'd3h3')], marks: marks('weak', 'h7 h8') },
      ),
      puzzle(
        HFILE_ROOK_SAC,
        'd1e2',
        'Rxh2+ Kxh2 Rh8+',
        l(
          'Black’s queen is inside White’s position and both rooks can use the h-file. Break the last pawn in front of the king.',
          'La dama negra está dentro de la posición blanca y ambas torres pueden usar la columna h. Rompe el último peón delante del rey.',
        ),
        l(
          'Rxh2+ drags the king onto the h-file; after Kxh2 the second rook lands on h8 with check. Qxe2 instead swaps the attacker that made the invasion possible and the attack disappears.',
          'Txh2+ arrastra al rey a la columna h; tras Rxh2 la segunda torre entra en h8 con jaque. Dxe2, en cambio, cambia la atacante que hizo posible la invasión y el ataque desaparece.',
        ),
        { arrows: [...arrows('key', 'h4h2'), ...arrows('route', 'd8h8')], marks: marks('weak', 'h2 h1') },
      ),
      puzzle(
        DEFLECTION_RXG6,
        'b7b4',
        'Rxg6+ hxg6 Qxg6+ Kh8 Qxf7',
        l(
          'White’s king is far away on a1, so the attack can spend material. Remove the g6 pawn that keeps the queen out.',
          'El rey blanco está lejos en a1, así que el ataque puede invertir material. Elimina el peón g6 que mantiene fuera a la dama.',
        ),
        l(
          'Rxg6+ deflects the h-pawn; after hxg6 the queen enters with check and wins the f7 rook. Qxg6+ at once is impossible in practice because hxg6 simply captures her.',
          'Txg6+ desvía al peón h; tras hxg6 la dama entra con jaque y gana la torre f7. Dxg6+ enseguida es imposible en la práctica porque hxg6 simplemente la captura.',
        ),
        { arrows: [...arrows('key', 'g1g6'), ...arrows('plan', 'h5g6 g6f7')], marks: marks('weak', 'g6 f7 g8') },
      ),
      {
        kind: 'quiz',
        fen: DRAGON_CONTACT,
        text: l('What is the first goal of an opposite-side pawn storm?', '¿Cuál es el primer objetivo de una avalancha con enroques opuestos?'),
        options: [
          l('Open a file or strip the pawns around the king', 'Abrir una columna o arrancar los peones alrededor del rey'),
          l('Advance one pawn as far as possible toward promotion', 'Avanzar un peón lo más lejos posible hacia la coronación'),
          l('Win enough space to stop every enemy piece moving', 'Ganar espacio suficiente para impedir que sus piezas se muevan'),
        ],
        answer: 0,
        why: l(
          'The pawn is a can opener: its job is to create contact and open lines for queen and rooks. Promotion is a distant bonus, and space without an open line often gives the king time.',
          'El peón es un abrelatas: su trabajo es crear contacto y abrir líneas para dama y torres. La coronación es un premio lejano, y espacio sin línea abierta suele dar tiempo al rey.',
        ),
        arrows: arrows('key', 'h5g6'),
        marks: marks('weak', 'g6 h8'),
      },
      {
        kind: 'practice',
        fen: BLACK_H_LEVER,
        text: l(
          'Conduct Black’s attack: use the h-pawn as a lever, open the shelter, and bring the queen in only when she cannot be captured.',
          'Dirige el ataque negro: usa el peón h como palanca, abre el refugio y entra con la dama solo cuando no puedan capturarla.',
        ),
        goal: 'win',
        elo: 1250,
      },
    ],
  },
  {
    id: 'middlegame-practical-uncastled-king',
    category: 'tactics',
    title: l('The king stuck in the centre', 'El rey atrapado en el centro'),
    intro: l(
      'An uncastled king is a temporary target. Open the centre, use checks to gain time, and strike before one quiet move lets the king escape.',
      'Un rey sin enrocar es un objetivo temporal. Abre el centro, usa jaques para ganar tiempo y golpea antes de que una jugada tranquila permita escapar al rey.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CENTER_KING_CHECK,
        before: ['f7', 'f5'],
        text: l(
          'A king in the centre is not losing by itself. The danger is time: every check costs the defender a move and can keep the king exactly where the files will open. Here Black is close to castling, so this is a use-it-now moment.',
          'Un rey en el centro no pierde por sí solo. El peligro es el tiempo: cada jaque cuesta una jugada al defensor y puede mantenerlo justo donde se abrirán las líneas. Aquí las negras están cerca de enrocarse: hay que usarlo ya.',
        ),
        arrows: [...arrows('threat', 'd3b5 d1d4')],
        marks: marks('weak', 'e8 d4'),
      },
      {
        kind: 'concept',
        fen: CENTER_KING_EFILE,
        before: ['h7', 'h6'],
        text: l(
          'The e-file is the natural road to an uncastled king. Put a rook on it, remove pieces blocking it, and open the centre before counting material. If every reply is forced, the king never gets the one tempo it needs.',
          'La columna e es el camino natural hacia un rey sin enrocar. Coloca una torre en ella, retira las piezas que la bloquean y abre el centro antes de contar material. Si cada respuesta es forzada, el rey no consigue el tiempo que necesita.',
        ),
        arrows: [...arrows('route', 'f1e1 f3e5'), ...arrows('key', 'e2d3')],
        marks: marks('weak', 'e6 e1'),
      },
      puzzle(
        CENTER_KING_ROOK_SAC,
        'd5c7',
        'Rxe4+ dxe4 Qxe4+ Qe3 dxe3',
        l(
          'White’s knight attacks both black rooks. Instead of a passive rescue, punish the king still standing on e1.',
          'El caballo blanco ataca las dos torres negras. En vez de salvarlas pasivamente, castiga al rey que sigue en e1.',
        ),
        l(
          'Rxe4+ sacrifices one rook to smash the shelter: after dxe4 the queen checks, and the d-pawn finally takes the white queen. …Rc8 saves one rook but loses the other and leaves White free to consolidate.',
          'Txe4+ sacrifica una torre para romper el refugio: tras dxe4 la dama da jaque y el peón d finalmente toma la dama blanca. …Tc8 salva una torre, pierde la otra y deja a las blancas consolidarse.',
        ),
        { arrows: [...arrows('key', 'e8e4'), ...arrows('plan', 'f3e4 d4e3')], marks: marks('weak', 'e1 e4') },
      ),
      puzzle(
        CENTER_KING_QH5,
        'g7f6',
        'Qh5+ Kd8 Nf7+ Kc8 Nxh8',
        l(
          'Black’s king is still on e8. Force it to move before sending the knight into the position.',
          'El rey negro sigue en e8. Oblígalo a moverse antes de lanzar el caballo a la posición.',
        ),
        l(
          'Qh5+ first pushes the king to d8, so Nf7+ arrives with check and forks the rook. Nf7 at once is not a fork with tempo at all: Black simply answers Qxf7.',
          'Primero Dh5+ empuja al rey a d8, así Cf7+ llega con jaque y ataca la torre. Cf7 inmediato no es un ataque doble con tiempo: las negras simplemente responden Dxf7.',
        ),
        { arrows: [...arrows('key', 'd1h5'), ...arrows('plan', 'g5f7 f7h8')], marks: marks('weak', 'e8 h8') },
      ),
      puzzle(
        CENTER_KING_CHECK,
        'f7f5',
        'Bb5+ Bd7 Bxd7+ Qxd7 Qxd4',
        l(
          'Black is nearly safe, but the bishop on d4 is loose. Use the king’s position to reach it with tempo.',
          'Las negras casi están seguras, pero el alfil de d4 está suelto. Usa la posición del rey para alcanzarlo con tiempo.',
        ),
        l(
          'Bb5+ forces …Bd7, and Bxd7+ removes the defender while keeping the initiative. Only then does the queen have a clear path to d4. Bxf5 wins a mere pawn and gives Black time to reorganize.',
          'Ab5+ obliga a …Ad7, y Axd7+ elimina al defensor manteniendo la iniciativa. Solo entonces la dama tiene camino libre hasta d4. Axf5 gana un simple peón y da tiempo a las negras para reorganizarse.',
        ),
        { arrows: [...arrows('key', 'd3b5'), ...arrows('plan', 'b5d7 d1d4')], marks: marks('weak', 'e8 d4') },
      ),
      puzzle(
        CENTER_KING_EFILE,
        'h7h6',
        'Bxd3 Bxd3 Re1+ Kd6 Ne5',
        l(
          'The black knight on d3 blocks your pieces. Choose the order that both removes it and opens the road to the king.',
          'El caballo negro de d3 bloquea a tus piezas. Elige el orden que lo elimina y abre el camino hacia el rey.',
        ),
        l(
          'Bxd3 first removes the knight. When the bishop recaptures, e2 is empty and Re1+ finally uses the e-file. Re1 first fails tactically because the knight can capture on e1.',
          'Primero Axd3 elimina el caballo. Cuando el alfil recaptura, e2 queda vacía y Te1+ por fin usa la columna e. Te1 primero falla tácticamente porque el caballo puede capturar en e1.',
        ),
        { arrows: [...arrows('key', 'e2d3'), ...arrows('plan', 'f1e1 f3e5')], marks: marks('weak', 'e6 e1 d3') },
      ),
      {
        kind: 'quiz',
        fen: CENTER_KING_QH5,
        text: l('Why does the attacker have to hurry against an uncastled king?', '¿Por qué el atacante debe darse prisa contra un rey sin enrocar?'),
        options: [
          l('One quiet defensive move can close the tactical window', 'Una jugada defensiva tranquila puede cerrar la ventana táctica'),
          l('Central kings become stronger after every attacking check', 'Los reyes centrales se vuelven más fuertes tras cada jaque'),
          l('Open files lose their value whenever queens stay on board', 'Las columnas abiertas pierden valor si las damas siguen en el tablero'),
        ],
        answer: 0,
        why: l(
          'The target is temporary. If the king castles or the centre closes, the same checks may become harmless. Strike while every reply is forced; do not spend the key tempo grabbing loose material.',
          'El objetivo es temporal. Si el rey se enroca o el centro se cierra, los mismos jaques pueden volverse inofensivos. Golpea mientras cada respuesta esté forzada; no gastes el tiempo clave capturando material suelto.',
        ),
        arrows: arrows('threat', 'd1h5 g5f7'),
        marks: marks('weak', 'e8'),
      },
      {
        kind: 'practice',
        fen: CENTER_KING_ROOK_SAC,
        text: l(
          'Play Black: open the uncastled king with the rook sacrifice, keep checking first, and only then collect the material.',
          'Juega con negras: abre al rey sin enrocar con el sacrificio de torre, sigue dando jaque primero y solo después recoge el material.',
        ),
        goal: 'win',
        elo: 1200,
      },
    ],
  },
  {
    id: 'middlegame-practical-defence',
    category: 'strategy',
    title: l('Defend actively when under attack', 'Defiende activamente bajo ataque'),
    intro: l(
      'Passive defence rarely works for long. Challenge the attacking pieces, trade the right attackers, and keep enough activity to create counterplay.',
      'La defensa pasiva rara vez funciona mucho tiempo. Desafía a las piezas atacantes, cambia a las correctas y conserva actividad suficiente para crear contrajuego.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CHALLENGE_INVADER,
        before: ['g4', 'h3'],
        text: l(
          'The first defensive question is not “where does my king run?” but “which attacking piece can I challenge?” Black’s queen and bishop cooperate on g2. A defender that attacks the queen can change the whole calculation.',
          'La primera pregunta defensiva no es “¿dónde huye mi rey?”, sino “¿qué pieza atacante puedo desafiar?”. Dama y alfil negros cooperan sobre g2. Un defensor que ataca a la dama puede cambiar todo el cálculo.',
        ),
        arrows: [...arrows('threat', 'g6g2 h3g2'), ...arrows('plan', 'f3h4')],
        marks: marks('weak', 'g2 g1'),
      },
      {
        kind: 'concept',
        fen: ACTIVE_DEFENSE,
        before: ['g2', 'h4'],
        text: l(
          'Down material, the bad reflex is to liquidate your active pieces and hope. Keep counterplay, but do exchange the pieces attacking you. Here White can activate the rook first and only then win back the knight.',
          'Con material de menos, el mal reflejo es liquidar tus piezas activas y esperar. Conserva contrajuego, pero sí cambia las piezas que te atacan. Aquí las blancas activan primero la torre y solo entonces recuperan el caballo.',
        ),
        arrows: [...arrows('plan', 'g1g3'), ...arrows('plan', 'f3h4')],
        marks: marks('key', 'h4 h3'),
      },
      puzzle(
        CHALLENGE_INVADER,
        'g4h3',
        'Nh4 Qg5 Rxh3',
        l(
          'The bishop has landed on h3 and g2 is pinned. Meet the invasion with a defender that fights back.',
          'El alfil ha llegado a h3 y g2 está clavado. Responde a la invasión con un defensor que contraataca.',
        ),
        l(
          'Nh4 attacks the queen first, so she must leave the g6–g2 line; only then can the rook safely capture the bishop. The passive Kh1 is not defence at all: Qxg2 is mate in one.',
          'Ch4 ataca primero a la dama, que debe abandonar la línea g6–g2; solo entonces la torre puede capturar con seguridad el alfil. El pasivo Rh1 no es defensa: Dxg2 es mate en uno.',
        ),
        { arrows: [...arrows('key', 'f3h4'), ...arrows('plan', 'e3h3')], marks: marks('weak', 'g2 h3') },
      ),
      puzzle(
        SHIELD_KNIGHT,
        'e6h3',
        'gxh3 Qxh3 Nh2',
        l(
          'Black has sacrificed the bishop near your king. Limit the damage and build the last defensive shield.',
          'Las negras han sacrificado el alfil junto a tu rey. Limita el daño y construye el último escudo defensivo.',
        ),
        l(
          'gxh3 removes the invading piece even though the queen recaptures the pawn. Nh2 then covers g4 and the key light squares around the king. Kh1 leaves the queen and knight cooperation intact and loses the initiative.',
          'gxh3 elimina la pieza invasora aunque la dama recapture el peón. Ch2 cubre entonces g4 y las casillas claras clave alrededor del rey. Rh1 deja intacta la cooperación de dama y caballo y pierde la iniciativa.',
        ),
        { arrows: [...arrows('key', 'g2h3'), ...arrows('plan', 'f3h2')], marks: marks('weak', 'g1 g4 h3') },
      ),
      puzzle(
        TRADE_ATTACKING_QUEEN,
        'c8h3',
        'Nh4 Qg4 Qxh3 Qxh3 gxh3',
        l(
          'The queen and bishop are both inside your kingside. Force the trade that removes the attack instead of moving the king.',
          'La dama y el alfil están dentro de tu flanco de rey. Fuerza el cambio que elimina el ataque en lugar de mover el rey.',
        ),
        l(
          'Nh4 again starts by attacking the queen. When she steps to g4, Qxh3 removes the bishop and the queens come off. Kh1 fails immediately to Qxg2 mate because the g-pawn is pinned.',
          'Ch4 empieza de nuevo atacando a la dama. Cuando va a g4, Dxh3 elimina el alfil y las damas se cambian. Rh1 falla de inmediato por Dxg2 mate porque el peón g está clavado.',
        ),
        { arrows: [...arrows('key', 'f3h4'), ...arrows('plan', 'b3h3')], marks: marks('weak', 'g2 h3') },
      ),
      puzzle(
        ACTIVE_DEFENSE,
        'g2h4',
        'Rg3 Qf5 Nxh4 Qh5+ Nf3',
        l(
          'White is short of material and the black knight is attacking. Use activity to make the capture safe before taking it.',
          'Las blancas tienen menos material y el caballo negro ataca. Usa la actividad para hacer segura la captura antes de tomar.',
        ),
        l(
          'Rg3 hits the queen and pushes her off the h-file; then Nxh4 really wins the knight because Qxh4 is no longer available. Taking first with Nxh4 loses the knight straight back to the queen.',
          'Tg3 ataca a la dama y la empuja fuera de la columna h; entonces Cxh4 realmente gana el caballo porque Dxh4 ya no existe. Tomar primero con Cxh4 pierde el caballo enseguida ante la dama.',
        ),
        { arrows: [...arrows('key', 'g1g3'), ...arrows('plan', 'f3h4 h4f3')], marks: marks('key', 'h4 h3 e2') },
      ),
      {
        kind: 'quiz',
        fen: ACTIVE_DEFENSE,
        text: l('When defending a worse position, which exchange is usually correct?', 'Al defender una posición peor, ¿qué cambio suele ser correcto?'),
        options: [
          l('Trade their active attackers, keep your counterplay pieces', 'Cambia sus atacantes activos y conserva tus piezas de contrajuego'),
          l('Trade your most active piece before it becomes exposed', 'Cambia tu pieza más activa antes de que quede expuesta'),
          l('Trade as many pieces as possible, regardless of activity', 'Cambia tantas piezas como sea posible, sin mirar la actividad'),
        ],
        answer: 0,
        why: l(
          'Simplification helps only when it removes their attacking power. If you also liquidate your active pieces, the defender is left passive and still worse. Counterplay is what makes the opponent slow down.',
          'La simplificación ayuda solo cuando elimina su poder de ataque. Si también liquidas tus piezas activas, el defensor queda pasivo y sigue peor. El contrajuego es lo que obliga al rival a frenarse.',
        ),
        arrows: arrows('plan', 'g1g3'),
        marks: marks('key', 'h4 h3'),
      },
    ],
  },
  {
    id: 'middlegame-practical-conversion',
    category: 'strategy',
    title: l('Convert an advantage into a win', 'Convierte la ventaja en victoria'),
    intro: l(
      'An advantage is not a point on the scoreboard. Convert it into something permanent: material, a winning endgame, a passed pawn, or a direct mate.',
      'Una ventaja no es un punto en el marcador. Conviértela en algo permanente: material, un final ganador, un peón pasado o un mate directo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CONVERT_PASSER,
        before: ['f8', 'c5'],
        text: l(
          'Before converting, name your real asset. Here it is not “being better” in the abstract: it is the far-advanced a-pawn. The correct conversion removes the queen counterplay first, then lets the pawn decide the game.',
          'Antes de convertir, nombra tu verdadero activo. Aquí no es “estar mejor” en abstracto: es el peón a muy avanzado. La conversión correcta elimina primero el contrajuego de la dama y luego deja que el peón decida.',
        ),
        arrows: [...arrows('key', 'a6a7'), ...arrows('plan', 'g1c5')],
        marks: marks('key', 'a6 c5'),
      },
      {
        kind: 'concept',
        fen: CONVERT_ATTACK,
        before: ['g7', 'g8'],
        text: l(
          'Dominance also has to be cashed out. Sometimes the winning conversion is not immediate simplification: first increase the attack, then accept the exchange exactly when it leads to material or a clean endgame.',
          'La superioridad también hay que cobrarla. A veces la conversión ganadora no es simplificar de inmediato: primero aumenta el ataque y acepta el cambio justo cuando lleva a material o a un final limpio.',
        ),
        arrows: [...arrows('threat', 'f6h6 f6f7'), ...arrows('route', 'h5g6')],
        marks: marks('weak', 'g8 h6'),
      },
      puzzle(
        CONVERT_FORCED_TRADE,
        'e4b4',
        'Qxb4 Bxb4 Rxb4',
        l(
          'Black’s queen is attacking yours and is only guarded by the bishop. Turn that loose protection into a permanent piece win.',
          'La dama negra ataca a la tuya y solo la defiende el alfil. Convierte esa protección endeble en una pieza ganada permanente.',
        ),
        l(
          'Qxb4 forces Bxb4, and Rxb4 wins the bishop back with interest: the queens disappear and White keeps the extra piece. Retreating with Qa2 leaves Black active and still a pawn up.',
          'Dxb4 obliga a Axb4, y Txb4 recupera el alfil con interés: las damas desaparecen y las blancas conservan la pieza de más. Retirarse con Da2 deja a las negras activas y aún con un peón extra.',
        ),
        { arrows: [...arrows('key', 'b3b4'), ...arrows('plan', 'd6b4 b1b4')], marks: marks('key', 'b4 d6') },
      ),
      puzzle(
        CONVERT_QUEEN_TRADE,
        'e1g1',
        'Qd4+ Qe3 Qxe3+ Kxe3 Rxg1',
        l(
          'Black has dynamic pressure, but it will evaporate unless it becomes material. Force the queen trade at exactly the right moment.',
          'Las negras tienen presión dinámica, pero se evaporará si no se convierte en material. Fuerza el cambio de damas en el momento exacto.',
        ),
        l(
          'Qd4+ is a check first, so White has no time to save the g1 rook. After the queen trade the king is dragged to e3 and Rxg1 wins it. Grabbing the rook immediately lets Kxg1 recapture and leaves Black with nothing concrete.',
          'Dd4+ es primero jaque, así las blancas no tienen tiempo de salvar la torre g1. Tras el cambio de damas el rey queda arrastrado a e3 y Txg1 la gana. Tomar la torre enseguida permite a Rxg1 recapturar y deja a las negras sin nada concreto.',
        ),
        { arrows: [...arrows('key', 'c3d4'), ...arrows('plan', 'd4e3 g6g1')], marks: marks('key', 'e3 g1') },
      ),
      puzzle(
        CONVERT_ATTACK,
        'g7g8',
        'Rxh6 Qe5 Qxe5 dxe5 Rxh5',
        l(
          'White’s pieces dominate the kingside, but domination is temporary. Cash it in through attack, then simplify on your terms.',
          'Las piezas blancas dominan el flanco de rey, pero la superioridad es temporal. Cóbrala mediante el ataque y luego simplifica en tus términos.',
        ),
        l(
          'Rxh6 starts by taking apart the shelter. When Black offers queens with Qe5, accepting is correct because dxe5 exposes the h5 bishop and Rxh5 wins it. If White plays Qe5 first, Black simply captures the queen with Qxe5.',
          'Txh6 empieza desmontando el refugio. Cuando las negras ofrecen damas con De5, aceptar es correcto porque dxe5 expone al alfil h5 y Txh5 lo gana. Si las blancas juegan De5 primero, las negras simplemente capturan la dama con Dxe5.',
        ),
        { arrows: [...arrows('key', 'f6h6'), ...arrows('plan', 'b2e5 h6h5')], marks: marks('weak', 'h6 h5 g8') },
      ),
      puzzle(
        CONVERT_PASSER,
        'f8c5',
        'Qxc5+ Kxc5 a7 Rxa7 Rxa7 Bf1 Ne3 Bxg2 Nxg2',
        l(
          'The a-pawn is the asset, but Black’s queen can create counterplay. Choose the conversion sequence that makes the passer decisive.',
          'El peón a es el activo, pero la dama negra puede crear contrajuego. Elige la secuencia de conversión que hace decisivo al peón pasado.',
        ),
        l(
          'Qxc5+ removes the queen first and forces the king to recapture; only then does a7 become overwhelming. Advancing a7 immediately fails to Qxg1+ and a devastating counterattack before the pawn can promote.',
          'Dxc5+ elimina primero a la dama y obliga al rey a recapturar; solo entonces a7 se vuelve arrollador. Avanzar a7 de inmediato falla por Dxg1+ y un contraataque devastador antes de coronar.',
        ),
        { arrows: [...arrows('key', 'g1c5'), ...arrows('plan', 'a6a7 a1a7')], marks: marks('key', 'a6 c5 a7') },
      ),
      {
        kind: 'quiz',
        fen: CONVERT_QUEEN_TRADE,
        text: l('When you are winning, what makes simplification correct?', 'Cuando estás ganando, ¿qué hace correcta la simplificación?'),
        options: [
          l('It removes counterplay and preserves your decisive asset', 'Elimina el contrajuego y preserva tu activo decisivo'),
          l('It is always correct whenever you have one extra pawn', 'Siempre es correcta cuando tienes un peón de más'),
          l('It reduces calculation, even if it gives away the asset', 'Reduce el cálculo, aunque entregue tu activo principal'),
        ],
        answer: 0,
        why: l(
          'Winning positions are not simplified by habit. Trade the pieces that give the opponent counterplay while keeping the pawn, piece, or attack that makes you winning. Otherwise simplification can be the losing mistake.',
          'Las posiciones ganadoras no se simplifican por costumbre. Cambia las piezas que dan contrajuego al rival y conserva el peón, pieza o ataque que te hace ganar. Si no, simplificar puede ser el error perdedor.',
        ),
        arrows: arrows('plan', 'c3d4 d4e3'),
        marks: marks('key', 'e3 g1'),
      },
      {
        kind: 'practice',
        fen: CONVERT_PASSER,
        text: l(
          'Play White: neutralize the queen counterplay before advancing the passed pawn, then convert the extra material carefully.',
          'Juega con blancas: neutraliza el contrajuego de la dama antes de avanzar el peón pasado y convierte después el material extra con cuidado.',
        ),
        goal: 'win',
        elo: 1100,
      },
    ],
  },
  {
    id: 'middlegame-practical-opening-plans',
    category: 'strategy',
    title: l('Middlegame plans by opening family', 'Planes del mediojuego según la apertura'),
    intro: l(
      'Do not memorize only moves. Learn the pawn structure your opening creates: what it protects, which piece is hard to develop, and which pawn lever changes the position.',
      'No memorices solo jugadas. Aprende la estructura de peones que crea tu apertura: qué protege, qué pieza cuesta desarrollar y qué palanca de peón cambia la posición.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: LONDON_STRUCTURE,
        before: ['c7', 'c5'],
        text: l(
          'Opening families are structure families. The London triangle is meant to keep d4 solid, use e5 as an outpost, and prepare e4 later. When Black attacks the base with …c5, the first question is how the structure survives.',
          'Las familias de aperturas son familias de estructuras. El triángulo de Londres busca mantener firme d4, usar e5 como avanzada y preparar e4 después. Cuando las negras atacan la base con …c5, la primera pregunta es cómo sobrevive la estructura.',
        ),
        arrows: [...arrows('plan', 'c2c3 e3e4'), ...arrows('route', 'f3e5')],
        marks: marks('key', 'd4 e5 c3'),
      },
      {
        kind: 'concept',
        fen: QGD_STRUCTURE,
        before: ['e2', 'e3'],
        text: l(
          'Classical defences are built around freeing breaks. In the Caro-Kann Advance, Black hits d4 quickly with …c5. In Queen’s Gambit structures, the problem piece is often the c8 bishop: …b6 solves it while keeping …c5 in reserve.',
          'Las defensas clásicas se construyen alrededor de rupturas liberadoras. En la Caro-Kann de avance, las negras golpean pronto d4 con …c5. En estructuras de Dama, la pieza problema suele ser el alfil c8: …b6 lo soluciona manteniendo …c5 en reserva.',
        ),
        arrows: [...arrows('plan', 'b7b6 c8b7'), ...arrows('plan', 'c7c5')],
        marks: marks('key', 'c8 b7 c5'),
      },
      puzzle(
        LONDON_STRUCTURE,
        'c7c5',
        'c3',
        l(
          'Black has just attacked the d4 base of the London triangle. Choose the move that keeps the structure doing its job.',
          'Las negras acaban de atacar la base d4 del triángulo de Londres. Elige la jugada que mantiene la estructura cumpliendo su función.',
        ),
        l(
          'c3 reinforces d4 and keeps the pyramid intact; White can still develop and later aim for e4. Grabbing with dxc5 releases the strong central point and hands Black easy development after Bxc5.',
          'c3 refuerza d4 y mantiene intacta la pirámide; las blancas aún pueden desarrollarse y luego apuntar a e4. Capturar con dxc5 suelta el fuerte punto central y regala desarrollo fácil tras Axc5.',
        ),
        { arrows: [...arrows('key', 'c2c3'), ...arrows('plan', 'e3e4')], marks: marks('key', 'd4 c3') },
      ),
      puzzle(
        VIENNA_ACCEPTED,
        'e5f4',
        'e5',
        l(
          'Black has taken the Vienna pawn on f4. Before thinking about recovering it, use the central asset White already has.',
          'Las negras han tomado el peón de Viena en f4. Antes de pensar en recuperarlo, usa el activo central que las blancas ya tienen.',
        ),
        l(
          'e5 uses the advanced pawn to chase the f6 knight before it settles. The tempting Bc4 develops a piece but leaves the knight stable and gives Black time for …c6 and …d5 in the centre.',
          'e5 usa el peón avanzado para expulsar al caballo f6 antes de que se afiance. El tentador Ac4 desarrolla una pieza, pero deja estable al caballo y da tiempo para …c6 y …d5 en el centro.',
        ),
        { arrows: [...arrows('key', 'e4e5'), ...arrows('route', 'g1f3 d2d4')], marks: marks('key', 'e5 f6') },
      ),
      puzzle(
        ALAPIN_CENTER,
        'd2d4',
        'd5',
        l(
          'White has built the ideal c3+d4 Alapin centre. Challenge it before the pawns start rolling forward.',
          'Las blancas han construido el centro ideal c3+d4 del Alapin. Desafíalo antes de que los peones empiecen a rodar.',
        ),
        l(
          '…d5 contests the centre immediately and prevents White from keeping both pawns unchallenged. …Nf6 looks natural, but d5 and e5 can chase it with tempo while the centre grows.',
          '…d5 disputa el centro de inmediato e impide que las blancas mantengan ambos peones sin oposición. …Cf6 parece natural, pero d5 y e5 pueden expulsarlo con tiempo mientras el centro crece.',
        ),
        { arrows: [...arrows('key', 'd7d5')], marks: marks('key', 'd4 e4 d5') },
      ),
      puzzle(
        SCANDINAVIAN_QUEEN,
        'g1f3',
        'c6',
        l(
          'The Scandinavian queen is active on a5 but exposed. Build the retreat and the structure instead of chasing immediate tricks.',
          'La dama escandinava está activa en a5 pero expuesta. Construye la retirada y la estructura en vez de perseguir trucos inmediatos.',
        ),
        l(
          '…c6 controls d5 and gives the queen a calm retreat to c7, so Black can develop with …Bf5, …e6 and …Nbd7. The greedy-looking …e5 releases the tension and simply loses the central battle after dxe5.',
          '…c6 controla d5 y da a la dama una retirada tranquila a c7, así las negras se desarrollan con …Af5, …e6 y …Cbd7. El aparentemente ambicioso …e5 libera la tensión y simplemente pierde la batalla central tras dxe5.',
        ),
        { arrows: [...arrows('key', 'c7c6'), ...arrows('route', 'a5c7 c8f5')], marks: marks('key', 'c6 d5 a5') },
      ),
      puzzle(
        CARO_ADVANCE,
        'e4e5',
        'c5',
        l(
          'White has just advanced e5 and created a pawn chain. Find the Caro-Kann lever against its base.',
          'Las blancas acaban de avanzar e5 y crear una cadena de peones. Encuentra la palanca de la Caro-Kann contra su base.',
        ),
        l(
          '…c5 attacks d4 at once, before White protects the chain comfortably with c3 and Nf3. …e6 is solid but locks the c8 bishop inside and leaves the chain unchallenged for the moment.',
          '…c5 ataca d4 de inmediato, antes de que las blancas protejan cómodamente la cadena con c3 y Cf3. …e6 es sólido, pero encierra al alfil c8 dentro y deja la cadena sin presión por ahora.',
        ),
        { arrows: [...arrows('key', 'c6c5'), ...arrows('threat', 'c5d4')], marks: marks('key', 'd4 e5 c5') },
      ),
      puzzle(
        QGD_STRUCTURE,
        'e2e3',
        'b6',
        l(
          'Black has almost completed development, but the c8 bishop has no future. Choose the structural plan.',
          'Las negras casi completan el desarrollo, pero el alfil c8 no tiene futuro. Elige el plan estructural.',
        ),
        l(
          '…b6 prepares …Bb7, gives the bishop a real diagonal, and keeps …c5 as the central freeing break. …Qe8 is only a passive shuffle: it neither develops the bishop nor challenges White’s centre.',
          '…b6 prepara …Ab7, da al alfil una diagonal real y mantiene …c5 como ruptura central liberadora. …De8 es solo un movimiento pasivo: no desarrolla el alfil ni desafía el centro blanco.',
        ),
        { arrows: [...arrows('key', 'b7b6'), ...arrows('route', 'c8b7 c7c5')], marks: marks('key', 'c8 b7 c5') },
      ),
      {
        kind: 'quiz',
        fen: CARO_ADVANCE,
        text: l('Which question best identifies an opening family’s middlegame plan?', '¿Qué pregunta identifica mejor el plan de mediojuego de una familia de aperturas?'),
        options: [
          l('Which pawn lever frees my pieces or attacks their base?', '¿Qué palanca de peón libera mis piezas o ataca su base?'),
          l('Which piece can I move twice before development ends?', '¿Qué pieza puedo mover dos veces antes de terminar el desarrollo?'),
          l('How quickly can I copy the opponent’s latest move?', '¿Con qué rapidez puedo copiar la última jugada del rival?'),
        ],
        answer: 0,
        why: l(
          'The opening’s structure tells you where the lever is. Development moves are necessary, but the plan begins when you know which pawn break frees your pieces or damages their pawn chain.',
          'La estructura de la apertura te dice dónde está la palanca. Las jugadas de desarrollo son necesarias, pero el plan empieza cuando sabes qué ruptura libera tus piezas o daña su cadena de peones.',
        ),
        arrows: arrows('plan', 'c6c5'),
        marks: marks('key', 'd4 e5'),
      },
    ],
  },
  {
    id: 'middlegame-practical-amateur-errors',
    category: 'tactics',
    title: l('Punish typical amateur errors', 'Castiga los errores típicos de aficionado'),
    intro: l(
      'Club games repeat the same mistakes: grabbing pawns with the queen, early queen raids, a back rank without air, and grabbing material while the king is exposed. Learn the standard punishment for each.',
      'Las partidas de club repiten los mismos errores: comer peones con la dama, salidas tempranas de dama, una última fila sin aire y capturar material con el rey expuesto. Aprende el castigo estándar de cada uno.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: GREEDY_KNIGHT,
        before: ['f3', 'e5'],
        text: l(
          'Most amateur errors share one root: a move that wins something but ignores what the opponent can do next. When your opponent grabs, run the routine for them: which checks, captures and threats did that grab allow?',
          'La mayoría de errores de aficionado tienen una raíz común: una jugada que gana algo pero ignora lo que el rival puede hacer después. Cuando tu rival captura, aplica la rutina por él: ¿qué jaques, capturas y amenazas permitió esa captura?',
        ),
        arrows: arrows('threat', 'd8g5'),
        marks: marks('weak', 'e5 g2'),
      },
      puzzle(
        GREEDY_KNIGHT,
        'f3e5',
        'Qg5',
        l(
          'White has just grabbed the e5 pawn with the knight. Punish the greed with a double attack.',
          'Las blancas acaban de comerse el peón e5 con el caballo. Castiga la codicia con un ataque doble.',
        ),
        l(
          'Qg5 attacks the e5 knight and the g2 pawn at the same time. White cannot keep everything, and Black wins back material with active pieces. …d5 is less clear: White keeps the extra pawn after Bxd5.',
          'Dg5 ataca a la vez el caballo de e5 y el peón de g2. Las blancas no pueden mantenerlo todo, y las negras recuperan material con piezas activas. …d5 es menos claro: las blancas conservan el peón de más tras Axd5.',
        ),
        { arrows: [...arrows('key', 'd8g5'), ...arrows('threat', 'g5e5 g5g2')], marks: marks('weak', 'e5 g2') },
      ),
      puzzle(
        EARLY_QUEEN,
        'h5f3',
        'Nf6',
        l(
          'White’s queen has come out early and is again eyeing f7. Do not panic: answer the early queen with development.',
          'La dama blanca salió pronto y vuelve a apuntar a f7. No te asustes: responde a la dama temprana con desarrollo.',
        ),
        l(
          'Nf6 develops, blocks the f-file in front of f7, and prepares quick castling. The queen raid has achieved nothing and White must spend more time bringing it back. Passive pawn moves would give White the time the queen move cost.',
          'Cf6 desarrolla, bloquea la columna f delante de f7 y prepara el enroque rápido. La salida de dama no ha logrado nada y las blancas deben gastar más tiempo en recolocarla. Jugadas pasivas de peón devolverían el tiempo que costó la dama.',
        ),
        { arrows: [...arrows('key', 'g8f6'), ...arrows('threat', 'f3f7')], marks: marks('key', 'f7 f6') },
      ),
      puzzle(
        POISONED_B2,
        'b6b2',
        'Na4 Qxa1 Qxa1',
        l(
          'Black’s queen has grabbed the b2 pawn and is deep in your position. Cut off her escape.',
          'La dama negra se comió el peón b2 y está muy dentro de tu posición. Corta su escapatoria.',
        ),
        l(
          'Na4 attacks the queen and closes her exits. She can only take the a1 rook, and Qxa1 wins the queen for rook and pawn. This is the classic price of the poisoned b2 pawn.',
          'Ca4 ataca a la dama y le cierra las salidas. Solo puede tomar la torre a1, y Dxa1 gana la dama por torre y peón. Este es el precio clásico del peón envenenado de b2.',
        ),
        { arrows: [...arrows('key', 'c3a4'), ...arrows('plan', 'b2a1 d1a1')], marks: marks('weak', 'b2 a1') },
      ),
      puzzle(
        NO_LUFT,
        'd4e5',
        'Qxf7+ Kh8 Qf8+ Rxf8 Rxf8#',
        l(
          'Black’s king has no escape square and f7 is guarded only by the king. Exploit the back rank.',
          'El rey negro no tiene casilla de escape y f7 solo lo defiende el rey. Explota la última fila.',
        ),
        l(
          'Qxf7+ drives the king to h8, then Qf8+ sacrifices the queen to drag the e8 rook away: Rxf8 is mate because no pawn move ever gave the king air. One quiet …h6 earlier would have avoided all of it.',
          'Dxf7+ lleva al rey a h8, y después Df8+ sacrifica la dama para desviar la torre de e8: Txf8 es mate porque ningún avance de peón dio aire al rey. Un tranquilo …h6 antes lo habría evitado.',
        ),
        { arrows: [...arrows('key', 'f3f7'), ...arrows('plan', 'f7f8 f1f8')], marks: marks('weak', 'f7 f8 g8') },
      ),
      puzzle(
        GREEDY_FORK,
        'g5f7',
        'Nc2+ Kf1 Rd1#',
        l(
          'White’s knight has just forked your rooks. Ignore the material and look at White’s king first.',
          'El caballo blanco acaba de hacer un ataque doble a tus torres. Ignora el material y mira primero al rey blanco.',
        ),
        l(
          'Nc2+ forces Kf1, because d2 and d1 are covered by the d8 rook. Then Rd1 is mate. Moving a threatened rook would let White keep the material; checks come before saving pieces.',
          'Cc2+ obliga a Rf1, porque d2 y d1 están cubiertas por la torre de d8. Después Td1 es mate. Mover una torre atacada dejaría a las blancas con el material; los jaques van antes que salvar piezas.',
        ),
        { arrows: [...arrows('key', 'd4c2'), ...arrows('plan', 'd8d1')], marks: marks('weak', 'e1 d1') },
      ),
      {
        kind: 'quiz',
        fen: POISONED_B2,
        text: l('What is the common lesson behind these punishments?', '¿Cuál es la lección común detrás de estos castigos?'),
        options: [
          l('Every grab or raid must be checked for the opponent’s forcing replies', 'Toda captura o incursión debe revisarse contra las respuestas forzadas del rival'),
          l('Material should always be accepted when the opponent offers it', 'El material siempre debe aceptarse cuando el rival lo ofrece'),
          l('Queens should leave the board early to avoid any danger', 'Las damas deben salir del tablero pronto para evitar peligros'),
        ],
        answer: 0,
        why: l(
          'The errors look different, but each player stopped after “I win something.” The punishment comes from checks, captures and threats that the grab allowed. Running the routine prevents both making and missing these errors.',
          'Los errores parecen distintos, pero cada jugador se detuvo tras “gano algo”. El castigo llega por jaques, capturas y amenazas que esa captura permitió. Aplicar la rutina evita cometer y pasar por alto estos errores.',
        ),
        arrows: arrows('key', 'c3a4'),
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'practice',
        fen: POISONED_B2,
        text: l(
          'Play White after the queen grabbed b2: trap her, collect the material, and convert the queen advantage without giving checks back.',
          'Juega con blancas después de que la dama tomara b2: atrápala, recoge el material y convierte la ventaja de dama sin conceder jaques.',
        ),
        goal: 'win',
        elo: 1100,
      },
    ],
  },
  {
    id: 'middlegame-practical-decisions',
    category: 'strategy',
    title: l('Practical decisions at the board', 'Decisiones prácticas ante el tablero'),
    intro: l(
      'Strong practical players do not calculate everything. They spot the critical moment, compare the threats of both sides, and choose the move that keeps the most pressure with the least risk.',
      'Los jugadores prácticos fuertes no lo calculan todo. Detectan el momento crítico, comparan las amenazas de ambos bandos y eligen la jugada que mantiene más presión con menos riesgo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PILE_ON_PIN,
        before: ['f2', 'f3'],
        text: l(
          'Spend your time where it matters. A position with checks, pins, loose pieces or a race of threats is critical; a quiet manoeuvre is not. Here the e3 knight is pinned to the king by the b6 queen: that is a signal to stop and look.',
          'Gasta el tiempo donde importa. Una posición con jaques, clavadas, piezas sueltas o una carrera de amenazas es crítica; una maniobra tranquila no. Aquí el caballo de e3 está clavado al rey por la dama de b6: es una señal para detenerse y mirar.',
        ),
        arrows: [...arrows('threat', 'b6g1'), ...arrows('plan', 'a8e8')],
        marks: marks('weak', 'e3'),
      },
      {
        kind: 'concept',
        fen: FASTER_MATE,
        before: ['c5', 'a4'],
        text: l(
          'When both sides attack, count moves, not pieces. Ask: “If I ignore their threat, is my threat faster or more forcing?” A mate threat or a check can outrank material and turn a worse position around.',
          'Cuando ambos atacan, cuenta jugadas, no piezas. Pregunta: “Si ignoro su amenaza, ¿mi amenaza es más rápida o más forzada?”. Una amenaza de mate o un jaque pueden valer más que el material y dar la vuelta a una posición peor.',
        ),
        arrows: [...arrows('threat', 'c7c2 a4b2'), ...arrows('plan', 'd2h2 h2h7')],
        marks: marks('weak', 'c2 h7'),
      },
      puzzle(
        PILE_ON_PIN,
        'f2f3',
        'Rae8 Qf2 Rxe3',
        l(
          'The e3 knight is pinned and cannot move. Choose the quiet move that adds pressure instead of rushing.',
          'El caballo de e3 está clavado y no puede moverse. Elige la jugada tranquila que añade presión en lugar de precipitarte.',
        ),
        l(
          'Rae8 adds a third attacker to the pinned knight. White has no way to add enough defenders, so Black wins it on the next move. Capturing at once is premature: …Rxe3 Rxe3 leaves Black without a winning follow-up.',
          'Tae8 añade un tercer atacante sobre el caballo clavado. Las blancas no pueden sumar suficientes defensores, así que las negras lo ganan en la jugada siguiente. Capturar de inmediato es prematuro: …Txe3 Txe3 deja a las negras sin continuación ganadora.',
        ),
        { arrows: [...arrows('key', 'a8e8'), ...arrows('threat', 'b6e3 e5e3')], marks: marks('weak', 'e3') },
      ),
      puzzle(
        BIGGER_THREAT,
        'c6d4',
        'Rh3 Bh4 Rxh4 Qxh4 Qxh4',
        l(
          'The d4 knight attacks your rook on f3. Before saving material, compare it with the biggest threat you can make.',
          'El caballo de d4 ataca tu torre de f3. Antes de salvar material, compáralo con la mayor amenaza que puedes crear.',
        ),
        l(
          'Rh3 saves the rook with a mate threat on h7. Black must block with …Bh4, and Rxh4 wins the queen after …Qxh4 Qxh4. Ordinary retreats such as Rg3 or Rd3 lose time and leave Black with a comfortable game.',
          'Th3 salva la torre con amenaza de mate en h7. Las negras deben interponer …Ah4, y Txh4 gana la dama tras …Dxh4 Dxh4. Retiradas normales como Tg3 o Td3 pierden tiempo y dejan a las negras cómodas.',
        ),
        { arrows: [...arrows('key', 'f3h3'), ...arrows('threat', 'h5h7')], marks: marks('weak', 'h7') },
      ),
      puzzle(
        FASTER_MATE,
        'c5a4',
        'Qh2 Qxc2+ Qxc2 Rxc2+ Kxc2',
        l(
          'You are down material and Black threatens your king. Find the attacking move that is faster than Black’s attack.',
          'Tienes menos material y las negras amenazan a tu rey. Encuentra la jugada de ataque que es más rápida que el ataque negro.',
        ),
        l(
          'Qh2 threatens Qh7 mate. Black’s attack is one move too slow, so …Qxc2+ only forces a trade, and after Kxc2 White is ahead by the exchange. Defensive moves such as Kb1 let Black continue the attack.',
          'Dh2 amenaza Dh7 mate. El ataque negro llega una jugada tarde, así que …Dxc2+ solo fuerza un cambio, y tras Rxc2 las blancas tienen ventaja de calidad. Jugadas defensivas como Rb1 permiten a las negras seguir atacando.',
        ),
        { arrows: [...arrows('key', 'd2h2'), ...arrows('threat', 'h2h7')], marks: marks('weak', 'h7 c2') },
      ),
      puzzle(
        DIAGONAL_BATTERY,
        'f6f5',
        'Qc3 f6 c5',
        l(
          'Black has just advanced the f-pawn and loosened the long diagonal. Create a threat that forces another concession.',
          'Las negras acaban de avanzar el peón f y han debilitado la gran diagonal. Crea una amenaza que fuerce otra concesión.',
        ),
        l(
          'Qc3 forms a battery with the b2 bishop and threatens Qg7 mate. After …f6, c5 attacks the d6 bishop, and Black cannot keep both the bishop and the c6 pawn. Quiet f4 would let Black reorganize.',
          'Dc3 forma una batería con el alfil de b2 y amenaza Dg7 mate. Tras …f6, c5 ataca al alfil de d6 y las negras no pueden conservar a la vez el alfil y el peón c6. El tranquilo f4 dejaría a las negras reorganizarse.',
        ),
        { arrows: [...arrows('key', 'c2c3'), ...arrows('threat', 'b2g7'), ...arrows('plan', 'c4c5')], marks: marks('weak', 'g7 d6 c6') },
      ),
      puzzle(
        LAST_PIECE,
        'f3h2',
        'Rae8 Nf3 Re2 d4 Bxd4',
        l(
          'White’s king is on f1 and most of White’s pieces are undeveloped. Bring your last inactive piece into the attack.',
          'El rey blanco está en f1 y la mayoría de sus piezas siguen sin desarrollar. Incorpora al ataque tu última pieza inactiva.',
        ),
        l(
          'Rae8 doubles the rooks before White can untangle. After Nf3, …Re2 invades the second rank, and d4 is met by …Bxd4. Grabbing g4 with …Rxg4 is tempting but slower and lets White develop.',
          'Tae8 dobla las torres antes de que las blancas se desenreden. Tras Cf3, …Te2 invade la segunda fila, y a d4 sigue …Axd4. Comer en g4 con …Txg4 tienta, pero es más lento y deja desarrollarse a las blancas.',
        ),
        { arrows: [...arrows('key', 'a8e8'), ...arrows('route', 'e4e2')], marks: marks('weak', 'e2 f2') },
      ),
      {
        kind: 'quiz',
        fen: BIGGER_THREAT,
        text: l('Your rook is attacked. What is the practical first question?', 'Tu torre está atacada. ¿Cuál es la primera pregunta práctica?'),
        options: [
          l('Do I have a stronger threat than saving the rook?', '¿Tengo una amenaza más fuerte que salvar la torre?'),
          l('Which square is safest for the rook in the long term?', '¿Qué casilla es más segura para la torre a largo plazo?'),
          l('Can I spend the most time on this move to be sure?', '¿Puedo gastar el mayor tiempo en esta jugada para estar seguro?'),
        ],
        answer: 0,
        why: l(
          'Material threats matter, but a stronger counter-threat can make them irrelevant. Compare the most forcing ideas first; if none works, then choose the safest square without wasting the clock.',
          'Las amenazas de material importan, pero una contraamenaza más fuerte puede volverlas irrelevantes. Compara primero las ideas más forzadas; si ninguna funciona, elige la casilla más segura sin malgastar reloj.',
        ),
        arrows: arrows('key', 'f3h3'),
        marks: marks('weak', 'h7 f3'),
      },
    ],
  },
]
