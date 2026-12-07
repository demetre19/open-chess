import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: Kiril Georgiev, Fighting the London System (primary); GothamChess
// "A Weapon Against the London System" and London-system videos for White's plans. Text is original.

export const ANTI_LONDON_INFO: SystemInfo = {
  id: 'anti-london',
  side: 'b',
  family: 'vs-d4',
  name: { en: 'Fighting the London', es: 'Contra el sistema Londres' },
  tagline: { en: 'Hit b2 and d4, hunt the bishop, keep …e5 alive', es: 'Presiona b2 y d4, caza el alfil y guarda …e5' },
}

const QB6 = after('d4 d5 Bf4 c5 e3 Nc6 Nf3 Nf6 c3 Qb6')
const C4TRICK = after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2')
const NH5_TIMING = after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O Nbd2')
const ACCEL_QD7 = after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3')
const E4_BREAK = after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4')
const BD3_TRAP = after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Nh4 Be4 f3')
const LAZY_E5 = after('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6 Nd2')
const GREEDY_B4 = after('d4 d5 Nf3 Nf6 Bf4 c5 dxc5 Nc6 b4')
const ALBIN_E4 = after('d4 d5 Bf4 c5 e4')
const QUEEN_GREED = after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Ngf3 e6 Qa4 Nd7 Bb5 Rc8 Bxc6 Rxc6 Qxa7')

