import type { Lesson } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

// Sources studied: Susan Polgar, Chess Tactics for Champions; Bobby Fischer Teaches Chess;
// GothamChess tactics and speedrun-guide transcripts. Puzzle positions are adapted from real-game
// fragments in the app's CC0 Lichess puzzle corpus; all teaching text is original.

const SCAN_CHECKS = '7Q/4k1p1/p7/4r3/8/3q1P2/1P3P1P/R4RK1 b - - 0 39'
const SCAN_ATTACK = 'r4rk1/ppp2ppp/2nbp3/6Bq/7N/2PP1P2/P1PQ2PP/R4RK1 w - - 1 15'
const DOUBLE_QUEEN = 'r1bqk1nr/pp3ppp/2nbp3/1Bp5/3pP3/3P1NN1/PPP2PPP/R1BQK2R b KQkq - 0 7'
const DOUBLE_ROOK = '2rr2k1/p6p/1p4p1/5p2/4pP2/PN2N1P1/1P5P/1K5R b - - 1 25'
const DEFLECT = '1r3r2/Q1qk3p/2pp1npb/2p2P2/8/2N5/PP3PPP/4RRK1 w - - 1 20'
const REMOVE_GUARD = '8/1rk2ppp/1p3q2/2p5/Q2n4/B6P/PPr2PP1/3R1RK1 w - - 0 27'
const OVERLOADED = '6k1/8/2q1b3/2n5/8/B7/5P2/4R1K1 w - - 0 1'
const DECOY_ROOK = '3r2k1/2R1qpp1/7p/8/5Q2/1PP5/5PPP/3r1RK1 b - - 0 26'
const DECOY_KING = '5r1k/p5pp/1p3qn1/2pBp3/2PpP1Q1/PP6/2K4R/8 w - - 2 31'
const INTERFERENCE = '4r1k1/2q2pp1/2p1b2p/r2pP3/3B4/b4N1P/5PP1/1R1QR1K1 w - - 0 24'
const CLEARANCE = '2rr3k/p3q1pp/b4p2/3Bp3/4Q2N/6P1/P1p1P2P/3R2K1 w - - 0 29'
const XRAY = 'r2r2k1/5pp1/2Q4p/pp6/4P3/PqP5/1P1R1PPP/3R2K1 b - - 0 25'
const ZWISCHENZUG = 'r2b2k1/5p1p/6p1/8/B7/8/P5PP/3R2K1 b - - 0 25'
const BACKRANK_PAWN = '3r2k1/6pp/p4n2/1p6/4B3/1N6/PPp2PPP/2R3K1 b - - 0 25'
const BACKRANK_QUEEN = 'rn3rk1/pp4pp/2p2q2/8/3PR3/2P5/P1P3PP/R1BQ2K1 b - - 0 17'
const NO_LUFT = 'r5k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1'
const LUFT = 'r5k1/5ppp/8/8/8/7P/5PP1/6K1 w - - 0 1'
const NET_ROOK = '1r4r1/2q2ppk/2pb1n2/1p2pN1p/4P3/4Q1RP/PP3PP1/R5K1 w - - 0 26'
const NET_CLEAR = 'r2q1rk1/pp2bpp1/2p1b2p/4P3/3PNn2/1P1Q3P/P4BP1/1BR2RK1 w - - 5 26'
// Fresh hands-on positions adapted from the CC0 Lichess puzzle corpus. Each solution was
// checked with Stockfish before insertion; the comments show the solver-visible line in SAN.
const TSCAN_DRILL_1 = '1R2R3/p7/1p1k3p/1Pb5/P5p1/6P1/5r1P/7K b - - 7 41' // Rf1+ Kg2 Rg1#
const TSCAN_DRILL_2 = '3r1k2/p2n3p/1p2Bpp1/2r2N2/4q3/6QP/P5P1/5R1K w - - 2 41' // Qd6+ Ke8 Qe7#
const TSCAN_DRILL_3 = '4r1k1/p1R1n2p/4N3/5r2/6K1/6PP/P3R3/8 b - - 4 46' // h5+ Kh4 Ng6#

const DOUBLE_DRILL_1 = '8/p7/2R3p1/4Nn2/2P2k1p/7K/Pr6/8 w - - 4 51' // Nd3+ Kg5 Nxb2
const DOUBLE_DRILL_2 = 'r3k2r/pp3ppp/n1p1b3/1N1p1q2/3P4/1BP5/PP4PP/R1BQ3K w kq - 0 15' // Nd6+ Kd7 Nxf5
const DOUBLE_DRILL_3 = '6k1/5p1p/Q3p3/1p3q2/7P/P5P1/3r1P2/4R1K1 w - - 1 38' // Qc8+ Kg7 Qc3+ Qf6 Qxd2

const DEFENDER_DRILL_1 = '1r2kr2/pp3p1p/2b1p3/4N3/2P1n3/1N1B4/P3KP1P/6R1 w - - 5 22' // Nxc6 bxc6 Bxe4
const DEFENDER_DRILL_2 = 'r4rk1/pp1qbppp/4pn2/6B1/4p3/P1NQ4/1PP2PPP/R4RK1 w - - 0 15' // Qxd7 Nxd7 Bxe7
const DEFENDER_DRILL_3 = '4rrk1/p1q3pp/3bb3/Np1n1p2/1Ppp1P2/P2P1QNP/2PB2P1/R3R1K1 w - - 2 21' // Rxe6 Rxe6 Qxd5

const DECOY_DRILL_1 = '4r1k1/pp2rp1p/5Rp1/1q6/P7/1P4Q1/5PPP/5RK1 b - - 0 22' // Qxf1+ Kxf1 Re1#
const DECOY_DRILL_2 = '3r3r/4kp2/4p1p1/4P3/2Q2P2/4q3/P5PP/2R2R1K b - - 2 27' // Rxh2+ Kxh2 Rh8#
const DECOY_DRILL_3 = '8/8/5k2/5pnp/8/5NKP/6P1/8 w - - 12 67' // Nxg5 Kxg5 h4+ Kf6 Kf4

const LINES_DRILL_1 = '2b5/p1p2kqp/1p1p2p1/3P4/1PP5/4QPn1/P2K2P1/R3R3 b - - 12 37' // Qb2+ Kd1 Qxa1+
const LINES_DRILL_2 = 'Q1b2rk1/2q2p1p/1p2pbp1/pP6/2P5/P2B1N2/5PPP/3R1RK1 b - - 0 20' // Bb7 Qa7 Ra8 Qxa8+ Bxa8
const LINES_DRILL_3 = '5r1k/p3Nppp/1p1Np3/1Pr1P3/7P/2P2bq1/P5P1/3R2K1 w - - 0 32' // Nxf7+ Rxf7 Rd8+ Rf8 Rxf8#

const XRAY_DRILL_1 = '5r1k/3p2bp/p4pp1/qp1Pr3/8/1Q4B1/PP2RPPP/4R1K1 b - - 0 23' // Qxe1+ Rxe1 Rxe1#
const XRAY_DRILL_2 = '8/p1r3pk/8/3R4/2Rp4/3r1P2/P3K1PP/8 b - - 0 36' // Re3+ Kd2 Rxc4
const XRAY_DRILL_3 = '2r2r1k/2R2ppp/p3P3/1p6/5N2/3BPN2/Pq3PPP/2R3K1 b - - 2 25' // Qxc1+ Rxc1 Rxc1+

const BACKRANK_DRILL_1 = 'rn1q1r1k/p1b3pp/2p4N/P2pp3/1pPP1QP1/7P/1P6/R4RK1 w - - 2 23' // Qxf8+ Qxf8 Rxf8#
const BACKRANK_DRILL_2 = '2r2nk1/p5pp/bp2p3/3pP1q1/3P4/1P3QP1/P2N2B1/5RK1 w - - 2 24' // Qf7+ Kh8 Qxf8+ Rxf8 Rxf8#
const BACKRANK_DRILL_3 = 'r3k1nr/pp2npp1/2p4p/4q2P/8/2N1B3/PPPQb1P1/3R2KR w kq - 0 16' // Qd7+ Kf8 Qd8+ Rxd8 Rxd8#

