import type { Lesson } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

// Sources studied: Shereshevsky & Slutsky, Mastering the Endgame vol. 2 (minority/majority
// attacks, bishop evaluation, rook activity, two weaknesses and pawn majorities) plus the
// endgame passages of GothamChess's Gotham Guide videos. Positions are teaching constructions;
// all teaching text is original.

const MINORITY_START = 'r4rk1/pp1b1ppp/2p2n2/3p4/3P4/3BPN2/PP3PPP/R4RK1 w - - 0 1'
const MINORITY_LEVER = 'r4rk1/pp1b1ppp/2p2n2/3p4/PP1P4/3BPN2/5PPP/R4RK1 w - - 0 1'
const MINORITY_AFTER = 'r4rk1/pp1b1pp1/5n1p/1P1p4/3P4/3BPN2/5PPP/R4RK1 w - - 0 3'

const NB_START = '8/p2b1pkp/1pp1p1p1/3pP3/3P1P2/P1P5/1P1N2PP/6K1 w - - 0 1'
const NB_AFTER_KING = '2b5/p4pkp/1pp1p1p1/3pP3/3P1P2/P1P5/1P1N1KPP/8 w - - 2 2'
const NB_INVASION = '8/p2b1pkp/1pp1p1p1/3pP3/2NP1P2/P1PK4/1P4PP/8 w - - 0 1'

const GOOD_BISHOP = '2k5/5b2/p7/P1p2p1p/P4P1P/2K2B2/8/8 w - - 0 1'
const BISHOP_VS_KNIGHT = '8/1pk1np2/p5p1/P6p/1P5P/2K2BP1/5P2/8 w - - 0 1'

const ROOK_SEVENTH = 'r5k1/pp3ppp/8/8/P7/1P4P1/5PKP/4R3 w - - 0 1'
const ROOK_SEVENTH_AFTER = 'r5k1/pp2Rppp/8/8/P7/1P4P1/5PKP/8 b - - 1 1'
const ROOK_PASSER = 'r7/5pk1/6p1/P6p/8/5PKP/6P1/R7 w - - 0 1'
const ROOK_PASSER_AFTER = 'r7/5pk1/P5p1/7p/8/5PKP/6P1/R7 b - - 0 1'

const TWO_WEAKNESSES = '8/2k5/6p1/P6p/4K3/6P1/8/8 w - - 0 1'
const SECOND_FRONT = '8/1k6/6p1/P6p/5K2/6P1/8/8 w - - 2 2'
const ZUGZWANG_NET = '8/1k3b2/p7/P1p2p1p/P4P1P/2K5/4B3/8 w - - 2 2'

const KING_ACTIVATION = '8/6p1/4k3/p7/P7/4K3/6P1/8 w - - 0 1'
const OUTSIDE_PASSER = '8/6kp/p7/8/PP6/8/6KP/8 w - - 0 1'
const MAJORITY_BREAK = '8/8/4k1pp/8/4KPPP/8/8/8 w - - 0 1'
// Added practical positions: the minority-attack pair is a fresh teaching construction; the
// remaining drills are adapted from the app's CC0 Lichess puzzle corpus (SAN in comments).
const MINORITY_LEVER_FRESH = 'r1b2rk1/pp3ppp/2p2n2/3p4/PP1P4/3BPN2/5PPP/R4RK1 w - - 0 1' // b5 cxb5 axb5
const MINORITY_FILE_FRESH = 'r1b2rk1/pp3ppp/5n1p/1P1p4/3P4/3BPN2/5PPP/R4RK1 w - - 0 3' // Ra5
const MINORITY_PRACTICE = 'r4rk1/pp1b1pp1/5n2/1P1p4/3P4/3BPN2/5PPP/R4RK1 w - - 0 1'

const KNIGHT_DRILL_1 = '8/8/8/8/8/1b1kpKP1/4N3/8 w - - 6 56' // Nc1+ Kc2 Nxb3
const KNIGHT_DRILL_2 = '8/6p1/4k3/5b2/4p3/1NK1P3/5P2/8 w - - 1 44' // Nd4+ Ke5 Nxf5 Kxf5 Kd4
const KNIGHT_PRACTICE = '8/p2b1pk1/1pp1p1p1/3pP3/2NP1P2/P1PK4/1P4PP/8 w - - 0 1'

const BISHOP_DRILL_1 = '8/8/p1p1pk2/6p1/1P1P1nPp/3K3P/3B4/8 w - - 5 43' // Bxf4 gxf4 Ke4 e5 dxe5+
const BISHOP_DRILL_2 = '8/1pp5/1p2k2p/4Pnp1/2P5/PP1K3B/7P/8 w - - 0 34' // Ke4 h5 Bxf5+
const BISHOP_PRACTICE = '8/1pk1n3/p5p1/P6p/1P5P/2K2BP1/5P2/8 w - - 0 1'

const ROOK_DRILL_1 = '7R/8/p3p3/2rk3p/p4K2/6PP/P7/8 w - - 4 40' // Rxh5+ e5+ Rxe5+
const ROOK_DRILL_2 = '4R3/1p6/1Pp4K/5k2/P4r2/8/8/8 w - - 0 51' // Rf8+ Ke4 Rxf4+ Kxf4 a5
const ROOK_PRACTICE = 'r5k1/5ppp/8/8/P7/8/4RPPP/6K1 w - - 0 1'

const WEAKNESS_DRILL_1 = '4k3/p1pp3p/1p3K2/8/5P2/8/8/8 w - - 5 45' // Kg7 h5 f5 h4 f6
const WEAKNESS_DRILL_2 = '8/8/p6p/1p1k1p1P/1Pp2P2/2P5/P3K3/8 w - - 5 40' // Ke3 Kd6 Kd4 a5 bxa5
const WEAKNESS_PRACTICE = '8/1k6/6p1/P6p/5K1P/6P1/8/8 w - - 0 1'

