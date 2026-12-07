import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the Sicilian Defense", Rozman "How to Win at Chess"
// (Najdorf, Alapin and attacking structures), Silman "Reassess Your Chess" (backward pawns
// and support points), and "Openings for Beginners". All teaching text is original.

const START = after('e4 c5')
const OPEN_OFFER = after('e4 c5 Nf3 d6 d4')
const OPEN_TRADE = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4')
const OPEN_DEVELOPED = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3')
const ALAPIN = after('e4 c5 c3')
const NAJDORF = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O')
const NAJDORF_E5 = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7')
const DRAGON = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O')
const D5_BREAK = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Kh1 Be6 f4 exf4 Bxf4 Nc6 Qd2')
const QB6 = after('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4')
const CLOSED = after('e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6')
const ALAPIN_TRAP = after('e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3')
const ROSSOLIMO = after('e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6 Nxe5')
const WING = after('e4 c5 b4 cxb4 a3')
const DRAGON_SAC = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O Qa5 Bb3 Rfc8 h4 Ne5 h5 Nc4 Bxc4 Rxc4 Kb1')
const QUEEN_TRAP = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5 b5 Bb3 O-O a3 h6 Bh4 Bb7 Re1 Qb6 Nf3 Nbd7 e5 dxe5 Bxf6')

export const SICILIAN_INFO: SystemInfo = {
  id: 'sicilian',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Sicilian Defense', es: 'Defensa Siciliana' },
  tagline: {
    en: 'Trade a flank pawn for the centre — then strike back',
    es: 'Cambia un peón de flanco por el centro, y contraataca',
  },
}

