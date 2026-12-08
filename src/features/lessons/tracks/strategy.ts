import type { Lesson } from '../lessonData'
import { after, arrows, l, marks, uci } from '../systems/build'

// Sources studied: Silman "How to Reassess Your Chess" (imbalances, minor pieces, pawn structure,
// space, files, development, initiative), Rozman "How to Win at Chess" 1–2 (CCA planning, structures,
// piece use, defending) and GothamChess Guide transcripts (open files, outplaying, defensive play).
// All teaching text is original.

const CCA_SCOTCH = after('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6')
const NAJDORF = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e6')
const NAJDORF_D5 = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O')
const SCHOLAR_THREAT = after('e4 e5 Bc4 Nc6 Qh5')
const SCHOLAR_MATE = after('e4 e5 Qh5 Nc6 Bc4 d6')
const SCHOLAR_DEFENDED = after('e4 e5 Bc4 Nc6 Qh5 g6 Qf3 Nf6')
const RUY_NEGLECT = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nd4')
const FRENCH_ADVANCE = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3')
const STONEWALL_OUTPOST = after('d4 f5 Nf3 Nf6 g3 e6 Bg2 d5 O-O Bd6 c4 c6 Nc3 O-O Ne5')
const IQP = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 O-O e3 c5 cxd5 exd5 dxc5 Bxc5')
const ROSSOLIMO_DOUBLED = after('e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 bxc6')
const SMITH_MORRA = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4')
const FRIED_LIVER = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5')

// Composed positions: each isolates one strategic mechanism so the board shows exactly one idea.
const KNIGHT_FORK = '2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1'
const BISHOP_LASER = '7k/6pp/5q2/8/8/8/1B3PPP/6K1 w - - 0 1'
const OPEN_FILE_MATE = '4r1k1/5ppp/8/8/8/8/4RPPP/6K1 w - - 0 1'
const OPEN_FILE_STANDOFF = 'r3r1k1/5ppp/8/8/8/8/4RPPP/R5K1 w - - 0 1'
const ISOLATED_TARGET = 'n5k1/5ppp/8/3p4/8/2N5/5PPP/6K1 w - - 0 1'
const BACKWARD_TARGET = 'r4rk1/5ppp/3p4/2p1p3/8/8/PP1R1PPP/3R2K1 w - - 0 1'
const PASSED_PAWN = '6k1/P4ppp/8/8/8/8/8/R5K1 w - - 0 1'
const BLOCKADED_PASSER = 'r5k1/P4ppp/8/8/8/8/8/R5K1 w - - 0 1'
const OUTSIDE_PASSER = '6k1/5ppp/8/8/P7/8/5PPP/6K1 w - - 0 1'
// Fresh hands-on positions adapted from the app's CC0 Lichess puzzle corpus; comments show SAN.
const SCAN_DRILL_1 = '3rB1k1/p2n4/1pp1p2p/5pb1/2P5/P2n1R2/6PB/5R1K w - - 0 36' // Rxd3 Rxe8 Rxd7
const SCAN_DRILL_2 = '1r3rk1/pp1nqppp/5n2/2p1N3/2b2PP1/P1N1Q2P/1P4B1/R4RK1 w - - 5 20' // Nxc4 Qxe3+ Nxe3
const SCAN_DRILL_3 = '6k1/4b1pp/p1N1p3/2n5/r7/4B1PK/7P/3R1r2 w - - 0 27' // Nxe7+ Kf7 Rxf1+ Kxe7 Bxc5+

const MINOR_DRILL_1 = 'r1b1k1nr/ppp2pbp/3p1qp1/4p3/2BnP3/N2P2QP/PPP2PP1/R1B1K2R w KQkq - 0 10' // Bg5 Qxg5 Qxg5
const MINOR_DRILL_2 = '1r3k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R w KQ - 3 16' // Ne6+ Kg8 Nxc7
const MINOR_DRILL_3 = '8/p5p1/4p2p/3p1k2/5P2/1B1n1KP1/P6P/8 w - - 5 43' // Bc2 Kf6 Bxd3

const OUTPOST_DRILL_1 = 'rnb3k1/pp3pp1/2p2p1p/8/3P4/2Pr1N2/PP4PP/R3R1K1 w - - 0 16' // Re8+ Kh7 Rxc8
const OUTPOST_DRILL_2 = '4rk1r/1pp2p2/p2p3p/3N4/3P2q1/8/PPP5/1K2Q1NR w - - 2 24' // Qxe8+ Kxe8 Nf6+ Ke7 Nxg4
const OUTPOST_DRILL_3 = '3r2k1/1b4bR/p2P2p1/3p2N1/2p5/2P2N2/PP6/2K5 w - - 0 29' // Rxg7+ Kxg7 Ne6+ Kg8 Nxd8

const STRUCTURE_DRILL_1 = 'r3r1k1/ppp2ppp/2nnq3/8/3P4/P1P1P1P1/2Q3BP/R1B1KR2 w Q - 5 17' // d5 Qe5 dxc6
const STRUCTURE_DRILL_2 = '3r4/p5k1/1p1qpr1p/1Q1pn1p1/3P1pP1/1PP5/P5PP/4RRK1 w - - 0 30' // dxe5 Qc5+ Qxc5 bxc5 exf6+
const STRUCTURE_DRILL_3 = '5kr1/pp1b1p2/4p2p/2KpP2B/5P2/P5R1/7P/8 w - - 5 35' // Rxg8+ Kxg8 Kd6

const PASSER_DRILL_1 = '6k1/6p1/4Pq1p/2p2P2/2PpQ1P1/1P6/r1B4P/7K w - - 0 44' // e7 Qxe7 Qxe7
const PASSER_DRILL_2 = '8/3P4/8/2k2pbP/8/5K2/8/8 w - - 0 52' // h6 Kc6 h7 Kxd7 h8=Q
const PASSER_DRILL_3 = 'R7/P4p2/7p/q3k1n1/5R2/7P/5PK1/8 w - - 3 47' // Re8+ Kxf4 a8=Q Qxa8+ Rxa8

const SPACE_DRILL_1 = 'r2qkb1r/1pp2ppp/p5P1/4n3/3p4/6N1/PPP1PP1P/R2QKBNR b KQkq - 0 12' // Bb4+ c3 dxc3
const SPACE_DRILL_2 = 'r2q1rk1/pppb1ppp/1b3n2/4B3/2Q5/2N5/PPP3PP/2KR1B1R w - - 1 13' // Bxf6 Qxf6 Rxd7
const SPACE_DRILL_3 = 'r4rk1/pp2bppp/2b1pn2/4N3/3qN3/3B4/PP3PPP/R2QR1K1 w - - 0 14' // Nxf6+ Bxf6 Bxh7+ Kxh7 Qxd4

const INITIATIVE_DRILL_1 = 'rnb1kbnr/pp1pq1pp/2p2p2/4N2Q/3PP3/8/PPP2PPP/RNB1KB1R b KQkq - 2 5' // g6 Qh4 fxe5
const INITIATIVE_DRILL_2 = '1k2r2r/1pp4p/8/2b5/p1q4Q/P1P1p1P1/1P5P/RKB5 w - - 0 28' // Qxc4 e2 Bd2
const INITIATIVE_DRILL_3 = '5R2/8/p5pp/2B5/5b1P/P3p3/8/3K1k2 b - - 3 46' // e2+ Kc2 e1=Q Rxf4+ Kg2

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