const MAJORITY_DRILL_1 = '8/5p1p/3p1kp1/3P4/5PPP/8/3K4/8 b - - 0 44' // h5 g5+ Kf5
const MAJORITY_DRILL_2 = '8/p5p1/4p3/3pP2p/5P1P/K1P3k1/8/8 w - - 0 43' // f5 exf5 e6 f4 e7
const MAJORITY_PRACTICE = '8/5pkp/p7/8/PP6/8/4K1PP/8 w - - 0 1'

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

const practiceWin = (fen: string, en: string, es: string) => ({
  kind: 'practice' as const,
  fen,
  text: l(en, es),
  goal: 'win' as const,
})

export const ENDGAME_LESSONS: Lesson[] = [
  {
    id: 'endgame-minority-attack',
    category: 'endgames',
    title: l('The minority attack endgame', 'El final del ataque de minorías'),
    intro: l(
      'Two pawns can wound three. In the Carlsbad structure the minority attack is not a middlegame trick: it creates weaknesses that are still deciding the endgame many moves later.',
      'Dos peones pueden herir a tres. En la estructura de Carlsbad, el ataque de minorías no es un truco del medio juego: crea debilidades que siguen decidiendo el final muchas jugadas después.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MINORITY_START,
        text: l(
          'This is the Carlsbad skeleton. White has two queenside pawns against Black’s three, but the smaller group can still attack: a4 and b4 prepare the b5 lever against c6.',
          'Este es el esqueleto de Carlsbad. Las blancas tienen dos peones en el flanco de dama contra tres, pero el grupo menor aún puede atacar: a4 y b4 preparan la palanca b5 contra c6.',
        ),
        arrows: [...arrows('route', 'a2a4 b2b4'), ...arrows('plan', 'b4b5')],
        marks: marks('key', 'c6 b7'),
      },
      {
        kind: 'quiz',
        fen: MINORITY_LEVER,
        text: l(
          'White’s pawns stand on a4 and b4. Why did the a-pawn need to join the minority attack?',
          'Los peones blancos están en a4 y b4. ¿Por qué el peón a tenía que participar en el ataque de minorías?',
        ),
        options: [
          l('It can recapture on b5 and keep the lever alive', 'Puede recapturar en b5 y mantener viva la palanca'),
          l('It attacks the a7 pawn immediately', 'Ataca inmediatamente el peón a7'),
          l('It stops the black king crossing the board', 'Impide que el rey negro cruce el tablero'),
        ],
        answer: 0,
        why: l(
          'After b5 cxb5, axb5 is the point. White exchanges one little pawn, leaves Black with backward pawns, and opens lines for the rooks.',
          'Tras b5 cxb5, axb5 es la clave. Las blancas cambian un peón pequeño, dejan peones retrasados negros y abren líneas para las torres.',
        ),
        arrows: arrows('route', 'a4b5'),
        marks: marks('key', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: MINORITY_LEVER,
        text: l(
          'White to move. Start the minority attack, and keep it going if Black takes the pawn.',
          'Juegan las blancas. Inicia el ataque de minorías y continúa si las negras toman el peón.',
        ),
        moves: uci(MINORITY_LEVER, 'b5 cxb5 axb5'),
        why: l(
          'b5 forces a decision. After cxb5 axb5, the c6 pawn has vanished but b7 is backward and a7 is fixed: permanent targets for the endgame.',
          'b5 obliga a decidir. Tras cxb5 axb5, el peón c6 desapareció, pero b7 quedó retrasado y a7 fijado: objetivos permanentes para el final.',
        ),
        arrows: arrows('plan', 'b4b5 a4b5'),
        marks: marks('weak', 'b7 a7'),
      },
      {
        kind: 'concept',
        fen: MINORITY_AFTER,
        text: l(
          'The lever is over, but the lesson is not. Black has no c6 pawn anymore; the backward b7 and fixed a7 remain. Win the position first: occupy files and entry squares before grabbing anything.',
          'La palanca terminó, pero la lección no. Las negras ya no tienen peón c6; quedan el peón b7 retrasado y el a7 fijado. Primero gana la posición: ocupa columnas y casillas de entrada antes de capturar.',
        ),
        arrows: arrows('route', 'a1a5 f1c1'),
        marks: marks('weak', 'a7 b7'),
      },
      {
        kind: 'puzzle',
        fen: MINORITY_AFTER,
        text: l(
          'White to move. Use the open file before Black can reorganize the defence.',
          'Juegan las blancas. Usa la columna abierta antes de que las negras reorganicen la defensa.',
        ),
        moves: uci(MINORITY_AFTER, 'Ra5'),
        why: l(
          'Ra5 fastens onto a7, prepares to double on the a-file, and keeps Black passive. The weakness will not run away; activity makes it impossible to defend.',
          'Ra5 se fija en a7, prepara doblar en la columna a y mantiene a las negras pasivas. La debilidad no huirá; la actividad la hace imposible de defender.',
        ),
        arrows: arrows('route', 'a1a5'),
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'quiz',
        fen: MINORITY_AFTER,
        text: l(
          'What has the minority attack really won at this stage?',
          '¿Qué ha ganado realmente el ataque de minorías en este momento?',
        ),
        options: [
          l('Permanent targets and superior rook activity', 'Objetivos permanentes y actividad superior de torres'),
          l('An extra pawn, since b7 now falls by force', 'Un peón de más, porque b7 cae ahora por fuerza'),
          l('A mating attack, since Black’s rooks are cut off', 'Un ataque de mate, porque las torres negras están cortadas'),
        ],
        answer: 0,
        why: l(
          'The attack is positional. It does not have to win material at once; it creates pawns that must be guarded and rooks that become more active than their defenders.',
          'Es un ataque posicional. No tiene que ganar material de inmediato; crea peones que deben vigilarse y torres más activas que las defensoras.',
        ),
        arrows: arrows('route', 'a1a5'),
        marks: marks('weak', 'a7 b7'),
      },
      practical(
        MINORITY_LEVER_FRESH,
        'White to move. Start the minority lever before Black has time to reorganize.',
        'Juegan las blancas. Inicia la palanca de minorías antes de que las negras se reorganicen.',
        'b4b5 c6b5 a4b5',
        'b5 exchanges the small attacking pawn into Black’s chain. After cxb5 axb5, the queenside pawns are fixed targets instead of a healthy majority.',
        'b5 cambia el peón atacante pequeño dentro de la cadena negra. Tras cxb5 axb5, los peones de dama quedan como objetivos fijos y no como una mayoría sana.',
      ),
      practical(
        MINORITY_FILE_FRESH,
        'White to move. The lever has done its work; fasten the rook onto the fixed pawn.',
        'Juegan las blancas. La palanca hizo su trabajo; fija la torre sobre el peón debilitado.',
        'a1a5',
        'Ra5 uses the open file before Black can coordinate. Endgame pressure means tying defenders to a weakness before grabbing it.',
        'Ta5 usa la columna abierta antes de que las negras se coordinen. La presión en el final significa atar defensores a una debilidad antes de capturarla.',
      ),
      practiceWin(
        MINORITY_PRACTICE,
        'Now convert it yourself: keep the queenside targets fixed, activate the rooks and win with the extra pawn.',
        'Ahora conviértelo tú: mantén fijos los objetivos de dama, activa las torres y gana con el peón de más.',
      ),
    ],
  },
  {
    id: 'endgame-knight-vs-bad-bishop',
    category: 'endgames',
    title: l('Knight against the bad bishop', 'Caballo contra el alfil malo'),
    intro: l(
      'A bad bishop is not bad because of a label. It is bad when its own fixed pawns block every diagonal and the knight owns the squares they cannot cover.',
      'Un alfil malo no lo es por una etiqueta. Lo es cuando sus propios peones fijados bloquean todas las diagonales y el caballo domina las casillas que no pueden cubrir.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NB_START,
        text: l(
          'Black’s light-squared bishop is imprisoned. c6, d5 and e6 all stand on light squares, so the bishop can shuffle but never truly enter the game. The knight only needs dark squares.',
          'El alfil de casillas claras negro está encarcelado. c6, d5 y e6 están en casillas claras, así que el alfil puede moverse sin entrar nunca en juego. El caballo solo necesita casillas oscuras.',
        ),
        arrows: arrows('route', 'd2c4'),
        marks: marks('weak', 'c6 d5 e6'),
      },
      {
        kind: 'quiz',
        fen: NB_START,
        text: l(
          'Why is the knight the superior minor piece in this exact endgame?',
          '¿Por qué el caballo es la pieza menor superior en este final concreto?',
        ),
        options: [
          l('The closed board gives it dark-square routes the bishop cannot contest', 'El tablero cerrado le da rutas oscuras que el alfil no puede disputar'),
          l('Knights are always stronger than bishops once the queens are traded', 'Los caballos siempre son más fuertes que los alfiles una vez cambiadas las damas'),
          l('White’s extra queenside pawn makes the ending winning on its own', 'El peón de más blanco en el flanco de dama gana el final por sí solo'),
        ],
        answer: 0,
        why: l(
          'The comparison is concrete, not a religion. Here every black pawn fixed on a light square is a door closed to the bishop and a dark-square invitation to the knight.',
          'La comparación es concreta, no una religión. Aquí cada peón negro fijado en claro es una puerta cerrada al alfil y una invitación oscura para el caballo.',
        ),
        arrows: arrows('route', 'd2c4 c4d6'),
        marks: marks('key', 'd6 c5'),
      },
      {
        kind: 'puzzle',
        fen: NB_START,
        text: l(
          'Do not rush the knight forward. First improve your king, then ask the fixed pawn chain a question.',
          'No apures el caballo. Primero mejora tu rey y luego plantea una pregunta a la cadena fijada.',
        ),
        moves: uci(NB_START, 'Kf2 Bc8 c4'),
        why: l(
          'Kf2 centralizes the king while nothing can run away. c4 then attacks the structure itself; once the fixed pawns move, the dark squares open wider.',
          'Kf2 centraliza al rey mientras nada puede escapar. Después c4 ataca la propia estructura; cuando los peones fijados se mueven, las casillas oscuras se abren más.',
        ),
        arrows: arrows('route', 'g1f2 c3c4'),
        marks: marks('weak', 'd5 c6'),
      },
      {
        kind: 'quiz',
        fen: NB_AFTER_KING,
        text: l('How should White continue the squeeze?', '¿Cómo deben continuar las blancas la presión?'),
        options: [
          l('c4 — challenge the fixed pawn chain', 'c4 — desafiar la cadena fijada'),
          l('h4 — gain a little kingside space', 'h4 — ganar algo de espacio en el flanco de rey'),
          l('g4 — begin a direct pawn storm', 'g4 — empezar una avalancha directa'),
        ],
        answer: 0,
        why: l(
          'The queenside structure is the bishop’s prison wall, so attack it. Kingside pawn moves do not change what matters and give Black time to reorganize the defence.',
          'La estructura de dama es la pared de la prisión del alfil, así que atácala. Los avances de rey no cambian lo importante y dan tiempo a las negras para reorganizar la defensa.',
        ),
        arrows: arrows('plan', 'c3c4'),
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'concept',
        fen: NB_INVASION,
        text: l(
          'Once the king and pawns control the light squares, the knight jumps through the dark holes. The bishop cannot challenge a single one of them.',
          'Cuando el rey y los peones controlan las claras, el caballo salta por los agujeros oscuros. El alfil no puede disputar ninguno.',
        ),
        arrows: arrows('route', 'c4d6'),
        marks: marks('key', 'd6 b6 e5'),
      },
      {
        kind: 'puzzle',
        fen: NB_INVASION,
        text: l('White to move. Send the knight into the dark-square holes.', 'Juegan las blancas. Envía el caballo a los agujeros oscuros.'),
        moves: uci(NB_INVASION, 'Nd6'),
        why: l(
          'Nd6 invades the position and attacks f7. Black’s bishop lives on the other colour complex, so it can only watch the knight land.',
          'Nd6 invade la posición y ataca f7. El alfil negro vive en el otro complejo de color, así que solo puede mirar cómo aterriza el caballo.',
        ),
        arrows: arrows('route', 'c4d6'),
        marks: [...marks('key', 'd6'), ...marks('weak', 'f7')],
      },
      practical(
        KNIGHT_DRILL_1,
        'White to move. Use the knight fork to win the bishop that cannot escape.',
        'Juegan las blancas. Usa la horquilla de caballo para ganar el alfil que no puede escapar.',
        'e2c1 d3c2 c1b3',
        'Nc1+ attacks king and bishop at once. After the king moves, the knight captures the piece the dark squares could not save.',
        'Cc1+ ataca al rey y al alfil a la vez. Cuando el rey se mueve, el caballo captura la pieza que las casillas oscuras no pudieron salvar.',
      ),
      practical(
        KNIGHT_DRILL_2,
        'White to move. Centralize the knight with check and force the bishop into a fatal fork.',
        'Juegan las blancas. Centraliza el caballo con jaque y obliga al alfil a caer en una horquilla fatal.',
        'b3d4 e6e5 d4f5 e5f5 c3d4',
        'Nd4+ drives the king onto the same geometry as the bishop. The pieces disappear, but White’s king enters the pawn endgame first.',
        'Cd4+ lleva al rey a la misma geometría que el alfil. Las piezas desaparecen, pero el rey blanco entra primero en el final de peones.',
      ),
      practiceWin(
        KNIGHT_PRACTICE,
        'Play the squeeze yourself: improve the king, use the dark holes and turn the extra pawn into a win.',
        'Juega tú la presión: mejora el rey, usa los agujeros oscuros y convierte el peón de más en victoria.',
      ),
    ],
  },
  {
    id: 'endgame-good-bishop',
    category: 'endgames',
    title: l('Make the good bishop work', 'Haz trabajar al alfil bueno'),
    intro: l(
      'A bishop is good when it has scope, targets and influence on both wings. The colour of your pawns matters, but activity is the real verdict.',
      'Un alfil es bueno cuando tiene alcance, objetivos e influencia en ambos flancos. El color de tus peones importa, pero la actividad es el verdadero veredicto.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: GOOD_BISHOP,
        text: l(
          'White is even a pawn down, yet Black is tied hand and foot. Most black pawns sit on the bishop’s own colour, while White’s bishop presses h5 along the long diagonal.',
          'Las blancas incluso tienen un peón menos, pero las negras están atadas de pies y manos. La mayoría de sus peones ocupan el color de su alfil, mientras el alfil blanco presiona h5 por la gran diagonal.',
        ),
        arrows: [...arrows('threat', 'f3h5'), ...arrows('route', 'f3e2 e2c4')],
        marks: [...marks('weak', 'h5 f5 a6'), ...marks('key', 'c4')],
      },
      {
        kind: 'quiz',
        fen: GOOD_BISHOP,
        text: l('What makes White’s bishop the good bishop here?', '¿Qué convierte al alfil blanco en el alfil bueno aquí?'),
        options: [
          l('It has open diagonals, real targets and defensive control', 'Tiene diagonales abiertas, objetivos reales y control defensivo'),
          l('Light-squared bishops are always the good bishop in an ending', 'Los alfiles de casillas claras siempre son el alfil bueno en un final'),
          l('Its own pawns stand on light squares, where they keep it protected', 'Sus propios peones están en casillas claras, donde lo mantienen protegido'),
        ],
        answer: 0,
        why: l(
          'Good is a job description, not a colour. This bishop attacks h5, owns the long diagonal and keeps every black piece busy at the same time.',
          'Bueno es una descripción de trabajo, no un color. Este alfil ataca h5, domina la gran diagonal y mantiene ocupadas a todas las piezas negras a la vez.',
        ),
        arrows: arrows('plan', 'f3h5'),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: GOOD_BISHOP,
        text: l(
          'White to move. Improve the bishop while keeping every defensive screw tight.',
          'Juegan las blancas. Mejora el alfil sin aflojar ningún tornillo defensivo.',
        ),
        moves: uci(GOOD_BISHOP, 'Be2'),
        why: l(
          'Be2 keeps pressure on h5 and also covers c4. The bishop loses none of its influence while White prepares to transfer the move to Black.',
          'Be2 mantiene la presión sobre h5 y también cubre c4. El alfil no pierde influencia mientras las blancas preparan pasar el turno a las negras.',
        ),
        arrows: arrows('route', 'f3e2 e2c4'),
        marks: [...marks('weak', 'h5'), ...marks('key', 'c4')],
      },
      {
        kind: 'concept',
        fen: BISHOP_VS_KNIGHT,
        text: l(
          'Against a knight, the bishop’s superpower is distance. One bishop attacks b7 and h5 on opposite wings, while every white pawn sits on a dark square and leaves the light diagonal open.',
          'Contra un caballo, el superpoder del alfil es la distancia. Un solo alfil ataca b7 y h5 en flancos opuestos, mientras todos los peones blancos ocupan casillas oscuras y dejan libre la diagonal clara.',
        ),
        arrows: arrows('threat', 'f3b7 f3h5'),
        marks: [...marks('weak', 'b7 h5'), ...marks('key', 'f3')],
      },
      {
        kind: 'puzzle',
        fen: BISHOP_VS_KNIGHT,
        text: l(
          'White to move. The bishop already holds both wings. Use that distraction to enter with your king.',
          'Juegan las blancas. El alfil ya domina ambos flancos. Usa esa distracción para entrar con tu rey.',
        ),
        moves: uci(BISHOP_VS_KNIGHT, 'Kd4 Nc6+ Kc5'),
        why: l(
          'Kd4 and Kc5 use the dark corridor while the knight spends a move checking. The bishop still attacks both wings, so Black cannot free the knight without abandoning a pawn.',
          'Kd4 y Kc5 usan el corredor oscuro mientras el caballo gasta una jugada dando jaque. El alfil sigue atacando ambos flancos, así que las negras no pueden liberar el caballo sin abandonar un peón.',
        ),
        arrows: arrows('route', 'c3d4 d4c5'),
        marks: [...marks('key', 'c5'), ...marks('weak', 'b7 h5')],
      },
      {
        kind: 'quiz',
        fen: BISHOP_VS_KNIGHT,
        text: l('When should you consider exchanging your good bishop?', '¿Cuándo debes considerar cambiar tu alfil bueno?'),
        options: [
          l('Only when the trade wins a concrete entry, target or passed pawn', 'Solo cuando el cambio gana una entrada, un objetivo o un peón pasado concreto'),
          l('Never: a good bishop must be kept until the very last pawn', 'Nunca: el alfil bueno debe conservarse hasta el último peón'),
          l('Whenever the trade reduces material, because simplifying always helps', 'Siempre que el cambio reduzca material, porque simplificar siempre ayuda'),
        ],
        answer: 0,
        why: l(
          'Even a dominant piece is a means, not a trophy. Exchange it only when the transformation gives the king or pawns something concrete.',
          'Incluso una pieza dominante es un medio, no un trofeo. Cámbiala solo cuando la transformación dé al rey o a los peones algo concreto.',
        ),
        arrows: arrows('route', 'c3d4 d4c5'),
        marks: [...marks('key', 'c5'), ...marks('weak', 'b7 h5')],
      },
      practical(
        BISHOP_DRILL_1,
        'White to move. Exchange the good bishop only because the pawn endgame is concrete.',
        'Juegan las blancas. Cambia el alfil bueno solo porque el final de peones es concreto.',
        'd2f4 g5f4 d3e4 e6e5 d4e5',
        'Bxf4 removes the knight, but the point is what follows: Ke4 and dxe5+ turn the damaged pawn mass into targets before Black can reorganize.',
        'Axf4 elimina el caballo, pero la clave es lo que sigue: Re4 y dxe5+ convierten la masa de peones dañada en objetivos antes de que las negras se reorganicen.',
      ),
      practical(
        BISHOP_DRILL_2,
        'White to move. Improve the king first, then let the long-range bishop collect the knight.',
        'Juegan las blancas. Mejora primero el rey y deja que el alfil de largo alcance capture el caballo.',
        'd3e4 h6h5 h3f5',
        'Ke4 tightens the net before the capture. Once Black spends a move, Bxf5+ shows why the bishop dominated the knight from a distance.',
        'Re4 aprieta la red antes de la captura. Cuando las negras gastan una jugada, Axf5+ muestra por qué el alfil dominaba al caballo a distancia.',
      ),
      practiceWin(
        BISHOP_PRACTICE,
        'Convert the good-bishop endgame yourself: use the distant targets, enter with the king and win.',
        'Convierte tú el final de alfil bueno: usa los objetivos lejanos, entra con el rey y gana.',
      ),
    ],
  },
  {
    id: 'endgame-rook-activity',
    category: 'endgames',
    title: l('Rook activity decides endgames', 'La actividad de torre decide finales'),
    intro: l(
      'In rook endgames material matters, but activity often matters more. An entry to the seventh rank or the right place behind a passer can be worth a pawn.',
      'En los finales de torre el material importa, pero la actividad suele importar más. Entrar en séptima o situarse bien detrás de un peón pasado puede valer un peón.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ROOK_SEVENTH,
        text: l(
          'An open file is only a road. You still need an entry square. Here the e-file leads directly to e7, where the rook attacks sideways and cages the black king.',
          'Una columna abierta solo es una carretera. Aún necesitas una casilla de entrada. Aquí la columna e conduce directamente a e7, donde la torre ataca lateralmente y enjaula al rey negro.',
        ),
        arrows: arrows('route', 'e1e7'),
        marks: marks('key', 'e7'),
      },
      {
        kind: 'puzzle',
        fen: ROOK_SEVENTH,
        text: l('White to move. Turn the open file into real rook activity.', 'Juegan las blancas. Convierte la columna abierta en actividad real de torre.'),
        moves: uci(ROOK_SEVENTH, 'Re7'),
        why: l(
          'Re7 attacks the unmoved pawns along the seventh rank and restricts Black’s king. A rook on the seventh is often worth more than a pawn because everything becomes loose.',
          'Re7 ataca los peones sin avanzar en séptima y restringe al rey negro. Una torre en séptima suele valer más que un peón porque todo queda flojo.',
        ),
        arrows: arrows('route', 'e1e7'),
        marks: marks('weak', 'b7 f7'),
      },
      {
        kind: 'quiz',
        fen: ROOK_SEVENTH_AFTER,
        text: l('What makes the seventh rank so powerful?', '¿Qué hace tan poderosa a la séptima fila?'),
        options: [
          l('The rook hits pawns sideways while the enemy king is confined', 'La torre golpea peones lateralmente mientras el rey rival queda confinado'),
          l('The rook is safe there, since kings and pawns cannot attack it', 'La torre está segura allí, porque reyes y peones no pueden atacarla'),
          l('It threatens mate on the eighth rank in almost every position', 'Amenaza mate en la octava fila en casi todas las posiciones'),
        ],
        answer: 0,
        why: l(
          'Most pawns begin on that rank. Once the rook lands there, several targets are attacked at once and the king often has almost no moves.',
          'La mayoría de los peones comienzan en esa fila. Cuando la torre llega, ataca varios objetivos a la vez y el rey suele quedar casi sin jugadas.',
        ),
        arrows: arrows('threat', 'e7b7 e7f7'),
        marks: marks('weak', 'b7 f7'),
      },
      {
        kind: 'concept',
        fen: ROOK_PASSER,
        text: l(
          'Rooks belong behind passed pawns. White’s rook supports the a-pawn without blocking it; Black’s rook sits in front of the pawn, reduced to a traffic cone.',
          'Las torres van detrás de los peones pasados. La torre blanca apoya al peón a sin bloquearlo; la negra está delante, reducida a un cono de tráfico.',
        ),
        arrows: arrows('route', 'a5a6 a6a7'),
        marks: [...marks('key', 'a6'), ...marks('weak', 'a8')],
      },
      {
        kind: 'puzzle',
        fen: ROOK_PASSER,
        text: l('Your rook already has ideal placement. Use the asset it protects.', 'Tu torre ya tiene la ubicación ideal. Usa el recurso que protege.'),
        moves: uci(ROOK_PASSER, 'a6'),
        why: l(
          'The rook does not need to move: it is already active behind the passer. Pushing a6 chains Black’s rook to a8 and brings promotion one step closer.',
          'La torre no necesita moverse: ya está activa detrás del peón pasado. Avanzar a6 encadena la torre negra a a8 y acerca la coronación.',
        ),
        arrows: arrows('plan', 'a5a6'),
        marks: marks('key', 'a6'),
      },
      {
        kind: 'quiz',
        fen: ROOK_PASSER_AFTER,
        text: l('Why is Black’s rook passive even though it blockades the pawn?', '¿Por qué la torre negra es pasiva aunque bloquee el peón?'),
        options: [
          l('It has almost no moves and cannot create counterplay anywhere else', 'Casi no tiene jugadas y no puede crear contrajuego en otra parte'),
          l('A rook is always passive whenever it stands on its own back rank', 'Una torre siempre es pasiva cuando está en su propia última fila'),
          l('It attacks the pawn from too far away and should stand right beside it', 'Ataca el peón desde demasiado lejos y debería estar justo a su lado'),
        ],
        answer: 0,
        why: l(
          'A blockade can still be a prison. The rook must sit and watch; meanwhile White’s king is free to attack the other wing.',
          'Un bloqueo también puede ser una prisión. La torre debe quedarse mirando; mientras tanto, el rey blanco es libre de atacar el otro flanco.',
        ),
        arrows: arrows('route', 'g3f4 f4g5'),
        marks: marks('weak', 'a8'),
      },
      practical(
        ROOK_DRILL_1,
        'White to move. Make the rook active first; the pawns will still be there.',
        'Juegan las blancas. Activa primero la torre; los peones seguirán ahí.',
        'h8h5 e6e5 h5e5',
        'Rxh5+ forces a reply and keeps the rook moving sideways through the pawn mass. Activity comes before counting material.',
        'Txh5+ obliga a responder y mantiene a la torre moviéndose lateralmente entre los peones. La actividad va antes que contar material.',
      ),
      practical(
        ROOK_DRILL_2,
        'White to move. Use checks to exchange the enemy rook and drag the king away from the passer.',
        'Juegan las blancas. Usa jaques para cambiar la torre rival y arrastrar al rey lejos del pasado.',
        'e8f8 f5e4 f8f4 e4f4 a4a5',
        'Rf8+ and Rxf4+ remove the active defender. When the king recaptures, he is too far away, and a5 creates the decisive outside passer.',
        'Tf8+ y Txf4+ eliminan al defensor activo. Cuando el rey recaptura, está demasiado lejos, y a5 crea el peón pasado exterior decisivo.',
      ),
      practiceWin(
        ROOK_PRACTICE,
        'Convert the rook endgame yourself: invade the seventh rank, tie Black down and use the extra pawn.',
        'Convierte tú el final de torres: entra en séptima, ata a las negras y usa el peón de más.',
      ),
    ],
  },
  {
    id: 'endgame-two-weaknesses',
    category: 'endgames',
    title: l('Two weaknesses, no hurry', 'Dos debilidades, sin prisa'),
    intro: l(
      'One weakness can usually be defended. The winning method is to fix it, create or expose a second weakness, and improve every piece before cashing in.',
      'Una debilidad normalmente puede defenderse. El método ganador es fijarla, crear o exponer una segunda debilidad y mejorar cada pieza antes de cobrar.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: TWO_WEAKNESSES,
        text: l(
          'The a5 passer is the first weakness in Black’s position: not a pawn weakness, but a permanent demand on the black king. By itself it is not enough. White needs a second front.',
          'El peón pasado a5 es la primera debilidad negra: no un peón débil, sino una exigencia permanente para su rey. Por sí solo no basta. Las blancas necesitan un segundo frente.',
        ),
        arrows: arrows('route', 'e4f4 f4g5'),
        marks: [...marks('key', 'a5'), ...marks('weak', 'g6 h5')],
      },
      {
        kind: 'quiz',
        fen: TWO_WEAKNESSES,
        text: l('Black’s king is watching the passer. How should White increase the pressure?', 'El rey negro vigila el peón pasado. ¿Cómo deben aumentar las blancas la presión?'),
        options: [
          l('Kf4 — activate the king without rushing the passer', 'Kf4 — activar el rey sin apurar el peón pasado'),
          l('a6 — push the passer now while Black’s king is still far', 'a6 — avanzar el peón pasado ya, mientras el rey negro sigue lejos'),
          l('g4 — exchange on h5 at once and open the kingside', 'g4 — cambiar en h5 de inmediato y abrir el flanco de rey'),
        ],
        answer: 0,
        why: l(
          'Do not hurry. a6 lets Black blockade or capture under better circumstances, while Kf4 attacks the second weakness first. The passer is a chain, not a lottery ticket.',
          'Sin prisa. a6 permite bloquear o capturar en mejores condiciones, mientras Kf4 ataca primero la segunda debilidad. El peón pasado es una cadena, no un billete de lotería.',
        ),
        arrows: arrows('route', 'e4f4'),
        marks: marks('weak', 'g6 h5'),
      },
      {
        kind: 'puzzle',
        fen: SECOND_FRONT,
        text: l('Black’s king is tied to the a-pawn. Open the second front now.', 'El rey negro está atado al peón a. Abre ahora el segundo frente.'),
        moves: uci(SECOND_FRONT, 'Kg5 Ka6 Kxg6'),
        why: l(
          'The black king cannot be in two places. While it goes after the a5 pawn, White’s king eats the kingside: the second weakness collapses first.',
          'El rey negro no puede estar en dos sitios. Mientras persigue el peón a5, el rey blanco devora el flanco de rey: la segunda debilidad colapsa primero.',
        ),
        arrows: arrows('route', 'f4g5 g5g6'),
        marks: marks('weak', 'g6 h5'),
      },
      {
        kind: 'concept',
        fen: ZUGZWANG_NET,
        text: l(
          'Several small weaknesses can become a net. Black must guard pawns and entry squares with very few moves. When every reply worsens something, the position is zugzwang.',
          'Varias debilidades pequeñas pueden formar una red. Las negras deben vigilar peones y casillas de entrada con muy pocas jugadas. Cuando toda respuesta empeora algo, la posición es zugzwang.',
        ),
        arrows: arrows('plan', 'e2c4 e2h5'),
        marks: marks('weak', 'a6 c5 f5 h5'),
      },
      {
        kind: 'puzzle',
        fen: ZUGZWANG_NET,
        text: l(
          'White to move. Triangulate with the king and hand the move back to Black.',
          'Juegan las blancas. Triangula con el rey y devuelve el turno a las negras.',
        ),
        moves: uci(ZUGZWANG_NET, 'Kb2 Ka7 Kc2'),
        why: l(
          'The king is walking c3-b2-c2 so it can return to c3 with Black to move. Nothing is won yet; the defender is simply running out of acceptable moves.',
          'El rey camina c3-b2-c2 para volver a c3 con turno negro. Todavía no se gana nada; el defensor simplemente se queda sin jugadas aceptables.',
        ),
        arrows: arrows('route', 'c3b2 b2c2 c2c3'),
      },
      {
        kind: 'quiz',
        fen: ZUGZWANG_NET,
        text: l('Why do strong players sometimes “waste” a tempo in a winning endgame?', '¿Por qué los jugadores fuertes a veces “pierden” un tiempo en un final ganador?'),
        options: [
          l('To transfer the move and make the defender enter zugzwang', 'Para pasar el turno y obligar al defensor a entrar en zugzwang'),
          l('Because they are waiting for the opponent to blunder', 'Porque esperan que el rival cometa un error'),
          l('Because improving the position no longer matters', 'Porque mejorar la posición ya no importa'),
        ],
        answer: 0,
        why: l(
          'Zugzwang is a weapon. If every defensive move abandons a pawn, an entry square or the blockade, losing a tempo can be the most accurate way to win.',
          'El zugzwang es un arma. Si cada jugada defensiva abandona un peón, una entrada o el bloqueo, perder un tiempo puede ser la forma más precisa de ganar.',
        ),
        arrows: arrows('route', 'c3b2 b2c2 c2c3'),
        marks: marks('key', 'c3'),
      },
      practical(
        WEAKNESS_DRILL_1,
        'White to move. Black is busy on the queenside; open the second front with your king and pawns.',
        'Juegan las blancas. Las negras están ocupadas en el flanco de dama; abre el segundo frente con rey y peones.',
        'f6g7 h7h5 f4f5 h5h4 f5f6',
        'Kg7 fixes the kingside first, then f5 breaks it open. The passer on the other wing made the defence too slow to cover everything.',
        'Rg7 fija primero el flanco de rey y después f5 lo rompe. El peón pasado del otro flanco hizo la defensa demasiado lenta para cubrirlo todo.',
      ),
      practical(
        WEAKNESS_DRILL_2,
        'White to move. Triangulate with the king and make the defender choose which weakness dies first.',
        'Juegan las blancas. Triangula con el rey y obliga al defensor a elegir qué debilidad cae primero.',
        'e2e3 d5d6 e3d4 a6a5 b4a5',
        'The king does not rush forward. It transfers the move, reaches d4 at the right moment, and Black’s scattered pawns finally become capturable.',
        'El rey no se apura. Pasa el turno, llega a d4 en el momento exacto y los peones negros dispersos por fin se vuelven capturables.',
      ),
      practiceWin(
        WEAKNESS_PRACTICE,
        'Play the conversion yourself: use the a-pawn as a chain, attack the kingside second weakness and win.',
        'Juega tú la conversión: usa el peón a como cadena, ataca la segunda debilidad de rey y gana.',
      ),
    ],
  },
  {
    id: 'endgame-king-majority',
    category: 'endgames',
    title: l('King and pawn majorities', 'Rey y mayorías de peones'),
    intro: l(
      'The king becomes a fighting piece, and a pawn majority becomes a factory for passed pawns. Activate the king first, then use the majority with a concrete purpose.',
      'El rey se convierte en pieza de combate y la mayoría de peones en una fábrica de peones pasados. Activa primero el rey y luego usa la mayoría con un propósito concreto.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: KING_ACTIVATION,
        text: l(
          'In the middlegame the king hides. In the endgame it must fight. Centralizing gives it access to both wings, attacks pawns and supports the pawns that will become passers.',
          'En el medio juego el rey se esconde. En el final debe luchar. Centralizar le da acceso a ambos flancos, ataca peones y apoya a los peones que serán pasados.',
        ),
        arrows: arrows('route', 'e3e4 e4d5'),
        marks: marks('key', 'e4 d5'),
      },
      {
        kind: 'puzzle',
        fen: KING_ACTIVATION,
        text: l('White to move. Activate the king before touching the pawns.', 'Juegan las blancas. Activa el rey antes de tocar los peones.'),
        moves: uci(KING_ACTIVATION, 'Ke4'),
        why: l(
          'Ke4 centralizes and keeps both directions open. From here the king can attack the queenside or swing toward the kingside, depending on Black’s answer.',
          'Ke4 centraliza y mantiene abiertas ambas direcciones. Desde aquí el rey puede atacar el flanco de dama o girar hacia el de rey, según la respuesta negra.',
        ),
        arrows: arrows('route', 'e3e4'),
        marks: marks('key', 'e4 d5'),
      },
      {
        kind: 'quiz',
        fen: KING_ACTIVATION,
        text: l('Why does king activity usually come before pawn advances?', '¿Por qué la actividad del rey suele venir antes de avanzar peones?'),
        options: [
          l('The king multiplies the pawns’ power and can exploit the weaknesses they create', 'El rey multiplica la fuerza de los peones y explota las debilidades que crean'),
          l('Pawns are safest on their starting squares until all the rooks are traded', 'Los peones están más seguros en sus casillas iniciales hasta cambiar todas las torres'),
          l('An early pawn advance always hands the opponent a passed pawn of his own', 'Un avance de peón temprano siempre regala al rival un peón pasado propio'),
        ],
        answer: 0,
        why: l(
          'A pawn move is a commitment. Put the king where it can attack, defend and shepherd first; then the advance has support and a purpose.',
          'Un avance de peón es un compromiso. Coloca antes al rey donde pueda atacar, defender y escoltar; entonces el avance tendrá apoyo y propósito.',
        ),
        arrows: arrows('route', 'e3e4'),
        marks: marks('key', 'e4'),
      },
      {
        kind: 'concept',
        fen: OUTSIDE_PASSER,
        text: l(
          'White has a two-against-one queenside majority. Its purpose is not decoration: exchange one pawn and leave an outside passed pawn that drags the enemy king away.',
          'Las blancas tienen mayoría de dos contra uno en el flanco de dama. No es decoración: cambiar un peón deja un peón pasado exterior que arrastra al rey rival.',
        ),
        arrows: arrows('plan', 'b4b5'),
        marks: marks('key', 'b5 a6'),
      },
      {
        kind: 'puzzle',
        fen: OUTSIDE_PASSER,
        text: l('White to move. Transform the majority into an outside passed pawn.', 'Juegan las blancas. Transforma la mayoría en un peón pasado exterior.'),
        moves: uci(OUTSIDE_PASSER, 'b5 axb5 axb5'),
        why: l(
          'b5 trades the front pawn. After axb5 White’s remaining b-pawn is passed and far from the kingside, so the black king must travel far to stop it.',
          'b5 cambia el peón delantero. Tras axb5, el peón b blanco restante es pasado y está lejos del flanco de rey, así que el rey negro debe viajar lejos para pararlo.',
        ),
        arrows: arrows('plan', 'b4b5 a4b5'),
        marks: marks('key', 'b5'),
      },
      {
        kind: 'quiz',
        fen: OUTSIDE_PASSER,
        text: l('Why is an outside passed pawn so valuable?', '¿Por qué es tan valioso un peón pasado exterior?'),
        options: [
          l('It pulls the defending king away and opens the other flank', 'Aleja al rey defensor y abre el otro flanco'),
          l('It always promotes on its own, since no king can catch it in time', 'Siempre corona por sí solo, porque ningún rey puede alcanzarlo a tiempo'),
          l('It can never be blockaded, because no piece can stand in front of it', 'Nunca puede ser bloqueado, porque ninguna pieza puede ponerse delante'),
        ],
        answer: 0,
        why: l(
          'The passer is often a distraction first and a queen later. When the defender crosses the board to stop it, your king attacks everything left behind.',
          'El peón pasado suele ser primero una distracción y luego una dama. Cuando el defensor cruza para pararlo, tu rey ataca todo lo que quedó atrás.',
        ),
        arrows: arrows('route', 'g2f3 f3e4'),
        marks: marks('key', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: MAJORITY_BREAK,
        text: l('Your three-against-two majority is ready. Force the kingside concession now.', 'Tu mayoría de tres contra dos está lista. Obliga ahora a la concesión en el flanco de rey.'),
        moves: uci(MAJORITY_BREAK, 'h5'),
        why: l(
          'h5 is the accurate lever. It attacks g6 before Black can coordinate; whether Black captures or allows hxg6, the majority has forced a permanent structural concession.',
          'h5 es la palanca precisa. Ataca g6 antes de que las negras se coordinen; tanto si capturan como si permiten hxg6, la mayoría ha forzado una concesión estructural permanente.',
        ),
        arrows: arrows('plan', 'h4h5 h5g6'),
        marks: marks('key', 'g6 h5'),
      },
      practical(
        MAJORITY_DRILL_1,
        'Black to move. Challenge the pawn mass first, then activate your king through the gap.',
        'Juegan las negras. Desafía primero la masa de peones y activa luego a tu rey por la brecha.',
        'h7h5 g4g5 f6f5',
        'h5 forces the structure to declare itself. When White pushes, Kf5 uses the newly opened dark-square path into the position.',
        'h5 obliga a la estructura a declararse. Cuando las blancas avanzan, Rf5 usa la nueva ruta oscura para entrar en la posición.',
      ),
      practical(
        MAJORITY_DRILL_2,
        'White to move. The majority is ready; break it open and manufacture the passed pawn.',
        'Juegan las blancas. La mayoría está lista; rómpela y fabrica el peón pasado.',
        'f4f5 e6f5 e5e6 f5f4 e6e7',
        'f5 is the lever. After the capture, e6 creates a passer whose whole point is to drag Black’s king away from the other pawns.',
        'f5 es la palanca. Tras la captura, e6 crea un pasado cuyo objetivo es arrastrar al rey negro lejos de los otros peones.',
      ),
      practiceWin(
        MAJORITY_PRACTICE,
        'Now play it yourself: activate the king, create the outside passer and convert the extra pawn.',
        'Ahora juégalo tú: activa al rey, crea el peón pasado exterior y convierte el peón de más.',
      ),
    ],
  },
]
