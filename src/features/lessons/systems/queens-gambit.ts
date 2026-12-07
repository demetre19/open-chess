import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Queen's Gambit" opening guide, Remote Chess Academy
// "Crash Course in the Queen's Gambit", Rozman "How to Win at Chess" (structures),
// Silman "Reassess Your Chess" (Carlsbad and the minority attack). All text is original.

const GAMBIT = after('d4 d5 c4')
const SETUP = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3')
const CENTER = after('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 O-O e4')
const WAITING = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 dxc4')
const TARRASCH = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5')
const CARLSBAD = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O')
const MINORITY = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6')
const BLACK_E4 = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6 b4 Ne4')
const IQP = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 e3 Nc6 cxd5 Nxd5 Bc4 cxd4 exd4 Be7 O-O O-O')
const E5_BREAK = after('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 a6 e4 b5 Bd3 Bb7 O-O Nbd7')
const ELEPHANT_SETUP = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5')
const ELEPHANT_BLUNDER = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5')
const CAMBRIDGE = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5')
const QGA_C6 = after('d4 d5 c4 dxc4 e3 b5 a4 c6')
const ZIGZAG = after('d4 d5 c4 dxc4 e3 Nf6 Bxc4 Nc6 Nf3 Bg4')

export const QUEENS_GAMBIT_INFO: SystemInfo = {
  id: 'queens-gambit',
  side: 'w',
  family: 'white-d4',
  name: { en: "Queen's Gambit", es: 'Gambito de Dama' },
  tagline: {
    en: 'Win the centre, then squeeze with Carlsbad plans',
    es: 'Gana el centro y luego ahoga con los planes de Carlsbad',
  },
}