export const STRATEGY_LESSONS: Lesson[] = [
  {
    id: 'strategy-scan',
    category: 'strategy',
    title: l('Read the board before moving', 'Lee el tablero antes de mover'),
    intro: l(
      'Strong players do not begin with “what do I feel like doing?” They ask what changed, what the opponent threatens, and which imbalances the position hands them.',
      'Los jugadores fuertes no empiezan preguntándose “¿qué me apetece hacer?”. Preguntan qué cambió, qué amenaza el rival y qué desequilibrios les ofrece la posición.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nc6 Bc4 Nf6'),
        text: l(
          'Black’s last move, …Nf6, is not only development: it attacks e4. Before touching a piece, ask what the opponent’s move changed. A plan built on a threat you missed is not a plan.',
          'La última jugada negra, …Cf6, no solo desarrolla: ataca e4. Antes de tocar una pieza, pregunta qué cambió con la jugada rival. Un plan basado en una amenaza que no viste no es un plan.',
        ),
        arrows: arrows('threat', 'f6e4'),
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'concept',
        fen: CCA_SCOTCH,
        text: l(
          'Now run CCA: checks, captures, attacks — in that order. Black’s knight hits e4, but White also has forcing ideas such as Nxc6 and e5. Scan those before quiet improving moves.',
          'Ahora aplica CCA: jaques, capturas y ataques, en ese orden. El caballo negro ataca e4, pero las blancas también tienen ideas forzadas como Cxc6 y e5. Revísalas antes de las jugadas tranquilas de mejora.',
        ),
        arrows: [...arrows('threat', 'd4c6'), ...arrows('plan', 'e4e5')],
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'quiz',
        fen: NAJDORF,
        text: l(
          'Which imbalance most clearly points to Black’s counterplay?',
          '¿Qué desequilibrio señala más claramente el contrajuego de las negras?',
        ),
        options: [
          l('The half-open c-file and queenside pressure', 'La columna c semiabierta y la presión en el flanco de dama'),
          l('Black’s extra central pawn controlling e5', 'El peón central de más de las negras que controla e5'),
          l('A kingside pawn storm with ...g5 and ...h5', 'Una avalancha de peones en el flanco de rey con ...g5 y ...h5'),
        ],
        answer: 0,
        why: l(
          'Black exchanged the c-pawn for White’s d-pawn. The half-open c-file, queenside expansion and the fight for d5 are the positional map. Recognising the map comes before choosing a move.',
          'Las negras cambiaron su peón c por el peón d blanco. La columna c semiabierta, la expansión en el flanco de dama y la lucha por d5 forman el mapa posicional. Hay que reconocer el mapa antes de elegir la jugada.',
        ),
        arrows: arrows('route', 'a8c8 c8c2'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: SCHOLAR_MATE,
        text: l('Run the scan in order. White has a check that ends the game at once.', 'Aplica el escaneo en orden. Las blancas tienen un jaque que termina la partida de inmediato.'),
        moves: uci(SCHOLAR_MATE, 'Qxf7#'),
        why: l(
          'Qxf7 is mate because the bishop on c4 protects the queen and Black’s pieces block every escape. Checks come first in the scan: mate makes every other imbalance irrelevant.',
          'Dxf7 es mate porque el alfil de c4 protege a la dama y las piezas negras bloquean todas las salidas. Los jaques van primero en el escaneo: el mate vuelve irrelevante cualquier otro desequilibrio.',
        ),
        arrows: [...arrows('threat', 'h5f7'), ...arrows('key', 'c4f7')],
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'quiz',
        fen: CCA_SCOTCH,
        text: l(
          'Why inspect the opponent’s idea before your own checks, captures and attacks?',
          '¿Por qué examinar la idea rival antes de tus propios jaques, capturas y ataques?',
        ),
        options: [
          l('Their threat may force you to answer before starting your own plan', 'Su amenaza puede obligarte a responder antes de empezar tu propio plan'),
          l('Defending first is always stronger than starting your own plan', 'Defenderse primero siempre es más fuerte que empezar tu propio plan'),
          l('Mirroring the opponent’s moves is the safest way to stay equal', 'Copiar las jugadas del rival es la forma más segura de seguir igualado'),
        ],
        answer: 0,
        why: l(
          'The scan is ordered by urgency. If the opponent wins a piece or mates next move, your beautiful positional idea never happens. First neutralise what must be neutralised; then push your own agenda.',
          'El escaneo se ordena por urgencia. Si el rival gana una pieza o da mate en la próxima jugada, tu hermosa idea posicional nunca ocurrirá. Primero neutraliza lo que exige respuesta; después impulsa tu propio plan.',
        ),
        arrows: arrows('key', 'f6e4'),
      },
      {
        kind: 'concept',
        fen: RUY_NEGLECT,
        text: l(
          'Black’s …Nd4 attacks the bishop, but the knight was also defending e5. Before playing what a move gains, ask what it gives back: a defender left, a line opened, a square abandoned.',
          'El …Cd4 negro ataca al alfil, pero el caballo también defendía e5. Antes de jugar lo que una jugada gana, pregunta qué devuelve: un defensor se fue, una línea se abrió, una casilla quedó abandonada.',
        ),
        arrows: [...arrows('route', 'c6d4'), ...arrows('threat', 'f3e5')],
        marks: marks('weak', 'e5'),
      },
      practical(
        SCAN_DRILL_1,
        'White to move. Scan captures before plans: one loose piece leads to another.',
        'Juegan las blancas. Revisa capturas antes que planes: una pieza suelta lleva a otra.',
        'f3d3 d8e8 d3d7',
        'Rxd3 starts with the loosest target. Black’s reply wins a piece back, but the scan continues: Rxd7 collects the next loose defender.',
        'Txd3 empieza por el objetivo más suelto. La respuesta negra recupera una pieza, pero el escaneo continúa: Txd7 cobra al siguiente defensor flojo.',
      ),
      practical(
        SCAN_DRILL_2,
        'White to move. Take the loose bishop, then keep scanning through the check.',
        'Juegan las blancas. Toma el alfil suelto y sigue revisando a través del jaque.',
        'e5c4 e7e3 c4e3',
        'Nxc4 is only the first capture. When Qxe3+ looks like a counterattack, Nxe3 is the calm reply the scan was meant to find.',
        'Cxc4 es solo la primera captura. Cuando Dxe3+ parece un contraataque, Cxe3 es la respuesta tranquila que el escaneo debía encontrar.',
      ),
      practical(
        SCAN_DRILL_3,
        'White to move. Force the king first, then keep asking what each reply leaves loose.',
        'Juegan las blancas. Obliga primero al rey y sigue preguntando qué deja suelto cada respuesta.',
        'c6e7 g8f7 d1f1 f7e7 e3c5',
        'The scan never stops after one good move. Check, capture with check, and only then harvest the piece Black cannot keep defending.',
        'El escaneo no se detiene tras una buena jugada. Jaque, captura con jaque y solo después cobra la pieza que las negras no pueden seguir defendiendo.',
      ),
    ],
  },
  {
    id: 'strategy-minor-pieces',
    category: 'strategy',
    title: l('Bishop or knight? Ask the pawns', '¿Alfil o caballo? Pregunta a los peones'),
    intro: l(
      'Three points each is only the starting price. Pawn structure decides whether a bishop becomes a laser or a spectator, and whether a knight becomes a dominating central piece.',
      'Tres puntos cada una es solo el precio inicial. La estructura de peones decide si un alfil se convierte en un láser o en un espectador, y si un caballo domina desde el centro.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FRENCH_ADVANCE,
        text: l(
          'The French light-squared bishop is called “bad” because the fixed pawns on d5 and e6 stand in front of it. That label is about mobility right now, not about the bishop’s permanent worth.',
          'El alfil francés de casillas claras se llama “malo” porque los peones fijos de d5 y e6 se interponen en su camino. Esa etiqueta habla de su movilidad actual, no de su valor permanente.',
        ),
        marks: [...marks('weak', 'c8'), ...marks('key', 'd5 e6')],
        arrows: arrows('route', 'c8d7'),
      },
      {
        kind: 'concept',
        fen: STONEWALL_OUTPOST,
        text: l(
          'Closed pawn chains favour the knight. On e5 it cannot be chased by a black pawn: the pawns on d5 and f5 attack e4, not e5. A stable home plus central reach makes this piece powerful.',
          'Las cadenas cerradas favorecen al caballo. En e5 ningún peón negro puede expulsarlo: los peones de d5 y f5 atacan e4, no e5. Una base estable más alcance central hacen poderosa a esta pieza.',
        ),
        marks: marks('key', 'e5'),
        arrows: arrows('route', 'e5c6 e5d7 e5f7 e5g6'),
      },
      {
        kind: 'quiz',
        fen: STONEWALL_OUTPOST,
        text: l(
          'When do knights most often outperform bishops?',
          '¿Cuándo suelen superar los caballos a los alfiles?',
        ),
        options: [
          l('In locked positions with stable outposts', 'En posiciones bloqueadas con puestos avanzados estables'),
          l('Whenever both sides have castled', 'Siempre que ambos bandos se hayan enrocado'),
          l('In wide-open positions with long diagonals', 'En posiciones muy abiertas con diagonales largas'),
        ],
        answer: 0,
        why: l(
          'A knight hops over traffic and attacks both colours, so blocked pawn chains do not reduce it as much. In an open board the bishop’s long-range speed usually becomes more valuable.',
          'El caballo salta por encima del tráfico y ataca ambos colores, así que las cadenas bloqueadas no lo reducen tanto. En un tablero abierto, la velocidad de largo alcance del alfil suele valer más.',
        ),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: BISHOP_LASER,
        text: l('The long diagonal is open and Black’s queen is sitting on it. Use the bishop’s range.', 'La gran diagonal está abierta y la dama negra está sobre ella. Usa el alcance del alfil.'),
        moves: uci(BISHOP_LASER, 'Bxf6 gxf6'),
        why: l(
          'Bxf6 wins the queen for a bishop: even after …gxf6 recaptures, White has traded a minor piece for the most powerful piece. In open positions, one long diagonal can turn a bishop into a tactical weapon.',
          'Axf6 gana la dama por un alfil: incluso después de que …gxf6 recapture, las blancas cambiaron una pieza menor por la pieza más poderosa. En posiciones abiertas, una gran diagonal puede convertir al alfil en un arma táctica.',
        ),
        arrows: [...arrows('threat', 'b2f6'), ...arrows('route', 'g7f6')],
        marks: marks('key', 'f6'),
      },
      {
        kind: 'quiz',
        fen: FRENCH_ADVANCE,
        text: l('What exactly makes a bishop “bad”?', '¿Qué es exactamente lo que hace “malo” a un alfil?'),
        options: [
          l('Its own fixed pawns block the squares it needs', 'Sus propios peones fijos bloquean las casillas que necesita'),
          l('It moves on the wrong colour forever', 'Se mueve para siempre por el color equivocado'),
          l('The opponent has a queen still on the board', 'El rival todavía tiene dama en el tablero'),
        ],
        answer: 0,
        why: l(
          'Colour alone does not condemn a bishop. The problem is a fixed pawn chain on that colour taking away diagonals. If the pawns later move or trade, the same bishop can become excellent.',
          'El color por sí solo no condena a un alfil. El problema es una cadena fija de peones en ese color que le quita diagonales. Si esos peones luego avanzan o se cambian, el mismo alfil puede volverse excelente.',
        ),
        marks: [...marks('weak', 'c8'), ...marks('key', 'd5 e6')],
      },
      {
        kind: 'concept',
        fen: FRENCH_ADVANCE,
        text: l(
          'If your pawns live on light squares, your dark-squared bishop guards the holes they cannot cover. Trade the bishop that matches the fixed pawn colour when it has no future — not the bishop holding the position together.',
          'Si tus peones ocupan casillas claras, tu alfil de casillas oscuras protege los huecos que ellos no cubren. Cambia el alfil del color de los peones fijos cuando no tenga futuro, no el alfil que sostiene la posición.',
        ),
        arrows: arrows('route', 'c8d7 f8d6'),
        marks: marks('key', 'd6 f6'),
      },
      practical(
        MINOR_DRILL_1,
        'White to move. Use the bishop’s active diagonal to attack the queen.',
        'Juegan las blancas. Usa la diagonal activa del alfil para atacar a la dama.',
        'c1g5 f6g5 g3g5',
        'Bg5 is powerful because the open position gives the bishop reach. If Black takes it, the queen recaptures and the minor piece has done its work.',
        'Ag5 es poderosa porque la posición abierta da alcance al alfil. Si las negras lo toman, la dama recaptura y la pieza menor ya hizo su trabajo.',
      ),
      practical(
        MINOR_DRILL_2,
        'White to move. Jump the knight into the square the pinned pieces cannot cover.',
        'Juegan las blancas. Salta con el caballo a la casilla que las piezas clavadas no pueden cubrir.',
        'g5e6 f8g8 e6c7',
        'Ne6+ uses the knight’s jumps in a crowded position. The king must move, and the knight lands on c7 with a concrete fork.',
        'Ce6+ usa los saltos del caballo en una posición congestionada. El rey debe moverse y el caballo llega a c7 con una horquilla concreta.',
      ),
      practical(
        MINOR_DRILL_3,
        'White to move. Reposition the bishop so its long range wins the trapped knight.',
        'Juegan las blancas. Reposiciona el alfil para que su largo alcance gane al caballo atrapado.',
        'b3c2 f5f6 c2d3',
        'The bishop does not need to rush. Bc2 keeps the diagonal, and after Black’s king moves the stranded knight is collected.',
        'El alfil no necesita apurarse. Ac2 conserva la diagonal y, cuando el rey negro se mueve, el caballo aislado es capturado.',
      ),
    ],
  },
  {
    id: 'strategy-outposts-files',
    category: 'strategy',
    title: l('Own a square, own a file', 'Domina una casilla, domina una columna'),
    intro: l(
      'Some advantages are not material at all: a square no pawn can challenge, or a file only your rook can use. Learn to turn those invisible assets into concrete pressure.',
      'Algunas ventajas no son materiales: una casilla que ningún peón puede discutir o una columna que solo tu torre puede usar. Aprende a convertir esos activos invisibles en presión concreta.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NAJDORF_D5,
        text: l(
          'Black’s …e5 kicked the knight but left a permanent hole on d5: no black pawn can ever control that square again. Write it down mentally; the whole middlegame can revolve around it.',
          'El …e5 negro expulsó al caballo pero dejó un hueco permanente en d5: ningún peón negro volverá a controlar esa casilla. Anótala mentalmente; todo el medio juego puede girar en torno a ella.',
        ),
        marks: [...marks('key', 'd5'), ...marks('weak', 'd6')],
      },
      {
        kind: 'concept',
        fen: NAJDORF_D5,
        text: l(
          'Great positional players start with the destination, then find the route. A knight may go c3–d5 directly or travel b3–d2–c4–e3–d5. The point is not the path: it is landing where Black’s pawns can never challenge it.',
          'Los grandes jugadores posicionales empiezan por el destino y luego buscan la ruta. Un caballo puede ir de c3 a d5 directamente o viajar b3–d2–c4–e3–d5. La clave no es el camino: es llegar donde los peones negros nunca podrán discutirlo.',
        ),
        arrows: arrows('route', 'c3d5 b3d2 d2c4 c4e3 e3d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: NAJDORF_D5,
        text: l('What makes a square a true outpost?', '¿Qué convierte una casilla en un verdadero puesto avanzado?'),
        options: [
          l('A piece there is supported and no enemy pawn can chase it', 'Una pieza está apoyada allí y ningún peón rival puede expulsarla'),
          l('It is a central square that a knight can reach in one move', 'Es una casilla central que un caballo puede alcanzar en una jugada'),
          l('Any square on the fifth rank that one of your pieces can occupy', 'Cualquier casilla de la quinta fila que pueda ocupar una de tus piezas'),
        ],
        answer: 0,
        why: l(
          'An outpost combines security with usefulness. Support keeps the piece there; the absence of an enemy pawn challenge makes the stay long-term. Without both, it is just a temporary parking spot.',
          'Un puesto avanzado combina seguridad y utilidad. El apoyo mantiene la pieza allí; la ausencia de un peón rival que la expulse hace que la estancia sea duradera. Sin ambas cosas, solo es un aparcamiento temporal.',
        ),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: KNIGHT_FORK,
        text: l('The dominant knight has found its dream square. Turn that stability into material.', 'El caballo dominante ha encontrado la casilla de sus sueños. Convierte esa estabilidad en material.'),
        moves: uci(KNIGHT_FORK, 'Ne7+ Kf8 Nxc8'),
        why: l(
          'The fork is the concrete harvest. Positional control first removes the opponent’s power to evict your piece; then the piece uses its superior reach to create tactics.',
          'El ataque doble es la cosecha concreta. El control posicional primero quita al rival la capacidad de expulsar tu pieza; después esa pieza usa su alcance superior para crear tácticas.',
        ),
        arrows: arrows('threat', 'd5e7 e7c8'),
        marks: marks('key', 'e7'),
      },
      {
        kind: 'concept',
        fen: OPEN_FILE_STANDOFF,
        text: l(
          'A rook on the only open file is a positional asset. Do not exchange it automatically when rooks face each other: your capture may hand the file to the recapturing piece. Reinforce first; invade second.',
          'Una torre en la única columna abierta es un activo posicional. No la cambies automáticamente cuando las torres se enfrentan: tu captura puede entregar la columna a la pieza que recaptura. Refuerza primero; infiltra después.',
        ),
        arrows: [...arrows('route', 'a1e1'), ...arrows('key', 'e2e8')],
        marks: marks('key', 'e8'),
      },
      {
        kind: 'quiz',
        fen: OPEN_FILE_STANDOFF,
        text: l(
          'When rooks face each other on an open file, why can taking first be wrong?',
          'Cuando las torres se enfrentan en una columna abierta, ¿por qué puede ser malo capturar primero?',
        ),
        options: [
          l('The opponent recaptures and inherits control of the file', 'El rival recaptura y hereda el control de la columna'),
          l('Capturing first always costs a tempo, so the opponent gets ahead', 'Capturar primero siempre cuesta un tiempo, así que el rival se adelanta'),
          l('Trading rooks always helps the defender, so the attacker should avoid it', 'Cambiar torres siempre ayuda al defensor, así que el atacante debe evitarlo'),
        ],
        answer: 0,
        why: l(
          'The file is the asset. If taking lets the enemy rook or queen recapture onto the same file, you donated the very thing you were fighting for. Sometimes, though, a concrete tactic — like mate — overrides the rule.',
          'La columna es el activo. Si capturar permite a la torre o a la dama rival recapturar en la misma columna, regalaste exactamente aquello por lo que luchabas. A veces, sin embargo, una táctica concreta —como el mate— está por encima de la regla.',
        ),
        arrows: arrows('key', 'e2e8'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_FILE_MATE,
        text: l('Here concrete calculation beats the “do not trade” guideline. Use the open file to finish.', 'Aquí el cálculo concreto supera la regla de “no cambies”. Usa la columna abierta para rematar.'),
        moves: uci(OPEN_FILE_MATE, 'Rxe8#'),
        why: l(
          'Rxe8 is checkmate: the open file gave the rook access to the back rank, while Black’s own pawns sealed the king’s escape. Positional control becomes decisive when it reaches a vulnerable target.',
          'Txe8 es mate: la columna abierta permitió a la torre llegar a la última fila, mientras los propios peones negros cerraban la salida del rey. El control posicional se vuelve decisivo cuando alcanza un objetivo vulnerable.',
        ),
        arrows: arrows('threat', 'e2e8'),
        marks: marks('weak', 'f7 g7 h7'),
      },
      practical(
        OUTPOST_DRILL_1,
        'White to move. Use the open file all the way to the back rank.',
        'Juegan las blancas. Usa la columna abierta hasta llegar a la última fila.',
        'e1e8 g8h7 e8c8',
        'Re8+ is the entry square. Once the king is pushed away, the same rook turns sideways and collects the piece the file exposed.',
        'Te8+ es la casilla de entrada. Cuando el rey es empujado, la misma torre gira lateralmente y cobra la pieza que la columna expuso.',
      ),
      practical(
        OUTPOST_DRILL_2,
        'White to move. Clear the file, then let the central knight harvest from its outpost.',
        'Juegan las blancas. Despeja la columna y deja que el caballo central coseche desde su puesto.',
        'e1e8 f8e8 d5f6 e8e7 f6g4',
        'The exchange on e8 hands White the file and the move. Nf6+ then shows why the stable central knight mattered: it forks king and queen.',
        'El cambio en e8 entrega la columna y el turno a las blancas. Cf6+ muestra después por qué importaba el caballo central estable: horca al rey y a la dama.',
      ),
      practical(
        OUTPOST_DRILL_3,
        'White to move. Sacrifice the cover, then use the knight outpost before Black can rebuild.',
        'Juegan las blancas. Sacrifica la cobertura y usa el puesto del caballo antes de que las negras reconstruyan.',
        'h7g7 g8g7 g5e6 g7g8 e6d8',
        'After the defensive pawn structure is torn away, Ne6+ is both check and fork. The outpost matters because it turns control into tactics.',
        'Cuando la estructura defensiva queda rota, Ce6+ es jaque y horquilla a la vez. El puesto avanzado importa porque convierte el control en táctica.',
      ),
    ],
  },
  {
    id: 'strategy-pawn-structure',
    category: 'strategy',
    title: l('Pawn structure: targets and power', 'Estructura de peones: objetivos y fuerza'),
    intro: l(
      'Pawns cannot move backwards, so every push rewrites the position. Isolated, backward and doubled pawns can be targets — or powerful central spikes. The concrete position decides.',
      'Los peones no pueden retroceder, así que cada avance reescribe la posición. Los peones aislados, retrasados y doblados pueden ser objetivos o poderosas púas centrales. La posición concreta decide.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: IQP,
        text: l(
          'Black’s pawn on d5 is isolated: no black pawn remains on the c- or e-file to defend it. It is not doomed yet — it gives space and open lines — but it is a permanent responsibility.',
          'El peón negro de d5 está aislado: no queda ningún peón negro en las columnas c o e para defenderlo. Todavía no está condenado —da espacio y líneas abiertas— pero es una responsabilidad permanente.',
        ),
        marks: marks('weak', 'd5'),
        arrows: arrows('key', 'd5d4'),
      },
      {
        kind: 'quiz',
        fen: IQP,
        text: l('What is the correct long-term plan against the isolated pawn?', '¿Cuál es el plan correcto a largo plazo contra el peón aislado?'),
        options: [
          l('Trade pieces, blockade it, then pile pressure on it', 'Cambiar piezas, bloquearlo y luego acumular presión'),
          l('Ignore it because isolated pawns never matter', 'Ignorarlo porque los peones aislados nunca importan'),
          l('Open the position at any cost', 'Abrir la posición a cualquier precio'),
        ],
        answer: 0,
        why: l(
          'The pawn becomes easier to attack as defenders disappear. A blockade stops it advancing, trades reduce counterplay, and then several pieces can attack a pawn that no pawn can protect.',
          'El peón se vuelve más fácil de atacar a medida que desaparecen los defensores. Un bloqueo impide que avance, los cambios reducen el contrajuego y luego varias piezas pueden atacar un peón que ningún peón protege.',
        ),
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: ISOLATED_TARGET,
        text: l('The isolated pawn has run out of defenders. Collect it.', 'El peón aislado se ha quedado sin defensores. Cóbralo.'),
        moves: uci(ISOLATED_TARGET, 'Nxd5'),
        why: l(
          'Nxd5 wins the pawn because no neighbouring black pawn can recapture. That is the isolated pawn’s long-term problem: pieces eventually have to babysit it, and babysitters can be distracted or removed.',
          'Cxd5 gana el peón porque ningún peón vecino negro puede recapturar. Ese es el problema a largo plazo del peón aislado: al final las piezas tienen que cuidarlo, y los cuidadores pueden distraerse o eliminarse.',
        ),
        arrows: arrows('threat', 'c3d5'),
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'concept',
        fen: NAJDORF,
        text: l(
          'A backward pawn has a neighbour, but that neighbour is too far advanced to defend it. In the Najdorf, d6 is backward yet playable: Black fights for d5 and has pieces ready to protect the pawn.',
          'Un peón retrasado tiene un vecino, pero ese vecino está demasiado avanzado para defenderlo. En la Najdorf, d6 está retrasado y aun así es jugable: las negras luchan por d5 y tienen piezas listas para protegerlo.',
        ),
        marks: [...marks('weak', 'd6'), ...marks('key', 'd5')],
        arrows: arrows('key', 'd6d5'),
      },
      {
        kind: 'concept',
        fen: ROSSOLIMO_DOUBLED,
        text: l(
          'Black’s c-pawns are doubled, but they are not automatically bad. Together they control central squares such as b5 and d5. Ask what the structure controls before calling it ugly.',
          'Los peones c negros están doblados, pero no son malos automáticamente. Juntos controlan casillas centrales como b5 y d5. Pregunta qué controla la estructura antes de llamarla fea.',
        ),
        marks: [...marks('weak', 'c5 c6'), ...marks('key', 'b5 d5')],
        arrows: arrows('key', 'c6d5 c5d4'),
      },
      {
        kind: 'quiz',
        fen: ROSSOLIMO_DOUBLED,
        text: l('When are doubled pawns acceptable?', '¿Cuándo son aceptables los peones doblados?'),
        options: [
          l('When they control important squares or come with compensation', 'Cuando controlan casillas importantes o vienen con compensación'),
          l('Only when they can be undoubled within the next few moves', 'Solo cuando pueden deshacerse en las próximas jugadas'),
          l('Never — doubled pawns always lose the endgame by force', 'Nunca: los peones doblados siempre pierden el final por fuerza'),
        ],
        answer: 0,
        why: l(
          'Doubled, isolated and backward pawns are warning signs, not verdicts. If they control key squares, open a file, or win the bishop pair, the price may be worth paying. Concrete features beat labels.',
          'Los peones doblados, aislados y retrasados son señales de alerta, no veredictos. Si controlan casillas clave, abren una columna o ganan la pareja de alfiles, el precio puede valer la pena. Los rasgos concretos superan a las etiquetas.',
        ),
        marks: marks('key', 'd5 b5'),
      },
      {
        kind: 'puzzle',
        fen: BACKWARD_TARGET,
        text: l('The backward pawn on d6 is fixed and exposed on the file. Cash in the weakness.', 'El peón retrasado de d6 está fijo y expuesto en la columna. Cobra la debilidad.'),
        moves: uci(BACKWARD_TARGET, 'Rxd6'),
        why: l(
          'The neighbouring pawns are too advanced to protect d6, and the square in front is controlled. Heavy pieces stacked on the file turn a static weakness into material.',
          'Los peones vecinos están demasiado avanzados para proteger d6, y la casilla frontal está controlada. Las piezas pesadas dobladas en la columna convierten una debilidad estática en material.',
        ),
        arrows: arrows('threat', 'd2d6 d1d6'),
        marks: marks('weak', 'd6'),
      },
      practical(
        STRUCTURE_DRILL_1,
        'White to move. Push the central pawn spike and attack the pieces standing on its squares.',
        'Juegan las blancas. Empuja la púa central y ataca las piezas situadas en sus casillas.',
        'd4d5 e6e5 d5c6',
        'd5 is a structural move with immediate force: it drives through the centre, displaces defenders, and wins the piece the pawn chain cannot keep.',
        'd5 es una jugada estructural con fuerza inmediata: atraviesa el centro, desplaza defensores y gana la pieza que la cadena no puede conservar.',
      ),
      practical(
        STRUCTURE_DRILL_2,
        'White to move. Transform the centre with the pawn capture, then use the damaged structure.',
        'Juegan las blancas. Transforma el centro con la captura de peón y usa después la estructura dañada.',
        'd4e5 d6c5 b5c5 b6c5 e5f6',
        'The pawn capture changes the central map before pieces are exchanged. After the queens come off, exf6+ attacks from a structure Black helped create.',
        'La captura de peón cambia el mapa central antes de cambiar piezas. Cuando las damas desaparecen, exf6+ ataca desde una estructura que las negras ayudaron a crear.',
      ),
      practical(
        STRUCTURE_DRILL_3,
        'White to move. Simplify only because the king can invade the weakened structure.',
        'Juegan las blancas. Simplifica solo porque el rey puede invadir la estructura debilitada.',
        'g3g8 f8g8 c5d6',
        'Rxg8+ is not automatic trading. It is a transformation: after the rook leaves, Kd6 reaches the fixed pawn weaknesses.',
        'Txg8+ no es un cambio automático. Es una transformación: cuando la torre desaparece, Rd6 alcanza las debilidades fijas de peones.',
      ),
    ],
  },
  {
    id: 'strategy-passed-pawns',
    category: 'strategy',
    title: l('Passed pawns become queens', 'Los peones pasados se coronan'),
    intro: l(
      'A passed pawn is a small piece of the future. Push it when it is free, support it when it advances, and blockade or attack it when you are the defender.',
      'Un peón pasado es una pequeña parte del futuro. Empújalo cuando esté libre, apóyalo al avanzar, y bloquéalo o atácalo cuando defiendas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PASSED_PAWN,
        text: l(
          'White’s a-pawn is passed: no black pawn on the a- or b-file can ever stop it. A passed pawn is no longer worth only one point — it is a future queen demanding attention.',
          'El peón a blanco está pasado: ningún peón negro de las columnas a o b podrá detenerlo. Un peón pasado ya no vale solo un punto: es una futura dama exigiendo atención.',
        ),
        arrows: arrows('plan', 'a7a8'),
        marks: marks('key', 'a7 a8'),
      },
      {
        kind: 'concept',
        fen: BLOCKADED_PASSER,
        text: l(
          'A blockader in front can freeze even a far-advanced passer. The rook occupies a8, so the pawn cannot move. Now the strategic question is whether you can attack, exchange or deflect that blockader.',
          'Un bloqueador frontal puede congelar incluso a un peón pasado muy avanzado. La torre ocupa a8, así que el peón no puede moverse. La pregunta estratégica es si puedes atacar, cambiar o desviar ese bloqueador.',
        ),
        marks: marks('key', 'a8'),
        arrows: arrows('threat', 'a8a7'),
      },
      {
        kind: 'quiz',
        fen: BLOCKADED_PASSER,
        text: l('What is the cleanest defensive method against a passed pawn?', '¿Cuál es el método defensivo más limpio contra un peón pasado?'),
        options: [
          l('Blockade it, then attack it with pieces', 'Bloquearlo y luego atacarlo con piezas'),
          l('Run away and hope it gets tired', 'Huir y esperar que se canse'),
          l('Always sacrifice the queen immediately', 'Sacrificar siempre la dama de inmediato'),
        ],
        answer: 0,
        why: l(
          'A pawn cannot promote through an occupied square. First stop it, then surround it. If the attacker cannot remove the blockader, even a pawn one square from promotion may be harmless.',
          'Un peón no puede coronar a través de una casilla ocupada. Primero detenlo y luego rodéalo. Si el atacante no puede eliminar al bloqueador, incluso un peón a una casilla de coronar puede ser inofensivo.',
        ),
        marks: marks('key', 'a8'),
      },
      {
        kind: 'puzzle',
        fen: PASSED_PAWN,
        text: l('There is no blockader. Push the passed pawn and claim the future queen.', 'No hay bloqueador. Empuja el peón pasado y reclama la futura dama.'),
        moves: uci(PASSED_PAWN, 'a8=Q#'),
        why: l(
          'The pawn promotes with mate. Advanced passers change the value of every piece around them: defenders must stop the pawn first, even when that means ignoring everything else.',
          'El peón corona con mate. Los peones pasados avanzados cambian el valor de todas las piezas a su alrededor: los defensores deben detener primero al peón, aunque eso signifique ignorar todo lo demás.',
        ),
        arrows: arrows('plan', 'a7a8'),
        marks: marks('key', 'a8'),
      },
      {
        kind: 'concept',
        fen: OUTSIDE_PASSER,
        text: l(
          'An outside passed pawn is powerful because it drags the defender far from the real battle. While the king or a piece chases the a-pawn, your remaining pieces attack somewhere else.',
          'Un peón pasado exterior es poderoso porque arrastra al defensor lejos de la verdadera batalla. Mientras el rey o una pieza persiguen al peón a, tus demás piezas atacan en otra parte.',
        ),
        arrows: [...arrows('plan', 'a4a5 a5a6'), ...arrows('route', 'g8f8 f8e7')],
        marks: marks('key', 'a4'),
      },
      {
        kind: 'quiz',
        fen: PASSED_PAWN,
        text: l('Which passed pawn is usually the most dangerous?', '¿Qué peón pasado suele ser el más peligroso?'),
        options: [
          l('Advanced, supported, and forcing enemy pieces to babysit it', 'Avanzado, apoyado y obligando a piezas rivales a vigilarlo'),
          l('The one nearest its own king, no matter what blocks it', 'El más cercano a su propio rey, sin importar qué lo bloquee'),
          l('A pawn that is passed but can never move', 'Un peón pasado que nunca puede moverse'),
        ],
        answer: 0,
        why: l(
          'Advancement creates immediate promotion threats; support makes them hard to stop. Best of all, enemy pieces become passive babysitters, giving you freedom to create a second weakness elsewhere.',
          'El avance crea amenazas inmediatas de coronación; el apoyo las hace difíciles de detener. Mejor aún, las piezas rivales se vuelven vigilantes pasivas, dándote libertad para crear una segunda debilidad.',
        ),
        arrows: arrows('plan', 'a7a8'),
      },
      practical(
        PASSER_DRILL_1,
        'White to move. Push the advanced passer and force the defender to abandon duty.',
        'Juegan las blancas. Empuja el peón pasado avanzado y obliga al defensor a abandonar su tarea.',
        'e6e7 f6e7 e4e7',
        'e7 turns promotion into a deflection. Black’s queen must stop the pawn, and White’s queen wins the piece that was left exposed.',
        'e7 convierte la coronación en una desviación. La dama negra debe parar el peón y la dama blanca gana la pieza que quedó expuesta.',
      ),
      practical(
        PASSER_DRILL_2,
        'White to move. Do not babysit the passer; race it forward while the king is busy.',
        'Juegan las blancas. No vigiles pasivamente al peón pasado; arráncalo mientras el rey está ocupado.',
        'h5h6 c5c6 h6h7 c6d7 h7h8q',
        'Every push shortens the distance to promotion. Black spends moves capturing the other pawn, but the outside passer reaches the last square first.',
        'Cada avance acorta la distancia a la coronación. Las negras gastan jugadas capturando el otro peón, pero el pasado exterior llega primero.',
      ),
      practical(
        PASSER_DRILL_3,
        'White to move. Use the passer as a distraction first, then crown it at the right moment.',
        'Juegan las blancas. Usa el peón pasado primero como distracción y corónalo en el momento correcto.',
        'a8e8 e5f4 a7a8q a5a8 e8a8',
        'Re8+ drags the king away before a8=Q. Even when Black wins the new queen, White’s rook recaptures and the passer has decided the endgame.',
        'Te8+ aleja al rey antes de a8=D. Aunque las negras ganen la nueva dama, la torre blanca recaptura y el peón pasado decidió el final.',
      ),
    ],
  },
  {
    id: 'strategy-space-development',
    category: 'strategy',
    title: l('Space and development are fuel', 'Espacio y desarrollo son combustible'),
    intro: l(
      'Space gives your pieces room; development gives them speed. Both are dynamic advantages: powerful now, but capable of evaporating if you do not use them.',
      'El espacio da espacio de maniobra a tus piezas; el desarrollo les da velocidad. Ambos son ventajas dinámicas: poderosas ahora, pero capaces de evaporarse si no las usas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FRENCH_ADVANCE,
        text: l(
          'White’s e5 pawn annexes space and cramps Black’s kingside pieces. But the advanced pawn is also a target, and Black immediately attacks the chain with …c5. Space is a benefit, not a trophy.',
          'El peón e5 blanco se anexa espacio y aplasta a las piezas del flanco de rey negro. Pero el peón avanzado también es un objetivo, y las negras atacan la cadena de inmediato con …c5. El espacio es un beneficio, no un trofeo.',
        ),
        arrows: [...arrows('key', 'e5d6 e5f6'), ...arrows('threat', 'c5d4')],
        marks: marks('key', 'e5 d4'),
      },
      {
        kind: 'concept',
        fen: FRENCH_ADVANCE,
        text: l(
          'Cramped positions need fewer pieces. If you lack space, sensible trades give your remaining pieces air. If you own space, do not help the defender breathe by exchanging without a concrete reason.',
          'Las posiciones agobiadas necesitan menos piezas. Si te falta espacio, los cambios sensatos dan aire a tus piezas restantes. Si tienes espacio, no ayudes al defensor a respirar cambiando sin una razón concreta.',
        ),
        marks: marks('weak', 'c8'),
      },
      {
        kind: 'quiz',
        fen: FRENCH_ADVANCE,
        text: l('You have more space. What should you usually avoid?', 'Tienes más espacio. ¿Qué deberías evitar normalmente?'),
        options: [
          l('Trading pieces without a concrete gain', 'Cambiar piezas sin una ganancia concreta'),
          l('Improving your worst piece', 'Mejorar tu peor pieza'),
          l('Defending your advanced pawn chain', 'Defender tu cadena avanzada de peones'),
        ],
        answer: 0,
        why: l(
          'Space rewards activity. Every exchange reduces the crowd in the defender’s camp and makes the extra territory less important. Trade when it wins something concrete, not because trading feels safe.',
          'El espacio premia la actividad. Cada cambio reduce la multitud en el campo del defensor y hace menos importante el territorio extra. Cambia cuando gane algo concreto, no porque cambiar parezca seguro.',
        ),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: SMITH_MORRA,
        text: l(
          'White has sacrificed a pawn for development: three pieces are active while Black’s king is still in the centre. This is material versus time. Development is temporary fuel — use it before it evaporates.',
          'Las blancas sacrificaron un peón por desarrollo: tres piezas están activas mientras el rey negro sigue en el centro. Es material contra tiempo. El desarrollo es combustible temporal: úsalo antes de que se evapore.',
        ),
        arrows: arrows('route', 'c3d5 f3g5 c4f7'),
        marks: marks('weak', 'e8'),
      },
      {
        kind: 'quiz',
        fen: SMITH_MORRA,
        text: l('What should the side behind in development prioritise?', '¿Qué debería priorizar el bando atrasado en desarrollo?'),
        options: [
          l('Keep lines closed, develop pieces and get the king safe', 'Mantener cerradas las líneas, desarrollar piezas y poner el rey a salvo'),
          l('Grab the extra pawn with the queen to make up for lost time', 'Capturar el peón de más con la dama para compensar el tiempo perdido'),
          l('Open the centre at once so the rooks can join the fight', 'Abrir el centro de inmediato para que las torres entren en la lucha'),
        ],
        answer: 0,
        why: l(
          'A development lead is deadly when lines open. The defender’s job is to catch up: develop, castle, and avoid new pawn-grabbing adventures. Once armies are equal, the material advantage may start to count.',
          'La ventaja de desarrollo es mortal cuando se abren líneas. La tarea del defensor es igualar: desarrollar, enrocar y evitar nuevas aventuras para capturar peones. Cuando los ejércitos se igualan, la ventaja material puede empezar a contar.',
        ),
        marks: marks('weak', 'e8'),
      },
      {
        kind: 'puzzle',
        fen: FRIED_LIVER,
        text: l('Black centralised the knight but left the king at home. Turn White’s development into concrete pressure.', 'Las negras centralizaron el caballo pero dejaron el rey en casa. Convierte el desarrollo blanco en presión concreta.'),
        moves: uci(FRIED_LIVER, 'Nxf7 Kxf7 Qf3+'),
        why: l(
          'Nxf7 drags the king out, and Qf3+ renews the attack before Black can coordinate. A lead in development is not decorative: it must become open lines, exposed kings or material while the defender is still unprepared.',
          'Cxf7 arrastra al rey hacia afuera, y Df3+ renueva el ataque antes de que las negras se coordinen. La ventaja de desarrollo no es decorativa: debe convertirse en líneas abiertas, reyes expuestos o material mientras el defensor sigue sin preparación.',
        ),
        arrows: [...arrows('threat', 'g5f7 d1f3'), ...arrows('key', 'c4f7')],
        marks: marks('weak', 'f7'),
      },
      practical(
        SPACE_DRILL_1,
        'Black to move. White is undeveloped; use the open lines before the king escapes.',
        'Juegan las negras. Las blancas están atrasadas; usa las líneas abiertas antes de que el rey escape.',
        'f8b4 c2c3 d4c3',
        'Bb4+ exploits the development lead immediately. When c3 blocks, dxc3 keeps opening lines instead of giving White time to coordinate.',
        'Ab4+ explota la ventaja de desarrollo de inmediato. Cuando c3 bloquea, dxc3 sigue abriendo líneas en vez de dar tiempo a coordinarse.',
      ),
      practical(
        SPACE_DRILL_2,
        'White to move. Convert active pieces into concrete damage before Black finishes developing.',
        'Juegan las blancas. Convierte las piezas activas en daño concreto antes de que las negras terminen el desarrollo.',
        'e5f6 d8f6 d1d7',
        'Bxf6 removes a defender and forces the queen offline. Rxd7 is the harvest: development mattered because it created targets first.',
        'Axf6 elimina un defensor y desvía a la dama. Txd7 es la cosecha: el desarrollo importó porque primero creó objetivos.',
      ),
      practical(
        SPACE_DRILL_3,
        'White to move. Use the superior activity to strip the king before Black consolidates.',
        'Juegan las blancas. Usa la actividad superior para desnudar al rey antes de que las negras consoliden.',
        'e4f6 e7f6 d3h7 g8h7 d1d4',
        'The combination opens the king while Black’s pieces are still passive. Space and development are spent here for something permanent.',
        'La combinación abre al rey mientras las piezas negras siguen pasivas. Aquí el espacio y el desarrollo se invierten en algo permanente.',
      ),
    ],
  },
  {
    id: 'strategy-initiative-defense',
    category: 'strategy',
    title: l('The initiative and tough defence', 'La iniciativa y la defensa tenaz'),
    intro: l(
      'The initiative means your moves keep asking questions. Defence means answering only what is real, covering critical squares and making the attacker prove every claim.',
      'La iniciativa significa que tus jugadas siguen haciendo preguntas. Defender significa responder solo a lo real, cubrir las casillas críticas y obligar al atacante a demostrar cada afirmación.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SCHOLAR_THREAT,
        text: l(
          'White’s queen and bishop point at f7. That is a threat, not yet a positional advantage. The initiative means your moves keep asking questions and the opponent must answer instead of following their own plan.',
          'La dama y el alfil blancos apuntan a f7. Eso es una amenaza, todavía no una ventaja posicional. La iniciativa significa que tus jugadas siguen haciendo preguntas y el rival debe responder en vez de seguir su propio plan.',
        ),
        arrows: arrows('threat', 'h5f7 c4f7'),
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: SCHOLAR_THREAT,
        text: l(
          'A one-move threat disappears after one accurate answer. Lasting initiative is different: development, open lines and weaknesses keep creating fresh questions even after the first threat is parried.',
          'Una amenaza de una jugada desaparece tras una respuesta precisa. La iniciativa duradera es distinta: desarrollo, líneas abiertas y debilidades siguen creando preguntas nuevas incluso después de neutralizar la primera amenaza.',
        ),
        arrows: arrows('plan', 'g7g6 g8f6'),
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'quiz',
        fen: SCHOLAR_THREAT,
        text: l('Which description best captures the initiative?', '¿Qué descripción captura mejor la iniciativa?'),
        options: [
          l('A series of problems that restricts the opponent’s choices', 'Una serie de problemas que restringe las opciones del rival'),
          l('Any check or capture, even if it loses material afterward', 'Cualquier jaque o captura, aunque después pierda material'),
          l('Simply having more pawns and pieces than the opponent', 'Simplemente tener más peones y piezas que el rival'),
        ],
        answer: 0,
        why: l(
          'The side with the initiative pushes its own agenda: threats force replies, and every reply reduces the defender’s freedom. Material is a separate imbalance; sometimes activity is worth more than a pawn.',
          'El bando con la iniciativa impone su propio plan: las amenazas fuerzan respuestas, y cada respuesta reduce la libertad del defensor. El material es otro desequilibrio; a veces la actividad vale más que un peón.',
        ),
        arrows: arrows('threat', 'h5f7'),
      },
      {
        kind: 'puzzle',
        fen: SCHOLAR_THREAT,
        text: l('White threatens Qxf7 mate. Black to move: defend and ask the queen a question at the same time.', 'Las blancas amenazan mate con Dxf7. Juegan negras: defiende y haz una pregunta a la dama al mismo tiempo.'),
        moves: uci(SCHOLAR_THREAT, 'g6'),
        why: l(
          '…g6 blocks the queen’s path to f7 and attacks the queen on h5. Good defence is active when possible: it solves the emergency while creating a problem for the attacker. Notice the cost too — the dark squares are weaker now.',
          '…g6 bloquea el camino de la dama a f7 y ataca a la dama en h5. La buena defensa es activa cuando puede: resuelve la emergencia mientras crea un problema al atacante. También observa el coste: las casillas oscuras ahora son más débiles.',
        ),
        arrows: [...arrows('key', 'g7g6'), ...arrows('threat', 'g6h5')],
        marks: marks('key', 'f7'),
      },
      {
        kind: 'concept',
        fen: SCHOLAR_DEFENDED,
        text: l(
          'Black defended without panicking: …g6 hit the queen, then …Nf6 blocked the file and developed. Cover the critical square, limit the attacker’s choices, and catch up in development.',
          'Las negras defendieron sin pánico: …g6 atacó a la dama y luego …Cf6 bloqueó la columna y desarrolló. Cubre la casilla crítica, limita las opciones del atacante y ponte al día en desarrollo.',
        ),
        arrows: arrows('threat', 'f3f6'),
        marks: marks('key', 'f7 f6'),
      },
      {
        kind: 'quiz',
        fen: SCHOLAR_DEFENDED,
        text: l('What is the right mindset when defending against a dangerous attack?', '¿Cuál es la mentalidad correcta al defender un ataque peligroso?'),
        options: [
          l('Answer real threats, trade attackers when possible and keep finding resources', 'Responder a amenazas reales, cambiar atacantes cuando sea posible y seguir encontrando recursos'),
          l('Resign mentally, because one mistake has already decided the whole game', 'Rendirse mentalmente, porque un error ya decidió toda la partida'),
          l('Counterattack anywhere at once and hope the attacker gets confused', 'Contraatacar en cualquier parte de inmediato y esperar que el atacante se confunda'),
        ],
        answer: 0,
        why: l(
          'Defence is a skill, not a surrender ceremony. Force the attacker to prove the attack move by move. Material matters, but activity, king safety and counterplay can keep a position alive.',
          'Defender es una habilidad, no una ceremonia de rendición. Obliga al atacante a demostrar el ataque jugada a jugada. El material importa, pero la actividad, la seguridad del rey y el contrajuego pueden mantener viva la posición.',
        ),
        marks: marks('key', 'f7 f6'),
      },
      {
        kind: 'concept',
        fen: NAJDORF,
        text: l(
          'Outplaying an equal opponent is patient pressure, not a forced knockout. Improve the worst piece, expand on your strong side, provoke a weakness, then attack it. In this Najdorf structure Black often builds with …b5, a rook to c8 and pressure on c2.',
          'Superar a un rival igualado es presión paciente, no un knockout forzado. Mejora la peor pieza, expande en tu lado fuerte, provoca una debilidad y luego atácala. En esta estructura Najdorf, las negras suelen construir con …b5, una torre en c8 y presión sobre c2.',
        ),
        arrows: arrows('route', 'c8d7 a8c8 b7b5'),
        marks: [...marks('key', 'b5'), ...marks('weak', 'c2')],
      },
      practical(
        INITIATIVE_DRILL_1,
        'Black to move. Meet the early attack with a move that defends and develops.',
        'Juegan las negras. Responde al ataque temprano con una jugada que defiende y desarrolla.',
        'g7g6 h5h4 f6e5',
        'g6 asks the queen a question while covering the immediate danger. After the retreat, fxe5 wins back the central pawn and the initiative.',
        'g6 hace una pregunta a la dama mientras cubre el peligro inmediato. Tras la retirada, fxe5 recupera el peón central y la iniciativa.',
      ),
      practical(
        INITIATIVE_DRILL_2,
        'White to move. Remove the attacker first, then solve the remaining emergency.',
        'Juegan las blancas. Elimina primero al atacante y luego resuelve la emergencia restante.',
        'h4c4 e3e2 c1d2',
        'Qxc4 is urgent because it removes Black’s most dangerous piece. Bd2 then covers the promotion square without panicking.',
        'Dxc4 es urgente porque elimina la pieza negra más peligrosa. Después Ad2 cubre la casilla de coronación sin pánico.',
      ),
      practical(
        INITIATIVE_DRILL_3,
        'Black to move. Defend by creating a counter-threat strong enough to interrupt White’s plan.',
        'Juegan las negras. Defiende creando una contraamenaza lo bastante fuerte para interrumpir el plan blanco.',
        'e3e2 d1c2 e2e1q f8f4 f1g2',
        'e2+ is active defence: the pawn promotes before White’s attack lands. Counterplay does not ignore the threat; it changes who must answer.',
        'e2+ es defensa activa: el peón corona antes de que llegue el ataque blanco. El contrajuego no ignora la amenaza; cambia quién debe responder.',
      ),
    ],
  },
]
