import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "English Opening" guide, Rozman "How to Win at Chess"
// (knight control of d5) and "How to Win at Chess II" (English isolated-pawn structures). All text is original.

const START = after('c4')
const REVERSED = after('c4 e5 Nc3 Nf6')
const D5_FIGHT = after('c4 e5 Nc3 Nf6 g3 d5')
const FIANCHETTO = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2')
const TWO_KNIGHTS = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3')
const BOTVINNIK = after('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 e5 d3 Nge7 O-O O-O')
const SYMMETRIC = after('c4 c5')
const CENTRAL_D4 = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 Bf5')
const EXPAND = after('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 a3 e6 Rb1 Nge7')
const BISHOP_SAVE = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O Bf5 d3 Qd7')
const BB4 = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4')
const QUEEN_TRAP = after('c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5')
const OVEREXTENDED = after('c4 e5 Nc3 Nf6 Nf3 e4')
const OVER_D5 = after('c4 e5 Nc3 Nf6 Nf3 e4 Ng5 d5')
const B5_BLUNDER = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 Bg2 O-O O-O b5')

export const ENGLISH_INFO: SystemInfo = {
  id: 'english',
  side: 'w',
  family: 'white-flank',
  name: { en: 'English Opening', es: 'Apertura Inglesa' },
  tagline: {
    en: 'A flexible reversed Sicilian built around d5',
    es: 'Una siciliana invertida y flexible construida alrededor de d5',
  },
}

