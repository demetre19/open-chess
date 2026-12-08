import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Nimzo-Indian lesson and training games, Silman
// "How to Reassess Your Chess" (bishop pair versus structure, the c4 pawn), and the Nimzo
// chapters of "Chess Openings for Beginners". All teaching text is original.

export const BEAT_NIMZO_INFO: SystemInfo = {
  id: 'beat-nimzo',
  side: 'w',
  family: 'beat',
  counters: 'nimzo',
  name: { en: 'Beat the Nimzo-Indian', es: 'Contra la Nimzoindia' },
  tagline: {
    en: '4.Qc2: keep the pawns healthy, win the bishop pair, play b4 and e4',
    es: '4.Dc2: mantén sanos los peones, gana la pareja de alfiles y juega b4 y e4',
  },
}

const START = after('')
const MAIN_LINE = 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Nf3 Bb7 e3 d6 Be2 Nbd7 O-O'
const C5_LINE = 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5 dxc5 O-O a3 Bxc3+ Qxc3 Na6 b4'
const D5_LINE = 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5 Bg5 h6 Bh4 O-O e3'
const NE4_LINE = 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4 Qc2 f5 e3 b6 Nh3 Bb7 Be2'
const MAIN = after(MAIN_LINE)
const C5 = after(C5_LINE)
const NE4 = after(NE4_LINE)
const B4_PUZZLE = after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5 dxc5 O-O a3 Bxc3+ Qxc3 Na6')
const E3_PUZZLE = after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4 Qc2 f5')
const NH3_PUZZLE = after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4 Qc2 f5 e3 b6')

