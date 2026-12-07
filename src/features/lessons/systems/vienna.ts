import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "The Vienna" crash course and Levy Rozman's Vienna chapter in
// "How to Win at Chess" (the gambit, copycat trap, and practical statistics). All teaching text is original.

const OPENING = after('e4 e5 Nc3')
const GAMBIT = after('e4 e5 Nc3 Nf6 f4')
const ACCEPTED = after('e4 e5 Nc3 Nf6 f4 exf4')
const BROAD_CENTRE = after('e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4')
const MAINLINE = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4')
const COPYCAT = after('e4 e5 Nc3 Nc6 Bc4 Bc5')
const MAIN_RECAP = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3')
const MAIN_CENTER = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3')
const C5_LINE = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5')
const WRONG_DECLINE = after('e4 e5 Nc3 Nf6 f4 Nc6')
const CORRECT_DECLINE = after('e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5')
const COPY_QF6 = after('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6')
const COPY_DEEP = after('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4')
const FRANKENSTEIN = after('e4 e5 Nc3 Nf6 Bc4 Nxe4')
const FRANKENSTEIN_NB5 = after('e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6')

export const VIENNA_INFO: SystemInfo = {
  id: 'vienna',
  side: 'w',
  family: 'white-e4',
  name: l('Vienna Game', 'Vienesa'),
  tagline: l('Delay Nf3, strike with f4 — and let greedy copycats fall into the net', 'Retrasa Cf3, golpea con f4 y deja que los imitadores codiciosos caigan en la red'),
}