export const SICILIAN: Lesson[] = [
  {
    id: 'sicilian-1',
    category: 'systems',
    system: 'sicilian',
    level: 1,
    side: 'b',
    title: l('Sicilian: fight without copying', 'Siciliana: luchar sin copiar'),
    intro: l(
      'The Sicilian starts an uneven fight on move one. Learn what the c-pawn really buys, what the Open Sicilian means, and how to answer White’s quieter anti-Sicilians.',
      'La Siciliana empieza una lucha desigual desde la primera jugada. Aprende qué compra realmente el peón c, qué significa la Siciliana abierta y cómo responder a las antisicilianas tranquilas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
        text: l(
          '…c5 does not copy White. It attacks d4 from the side and announces an unbalanced game: you are not defending passively, you are selling symmetry for counterplay.',
          '…c5 no copia a las blancas. Ataca d4 desde el flanco y anuncia una partida desequilibrada: no defiendes pasivamente, vendes la simetría a cambio de contrajuego.',
        ),
        arrows: arrows('threat', 'c5d4'),
        marks: marks('key', 'd4'),
      },
      {
        kind: 'quiz',
        fen: START,
        text: l('Why is a flank pawn such a strong fighting weapon here?', '¿Por qué un peón de flanco es un arma tan fuerte aquí?'),
        options: [
          l('It is already close to White’s king', 'Ya está cerca del rey blanco'),
          l('If it trades for White’s d-pawn, a side pawn has removed a centre pawn and opened the c-file', 'Si se cambia por el peón d blanco, un peón lateral eliminó un peón central y abrió la columna c'),
          l('It defends the black king before castling', 'Defiende al rey negro antes del enroque'),
        ],
        answer: 1,
        why: l(
          'The Sicilian bargain is asymmetry. Your c-pawn is less central than White’s d-pawn, so when they trade you keep more central influence and gain a half-open file.',
          'El trato siciliano es la asimetría. Tu peón c es menos central que el peón d blanco, así que cuando se cambian conservas más influencia central y ganas una columna semiabierta.',
        ),
        arrows: arrows('key', 'c5d4'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_OFFER,
        text: l('White offers the central trade that defines the Open Sicilian. Take it.', 'Las blancas ofrecen el cambio central que define la Siciliana abierta. Acéptalo.'),
        moves: uci(OPEN_OFFER, 'cxd4'),
        why: l(
          'This is the bargain: your c-pawn disappears, but so does White’s d-pawn. You get a half-open c-file and keep two central pawns against White’s one.',
          'Este es el trato: tu peón c desaparece, pero también el peón d blanco. Obtienes la columna c semiabierta y conservas dos peones centrales contra uno.',
        ),
        arrows: arrows('key', 'c5d4'),
        marks: marks('key', 'c5 d4'),
      },
      {
        kind: 'concept',
        fen: OPEN_TRADE,
        text: l(
          'Look at the centre after the trade. Black still has the d- and e-pawns; White only has the e-pawn. The cost is time: White develops faster and the knight on d4 is active.',
          'Mira el centro tras el cambio. Las negras aún tienen los peones d y e; las blancas solo el peón e. El coste es tiempo: las blancas desarrollan más rápido y el caballo de d4 está activo.',
        ),
        marks: marks('key', 'd6 e7 c5'),
        arrows: arrows('route', 'd4f5'),
      },
      {
        kind: 'concept',
        fen: OPEN_DEVELOPED,
        text: l(
          'White’s reward is piece activity. The knight sits in the middle and Black is behind in development. Your answer is not panic: …Nf6 attacks e4 and makes White spend time defending it.',
          'La recompensa blanca es la actividad. El caballo está en el centro y las negras van retrasadas en desarrollo. Tu respuesta no es pánico: …Cf6 ataca e4 y obliga a las blancas a defenderlo.',
        ),
        arrows: arrows('threat', 'f6e4'),
        marks: marks('key', 'e4 d4'),
      },
      {
        kind: 'quiz',
        fen: OPEN_TRADE,
        text: l('What makes the half-open c-file valuable?', '¿Qué hace valiosa a la columna c semiabierta?'),
        options: [
          l('It gives your queen and rooks a road toward White’s queenside and the c3-square', 'Da a tu dama y torres un camino hacia el flanco de dama blanco y la casilla c3'),
          l('It proves the c-pawn is still alive', 'Demuestra que el peón c sigue vivo'),
          l('It stops White from castling kingside', 'Impide que las blancas enroquen corto'),
        ],
        answer: 0,
        why: l(
          'Your rook and queen later live on c8, c7 or b6. If White castles long, the same file becomes a battering ram aimed at c3 and the king behind it.',
          'Tu torre y tu dama luego viven en c8, c7 o b6. Si las blancas enrocan largo, esa misma columna se convierte en ariete contra c3 y el rey detrás.',
        ),
        arrows: arrows('route', 'a8c8 c8c3'),
      },
      {
        kind: 'concept',
        fen: ALAPIN,
        text: l(
          '2.c3 is the Alapin: White wants d4 with a pawn recapture, avoiding your open Sicilian. But c3 does not develop a piece and blocks the knight’s best square.',
          '2.c3 es la Alapin: las blancas quieren d4 con recaptura de peón, evitando tu Siciliana abierta. Pero c3 no desarrolla una pieza y bloquea la mejor casilla del caballo.',
        ),
        arrows: arrows('plan', 'd2d4'),
        marks: marks('weak', 'c3'),
      },
      {
        kind: 'quiz',
        fen: ALAPIN,
        text: l('Why answer the Alapin with a quick …d5?', '¿Por qué responder a la Alapin con un rápido …d5?'),
        options: [
          l('White spent a tempo on c3, so Black can fight for the centre before the ideal pawn pair appears', 'Las blancas gastaron un tiempo en c3, así que las negras pueden luchar por el centro antes de que aparezca la pareja ideal de peones'),
          l('It immediately checkmates White', 'Da mate inmediato a las blancas'),
          l('It keeps every piece on the back rank', 'Mantiene todas las piezas en la última fila'),
        ],
        answer: 0,
        why: l(
          'Anti-Sicilians are not magic. If White spends time arranging pawns instead of developing, you must use that tempo to strike the centre yourself.',
          'Las antisicilianas no son magia. Si las blancas pierden tiempo ordenando peones en vez de desarrollar, debes usar ese tiempo para golpear tú el centro.',
        ),
        arrows: arrows('key', 'd7d5'),
      },
      {
        kind: 'concept',
        fen: OPEN_DEVELOPED,
        text: l(
          'Now choose a flavour. …a6 is the flexible Najdorf, …g6 is the Dragon with a long-diagonal bishop, and …Nc6 is the Classical path. The first moves are shared; the plans are not.',
          'Ahora elige un sabor. …a6 es la flexible Najdorf, …g6 es la Dragón con un alfil de gran diagonal y …Cc6 es el camino clásico. Las primeras jugadas se comparten; los planes no.',
        ),
        arrows: arrows('plan', 'a7a6 g7g6 b8c6'),
      },
    ],
  },
  {
    id: 'sicilian-2',
    category: 'systems',
    system: 'sicilian',
    level: 2,
    side: 'b',
    title: l('Sicilian: the freeing break', 'Siciliana: la ruptura liberadora'),
    intro: l(
      'Sicilian middlegames are about timing. Learn what …a6 and …e5 really do, why the c-file becomes a race weapon, and when the …d5 break changes everything.',
      'Los medios juegos sicilianos dependen del momento. Aprende qué hacen realmente …a6 y …e5, por qué la columna c se vuelve un arma de carrera y cuándo la ruptura …d5 lo cambia todo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NAJDORF,
        text: l(
          'The Najdorf’s little …a6 looks slow. It controls b5, prepares …b5, and keeps knights and bishops away from the backward d6-pawn. Small pawn, huge job.',
          'El pequeño …a6 de la Najdorf parece lento. Controla b5, prepara …b5 y mantiene caballos y alfiles lejos del peón atrasado d6. Peón pequeño, trabajo enorme.',
        ),
        marks: marks('key', 'a6 b5'),
        arrows: arrows('plan', 'b7b5'),
      },
      {
        kind: 'quiz',
        fen: NAJDORF,
        text: l('What is the real point of …a6?', '¿Cuál es el verdadero objetivo de …a6?'),
        options: [
          l('It controls b5 and prepares queenside expansion', 'Controla b5 y prepara la expansión en el flanco de dama'),
          l('It attacks White’s king directly', 'Ataca directamente al rey blanco'),
          l('It is only a waiting move', 'Es solo una jugada de espera'),
        ],
        answer: 0,
        why: l(
          '…a6 is both shield and spear. White pieces cannot use b5 easily, while …b5 can gain space and chase the knight that defends White’s centre.',
          '…a6 es escudo y lanza. Las piezas blancas no pueden usar b5 fácilmente, mientras …b5 gana espacio y expulsa al caballo que defiende el centro blanco.',
        ),
        arrows: arrows('key', 'a6b5'),
      },
      {
        kind: 'concept',
        fen: NAJDORF_E5,
        text: l(
          '…e5 kicks the strong knight, but it leaves the d5-square behind. Sicilian players accept that hole when active pieces and a later …d5 break can erase the damage.',
          '…e5 expulsa al caballo fuerte, pero deja atrás la casilla d5. Los sicilianos aceptan ese hueco cuando las piezas activas y una posterior ruptura …d5 pueden borrar el daño.',
        ),
        marks: [...marks('weak', 'd5'), ...marks('key', 'e5')],
        arrows: arrows('plan', 'd6d5'),
      },
      {
        kind: 'concept',
        fen: DRAGON,
        text: l(
          'White has castled long in the Dragon. This is a race, not a siege: your queen and rooks swarm the c-file while White throws pawns at your king. Counterplay is survival.',
          'Las blancas enrocaron largo en la Dragón. Es una carrera, no un asedio: tu dama y torres invaden la columna c mientras las blancas lanzan peones contra tu rey. El contrajuego es supervivencia.',
        ),
        arrows: [...arrows('route', 'd8a5'), ...arrows('plan', 'b7b5 a7a6')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: DRAGON,
        text: l('Why is passive defence usually losing in opposite-side castling?', '¿Por qué la defensa pasiva suele perder con enroques opuestos?'),
        options: [
          l('The attacks are pawn races; the side that only defends arrives too late', 'Los ataques son carreras de peones; quien solo defiende llega demasiado tarde'),
          l('Castling queenside is illegal in the Sicilian', 'El enroque largo es ilegal en la Siciliana'),
          l('Black must trade queens immediately', 'Las negras deben cambiar damas de inmediato'),
        ],
        answer: 0,
        why: l(
          'You cannot build a wall against a pawn storm forever. You need your own threats on the c-file and in the centre so White must spend moves defending too.',
          'No puedes construir un muro eterno contra una avalancha de peones. Necesitas tus propias amenazas en la columna c y el centro para que las blancas también gasten tiempos defendiendo.',
        ),
        arrows: arrows('threat', 'h2h4 g2g4'),
      },
      {
        kind: 'puzzle',
        fen: D5_BREAK,
        text: l('Your pieces are developed and the backward pawn is ready to vanish. Find the jailbreak.', 'Tus piezas están desarrolladas y el peón atrasado está listo para desaparecer. Encuentra la fuga.'),
        moves: uci(D5_BREAK, 'd5'),
        why: l(
          '…d5! erases the backward pawn, opens your bishops, and challenges e4 before White can clamp d5. Timing is everything: too early, the same move just loses a pawn.',
          '¡…d5! borra el peón atrasado, abre tus alfiles y desafía e4 antes de que las blancas controlen d5. El momento lo es todo: demasiado pronto, la misma jugada solo pierde un peón.',
        ),
        arrows: arrows('key', 'd6d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QB6,
        text: l('White’s knight and b-pawn are both loose. Use the queen to attack both.', 'El caballo y el peón b blancos están flojos. Usa la dama para atacar ambos.'),
        moves: uci(QB6, 'Qb6'),
        why: l(
          '…Qb6! attacks d4 and b2. This is not a cheap trick by itself: it forces White to solve two problems and often costs the move Nb3 or another tempo.',
          '¡…Db6! ataca d4 y b2. No es un truco barato por sí solo: obliga a las blancas a resolver dos problemas y a menudo cuesta la jugada Cb3 u otro tiempo.',
        ),
        arrows: arrows('threat', 'b6d4 b6b2'),
        marks: marks('weak', 'b2 d4'),
      },
      {
        kind: 'concept',
        fen: CLOSED,
        text: l(
          'If White refuses d4 with the Closed Sicilian, do not play by rote. There is no open c-file yet. Expand with …a6 and …b5, or prepare a central …d5 strike.',
          'Si las blancas rechazan d4 con la Siciliana cerrada, no juegues por inercia. Aún no hay columna c abierta. Expándete con …a6 y …b5, o prepara el golpe central …d5.',
        ),
        arrows: arrows('plan', 'a7a6 b7b5 d7d5'),
        marks: marks('key', 'd5 b5'),
      },
    ],
  },
  {
    id: 'sicilian-3',
    category: 'systems',
    system: 'sicilian',
    level: 3,
    side: 'b',
    title: l('Sicilian traps and counterpunches', 'Trampas y contragolpes sicilianos'),
    intro: l(
      'The Sicilian punishes greed at speed. These tactics come straight from its structures: loose knights, the e4-pawn, the c-file, and White’s king behind c3.',
      'La Siciliana castiga la avaricia a toda velocidad. Estas tácticas nacen de sus estructuras: caballos flojos, el peón e4, la columna c y el rey blanco detrás de c3.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DRAGON_SAC,
        text: l(
          'Most Sicilian traps punish greed. White grabs a pawn, queen or piece before finishing development, and your open lines suddenly matter. Look for loose knights and the king behind c3.',
          'La mayoría de las trampas sicilianas castigan la avaricia. Las blancas toman un peón, dama o pieza antes de terminar el desarrollo, y tus líneas abiertas cobran importancia. Busca caballos flojos y al rey detrás de c3.',
        ),
        marks: marks('weak', 'c3 b2'),
        arrows: arrows('route', 'a5c3 c4c3'),
      },
      {
        kind: 'puzzle',
        fen: ALAPIN_TRAP,
        text: l('White attacks your queen but forgets the pin. Take the loose knight first.', 'Las blancas atacan tu dama pero olvidan la clavada. Toma primero el caballo flojo.'),
        moves: uci(ALAPIN_TRAP, 'Bxf3 Nxd5 Bxd1'),
        why: l(
          'Bxf3! removes the knight. If White greedily takes your queen, Bxd1 takes theirs first; Black emerges with an extra minor piece. Loose queens need loose-piece awareness.',
          '¡Axf3! elimina el caballo. Si las blancas toman tu dama con avaricia, Axd1 toma primero la suya; las negras quedan con pieza menor de más. Las damas flojas exigen vigilar piezas flojas.',
        ),
        arrows: arrows('key', 'g4f3 f3d1'),
      },
      {
        kind: 'puzzle',
        fen: ROSSOLIMO,
        text: l('White just grabbed the e5-pawn with the knight. Show why greed loses.', 'Las blancas acaban de tomar el peón e5 con el caballo. Muestra por qué la avaricia pierde.'),
        moves: uci(ROSSOLIMO, 'Bxe5'),
        why: l(
          'The fianchetto bishop was already watching e5. White’s knight captured a pawn but had no defender, so Black simply wins a piece.',
          'El alfil fianchettado ya vigilaba e5. El caballo blanco capturó un peón pero no tenía defensor, así que las negras simplemente ganan una pieza.',
        ),
        arrows: arrows('key', 'g7e5'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: WING,
        text: l('The wing gambit pulls your pawn sideways. Answer flank play with the centre.', 'El gambito de ala desvía tu peón hacia el flanco. Responde al juego lateral con el centro.'),
        moves: uci(WING, 'd5'),
        why: l(
          '…d5! is the punishment. White is spending moves on the rim, so you open the centre before the queenside pawns become a real attack.',
          '¡…d5! es el castigo. Las blancas gastan tiempos en el borde, así que abres el centro antes de que los peones de dama se vuelvan un ataque real.',
        ),
        arrows: arrows('key', 'd7d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: DRAGON_SAC,
        text: l('White’s king hides behind the c3-knight. Rip the wall open with the Dragon exchange sacrifice.', 'El rey blanco se esconde detrás del caballo de c3. Rompe el muro con el sacrificio de calidad de la Dragón.'),
        moves: uci(DRAGON_SAC, 'Rxc3'),
        why: l(
          'Rxc3! gives rook for knight, but bxc3 leaves White’s king facing your queen and rooks on broken pawns. In the Dragon this is a plan, not a random sacrifice.',
          '¡Txc3! entrega torre por caballo, pero bxc3 deja al rey blanco frente a tu dama y torres con peones rotos. En la Dragón es un plan, no un sacrificio aleatorio.',
        ),
        arrows: arrows('key', 'c4c3'),
        marks: marks('weak', 'c3 b2 a3'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_TRAP,
        text: l('White can take your knight on d7. First take the bishop, then chase the greedy queen.', 'Las blancas pueden tomar tu caballo de d7. Toma primero el alfil y luego persigue a la dama avara.'),
        moves: uci(QUEEN_TRAP, 'Bxf6 Qxd7 Rfd8'),
        why: l(
          'Bxf6! is a queen trap. If Qxd7, Rfd8 pins the queen to the d-file; the escape squares are covered by Black’s pieces, and White must pay heavily to save her.',
          '¡Axf6! es una trampa de dama. Si Dxd7, Tfd8 clava a la dama en la columna d; las casillas de escape están cubiertas por las piezas negras y salvarla cuesta muy caro.',
        ),
        arrows: arrows('key', 'e7f6 f8d8'),
        marks: marks('weak', 'd7'),
      },
      {
        kind: 'quiz',
        fen: QUEEN_TRAP,
        text: l('What do these Sicilian traps have in common?', '¿Qué tienen en común estas trampas sicilianas?'),
        options: [
          l('White grabs material or space before development, and Black answers through open lines', 'Las blancas toman material o espacio antes del desarrollo, y las negras responden por líneas abiertas'),
          l('Black memorises twenty computer moves', 'Las negras memorizan veinte jugadas de computadora'),
          l('The c-pawn always returns to c5', 'El peón c siempre vuelve a c5'),
        ],
        answer: 0,
        why: l(
          'The Sicilian’s imbalance is fuel. When White spends time grabbing, your half-open files, active bishops and central breaks become tactical weapons.',
          'El desequilibrio siciliano es combustible. Cuando las blancas gastan tiempo tomando, tus columnas semiabiertas, alfiles activos y rupturas centrales se vuelven armas tácticas.',
        ),
      },
    ],
  },
]