const MAIN_NOTES = {
  0: l('d4 claims the centre.', 'd4 ocupa el centro.'),
  2: l('c4 builds the queenside space the Nimzo wants to question.', 'c4 construye el espacio de dama que la Nimzo quiere cuestionar.'),
  4: l('Nc3 is the knight the Nimzo bishop wants to pin.', 'Cc3 es el caballo que el alfil de la Nimzo quiere clavar.'),
  6: l('Qc2 is the Classical: the queen defends c3 and prepares a3.', 'Dc2 es la Clásica: la dama defiende c3 y prepara a3.'),
  8: l('a3 asks the bishop the question at once.', 'a3 le hace la pregunta al alfil de inmediato.'),
  10: l('Qxc3 recaptures with the queen, keeping the pawns healthy.', 'Dxc3 recaptura con la dama y mantiene sanos los peones.'),
  12: l('Nf3 develops and controls e5.', 'Cf3 desarrolla y controla e5.'),
  14: l('e3 opens the bishop and prepares Be2.', 'e3 abre el alfil y prepara Ae2.'),
  16: l('Be2 keeps the bishop safe from …Ne4 tricks.', 'Ae2 mantiene al alfil a salvo de los trucos …Ce4.'),
  18: l('O-O: king safe; the bishop pair is the long-term trump.', 'O-O: rey seguro; la pareja de alfiles es el triunfo a largo plazo.'),
}
const MAIN_THEIR = {
  1: l('…Nf6 controls e4.', '…Cf6 controla e4.'),
  3: l('…e6 opens the bishop and keeps …d5 and …Bb4 available.', '…e6 abre el alfil y mantiene disponibles …d5 y …Ab4.'),
  5: l('…Bb4 pins the knight and fights for e4.', '…Ab4 clava al caballo y lucha por e4.'),
  7: l('…O-O: Black castles before the centre opens.', '…O-O: las negras enrocan antes de que se abra el centro.'),
  9: l('…Bxc3+ gives up the bishop pair to damage White’s structure.', '…Axc3+ entrega la pareja de alfiles para dañar la estructura blanca.'),
  11: l('…b6 prepares …Bb7 and the long diagonal.', '…b6 prepara …Ab7 y la gran diagonal.'),
  13: l('…Bb7 eyes e4 and the long diagonal.', '…Ab7 mira a e4 y a la gran diagonal.'),
  15: l('…d6 restrains e4 and prepares …Nbd7.', '…d6 contiene e4 y prepara …Cbd7.'),
  17: l('…Nbd7 supports …c5 and …e5.', '…Cbd7 apoya …c5 y …e5.'),
}
const C5_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('dxc5 wins a pawn and opens the d-file for the queen.', 'dxc5 gana un peón y abre la columna d para la dama.'),
  10: MAIN_NOTES[8],
  12: MAIN_NOTES[10],
  14: l('b4! traps the a6 knight and keeps the extra pawn.', '¡b4! atrapa al caballo de a6 y conserva el peón de más.'),
}
const C5_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: l('…c5 challenges d4 and opens the position for the bishop pair.', '…c5 desafía d4 y abre la posición para la pareja de alfiles.'),
  9: MAIN_THEIR[7],
  11: l('…Bxc3+ sells the bishop for structural damage.', '…Axc3+ vende el alfil por daño estructural.'),
  13: l('…Na6 attacks the c5 pawn and prepares …Nxc5.', '…Ca6 ataca el peón c5 y prepara …Cxc5.'),
}
const D5_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('cxd5 opens the centre and fixes Black’s d5 pawn.', 'cxd5 abre el centro y fija el peón d5 negro.'),
  10: l('Bg5 pins the f6 knight and fights for e4.', 'Ag5 clava al caballo de f6 y lucha por e4.'),
  12: l('Bh4 keeps the pin after …h6.', 'Ah4 mantiene la clavada tras …h6.'),
  14: l('e3 opens the bishop and prepares Be2.', 'e3 abre el alfil y prepara Ae2.'),
}
const D5_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: l('…d5 grabs the centre and challenges c4.', '…d5 ocupa el centro y desafía c4.'),
  9: l('…exd5 recaptures and keeps a pawn on d5.', '…exd5 recaptura y mantiene un peón en d5.'),
  11: l('…h6 kicks the bishop and asks it to declare.', '…h6 expulsa al alfil y le pide que se declare.'),
  13: l('…O-O: Black castles before the centre opens.', '…O-O: las negras enrocan antes de que se abra el centro.'),
}
const NE4_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: l('Qc2 steps back and keeps the queen active.', 'Dc2 retrocede y mantiene activa a la dama.'),
  14: l('e3! stops …Nxg3 and prepares Be2 without weakening the king.', '¡e3! detiene …Cxg3 y prepara Ae2 sin debilitar al rey.'),
  16: l('Nh3 reroutes the knight to f4, where it challenges the e4 knight.', 'Ch3 reubica el caballo en f4, donde desafía al caballo de e4.'),
  18: l('Be2 develops and prepares Nf4.', 'Ae2 desarrolla y prepara Cf4.'),
}
const NE4_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…Ne4 plants the knight in the centre and eyes g3.', '…Ce4 planta el caballo en el centro y mira a g3.'),
  13: l('…f5 supports the knight and starts a kingside build-up.', '…f5 apoya al caballo e inicia una acumulación en el flanco de rey.'),
  15: l('…b6 prepares …Bb7 and keeps the centre flexible.', '…b6 prepara …Ab7 y mantiene flexible el centro.'),
  17: l('…Bb7 develops and pressures e4.', '…Ab7 desarrolla y presiona e4.'),
}

