import type { Lesson } from '../lessonData'
import { after, arrows, l, marks, uci } from '../systems/build'

// Standard endgame theory, the classical canon every endgame manual teaches: key squares,
// triangulation, corresponding squares, breakthroughs and races, the main rook-ending
// methods, minor-piece endings, queen against a far-advanced pawn and the two basic minor-piece
// mates. Positions are textbook constructions or public game fragments (Wikipedia's
// triangulation example, Alburt–Kasparov 1978, Lasker–Reichhelm 1901, Réti 1921); every line is
// checked with Stockfish and all teaching text is original.

// ── key squares and triangulation ─────────────────────────────────────────────────────────
const KEY_PAWN4 = '4k3/8/8/8/4P3/4K3/8/8 w - - 0 1'
const KEY_PAWN5 = '4k3/8/8/4P3/8/4K3/8/8 w - - 0 1'
const KEY_APPROACH = '8/8/5k2/8/2K1P3/8/8/8 w - - 0 1'
const KEY_STEP_ON = '8/8/3k4/5K2/4P3/8/8/8 w - - 0 1'
const KEY_DEFEND = '8/8/4k3/8/4PK2/8/8/8 b - - 0 1'
const KEY_QUIZ = '8/8/4k3/8/4K3/8/4P3/8 w - - 0 1'
const TRIANGLE = '8/1p1k4/1P6/2PK4/8/8/8/8 w - - 0 1'
const TRIANGLE_MID = after('Ke5 Kc6', TRIANGLE)
const ALBURT_KASPAROV = '8/8/8/8/4k2p/5p1P/8/5K2 b - - 0 55'
const ALBURT_KASPAROV_MID = after('Kf5 Kg1', ALBURT_KASPAROV)

// ── corresponding squares and the outside passed pawn ─────────────────────────────────────
const LASKER = '8/k7/3p4/p2P1p2/P2P1P2/8/8/K7 w - - 0 1'
const LASKER_DEFEND = '8/k7/3p4/p2P1p2/P2P1P2/8/2K5/8 b - - 0 1'
const OUTSIDE_IDEA = '8/5p2/4k1p1/7p/P6P/4K1P1/8/8 w - - 0 1'
const OUTSIDE_STOP_FIRST = '8/8/3k2p1/4pK1p/P6P/6P1/8/8 w - - 0 1'
const OUTSIDE_DECOY = '8/5p2/6p1/Pk5p/7P/2K3P1/8/8 w - - 0 1'
const OUTSIDE_PRACTICE = '8/8/4k1p1/7p/P6P/4K1P1/8/8 w - - 0 1'

// ── pawn breakthroughs and races ──────────────────────────────────────────────────────────
const BREAKTHROUGH = '6k1/ppp5/8/PPP5/8/8/8/7K w - - 0 1'
const BREAKTHROUGH_BLACK = 'k7/8/8/8/5ppp/8/5PPP/1K6 b - - 0 1'
const RETI = '7K/8/k1P5/7p/8/8/8/8 w - - 0 1'
const RACE_SKEWER = '8/8/2k4P/8/8/p6K/8/8 w - - 0 1'

// ── rook endings: cutting off the king, and activity before everything ─────────────────────
const PERFECT_CUT = 'r7/8/8/2R5/1P1k4/1K6/8/8 w - - 0 1'
const RULE_OF_FIVE = '3r4/8/8/7k/3P4/3K4/8/5R2 w - - 0 1'
const CAPABLANCA_ROOK = '8/8/8/2k5/8/4K3/3R1P1r/8 w - - 0 1'
const ACTIVE_PASSIVE = 'r5k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1'

// ── rook endings: the short-side defence and the Vancura draw ─────────────────────────────
const SHORT_SIDE = '4K3/4P1k1/8/8/8/8/r7/5R2 b - - 0 1'
const SHORT_SIDE_PAWN5 = '5k2/R7/5K2/5P2/8/8/8/5r2 b - - 0 1'
const VANCURA = 'R7/7k/P4r2/8/2K5/8/8/8 w - - 0 1'
const VANCURA_KB5 = 'R7/7k/P4r2/1K6/8/8/8/8 b - - 0 1'
const VANCURA_A7 = 'R7/P6k/5r2/8/2K5/8/8/8 b - - 0 1'

// ── the Tarrasch rule: rooks belong behind passed pawns ───────────────────────────────────
const TARRASCH = '3r4/5pk1/8/8/P7/2R3P1/6K1/8 w - - 0 1'
const TARRASCH_BLACK = '3r4/5pk1/8/8/P7/2R3P1/6K1/8 b - - 0 1'
const TARRASCH_BEHIND = '3R4/3P3k/8/8/5K2/8/8/6r1 b - - 0 1'
const NIMZOWITSCH_ACTIVE = '6k1/1r4pp/8/p1R5/P7/8/6PP/6K1 b - - 0 1'
const ACTIVE_BEHIND = after('Rb2 Rxa5 Ra2', NIMZOWITSCH_ACTIVE)
const TARRASCH_PRACTICE = '3r4/6k1/8/8/P7/2R3P1/6K1/8 w - - 0 1'

// ── bishop against knight: wing geometry, blockades and transformations ───────────────────
const BISHOP_TWO_PASSERS = '7n/6k1/8/8/P1B4P/2K5/8/8 w - - 0 1'
const BISHOP_OUTSIDE = '8/6k1/7n/P7/4B3/2K5/8/8 w - - 0 1'
const KNIGHT_BLOCKADE = '4n2k/8/8/3P4/2K5/8/2B5/8 b - - 0 1'
const KNIGHT_TRADE = '8/4kppp/4b3/8/P2NK3/5P2/6PP/8 w - - 0 1'

// ── opposite-coloured bishops: the fortress on the strong colour ───────────────────────────
const OPB_FORTRESS = 'k7/8/1K1b4/PP6/8/8/8/8 w - - 0 1'
const OPB_KC6 = after('Kc6', OPB_FORTRESS)
const OPB_CHAIN = after('Kc6 Bb8 b6', OPB_FORTRESS)
const OPB_RACE = '8/3k4/1K1b4/PP6/8/8/8/8 b - - 0 1'
const OPB_PRACTICE = after('Kc6', OPB_FORTRESS)

// ── the wrong-coloured bishop and the rook pawn ────────────────────────────────────────────
const WB_RACE = '8/3k4/8/PK6/8/8/5B2/8 b - - 0 1'
const WB_B8 = '1k6/8/PK6/8/8/8/5B2/8 b - - 0 1'
const WB_A7 = 'k7/P7/1K6/8/8/8/5B2/8 w - - 0 1'