const NET_DRILL_1 = '3r1rk1/p3R2p/2p2p2/1pP5/1n1P1P2/1q4P1/1B2Q2P/2K1R3 w - - 4 33' // Qg4+ Kh8 Qg7#
const NET_DRILL_2 = '4r2k/2q4r/2p4Q/p5P1/1p1Pp1P1/2P1N2P/PP6/4bRK1 w - - 1 29' // Rf8+ Rxf8 Qxf8#
const NET_DRILL_3 = '6k1/pBp2ppp/7r/1P5q/2PP2b1/P5N1/3Q1PP1/R5K1 b - - 8 25' // Qh2+ Kf1 Qh1+ Nxh1 Rxh1#

/** Compact authoring helper for the added hands-on drills: arrow the first solver move. */
const practical = (fen: string, en: string, es: string, line: string, whyEn: string, whyEs: string) => {
  const moves = line.split(' ')
  return {
    kind: 'puzzle' as const,
    fen,
    text: l(en, es),
    moves,
    why: l(whyEn, whyEs),
    arrows: arrows('key', moves[0]),
  }
}

export const TACTICS_LESSONS: Lesson[] = [
  {
    id: 'tactics-scan',
    category: 'tactics',
    title: l('Scan checks, captures, threats', 'Revisa jaques, capturas y amenazas'),
    intro: l(
      'Tactics are found, not invented. Use the same scan every move: checks first, captures second, threats third. Forcing moves make calculation small enough to finish.',
      'Las tácticas se encuentran, no se inventan. Usa el mismo repaso en cada jugada: primero jaques, después capturas y luego amenazas. Las jugadas forzadas hacen el cálculo lo bastante pequeño para terminarlo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SCAN_CHECKS,
        text: l(
          'Start with the moves your opponent cannot ignore. Checks come first because the king must answer. Captures come next because material changes immediately. Only then look at attacks that create a threat.',
          'Empieza por las jugadas que tu rival no puede ignorar. Los jaques van primero porque el rey debe responder. Las capturas van después porque el material cambia de inmediato. Solo entonces busca ataques que creen una amenaza.',
        ),
        arrows: [...arrows('route', 'e5g5'), ...arrows('threat', 'd3f3')],
        marks: marks('weak', 'h1'),
      },
      {
        kind: 'quiz',
        fen: SCAN_CHECKS,
        text: l('Why scan checks before everything else?', '¿Por qué revisar los jaques antes que todo lo demás?'),
        options: [
          l('Checks usually win material, since the king cannot hit back', 'Los jaques suelen ganar material, porque el rey no puede devolver el golpe'),
          l('They force a reply, so the calculation tree stays tiny', 'Obligan a responder, así que el árbol de cálculo queda pequeño'),
          l('A check can never be a blunder, so it is always the safest try', 'Un jaque nunca puede ser un error grave, así que siempre es el intento más seguro'),
        ],
        answer: 1,
        why: l(
          'A check can be bad, but it is never quiet. Your opponent must answer it, so you can calculate concrete replies instead of guessing among dozens of normal moves.',
          'Un jaque puede ser malo, pero nunca es tranquilo. Tu rival debe responderlo, así que puedes calcular respuestas concretas en vez de adivinar entre docenas de jugadas normales.',
        ),
        arrows: arrows('threat', 'e5g5'),
      },
      {
        kind: 'puzzle',
        fen: SCAN_CHECKS,
        text: l('Black to move. Use checks all the way down and do not give White a quiet move.', 'Juegan las negras. Usa jaques hasta el final y no des a las blancas una jugada tranquila.'),
        moves: uci(SCAN_CHECKS, 'Rg5+ Kh1 Qxf3#'),
        why: l(
          'Rg5+ sends the king to h1, then Qxf3 is mate. The point of scanning checks is not one check; it is checking whether the next check still exists.',
          'Tg5+ envía al rey a h1 y después Dxf3 es mate. El sentido de revisar jaques no es dar uno; es comprobar si todavía existe el siguiente jaque.',
        ),
        arrows: [...arrows('route', 'e5g5'), ...arrows('key', 'd3f3')],
        marks: marks('weak', 'h1'),
      },
      {
        kind: 'concept',
        fen: SCAN_ATTACK,
        text: l(
          'No winning check or capture? Move to tier three: create a threat. Attack something valuable and poorly defended. Here the humble pawn g2 can attack Black’s queen.',
          '¿No hay jaque ni captura ganadora? Pasa al tercer nivel: crea una amenaza. Ataca algo valioso y mal defendido. Aquí el humilde peón de g2 puede atacar la dama negra.',
        ),
        arrows: arrows('plan', 'g2g4'),
        marks: marks('weak', 'h5 g5'),
      },
      {
        kind: 'quiz',
        fen: SCAN_ATTACK,
        text: l('Which move uses the third tier correctly?', '¿Qué jugada usa bien el tercer nivel?'),
        options: [
          l('g4 — attack the queen', 'g4 — atacar la dama'),
          l('Rad1 — centralize a rook', 'Rad1 — centralizar una torre'),
          l('h3 — take a quiet pawn move', 'h3 — hacer una jugada tranquila de peón'),
        ],
        answer: 0,
        why: l(
          'g4! attacks the queen with a pawn. She has no good retreat; taking the bishop on g5 only lets your queen recapture her. The quiet moves are useful in general, but they win nothing here.',
          '¡g4! ataca la dama con un peón. No tiene buena retirada; tomar el alfil de g5 solo permite a tu dama capturarla. Las jugadas tranquilas son útiles en general, pero aquí no ganan nada.',
        ),
        arrows: arrows('key', 'g2g4'),
      },
      {
        kind: 'puzzle',
        fen: SCAN_ATTACK,
        text: l('White to move. Trap the queen by using the cheapest attacker on the board.', 'Juegan las blancas. Atrapa la dama usando la atacante más barata del tablero.'),
        moves: uci(SCAN_ATTACK, 'g4 Qxg5 Qxg5'),
        why: l(
          'g4 attacks the queen and closes her escape. If she takes the bishop, your queen takes her. Checks and captures did not win at once, so the forcing attack did the job.',
          'g4 ataca la dama y cierra su escape. Si toma el alfil, tu dama la captura. Los jaques y las capturas no ganaban de inmediato, así que el ataque forzoso hizo el trabajo.',
        ),
        arrows: [...arrows('key', 'g2g4'), ...arrows('threat', 'h5g5 d2g5')],
      },
      practical(
        TSCAN_DRILL_1,
        'Black to move. Scan only checks: drive the king, then look for the next check.',
        'Juegan las negras. Revisa solo jaques: empuja al rey y busca el siguiente jaque.',
        'f2f1 h1g2 f1g1',
        'Rf1+ forces the king onto g2, and Rg1 is mate because the box is already sealed. The scan keeps the whole line forcing.',
        'Tf1+ obliga al rey a pasar a g2, y Tg1 es mate porque la caja ya está cerrada. El escaneo mantiene forzosa toda la línea.',
      ),
      practical(
        TSCAN_DRILL_2,
        'White to move. Put the queen check first in the scan and finish the forced line.',
        'Juegan las blancas. Pon el jaque de dama primero en el escaneo y termina la línea forzada.',
        'g3d6 f8e8 d6e7',
        'Qd6+ leaves the king only one direction, and Qe7 is mate because the knight and bishop control the exits.',
        'Dd6+ deja al rey una sola dirección, y De7 es mate porque el caballo y el alfil controlan las salidas.',
      ),
      practical(
        TSCAN_DRILL_3,
        'Black to move. Even a pawn check can start it; keep scanning until the net closes.',
        'Juegan las negras. Incluso un jaque de peón puede empezarla; sigue revisando hasta cerrar la red.',
        'h7h5 g4h4 e7g6',
        'h5+ drags the king to h4, then Ng6 is mate. The first move works because every flight square is already owned.',
        'h5+ arrastra al rey a h4, y después Cg6 es mate. La primera jugada funciona porque todas las salidas ya están controladas.',
      ),
    ],
  },
  {
    id: 'tactics-double-attacks',
    category: 'tactics',
    title: l('Double attacks beyond forks', 'Ataques dobles más allá de horquillas'),
    intro: l(
      'A fork is only one kind of double attack. Queens, rooks, bishops and even pawns can create two problems at once — especially when enemy pieces are loose.',
      'La horquilla es solo una clase de ataque doble. Damas, torres, alfiles e incluso peones pueden crear dos problemas a la vez, sobre todo cuando las piezas rivales están sueltas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DOUBLE_QUEEN,
        text: l(
          'A double attack means one move creates two real threats. The knight fork is famous, but the queen is the great geometry piece: she can check on one line and hit a loose piece on another.',
          'Un ataque doble significa que una jugada crea dos amenazas reales. La horquilla de caballo es famosa, pero la dama es la gran pieza geométrica: puede dar jaque en una línea y golpear una pieza suelta en otra.',
        ),
        arrows: arrows('route', 'd8a5'),
        marks: marks('weak', 'b5 e1'),
      },
      {
        kind: 'quiz',
        fen: DOUBLE_QUEEN,
        text: l('Why are loose pieces the first place to look for double attacks?', '¿Por qué las piezas sueltas son el primer lugar para buscar ataques dobles?'),
        options: [
          l('Loose pieces are usually the most valuable pieces on the board', 'Las piezas sueltas suelen ser las más valiosas del tablero'),
          l('The opponent cannot save two undefended targets with one move', 'El rival no puede salvar dos objetivos indefensos con una sola jugada'),
          l('Defended pieces can never be won, so only loose ones are worth a look', 'Las piezas defendidas nunca se pueden ganar, así que solo vale la pena mirar las sueltas'),
        ],
        answer: 1,
        why: l(
          'A double attack wins because one defender cannot cover two independent problems. Undefended pieces make the second threat real instead of merely optical.',
          'Un ataque doble gana porque un defensor no puede cubrir dos problemas independientes. Las piezas indefensas hacen que la segunda amenaza sea real y no solo visual.',
        ),
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: DOUBLE_QUEEN,
        text: l('Black to move. Use the queen to attack White’s king and the loose bishop at the same time.', 'Juegan las negras. Usa la dama para atacar al rey blanco y al alfil suelto al mismo tiempo.'),
        moves: uci(DOUBLE_QUEEN, 'Qa5+ Nd2 Qxb5'),
        why: l(
          'Qa5+ checks along one diagonal while attacking b5 along the fifth rank. White must answer the check, so the bishop is collected next.',
          'Da5+ da jaque por una diagonal mientras ataca b5 por la quinta fila. Las blancas deben responder al jaque, así que el alfil se captura después.',
        ),
        arrows: [...arrows('key', 'd8a5'), ...arrows('threat', 'a5e1 a5b5')],
      },
      {
        kind: 'concept',
        fen: DOUBLE_ROOK,
        text: l(
          'Rooks fork on ranks and files. Black’s rook can land on d3 and look sideways at both white knights. One piece attacks two; only one can be saved.',
          'Las torres dan horquillas por filas y columnas. La torre negra puede llegar a d3 y mirar hacia ambos caballos blancos. Una pieza ataca a dos; solo una puede salvarse.',
        ),
        arrows: [...arrows('route', 'd8d3'), ...arrows('threat', 'd3b3 d3e3')],
        marks: marks('weak', 'b3 e3'),
      },
      {
        kind: 'quiz',
        fen: DOUBLE_ROOK,
        text: l('What makes Rd3 a real double attack rather than just a centralizing move?', '¿Qué convierte a Td3 en un verdadero ataque doble y no solo en una centralización?'),
        options: [
          l('It attacks two loose pieces at once', 'Ataca dos piezas sueltas a la vez'),
          l('It moves the rook closer to White', 'Acerca la torre a las blancas'),
          l('It prepares a future pawn break', 'Prepara una futura ruptura de peones'),
        ],
        answer: 0,
        why: l(
          'The tactic is concrete: both knights are attacked immediately. White can answer only one side of the problem, so material is won by force.',
          'La táctica es concreta: ambos caballos quedan atacados de inmediato. Las blancas solo pueden responder a una parte del problema, así que se gana material por fuerza.',
        ),
        arrows: arrows('threat', 'd3b3 d3e3'),
      },
      {
        kind: 'puzzle',
        fen: DOUBLE_ROOK,
        text: l('Black to move. Put the rook where it attacks both knights, then collect one.', 'Juegan las negras. Coloca la torre donde ataque a ambos caballos y luego cobra uno.'),
        moves: uci(DOUBLE_ROOK, 'Rd3 Re1 Rxb3'),
        why: l(
          'Rd3 hits b3 and e3 together. Re1 rescues one knight, but the other is still loose. Double attacks are about arithmetic: two threats, one move, one answer.',
          'Td3 golpea b3 y e3 a la vez. Te1 salva un caballo, pero el otro sigue suelto. Los ataques dobles son aritmética: dos amenazas, una jugada, una respuesta.',
        ),
        arrows: [...arrows('key', 'd8d3'), ...arrows('threat', 'd3b3 d3e3')],
      },
      practical(
        DOUBLE_DRILL_1,
        'White to move. Use the knight to check and attack a second target.',
        'Juegan las blancas. Usa el caballo para dar jaque y atacar un segundo objetivo.',
        'e5d3 f4g5 d3b2',
        'Nd3+ checks the king while aiming at b2. Once the king moves, the knight collects the loose rook.',
        'Cd3+ da jaque al rey mientras apunta a b2. Cuando el rey se mueve, el caballo captura la torre suelta.',
      ),
      practical(
        DOUBLE_DRILL_2,
        'White to move. Centralize the knight where one check creates a second threat.',
        'Juegan las blancas. Centraliza el caballo donde un jaque crea una segunda amenaza.',
        'b5d6 e8d7 d6f5',
        'Nd6+ hits the king and the queen on f5. Because the check comes first, the queen cannot be saved.',
        'Cd6+ golpea al rey y a la dama de f5. Como el jaque va primero, la dama no puede salvarse.',
      ),
      practical(
        DOUBLE_DRILL_3,
        'White to move. Use the queen’s geometry: check on one line and attack a rook on another.',
        'Juegan las blancas. Usa la geometría de la dama: jaque en una línea y ataque a una torre en otra.',
        'a6c8 g8g7 c8c3 f5f6 c3d2',
        'The queen keeps checking until her diagonal also reaches the loose rook. Two threats, one defender, one answer too few.',
        'La dama sigue dando jaques hasta que su diagonal también llega a la torre suelta. Dos amenazas, un defensor y una respuesta de menos.',
      ),
    ],
  },
  {
    id: 'tactics-defenders',
    category: 'tactics',
    title: l('Break the overloaded defender', 'Rompe al defensor sobrecargado'),
    intro: l(
      'Many tactics are won before the final capture. Find the piece that stops your idea, then deflect it, remove it, or give it more jobs than it can handle.',
      'Muchas tácticas se ganan antes de la captura final. Encuentra la pieza que detiene tu idea; luego desvíala, elimínala o dale más tareas de las que puede cumplir.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DEFLECT,
        text: l(
          'Black’s queen on c7 is protected by the king on d7. The direct capture fails — unless the king is dragged away first. A deflection attacks the defender, not the target.',
          'La dama negra de c7 está protegida por el rey de d7. La captura directa falla, a menos que antes arrastres al rey lejos. Una desviación ataca al defensor, no al objetivo.',
        ),
        arrows: [...arrows('threat', 'e1e7'), ...arrows('route', 'd7e7')],
        marks: marks('weak', 'c7'),
      },
      {
        kind: 'quiz',
        fen: DEFLECT,
        text: l('Why play Re7+ before taking the queen?', '¿Por qué jugar Te7+ antes de tomar la dama?'),
        options: [
          l('The king is pulled away from the queen’s defence', 'El rey es alejado de la defensa de la dama'),
          l('The rook needs a more active square on the seventh rank', 'La torre necesita una casilla más activa en la séptima fila'),
          l('A check must come first so the king cannot run away later', 'El jaque debe ir primero para que el rey no pueda escapar después'),
        ],
        answer: 0,
        why: l(
          'The rook is bait with a purpose. If the king captures it, the king no longer guards c7, and the queen falls. That is deflection: move the guard away from its duty.',
          'La torre es un cebo con propósito. Si el rey la captura, ya no defiende c7 y la dama cae. Eso es desviación: apartar al guardia de su tarea.',
        ),
        arrows: arrows('key', 'e1e7'),
      },
      {
        kind: 'puzzle',
        fen: DEFLECT,
        text: l('White to move. Deflect the king, then take what he used to defend.', 'Juegan las blancas. Desvía al rey y luego toma lo que defendía.'),
        moves: uci(DEFLECT, 'Re7+ Kxe7 Qxc7+'),
        why: l(
          'Re7+ forces the king away from c7. After Kxe7, Qxc7+ wins Black’s queen because her bodyguard changed squares.',
          'Te7+ obliga al rey a alejarse de c7. Tras Rxe7, Dxc7+ gana la dama negra porque su guardaespaldas cambió de casilla.',
        ),
        arrows: [...arrows('key', 'e1e7'), ...arrows('threat', 'a7c7')],
      },
      {
        kind: 'concept',
        fen: OVERLOADED,
        text: l(
          'One guard, two jobs. White’s bishop attacks c5 and the rook attacks e6. Black’s queen covers both. After Bxc5 Qxc5, the queen has been dragged off e6 — Rxe6 is the point.',
          'Un guardia, dos tareas. El alfil blanco ataca c5 y la torre ataca e6. La dama negra cubre ambos. Tras Axc5 Dxc5, la dama ha sido arrastrada fuera de e6: Txe6 es la clave.',
        ),
        arrows: [...arrows('threat', 'a3c5 e1e6'), ...arrows('route', 'c6c5 c6e6')],
        marks: marks('weak', 'c5 e6'),
      },
      {
        kind: 'quiz',
        fen: REMOVE_GUARD,
        text: l('Why capture the knight on d4 before touching the rook on c2?', '¿Por qué capturar el caballo de d4 antes de tocar la torre de c2?'),
        options: [
          l('The knight guards c2, so removing it makes the rook winnable', 'El caballo defiende c2, así que eliminarlo deja la torre alcanzable'),
          l('Knights must always be captured before rooks', 'Los caballos siempre deben capturarse antes que las torres'),
          l('It wins a tempo because the knight is farther advanced', 'Gana tiempo porque el caballo está más avanzado'),
        ],
        answer: 0,
        why: l(
          'The knight is the guard. Rxd4 removes it with tempo; when Black recaptures, c2 is no longer protected and White’s queen collects the rook.',
          'El caballo es el guardia. Txd4 lo elimina con tempo; cuando las negras recapturan, c2 ya no está protegida y la dama blanca cobra la torre.',
        ),
        arrows: arrows('route', 'd4c2'),
        marks: marks('weak', 'c2'),
      },
      {
        kind: 'puzzle',
        fen: REMOVE_GUARD,
        text: l('White to move. Remove the defender first, then take the rook it was guarding.', 'Juegan las blancas. Elimina primero al defensor y luego toma la torre que protegía.'),
        moves: uci(REMOVE_GUARD, 'Rxd4 Qxd4 Qxc2'),
        why: l(
          'Rxd4 eliminates the knight that covered c2. Black’s queen recaptures, but then Qxc2 wins the rook. Count defenders before you grab.',
          'Txd4 elimina el caballo que cubría c2. La dama negra recaptura, pero entonces Dxc2 gana la torre. Cuenta a los defensores antes de tomar.',
        ),
        arrows: [...arrows('key', 'd1d4'), ...arrows('threat', 'a4c2')],
      },
      practical(
        DEFENDER_DRILL_1,
        'White to move. Remove the bishop that guards e4, then collect the knight.',
        'Juegan las blancas. Elimina el alfil que defiende e4 y luego cobra el caballo.',
        'e5c6 b7c6 d3e4',
        'Nxc6 removes the defender, not merely a piece. After bxc6 the knight on e4 has no guard left.',
        'Cxc6 elimina al defensor, no solo una pieza. Tras bxc6, el caballo de e4 se queda sin guardia.',
      ),
      practical(
        DEFENDER_DRILL_2,
        'White to move. Capture the defender even when it costs the queen; count what becomes loose.',
        'Juegan las blancas. Captura al defensor aunque cueste la dama; cuenta lo que queda suelto.',
        'd3d7 f6d7 g5e7',
        'Qxd7 removes the queen that guarded e7. After the knight recaptures White’s queen, Bxe7 collects the now-undefended bishop.',
        'Dxd7 elimina la dama que defendía e7. Cuando el caballo recaptura la dama blanca, Axe7 cobra el alfil que quedó sin defensa.',
      ),
      practical(
        DEFENDER_DRILL_3,
        'White to move. Break the defensive chain and keep counting the pieces left loose.',
        'Juegan las blancas. Rompe la cadena defensiva y sigue contando las piezas que quedan sueltas.',
        'e1e6 e8e6 f3d5',
        'Rxe6 removes the key link. After the recapture, Qxd5 attacks pieces that no longer defend one another.',
        'Txe6 elimina el eslabón clave. Tras la recaptura, Dxd5 ataca piezas que ya no se defienden entre sí.',
      ),
    ],
  },
  {
    id: 'tactics-decoys',
    category: 'tactics',
    title: l('Decoys: invite the king in', 'Señuelos: invita al rey a entrar'),
    intro: l(
      'A decoy, or attraction tactic, lures an enemy piece onto a square where your next idea becomes possible. The bait is often a sacrifice.',
      'Un señuelo, o táctica de atracción, invita a una pieza enemiga a una casilla donde tu siguiente idea se vuelve posible. El cebo suele ser un sacrificio.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DECOY_ROOK,
        text: l(
          'The decoy asks a poisoned question: “Will you take me?” Black can put a rook on f1 because if White’s king takes it, the king steps onto the first rank — exactly where the second rook wants him.',
          'El señuelo plantea una pregunta envenenada: «¿me comerás?». Las negras pueden poner una torre en f1 porque si el rey blanco la toma, entra en la primera fila, justo donde la segunda torre lo quiere.',
        ),
        arrows: [...arrows('route', 'd1f1'), ...arrows('threat', 'd8d1')],
        marks: marks('key', 'f1'),
      },
      {
        kind: 'quiz',
        fen: DECOY_ROOK,
        text: l('Why offer the rook on f1?', '¿Por qué ofrecer la torre en f1?'),
        options: [
          l('To pull the king into the other rook’s line', 'Para atraer al rey a la línea de la otra torre'),
          l('To trade off White’s most active rook and simplify', 'Para cambiar la torre blanca más activa y simplificar'),
          l('To force a queen trade and reach a won ending', 'Para forzar el cambio de damas y llegar a un final ganado'),
        ],
        answer: 0,
        why: l(
          'The sacrifice changes the king’s square. Once he stands on f1, the back-rank geometry is fatal and Rd1 is mate.',
          'El sacrificio cambia la casilla del rey. Cuando está en f1, la geometría de la última fila es fatal y Td1 es mate.',
        ),
        arrows: arrows('key', 'g1f1'),
      },
      {
        kind: 'puzzle',
        fen: DECOY_ROOK,
        text: l('Black to move. Sacrifice one rook to pull the king into the other rook’s path.', 'Juegan las negras. Sacrifica una torre para atraer al rey al camino de la otra.'),
        moves: uci(DECOY_ROOK, 'Rxf1+ Kxf1 Rd1#'),
        why: l(
          'Rxf1+ is not a random sacrifice. Kxf1 is forced into the fatal line, and Rd1 mates because the king has no way back.',
          'Txf1+ no es un sacrificio al azar. Rxf1 queda forzado a entrar en la línea fatal y Td1 da mate porque el rey no puede volver.',
        ),
        arrows: [...arrows('key', 'd1f1'), ...arrows('threat', 'd8d1')],
      },
      {
        kind: 'concept',
        fen: DECOY_KING,
        text: l(
          'Kings can be attracted too. The rook on h2 can offer itself on h7. If the king accepts, he walks onto the exact square where the queen’s final diagonal closes around him.',
          'También se puede atraer al rey. La torre de h2 puede ofrecerse en h7. Si el rey acepta, camina a la casilla exacta donde la diagonal final de la dama se cierra sobre él.',
        ),
        arrows: [...arrows('route', 'h2h7'), ...arrows('route', 'h8h7'), ...arrows('threat', 'g4h5')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'quiz',
        fen: DECOY_KING,
        text: l('What makes Rxh7+ a decoy instead of a random sacrifice?', '¿Qué convierte a Txh7+ en un señuelo y no en un sacrificio al azar?'),
        options: [
          l('Taking it puts the king on the square Qh5 needs', 'Tomarla coloca al rey en la casilla que Dh5 necesita'),
          l('It wins the h-pawn and opens the h-file for the rook', 'Gana el peón h y abre la columna h para la torre'),
          l('The rook was attacked anyway, so it sells itself for a pawn', 'La torre ya estaba atacada, así que se vende por un peón'),
        ],
        answer: 0,
        why: l(
          'The sacrifice has a map: h7 is where the king must stand for Qh5 to mate. If taking the bait creates the target, the bait is a decoy.',
          'El sacrificio tiene un mapa: h7 es donde el rey debe estar para que Dh5 dé mate. Si aceptar el cebo crea el objetivo, el cebo es un señuelo.',
        ),
        arrows: arrows('key', 'h2h7'),
      },
      {
        kind: 'puzzle',
        fen: DECOY_KING,
        text: l('White to move. Lure the black king onto h7, then finish the mating pattern.', 'Juegan las blancas. Atrae al rey negro a h7 y luego completa el patrón de mate.'),
        moves: uci(DECOY_KING, 'Rxh7+ Kxh7 Qh5#'),
        why: l(
          'Rxh7+ pulls the king forward. After Kxh7, Qh5 is mate because the king has been decoyed away from his shelter.',
          'Txh7+ atrae al rey hacia adelante. Tras Rxh7, Dh5 es mate porque el rey ha sido atraído fuera de su refugio.',
        ),
        arrows: [...arrows('key', 'h2h7'), ...arrows('threat', 'g4h5')],
      },
      practical(
        DECOY_DRILL_1,
        'Black to move. Offer the queen so the king steps into the rook’s file.',
        'Juegan las negras. Ofrece la dama para que el rey entre en la columna de la torre.',
        'b5f1 g1f1 e7e1',
        'Taking the queen puts the king on f1, exactly where Re1 is mate. The bait works because the capture is forced.',
        'Tomar la dama coloca al rey en f1, justo donde Te1 es mate. El cebo funciona porque la captura es forzada.',
      ),
      practical(
        DECOY_DRILL_2,
        'Black to move. Sacrifice one rook so the king walks onto the other rook’s highway.',
        'Juegan las negras. Sacrifica una torre para que el rey camine hacia la autopista de la otra.',
        'h8h2 h1h2 d8h8',
        'Rxh2+ pulls the king forward. After Kxh2, the second rook uses the same file to deliver mate.',
        'Txh2+ atrae al rey hacia adelante. Tras Rxh2, la segunda torre usa la misma columna para dar mate.',
      ),
      practical(
        DECOY_DRILL_3,
        'White to move. Let the king capture the knight, then use a pawn to drag him forward.',
        'Juegan las blancas. Deja que el rey capture el caballo y luego usa un peón para arrastrarlo.',
        'f3g5 f6g5 h3h4 g5f6 g3f4',
        'The knight is bait. Once the king stands on g5, h4+ drives him away from shelter and White’s king wins the race.',
        'El caballo es el cebo. Cuando el rey está en g5, h4+ lo aleja del refugio y el rey blanco gana la carrera.',
      ),
    ],
  },
  {
    id: 'tactics-lines',
    category: 'tactics',
    title: l('Interference and clearance', 'Interferencia y despeje'),
    intro: l(
      'Lines win games. Interference cuts a defender’s line; clearance vacates a square or line for your own piece. Both are small moves with violent consequences.',
      'Las líneas ganan partidas. La interferencia corta la línea de un defensor; el despeje libera una casilla o línea para tu propia pieza. Ambas son jugadas pequeñas con consecuencias violentas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: INTERFERENCE,
        text: l(
          'Black’s queen guards the rook on a5 through the diagonal c7–b6–a5. Put something on b6 and the line is cut. That is interference: step between defender and target.',
          'La dama negra defiende la torre de a5 por la diagonal c7-b6-a5. Coloca algo en b6 y la línea queda cortada. Eso es interferencia: interponerse entre el defensor y su objetivo.',
        ),
        arrows: [...arrows('route', 'c7b6 b6a5'), ...arrows('key', 'd4b6')],
        marks: marks('key', 'b6'),
      },
      {
        kind: 'quiz',
        fen: INTERFERENCE,
        text: l('Why can Black not simply win the bishop after it lands on b6?', '¿Por qué las negras no pueden ganar simplemente el alfil cuando llega a b6?'),
        options: [
          l('White’s rook on the b-file protects it, so the capture costs too much', 'La torre blanca de la columna b lo protege, así que capturarlo cuesta demasiado'),
          l('Taking on b6 would open Black’s back rank to a white rook mate', 'Capturar en b6 abriría la última fila negra a un mate de torre blanca'),
          l('White’s knight on f3 also covers b6, so the bishop is never loose', 'El caballo blanco de f3 también cubre b6, así que el alfil nunca queda suelto'),
        ],
        answer: 0,
        why: l(
          'The interference is supported. Qxb6 would lose the queen after Rxb6, so Black must accept that the rook on a5 has lost its defender.',
          'La interferencia está apoyada. Dxb6 perdería la dama tras Txb6, así que las negras deben aceptar que la torre de a5 ha perdido a su defensor.',
        ),
        arrows: arrows('route', 'b1b6'),
      },
      {
        kind: 'puzzle',
        fen: INTERFERENCE,
        text: l('White to move. Cut the queen’s defence of the rook, then collect the rook.', 'Juegan las blancas. Corta la defensa de la dama sobre la torre y luego cobra la torre.'),
        moves: uci(INTERFERENCE, 'Bb6 Qc8 Bxa5'),
        why: l(
          'Bb6 blocks the diagonal and is protected by the rook on b1. The queen must retreat, so Bxa5 wins the rook she used to guard.',
          'Ab6 bloquea la diagonal y está protegido por la torre de b1. La dama debe retirarse, así que Axa5 gana la torre que antes defendía.',
        ),
        arrows: [...arrows('key', 'd4b6'), ...arrows('threat', 'b6a5')],
      },
      {
        kind: 'concept',
        fen: CLEARANCE,
        text: l(
          'Clearance is the opposite kind of line play: your own piece steps out with tempo. The knight on h4 occupies the square White’s queen wants. It jumps to g6 with check, clearing h4.',
          'El despeje es la clase opuesta de juego de líneas: tu propia pieza se aparta con tempo. El caballo de h4 ocupa la casilla que quiere la dama blanca. Salta a g6 con jaque y libera h4.',
        ),
        arrows: [...arrows('route', 'h4g6'), ...arrows('key', 'e4h4')],
        marks: marks('key', 'h4'),
      },
      {
        kind: 'quiz',
        fen: CLEARANCE,
        text: l('Why is clearance stronger than simply retreating the knight?', '¿Por qué el despeje es más fuerte que simplemente retirar el caballo?'),
        options: [
          l('The moving piece gives check while the queen’s path opens', 'La pieza que se mueve da jaque mientras se abre el camino de la dama'),
          l('It keeps the knight in play instead of sending it backward', 'Mantiene el caballo en juego en vez de mandarlo hacia atrás'),
          l('It stops the black rooks from doubling on the d-file', 'Impide que las torres negras se doblen en la columna d'),
        ],
        answer: 0,
        why: l(
          'Clearance works when the vacating move is forcing. Ng6+ both opens the queen’s route to h4 and drags the defensive pawn away from h7.',
          'El despeje funciona cuando la jugada que libera es forzosa. Cg6+ abre la ruta de la dama a h4 y además arrastra al peón defensor lejos de h7.',
        ),
        arrows: arrows('key', 'h4g6'),
      },
      {
        kind: 'puzzle',
        fen: CLEARANCE,
        text: l('White to move. Vacate h4 with a forcing move, then use the square for mate.', 'Juegan las blancas. Libera h4 con una jugada forzosa y luego usa esa casilla para dar mate.'),
        moves: uci(CLEARANCE, 'Ng6+ hxg6 Qh4#'),
        why: l(
          'Ng6+ clears h4 with check and pulls the h-pawn away. Qh4 then mates on the square the knight kindly vacated.',
          'Cg6+ libera h4 con jaque y aparta al peón h. Después Dh4 da mate en la casilla que el caballo amablemente despejó.',
        ),
        arrows: [...arrows('key', 'h4g6'), ...arrows('threat', 'e4h4')],
      },
      practical(
        LINES_DRILL_1,
        'Black to move. Step into the crowded defensive lines and keep the attack forcing.',
        'Juegan las negras. Entra en las líneas defensivas congestionadas y mantén el ataque forzoso.',
        'g7b2 d2d1 b2a1',
        'Qb2+ exploits the traffic around White’s king. After the forced step, Qxa1+ harvests the rook the defence could not keep connected.',
        'Db2+ aprovecha el tráfico alrededor del rey blanco. Tras el paso forzado, Dxa1+ cobra la torre que la defensa no pudo mantener conectada.',
      ),
      practical(
        LINES_DRILL_2,
        'Black to move. Park the bishop on the critical square and let the rook use the cleared line.',
        'Juegan las negras. Coloca el alfil en la casilla crítica y deja que la torre use la línea despejada.',
        'c8b7 a8a7 f8a8 a7a8 b7a8',
        'Bb7 clears the a-file and creates a trap. White’s queen cannot defend everything, so the rook invasion wins material.',
        'Ab7 despeja la columna a y crea una trampa. La dama blanca no puede defenderlo todo, así que la entrada de la torre gana material.',
      ),
      practical(
        LINES_DRILL_3,
        'White to move. Clear the back rank with check, then finish along it.',
        'Juegan las blancas. Despeja la última fila con jaque y luego remata por ella.',
        'd6f7 f8f7 d1d8 f7f8 d8f8',
        'The knight sacrifice opens the road and forces the rook blockade. Rd8+ and Rxf8 mate because every interposition is temporary.',
        'El sacrificio de caballo abre el camino y obliga al bloqueo de la torre. Td8+ y Txf8 dan mate porque toda interposición es temporal.',
      ),
    ],
  },
  {
    id: 'tactics-xray-zwischenzug',
    category: 'tactics',
    title: l('X-rays and in-between moves', 'Rayos X y jugadas intermedias'),
    intro: l(
      'Some attacks see through a piece; some moves refuse the obvious recapture. X-rays and zwischenzugs reward players who look one layer deeper.',
      'Algunos ataques ven a través de una pieza; algunas jugadas rechazan la recaptura obvia. Los rayos X y los zwischenzug premian a quien mira una capa más profunda.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: XRAY,
        text: l(
          'An x-ray is pressure through a piece. Black’s rook on d8 is already looking down the file toward d1. The white pieces in between are not a wall; they are a doorway waiting to open.',
          'Un rayo X es presión a través de una pieza. La torre negra de d8 ya mira por la columna hacia d1. Las piezas blancas intermedias no son un muro; son una puerta esperando abrirse.',
        ),
        arrows: [...arrows('route', 'd8d1'), ...arrows('threat', 'b3d1')],
        marks: marks('key', 'd1'),
      },
      {
        kind: 'quiz',
        fen: XRAY,
        text: l('Why can Black afford to put the queen on d1?', '¿Por qué pueden permitirse las negras poner la dama en d1?'),
        options: [
          l('The rook behind reloads the attack when White captures', 'La torre detrás recarga el ataque cuando las blancas capturan'),
          l('White’s rook on d2 is pinned, so it cannot take the queen', 'La torre blanca de d2 está clavada, así que no puede tomar la dama'),
          l('The queen trade on d1 leaves Black a winning pawn endgame', 'El cambio de damas en d1 deja a las negras un final de peones ganado'),
        ],
        answer: 0,
        why: l(
          'The queen is only the first battering ram. When White captures her, the rook’s x-ray becomes real and Rxd1 is mate.',
          'La dama es solo el primer ariete. Cuando las blancas la capturan, el rayo X de la torre se vuelve real y Txd1 es mate.',
        ),
        arrows: arrows('key', 'd8d1'),
      },
      {
        kind: 'puzzle',
        fen: XRAY,
        text: l('Black to move. Use the queen as a battering ram; the rook behind is the real x-ray.', 'Juegan las negras. Usa la dama como ariete; la torre detrás es el verdadero rayo X.'),
        moves: uci(XRAY, 'Qxd1+ Rxd1 Rxd1#'),
        why: l(
          'Qxd1+ forces the white rook to capture. Then Rxd1 mates because Black’s second rook was x-raying the square all along.',
          'Dxd1+ obliga a la torre blanca a capturar. Después Txd1 da mate porque la segunda torre negra hacía rayo X sobre la casilla todo el tiempo.',
        ),
        arrows: [...arrows('key', 'b3d1'), ...arrows('threat', 'd8d1')],
      },
      {
        kind: 'concept',
        fen: ZWISCHENZUG,
        text: l(
          'A zwischenzug is an in-between move. Rxa4 looks obvious, but then Rxd8 wins Black’s bishop. First Black inserts Bb6+, moving the bishop with check — then the capture is safe.',
          'Un zwischenzug es una jugada intermedia. Txa4 parece obvia, pero entonces Txd8 gana el alfil negro. Primero las negras insertan Ab6+, moviendo el alfil con jaque; después la captura es segura.',
        ),
        arrows: [...arrows('threat', 'd1d8'), ...arrows('key', 'd8b6'), ...arrows('route', 'a8a4')],
        marks: marks('weak', 'd8'),
      },
      {
        kind: 'quiz',
        fen: ZWISCHENZUG,
        text: l('Why is Rxa4 immediately a mistake?', '¿Por qué Txa4 inmediata es un error?'),
        options: [
          l('Rxd8 wins the loose bishop before Black can save it', 'Txd8 gana el alfil suelto antes de que las negras puedan salvarlo'),
          l('Rxa4 is safe because the rook still shields the bishop on d8', 'Txa4 es segura porque la torre sigue protegiendo al alfil de d8'),
          l('The bishop on a4 is defended, so Black loses the exchange', 'El alfil de a4 está defendido, así que las negras pierden la calidad'),
        ],
        answer: 0,
        why: l(
          'The obvious capture ignores a loose bishop behind the scenes. Bb6+ rescues it with tempo first; only then does Black collect on a4.',
          'La captura obvia ignora un alfil suelto entre bastidores. Ab6+ lo rescata primero con tempo; solo entonces las negras cobran en a4.',
        ),
        arrows: arrows('threat', 'd1d8'),
      },
      {
        kind: 'puzzle',
        fen: ZWISCHENZUG,
        text: l('Black to move. Before grabbing the bishop, insert the saving check.', 'Juegan las negras. Antes de capturar el alfil, inserta el jaque que salva.'),
        moves: uci(ZWISCHENZUG, 'Bb6+ Kh1 Rxa4'),
        why: l(
          'Bb6+ moves Black’s loose bishop with check. After Kh1, Rxa4 is safe because White no longer has Rxd8. Never recapture on autopilot.',
          'Ab6+ mueve el alfil suelto negro con jaque. Tras Rh1, Txa4 es segura porque las blancas ya no tienen Txd8. Nunca recaptures en piloto automático.',
        ),
        arrows: [...arrows('key', 'd8b6'), ...arrows('threat', 'a8a4')],
      },
      practical(
        XRAY_DRILL_1,
        'Black to move. Use the queen as the first battering ram; the rook behind reloads.',
        'Juegan las negras. Usa la dama como primer ariete; la torre detrás recarga.',
        'a5e1 e2e1 e5e1',
        'When White captures the queen, the rook’s x-ray becomes real. Rxe1 is mate because the back rank was never truly defended.',
        'Cuando las blancas capturan la dama, el rayo X de la torre se vuelve real. Txe1 es mate porque la última fila nunca estuvo defendida de verdad.',
      ),
      practical(
        XRAY_DRILL_2,
        'Black to move. Insert the check before grabbing the material.',
        'Juegan las negras. Inserta el jaque antes de capturar el material.',
        'd3e3 e2d2 c7c4',
        'Re3+ is the in-between move. It improves the attacking rook with tempo first, so Rxc4 is safe afterwards.',
        'Te3+ es la jugada intermedia. Primero mejora la torre atacante con tempo, así que Txc4 después es segura.',
      ),
      practical(
        XRAY_DRILL_3,
        'Black to move. Sacrifice into the square your rook is already x-raying.',
        'Juegan las negras. Sacrifica en la casilla que tu torre ya mira con rayos X.',
        'b2c1 c7c1 c8c1',
        'The queen forces White’s rook onto c1. Then the hidden rook behind the line takes over the attack.',
        'La dama obliga a la torre blanca a entrar en c1. Entonces la torre oculta detrás de la línea toma el relevo del ataque.',
      ),
    ],
  },
  {
    id: 'tactics-backrank',
    category: 'tactics',
    title: l('Back-rank weakness and luft', 'Debilidad de última fila y luft'),
    intro: l(
      'The back rank is a prison when three pawns lock the king in. Learn to exploit that prison — and to make luft, a small escape square, before it becomes your own problem.',
      'La última fila es una prisión cuando tres peones encierran al rey. Aprende a explotar esa prisión y a hacer luft, una pequeña casilla de escape, antes de que sea tu propio problema.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NO_LUFT,
        text: l(
          'The king behind f2, g2 and h2 looks safe, but those pawns also lock the doors. If a rook lands on the back rank with check, there may be no flight square at all.',
          'El rey detrás de f2, g2 y h2 parece seguro, pero esos peones también cierran las puertas. Si una torre entra en la última fila con jaque, puede no quedar ninguna casilla de huida.',
        ),
        arrows: arrows('threat', 'a8a1'),
        marks: marks('weak', 'f2 g2 h2'),
      },
      {
        kind: 'quiz',
        fen: LUFT,
        text: l('Why does the pawn move h3 matter so much here?', '¿Por qué importa tanto aquí la jugada de peón h3?'),
        options: [
          l('It gives the king h2 as a flight square before the back rank becomes critical', 'Da al rey h2 como casilla de huida antes de que la última fila sea crítica'),
          l('It takes the g4 square away from Black’s rook before it can attack', 'Quita la casilla g4 a la torre negra antes de que pueda atacar'),
          l('It prepares g4 and g5, a pawn storm aimed straight at the black king', 'Prepara g4 y g5, una avalancha de peones dirigida al rey negro'),
        ],
        answer: 0,
        why: l(
          'Luft means air. One pawn step is slow-looking but tactical: after a back-rank check, the king can step to h2 instead of being mated in his own cage.',
          'Luft significa aire. Un paso de peón parece lento, pero es táctico: tras un jaque en la última fila, el rey puede pasar a h2 en vez de ser mate en su propia jaula.',
        ),
        arrows: arrows('route', 'g1h2'),
        marks: marks('key', 'h2'),
      },
      {
        kind: 'puzzle',
        fen: BACKRANK_PAWN,
        text: l('Black to move. The white back rank is overloaded. Break it open and promote with mate.', 'Juegan las negras. La última fila blanca está sobrecargada. Rómpela y corona con mate.'),
        moves: uci(BACKRANK_PAWN, 'Rd1+ Rxd1 cxd1=Q#'),
        why: l(
          'Rd1+ forces the white rook to leave c1 and capture. Then the c-pawn recaptures on d1, promotes with check, and White’s boxed-in king is mated.',
          'Td1+ obliga a la torre blanca a dejar c1 y capturar. Entonces el peón c recaptura en d1, corona con jaque y el rey blanco encerrado queda mate.',
        ),
        arrows: [...arrows('key', 'd8d1'), ...arrows('threat', 'c2d1')],
        marks: marks('weak', 'g1'),
      },
      {
        kind: 'concept',
        fen: LUFT,
        text: l(
          'Fischer’s defensive questions are practical: can the king escape, can a piece capture the back-rank attacker, and can another piece interpose usefully? If all three answers are no, it is mate.',
          'Las preguntas defensivas de Fischer son prácticas: ¿puede escapar el rey, puede una pieza capturar al atacante de la última fila y puede otra interponerse útilmente? Si las tres respuestas son no, es mate.',
        ),
        arrows: arrows('route', 'g1h2'),
        marks: marks('key', 'h2'),
      },
      {
        kind: 'quiz',
        fen: BACKRANK_QUEEN,
        text: l('Why does Black sacrifice the queen on f1 in this back-rank combination?', '¿Por qué las negras sacrifican la dama en f1 en esta combinación de última fila?'),
        options: [
          l('To strip away the last defender so the rook can mate', 'Para eliminar al último defensor y permitir el mate de la torre'),
          l('To force a queen trade and reach a winning rook endgame', 'Para forzar el cambio de damas y llegar a un final de torres ganado'),
          l('To pull the king to h1 so the queen can win the rook on e4', 'Para llevar al rey a h1 y que la dama gane la torre de e4'),
        ],
        answer: 0,
        why: l(
          'The queen is the crowbar. Each check removes or drags away a back-rank defender until the black rook lands on f1 with mate.',
          'La dama es la palanca. Cada jaque elimina o arrastra a un defensor de la última fila hasta que la torre negra entra en f1 con mate.',
        ),
        arrows: arrows('key', 'f2f1'),
      },
      {
        kind: 'puzzle',
        fen: BACKRANK_QUEEN,
        text: l('Black to move. Use checks to peel away White’s back-rank defenders until the rook can enter.', 'Juegan las negras. Usa jaques para arrancar los defensores blancos hasta que la torre pueda entrar.'),
        moves: uci(BACKRANK_QUEEN, 'Qf2+ Kh1 Qf1+ Qxf1 Rxf1#'),
        why: l(
          'Qf2+ drives the king into the corner, Qf1+ drags White’s queen away, and Rxf1 is mate. The pattern is systematic: remove every useful interposition.',
          'Df2+ lleva al rey a la esquina, Df1+ arrastra a la dama blanca y Txf1 es mate. El patrón es sistemático: elimina toda interposición útil.',
        ),
        arrows: [...arrows('route', 'f6f2 f2f1'), ...arrows('key', 'f8f1')],
        marks: marks('weak', 'h1'),
      },
      practical(
        BACKRANK_DRILL_1,
        'White to move. Remove the last back-rank defender and let the rook enter.',
        'Juegan las blancas. Elimina al último defensor de la última fila y deja entrar a la torre.',
        'f4f8 d8f8 f1f8',
        'Qxf8+ drags Black’s queen onto the fatal square. After the exchange, Rxf8 is mate because the king has no luft.',
        'Dxf8+ arrastra a la dama negra a la casilla fatal. Tras el cambio, Txf8 es mate porque el rey no tiene luft.',
      ),
      practical(
        BACKRANK_DRILL_2,
        'White to move. Peel away the back rank one check at a time.',
        'Juegan las blancas. Arranca la última fila jaque a jaque.',
        'f3f7 g8h8 f7f8 c8f8 f1f8',
        'Each check removes or drags away a defender. When the rook finally lands on f8, no escape square remains.',
        'Cada jaque elimina o arrastra a un defensor. Cuando la torre finalmente entra en f8, no queda ninguna salida.',
      ),
      practical(
        BACKRANK_DRILL_3,
        'White to move. Open the prison door with checks, then complete the rook mate.',
        'Juegan las blancas. Abre la puerta de la prisión con jaques y completa el mate de torre.',
        'd2d7 e8f8 d7d8 a8d8 d1d8',
        'The queen forces the king and rook into the same line. Rxd8 mates because the back-rank cage is still shut.',
        'La dama obliga al rey y a la torre a entrar en la misma línea. Txd8 da mate porque la jaula de la última fila sigue cerrada.',
      ),
    ],
  },
  {
    id: 'tactics-mating-net',
    category: 'tactics',
    title: l('Mating nets and combinations', 'Redes de mate y combinaciones'),
    intro: l(
      'A mating net is not one flashy check. It is a cage: cover the exits first, then use forcing moves to close it. Combinations chain small tactical ideas into one finish.',
      'Una red de mate no es un solo jaque vistoso. Es una jaula: cubre primero las salidas y luego usa jugadas forzadas para cerrarla. Las combinaciones encadenan pequeñas ideas tácticas en un final.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NET_ROOK,
        text: l(
          'Before sacrificing, count the king’s exits. White’s knight, queen and rook already cover key squares around h7. A net works only when every escape has an owner.',
          'Antes de sacrificar, cuenta las salidas del rey. El caballo, la dama y la torre blancos ya cubren casillas clave alrededor de h7. Una red funciona solo cuando cada escape tiene dueño.',
        ),
        arrows: [...arrows('route', 'f5g7 f5h6'), ...arrows('threat', 'g3g7')],
        marks: marks('key', 'g7 h6'),
      },
      {
        kind: 'quiz',
        fen: NET_ROOK,
        text: l('Why examine flight squares before sacrificing?', '¿Por qué examinar las casillas de huida antes de sacrificar?'),
        options: [
          l('The sacrifice works only if every escape is covered or forced shut', 'El sacrificio solo funciona si cada escape está cubierto o se cierra por fuerza'),
          l('A sacrifice that comes with check is sound whatever the exits', 'Un sacrificio que llega con jaque es correcto sean cuales sean las salidas'),
          l('Counting exits tells you how much material you can afford to give', 'Contar las salidas te dice cuánto material puedes permitirte entregar'),
        ],
        answer: 0,
        why: l(
          'One uncovered exit refutes the whole attack. Calculate the checks and the king’s answers; if every line ends inside the net, the sacrifice is sound.',
          'Una sola salida descubierta refuta todo el ataque. Calcula los jaques y las respuestas del rey; si todas acaban dentro de la red, el sacrificio es correcto.',
        ),
        marks: marks('key', 'g8 h7'),
      },
      {
        kind: 'puzzle',
        fen: NET_ROOK,
        text: l('White to move. Tear the cover from h7, keep checking, and close the net.', 'Juegan las blancas. Rompe la cubierta de h7, sigue dando jaques y cierra la red.'),
        moves: uci(NET_ROOK, 'Rxg7+ Rxg7 Qh6+ Kg8 Qxg7#'),
        why: l(
          'Rxg7+ removes the defensive cover. After the forced recapture, Qh6+ controls the exits and Qxg7 completes a net built by queen, knight and rook.',
          'Txg7+ elimina la cobertura defensiva. Tras la recaptura forzada, Dh6+ controla las salidas y Dxg7 completa una red construida por dama, caballo y torre.',
        ),
        arrows: [...arrows('key', 'g3g7'), ...arrows('threat', 'e3h6 h6g7')],
      },
      {
        kind: 'concept',
        fen: NET_CLEAR,
        text: l(
          'Combinations chain motifs. White’s queen wants h7, but the knight on e4 blocks her diagonal. Nf6+ is clearance, a sacrifice and a removal of the defender in one move.',
          'Las combinaciones encadenan motivos. La dama blanca quiere h7, pero el caballo de e4 bloquea su diagonal. Cf6+ es despeje, sacrificio y eliminación del defensor en una jugada.',
        ),
        arrows: [...arrows('route', 'e4f6'), ...arrows('route', 'g7f6'), ...arrows('key', 'd3h7')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'quiz',
        fen: NET_CLEAR,
        text: l('Why start with Nf6+ instead of playing Qh7 at once?', '¿Por qué empezar con Cf6+ en vez de jugar Dh7 de inmediato?'),
        options: [
          l('The knight is blocking the queen and Black’s knight guards the mating square', 'El caballo bloquea a la dama y el caballo negro defiende la casilla de mate'),
          l('Nf6+ wins the bishop on e7 first, and the mating attack can wait a move', 'Cf6+ gana primero el alfil de e7, y el ataque de mate puede esperar una jugada'),
          l('Knights should lead every kingside attack so the queen is never exposed', 'Los caballos deben encabezar todo ataque al flanco de rey para no exponer a la dama'),
        ],
        answer: 0,
        why: l(
          'The first move fixes two problems at once: it clears the queen’s line and removes the defender. That is what makes it a combination, not a one-motif trick.',
          'La primera jugada corrige dos problemas a la vez: despeja la línea de la dama y elimina al defensor. Por eso es una combinación y no un truco de un solo motivo.',
        ),
        arrows: arrows('key', 'e4f6'),
      },
      {
        kind: 'puzzle',
        fen: NET_CLEAR,
        text: l('White to move. Clear the queen’s diagonal with a forcing sacrifice, then mate.', 'Juegan las blancas. Despeja la diagonal de la dama con un sacrificio forzoso y luego da mate.'),
        moves: uci(NET_CLEAR, 'Nf6+ gxf6 Qh7#'),
        why: l(
          'Nf6+ vacates e4 with check and removes the knight guarding h7. When gxf6 opens the king’s shelter, Qh7 is mate.',
          'Cf6+ libera e4 con jaque y elimina al caballo que defendía h7. Cuando gxf6 abre la cobertura del rey, Dh7 es mate.',
        ),
        arrows: [...arrows('key', 'e4f6'), ...arrows('threat', 'd3h7')],
      },
      practical(
        NET_DRILL_1,
        'White to move. Count the exits, then close the net with checks.',
        'Juegan las blancas. Cuenta las salidas y luego cierra la red con jaques.',
        'e2g4 g8h8 g4g7',
        'Qg4+ forces the king into the corner, where Qg7 is mate. The net works because every flight square was already covered.',
        'Dg4+ obliga al rey a entrar en la esquina, donde Dg7 es mate. La red funciona porque todas las salidas ya estaban cubiertas.',
      ),
      practical(
        NET_DRILL_2,
        'White to move. Strip the defensive rook first, then use the queen’s square.',
        'Juegan las blancas. Elimina primero la torre defensora y luego usa la casilla de la dama.',
        'f1f8 e8f8 h6f8',
        'Rf8+ removes the rook that blocks the mating line. Qxf8 mates because the king never gained a real exit.',
        'Tf8+ elimina la torre que bloquea la línea de mate. Dxf8 da mate porque el rey nunca obtuvo una salida real.',
      ),
      practical(
        NET_DRILL_3,
        'Black to move. Chain the checks together until the final rook lands inside the net.',
        'Juegan las negras. Encadena los jaques hasta que la torre final entre en la red.',
        'h5h2 g1f1 h2h1 g3h1 h6h1',
        'The queen checks drag the king and knight away from the corner. Rxh1 is mate because the combination removed the last covering piece.',
        'Los jaques de dama arrastran al rey y al caballo lejos de la esquina. Txh1 es mate porque la combinación eliminó la última pieza protectora.',
      ),
    ],
  },
]
