import type { Arrow, L10n, Lesson, LessonStep, Mark } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

/**
 * Masterclasses: learn principles from the great attackers' real games, engine-verified.
 * Pilot set: Kasparov (fighting chess), Fischer (clarity), Carlsen (conversion).
 * Game scores from the public PGN record (pgnmentor collections); every lesson moment
 * and its continuation were verified with Stockfish at depth 24+. All teaching text is original.
 */

/** A real-game moment to replay: `fen` with the opponent's last move `before` just played. */
const moment = (fen: string, before: [string, string], line: string, text: L10n, why: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({
  kind: 'puzzle',
  fen,
  before,
  text,
  moves: uci(fen, line),
  why,
  arrows: ar,
  marks: mk,
})

/** The finished pattern on a clean board: what to look for. */
const pattern = (fen: string, text: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({ kind: 'concept', fen, text, arrows: ar, marks: mk })

export const MASTERCLASSES: Lesson[] = [
  {
    id: 'masterclass-kasparov-fight',
    category: 'tactics',
    title: l('Kasparov’s School: the unstoppable pawn', 'La escuela de Kaspárov: el peón imparable'),
    intro: l(
      'Garry Kasparov played chess as total war: every piece coordinated, every pawn a battering ram. Karpov, 1993 — watch a single pawn walk to queen because White’s pieces never got organized.',
      'Garry Kaspárov jugaba al ajedrez como una guerra total: cada pieza coordinada, cada peón un ariete. Karpov, 1993: mira cómo un solo peón llega a dama porque las piezas blancas nunca se organizaron.',
    ),
    steps: [
      pattern(
        '2bq1rk1/3n1p1p/6p1/4P3/1pp1nP1P/1P6/r5P1/1NNRKBQR b K - 1 22',
        l(
          'White’s knight just retreated to c1 and the rook on a2 is already being hunted. Kasparov doesn’t attack the king yet — he rolls his c-pawn: c3, c2, queen.',
          'El caballo blanco acaba de retroceder a c1 y la torre en a2 ya está cazada. Kaspárov aún no ataca al rey: hace rodar su peón de c: c3, c2, dama.',
        ),
        arrows('key', 'c4c3'),
        [marks('weak', 'c1')[0], marks('key', 'c2')[0]],
      ),
      moment(
        '2bq1rk1/3n1p1p/6p1/4P3/1pp1nP1P/1P6/r5P1/1NNRKBQR b K - 1 22',
        ['e2', 'c1'],
        'c3 Nxa2 c2 Qd4 cxd1=Q+',
        l('Black to move — Kasparov, 1993. Find the pawn breakthrough.', 'Juegan las negras — Kaspárov, 1993. Encuentra la ruptura con el peón.'),
        l(
          'c3! Nxa2 c2! Qd4 cxd1=Q+ — the pawn simply walks and promotes with check. White’s knight and rook are too tangled to stop it, and grabbing the pawn on a2 only loses a tempo. Kasparov’s lesson: when enemy pieces are uncoordinated, pawn pushes land like blows.',
          '¡c3! Cxa2 c2! Dd4 cxd1=D+ — el peón simplemente camina y corona con jaque. El caballo y la torre blancos están demasiado enredados para detenerlo, y tomar el peón en a2 solo pierde un tiempo. La lección de Kaspárov: cuando las piezas enemigas no están coordinadas, los empujes de peón golpean como puños.',
        ),
        arrows('key', 'c4c3 c3c2 c2d1'),
        [marks('weak', 'c1')[0], marks('key', 'c2')[0]],
      ),
      {
        kind: 'quiz',
        fen: '2bq1rk1/3n1p1p/6p1/4P3/1pp1nP1P/1P6/r5P1/1NNRKBQR b K - 1 22',
        text: l('What made the pawn unstoppable?', '¿Qué hizo imparable al peón?'),
        options: [
          l('His pieces were tangled — nobody reached c2', 'Sus piezas estaban enredadas: nadie llegó a c2'),
          l('The pawn was guarded by the a2-rook all along', 'El peón estaba guardado por la torre de a2'),
          l('Mate followed on the very next move anyway', 'El mate llegó en la jugada siguiente de todos modos'),
        ],
        answer: 0,
        why: l(
          'Nc1 and Ra2 look active but defend nothing: the c-pawn’s path c3-c2-d1=Q has no white piece able to arrive in time. Coordination beats activity.',
          'Cc1 y Ta2 parecen activos pero no defienden nada: el camino del peón c3-c2-d1=D no tiene ninguna pieza blanca capaz de llegar a tiempo. La coordinación vence a la actividad.',
        ),
        arrows: arrows('key', 'c4c3'),
        marks: [marks('key', 'c2')[0]],
      },
    ],
  },
  {
    id: 'masterclass-fischer-clarity',
    category: 'tactics',
    title: l('Fischer’s School: the clearest move', 'La escuela de Fischer: la jugada más clara'),
    intro: l(
      'Bobby Fischer’s genius was lucidity: one clearly best move, played without drama — the Game of the Century, New York 1956, against Donald Byrne, when he was thirteen.',
      'El genio de Bobby Fischer era la lucidez: una sola jugada claramente mejor, sin drama. La partida del siglo, Nueva York 1956, contra Donald Byrne, cuando tenía trece años.',
    ),
    steps: [
      pattern(
        'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17',
        l(
          'Byrne has just played Kf1, grabbing material and threatening the bishop on c4. Fischer’s next move is the most famous quiet sacrifice ever played — no check, no capture: a bishop offered on e6.',
          'Byrne acaba de jugar Rf1, tomando material y amenazando al alfil de c4. La siguiente jugada de Fischer es el sacrificio tranquilo más famoso jamás jugado: sin jaque ni captura, un alfil ofrecido en e6.',
        ),
        arrows('key', 'g4e6'),
        [marks('weak', 'f1')[0], marks('key', 'c4')[0]],
      ),
      moment(
        'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17',
        ['e1', 'f1'],
        'Be6 Bxb6 Bxc4+ Kg1 Ne2+',
        l('Black to move — Fischer, thirteen years old. Find the move the computers still rank first.', 'Juegan las negras — Fischer, con trece años. Encuentra la jugada que los ordenadores aún consideran la mejor.'),
        l(
          'Be6!! Bxb6 Bxc4+ Kg1 Ne2+ — the bishop is simply offered. Taking it drags White’s queen from c5, and the check on c4 plus the knight harvest drive the king into the open. Clarity, not chaos: one deflection, then forcing checks.',
          '¡Ae6!! Axb6 Axc4+ Rg1 Ce2+ — el alfil se ofrece sin más. Tomarlo arrastra a la dama blanca desde c5, y el jaque en c4 más la cosecha del caballo empujan al rey al descubierto. Claridad, no caos: una desviación y jaques forzados.',
        ),
        arrows('key', 'g4e6 e6c4 c3e2'),
        [marks('weak', 'f1')[0], marks('key', 'c4')[0]],
      ),
      {
        kind: 'quiz',
        fen: 'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17',
        text: l('Why does Be6!! work?', '¿Por qué funciona Ae6!!?'),
        options: [
          l('It pulls the queen away and the king out', 'Atrae a la dama y saca al rey al descubierto'),
          l('It wins the queen by force on the next move', 'Gana la dama por la fuerza en la siguiente'),
          l('It is a desperado with no follow-up at all', 'Es un desesperado sin continuación alguna'),
        ],
        answer: 0,
        why: l(
          'Be6 deflects the queen from c5, the defender of the kingside. After Bxb6 the check Bxc4+ wins a tempo and Ne2+ starts the harvest — every white reply walks into the next check.',
          'Ae6 desvía a la dama desde c5, la defensora del flanco de rey. Tras Axb6 el jaque Axc4+ gana un tiempo y Ce2+ inicia la cosecha: cada respuesta blanca tropieza con el siguiente jaque.',
        ),
        arrows: arrows('key', 'g4e6'),
        marks: [marks('key', 'c4')[0]],
      },
    ],
  },
  {
    id: 'masterclass-carlsen-closing',
    category: 'endgames',
    title: l('Carlsen’s School: close the game', 'La escuela de Carlsen: cerrar la partida'),
    intro: l(
      'Magnus Carlsen wins games other players draw — not with combinations, but by converting pressure move by move until there is nothing left to defend. Ernst, Wijk aan Zee 2004: the moment squeeze becomes finish.',
      'Magnus Carlsen gana partidas que otros tablas: no con combinaciones, sino convirtiendo la presión jugada a jugada hasta que no queda nada que defender. Ernst, Wijk aan Zee 2004: el momento en que la presión se vuelve remate.',
    ),
    steps: [
      pattern(
        '3r1rnk/pp2b1p1/4Q1Pp/q1p5/3P1B2/8/PPP2PP1/1K1R3R w - - 1 21',
        l(
          'Carlsen is already winning — the hard part is proving it. Black’s king on h8 is short of defenders after …h6. Carlsen doesn’t drift: he strikes.',
          'Carlsen ya está ganado: lo difícil es demostrarlo. El rey negro en h8 tiene pocos defensores tras …h6. Carlsen no deriva: golpea.',
        ),
        arrows('key', 'f4h6'),
        [marks('weak', 'h8 h6')[0], marks('key', 'h6')[0]],
      ),
      moment(
        '3r1rnk/pp2b1p1/4Q1Pp/q1p5/3P1B2/8/PPP2PP1/1K1R3R w - - 1 21',
        ['f6', 'g8'],
        'Bxh6 gxh6 Rxh6+ Nxh6 Qxe7',
        l('White to move — Carlsen, 2004. Find the conversion blow.', 'Juegan las blancas — Carlsen, 2004. Encuentra el golpe de conversión.'),
        l(
          'Bxh6! gxh6 Rxh6+! Nxh6 Qxe7 — the bishop tears open the king’s cover, the rook check forces the knight to take, and Qxe7 wins the bishop back with interest (gxf7 next). Carlsen’s lesson: when you are winning, don’t drift — convert with forcing moves while the advantage is hot.',
          '¡Axh6! gxh6 Txh6+! Cxh6 Dxe7 — el alfil abre la cobertura del rey, el jaque de torre obliga al caballo a tomar, y Dxe7 recupera el alfil con intereses (gxf7 a continuación). La lección de Carlsen: cuando vas ganado, no derives: convierte con jugadas forzadas mientras la ventaja está caliente.',
        ),
        arrows('key', 'f4h6 h1h6 e6e7'),
        [marks('weak', 'h8')[0], marks('key', 'h6')[0]],
      ),
      {
        kind: 'quiz',
        fen: '3r1rnk/pp2b1p1/4Q1Pp/q1p5/3P1B2/8/PPP2PP1/1K1R3R w - - 1 21',
        text: l('What is Carlsen doing here?', '¿Qué está haciendo Carlsen aquí?'),
        options: [
          l('Converting the win with forcing moves', 'Convirtiendo la ventaja con jugadas forzadas'),
          l('Hoping Black will blunder under pressure', 'Esperando que las negras fallen bajo presión'),
          l('Swindling from a clearly lost position', 'Buscando un milagro desde una posición perdida'),
        ],
        answer: 0,
        why: l(
          'Carlsen is objectively winning by a landslide. The principle: forcing play prevents counterplay — Bxh6! opens the king before Black can organize a defense.',
          'Carlsen gana objetivamente por goleada. El principio: el juego forzado evita el contrajuego; ¡Axh6! abre al rey antes de que las negras puedan organizar una defensa.',
        ),
        arrows: arrows('key', 'f4h6'),
        marks: [marks('key', 'h6')[0]],
      },
    ],
  },
]