export const ENDGAME_THEORY: Lesson[] = [
  {
    id: 'endgame-theory-key-squares',
    category: 'endgames',
    title: l('Key squares and triangulation', 'Casillas clave y triangulación'),
    intro: l(
      'In a king-and-pawn ending you do not need to calculate every line. Every pawn has key squares: get your king onto one and the pawn queens. When the kings block each other, a three-move triangle can hand the move to your opponent.',
      'En un final de rey y peón no hace falta calcularlo todo. Cada peón tiene casillas clave: lleva tu rey a una y el peón corona. Cuando los reyes se bloquean, un triángulo de tres jugadas le pasa el turno al rival.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: KEY_PAWN4,
        text: l(
          'A pawn on its 2nd, 3rd or 4th rank has three key squares: two ranks ahead of it, on its own file and the two beside it. For e4 that is d6, e6 and f6. Put your king on one of them and the pawn queens, whoever is to move.',
          'Un peón en su 2.ª, 3.ª o 4.ª fila tiene tres casillas clave: dos filas por delante, en su columna y en las dos vecinas. Para e4 son d6, e6 y f6. Pon tu rey en una y el peón corona, juegue quien juegue.',
        ),
        arrows: arrows('route', 'e3d4 d4d5 d5d6'),
        marks: marks('key', 'd6 e6 f6'),
      },
      {
        kind: 'concept',
        fen: KEY_PAWN5,
        text: l(
          'Once the pawn crosses the middle, the squares one rank ahead count too: for e5 the key squares are d6, e6, f6 and d7, e7, f7. So aim your king in front of the pawn, never behind it. Pushing the pawn early only moves the target further from your king.',
          'Cuando el peón cruza la mitad del tablero, también cuentan las casillas de una fila por delante: para e5 son d6, e6, f6 y d7, e7, f7. Lleva tu rey por delante del peón, nunca por detrás. Empujar el peón pronto solo aleja el objetivo de tu rey.',
        ),
        arrows: arrows('route', 'e3f4 f4f5 f5f6'),
        marks: marks('key', 'd6 e6 f6 d7 e7 f7'),
      },
      {
        kind: 'concept',
        fen: TRIANGLE,
        text: l(
          'Triangulation. With White to move, Black holds: his king on d7 answers White’s on d5. If it were Black’s move he would have to give way. White walks a triangle, d5–e5–d4–d5: three moves to come back. Black’s king has no triangle of its own, so the same position returns with Black to move.',
          'Triangulación. Con turno de las blancas, las negras aguantan: su rey en d7 responde al blanco en d5. Si jugaran las negras, tendrían que ceder. Las blancas recorren un triángulo, d5–e5–d4–d5: tres jugadas para volver. El rey negro no tiene triángulo propio, así que la misma posición vuelve con turno negro.',
        ),
        arrows: arrows('route', 'd5e5 e5d4 d4d5'),
        marks: marks('key', 'd5 d7'),
      },
      {
        kind: 'puzzle',
        fen: KEY_APPROACH,
        text: l(
          'White to move. Head for the key squares of the e4 pawn.',
          'Juegan las blancas. Dirígete a las casillas clave del peón de e4.',
        ),
        moves: uci(KEY_APPROACH, 'Kd5 Kf7 Kd6'),
        why: l(
          'Kd5 aims at d6 and e6 at once, and Black’s king cannot guard both. After ...Kf7, Kd6 stands on a key square and the pawn walks home. Kd4? lets Black reply ...Ke6 and stand right in front of the key squares.',
          'Rd5 apunta a d6 y e6 a la vez, y el rey negro no puede cubrir las dos. Tras ...Rf7, Rd6 pisa una casilla clave y el peón llega solo. ¿Rd4? permite ...Re6 y el rey negro se planta delante de las casillas clave.',
        ),
        arrows: arrows('route', 'c4d5 d5d6'),
        marks: marks('key', 'd6 e6 f6'),
      },
      {
        kind: 'puzzle',
        fen: KEY_STEP_ON,
        text: l(
          'White to move. One move wins at once. Which?',
          'Juegan las blancas. Una jugada gana de inmediato. ¿Cuál?',
        ),
        moves: uci(KEY_STEP_ON, 'Kf6'),
        why: l(
          'Kf6 steps straight onto a key square of e4, and from there the pawn simply advances behind the king. The tempting e5+? is a mistake: the pawn moves up, its key squares move to the sixth and seventh ranks, and Black’s king gets in front of it.',
          'Rf6 pisa directamente una casilla clave de e4, y desde ahí el peón avanza detrás del rey. La tentadora e5+? es un error: el peón sube, sus casillas clave pasan a la sexta y séptima fila, y el rey negro se coloca delante.',
        ),
        arrows: arrows('key', 'f5f6'),
        marks: marks('key', 'd6 e6 f6'),
      },
      {
        kind: 'puzzle',
        fen: KEY_DEFEND,
        text: l(
          'You play Black. Keep White’s king away from the key squares d6, e6 and f6.',
          'Juegas con negras. Mantén al rey blanco lejos de las casillas clave d6, e6 y f6.',
        ),
        moves: uci(KEY_DEFEND, 'Kf6'),
        why: l(
          '...Kf6 puts the kings face to face. White’s king can no longer step forward: e5, f5 and g5 are all next to yours. Any other move lets it reach f5 or e5 and then a key square.',
          '...Rf6 pone los reyes frente a frente. El rey blanco ya no puede avanzar: e5, f5 y g5 están junto al tuyo. Cualquier otra jugada le deja llegar a f5 o e5 y luego a una casilla clave.',
        ),
        arrows: arrows('key', 'e6f6'),
        marks: marks('weak', 'e5 f5 g5'),
      },
      {
        kind: 'puzzle',
        fen: TRIANGLE_MID,
        text: l(
          'White played Ke5 and Black answered ...Kc6. Finish the triangle and hand Black the move.',
          'Las blancas jugaron Re5 y las negras ...Rc6. Completa el triángulo y pásale el turno a las negras.',
        ),
        moves: uci(TRIANGLE_MID, 'Kd4 Kd7 Kd5'),
        why: l(
          'Kd4 is forced anyway, because c5 needs a guard; then Kd5 closes the triangle. It is the starting position with Black to move, and his king must step aside. Ke6? at once would drop the c5 pawn to ...Kxc5.',
          'Rd4 es obligada de todos modos, porque c5 necesita protección; luego Rd5 cierra el triángulo. Es la posición inicial con turno negro, y su rey debe apartarse. ¿Re6? enseguida perdería el peón de c5 tras ...Rxc5.',
        ),
        arrows: arrows('route', 'd5e5 e5d4 d4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: ALBURT_KASPAROV_MID,
        text: l(
          'Alburt–Kasparov, 1978. Black played ...Kf5 and White ...Kg1. You are Black: complete the triangle so White must move away.',
          'Alburt–Kasparov, 1978. Las negras jugaron ...Rf5 y las blancas Rg1. Juegas con negras: completa el triángulo para que las blancas tengan que apartarse.',
        ),
        moves: uci(ALBURT_KASPAROV_MID, 'Ke5 Kf1 Ke4'),
        why: l(
          'e4–f5–e5–e4 is the triangle. Back on e4 the position is the same as before, but now it is White to move, and his king must leave f1: ...Kf4 and ...Kg3 win the h3 pawn. White’s king has only f1, g1 and f2 to shuffle on, so it cannot copy the trick.',
          'e4–f5–e5–e4 es el triángulo. De vuelta en e4 la posición es la misma, pero ahora juegan las blancas y su rey debe salir de f1: ...Rf4 y ...Rg3 ganan el peón de h3. El rey blanco solo puede moverse entre f1, g1 y f2, así que no puede copiar el truco.',
        ),
        arrows: arrows('route', 'f5e5 e5e4'),
        marks: marks('weak', 'h3'),
      },
      {
        kind: 'quiz',
        fen: KEY_QUIZ,
        text: l(
          'White to move. Black has the opposition. What is the verdict?',
          'Juegan las blancas. Las negras tienen la oposición. ¿Cuál es el veredicto?',
        ),
        options: [
          l('White wins: his king already stands on a key square', 'Ganan las blancas: su rey ya está en una casilla clave'),
          l('Draw: with the opposition, Black keeps the king out', 'Tablas: con la oposición, las negras frenan al rey'),
          l('Draw: the e2 pawn is too far back to ever queen', 'Tablas: el peón de e2 está demasiado atrás para coronar'),
        ],
        answer: 0,
        why: l(
          'A pawn on e2 has key squares d4, e4 and f4, and White’s king is on e4. The opposition does not matter here: White simply spends a pawn move (e3) and the king goes on to win. Key squares beat the opposition.',
          'Un peón en e2 tiene como casillas clave d4, e4 y f4, y el rey blanco está en e4. Aquí la oposición no importa: las blancas gastan una jugada de peón (e3) y el rey sigue hasta ganar. Las casillas clave mandan sobre la oposición.',
        ),
        marks: marks('key', 'd4 e4 f4'),
      },
      {
        kind: 'quiz',
        fen: TRIANGLE,
        text: l(
          'Why does triangulation work for White here but not for Black?',
          '¿Por qué aquí la triangulación funciona para las blancas y no para las negras?',
        ),
        options: [
          l('Black’s king is tied to a few squares and has no triangle', 'El rey negro está atado a pocas casillas y no tiene triángulo'),
          l('White’s king is closer to the centre, so it moves faster', 'El rey blanco está más cerca del centro y se mueve más rápido'),
          l('Black’s b7 pawn could move and waste the tempo instead', 'El peón de b7 podría moverse y perder él el tiempo'),
        ],
        answer: 0,
        why: l(
          'Black’s king must keep watching c6, d6 and the c-pawn, so it can only rock between two squares. White has spare room around d5, so he can spend three moves to come back while Black spends two. The b7 pawn cannot move at all: b6 blocks it.',
          'El rey negro debe vigilar c6, d6 y el peón c, así que solo puede oscilar entre dos casillas. Las blancas tienen espacio alrededor de d5 y pueden gastar tres jugadas en volver mientras las negras gastan dos. El peón de b7 no puede moverse: b6 lo bloquea.',
        ),
        arrows: arrows('route', 'd5e5 e5d4 d4d5'),
      },
      {
        kind: 'practice',
        fen: TRIANGLE,
        text: l(
          'Now against the engine. In order: walk the triangle Ke5, Kd4, Kd5 to hand Black the move, take the opposition when his king gives way, march to c7 or b8 territory, and queen the c-pawn.',
          'Ahora contra el motor. En orden: recorre el triángulo Re5, Rd4, Rd5 para pasarle el turno, toma la oposición cuando su rey ceda, marcha hacia c7 o b8 y corona el peón c.',
        ),
        goal: 'promote',
      },
    ],
  },
  {
    id: 'endgame-theory-corresponding-squares',
    category: 'endgames',
    title: l('Corresponding squares and the outside passer', 'Casillas conjugadas y el peón pasado alejado'),
    intro: l(
      'When the kings cannot pass each other, every square of one king has a partner square for the other. And when the pawns are spread out, a passed pawn far from the action is worth more than its weight: it drags the enemy king away.',
      'Cuando los reyes no pueden cruzarse, cada casilla de un rey tiene una casilla pareja para el otro. Y cuando los peones están repartidos, un peón pasado lejos de la acción vale más de lo que parece: arrastra al rey rival lejos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: LASKER,
        text: l(
          'Lasker–Reichhelm, 1901. White’s king wants b5, to win a5. Black’s king can stop it, but only by answering each White square with its partner: c1 with b7, c2 with b8, b1 with a7 or c7. If Black stands on the partner with White to move, he holds; if he is there with Black to move, he loses.',
          'Lasker–Reichhelm, 1901. El rey blanco quiere llegar a b5 para ganar a5. El rey negro puede impedirlo, pero solo respondiendo a cada casilla blanca con su pareja: c1 con b7, c2 con b8, b1 con a7 o c7. Si el negro está en la pareja y juegan las blancas, aguanta; si está ahí y le toca mover, pierde.',
        ),
        arrows: arrows('route', 'a1b1 b1c1 c1c2 c2b3 b3c4 c4b5'),
        marks: [...marks('key', 'b5'), ...marks('weak', 'a5')],
      },
      {
        kind: 'concept',
        fen: OUTSIDE_IDEA,
        text: l(
          'An outside passed pawn is a passer far from the other pawns. Even if it can never queen, it is a decoy: Black’s king has to go and take it, and while it walks to the a-file, White’s king eats the kingside pawns.',
          'Un peón pasado alejado es un pasado lejos de los demás peones. Aunque nunca llegue a coronar, es un señuelo: el rey negro tiene que ir a comerlo, y mientras camina hacia la columna a, el rey blanco se come los peones del flanco de rey.',
        ),
        arrows: [...arrows('route', 'a4a6'), ...arrows('threat', 'e6b6'), ...arrows('plan', 'e3f4 f4g5')],
        marks: marks('weak', 'g6 h5 f7'),
      },
      {
        kind: 'puzzle',
        fen: LASKER,
        text: l(
          'White to move. Only one first move wins. Find it, and the next one too.',
          'Juegan las blancas. Solo una primera jugada gana. Encuéntrala, y también la siguiente.',
        ),
        moves: uci(LASKER, 'Kb1 Kb7 Kc1'),
        why: l(
          'Black stands on a7, a partner of b1, but it is his move, and from a7 he cannot reach c7, the other partner. After ...Kb7, Kc1 repeats the trick: b7 is c1’s partner and Black must step off it. Kb2? or Ka2? leave Black a partner square within reach, and the game is drawn.',
          'El negro está en a7, pareja de b1, pero le toca mover y desde a7 no llega a c7, la otra pareja. Tras ...Rb7, Rc1 repite el truco: b7 es la pareja de c1 y el negro debe abandonarla. ¿Rb2? o ¿Ra2? le dejan una pareja a su alcance y son tablas.',
        ),
        arrows: arrows('route', 'a1b1 b1c1'),
        marks: marks('key', 'a7 b7'),
      },
      {
        kind: 'puzzle',
        fen: LASKER_DEFEND,
        text: l(
          'You play Black in the same structure. White’s king is on c2. Step onto its partner square.',
          'Juegas con negras en la misma estructura. El rey blanco está en c2. Pisa su casilla pareja.',
        ),
        moves: uci(LASKER_DEFEND, 'Kb8'),
        why: l(
          'c2 pairs with b8. Now whatever White does, Black answers with the matching square and White’s king never gets to b5 with Black to move. ...Kb7? or ...Ka8? miss the partner and White walks in.',
          'c2 hace pareja con b8. Ahora haga lo que haga el blanco, el negro responde con la casilla pareja y el rey blanco nunca llega a b5 con turno negro. ¿...Rb7? o ¿...Ra8? fallan la pareja y el blanco entra.',
        ),
        arrows: arrows('key', 'a7b8'),
        marks: marks('key', 'b8 c2'),
      },
      {
        kind: 'puzzle',
        fen: OUTSIDE_STOP_FIRST,
        text: l(
          'White to move. You have the outside passer on a4, but Black has a passer too. First things first.',
          'Juegan las blancas. Tienes el pasado alejado en a4, pero las negras también tienen uno. Lo primero es lo primero.',
        ),
        moves: uci(OUTSIDE_STOP_FIRST, 'Ke4'),
        why: l(
          'Ke4 blockades the e-pawn; now the a-pawn is free to run and Black’s king must chase it. The greedy Kxg6?? loses: ...e4 and the black pawn queens first, because your king is outside its square.',
          'Re4 bloquea el peón e; ahora el peón a puede correr y el rey negro debe perseguirlo. La codiciosa ¿¿Rxg6?? pierde: ...e4 y el peón negro corona primero, porque tu rey está fuera de su cuadrado.',
        ),
        arrows: [...arrows('key', 'f5e4'), ...arrows('route', 'a4a8')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: OUTSIDE_DECOY,
        text: l(
          'White to move. Black’s king is already near your a-pawn. Use the time it spends taking it.',
          'Juegan las blancas. El rey negro ya está cerca de tu peón a. Aprovecha el tiempo que gasta en comerlo.',
        ),
        moves: uci(OUTSIDE_DECOY, 'Kd4 f6 Kd5 Kxa5 Ke6'),
        why: l(
          'Your king heads for the kingside at once while the a5 pawn still costs Black a move to take. After ...Kxa5 Black’s king is on the edge, four files from the action, and Ke6 wins f6, g6 and h5. a6? throws the decoy away a move earlier and only draws.',
          'Tu rey va de inmediato al flanco de rey mientras el peón de a5 aún le cuesta una jugada al negro. Tras ...Rxa5 el rey negro está en el borde, a cuatro columnas de la acción, y Re6 gana f6, g6 y h5. ¿a6? regala el señuelo una jugada antes y solo empata.',
        ),
        arrows: arrows('route', 'c3d4 d4d5 d5e6'),
        marks: marks('weak', 'f6 g6 h5'),
      },
      {
        kind: 'quiz',
        fen: LASKER,
        text: l(
          'Why does 1.Kb1 win here while 1.Kb2 only draws?',
          '¿Por qué aquí 1.Rb1 gana y 1.Rb2 solo empata?',
        ),
        options: [
          l('After Kb1 Black cannot reach a partner square in one move', 'Tras Rb1 las negras no alcanzan una casilla pareja en una jugada'),
          l('Kb1 attacks the a5 pawn one move sooner than Kb2 would', 'Rb1 ataca el peón de a5 una jugada antes de lo que lo haría Rb2'),
          l('Kb2 blocks the route White’s king needs to reach b5', 'Rb2 tapa la ruta que el rey blanco necesita para llegar a b5'),
        ],
        answer: 0,
        why: l(
          'b1 pairs with a7 or c7; Black is on a7 but must move, and c7 is two steps away. b2 pairs with a8 or c8, and ...Ka8 reaches one at once. Neither move attacks anything yet: it is all about partner squares and who is to move.',
          'b1 hace pareja con a7 o c7; el negro está en a7 pero debe mover, y c7 está a dos pasos. b2 hace pareja con a8 o c8, y ...Ra8 llega enseguida. Ninguna de las dos ataca nada todavía: todo depende de las parejas y del turno.',
        ),
        marks: marks('key', 'a7 c7 a8 c8'),
      },
      {
        kind: 'quiz',
        fen: OUTSIDE_IDEA,
        text: l(
          'Material is level. Why is White winning?',
          'El material está igualado. ¿Por qué ganan las blancas?',
        ),
        options: [
          l('The a-pawn pulls Black’s king away from the kingside', 'El peón a aleja al rey negro del flanco de rey'),
          l('The a-pawn will queen, since no piece can catch it', 'El peón a coronará, porque nadie puede alcanzarlo'),
          l('White’s kingside pawns are further up the board', 'Los peones blancos del flanco de rey están más avanzados'),
        ],
        answer: 0,
        why: l(
          'Black’s king can catch the a-pawn, but it pays with time and distance: after taking on a-file it stands miles from f7, g6 and h5. White’s king is already there and eats them. That is the outside passer: a decoy, not a runner.',
          'El rey negro puede alcanzar el peón a, pero lo paga con tiempo y distancia: tras comer en la columna a queda lejísimos de f7, g6 y h5. El rey blanco ya está allí y se los come. Eso es el pasado alejado: un señuelo, no un corredor.',
        ),
        arrows: arrows('route', 'a4a6'),
        marks: marks('weak', 'f7 g6 h5'),
      },
      {
        kind: 'practice',
        fen: OUTSIDE_PRACTICE,
        text: l(
          'Now against the engine. In order: centralise your king, push the a-pawn to drag Black’s king to the queenside, march your king to g5 and take the kingside pawns, then queen.',
          'Ahora contra el motor. En orden: centraliza tu rey, empuja el peón a para arrastrar al rey negro al flanco de dama, marcha con tu rey a g5, come los peones del flanco de rey y corona.',
        ),
        goal: 'promote',
      },
    ],
  },
  {
    id: 'endgame-theory-breakthroughs',
    category: 'endgames',
    title: l('Breakthroughs and pawn races', 'Rupturas y carreras de peones'),
    intro: l(
      'Pawn endings are decided by counting. Three pawns facing three can tear a hole with a sacrifice, a king can chase two goals with one diagonal walk, and in a race the first new queen may swallow the second.',
      'Los finales de peones se deciden contando. Tres peones contra tres pueden abrir brecha con un sacrificio, un rey puede perseguir dos objetivos con una sola marcha en diagonal, y en una carrera la primera dama nueva puede tragarse a la segunda.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BREAKTHROUGH,
        text: l(
          'Three against three, face to face, kings far away. The middle pawn goes first: b6! If ...axb6, then c6! and the a-pawn runs; if ...cxb6, then a6! and the c-pawn runs. Two black pawns cannot stop the last white one.',
          'Tres contra tres, frente a frente, con los reyes lejos. Primero va el peón central: ¡b6! Si ...axb6, entonces ¡c6! y corre el peón a; si ...cxb6, entonces ¡a6! y corre el peón c. Dos peones negros no pueden frenar al último blanco.',
        ),
        arrows: [...arrows('plan', 'b5b6'), ...arrows('route', 'c5c6 a5a6')],
        marks: marks('weak', 'a7 b7 c7'),
      },
      {
        kind: 'concept',
        fen: RETI,
        text: l(
          'Réti, 1921. White’s king seems hopeless: too far from the h-pawn, too far to help c6. But a king walking diagonally moves toward two places at once. Kg7, Kf6, Ke5 closes in on the h-pawn’s square and on c6 together.',
          'Réti, 1921. El rey blanco parece perdido: lejos del peón h y lejos para ayudar a c6. Pero un rey que camina en diagonal avanza hacia dos sitios a la vez. Rg7, Rf6, Re5 se acerca al cuadrado del peón h y a c6 al mismo tiempo.',
        ),
        arrows: [...arrows('route', 'h8g7 g7f6 f6e5'), ...arrows('threat', 'h5h1')],
        marks: marks('key', 'c6 h5'),
      },
      {
        kind: 'puzzle',
        fen: BREAKTHROUGH,
        text: l(
          'White to move. Break through and make a queen.',
          'Juegan las blancas. Rompe y haz dama.',
        ),
        moves: uci(BREAKTHROUGH, 'b6 axb6 c6 bxc6 a6'),
        why: l(
          'b6 first, then the pawn on the other side, and the third pawn has a free run to a8. Starting with a6? or c6? fails: Black recaptures with the b-pawn and his remaining pawns still block yours.',
          'Primero b6, luego el peón del otro lado, y el tercero tiene vía libre hasta a8. Empezar con ¿a6? o ¿c6? falla: el negro recaptura con el peón b y sus peones restantes siguen bloqueando los tuyos.',
        ),
        arrows: arrows('plan', 'b5b6 c5c6 a5a6'),
        marks: marks('key', 'a8'),
      },
      {
        kind: 'puzzle',
        fen: BREAKTHROUGH_BLACK,
        text: l(
          'You play Black. The same idea on the other wing: tear through to the first rank.',
          'Juegas con negras. La misma idea en el otro flanco: abre paso hasta la primera fila.',
        ),
        moves: uci(BREAKTHROUGH_BLACK, 'g3 fxg3 h3 gxh3 f3'),
        why: l(
          '...g3 first, the middle pawn. After fxg3, ...h3! and gxh3 leaves the f-pawn unstoppable; after hxg3, ...f3! does the same on the other side. White’s king on b1 is far outside the square.',
          'Primero ...g3, el peón central. Tras fxg3, ¡...h3! y gxh3 deja imparable al peón f; tras hxg3, ¡...f3! hace lo mismo por el otro lado. El rey blanco en b1 está muy lejos del cuadrado.',
        ),
        arrows: arrows('plan', 'g4g3 h4h3 f4f3'),
        marks: marks('key', 'f1'),
      },
      {
        kind: 'puzzle',
        fen: RETI,
        text: l(
          'Réti’s study. White to move and draw. Walk the king toward both goals at once.',
          'El estudio de Réti. Juegan las blancas y hacen tablas. Lleva el rey hacia ambos objetivos a la vez.',
        ),
        moves: uci(RETI, 'Kg7 h4 Kf6 Kb6 Ke5'),
        why: l(
          'Each diagonal step gains on both tasks. After ...h4 Kf6, if Black takes on c6 the king is back inside the h-pawn’s square; if he runs with ...h3, Ke7 supports c7 and both sides queen. Chasing the h-pawn straight down the file (Kh7?) is one move too slow.',
          'Cada paso en diagonal gana terreno en las dos tareas. Tras ...h4 Rf6, si el negro come en c6, el rey vuelve a entrar en el cuadrado del peón h; si corre con ...h3, Re7 apoya c7 y ambos coronan. Perseguir el peón h por la columna (¿Rh7?) llega una jugada tarde.',
        ),
        arrows: arrows('route', 'h8g7 g7f6 f6e5'),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: RACE_SKEWER,
        text: l(
          'White to move. Both pawns run. Count, and look at what your new queen will see.',
          'Juegan las blancas. Los dos peones corren. Cuenta, y mira qué verá tu nueva dama.',
        ),
        moves: uci(RACE_SKEWER, 'h7 a2 h8=Q a1=Q Qxa1'),
        why: l(
          'You queen first, on h8, and from there the long diagonal points straight at a1. When Black promotes, the new queen is taken at once. In a race, count the moves and then check what the first queen controls.',
          'Coronas primero, en h8, y desde ahí la gran diagonal apunta directamente a a1. Cuando el negro corona, la nueva dama cae enseguida. En una carrera, cuenta las jugadas y luego mira qué controla la primera dama.',
        ),
        arrows: arrows('threat', 'h8a1'),
        marks: marks('key', 'a1'),
      },
      {
        kind: 'quiz',
        fen: BREAKTHROUGH,
        text: l(
          'Why must the breakthrough start with the middle pawn, b6?',
          '¿Por qué la ruptura debe empezar con el peón central, b6?',
        ),
        options: [
          l('Whichever pawn takes it, a wing pawn is left without a guard', 'Lo coma el peón que lo coma, un peón del flanco queda sin guardia'),
          l('The b-pawn is the most advanced, so it queens the soonest', 'El peón b es el más avanzado, así que corona antes'),
          l('It keeps the black king from approaching the queenside', 'Impide que el rey negro se acerque al flanco de dama'),
        ],
        answer: 0,
        why: l(
          'All three white pawns stand on the fifth rank, so none is ahead. b6 attacks a7 and c7 at once; whichever captures, the white pawn on that side then goes forward and only one black pawn is left to stop two.',
          'Los tres peones blancos están en la quinta fila, ninguno va por delante. b6 ataca a7 y c7 a la vez; capture el que capture, el peón blanco de ese lado avanza y solo queda un peón negro para frenar a dos.',
        ),
        arrows: arrows('threat', 'b6a7 b6c7'),
      },
      {
        kind: 'quiz',
        fen: RETI,
        text: l(
          'What makes Kg7 better than Kh7 in Réti’s study?',
          '¿Qué hace que Rg7 sea mejor que Rh7 en el estudio de Réti?',
        ),
        options: [
          l('A diagonal step nears the h-pawn and c6 at once', 'Un paso en diagonal se acerca al peón h y a c6 a la vez'),
          l('Kg7 takes the opposition against the black king on a6', 'Rg7 toma la oposición contra el rey negro en a6'),
          l('Kg7 guards the h-pawn’s queening square h1 directly', 'Rg7 vigila directamente la casilla de coronación h1'),
        ],
        answer: 0,
        why: l(
          'On a board a diagonal king move covers a file and a rank at once, so it costs nothing to approach two targets together. Kh7 only chases the h-pawn, which is already out of reach, and does nothing for c6.',
          'En el tablero un paso de rey en diagonal avanza una columna y una fila a la vez, así que acercarse a dos objetivos no cuesta nada. Rh7 solo persigue al peón h, que ya está fuera de alcance, y no ayuda a c6.',
        ),
        arrows: arrows('route', 'h8g7 g7f6'),
      },
      {
        kind: 'practice',
        fen: RETI,
        text: l(
          'Hold Réti’s draw against the engine. In order: walk the king down the diagonal Kg7–Kf6–Ke5; if Black takes c6, catch the h-pawn; if he runs, support your own pawn and queen too.',
          'Aguanta las tablas de Réti contra el motor. En orden: baja el rey por la diagonal Rg7–Rf6–Re5; si el negro come c6, atrapa el peón h; si corre, apoya tu peón y corona tú también.',
        ),
        goal: 'draw',
        hold: 6,
      },
    ],
  },
  {
    id: 'endgame-theory-rook-cutoff-activity',
    category: 'endgames',
    drill: 'cutoff',
    title: l('Rook endings: cut off the king', 'Finales de torre: cortar al rey'),
    intro: l(
      'A rook is a fence. It can close a whole rank or file in front of the enemy king while your own king walks with the pawn. And in rook endings activity comes first: a passive rook that only blockades is often a lost piece already.',
      'Una torre es una valla. Puede cerrar una fila o columna entera delante del rey rival mientras tu rey avanza con el peón. Y en los finales de torre la actividad manda: una torre pasiva que solo bloquea muchas veces ya está perdida.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PERFECT_CUT,
        text: l(
          'A perfect cut. The rook on c5 closes the fifth rank and the b4 pawn protects it, so Black’s king on d4 cannot cross toward the pawn. White’s king and pawn advance behind the fence; the defender can only watch.',
          'Corte perfecto. La torre de c5 cierra la quinta fila y el peón de b4 la protege, así que el rey negro de d4 no puede cruzar hacia el peón. El rey y el peón blancos avanzan detrás de la valla; el defensor solo puede mirar.',
        ),
        arrows: [...arrows('key', 'c5d5 c5e5 c5f5'), ...arrows('route', 'b4b5 b5b6')],
        marks: [...marks('key', 'c5 d5 e5'), ...marks('weak', 'b4')],
      },
      {
        kind: 'concept',
        fen: ACTIVE_PASSIVE,
        text: l(
          'Activity before material. White’s rook stands behind the passed pawn: every step of the a-pawn gives it more room. Black’s rook on a8 is in front of the pawn and will have to sit passively on a7. In rook endings, that difference is often worth a pawn.',
          'La actividad antes que el material. La torre blanca está detrás del peón pasado: cada paso del peón a le da más espacio. La torre negra de a8 está delante del peón y tendrá que quedarse pasiva en a7. En los finales de torre, esa diferencia suele valer un peón.',
        ),
        arrows: [...arrows('route', 'a5a6 a6a7 a7a8'), ...arrows('plan', 'g1f1 f1e2 e2d3')],
        marks: [...marks('key', 'a1 a5'), ...marks('weak', 'a8')],
      },
      {
        kind: 'puzzle',
        fen: PERFECT_CUT,
        text: l(
          'White to move. Lift the fence one rank without letting Black’s king through.',
          'Juegan las blancas. Levanta la valla una fila sin dejar pasar al rey negro.',
        ),
        moves: uci(PERFECT_CUT, 'Rc6 Rb8 Ra6 Kd5 Ka4'),
        why: l(
          'Rc6 keeps the black king below the sixth rank and prepares b5. The rook then slides to a6, out of the way, and Ka4 starts escorting the pawn. Grabbing space with b5? at once drops the fence: Black’s king crosses and the ending slips toward a draw.',
          'Tc6 mantiene al rey negro por debajo de la sexta fila y prepara b5. Luego la torre se desliza a a6, fuera del camino, y Ra4 empieza a escoltar al peón. Ganar espacio con ¿b5? de inmediato rompe la valla: el rey negro cruza y el final se acerca a las tablas.',
        ),
        arrows: arrows('route', 'c5c6 c6a6 b3a4'),
        marks: marks('key', 'c6 a6'),
      },
      {
        kind: 'puzzle',
        fen: RULE_OF_FIVE,
        text: l(
          'White to move. The black king is cut off on h5. Bring your king up on the free side of the pawn.',
          'Juegan las blancas. El rey negro está cortado en h5. Sube tu rey por el lado libre del peón.',
        ),
        moves: uci(RULE_OF_FIVE, 'Kc4 Rc8+ Kb5 Rd8 Kc5'),
        why: l(
          'The pawn is on its fourth rank and Black’s king is cut off by two files: four plus two is more than five, the winning rule of five. White’s king uses the b- and c-files because Black’s rook can only check from the front. Rf8? abandons the cut and lets the black king walk back.',
          'El peón está en su cuarta fila y el rey negro está cortado por dos columnas: cuatro más dos es más que cinco, la regla ganadora del cinco. El rey blanco usa las columnas b y c porque la torre negra solo puede dar jaques frontales. ¿Tf8? abandona el corte y deja volver al rey negro.',
        ),
        arrows: arrows('route', 'd3c4 c4b5 b5c5'),
        marks: marks('key', 'f1 h5'),
      },
      {
        kind: 'puzzle',
        fen: CAPABLANCA_ROOK,
        text: l(
          'Capablanca’s position. White to move: Black’s rook is not ready to check from the front. Start the winning setup.',
          'La posición de Capablanca. Juegan las blancas: la torre negra no está lista para dar jaques frontales. Empieza la formación ganadora.',
        ),
        moves: uci(CAPABLANCA_ROOK, 'Rd1 Rh8 f4 Re8+ Kf3'),
        why: l(
          'Rd1 clears the second rank and keeps the black king honest. After ...Rh8 the rook is finally on a checking file, but it is too late: f4 reaches the fourth rank and White’s king uses the pawn as shelter while walking forward. Defending passively with Re2? gives Black time to organise the checks.',
          'Td1 despeja la segunda fila y controla al rey negro. Tras ...Th8 la torre por fin está en una columna de jaques, pero es tarde: f4 llega a la cuarta y el rey blanco usa el peón como refugio mientras avanza. Defender pasivamente con ¿Te2? da tiempo a las negras para organizar los jaques.',
        ),
        arrows: [...arrows('key', 'd2d1 f2f4'), ...arrows('route', 'e3f3 f3g4')],
        marks: marks('key', 'd1 f4'),
      },
      {
        kind: 'puzzle',
        fen: ACTIVE_PASSIVE,
        text: l(
          'White to move. Use the active rook behind the passed pawn and start the winning plan.',
          'Juegan las blancas. Usa la torre activa detrás del peón pasado y empieza el plan ganador.',
        ),
        moves: uci(ACTIVE_PASSIVE, 'a6 Ra7 Kf1 Kf8 Ke2'),
        why: l(
          'a6 forces Black’s rook onto the passive a7 square. Only then does White’s king walk to the centre; there is no need to defend the a-pawn because the rook behind it supports every step. Ra2? or f3? waste time and let Black’s king come closer before the pawn is advanced.',
          'a6 obliga a la torre negra a quedarse pasiva en a7. Solo entonces el rey blanco camina al centro; no hace falta defender el peón a porque la torre detrás apoya cada paso. ¿Ta2? o ¿f3? pierden tiempo y dejan acercarse al rey negro antes de avanzar el peón.',
        ),
        arrows: [...arrows('route', 'a5a6 a6a7'), ...arrows('route', 'g1f1 f1e2')],
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'quiz',
        fen: RULE_OF_FIVE,
        text: l(
          'Why does the rule of five say White is winning here?',
          '¿Por qué dice la regla del cinco que las blancas ganan aquí?',
        ),
        options: [
          l('The pawn is on rank four and the king is cut by two files', 'El peón está en la cuarta fila y el rey está cortado por dos columnas'),
          l('The white rook attacks the black rook, so White wins material', 'La torre blanca ataca a la torre negra, así que las blancas ganan material'),
          l('Any extra pawn in a rook ending is already a forced win', 'Cualquier peón de más en un final de torres ya es una victoria forzada'),
        ],
        answer: 0,
        why: l(
          'Add the pawn’s rank to the number of files by which the defending king is cut off: 4 + 2 = 6. Once the sum passes five, the attacking king has time to advance with the pawn. Rooks and material have nothing to do with the count.',
          'Suma la fila del peón al número de columnas por las que está cortado el rey defensor: 4 + 2 = 6. Cuando la suma pasa de cinco, el rey atacante tiene tiempo de avanzar con el peón. Las torres y el material no entran en la cuenta.',
        ),
        marks: marks('key', 'd4 f1 h5'),
      },
      {
        kind: 'quiz',
        fen: after('a6 Ra7', ACTIVE_PASSIVE),
        text: l(
          'What makes Black’s rook on a7 passive?',
          '¿Qué hace pasiva a la torre negra de a7?',
        ),
        options: [
          l('It must guard a8 while White’s king is free to invade', 'Debe vigilar a8 mientras el rey blanco queda libre para invadir'),
          l('It is attacked by the a6 pawn and must move again', 'Está atacada por el peón de a6 y debe moverse otra vez'),
          l('It cannot move along the seventh rank because of the king', 'No puede moverse por la séptima fila por culpa del rey'),
        ],
        answer: 0,
        why: l(
          'The rook is tied to stopping a7-a8. It cannot leave the a-file for long, so Black has only king moves while White improves everything. A rook guarding a passed pawn from the front is passive; a rook supporting one from behind is active.',
          'La torre está atada a impedir a7-a8. No puede dejar la columna a mucho tiempo, así que las negras solo mueven el rey mientras las blancas lo mejoran todo. Una torre que vigila un peón pasado desde delante es pasiva; una que lo apoya desde detrás es activa.',
        ),
        arrows: arrows('threat', 'a7a8'),
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'practice',
        fen: ACTIVE_PASSIVE,
        text: l(
          'Convert it against the engine. In order: push the a-pawn, keep Black’s rook passive on a7, bring your king through the centre, win the kingside pawns, and promote.',
          'Conviértelo contra el motor. En orden: empuja el peón a, mantén pasiva a la torre negra en a7, lleva tu rey por el centro, gana los peones del flanco de rey y corona.',
        ),
        goal: 'promote',
      },
    ],
  },
  {
    id: 'endgame-theory-rook-defences',
    category: 'endgames',
    drill: 'vancura',
    title: l('Rook endings: short side and Vancura', 'Finales de torre: lado corto y Vancura'),
    intro: l(
      'When your king cannot stand in front of the enemy pawn, all is not lost. Put it on the short side, keep your rook far away on the long side, and check from the side. Against a rook pawn the Vancura setup adds a second drawing net.',
      'Cuando tu rey no puede plantarse delante del peón rival, no todo está perdido. Colócalo en el lado corto, mantén tu torre lejos en el lado largo y da jaques laterales. Contra un peón de torre, el esquema de Vancura añade una segunda red de tablas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SHORT_SIDE,
        text: l(
          'The e-pawn splits the board: a–d is the long side, f–h the short side. Black’s king stands on the short side, g7, while the rook waits far away on a2. The distance matters: White’s king cannot both approach the rook and protect e7.',
          'El peón e divide el tablero: a–d es el lado largo y f–h el corto. El rey negro está en el lado corto, g7, mientras la torre espera lejos en a2. La distancia importa: el rey blanco no puede acercarse a la torre y proteger e7 a la vez.',
        ),
        arrows: [...arrows('route', 'a2a8 a8a7 a7a6'), ...arrows('threat', 'e8d7 e8e7')],
        marks: [...marks('key', 'g7 a2'), ...marks('weak', 'e7')],
      },
      {
        kind: 'concept',
        fen: VANCURA,
        text: l(
          'Vancura’s net against a rook pawn. Black’s rook attacks a6 sideways from f6 and is ready to check the white king from the side. If the pawn steps to a7, the rook slips behind it. Black’s king stays near h7, far from the action but out of the way.',
          'La red de Vancura contra un peón de torre. La torre negra ataca a6 lateralmente desde f6 y está lista para dar jaques laterales al rey blanco. Si el peón llega a a7, la torre se cuela detrás. El rey negro permanece cerca de h7, lejos pero sin estorbar.',
        ),
        arrows: [...arrows('key', 'f6a6'), ...arrows('route', 'f6a6 a6a1'), ...arrows('threat', 'c4b5')],
        marks: [...marks('key', 'f6 h7'), ...marks('weak', 'a6')],
      },
      {
        kind: 'puzzle',
        fen: SHORT_SIDE,
        text: l(
          'You play Black. Only one move holds. Use your rook’s checking distance.',
          'Juegas con negras. Solo una jugada salva. Usa la distancia de jaques de tu torre.',
        ),
        moves: uci(SHORT_SIDE, 'Ra8+ Kd7 Ra7+ Kd6 Ra6+'),
        why: l(
          '...Ra8+ starts the side checks. The rook is four files from the e-pawn, so when White’s king walks toward it, it walks away from the pawn; then the rook returns and wins e7. ...Ra1? looks active but leaves the checks too close and loses.',
          '...Ta8+ inicia los jaques laterales. La torre está a cuatro columnas del peón e, así que cuando el rey blanco se le acerca se aleja del peón; entonces la torre vuelve y gana e7. ¿...Ta1? parece activa pero deja los jaques demasiado cerca y pierde.',
        ),
        arrows: arrows('key', 'a2a8 a8a7 a7a6'),
        marks: marks('key', 'a8'),
      },
      {
        kind: 'puzzle',
        fen: SHORT_SIDE_PAWN5,
        text: l(
          'You play Black. White’s king just reached f6. Choose the correct side for your king, then keep the rook active.',
          'Juegas con negras. El rey blanco acaba de llegar a f6. Elige el lado correcto para tu rey y mantén activa la torre.',
        ),
        moves: uci(SHORT_SIDE_PAWN5, 'Kg8 Ra8+ Kh7 Rf8 Ra1'),
        why: l(
          '...Kg8! goes to the short side. After the check ...Kh7 steps out of the corner’s mating net, and ...Ra1! sends the rook far to the long side for lateral checks. ...Ke8? is the long-side blunder: the rook has no room to check and White reaches Lucena.',
          '¡...Rg8! va al lado corto. Tras el jaque, ...Rh7 sale de la red de mate de la esquina, y ¡...Ta1! manda la torre lejos al lado largo para los jaques laterales. ¿...Re8? es el error del lado largo: la torre no tiene espacio para jaquear y las blancas llegan a Lucena.',
        ),
        arrows: [...arrows('key', 'f8g8 g8h7'), ...arrows('route', 'f1a1')],
        marks: marks('key', 'g8 h7 a1'),
      },
      {
        kind: 'puzzle',
        fen: VANCURA_KB5,
        text: l(
          'Vancura, you play Black. White’s king has come out to b5. Keep the sideways attack alive.',
          'Vancura, juegas con negras. El rey blanco ha salido a b5. Mantén viva la presión lateral.',
        ),
        moves: uci(VANCURA_KB5, 'Rf5+ Kc6 Rf6+ Kd5 Rf5+'),
        why: l(
          '...Rf5+! checks without giving up the sixth-rank attack on a6. After the king steps up, ...Rf6+ returns to f6: the key square that both attacks the pawn sideways and keeps checking distance. Taking a6? is impossible while White’s rook protects it from a8.',
          '¡...Tf5+! da jaque sin soltar el ataque de la sexta fila sobre a6. Cuando el rey sube, ¡...Tf6+! vuelve a f6: la casilla clave que ataca el peón lateralmente y conserva la distancia de jaques. ¿Comer en a6? es imposible mientras la torre blanca lo protege desde a8.',
        ),
        arrows: arrows('key', 'f6f5 f5f6'),
        marks: marks('key', 'f6 a6'),
      },
      {
        kind: 'puzzle',
        fen: VANCURA_A7,
        text: l(
          'You play Black. The pawn has reached a7. Change the rook’s job at once.',
          'Juegas con negras. El peón ha llegado a a7. Cambia el trabajo de la torre enseguida.',
        ),
        moves: uci(VANCURA_A7, 'Ra6 Kb5 Ra1 Kb6 Rb1+'),
        why: l(
          '...Ra6! puts the rook directly behind the pawn. Then ...Ra1 waits far away, and when White’s king touches the pawn, ...Rb1+ starts the checks from behind. Staying on the f-file loses the thread: a8=Q follows.',
          '¡...Ta6! coloca la torre directamente detrás del peón. Luego ...Ta1 espera lejos, y cuando el rey blanco toca el peón, ¡...Tb1+! empieza los jaques desde atrás. Seguir en la columna f pierde el hilo: llega a8=D.',
        ),
        arrows: [...arrows('key', 'f6a6 a6a1'), ...arrows('route', 'a1b1')],
        marks: marks('key', 'a6 a1'),
      },
      {
        kind: 'quiz',
        fen: SHORT_SIDE,
        text: l(
          'Why must Black’s king choose the short side in this defence?',
          '¿Por qué el rey negro debe elegir el lado corto en esta defensa?',
        ),
        options: [
          l('So the rook keeps room to check from the long side', 'Para que la torre conserve espacio para jaquear desde el lado largo'),
          l('Because the short side is closer to the white pawn', 'Porque el lado corto está más cerca del peón blanco'),
          l('Because the king is safer from every rook check there', 'Porque allí el rey está a salvo de todos los jaques de torre'),
        ],
        answer: 0,
        why: l(
          'The king is not hiding; it is clearing the long side for its own rook. With the king on g7, the a-file is open for checks. On the long side the king would stand in the rook’s way and White would win as in Lucena.',
          'El rey no se esconde; despeja el lado largo para su propia torre. Con el rey en g7, la columna a queda abierta para los jaques. En el lado largo el rey taparía a su torre y las blancas ganarían como en Lucena.',
        ),
        arrows: arrows('route', 'a2a8'),
        marks: marks('key', 'g7'),
      },
      {
        kind: 'quiz',
        fen: VANCURA,
        text: l(
          'What is the double job of Black’s rook on f6 in the Vancura position?',
          '¿Cuál es el doble trabajo de la torre negra en f6 en la posición de Vancura?',
        ),
        options: [
          l('It attacks a6 sideways and keeps checking distance', 'Ataca a6 lateralmente y conserva la distancia de jaques'),
          l('It protects the black king and blocks the a8 rook', 'Protege al rey negro y bloquea a la torre de a8'),
          l('It waits to sacrifice itself for the pawn on a6', 'Espera para sacrificarse por el peón de a6'),
        ],
        answer: 0,
        why: l(
          'From f6 the rook pins the a6 pawn to the sixth rank without touching it, and the same file gives it room to check White’s king. If the pawn reaches a7, that job is over and the rook goes behind the pawn instead.',
          'Desde f6 la torre clava el peón de a6 en la sexta fila sin tocarlo, y la misma columna le da espacio para jaquear al rey blanco. Si el peón llega a a7, ese trabajo termina y la torre se coloca detrás del peón.',
        ),
        arrows: arrows('key', 'f6a6'),
        marks: marks('key', 'f6'),
      },
      {
        kind: 'practice',
        fen: VANCURA_KB5,
        text: l(
          'Hold Vancura against the engine. In order: check from the side, return to f6, keep sideways contact with the a-pawn, and drop behind it the moment it reaches a7.',
          'Aguanta Vancura contra el motor. En orden: da jaques laterales, vuelve a f6, mantén la presión lateral sobre el peón a y colócate detrás en cuanto llegue a a7.',
        ),
        goal: 'draw',
        hold: 8,
      },
    ],
  },
  {
    id: 'endgame-theory-tarrasch-rule',
    category: 'endgames',
    title: l('Tarrasch’s rule: rooks behind passers', 'La regla de Tarrasch: torres detrás de los pasados'),
    intro: l(
      'Tarrasch’s rule is simple: put your rook behind a passed pawn — behind yours and behind theirs. Behind your own passer it pushes with it; behind an enemy passer it attacks it without ever being chained in front of it.',
      'La regla de Tarrasch es simple: pon tu torre detrás de un peón pasado, detrás del tuyo y detrás del suyo. Detrás de tu propio pasado empuja con él; detrás de un pasado enemigo lo ataca sin quedar encadenada delante.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: TARRASCH,
        text: l(
          'White’s a4 pawn is passed. Ra3! puts the rook behind it: every later a5, a6 and a7 step is already supported, and the rook’s file opens as the pawn climbs. In this exact position it is the only move that keeps the win.',
          'El peón de a4 está pasado. ¡Ta3! coloca la torre detrás: cada paso posterior a5, a6 y a7 ya está apoyado, y la columna de la torre se abre mientras el peón sube. En esta posición exacta es la única jugada que mantiene la victoria.',
        ),
        arrows: [...arrows('key', 'c3a3'), ...arrows('route', 'a4a5 a5a6 a6a7')],
        marks: marks('key', 'a3 a4'),
      },
      {
        kind: 'concept',
        fen: ACTIVE_BEHIND,
        text: l(
          'The same rule in defence. Black’s rook on a2 stands behind White’s a4 pawn: it attacks the pawn, can check the white king from behind, and may win the g2 pawn. A rook parked in front on a5 would only blockade and would have no moves.',
          'La misma regla en defensa. La torre negra de a2 está detrás del peón blanco de a4: ataca el peón, puede dar jaques al rey blanco por detrás y puede ganar el peón de g2. Una torre aparcada delante, en a5, solo bloquearía y no tendría movimientos.',
        ),
        arrows: [...arrows('key', 'a2a4'), ...arrows('threat', 'a2g2')],
        marks: [...marks('key', 'a2'), ...marks('weak', 'a4 g2')],
      },
      {
        kind: 'puzzle',
        fen: TARRASCH,
        text: l(
          'White to move. Find Tarrasch’s square and then start the pawn up the board.',
          'Juegan las blancas. Encuentra la casilla de Tarrasch y luego empieza a subir el peón.',
        ),
        moves: uci(TARRASCH, 'Ra3 Ra8 a5 Ra6 Kf3'),
        why: l(
          'Ra3! is the aggressive rook move. After ...Ra8 Black is chained to the front of the pawn, while a5 is protected from behind. Then the white king joins. a5? first lets the rook become active with checks, and any passive rook move lets Black blockade comfortably.',
          '¡Ta3! es la jugada agresiva de torre. Tras ...Ta8 las negras quedan encadenadas delante del peón, mientras a5 queda protegido desde atrás. Luego entra el rey blanco. ¿a5? primero permite que la torre negra se active con jaques, y cualquier jugada pasiva de torre deja bloquear cómodamente.',
        ),
        arrows: [...arrows('key', 'c3a3 a4a5'), ...arrows('route', 'g2f3')],
        marks: marks('key', 'a3'),
      },
      {
        kind: 'puzzle',
        fen: TARRASCH_BLACK,
        text: l(
          'Now you play Black in the same position. Do not sit in front of the pawn. Get behind it.',
          'Ahora juegas con negras en la misma posición. No te sientes delante del peón. Ponte detrás.',
        ),
        moves: uci(TARRASCH_BLACK, 'Rd2+ Kf3 Ra2'),
        why: l(
          '...Rd2+! first uses a check to reach the second rank, then ...Ra2! attacks the a4 pawn from behind. The rook can also bite g2 and will check the white king if it walks up the board. ...Ra8? is the passive blockade Tarrasch warned about.',
          '¡...Td2+! primero usa un jaque para llegar a la segunda fila, y luego ¡...Ta2! ataca el peón de a4 desde detrás. La torre también puede morder g2 y dará jaques si el rey blanco sube. ¿...Ta8? es el bloqueo pasivo contra el que avisó Tarrasch.',
        ),
        arrows: arrows('key', 'd8d2 d2a2'),
        marks: marks('key', 'd2 a2'),
      },
      {
        kind: 'puzzle',
        fen: NIMZOWITSCH_ACTIVE,
        text: l(
          'Nimzowitsch’s example, Black to move. Refuse the passive defence of a5 and make your rook active.',
          'El ejemplo de Nimzowitsch, juegan las negras. Rechaza la defensa pasiva de a5 y activa tu torre.',
        ),
        moves: uci(NIMZOWITSCH_ACTIVE, 'Rb2 Rxa5 Ra2'),
        why: l(
          '...Rb2! abandons the a5 pawn but not the game. When White takes it, ...Ra2! puts the rook behind the new passed pawn on a4, with pressure on g2 and checks from behind. Defending passively means watching White improve king, pawn and rook one move at a time.',
          '¡...Tb2! abandona el peón de a5, pero no la partida. Cuando las blancas lo toman, ¡...Ta2! coloca la torre detrás del nuevo peón pasado de a4, con presión sobre g2 y jaques desde atrás. Defender pasivamente significa mirar cómo las blancas mejoran rey, peón y torre paso a paso.',
        ),
        arrows: arrows('key', 'b7b2 b2a2'),
        marks: marks('key', 'b2 a2'),
      },
      {
        kind: 'puzzle',
        fen: TARRASCH_BEHIND,
        text: l(
          'You play Black. The d7 pawn is one step from promotion. Put your rook in the correct checking post.',
          'Juegas con negras. El peón de d7 está a un paso de coronar. Pon tu torre en el puesto correcto.',
        ),
        moves: uci(TARRASCH_BEHIND, 'Rd1'),
        why: l(
          '...Rd1! goes behind the pawn. From there the rook attacks d7 every move and is ready for rear checks; White’s king cannot hide behind its own pawn. Frontal checks can sometimes draw too, but they are the exception that must be calculated — behind is the default.',
          '¡...Td1! se coloca detrás del peón. Desde ahí la torre ataca d7 en cada jugada y está lista para jaques traseros; el rey blanco no puede esconderse detrás de su propio peón. Los jaques frontales a veces también empatan, pero son la excepción que hay que calcular: detrás es la regla.',
        ),
        arrows: arrows('key', 'g1d1'),
        marks: marks('key', 'd1 d7'),
      },
      {
        kind: 'quiz',
        fen: TARRASCH,
        text: l(
          'Why is a rook stronger behind its own passed pawn than in front of it?',
          '¿Por qué una torre es más fuerte detrás de su propio peón pasado que delante?',
        ),
        options: [
          l('Every pawn advance supports the next one and opens the rook', 'Cada avance del peón apoya el siguiente y abre la torre'),
          l('The pawn shields the rook from every possible enemy check', 'El peón protege a la torre de todos los jaques enemigos'),
          l('The rook can then capture the enemy king more quickly', 'La torre puede entonces capturar antes al rey enemigo'),
        ],
        answer: 0,
        why: l(
          'Behind the pawn the rook protects every square of its march, so pushing the pawn increases both the pawn’s threat and the rook’s range. In front, the rook is fixed to the queening square and becomes a passive blockader itself.',
          'Detrás del peón, la torre protege cada casilla de su marcha, así que empujarlo aumenta tanto la amenaza del peón como el alcance de la torre. Delante, la torre queda fijada a la casilla de coronación y se vuelve ella misma una bloqueadora pasiva.',
        ),
        arrows: arrows('route', 'a3a8'),
        marks: marks('key', 'a3'),
      },
      {
        kind: 'quiz',
        fen: TARRASCH_BEHIND,
        text: l(
          'Tarrasch’s rule is a default, not a law. When may a rook stay in front of an enemy passer?',
          'La regla de Tarrasch es una guía, no una ley. ¿Cuándo puede quedarse una torre delante de un pasado enemigo?',
        ),
        options: [
          l('When frontal checks or a concrete tactic have been calculated', 'Cuando se han calculado jaques frontales o una táctica concreta'),
          l('Whenever the rook also attacks a pawn anywhere else', 'Siempre que la torre ataque además un peón en otra parte'),
          l('Only when the defending king already occupies the corner', 'Solo cuando el rey defensor ya ocupa la esquina'),
        ],
        answer: 0,
        why: l(
          'Frontal defence is a real method in some positions: the rook checks or offers itself because the resulting king-and-pawn ending is drawn. But it is concrete calculation, not the default. Without a reason, behind the passed pawn is the correct post.',
          'La defensa frontal es un método real en algunas posiciones: la torre da jaques o se ofrece porque el final de rey y peón resultante es de tablas. Pero es cálculo concreto, no la regla general. Sin una razón, el puesto correcto es detrás del pasado.',
        ),
        arrows: arrows('threat', 'd1d7'),
        marks: marks('key', 'd1'),
      },
      {
        kind: 'practice',
        fen: TARRASCH_PRACTICE,
        text: l(
          'Win it against the engine. In order: put the rook behind the a-pawn, push it as far as Black allows, bring your king across, deflect the black rook, and promote.',
          'Gánalo contra el motor. En orden: pon la torre detrás del peón a, empújalo hasta donde permitan las negras, cruza con tu rey, desvía la torre negra y corona.',
        ),
        goal: 'promote',
      },
    ],
  },
  {
    id: 'endgame-theory-bishop-or-knight',
    category: 'endgames',
    title: l('Bishop or knight: choose by geometry', '¿Alfil o caballo? Decide por geometría'),
    intro: l(
      'The bishop-versus-knight verdict is written by the pawns. Spread them across both wings and the bishop’s long legs usually win. Put the fight on one narrow front and the knight’s jumps, blockades and tactical tricks come alive.',
      'El veredicto entre alfil y caballo lo escriben los peones. Espárcelos por ambos flancos y las piernas largas del alfil suelen ganar. Pon la lucha en un frente estrecho y los saltos, bloqueos y trucos tácticos del caballo cobran vida.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BISHOP_TWO_PASSERS,
        text: l(
          'Two passers on opposite wings are a nightmare for a knight. The bishop on c4 can support both a4 and h4 without moving, while the knight on h8 needs several tempi just to leave the corner. Distance is the bishop’s superpower.',
          'Dos pasados en flancos opuestos son una pesadilla para un caballo. El alfil de c4 puede apoyar a4 y h4 sin moverse, mientras el caballo de h8 necesita varios tiempos solo para salir de la esquina. La distancia es el superpoder del alfil.',
        ),
        arrows: [...arrows('route', 'a4a8 h4h8'), ...arrows('key', 'c4a6 c4h7')],
        marks: [...marks('key', 'a4 h4 c4'), ...marks('weak', 'h8')],
      },
      {
        kind: 'concept',
        fen: KNIGHT_BLOCKADE,
        text: l(
          'The knight’s answer is the blockade. A knight in front of a passed pawn does not become passive: it keeps all its jumps. If the blockade square is the colour the enemy bishop cannot control, the bishop cannot even chase it away.',
          'La respuesta del caballo es el bloqueo. Un caballo delante de un peón pasado no se vuelve pasivo: conserva todos sus saltos. Si la casilla de bloqueo es del color que el alfil rival no controla, el alfil ni siquiera puede expulsarlo.',
        ),
        arrows: arrows('key', 'e8d6'),
        marks: [...marks('key', 'd6'), ...marks('weak', 'd5')],
      },
      {
        kind: 'puzzle',
        fen: BISHOP_OUTSIDE,
        text: l(
          'White to move. The knight is badly placed on h6. Start the outside passer before it can come back.',
          'Juegan las blancas. El caballo está mal colocado en h6. Arranca el pasado exterior antes de que pueda volver.',
        ),
        moves: uci(BISHOP_OUTSIDE, 'a6 Nf7 a7 Nd6'),
        why: l(
          'a6 exploits the knight’s short legs. ...Nf7 and ...Nd6 are only just in time to see the pawn, but a7 leaves Black needing perfect defence while White’s bishop and king improve at leisure. Slow bishop moves give the knight the tempi it needs.',
          'a6 explota las piernas cortas del caballo. ...Cf7 y ...Cd6 apenas llegan a tiempo de ver el peón, pero a7 deja a las negras necesitando una defensa perfecta mientras el alfil y el rey blancos mejoran tranquilos. Las jugadas lentas de alfil regalan al caballo los tiempos que necesita.',
        ),
        arrows: arrows('route', 'a5a6 a6a7'),
        marks: marks('weak', 'h6'),
      },
      {
        kind: 'puzzle',
        fen: BISHOP_TWO_PASSERS,
        text: l(
          'White to move. Use the correct passer first and make the knight run across the whole board.',
          'Juegan las blancas. Usa primero el pasado correcto y obliga al caballo a cruzar todo el tablero.',
        ),
        moves: uci(BISHOP_TWO_PASSERS, 'a5 Ng6 a6'),
        why: l(
          'a5 is the accurate order. The knight must leave h8 and sprint toward the queenside; meanwhile the h-pawn remains a second threat on the other wing. h5 first lets Black’s king eliminate one passer before the knight has to commit.',
          'a5 es el orden preciso. El caballo debe salir de h8 y correr hacia el flanco de dama; mientras tanto, el peón h sigue siendo una segunda amenaza en el otro flanco. h5 primero permite al rey negro eliminar un pasado antes de que el caballo tenga que comprometerse.',
        ),
        arrows: [...arrows('route', 'a4a5 a5a6'), ...arrows('threat', 'h4h5')],
        marks: marks('key', 'a5 h4'),
      },
      {
        kind: 'puzzle',
        fen: KNIGHT_BLOCKADE,
        text: l(
          'You play Black. The king is far away, so the knight itself must stop the d-pawn.',
          'Juegas con negras. El rey está lejos, así que el propio caballo debe parar el peón d.',
        ),
        moves: uci(KNIGHT_BLOCKADE, 'Nd6+ Kd4 Kg7'),
        why: l(
          '...Nd6+! is the blockade. d6 is a dark square and White’s bishop is light-squared, so the bishop cannot attack the knight at all. The check buys a tempo and ...Kg7 brings the king into the defence. Knight moves that do not blockade let the pawn roll.',
          '¡...Cd6+! es el bloqueo. d6 es una casilla oscura y el alfil blanco es de casillas claras, así que el alfil no puede atacar en absoluto al caballo. El jaque gana un tiempo y ...Rg7 trae al rey a la defensa. Los movimientos de caballo que no bloquean dejan rodar al peón.',
        ),
        arrows: [...arrows('key', 'e8d6'), ...arrows('route', 'h8g7')],
        marks: marks('key', 'd6'),
      },
      {
        kind: 'puzzle',
        fen: KNIGHT_TRADE,
        text: l(
          'White to move. Transform the minor-piece ending into the simplest winning ending.',
          'Juegan las blancas. Transforma el final de piezas menores en el final ganador más simple.',
        ),
        moves: uci(KNIGHT_TRADE, 'Nxe6 Kxe6 a5'),
        why: l(
          'Nxe6! is not just a capture; it is a transformation. After Kxe6 the minor pieces vanish and White’s extra a-pawn decides the pawn endgame. When ahead in a knight-versus-bishop ending, always calculate the exchange into a pawn ending.',
          '¡Cxe6! no es solo una captura; es una transformación. Tras Rxe6 desaparecen las piezas menores y el peón a de más decide el final de peones. Cuando vas arriba en un final de caballo contra alfil, calcula siempre el cambio hacia un final de peones.',
        ),
        arrows: [...arrows('key', 'd4e6'), ...arrows('route', 'a4a5 a5a6')],
        marks: marks('key', 'e6 a4'),
      },
      {
        kind: 'quiz',
        fen: BISHOP_TWO_PASSERS,
        text: l(
          'Which feature most strongly favours the bishop here?',
          '¿Qué rasgo favorece más claramente al alfil aquí?',
        ),
        options: [
          l('Open lines and passed pawns on opposite wings', 'Líneas abiertas y peones pasados en flancos opuestos'),
          l('The knight begins in the corner and is worth less', 'El caballo empieza en la esquina y vale menos'),
          l('White’s bishop is light-squared, the best colour', 'El alfil blanco es de casillas claras, el mejor color'),
        ],
        answer: 0,
        why: l(
          'The bishop can influence both wings from one diagonal network. The knight has no such range: every journey to stop one passer leaves the other unsupervised. Corner placement makes Black’s problem worse, but the pawn geography is the verdict.',
          'El alfil puede influir en ambos flancos desde una sola red de diagonales. El caballo no tiene ese alcance: cada viaje para parar un pasado deja el otro sin vigilancia. La esquina empeora el problema negro, pero la geografía de peones es el veredicto.',
        ),
        marks: marks('key', 'a4 h4 c4'),
      },
      {
        kind: 'quiz',
        fen: after('Nd6+', KNIGHT_BLOCKADE),
        text: l(
          'Why is a knight often a better blockader than a bishop?',
          '¿Por qué un caballo suele ser mejor bloqueador que un alfil?',
        ),
        options: [
          l('It blocks without losing its jumps to either side', 'Bloquea sin perder sus saltos a ambos lados'),
          l('It cannot be captured by the enemy king at all', 'No puede ser capturado en absoluto por el rey enemigo'),
          l('It attacks both promotion squares of every passed pawn', 'Ataca las dos casillas de coronación de todo pasado'),
        ],
        answer: 0,
        why: l(
          'A blockading knight still controls squares in every direction and can jump away with tempo. A blockading bishop often becomes a wall ornament. The colour matters too: on a square the enemy bishop cannot control, the knight cannot even be challenged by it.',
          'Un caballo bloqueador sigue controlando casillas en todas direcciones y puede salir saltando con tempo. Un alfil bloqueador muchas veces se convierte en adorno de pared. El color también importa: en una casilla que el alfil rival no controla, este ni siquiera puede desafiar al caballo.',
        ),
        arrows: arrows('key', 'd6e8 d6f7 d6b7'),
        marks: marks('key', 'd6'),
      },
      {
        kind: 'practice',
        fen: KNIGHT_TRADE,
        text: l(
          'Convert it against the engine. In order: trade the minor pieces at the right moment, push the outside a-pawn, use your king actively, and promote.',
          'Conviértelo contra el motor. En orden: cambia las piezas menores en el momento correcto, empuja el peón exterior a, usa activamente tu rey y corona.',
        ),
        goal: 'promote',
      },
    ],
  },
  {
    id: 'endgame-theory-opposite-bishops',
    category: 'endgames',
    drill: 'opposite-bishops',
    title: l('Opposite bishops: the fortress', 'Alfiles de color opuesto: la fortaleza'),
    intro: l(
      'When the bishops sit on opposite colours, the board splits in two: one bishop can never touch the squares the other lives on. That is the best drawing weapon in chess — if the defender plants a fortress on his strong colour in time.',
      'Cuando los alfiles viven en colores opuestos, el tablero se parte en dos: un alfil nunca toca las casillas del otro. Es la mejor arma de tablas del ajedrez, si el defensor planta a tiempo una fortaleza en su color fuerte.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: OPB_FORTRESS,
        text: l(
          'Two connected passers against a bare bishop — and yet Black holds forever. His king takes a8, the light square his bishop can never cover, and his dark bishop guards b8, the square the pawns must pass. Between the two of them, every route to a queen is closed.',
          'Dos pasados conectados contra un alfil desnudo, y sin embargo las negras aguantan para siempre. Su rey toma a8, la casilla clara que su alfil no puede cubrir jamás, y su alfil oscuro guarda b8, la casilla por la que deben pasar los peones. Entre los dos, toda ruta hacia dama está cerrada.',
        ),
        arrows: [...arrows('key', 'd6c7 c7b8'), ...arrows('route', 'b5b6 b6b7 b7b8')],
        marks: [...marks('key', 'a8 b8'), ...marks('weak', 'a5 b5')],
      },
      {
        kind: 'concept',
        fen: OPB_CHAIN,
        text: l(
          'The chain that wins the draw. The bishop has stepped to a7, right in front of its own king on b8: the bishop protects the king, the king protects the bishop. White’s pawn on b7 is blocked, and no white piece can attack either square. This chain is the whole defence.',
          'La cadena que gana las tablas. El alfil se ha plantado en a7, justo delante de su propio rey en b8: el alfil protege al rey, el rey protege al alfil. El peón blanco de b7 está bloqueado y ninguna pieza blanca puede atacar ninguna de las dos casillas. Esta cadena es toda la defensa.',
        ),
        arrows: [...arrows('key', 'a7b8 b8a7'), ...arrows('route', 'b8b7')],
        marks: [...marks('key', 'a7 b8'), ...marks('weak', 'b7')],
      },
      {
        kind: 'puzzle',
        fen: OPB_RACE,
        text: l(
          'You play Black. The pawns are still on the fifth rank. Start the run to the drawing zone.',
          'Juegas con negras. Los peones siguen en la quinta fila. Empieza la carrera hacia la zona de tablas.',
        ),
        moves: uci(OPB_RACE, 'Kc8 a6 Kb8 a7 Ka8'),
        also: uci(OPB_RACE, 'Bc7+'),
        why: l(
          'The king must reach the corner zone before the pawns climb: ...Kc8! heads straight for b8 and a8. One move later and the pawns are on their sixth, and then the king arrives to find the chain already impossible. Waiting with the bishop also holds for now, but the king walk is the plan.',
          'El rey debe llegar a la zona de tablas antes de que los peones suban: ¡...Rc8! va directo hacia b8 y a8. Una jugada más tarde los peones estarían en la sexta, y el rey llegaría cuando la cadena ya sea imposible. Esperar con el alfil también aguanta por ahora, pero el plan es la marcha del rey.',
        ),
        arrows: arrows('route', 'd7c8 c8b8 b8a8'),
        marks: marks('key', 'a8 b8'),
      },
      {
        kind: 'puzzle',
        fen: OPB_KC6,
        text: l(
          'White’s king has reached c6 and eyes both pawns’ paths. Plant the bishop on the only square that matters.',
          'El rey blanco llegó a c6 y mira las rutas de los dos peones. Planta el alfil en la única casilla que importa.',
        ),
        moves: uci(OPB_KC6, 'Bb8'),
        also: ['d6f8', 'd6e7', 'd6h2', 'd6e5', 'd6f4'],
        why: l(
          '...Bb8! blockades the square the b-pawn needs. From b8 the bishop can still step to a7 and chain with the king, so both promotion squares stay covered. Waiting on the long diagonal also holds for the moment, but the blockade must be built before the pawn arrives on b6.',
          '¡...Tb8! bloquea la casilla que necesita el peón b. Desde b8 el alfil aún puede ir a a7 y encadenarse con el rey, así que las dos casillas de coronación siguen cubiertas. Esperar en la gran diagonal también aguanta de momento, pero el bloqueo hay que construirlo antes de que el peón llegue a b6.',
        ),
        arrows: arrows('key', 'd6b8'),
        marks: marks('key', 'b8'),
      },
      {
        kind: 'puzzle',
        fen: OPB_CHAIN,
        text: l(
          'The pawn has reached b6. Build the unbreakable chain.',
          'El peón ha llegado a b6. Construye la cadena invencible.',
        ),
        moves: uci(OPB_CHAIN, 'Ba7 b7+ Kb8'),
        also: ['b8f4', 'b8h2', 'b8g3', 'b8e5'],
        why: l(
          '...Ba7! steps in front of the king’s future square. After b7+ ...Kb8 the chain is complete: bishop protects king, king protects bishop, and White’s pawn is nailed to b7. ...Bd6? walks into the pawn: b7 comes with tempo and the blockade collapses.',
          '¡...Ta7! se planta delante de la futura casilla del rey. Tras b7+ ...Rb8 la cadena está completa: el alfil protege al rey, el rey protege al alfil, y el peón blanco queda clavado en b7. ¿...Td6? choca con el peón: b7 llega con tiempo y el bloqueo se derrumba.',
        ),
        arrows: [...arrows('key', 'b8a7 a7b8'), ...arrows('route', 'b6b7')],
        marks: marks('key', 'a7 b8'),
      },
      {
        kind: 'quiz',
        fen: OPB_FORTRESS,
        text: l(
          'Why can White never break this fortress, even with two passers?',
          '¿Por qué las blancas nunca pueden romper esta fortaleza, ni siquiera con dos pasados?',
        ),
        options: [
          l('King and bishop together cover both promotion colours', 'Rey y alfil cubren juntos los dos colores de coronación'),
          l('The pawns block each other and can never advance', 'Los peones se bloquean entre sí y nunca pueden avanzar'),
          l('The bishop would win a pawn for free on any advance', 'El alfil ganaría un peón gratis en cualquier avance'),
        ],
        answer: 0,
        why: l(
          'The pawns promote on a8 (light) and b8 (dark). Black’s king holds the light square, his bishop the dark one — and a bishop can never switch colour. Every route needs one of those two squares, so the fortress stands no matter how the pawns shuffle.',
          'Los peones coronan en a8 (clara) y b8 (oscura). El rey negro sostiene la clara y su alfil la oscura, y un alfil nunca cambia de color. Toda ruta pasa por una de esas dos casillas, así que la fortaleza aguante como se muevan los peones.',
        ),
        arrows: arrows('key', 'd6b8'),
        marks: marks('key', 'a8 b8'),
      },
      {
        kind: 'quiz',
        fen: OPB_RACE,
        text: l(
          'Your king is on d7, one step outside the drawing zone. What is the verdict?',
          'Tu rey está en d7, un paso fuera de la zona de tablas. ¿Cuál es el veredicto?',
        ),
        options: [
          l('Draw, but only if the king runs to the corner at once', 'Tablas, pero solo si el rey corre a la esquina de inmediato'),
          l('Lost: one step outside the zone is already too far', 'Perdido: un paso fuera de la zona ya es demasiado'),
          l('Draw: the bishop alone holds both pawns forever', 'Tablas: el alfil solo aguanta los dos peones para siempre'),
        ],
        answer: 0,
        why: l(
          'From d7 the king still makes it: ...Kc8, ...Kb8, ...Ka8 and the chain is up. From e7 it would already be too late — the pawns reach the sixth and the king arrives to find both promotion squares lost. The zone is small; run early.',
          'Desde d7 el rey aún llega: ...Rc8, ...Rb8, ...Ra8 y la cadena está montada. Desde e7 ya sería tarde: los peones alcanzan la sexta y el rey llega cuando las dos casillas de coronación están perdidas. La zona es pequeña; corre pronto.',
        ),
        arrows: arrows('route', 'd7c8 c8b8 b8a8'),
        marks: marks('key', 'a8 b8'),
      },
      {
        kind: 'practice',
        fen: OPB_PRACTICE,
        text: l(
          'Hold the fortress against the engine. In order: blockade b8 with the bishop, step to a7 when the pawn arrives on b6, complete the chain after b7+ ...Kb8, and never let both squares fall.',
          'Aguanta la fortaleza contra el motor. En orden: bloquea b8 con el alfil, ve a a7 cuando el peón llegue a b6, completa la cadena tras b7+ ...Rb8 y no dejes caer nunca las dos casillas.',
        ),
        goal: 'draw',
        hold: 8,
      },
    ],
  },
  {
    id: 'endgame-theory-wrong-bishop',
    category: 'endgames',
    drill: 'wrong-bishop',
    title: l('The wrong-coloured bishop', 'El alfil de color equivocado'),
    intro: l(
      'A rook pawn promotes on a corner square of one single colour. If your bishop cannot ever touch that colour, the pawn can never queen while the defending king sits in the corner — however much material you are ahead.',
      'Un peón de torre corona en una casilla de esquina de un único color. Si tu alfil no puede tocar jamás ese color, el peón nunca será dama mientras el rey defensor se siente en la esquina, por mucho material que tengas de ventaja.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: WB_RACE,
        text: l(
          'White has king, rook pawn and bishop — and cannot win. The pawn queens on a8, a light square. The bishop on f2 is dark-squared: it will never control a8, however it shuffles. The whole defence is one idea: keep the black king in the corner zone a8–b8–c8.',
          'Las blancas tienen rey, peón de torre y alfil, y no pueden ganar. El peón corona en a8, una casilla clara. El alfil de f2 es de casillas oscuras: nunca controlará a8, por mucho que se mueva. Toda la defensa es una idea: mantener al rey negro en la zona de esquina a8–b8–c8.',
        ),
        arrows: [...arrows('route', 'a5a6 a6a7 a7a8'), ...arrows('key', 'f2e3 e3d4 d4c5 c5b6')],
        marks: [...marks('key', 'a8 b8 c8'), ...marks('weak', 'a6')],
      },
      {
        kind: 'concept',
        fen: WB_A7,
        text: l(
          'The corner in full. The pawn has reached a7 and attacks b8, so the king hides on a8. Now look at the black king’s moves: b8 is covered by the pawn, b7 by White’s king, a7 is the pawn itself. If it is Black to move, that is not check — it is stalemate. The defender’s best friend.',
          'La esquina en todo su esplendor. El peón llegó a a7 y ataca b8, así que el rey se esconde en a8. Mira ahora los movimientos del rey negro: b8 lo cubre el peón, b7 el rey blanco, y a7 es el propio peón. Si le toca mover a las negras, eso no es jaque: es ahogado. El mejor amigo del defensor.',
        ),
        arrows: [...arrows('threat', 'a7b8'), ...arrows('key', 'b6b7 b6a7')],
        marks: [...marks('key', 'a8'), ...marks('weak', 'a7 b7 b8')],
      },
      {
        kind: 'puzzle',
        fen: WB_RACE,
        text: l(
          'You play Black. The pawn is on a5 and White’s king already supports its march. One square saves the game.',
          'Juegas con negras. El peón está en a5 y el rey blanco ya apoya su marcha. Una sola casilla salva la partida.',
        ),
        moves: uci(WB_RACE, 'Kc8 a6 Kb8 a7 Ka8'),
        also: ['d7c7'],
        why: l(
          '...Kc8! is the only move. The king then answers a6 with ...Kb8 and a7+ with ...Ka8 — the corner dance, and White has no progress. Every other square loses at once: ...Kd8 or ...Ke8 and the pawn walks home while the king is still on the way.',
          '¡...Rc8! es la única jugada. El rey responde luego a a6 con ...Rb8 y a a7+ con ...Ra8: el baile de la esquina, y las blancas no progresan. Cualquier otra casilla pierde al instante: ...Rd8 o ...Re8 y el peón llega a casa mientras el rey sigue de camino.',
        ),
        arrows: arrows('route', 'd7c8 c8b8 b8a8'),
        marks: marks('key', 'c8 b8 a8'),
      },
      {
        kind: 'puzzle',
        fen: WB_B8,
        text: l(
          'You play Black. White’s king is on b6 and the pawn on a6. Choose the corner square.',
          'Juegas con negras. El rey blanco está en b6 y el peón en a6. Elige la casilla de la esquina.',
        ),
        moves: uci(WB_B8, 'Ka8 a7'),
        why: l(
          '...Ka8! is the square. After a7+ the king is back where it started, and White has no progress: any bishop move leaves Black stalemated or shuffling. ...Kc8? loses: a7 drives the king along the eighth rank and the new queen mates it — c8 is inside the zone but not the corner.',
          '¡...Ra8! es la casilla. Tras a7+ el rey vuelve a su sitio y las blancas no progresan: cualquier jugada de alfil deja a las negras ahogadas u oscilando. ¿...Rc8? pierde: a7 empuja al rey por la octava fila y la dama nueva le da mate. c8 está dentro de la zona, pero no es la esquina.',
        ),
        arrows: arrows('route', 'b8a8'),
        marks: marks('key', 'a8'),
      },
      {
        kind: 'quiz',
        fen: WB_A7,
        text: l(
          'White to move, the pawn on a7, the black king on a8. Why can White not even try to win?',
          'Juegan las blancas, el peón en a7 y el rey negro en a8. ¿Por qué las blancas ni siquiera pueden intentarlo?',
        ),
        options: [
          l('Any waiting king move stalemates Black at once', 'Cualquier jugada de espera del rey ahoga a las negras al instante'),
          l('The bishop would be captured if it came closer', 'El alfil sería capturado si se acercara'),
          l('The pawn is pinned and cannot promote', 'El peón está clavado y no puede coronar'),
        ],
        answer: 0,
        why: l(
          'The black king on a8 has no legal square: b8 is hit by the pawn, b7 by the king, a7 is the pawn itself. White is not giving check, so moving any piece but the king is stalemate — a draw. Only king moves are possible, and they change nothing.',
          'El rey negro de a8 no tiene casilla legal: b8 la pega el peón, b7 el rey, y a7 es el propio peón. Las blancas no dan jaque, así que mover cualquier pieza que no sea el rey es ahogado, tablas. Solo se puede mover el rey, y eso no cambia nada.',
        ),
        arrows: arrows('threat', 'a7b8'),
        marks: marks('weak', 'b7 b8'),
      },
      {
        kind: 'quiz',
        fen: WB_RACE,
        text: l(
          'Same material, but the black king starts on g7 instead of d7. What changes?',
          'El mismo material, pero el rey negro empieza en g7 en vez de d7. ¿Qué cambia?',
        ),
        options: [
          l('White wins: the king is too far from the corner', 'Ganan las blancas: el rey está demasiado lejos de la esquina'),
          l('Nothing: the king still reaches the corner in time', 'Nada: el rey aún llega a tiempo a la esquina'),
          l('White wins, because the bishop now controls a8', 'Ganan las blancas, porque el alfil ahora controla a8'),
        ],
        answer: 0,
        why: l(
          'The drawing zone is tiny: a8, b8 and c8 — and d7 only while the pawn is still on a5. From g7 the king needs four moves to reach c8, and the pawn needs three (a6, a7, a8=Q). The bishop’s colour never changes, so distance is everything — the king must live near the corner long before the pawn arrives.',
          'La zona de tablas es minúscula: a8, b8 y c8, y d7 solo mientras el peón siga en a5. Desde g7 el rey necesita cuatro jugadas para llegar a c8, y el peón tres (a6, a7, a8=D). El color del alfil nunca cambia, así que la distancia lo es todo: el rey debe vivir cerca de la esquina mucho antes de que llegue el peón.',
        ),
        arrows: arrows('route', 'g7f7 f7e8 e8d8 d8c8'),
        marks: marks('key', 'a8 b8 c8'),
      },
      {
        kind: 'practice',
        fen: WB_RACE,
        text: l(
          'Hold the draw against the engine. In order: run the king to c8 at once, answer a6 with ...Kb8, answer a7+ with ...Ka8, and never leave the corner zone.',
          'Aguanta las tablas contra el motor. En orden: corre con el rey a c8 de inmediato, responde a a6 con ...Rb8, responde a a7+ con ...Ra8 y no salgas nunca de la zona de esquina.',
        ),
        goal: 'draw',
        hold: 8,
      },
    ],
  },
]