export const QUEENS_GAMBIT: Lesson[] = [
  {
    id: 'queens-gambit-1',
    category: 'systems',
    system: 'queens-gambit',
    level: 1,
    side: 'w',
    title: l("Queen's Gambit: the real point", 'Gambito de Dama: la verdadera idea'),
    intro: l(
      'Learn why 2.c4 is pressure rather than a real pawn sacrifice, how to punish greedy pawn-grabbing, and which central breaks decide the Queen’s Gambit.',
      'Aprende por qué 2.c4 es presión y no un verdadero sacrificio, cómo castigar la avaricia y qué rupturas centrales deciden el Gambito de Dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: GAMBIT,
        text: l(
          'White attacks Black’s central pawn with a wing pawn. If Black captures, the d-pawn leaves the centre; if Black declines, the pressure on d5 keeps asking a question.',
          'Las blancas atacan el peón central negro con un peón de flanco. Si las negras capturan, su peón d abandona el centro; si declinan, la presión sobre d5 sigue preguntando.',
        ),
        arrows: arrows('threat', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 c4 dxc4 e3'),
        text: l(
          'This is why it is not a true gambit. e3 opens the bishop, the c4 pawn is usually recovered at once, and Black’s d-pawn has already abandoned the centre.',
          'Por eso no es un verdadero gambito. e3 abre el alfil, el peón de c4 suele recuperarse enseguida y el peón d negro ya abandonó el centro.',
        ),
        arrows: [...arrows('route', 'f1c4'), ...arrows('key', 'e3d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: CENTER,
        text: l(
          'The dream position: pawns on d4 and e4 own the middle. Black’s pieces get fewer squares, while White can choose e5, d5 or slow piece pressure next.',
          'La posición soñada: los peones en d4 y e4 dominan el centro. Las piezas negras tienen menos casillas, mientras las blancas pueden elegir e5, d5 o presión lenta.',
        ),
        marks: marks('key', 'd4 e4'),
        arrows: arrows('plan', 'e4e5 d4d5'),
      },
      {
        kind: 'quiz',
        fen: GAMBIT,
        text: l('Why is the Queen’s Gambit not really a gambit?', '¿Por qué el Gambito de Dama no es realmente un gambito?'),
        options: [
          l('Black cannot keep the extra pawn without wrecking their position', 'Las negras no pueden conservar el peón extra sin arruinar su posición'),
          l('White is secretly attacking the king immediately', 'Las blancas atacan en secreto al rey desde el principio'),
          l('The c-pawn was never important in the opening', 'El peón c nunca fue importante en la apertura'),
        ],
        answer: 0,
        why: l(
          'After e3 the bishop recovers c4. Holding it with ...b5 costs tempi and creates targets on a6, b5 and c6, so the “gift” is only a temporary loan.',
          'Tras e3 el alfil recupera c4. Defenderlo con ...b5 cuesta tiempos y crea objetivos en a6, b5 y c6; el “regalo” es solo un préstamo temporal.',
        ),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'concept',
        fen: SETUP,
        text: l(
          'Against ...e6, develop naturally: Nc3, Nf3, Bg5 and e3. Notice the order — the dark-squared bishop escapes before the e-pawn closes the diagonal.',
          'Contra ...e6, desarrolla natural: Cc3, Cf3, Ag5 y e3. Fíjate en el orden: el alfil de casillas oscuras sale antes de que el peón e cierre la diagonal.',
        ),
        arrows: [...arrows('route', 'c1g5 g1f3 b1c3'), ...arrows('plan', 'f1d3')],
      },
      {
        kind: 'quiz',
        fen: SETUP,
        text: l('Why does Bg5 usually come before e3?', '¿Por qué Ag5 suele venir antes de e3?'),
        options: [
          l('It pins a knight and keeps the bishop outside the pawn chain', 'Clava un caballo y mantiene el alfil fuera de la cadena de peones'),
          l('It threatens an immediate checkmate on d8', 'Amenaza un mate inmediato en d8'),
          l('It prepares to castle queenside quickly', 'Prepara un enroque largo rápido'),
        ],
        answer: 0,
        why: l(
          'Once e3 is played, the c1-bishop is behind the wall. Bg5 first develops it actively and pins f6, making Black think twice about central breaks.',
          'Una vez jugado e3, el alfil de c1 queda tras la muralla. Ag5 primero lo desarrolla activo y clava f6, haciendo pensar dos veces las rupturas negras.',
        ),
        arrows: arrows('key', 'g5f6'),
      },
      {
        kind: 'concept',
        fen: TARRASCH,
        text: l(
          'Black’s freeing idea is ...c5. If that break never arrives, the c8-bishop stays sleepy and White’s centre keeps squeezing. Your pieces should watch d4 and c5.',
          'La idea liberadora negra es ...c5. Si esa ruptura nunca llega, el alfil de c8 queda dormido y el centro blanco sigue ahogando. Tus piezas deben vigilar d4 y c5.',
        ),
        arrows: arrows('threat', 'c5d4'),
        marks: marks('key', 'c5 d4'),
      },
      {
        kind: 'puzzle',
        fen: WAITING,
        text: l('Black waited for your bishop to move, then took on c4. Recover it cleanly.', 'Las negras esperaron a que movieras el alfil y luego tomaron en c4. Recupéralo limpiamente.'),
        moves: uci(WAITING, 'Bxc4'),
        why: l(
          'Bxc4 restores material equality and keeps development flowing. Black’s point was tempo: your bishop moved twice, so next you must use your active pieces rather than drift.',
          'Axc4 restaura la igualdad material y mantiene fluido el desarrollo. La idea negra fue ganar tiempo: tu alfil se movió dos veces, así que ahora debes usar tus piezas activas.',
        ),
        arrows: arrows('key', 'd3c4'),
      },
      {
        kind: 'quiz',
        fen: CENTER,
        text: l('What is White’s main strategic reward after Black gives up the centre?', '¿Cuál es la principal recompensa estratégica blanca cuando las negras abandonan el centro?'),
        options: [
          l('More space, easier development and central pawn breaks', 'Más espacio, desarrollo más fácil y rupturas centrales'),
          l('A forced checkmate in five moves', 'Un mate forzado en cinco jugadas'),
          l('The right to win the queen automatically', 'El derecho a ganar la dama automáticamente'),
        ],
        answer: 0,
        why: l(
          'Two central pawns restrict Black and can advance at the right moment. That advantage is real, but it still needs accurate piece play — no mate is gifted.',
          'Dos peones centrales restringen a las negras y pueden avanzar en el momento justo. Esa ventaja es real, pero exige juego preciso; ningún mate viene regalado.',
        ),
        marks: marks('key', 'd4 e4'),
      },
    ],
  },
  {
    id: 'queens-gambit-2',
    category: 'systems',
    system: 'queens-gambit',
    level: 2,
    side: 'w',
    title: l('Carlsbad plans and pawn breaks', 'Planes de Carlsbad y rupturas'),
    intro: l(
      'The Queen’s Gambit becomes dangerous when you know the structure: minority attack on the queenside, central breaks, and the isolated-pawn trade-off.',
      'El Gambito de Dama se vuelve peligroso cuando conoces la estructura: ataque de minoría, rupturas centrales y el equilibrio del peón aislado.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CARLSBAD,
        text: l(
          'After cxd5 exd5 you have the Carlsbad structure. White owns the half-open c-file; Black owns e-file counterplay. This pawn map tells you where both sides must play.',
          'Tras cxd5 exd5 aparece la estructura Carlsbad. Las blancas poseen la columna c semiabierta; las negras contraatacan en la columna e. Este mapa de peones indica dónde jugar.',
        ),
        arrows: [...arrows('plan', 'c1c7'), ...arrows('threat', 'e8e1')],
        marks: marks('key', 'c6 d5'),
      },
      {
        kind: 'concept',
        fen: MINORITY,
        text: l(
          'The minority attack sounds backwards: two pawns attack three. Rooks swing to b1/c1, a4 fixes ...a6, then b4–b5 softens c6 and opens lines.',
          'El ataque de minoría suena al revés: dos peones atacan a tres. Las torres van a b1/c1, a4 fija ...a6 y luego b4-b5 ablanda c6 y abre líneas.',
        ),
        arrows: [...arrows('plan', 'b2b4 a4a5'), ...arrows('route', 'b1b5')],
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'puzzle',
        fen: MINORITY,
        text: l('Start the minority attack before Black’s knights settle.', 'Inicia el ataque de minoría antes de que los caballos negros se instalen.'),
        moves: uci(MINORITY, 'b4'),
        why: l(
          'b4 begins the march to b5. If Black exchanges there, a backward c6-pawn or an open queenside file remains as a long-term target.',
          'b4 inicia la marcha hasta b5. Si las negras cambian allí, queda un peón c6 retrasado o una columna abierta como objetivo a largo plazo.',
        ),
        arrows: arrows('plan', 'b4b5'),
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'quiz',
        fen: MINORITY,
        text: l('Why can two pawns successfully attack three?', '¿Por qué dos peones pueden atacar con éxito a tres?'),
        options: [
          l('They force exchanges that leave one isolated weakness behind', 'Provocan cambios que dejan atrás una debilidad aislada'),
          l('Pawns moving backward are impossible to capture', 'Los peones que retroceden no pueden capturarse'),
          l('The b-pawn is always worth more than the c-pawn', 'El peón b siempre vale más que el peón c'),
        ],
        answer: 0,
        why: l(
          'You do not need to win the majority race. After bxc6 ...bxc6, c6 becomes fixed, backward and attackable by rooks, queen and knight.',
          'No necesitas ganar una carrera de mayorías. Tras bxc6 ...bxc6, c6 queda fijo, retrasado y atacable por torres, dama y caballo.',
        ),
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'concept',
        fen: BLACK_E4,
        text: l(
          'Black’s answer is piece activity: a knight lands on e4 and pieces slide toward your king. Do not panic at shadows — challenge the outpost and keep defending real threats.',
          'La respuesta negra es actividad: un caballo entra en e4 y las piezas se acercan a tu rey. No entres en pánico: desafía el puesto avanzado y defiende amenazas reales.',
        ),
        arrows: [...arrows('threat', 'e4c3 e4g5'), ...arrows('key', 'd3e4')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'concept',
        fen: IQP,
        text: l(
          'When Black exchanges on d4, recapturing with the e-pawn accepts an isolated queen pawn. The bargain: more active pieces, open c- and e-files, and a possible d5 break.',
          'Cuando las negras cambian en d4, retomar con el peón e acepta un peón dama aislado. El trato: piezas activas, columnas c y e abiertas y una posible ruptura d5.',
        ),
        arrows: arrows('plan', 'd4d5 c1c7 e1e7'),
      },
      {
        kind: 'quiz',
        fen: IQP,
        text: l('Why would White willingly accept an isolated d-pawn?', '¿Por qué aceptarían las blancas un peón d aislado?'),
        options: [
          l('It buys activity, open files and central space', 'Compra actividad, columnas abiertas y espacio central'),
          l('Isolated pawns can never be captured', 'Los peones aislados nunca pueden ser capturados'),
          l('It guarantees a better endgame', 'Garantiza un final mejor'),
        ],
        answer: 0,
        why: l(
          'The pawn is weak in a quiet endgame, so you must use its dynamic benefits now: piece activity, pressure on c- and e-files, and central breaks before simplification.',
          'El peón es débil en un final tranquilo, así que debes usar sus beneficios dinámicos ahora: actividad, presión en columnas c y e, y rupturas antes de simplificar.',
        ),
        arrows: arrows('plan', 'd4d5'),
      },
      {
        kind: 'puzzle',
        fen: E5_BREAK,
        text: l('Black’s king is still central and your centre is ready. Strike first.', 'El rey negro sigue en el centro y tu centro está listo. Golpea primero.'),
        moves: uci(E5_BREAK, 'e5'),
        why: l(
          'e5 drives the f6-knight away before Black castles or strikes with ...c5. Opening the centre while the king sits on e8 makes every developed white piece stronger.',
          'e5 expulsa al caballo de f6 antes de que las negras enroquen o golpeen con ...c5. Abrir el centro con el rey en e8 fortalece cada pieza blanca desarrollada.',
        ),
        arrows: arrows('plan', 'e4e5'),
        marks: marks('key', 'e8'),
      },
    ],
  },
  {
    id: 'queens-gambit-3',
    category: 'systems',
    system: 'queens-gambit',
    level: 3,
    side: 'w',
    title: l('Traps, greed and punishment', 'Trampas, codicia y castigo'),
    intro: l(
      'The Queen’s Gambit punishes players who grab pawns or believe pins blindly. Learn the Elephant Trap, the Cambridge Springs warning, and White’s fastest counterattacks.',
      'El Gambito de Dama castiga a quienes toman peones o creen ciegamente en las clavadas. Aprende la trampa del Elefante, la advertencia de Cambridge Springs y los contrataques más rápidos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ELEPHANT_SETUP,
        text: l(
          'The pin on f6 looks absolute, so the d5 pawn seems free. It is a mirage: Black’s knight is allowed to move because the queen is ready to be “sacrificed”.',
          'La clavada en f6 parece absoluta, así que d5 parece gratis. Es un espejismo: el caballo negro puede moverse porque la dama está lista para “sacrificarse”.',
        ),
        arrows: [...arrows('threat', 'c3d5'), ...arrows('key', 'g5d8')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: ELEPHANT_SETUP,
        text: l('Why must White not grab on d5 with the knight?', '¿Por qué no deben las blancas tomar en d5 con el caballo?'),
        options: [
          l('The pin is a trap: ...Nxd5 exposes White to a losing queen-and-bishop sequence', 'La clavada es trampa: ...Cxd5 expone a las blancas a una secuencia perdedora de dama y alfil'),
          l('The knight on c3 must never move', 'El caballo de c3 no debe moverse nunca'),
          l('Capturing any pawn before move ten is illegal in chess', 'Capturar peones antes de la jugada diez es ilegal'),
        ],
        answer: 0,
        why: l(
          'After ...Nxd5! Bxd8, Black plays ...Bb4+, wins the queen on d2 and then recaptures the bishop on d8. The “pinned” knight was never really paralysed.',
          'Tras ...Cxd5! Axd8, las negras juegan ...Ab4+, ganan la dama en d2 y luego recapturan el alfil en d8. El caballo “clavado” nunca estuvo paralizado.',
        ),
        arrows: arrows('threat', 'f6d5 f8b4'),
      },
      {
        kind: 'puzzle',
        fen: ELEPHANT_BLUNDER,
        text: l('White has fallen for the Elephant Trap. Play Black’s punishment once so you never forget it.', 'Las blancas cayeron en la trampa del Elefante. Ejecuta una vez el castigo negro para no olvidarlo.'),
        moves: uci(ELEPHANT_BLUNDER, 'Nxd5'),
        why: l(
          'Nxd5! offers the queen. If Bxd8, then ...Bb4+ forces Qd2, ...Bxd2+ and only after Kxd2 does Black play ...Kxd8 — Black wins a piece.',
          '¡Cxd5! ofrece la dama. Si Axd8, entonces ...Ab4+ obliga Dd2, ...Axd2+ y solo tras Rxd2 las negras juegan ...Rxd8: ganan una pieza.',
        ),
        arrows: arrows('key', 'f6d5 f8b4'),
      },
      {
        kind: 'concept',
        fen: CAMBRIDGE,
        text: l(
          'Cambridge Springs: ...Qa5 unpins the f6-knight, pins your c3-knight and prepares ...Ne4 or ...Bb4. Respect the pressure; do not pretend nothing changed.',
          'Cambridge Springs: ...Da5 desclava el caballo f6, clava tu caballo c3 y prepara ...Ce4 o ...Ab4. Respeta la presión; no finjas que nada cambió.',
        ),
        arrows: [...arrows('threat', 'a5c3 f6e4 f8b4'), ...arrows('key', 'd8a5')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: CAMBRIDGE,
        text: l('What is White’s healthiest attitude to ...Qa5?', '¿Cuál es la actitud más sana ante ...Da5?'),
        options: [
          l('Unpin calmly, defend c3 and keep developing rather than panicking', 'Desclavar con calma, defender c3 y seguir desarrollando sin entrar en pánico'),
          l('Attack the queen at any cost, even hanging pieces', 'Atacar la dama a toda costa, incluso dejando piezas'),
          l('Ignore the pin because pins never matter', 'Ignorar la clavada porque nunca importa'),
        ],
        answer: 0,
        why: l(
          'Moves such as Nd2 or Qc2 meet the real threat: pressure on c3. Once the pin is neutralised, Black’s early queen sortie can become a target instead of a problem.',
          'Jugadas como Cd2 o Dc2 responden a la amenaza real: la presión sobre c3. Neutralizada la clavada, la salida temprana de dama puede convertirse en objetivo.',
        ),
        arrows: arrows('route', 'f3d2 d1c2'),
        marks: marks('key', 'c3'),
      },
      {
        kind: 'puzzle',
        fen: QGA_C6,
        text: l('Black has chained the queenside pawns to keep the loot. Break the chain.', 'Las negras encadenaron los peones del flanco de dama para conservar el botín. Rompe la cadena.'),
        moves: uci(QGA_C6, 'axb5'),
        why: l(
          'axb5 tears the support away. If Black recaptures, both b7 and c6 leave the long diagonal, so Qf3 ideas can spear the rook on a8 — greed becomes a structural disaster.',
          'axb5 arranca el soporte. Si las negras retoman, b7 y c6 abandonan la gran diagonal, y las ideas con Df3 pueden ensartar la torre a8; la codicia se vuelve un desastre estructural.',
        ),
        arrows: arrows('key', 'a4b5'),
        marks: marks('weak', 'a8 c6'),
      },
      {
        kind: 'puzzle',
        fen: ZIGZAG,
        text: l('Black’s bishop rushed to g4 for a pin. Zigzag to the weaknesses it abandoned.', 'El alfil negro corrió a g4 para clavar. Zigzaguea hacia las debilidades que abandonó.'),
        moves: uci(ZIGZAG, 'Qb3'),
        why: l(
          'Qb3! hits b7 and f7 while the bishop is away from the queenside. Black cannot chase the queen and defend both soft points at once.',
          '¡Db3! golpea b7 y f7 mientras el alfil está lejos del flanco de dama. Las negras no pueden expulsar la dama y defender ambos puntos blandos a la vez.',
        ),
        arrows: arrows('threat', 'b3b7 b3f7'),
        marks: marks('weak', 'b7 f7'),
      },
    ],
  },
]