export const VIENNA: Lesson[] = [
  {
    id: 'vienna-1',
    category: 'systems',
    system: 'vienna',
    level: 1,
    side: 'w',
    title: l('The Vienna: delay, then strike', 'La Vienesa: retrasa y luego golpea'),
    intro: l(
      'The Vienna hides a punch behind a quiet second move. Learn why White delays Nf3, when f4 becomes a gambit, and why accepting it is so dangerous.',
      'La Vienesa esconde un golpe tras una segunda jugada tranquila. Aprende por qué las blancas retrasan Cf3, cuándo f4 se convierte en gambito y por qué aceptarlo es tan peligroso.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: OPENING,
        text: l(
          'Nc3 looks modest, but it is a move-order weapon. The knight guards e4 and eyes d5 while you keep Nf3 in reserve, so f4 or an early queen jump can arrive before Black expects it.',
          'Cc3 parece modesto, pero es un arma de orden de jugadas. El caballo defiende e4 y mira d5 mientras guardas Cf3 en reserva, así que f4 o un salto temprano de dama pueden llegar antes de lo esperado.',
        ),
        arrows: [...arrows('key', 'b1c3'), ...arrows('plan', 'f2f4')],
        marks: marks('key', 'e4 d5'),
      },
      {
        kind: 'concept',
        fen: GAMBIT,
        text: l(
          'Against …Nf6, f4 is the Vienna Gambit. You attack the e5 pawn, fight for the centre, and open the f-file before your king’s knight has even moved.',
          'Contra …Cf6, f4 es el Gambito Vienés. Atacas el peón e5, luchas por el centro y abres la columna f antes incluso de mover el caballo del rey.',
        ),
        arrows: [...arrows('key', 'f2f4'), ...arrows('threat', 'f4e5')],
        marks: marks('key', 'f4 e5'),
      },
      {
        kind: 'quiz',
        fen: GAMBIT,
        text: l('Why is grabbing the f4 pawn so dangerous for Black?', '¿Por qué es tan peligroso para las negras tomar el peón de f4?'),
        options: [
          l('e5 kicks the knight back, then White builds a broad centre with a lead in development', 'e5 expulsa al caballo, y luego las blancas construyen un centro amplio con ventaja de desarrollo'),
          l('The f4 pawn is poisoned because the queen can take it immediately', 'El peón f4 está envenenado porque la dama puede tomarlo de inmediato'),
          l('It is not dangerous; Black simply keeps a free pawn', 'No es peligroso; las negras simplemente quedan con un peón gratis'),
        ],
        answer: 0,
        why: l(
          'After …exf4, e5! wins a tempo on the knight. Black’s pieces retreat while d4 and Nf3 build exactly the kind of centre a gambit is supposed to buy.',
          'Tras …exf4, ¡e5! gana un tiempo sobre el caballo. Las piezas negras retroceden mientras d4 y Cf3 construyen exactamente el tipo de centro que un gambito debe comprar.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('plan', 'd2d4')],
      },
      {
        kind: 'puzzle',
        fen: ACCEPTED,
        text: l('Black accepted the gambit. Show why the pawn was never really free.', 'Las negras aceptaron el gambito. Demuestra por qué el peón nunca fue realmente gratis.'),
        moves: uci(ACCEPTED, 'e5 Ng8 Nf3'),
        why: l(
          'e5! first: the knight has no forward square and must go home. Then Nf3 stops …Qh4+, develops, and leaves White dominating the centre despite being a pawn down.',
          '¡e5! primero: el caballo no tiene casillas hacia delante y debe volver a casa. Luego Cf3 evita …Dh4+, desarrolla y deja a las blancas dominando el centro pese al peón de menos.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('route', 'f6g8'), ...arrows('plan', 'g1f3')],
        marks: marks('key', 'h4 d4'),
      },
      {
        kind: 'concept',
        fen: BROAD_CENTRE,
        text: l(
          'This is the gambit’s receipt: Black kept f4, but White owns d4 and e5, has two pieces out, and can often win the pawn back with Bxf4 or pressure down the centre.',
          'Este es el recibo del gambito: las negras conservaron f4, pero las blancas dominan d4 y e5, tienen dos piezas fuera y a menudo recuperan el peón con Axf4 o presión central.',
        ),
        arrows: [...arrows('key', 'd2d4'), ...arrows('plan', 'c1f4')],
        marks: marks('key', 'd4 e5'),
      },
      {
        kind: 'concept',
        fen: MAINLINE,
        text: l(
          'The correct counter is …d5. After fxe5 Nxe4, Black has returned the pawn and placed a knight in your kitchen. The direct answer is Qf3: attack the intruder at once.',
          'El contragolpe correcto es …d5. Tras fxe5 Cxe4, las negras devolvieron el peón y colocaron un caballo en tu cocina. La respuesta directa es Df3: ataca al intruso de inmediato.',
        ),
        arrows: [...arrows('threat', 'e4c3'), ...arrows('key', 'd1f3')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: MAINLINE,
        text: l('What makes Qf3 the practical answer to the knight on e4?', '¿Qué convierte a Df3 en la respuesta práctica al caballo de e4?'),
        options: [
          l('It attacks the knight immediately and keeps the initiative moving', 'Ataca el caballo de inmediato y mantiene la iniciativa en movimiento'),
          l('It defends f4 so White can hide the extra pawn forever', 'Defiende f4 para que las blancas escondan el peón extra para siempre'),
          l('It prepares an immediate queen trade no matter what Black does', 'Prepara un cambio inmediato de damas haga lo que haga el negro'),
        ],
        answer: 0,
        why: l(
          'The knight is the only black piece inside your position. Qf3 asks it a question now; how it moves or captures determines whether you rebuild with bxc3, dxc3, or a pin.',
          'El caballo es la única pieza negra dentro de tu posición. Df3 le hace una pregunta ahora; cómo se mueva o capture determina si reconstruyes con bxc3, dxc3 o una clavada.',
        ),
        arrows: arrows('key', 'd1f3 f3e4'),
      },
      {
        kind: 'concept',
        fen: COPYCAT,
        text: l(
          'If Black copies with …Nc6 and …Bc5, the mirror cracks. Because your knight is not on f3, Qg4 can jump out early and attack g7 before Black has a comfortable defence.',
          'Si las negras copian con …Cc6 y …Ac5, el espejo se rompe. Como tu caballo no está en f3, Dg4 puede saltar pronto y atacar g7 antes de que las negras tengan una defensa cómoda.',
        ),
        arrows: [...arrows('key', 'd1g4'), ...arrows('threat', 'g4g7')],
        marks: marks('weak', 'g7'),
      },
    ],
  },
  {
    id: 'vienna-2',
    category: 'systems',
    system: 'vienna',
    level: 2,
    side: 'w',
    title: l('Vienna plans: centre first', 'Planes de la Vienesa: primero el centro'),
    intro: l(
      'The Vienna is not one trick. Against the main line you rebuild a pawn chain, against slow defences you develop and open the f-file, and against mistakes you chase knights.',
      'La Vienesa no es un solo truco. Contra la línea principal reconstruyes una cadena de peones; contra defensas lentas desarrollas y abres la columna f; contra errores persigues caballos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN_CENTER,
        text: l(
          'After …Nxc3, taking with the b-pawn is often the practical choice. It looks ugly, but c3 supports d4; together with e5 it forms a chain that grabs space and restricts Black.',
          'Tras …Cxc3, tomar con el peón b suele ser la opción práctica. Parece feo, pero c3 apoya d4; junto con e5 forma una cadena que gana espacio y restringe a las negras.',
        ),
        arrows: [...arrows('key', 'b2c3'), ...arrows('plan', 'd2d4')],
        marks: marks('key', 'c3 d4 e5'),
      },
      {
        kind: 'concept',
        fen: C5_LINE,
        text: l(
          'Black’s …c5 attacks your chain before you complete it. Do not rush d4 and hang the centre; Qg3 hits g7 and makes Black’s undeveloped kingside the new problem.',
          'El …c5 negro ataca tu cadena antes de que la completes. No corras con d4 y cuelgues el centro; Dg3 golpea g7 y convierte el flanco de rey no desarrollado en el nuevo problema.',
        ),
        arrows: [...arrows('key', 'f3g3'), ...arrows('threat', 'g3g7')],
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'puzzle',
        fen: C5_LINE,
        text: l('Your centre is challenged by …c5. Choose the move that changes the target.', 'Tu centro está desafiado por …c5. Elige la jugada que cambia el objetivo.'),
        moves: uci(C5_LINE, 'Qg3'),
        why: l(
          'Qg3! stops easy development because g7 is loose. Black must solve the kingside first, while your centre survives and Nf3, Bb5, or d4 can come at the right moment.',
          '¡Dg3! impide el desarrollo fácil porque g7 está suelto. Las negras deben resolver primero el flanco de rey, mientras tu centro sobrevive y Cf3, Ab5 o d4 pueden llegar en el momento correcto.',
        ),
        arrows: [...arrows('key', 'f3g3'), ...arrows('threat', 'g3g7')],
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'concept',
        fen: WRONG_DECLINE,
        text: l(
          '…Nc6 looks like a calm decline, but it does not fight the gambit. The e5 pawn is still loose, and taking it now comes with tempo because Black’s knight must move again.',
          '…Cc6 parece una declinación tranquila, pero no combate el gambito. El peón e5 sigue suelto, y tomarlo ahora viene con tiempo porque el caballo negro debe moverse otra vez.',
        ),
        arrows: [...arrows('threat', 'f4e5'), ...arrows('route', 'c6e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: WRONG_DECLINE,
        text: l('Punish the passive decline. Capture with tempo, then build the centre.', 'Castiga la declinación pasiva. Captura con tiempo y luego construye el centro.'),
        moves: uci(WRONG_DECLINE, 'fxe5 Nxe5 d4'),
        why: l(
          'fxe5! forces the knight onto e5, then d4 attacks it again while seizing the middle. White wins time, space, and a clean development advantage for nothing.',
          '¡fxe5! obliga al caballo a ir a e5; luego d4 lo ataca otra vez mientras ocupa el centro. Las blancas ganan tiempo, espacio y una clara ventaja de desarrollo por nada.',
        ),
        arrows: [...arrows('key', 'f4e5'), ...arrows('threat', 'd2d4')],
        marks: marks('key', 'd4 e4'),
      },
      {
        kind: 'quiz',
        fen: MAIN_RECAP,
        text: l('Black’s knight just took your knight on c3. Why is recapturing with the b-pawn usually the plan?', 'El caballo negro acaba de tomar tu caballo en c3. ¿Por qué recapturar con el peón b suele ser el plan?'),
        options: [
          l('It rebuilds a broad centre and prepares d4', 'Reconstruye un centro amplio y prepara d4'),
          l('It keeps the queen trapped on f3 forever', 'Mantiene a la dama atrapada en f3 para siempre'),
          l('It is the only legal recapture in the position', 'Es la única recaptura legal en la posición'),
        ],
        answer: 0,
        why: l(
          'bxc3 accepts doubled pawns because they work: c3 supports d4, and the c3-d4-e5 chain gives space. The exact recapture can change with Black’s setup, so understand the purpose.',
          'bxc3 acepta peones doblados porque trabajan: c3 apoya d4, y la cadena c3-d4-e5 da espacio. La recaptura exacta puede cambiar según la configuración negra, así que entiende el propósito.',
        ),
        arrows: [...arrows('key', 'b2c3'), ...arrows('plan', 'd2d4')],
      },
      {
        kind: 'concept',
        fen: CORRECT_DECLINE,
        text: l(
          '…d6 is the sound decline. Now develop naturally: Bb5 or Bc4, d3, castle, and only then use the f-file. The Vienna gives pressure, not a forced knockout every game.',
          '…d6 es la declinación correcta. Ahora desarrolla naturalmente: Ab5 o Ac4, d3, enroque, y solo después usa la columna f. La Vienesa da presión, no un nocaut forzado en cada partida.',
        ),
        arrows: [...arrows('key', 'f1b5'), ...arrows('plan', 'd2d3 e1g1')],
        marks: marks('key', 'f4 f5'),
      },
    ],
  },
  {
    id: 'vienna-3',
    category: 'systems',
    system: 'vienna',
    level: 3,
    side: 'w',
    title: l('Vienna traps: the queen net', 'Trampas de la Vienesa: la red de dama'),
    intro: l(
      'The Vienna’s traps are educational because they punish real mistakes: copying blindly, grabbing poisoned pawns, and grabbing e4 without knowing the Frankenstein-Dracula line.',
      'Las trampas de la Vienesa enseñan porque castigan errores reales: copiar ciegamente, tomar peones envenenados y capturar e4 sin conocer la línea Frankenstein-Drácula.',
    ),
    steps: [
      {
        kind: 'puzzle',
        fen: COPYCAT,
        text: l('Black copied your setup. Use the move that is possible only because Nf3 was delayed.', 'Las negras copiaron tu estructura. Usa la jugada posible solo porque Cf3 fue retrasado.'),
        moves: uci(COPYCAT, 'Qg4'),
        why: l(
          'Qg4! attacks g7 before Black is organised. The copycat position looks symmetrical, but your queen is already outside while Black’s pieces still block their own defences.',
          '¡Dg4! ataca g7 antes de que las negras estén organizadas. La posición imitada parece simétrica, pero tu dama ya está fuera mientras las piezas negras bloquean sus propias defensas.',
        ),
        arrows: [...arrows('key', 'd1g4'), ...arrows('threat', 'g4g7')],
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'concept',
        fen: COPY_QF6,
        text: l(
          '…Qf6 defends g7 and attacks f2, so Black feels clever. The key point is that one knight jump hits both the queen and the c7 square behind it.',
          '…Df6 defiende g7 y ataca f2, así que las negras se sienten listas. La clave es que un solo salto de caballo golpea tanto a la dama como a la casilla c7 detrás de ella.',
        ),
        arrows: [...arrows('key', 'c3d5'), ...arrows('threat', 'd5f6 d5c7')],
        marks: marks('weak', 'c7 f2'),
      },
      {
        kind: 'puzzle',
        fen: COPY_QF6,
        text: l('Black thinks f2 is the whole story. Start the queen hunt with one knight jump.', 'Las negras creen que f2 lo es todo. Empieza la caza de dama con un salto de caballo.'),
        moves: uci(COPY_QF6, 'Nd5'),
        why: l(
          'Nd5! attacks the queen and c7 at once. If Black grabs f2 anyway, the queen leaves the centre and steps into a net: Kd1, Nh3, d3, and c3 close the exits.',
          '¡Cd5! ataca la dama y c7 a la vez. Si las negras toman f2 igualmente, la dama abandona el centro y entra en una red: Rd1, Ch3, d3 y c3 cierran las salidas.',
        ),
        arrows: [...arrows('key', 'c3d5'), ...arrows('threat', 'd5f6 d5c7')],
      },
      {
        kind: 'puzzle',
        fen: COPY_DEEP,
        text: l('The black queen is deep in your camp but almost out of squares. Close the net.', 'La dama negra está profundamente en tu campo pero casi sin casillas. Cierra la red.'),
        moves: uci(COPY_DEEP, 'd3'),
        why: l(
          'd3! takes away the queen’s remaining breathing room and prepares c3. Winning a queen by restricting squares, not by chasing it wildly, is the real lesson of the trap.',
          '¡d3! quita a la dama su último aire y prepara c3. Ganar una dama restringiendo casillas, no persiguiéndola como loco, es la verdadera lección de la trampa.',
        ),
        arrows: [...arrows('key', 'd2d3'), ...arrows('plan', 'c2c3')],
        marks: marks('weak', 'd4 c5 e4'),
      },
      {
        kind: 'quiz',
        fen: FRANKENSTEIN,
        text: l('Black grabbed e4 in the Frankenstein-Dracula line. Which move keeps the initiative?', 'Las negras tomaron e4 en la línea Frankenstein-Drácula. ¿Qué jugada mantiene la iniciativa?'),
        options: [
          l('Qh5 — attack before the knight settles', 'Dh5 — atacar antes de que el caballo se asiente'),
          l('Nxe4 — win the piece straight back', 'Cxe4 — recuperar la pieza directamente'),
          l('Nf3 — develop and forget the pawn', 'Cf3 — desarrollar y olvidar el peón'),
        ],
        answer: 0,
        why: l(
          'Qh5! is the awareness move. Nxe4? is met by …d5, forking your pieces; instead Qh5 forces the knight backward and leads into the sharp Frankenstein-Dracula battle on your terms.',
          '¡Dh5! es la jugada clave. ¿Cxe4? recibe …d5, con tenedor contra tus piezas; en cambio Dh5 obliga al caballo a retroceder y entra en la afilada batalla Frankenstein-Drácula en tus términos.',
        ),
        arrows: [...arrows('key', 'd1h5'), ...arrows('threat', 'h5e5')],
      },
      {
        kind: 'puzzle',
        fen: FRANKENSTEIN_NB5,
        text: l('The knight has retreated to d6, but Black’s queenside is still asleep. Find the pressure move.', 'El caballo retrocedió a d6, pero el flanco de dama negro sigue dormido. Encuentra la jugada de presión.'),
        moves: uci(FRANKENSTEIN_NB5, 'Nb5'),
        why: l(
          'Nb5! attacks c7 before Black can coordinate. The point of the line is not an immediate mate; it is relentless pressure against a side that moved pieces backward to defend.',
          '¡Cb5! ataca c7 antes de que las negras puedan coordinarse. La clave de la línea no es un mate inmediato; es presión implacable contra un bando que movió piezas hacia atrás para defenderse.',
        ),
        arrows: [...arrows('key', 'c3b5'), ...arrows('threat', 'b5c7')],
        marks: marks('weak', 'c7'),
      },
    ],
  },
]