export const ENGLISH: Lesson[] = [
  {
    id: 'english-1',
    category: 'systems',
    system: 'english',
    level: 1,
    side: 'w',
    title: l('The English: control without commitment', 'La Inglesa: control sin compromiso'),
    intro: l(
      'The English attacks the centre from the flank. Learn why d5 matters, why ...e5 is a reversed Sicilian, and how the flexible setups fit together.',
      'La Inglesa ataca el centro desde el flanco. Aprende por qué importa d5, por qué ...e5 es una siciliana invertida y cómo encajan las estructuras flexibles.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
        text: l(
          'c4 does not occupy the centre; it controls it. The pawn attacks d5 while White waits to see which central structure Black chooses before committing the d- and e-pawns.',
          'c4 no ocupa el centro; lo controla. El peón ataca d5 mientras las blancas esperan ver qué estructura central eligen las negras antes de comprometer los peones d y e.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: START,
        text: l('Why do strong players choose 1.c4 instead of an immediate central pawn?', '¿Por qué los jugadores fuertes eligen 1.c4 en vez de un peón central inmediato?'),
        options: [
          l('It keeps move-order flexibility and makes Black’s preparation less useful', 'Mantiene flexibilidad de orden y reduce la preparación negra'),
          l('It attacks the enemy king from the first move', 'Ataca al rey enemigo desde la primera jugada'),
          l('It prevents Black from ever playing ...d5', 'Impide que las negras jueguen ...d5 para siempre'),
        ],
        answer: 0,
        why: l(
          'The English is a move-order weapon. White can enter d4 structures, stay in reversed-Sicilian play, or use Botvinnik setups — after seeing what Black reveals.',
          'La Inglesa es un arma de orden de jugadas. Las blancas pueden entrar en estructuras de d4, quedarse en la siciliana invertida o usar esquemas Botvinnik tras ver la respuesta negra.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: REVERSED,
        text: l(
          'After ...e5 you are playing a Sicilian with an extra tempo: imagine Black’s pawn on e5 is your “c5-pawn” with reversed colours. That extra move is your opening edge.',
          'Tras ...e5 juegas una siciliana con un tiempo extra: imagina que el peón negro e5 es tu “peón c5” con colores invertidos. Ese tiempo extra es tu ventaja inicial.',
        ),
        arrows: arrows('key', 'c4d5 f7f5'),
        marks: marks('key', 'e5 d5'),
      },
      {
        kind: 'puzzle',
        fen: D5_FIGHT,
        text: l('Black immediately challenges your flank pawn in the centre. Answer with the thematic capture.', 'Las negras desafían de inmediato tu peón de flanco en el centro. Responde con la captura temática.'),
        moves: uci(D5_FIGHT, 'cxd5'),
        why: l(
          'cxd5 is the English working as intended: your wing pawn exchanges itself for a central pawn. Black must now justify the recapture while White keeps developing.',
          'cxd5 es la Inglesa funcionando: tu peón de flanco se cambia por un peón central. Las negras deben justificar la recaptura mientras las blancas siguen desarrollando.',
        ),
        arrows: arrows('key', 'c4d5'),
      },
      {
        kind: 'concept',
        fen: FIANCHETTO,
        text: l(
          'The g2-bishop joins the fight for d5 without spending a central pawn. From g2 it also watches e4 and the long diagonal, ready for the moment the centre opens.',
          'El alfil g2 se une a la lucha por d5 sin gastar un peón central. Desde g2 también vigila e4 y la gran diagonal, listo para cuando se abra el centro.',
        ),
        arrows: arrows('key', 'g2d5 g2e4'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
        text: l(
          'Both knights can help: Nc3 and Nf3 each attack d5. In other lines the king’s knight goes to e2 instead, keeping f-pawn ideas and avoiding pins. That is English flexibility.',
          'Ambos caballos ayudan: Cc3 y Cf3 atacan d5. En otras líneas el caballo de rey va a e2, conservando ideas del peón f y evitando clavadas. Esa es la flexibilidad inglesa.',
        ),
        arrows: [...arrows('route', 'b1c3 g1f3 g1e2'), ...arrows('key', 'c3d5 f3d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: FIANCHETTO,
        text: l('Why is d5 the million-dollar square of the English?', '¿Por qué d5 es la casilla millonaria de la Inglesa?'),
        options: [
          l('White’s first pawn, both knights and the g2-bishop can all fight for it', 'El primer peón, ambos caballos y el alfil g2 pueden luchar por ella'),
          l('It is the only square Black can ever use', 'Es la única casilla que las negras pueden usar'),
          l('A pawn automatically promotes if it reaches d5', 'Un peón corona automáticamente si llega a d5'),
        ],
        answer: 0,
        why: l(
          'The whole system points at d5. If White occupies or controls it, Black’s centre loses freedom; if Black secures it, the opening becomes a genuine reversed Sicilian fight.',
          'Todo el sistema apunta a d5. Si las blancas la ocupan o controlan, el centro negro pierde libertad; si las negras la aseguran, surge una auténtica lucha de siciliana invertida.',
        ),
        arrows: arrows('key', 'c4d5 g2d5 c3d5'),
      },
      {
        kind: 'concept',
        fen: BOTVINNIK,
        text: l(
          'The Botvinnik wall: pawns on c4, d3 and e4, bishop g2, knight often e2. It is slow, but it clamps d5 and leaves White free to expand on either flank.',
          'El muro Botvinnik: peones en c4, d3 y e4, alfil g2 y caballo normalmente e2. Es lento, pero sujeta d5 y deja a las blancas libertad para expandirse en cualquier flanco.',
        ),
        marks: marks('key', 'c4 d3 e4 d5'),
        arrows: arrows('plan', 'f2f4 b2b4'),
      },
      {
        kind: 'concept',
        fen: SYMMETRIC,
        text: l(
          'The price of flexibility is ...c5: Black can copy you. Symmetry is not scary, but it means you must use the extra tempo to break first instead of mirroring forever.',
          'El precio de la flexibilidad es ...c5: las negras pueden copiarte. La simetría no asusta, pero exige usar el tiempo extra para romper primero en vez de imitar eternamente.',
        ),
        arrows: arrows('key', 'c5d4 c4d5'),
        marks: marks('key', 'd4 d5'),
      },
    ],
  },
  {
    id: 'english-2',
    category: 'systems',
    system: 'english',
    level: 2,
    side: 'w',
    title: l('Reversed Sicilian middlegames', 'Medios juegos de siciliana invertida'),
    intro: l(
      'Now turn the flexible opening into a middlegame: central breaks, queenside expansion, the d5 outpost and careful treatment of your fianchetto bishop.',
      'Ahora convierte la apertura flexible en medio juego: rupturas centrales, expansión en el flanco de dama, puesto de d5 y cuidado del alfil fianchettado.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CENTRAL_D4,
        text: l(
          'Black has developed actively but left the king in the centre. In reversed-Sicilian positions, a well-timed d4 is often the move that converts your extra tempo into open lines.',
          'Las negras desarrollaron activamente pero dejaron el rey en el centro. En la siciliana invertida, un d4 oportuno suele convertir tu tiempo extra en líneas abiertas.',
        ),
        arrows: arrows('plan', 'd2d4'),
        marks: marks('key', 'e8 d4'),
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_D4,
        text: l('Strike before Black castles and completes the reversed-Sicilian setup.', 'Golpea antes de que las negras enroquen y completen su siciliana invertida.'),
        moves: uci(CENTRAL_D4, 'd4'),
        why: l(
          'd4 challenges e5 while Black’s king is still on e8. If the centre opens, every developed white piece gains scope and Black’s active bishops become targets.',
          'd4 desafía e5 con el rey negro aún en e8. Si el centro se abre, todas las piezas blancas desarrolladas ganan alcance y los alfiles negros activos se vuelven objetivos.',
        ),
        arrows: arrows('key', 'd2d4'),
        marks: marks('key', 'e8'),
      },
      {
        kind: 'concept',
        fen: EXPAND,
        text: l(
          'Against symmetrical setups, the classic plan is Rb1, a3 and b4. You are not attacking the king; you are buying space and forcing Black’s c-pawn to declare itself.',
          'Contra esquemas simétricos, el plan clásico es Tb1, a3 y b4. No atacas al rey; compras espacio y obligas al peón c negro a definirse.',
        ),
        arrows: [...arrows('route', 'a1b1'), ...arrows('plan', 'b2b4 a2a3')],
        marks: marks('key', 'b4'),
      },
      {
        kind: 'puzzle',
        fen: EXPAND,
        text: l('Use your prepared lever before Black finishes copying the setup.', 'Usa tu palanca preparada antes de que las negras terminen de copiar la estructura.'),
        moves: uci(EXPAND, 'b4'),
        why: l(
          'b4 is the point of Rb1 and a3. Black must exchange, retreat, or allow b5; each answer gives White a file, a central grip, or more queenside space.',
          'b4 es la idea de Tb1 y a3. Las negras deben cambiar, retroceder o permitir b5; cada respuesta da a las blancas columna, control central o más espacio.',
        ),
        arrows: arrows('key', 'b2b4'),
      },
      {
        kind: 'concept',
        fen: BISHOP_SAVE,
        text: l(
          'Black’s ...Qd7–...Bh3 idea wants to trade your strongest bishop. The quiet answer is Re1: if ...Bh3 appears, Bh1 hides the bishop and keeps the long-diagonal monster alive.',
          'La idea ...Dd7-...Ah3 busca cambiar tu alfil más fuerte. La respuesta tranquila es Te1: si aparece ...Ah3, Ah1 esconde el alfil y mantiene vivo al monstruo de la gran diagonal.',
        ),
        arrows: [...arrows('route', 'f1e1 g2h1'), ...arrows('threat', 'f5h3')],
        marks: marks('key', 'g2'),
      },
      {
        kind: 'quiz',
        fen: BISHOP_SAVE,
        text: l('Why is Bh1 sometimes better than trading on h3?', '¿Por qué Ah1 es a veces mejor que cambiar en h3?'),
        options: [
          l('The g2-bishop controls the centre and long diagonal, so preserving it keeps the system’s pressure', 'El alfil g2 controla el centro y la gran diagonal, así que conservarlo mantiene la presión del sistema'),
          l('Bishops on h1 attack the queen automatically', 'Los alfiles en h1 atacan automáticamente a la dama'),
          l('Trading bishops is never correct in chess', 'Cambiar alfiles nunca es correcto'),
        ],
        answer: 0,
        why: l(
          'The fianchetto bishop is often the system’s most valuable minor piece. If Black spends two moves only to fail to trade it, White has gained time for central play.',
          'El alfil fianchettado suele ser la pieza menor más valiosa del sistema. Si las negras gastan dos jugadas sin lograr cambiarlo, las blancas ganan tiempo para el centro.',
        ),
        arrows: arrows('key', 'g2h1'),
      },
      {
        kind: 'puzzle',
        fen: BB4,
        text: l('Black pins the knight on c3. Use the square your whole opening has been fighting for.', 'Las negras clavan el caballo c3. Usa la casilla por la que tu apertura ha luchado.'),
        moves: uci(BB4, 'Nd5'),
        why: l(
          'Nd5 ignores the pin because the knight itself becomes the threat. It attacks b4, eyes c7 and asks Black whether the bishop sortie achieved anything at all.',
          'Cd5 ignora la clavada porque el propio caballo se convierte en amenaza. Ataca b4, mira c7 y pregunta si la salida del alfil logró algo.',
        ),
        arrows: arrows('threat', 'd5b4 d5c7'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: EXPAND,
        text: l('Why prepare b4 with Rb1 and a3 instead of pushing it blindly?', '¿Por qué preparar b4 con Tb1 y a3 en vez de empujarlo a ciegas?'),
        options: [
          l('The rook uses the opening b-file and the a-pawn protects the advanced b-pawn', 'La torre usa la columna b que se abre y el peón a protege al peón b avanzado'),
          l('Rooks are required to move before pawns in the English', 'Las torres deben moverse antes que los peones en la Inglesa'),
          l('a3 is only a waiting move with no purpose', 'a3 es solo una jugada de espera sin propósito'),
        ],
        answer: 0,
        why: l(
          'A pawn lever works best when the pieces behind it benefit. Rb1 becomes active after exchanges, while a3 keeps b4 from being chased or captured for free.',
          'Una palanca de peón funciona mejor cuando las piezas detrás se benefician. Tb1 se activa tras los cambios, mientras a3 evita que b4 sea expulsado o capturado gratis.',
        ),
        arrows: arrows('plan', 'b2b4 a3a4'),
      },
    ],
  },
  {
    id: 'english-3',
    category: 'systems',
    system: 'english',
    level: 3,
    side: 'w',
    title: l('English traps and tactical control', 'Trampas y control táctico en la Inglesa'),
    intro: l(
      'The English punishes automatic chess: careless recaptures on d5, premature pawn thrusts and blind copying all run into concrete tactical shots.',
      'La Inglesa castiga el ajedrez automático: recapturas descuidadas en d5, avances prematuros y copias ciegas chocan con golpes tácticos concretos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('c4 e5 Nc3 Nf6 g3 d5 cxd5'),
        text: l(
          'The central geometry matters. Your knight on c3 already attacks d5, so Black must recapture carefully; the queen is not automatically safe on that square.',
          'La geometría central importa. Tu caballo c3 ya ataca d5, así que las negras deben recapturar con cuidado; la dama no está automáticamente segura ahí.',
        ),
        arrows: arrows('threat', 'c3d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_TRAP,
        text: l('Black recaptured on d5 with the queen without checking the knight. Punish it.', 'Las negras recapturaron en d5 con la dama sin mirar el caballo. Castígalo.'),
        moves: uci(QUEEN_TRAP, 'Nxd5'),
        why: l(
          'Nxd5 wins Black’s queen; although the knight can recapture, Black has traded a queen for a knight. This is why d5 is the English square: your pieces were aiming at it first.',
          'Cxd5 gana la dama negra; aunque el caballo pueda recapturar, las negras han cambiado dama por caballo. Por eso d5 es la casilla inglesa: tus piezas la apuntaban primero.',
        ),
        arrows: arrows('key', 'c3d5'),
      },
      {
        kind: 'puzzle',
        fen: OVEREXTENDED,
        text: l('Black pushed ...e4 before development. Choose the knight jump that keeps attacking it.', 'Las negras empujaron ...e4 antes de desarrollar. Elige el salto de caballo que sigue atacándolo.'),
        moves: uci(OVEREXTENDED, 'Ng5'),
        why: l(
          'Ng5 steps aside but attacks e4 and keeps tactical threats alive. Black’s pawn is overextended, not strong, and d3 or Nc3 pressure comes next.',
          'Cg5 se aparta pero ataca e4 y mantiene amenazas tácticas. El peón negro está sobreextendido, no fuerte, y d3 o la presión de Cc3 llegarán después.',
        ),
        arrows: arrows('threat', 'g5e4'),
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'puzzle',
        fen: OVER_D5,
        text: l('Black tries to rescue the overextended pawn with ...d5. Remove the support.', 'Las negras intentan rescatar el peón sobreextendido con ...d5. Elimina el soporte.'),
        moves: uci(OVER_D5, 'cxd5'),
        why: l(
          'cxd5 wins the central battle. The e4 pawn remains exposed, and Black’s knight will be driven into passive squares after the recapture.',
          'cxd5 gana la batalla central. El peón e4 sigue expuesto y el caballo negro será llevado a casillas pasivas tras la recaptura.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('weak', 'e4 d5'),
      },
      {
        kind: 'puzzle',
        fen: B5_BLUNDER,
        text: l('Black copies a queenside expansion and pushes ...b5. Show why your c-pawn was waiting.', 'Las negras copian la expansión y empujan ...b5. Muestra por qué tu peón c esperaba.'),
        moves: uci(B5_BLUNDER, 'cxb5'),
        why: l(
          'cxb5 simply takes the pawn because Black forgot the flank pawn’s influence. In the English, “free” wing space often costs material or opens lines against you.',
          'cxb5 simplemente toma el peón porque las negras olvidaron la influencia del peón de flanco. En la Inglesa, el espacio “gratis” suele costar material o abrir líneas en tu contra.',
        ),
        arrows: arrows('key', 'c4b5'),
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'quiz',
        fen: SYMMETRIC,
        text: l('Why does blind copying usually fail in the symmetrical English?', '¿Por qué suele fallar copiar ciegamente en la Inglesa simétrica?'),
        options: [
          l('White’s extra tempo means White can break first and turn copied moves into targets', 'El tiempo extra blanco permite romper primero y convertir las copias en objetivos'),
          l('Black is forbidden to copy for more than three moves', 'Las negras tienen prohibido copiar más de tres jugadas'),
          l('Symmetrical positions are always drawn immediately', 'Las posiciones simétricas siempre son tablas inmediatas'),
        ],
        answer: 0,
        why: l(
          'Copying does not erase the move advantage. White chooses the moment of b4, d4 or e4 first, and suddenly the copied pawn structure gives Black fixed targets.',
          'Copiar no borra la ventaja del primer movimiento. Las blancas eligen primero el momento de b4, d4 o e4, y la estructura copiada de pronto da objetivos fijos.',
        ),
        arrows: arrows('plan', 'b2b4 d2d4 e2e4'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
        text: l(
          'The practical rule is simple: every English tactic begins with control. Watch d5, watch e4, and punish only when Black’s automatic move creates a concrete weakness.',
          'La regla práctica es simple: toda táctica inglesa nace del control. Vigila d5, vigila e4 y castiga solo cuando la jugada automática negra cree una debilidad concreta.',
        ),
        arrows: arrows('key', 'c4d5 f3d5 c3d5'),
        marks: marks('key', 'd5 e4'),
      },
    ],
  },
]