const BEAT_NIMZO_SETUP: Lesson = {
  id: 'beat-nimzo-setup',
  category: 'systems',
  system: 'beat-nimzo',
  level: 1,
  side: 'w',
  title: l('Meet the Nimzo-Indian from move one', 'Enfrenta la Nimzoindia desde la primera jugada'),
  intro: l(
    'The Nimzo-Indian pins your c3 knight and offers a trade: bishop pair for doubled pawns. Your answer is 4.Qc2 and a3: keep the pawns healthy, win the bishop pair, and play on the c-file and in the centre.',
    'La Nimzoindia clava a tu caballo de c3 y ofrece un cambio: pareja de alfiles por peones doblados. Tu respuesta es 4.Dc2 y a3: mantén sanos los peones, gana la pareja de alfiles y juega en la columna c y en el centro.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'This is the position you want: the queenside pawns are healthy, the bishop pair is yours, and Black’s c5 and e5 breaks are both under control. White’s play is calm and long-term.',
        'Esta es la posición que quieres: los peones de dama están sanos, la pareja de alfiles es tuya y las rupturas …c5 y …e5 negras están controladas. El juego blanco es tranquilo y a largo plazo.',
      ),
      arrows: [...arrows('key', 'c4d5'), ...arrows('route', 'f1e2')],
      marks: [...marks('key', 'c3'), ...marks('key', 'e4')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the Classical 4.Qc2 main line. Follow the arrows and read why each move is played.', 'Juega la línea principal Clásica con 4.Dc2. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same line, no arrows.', 'Ahora de memoria. La misma línea, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+'),
      text: l('Why does White recapture with Qxc3 instead of bxc3?', '¿Por qué las blancas recapturan con Dxc3 en vez de bxc3?'),
      options: [
        l('It keeps the pawns healthy and the queen active on c3', 'Mantiene sanos los peones y activa a la dama en c3'),
        l('It wins a pawn, since the c-file opens against the c7 pawn', 'Gana un peón, porque la columna c se abre contra el peón de c7'),
        l('It avoids the bishop pair, which is weak in closed positions anyway', 'Evita la pareja de alfiles, que de todos modos es débil en posiciones cerradas'),
      ],
      answer: 0,
      why: l(
        'bxc3 gives you doubled c-pawns and a damaged queenside — exactly what the Nimzo player wants. Qxc3 keeps the structure clean, and the queen on c3 supports c4 and controls the c-file. The bishop pair is the compensation; do not throw it away with a careless recapture.',
        'bxc3 te da peones c doblados y un flanco de dama dañado, justo lo que busca el jugador de la Nimzo. Dxc3 mantiene limpia la estructura, y la dama en c3 apoya c4 y controla la columna c. La pareja de alfiles es la compensación; no la tires con una recaptura descuidada.',
      ),
      arrows: arrows('key', 'c2c3'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: C5_LINE, notes: C5_NOTES, theirNotes: C5_THEIR, text: l('Black hits with …c5. Follow the arrows: dxc5, a3, and the b4 trap.', 'Las negras golpean con …c5. Sigue las flechas: dxc5, a3 y la trampa b4.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: C5_LINE, notes: C5_NOTES, theirNotes: C5_THEIR, text: l('The …c5 line from memory.', 'La línea con …c5, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: D5_LINE, notes: D5_NOTES, theirNotes: D5_THEIR, text: l('Black plays …d5. From memory: cxd5, Bg5, Bh4, e3.', 'Las negras juegan …d5. De memoria: cxd5, Ag5, Ah4, e3.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NE4_LINE, notes: NE4_NOTES, theirNotes: NE4_THEIR, text: l('Black plants …Ne4 and pushes …f5. From memory: Qc2, e3, Nh3, Be2.', 'Las negras plantan …Ce4 y empujan …f5. De memoria: Dc2, e3, Ch3, Ae2.') },
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'Four Black tries, one White method: Qc2, a3, Qxc3, then develop and play b4 or e4. The Nimzo is a trade — your job is to make sure you get the better half of it.',
        'Cuatro intentos negros, un método blanco: Dc2, a3, Dxc3 y luego desarrollar y jugar b4 o e4. La Nimzo es un intercambio: tu trabajo es quedarte con la mejor mitad.',
      ),
      marks: [...marks('key', 'c3'), ...marks('key', 'b4')],
    },
  ],
}

export const BEAT_NIMZO: Lesson[] = [
  BEAT_NIMZO_SETUP,
  {
    id: 'beat-nimzo-1',
    category: 'systems',
    system: 'beat-nimzo',
    level: 2,
    side: 'w',
    title: l('Nimzo-Indian: the bishop pair and the b4 break', 'Nimzoindia: la pareja de alfiles y la ruptura b4'),
    intro: l(
      'The Nimzo player gives up the bishop pair to damage your pawns. If you keep the pawns healthy, the two bishops become a long-term weapon — and Black’s queenside pawns become targets.',
      'El jugador de la Nimzo entrega la pareja de alfiles para dañar tus peones. Si mantienes sanos los peones, los dos alfiles se vuelven un arma a largo plazo, y los peones de dama negros se vuelven objetivos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Your bishop pair has no immediate tactic; its power is the threat of a good endgame. Black’s c5 break is the main equaliser. Meet it with dxc5 and b4, not with passive defence.',
          'Tu pareja de alfiles no tiene una táctica inmediata; su fuerza es la amenaza de un buen final. La ruptura …c5 es el principal igualador negro. Enfréntala con dxc5 y b4, no con defensa pasiva.',
        ),
        arrows: [...arrows('plan', 'd4c5 b2b4'), ...arrows('route', 'c1b2')],
        marks: [...marks('key', 'c5'), ...marks('weak', 'b7')],
      },
      {
        kind: 'quiz',
        fen: after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5 dxc5 O-O a3 Bxc3+ Qxc3 Na6'),
        text: l('Why does b4 win the c5 pawn back?', '¿Por qué b4 recupera el peón de c5?'),
        options: [
          l('It attacks the knight on a6 and protects the c5 pawn with the bishop', 'Ataca al caballo de a6 y protege el peón c5 con el alfil'),
          l('It traps the black queen on a5, so Black has to give back the pawn', 'Atrapa a la dama negra en a5, así que las negras deben devolver el peón'),
          l('It forces a queen trade, after which the c5 pawn cannot be defended', 'Fuerza un cambio de damas, tras el cual el peón de c5 no se puede defender'),
        ],
        answer: 0,
        why: l(
          'b4! attacks the a6 knight and defends c5 with the c1 bishop. The knight has no good square — …Nxb4 is met by cxb4 — and Black must spend time untangling. That is how a positional pawn sacrifice becomes a structural win.',
          '¡b4! ataca al caballo de a6 y defiende c5 con el alfil de c1. El caballo no tiene buena casilla —…Cxb4 recibe cxb4— y las negras deben gastar tiempo desenredándose. Así se convierte un sacrificio posicional de peón en una victoria estructural.',
        ),
        arrows: [...arrows('plan', 'b2b4'), ...arrows('threat', 'a6c5')],
      },
      {
        kind: 'concept',
        fen: NE4,
        text: l(
          'Black’s other plan is …Ne4 and …f5. The knight on e4 is annoying, but it is also a target. e3 takes g3 away from it, and Nh3–f4 challenges it directly.',
          'El otro plan negro es …Ce4 y …f5. El caballo de e4 molesta, pero también es un objetivo. e3 le quita g3, y Ch3–f4 lo desafía directamente.',
        ),
        arrows: [...arrows('plan', 'e2e3'), ...arrows('route', 'g1h3 h3f4')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'puzzle',
        fen: E3_PUZZLE,
        text: l('Black supports the e4 knight with …f5. Find the quiet move that takes the knight’s best square away.', 'Las negras apoyan al caballo de e4 con …f5. Encuentra la jugada tranquila que le quita su mejor casilla al caballo.'),
        moves: uci(E3_PUZZLE, 'e3'),
        why: l(
          'e3! stops …Nxg3 and prepares Be2 and Nh3–f4. The knight on e4 has no safe retreat, and every trade helps the side with the bishop pair. Quiet moves win positional battles.',
          '¡e3! detiene …Cxg3 y prepara Ae2 y Ch3–f4. El caballo de e4 no tiene retirada segura, y cada cambio ayuda al bando con la pareja de alfiles. Las jugadas tranquilas ganan batallas posicionales.',
        ),
        arrows: [...arrows('plan', 'e2e3'), ...arrows('threat', 'e4g3')],
      },
      {
        kind: 'quiz',
        fen: E3_PUZZLE,
        text: l('Why is e3 better than f3 here?', '¿Por qué e3 es mejor que f3 aquí?'),
        options: [
          l('It covers g3 and keeps the king safe — f3 would weaken the king and still allow …Nxg3', 'Cubre g3 y mantiene seguro al rey: f3 debilitaría al rey y aun así permitiría …Cxg3'),
          l('It wins the knight on e4 at once, because after e3 the knight has no safe square left', 'Gana de inmediato el caballo de e4, porque tras e3 el caballo no tiene casilla segura'),
          l('f3 only drives the knight to a better square, while e3 frees the queen to go to c2', 'f3 solo manda al caballo a una casilla mejor, mientras e3 libera a la dama para ir a c2'),
        ],
        answer: 0,
        why: l(
          'f3 pushes a pawn in front of your king and still leaves g3 available to the knight. e3 is the professional move: it covers g3, opens the bishop, and keeps the king’s shelter intact. Against the Nimzo, small weaknesses are permanent.',
          'f3 empuja un peón delante de tu rey y aun así deja g3 disponible para el caballo. e3 es la jugada profesional: cubre g3, abre el alfil y mantiene intacto el refugio del rey. Contra la Nimzo, las pequeñas debilidades son permanentes.',
        ),
        arrows: [...arrows('plan', 'e2e3'), ...arrows('threat', 'f2f3')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Rebuild the Classical main line from move one, ending on the O-O position.', 'Reconstruye la línea principal Clásica desde la primera jugada, terminando en la posición con O-O.') },
      {
        kind: 'puzzle',
        fen: NH3_PUZZLE,
        text: l('Black has played …b6 to develop the bishop. Find the knight move that heads for f4 and challenges the e4 knight.', 'Las negras han jugado …b6 para desarrollar el alfil. Encuentra la jugada de caballo que se dirige a f4 y desafía al caballo de e4.'),
        moves: uci(NH3_PUZZLE, 'Nh3'),
        why: l(
          'Nh3! reroutes the knight to f4, where it attacks the e4 knight and supports d5. The e4 knight has no comfortable square, and the bishop pair grows stronger with every trade.',
          '¡Ch3! reubica el caballo en f4, donde ataca al caballo de e4 y apoya d5. El caballo de e4 no tiene casilla cómoda, y la pareja de alfiles se fortalece con cada cambio.',
        ),
        arrows: [...arrows('route', 'g1h3 h3f4'), ...arrows('threat', 'e4g3')],
      },
    ],
  },
  {
    id: 'beat-nimzo-2',
    category: 'systems',
    system: 'beat-nimzo',
    level: 3,
    side: 'w',
    title: l('Nimzo traps: the b4 net and the e3 antidote', 'Trampas Nimzo: la red de b4 y el antídoto e3'),
    intro: l(
      'The Nimzo player has two favourite baits: …c5–…Na6 to win the c5 pawn, and …Ne4–…f5 to smother your bishop. Learn the b4 net and the e3 antidote, and both baits become your chances.',
      'El jugador de la Nimzo tiene dos cebos favoritos: …c5–…Ca6 para ganar el peón c5, y …Ce4–…f5 para asfixiar tu alfil. Aprende la red de b4 y el antídoto e3, y ambos cebos se vuelven tus oportunidades.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: C5,
        text: l(
          'Black’s …Na6 looks natural: it attacks c5 and prepares …Nxc5. But the knight is far from home, and b4 turns the hunt around. This is the trap White sets, not the one White avoids.',
          'El …Ca6 negro parece natural: ataca c5 y prepara …Cxc5. Pero el caballo está lejos de casa, y b4 invierte la caza. Esta es la trampa que tiende el blanco, no la que evita.',
        ),
        arrows: [...arrows('plan', 'b2b4'), ...arrows('threat', 'a6c5')],
        marks: marks('weak', 'a6'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: C5_LINE, notes: C5_NOTES, theirNotes: C5_THEIR, text: l('Play the …c5 line again, finishing with the b4 net. From memory.', 'Juega otra vez la línea con …c5, terminando con la red b4. De memoria.') },
      {
        kind: 'quiz',
        fen: B4_PUZZLE,
        text: l('What is the warning sign that Black’s …Na6 has gone too far?', '¿Cuál es la señal de que el …Ca6 negro se ha pasado de largo?'),
        options: [
          l('The knight is on the rim and the c5 pawn is defended by the bishop', 'El caballo está en el borde y el peón c5 está defendido por el alfil'),
          l('Black has not castled, so the king is still exposed on the e-file', 'Las negras no han enrocado, así que el rey sigue expuesto en la columna e'),
          l('White has more space, so every black knight move is a loss of time', 'Las blancas tienen más espacio, así que cada jugada de caballo negra pierde tiempo'),
        ],
        answer: 0,
        why: l(
          'A knight on a6 is only good if it can jump to c5 or b4 with support. Here b4 takes both squares away and the bishop on c1 defends c5. The warning sign is a knight with no forward square — that is when you attack it.',
          'Un caballo en a6 solo es bueno si puede saltar a c5 o b4 con apoyo. Aquí b4 le quita ambas casillas y el alfil de c1 defiende c5. La señal es un caballo sin casilla de avance: entonces lo atacas.',
        ),
        arrows: arrows('plan', 'b2b4'),
      },
      {
        kind: 'puzzle',
        fen: B4_PUZZLE,
        text: l('Spring the net: find the pawn move that traps the a6 knight and keeps the extra pawn.', 'Tiende la red: encuentra la jugada de peón que atrapa al caballo de a6 y conserva el peón de más.'),
        moves: uci(B4_PUZZLE, 'b4'),
        why: l(
          'b4! attacks the knight and defends c5. If …Nxb4, cxb4 wins a piece; if the knight retreats, White is a clean pawn up with the bishop pair. The trap is sound because every black try loses material.',
          '¡b4! ataca al caballo y defiende c5. Si …Cxb4, cxb4 gana una pieza; si el caballo retrocede, las blancas tienen un peón limpio de más y la pareja de alfiles. La trampa es sana porque cada intento negro pierde material.',
        ),
        arrows: [...arrows('plan', 'b2b4'), ...arrows('threat', 'a6c5')],
      },
      {
        kind: 'quiz',
        fen: after('d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4 Qc2 f5'),
        text: l('Black’s …Ne4–…f5 looks aggressive. What is the danger for White?', 'El …Ce4–…f5 negro parece agresivo. ¿Cuál es el peligro para las blancas?'),
        options: [
          l('The e4 knight can jump to g3 and trade off the bishop that defends the king', 'El caballo de e4 puede saltar a g3 y cambiar el alfil que defiende al rey'),
          l('Black threatens mate on h2 with the queen and the e4 knight working together', 'Las negras amenazan mate en h2 con la dama y el caballo de e4 trabajando juntos'),
          l('White is losing the queen to a discovered attack along the a5–e1 diagonal', 'Las blancas van a perder la dama por un ataque a la descubierta en la diagonal a5–e1'),
        ],
        answer: 0,
        why: l(
          'The knight on e4 eyes g3 and f2. If it lands on g3, it hits the bishop on e2 and the h1 rook — the classic Nimzo tactic. The antidote is not panic: e3 takes g3 away, and Nh3–f4 challenges the knight.',
          'El caballo de e4 mira a g3 y f2. Si aterriza en g3, golpea al alfil de e2 y a la torre de h1: la táctica clásica de la Nimzo. El antídoto no es el pánico: e3 le quita g3 y Ch3–f4 desafía al caballo.',
        ),
        arrows: [...arrows('threat', 'e4g3'), ...arrows('plan', 'e2e3')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NE4_LINE, notes: NE4_NOTES, theirNotes: NE4_THEIR, text: l('Play the …Ne4 line again, this time finishing on the Be2–Nh3 set-up. From memory.', 'Juega otra vez la línea con …Ce4, esta vez terminando en la estructura Ae2–Ch3. De memoria.') },
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'The Nimzo is a positional opening, and its traps are positional too: a knight on the rim, a knight on e4, a pawn on c5. Answer with b4, e3 and Nh3, and the bishop pair does the rest.',
          'La Nimzo es una apertura posicional, y sus trampas también lo son: un caballo en el borde, un caballo en e4, un peón en c5. Responde con b4, e3 y Ch3, y la pareja de alfiles hace el resto.',
        ),
        marks: [...marks('key', 'b4'), ...marks('key', 'e3')],
      },
    ],
  },
]