export const ANTI_LONDON: Lesson[] = [
  {
    id: 'anti-london-1',
    category: 'systems',
    system: 'anti-london',
    level: 1,
    side: 'b',
    title: l('Hit the London center', 'Golpea el centro del Londres'),
    intro: l(
      'The London wants a quiet pyramid. Do not admire it: attack d4 with …c5, attack loose b2 with …Qb6, and keep a central break ready.',
      'El Londres quiere una pirámide tranquila. No la admires: ataca d4 con …c5, presiona el vulnerable b2 con …Db6 y guarda una ruptura central.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5'),
        text: l(
          'Meet the bishop sortie with …c5 at once. The London bishop has left the queenside, so d4 is no longer a quiet rock: it is your first target.',
          'Responde a la salida del alfil con …c5 de inmediato. El alfil del Londres dejó el flanco de dama, así que d4 ya no es una roca tranquila: es tu primer objetivo.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: QB6,
        text: l(
          '…Nc6, …Nf6 and …Qb6 create a crossfire. The queen hits b2, while the knight and c-pawn keep asking questions about d4. White must defend before finishing the pyramid.',
          '…Cc6, …Cf6 y …Db6 crean un fuego cruzado. La dama ataca b2, mientras el caballo y el peón c siguen preguntando por d4. Las blancas deben defender antes de cerrar la pirámide.',
        ),
        arrows: [...arrows('threat', 'b6b2 b6d4 c6d4'), ...arrows('route', 'd8b6')],
        marks: [marks('weak', 'b2')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'quiz',
        fen: QB6,
        text: l('Why is …Qb6 so annoying here?', '¿Por qué es tan molesta …Db6 aquí?'),
        options: [
          l('It always wins the b2 pawn immediately', 'Siempre gana el peón de b2 de inmediato'),
          l('It attacks the square the London bishop abandoned and slows White’s setup', 'Ataca la casilla que el alfil del Londres abandonó y frena la estructura blanca'),
          l('It prepares to castle queenside', 'Prepara el enroque largo'),
        ],
        answer: 1,
        why: l(
          'The bishop on f4 no longer guards b2, so White must spend a tempo on Qb3, Rb1 or a knight move. You are not automatically grabbing b2; you are making White’s “automatic” moves impossible.',
          'El alfil de f4 ya no defiende b2, así que las blancas deben gastar un tiempo en Db3, Tb1 o una jugada de caballo. No vas a capturar b2 automáticamente; haces imposibles las jugadas “automáticas” blancas.',
        ),
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'concept',
        fen: C4TRICK,
        text: l(
          'When Qb3 appears, …c4 can kick the queen and fix the queenside. Then …Bf5 is the trick — but only when your knight on f6 guards d5. Timing beats habit.',
          'Cuando aparece Db3, …c4 puede expulsar a la dama y fijar el flanco de dama. Luego …Af5 es el truco, pero solo cuando tu caballo de f6 defiende d5. La sincronización vence a la costumbre.',
        ),
        arrows: [...arrows('plan', 'c5c4 c8f5'), ...arrows('key', 'f6d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: C4TRICK,
        text: l('Use the exact move order. Develop the bishop, then start hunting White’s bishop.', 'Usa el orden exacto. Desarrolla el alfil y luego empieza a cazar el alfil blanco.'),
        moves: uci(C4TRICK, 'Bf5 Qc1 Nh5'),
        why: l(
          '…Bf5! works because Qxd5 is met by …Nxd5. After White retreats, …Nh5 attacks the f4 bishop. White must either surrender it or retreat again — the London loses its favourite piece.',
          '¡…Af5! funciona porque Dxd5 recibe …Cxd5. Tras la retirada blanca, …Ch5 ataca el alfil de f4. Las blancas deben entregarlo o retroceder otra vez: el Londres pierde su pieza favorita.',
        ),
        arrows: arrows('route', 'f6h5 f5e4'),
        marks: marks('key', 'f4'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6'),
        text: l(
          'A sharper move order delays …Nf6 and plays …f6. The point is not the pawn itself: it keeps …e5 alive, so Black can seize the centre instead of begging for equality.',
          'Un orden más agudo retrasa …Cf6 y juega …f6. La clave no es el peón mismo: mantiene viva …e5, para que las negras conquisten el centro en vez de pedir tablas.',
        ),
        arrows: [...arrows('plan', 'f7f6 e7e5'), ...arrows('key', 'c6d4')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O'),
        text: l(
          'The fianchetto is the calm antidote. The g7 bishop protects the king and eyes the centre; …c5, …b6 and …Nc6 follow. You give White no easy attacking target.',
          'El fianchetto es el antídoto tranquilo. El alfil de g7 protege al rey y mira el centro; siguen …c5, …b6 y …Cc6. No regalas a las blancas un objetivo fácil de ataque.',
        ),
        arrows: [...arrows('route', 'f8g7'), ...arrows('plan', 'c7c5 b7b6')],
        marks: marks('key', 'g7'),
      },
      {
        kind: 'quiz',
        fen: NH5_TIMING,
        text: l('White has just committed the knight to d2. Why is …Nh5 attractive now?', 'Las blancas acaban de comprometer el caballo en d2. ¿Por qué es atractiva …Ch5 ahora?'),
        options: [
          l('It wins the f4 bishop by force immediately', 'Gana el alfil de f4 por fuerza de inmediato'),
          l('White can no longer use the knight actively, so the bishop hunt costs little time', 'Las blancas ya no pueden usar ese caballo activamente, así que cazar el alfil cuesta poco tiempo'),
          l('It is always correct on move one', 'Siempre es correcta en la primera jugada'),
        ],
        answer: 1,
        why: l(
          '…Nh5 is a timing move. Too early, Be5 can be annoying and White’s pieces stay flexible. Once Nbd2 or c3 is committed, the knight hunt is much harder to meet and often removes White’s best minor piece.',
          '…Ch5 es una jugada de sincronización. Demasiado pronto, Ae5 puede ser molesto y las piezas blancas siguen flexibles. Cuando Cbd2 o c3 ya están jugados, la caza es mucho más difícil de responder y suele eliminar el mejor alfil blanco.',
        ),
        arrows: [...arrows('route', 'f6h5'), ...arrows('threat', 'h5f4')],
        marks: marks('key', 'f4'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O'),
        text: l(
          'Offer the dark-bishop trade with …Bd6, but do not rush …Bxg3. Taking too early opens the h-file for White. Make White decide whether to retreat, trade, or live with the tension.',
          'Ofrece el cambio de alfiles de casillas negras con …Ad6, pero no te apures con …Axg3. Cambiar demasiado pronto abre la columna h para las blancas. Haz que ellas decidan retirarse, cambiar o vivir con la tensión.',
        ),
        arrows: [...arrows('key', 'd6g3'), ...arrows('threat', 'h2h4')],
        marks: marks('key', 'd6'),
      },
    ],
  },
  {
    id: 'anti-london-2',
    category: 'systems',
    system: 'anti-london',
    level: 2,
    side: 'b',
    title: l('Pressure, tension, counterplay', 'Presión, tensión y contrajuego'),
    intro: l(
      'Now turn the opening hits into middlegame plans: when to use …Qb6, when to choose …Qd7, how the …c4 clamp works, and how to answer White’s central breaks.',
      'Ahora convierte los golpes de apertura en planes de medio juego: cuándo usar …Db6, cuándo elegir …Dd7, cómo funciona la pinza de …c4 y cómo responder a las rupturas blancas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Be2 O-O h3 Rfc8'),
        text: l(
          'The classical setup: queen safe, bishops out, rook on c8. Your next layer is …Qd8, …Bd6 and …b5. White has a pretty pyramid, but no free attack.',
          'La estructura clásica: dama segura, alfiles fuera y torre en c8. Tu siguiente capa es …Dd8, …Ad6 y …b5. Las blancas tienen una pirámide bonita, pero ningún ataque gratis.',
        ),
        arrows: [...arrows('plan', 'b6d8 f8d6 b7b5'), ...arrows('route', 'f8c8')],
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        fen: ACCEL_QD7,
        text: l(
          'Against the accelerated London, the rule changes. …Qd7 or …Qc8 protects b7 while keeping the c5 pawn alive. A premature …Qb6 can become a target instead of a weapon.',
          'Contra el Londres acelerado, la regla cambia. …Dd7 o …Dc8 protege b7 manteniendo vivo el peón c5. Una …Db6 prematura puede convertirse en objetivo en vez de arma.',
        ),
        arrows: [...arrows('key', 'd8d7'), ...arrows('plan', 'c5c4')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'quiz',
        fen: ACCEL_QD7,
        text: l('Why does Georgiev prefer …Qd7 here instead of copying …Qb6?', '¿Por qué prefiere Georgiev …Dd7 aquí en vez de copiar …Db6?'),
        options: [
          l('It defends b7 without releasing the queenside tension', 'Defiende b7 sin soltar la tensión del flanco de dama'),
          l('It attacks the f4 bishop', 'Ataca el alfil de f4'),
          l('It prevents White from castling', 'Impide que las blancas enroquen'),
        ],
        answer: 0,
        why: l(
          'The queen is a defender and a waiting piece on d7. You keep …c4 in reserve and avoid lines where Qxb6 plus Bc7 or dxc5 turns your queen sortie into a structural problem.',
          'La dama es defensora y pieza de espera en d7. Guardas …c4 en reserva y evitas líneas donde Dxb6 seguido de Ac7 o dxc5 convierte tu salida de dama en un problema estructural.',
        ),
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3 Qd7 Ngf3 c4 Qd1 e6'),
        text: l(
          'The …c4 clamp does not win by itself. It buys space and fixes b2, then …b5-b4 becomes the follow-up. Often …Bd6 first is right: trade the piece that would attack your king.',
          'La pinza de …c4 no gana por sí sola. Compra espacio y fija b2; luego …b5-b4 es la continuación. A menudo conviene primero …Ad6: cambia la pieza que atacaría a tu rey.',
        ),
        arrows: [...arrows('plan', 'b7b5 b5b4'), ...arrows('route', 'f8d6')],
        marks: [marks('key', 'c4')[0], marks('weak', 'b2')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Ne5 Qc7 f4 cxd4 exd4 g6 Bd3'),
        text: l('White jumped to e5 too early. Start the counterattack against both knight and bishop.', 'Las blancas saltaron a e5 demasiado pronto. Inicia el contraataque contra caballo y alfil.'),
        moves: uci(after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Ne5 Qc7 f4 cxd4 exd4 g6 Bd3'), 'Nh5 Qf3 f6'),
        why: l(
          '…Nh5! attacks the London bishop, and …f6 kicks the knight from e5. White’s “strong” outpost was only strong if Black slept. Undermine it before it becomes permanent.',
          '¡…Ch5! ataca el alfil del Londres y …f6 expulsa al caballo de e5. El puesto “fuerte” blanco solo lo era si las negras dormían. Socávalo antes de que sea permanente.',
        ),
        arrows: [...arrows('threat', 'h5g3 f7f6'), ...arrows('plan', 'e6e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4 Be7 e5 Nh5 a3 a5 Qe2 Bb7'),
        text: l(
          'When White closes with e4-e5, your bad bishop becomes a hero: …Bb7, …Qc8 and …Ba6 trade it. Only then think about …c4 or opening the f-file with …f6.',
          'Cuando las blancas cierran con e4-e5, tu mal alfil se vuelve héroe: …Ab7, …Dc8 y …Aa6 lo cambian. Solo entonces piensa en …c4 o en abrir la columna f con …f6.',
        ),
        arrows: [...arrows('route', 'c8b7 d8c8 b7a6'), ...arrows('plan', 'f7f6')],
        marks: marks('key', 'a6'),
      },
      {
        kind: 'quiz',
        fen: E4_BREAK,
        text: l('White has just broken with e4. Choose Black’s accurate response.', 'Las blancas acaban de romper con e4. Elige la respuesta precisa de las negras.'),
        options: [
          l('Be7 — keep the tension', 'Ae7 — mantener la tensión'),
          l('dxe4 — release the centre', 'dxe4 — soltar el centro'),
          l('cxd4 — grab space first', 'cxd4 — ganar espacio primero'),
        ],
        answer: 0,
        why: l(
          '…Be7! looks passive but is the modern antidote. It keeps the central tension and prepares …Nh5 after e5. Taking early lets White’s pieces flood into the centre for free.',
          '¡…Ae7! parece pasiva, pero es el antídoto moderno. Mantiene la tensión central y prepara …Ch5 tras e5. Cambiar pronto permite que las piezas blancas inunden el centro gratis.',
        ),
        arrows: arrows('key', 'd6e7'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5'),
        text: l('White delayed Nbd2. Hit the unprotected queenside, then drive the queen back.', 'Las blancas retrasaron Cbd2. Golpea el flanco de dama desprotegido y luego empuja a la dama atrás.'),
        moves: uci(after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5'), 'Qb6 Qb3 c4'),
        why: l(
          '…Qb6! hits b2 at the exact moment White lacks Nb1-d2. After Qb3, …c4! gains space with tempo. The same queen move is powerful only because White’s move order made it so.',
          '¡…Db6! golpea b2 justo cuando las blancas carecen de Cb1-d2. Tras Db3, ¡…c4! gana espacio con tempo. La misma salida de dama es fuerte solo porque el orden blanco la permitió.',
        ),
        arrows: [...arrows('threat', 'b6b2'), ...arrows('plan', 'c5c4')],
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 h3 O-O Be2 c5 c3 b6 Nbd2 Bb7 O-O Nc6'),
        text: l(
          'In the fianchetto, defend c5 with …b6 and keep the tension. Do not slam …c4 without a reason. If White drifts or weakens the kingside, …Nd7 and …e5 can suddenly take the centre.',
          'En el fianchetto, defiende c5 con …b6 y mantén la tensión. No cierres con …c4 sin razón. Si las blancas divagan o debilitan su rey, …Cd7 y …e5 pueden tomar el centro de repente.',
        ),
        arrows: [...arrows('key', 'b7b6'), ...arrows('plan', 'f6d7 e7e5')],
        marks: [marks('key', 'c5')[0], marks('key', 'e5')[0]],
      },
    ],
  },
  {
    id: 'anti-london-3',
    category: 'systems',
    system: 'anti-london',
    level: 3,
    side: 'b',
    title: l('Punish London autopilot', 'Castiga el piloto automático'),
    intro: l(
      'London players often repeat moves without reading the board. These traps punish greedy pawns, premature queen hunts and move-order laziness.',
      'Los jugadores del Londres repiten jugadas sin leer el tablero. Estas trampas castigan peones codiciosos, cazas prematuras y pereza en el orden de jugadas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: C4TRICK,
        text: l(
          'The …c4, …Bf5 idea has one hidden battery: the knight on f6 must already guard d5. Without that detail, White can simply take on f5 and then capture d5.',
          'La idea …c4, …Af5 tiene una batería oculta: el caballo de f6 ya debe defender d5. Sin ese detalle, las blancas pueden tomar en f5 y luego capturar d5.',
        ),
        arrows: [...arrows('key', 'f6d5'), ...arrows('threat', 'c2f5 f5d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: after('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2'),
        text: l('No knight guards d5 yet. What should Black play first?', 'Ningún caballo defiende aún d5. ¿Qué deben jugar primero las negras?'),
        options: [
          l('Nf6 — prepare the trick properly', 'Cf6 — preparar el truco correctamente'),
          l('Bf5 — play the trick anyway', 'Af5 — jugar el truco igualmente'),
          l('h6 — give the bishop luft', 'h6 — dar aire al alfil'),
        ],
        answer: 0,
        why: l(
          '…Nf6! first. Then …Bf5 is safe because Qxd5 can be met by …Nxd5. Playing …Bf5 immediately is the classic move-order blunder: Qxf5 followed by Qxd5 wins material.',
          '¡Primero …Cf6! Entonces …Af5 es segura porque Dxd5 recibe …Cxd5. Jugar …Af5 de inmediato es el error clásico de orden: Dxf5 seguido de Dxd5 gana material.',
        ),
        arrows: arrows('key', 'g8f6'),
      },
      {
        kind: 'puzzle',
        fen: BD3_TRAP,
        text: l('White kicked your bishop with f3, but the h4 knight has nowhere to retreat. Exploit it.', 'Las blancas expulsaron tu alfil con f3, pero el caballo de h4 no tiene retirada. Aprovéchalo.'),
        moves: uci(BD3_TRAP, 'Bd3 Bxd3 cxd3'),
        why: l(
          '…Bd3! is a deflection. After Bxd3, …cxd3 buries a pawn in White’s camp while the h4 knight is trapped in a shoebox: f3 stole its retreat and …g5 is coming.',
          '¡…Ad3! es una desviación. Tras Axd3, …cxd3 entierra un peón en el campo blanco mientras el caballo de h4 queda atrapado: f3 le robó la retirada y viene …g5.',
        ),
        arrows: [...arrows('key', 'e4d3'), ...arrows('threat', 'c4d3')],
        marks: marks('weak', 'h4'),
      },
      {
        kind: 'puzzle',
        fen: LAZY_E5,
        text: l('White played c3 and Nd2 like a robot. Take the centre, then start the pawn roller.', 'Las blancas jugaron c3 y Cd2 como un robot. Toma el centro y luego arranca la avalancha.'),
        moves: uci(LAZY_E5, 'e5 Bg3 h5'),
        why: l(
          '…e5! is protected by the knight on c6, so Bxe5 fails. …h5 follows with …g5 or …h4 ideas: the London bishop is being hunted by pawns while Black owns the centre.',
          '¡…e5! está protegida por el caballo de c6, así que Axe5 falla. Luego …h5 prepara …g5 o …h4: el alfil del Londres es cazado por peones mientras las negras dominan el centro.',
        ),
        arrows: [...arrows('plan', 'e7e5 h7h5 g7g5'), ...arrows('key', 'c6e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: GREEDY_B4,
        text: l('White grabbed c5 and tried to keep it with b4. Punish the overextended pawn.', 'Las blancas tomaron c5 e intentaron conservarlo con b4. Castiga el peón sobreextendido.'),
        moves: uci(GREEDY_B4, 'Nb4'),
        why: l(
          '…Nb4! exploits the holes behind b4. The knight eyes c2 and d5, and chasing it with a3 can walk into a fork. Greed created dark-square holes before White developed.',
          '¡…Cb4! explota los huecos detrás de b4. El caballo apunta a c2 y d5, y expulsarlo con a3 puede caer en una horquilla. La codicia creó huecos de casillas negras antes del desarrollo.',
        ),
        arrows: [...arrows('key', 'c6b4'), ...arrows('threat', 'b4c2 b4d5')],
        marks: [marks('weak', 'b4')[0], marks('key', 'c2')[0]],
      },
      {
        kind: 'puzzle',
        fen: ALBIN_E4,
        text: l('White copied an Albin idea with e4. Accept the challenge and finish development.', 'Las blancas copiaron una idea Albin con e4. Acepta el desafío y completa el desarrollo.'),
        moves: uci(ALBIN_E4, 'dxe4 d5 Nf6'),
        why: l(
          '…dxe4! takes the pawn without fear. After d5, …Nf6 develops while attacking the advanced pawn. White has space, but also a target; Black has not fallen behind in development.',
          '¡…dxe4! toma el peón sin miedo. Tras d5, …Cf6 desarrolla atacando el peón avanzado. Las blancas tienen espacio, pero también un objetivo; las negras no van atrasadas en desarrollo.',
        ),
        arrows: [...arrows('key', 'd5e4'), ...arrows('threat', 'f6d5')],
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_GREED,
        text: l('White’s queen just ate a7 while the king is still central. Punish the raid at once.', 'La dama blanca acaba de comer a7 con el rey aún central. Castiga la incursión de inmediato.'),
        moves: uci(QUEEN_GREED, 'Bd3'),
        why: l(
          '…Bd3! plants the bishop in the centre while White’s queen is far from home. The white king cannot castle, the queen must spend time escaping, and Black’s pieces gain the initiative.',
          '¡…Ad3! planta el alfil en el centro mientras la dama blanca está lejos de casa. El rey blanco no puede enrocar, la dama debe gastar tiempo en escapar y las piezas negras toman la iniciativa.',
        ),
        arrows: [...arrows('key', 'f5d3'), ...arrows('threat', 'd8a8 c6c8')],
        marks: marks('weak', 'a7'),
      },
    ],
  },
]
