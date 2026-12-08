import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Dutch Defense in 10 minutes" (dutch__ogmGNIk6W7I),
// "Chess Openings for Beginners", and Silman "How to Reassess Your Chess" (space, weak
// dark squares, and the Stonewall structure). All teaching text is original.

export const BEAT_DUTCH_INFO: SystemInfo = {
  id: 'beat-dutch',
  side: 'w',
  family: 'beat',
  counters: 'dutch',
  name: { en: 'Beat the Dutch', es: 'Contra la Holandesa' },
  tagline: {
    en: 'g3 and Bg2: hit the weakened e5 square, clamp d5, and play on the queenside',
    es: 'g3 y Ag2: golpea la casilla e5 debilitada, fija d5 y juega en el flanco de dama',
  },
}

const START = after('')
const MAIN_LINE = 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6 d5 Na5 b3'
const STONEWALL_LINE = 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O c6 c4 Bd6 Nc3 O-O Qc2 Nbd7 a4'
const CLASSICAL_LINE = 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 b4'
const EARLY_LINE = 'd4 f5 g3 Nf6 Bg2 d6 Nf3 e5 dxe5'
const MAIN = after(MAIN_LINE)
const STONEWALL = after(STONEWALL_LINE)
const D5_PUZZLE = after('d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6')
const A4_PUZZLE = after('d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O c6 c4 Bd6 Nc3 O-O Qc2 Nbd7')
const B5_PUZZLE = after('d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 b4 Qh5')
const DXE5_PUZZLE = after('d4 f5 g3 Nf6 Bg2 d6 Nf3 e5')

const MAIN_NOTES = {
  0: l('d4 claims the centre and starts the g3 set-up.', 'd4 ocupa el centro e inicia la estructura con g3.'),
  2: l('g3 prepares Bg2 — the bishop that will punish Black’s weakened dark squares.', 'g3 prepara Ag2: el alfil que castigará las casillas negras debilitadas.'),
  4: l('Bg2 takes the long diagonal and eyes e4 and d5.', 'Ag2 ocupa la gran diagonal y mira a e4 y d5.'),
  6: l('Nf3 develops and controls e5, the square …f5 weakened.', 'Cf3 desarrolla y controla e5, la casilla que …f5 debilitó.'),
  8: l('O-O: king safe before the centre opens.', 'O-O: rey seguro antes de que se abra el centro.'),
  10: l('c4 challenges Black’s d6 pawn and builds queenside space.', 'c4 desafía el peón d6 negro y construye espacio en el flanco de dama.'),
  12: l('Nc3 supports d5 and prepares e4.', 'Cc3 apoya d5 y prepara e4.'),
  14: l('d5! clamps the centre and takes c5 and e5 away from Black’s knights.', '¡d5! fija el centro y les quita c5 y e5 a los caballos negros.'),
  16: l('b3 prepares Bb2 and the long diagonal.', 'b3 prepara Ab2 y la gran diagonal.'),
}
const MAIN_THEIR = {
  1: l('…f5 grabs space but weakens e5 and e6.', '…f5 gana espacio pero debilita e5 y e6.'),
  3: l('…Nf6 controls e4 and develops.', '…Cf6 controla e4 y desarrolla.'),
  5: l('…g6 prepares the fianchetto.', '…g6 prepara el fianchetto.'),
  7: l('…Bg7 puts the bishop on the long diagonal.', '…Ag7 coloca el alfil en la gran diagonal.'),
  9: l('…O-O: Black castles before the central clash.', '…O-O: las negras enrocan antes del choque central.'),
  11: l('…d6 supports …e5 and keeps the centre flexible.', '…d6 apoya …e5 y mantiene flexible el centro.'),
  13: l('…Nc6 attacks d4 and prepares …e5.', '…Cc6 ataca d4 y prepara …e5.'),
  15: l('…Na5 heads for c5, where it can challenge d5.', '…Ca5 se dirige a c5, donde puede desafiar d5.'),
}
const STONEWALL_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
  14: l('Qc2 supports e4 and connects the rooks.', 'Dc2 apoya e4 y conecta las torres.'),
  16: l('a4! gains queenside space and stops …b5.', '¡a4! gana espacio en el flanco de dama y detiene …b5.'),
}
const STONEWALL_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: l('…e6 builds the Stonewall: pawns on f5, e6 and d5.', '…e6 construye la Stonewall: peones en f5, e6 y d5.'),
  7: l('…d5 completes the Stonewall and fixes the centre.', '…d5 completa la Stonewall y fija el centro.'),
  9: l('…c6 supports d5 and keeps the queenside flexible.', '…c6 sostiene d5 y mantiene flexible el flanco de dama.'),
  11: l('…Bd6 puts the bishop on the b8–h2 diagonal, eyeing h2.', '…Ad6 coloca el alfil en la diagonal b8–h2, mirando a h2.'),
  13: l('…O-O: Black castles before the centre opens.', '…O-O: las negras enrocan antes de que se abra el centro.'),
  15: l('…Nbd7 supports …e5 and …c5.', '…Cbd7 apoya …e5 y …c5.'),
}
const CLASSICAL_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
  14: l('b4! grabs queenside space and prepares b5.', '¡b4! gana espacio en el flanco de dama y prepara b5.'),
}
const CLASSICAL_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: STONEWALL_THEIR[5],
  7: l('…Be7 develops solidly and keeps …d6 and …e5 available.', '…Ae7 desarrolla con solidez y mantiene disponibles …d6 y …e5.'),
  9: MAIN_THEIR[9],
  11: MAIN_THEIR[11],
  13: l('…Qe8 prepares …Qh5 and the kingside attack.', '…De8 prepara …Dh5 y el ataque al flanco de rey.'),
}
const EARLY_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('dxe5! wins a pawn and opens the d-file while Black’s king is uncastled.', '¡dxe5! gana un peón y abre la columna d mientras el rey negro sigue sin enrocar.'),
}
const EARLY_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: l('…d6 supports …e5 but leaves the centre flexible.', '…d6 apoya …e5 pero deja flexible el centro.'),
  7: l('…e5 strikes at d4, but the pawn is underdefended.', '…e5 golpea d4, pero el peón está poco defendido.'),
}

const BEAT_DUTCH_SETUP: Lesson = {
  id: 'beat-dutch-setup',
  category: 'systems',
  system: 'beat-dutch',
  level: 1,
  side: 'w',
  title: l('Meet the Dutch from move one', 'Enfrenta la Holandesa desde la primera jugada'),
  intro: l(
    'The Dutch is an aggressive system: …f5 grabs space and aims at your king. Your answer is g3 and Bg2 — the long diagonal — plus c4 and d5 to clamp the centre and play on the queenside.',
    'La Holandesa es un sistema agresivo: …f5 gana espacio y apunta a tu rey. Tu respuesta es g3 y Ag2 —la gran diagonal— más c4 y d5 para fijar el centro y jugar en el flanco de dama.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'This is the Leningrad clamp: your bishop on g2 rakes the long diagonal, d5 has closed the centre, and Black’s knights have been pushed to the rim. White plays b3, Bb2 and e4.',
        'Este es el candado Leningrado: tu alfil de g2 barre la gran diagonal, d5 ha cerrado el centro y los caballos negros han sido empujados al borde. Las blancas juegan b3, Ab2 y e4.',
      ),
      arrows: [...arrows('route', 'c1b2'), ...arrows('key', 'g2a8')],
      marks: [...marks('key', 'd5'), ...marks('weak', 'e5')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the Leningrad main line. Follow the arrows and read why each move is played.', 'Juega la línea principal Leningrado. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same clamp, no arrows.', 'Ahora de memoria. El mismo candado, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 f5 g3 Nf6 Bg2'),
      text: l('Why does White fianchetto the bishop against the Dutch?', '¿Por qué fianchetta las blancas el alfil contra la Holandesa?'),
      options: [
        l('It controls the long diagonal and the weakened e4 and e5 squares', 'Controla la gran diagonal y las casillas e4 y e5 debilitadas'),
        l('It prepares Bh3, hitting the f5 pawn and the e6 square at the same time', 'Prepara Ah3, que golpea a la vez el peón de f5 y la casilla e6'),
        l('It prepares h4–h5 by guarding the h3 square with the bishop first', 'Prepara h4–h5 cubriendo antes la casilla h3 con el alfil'),
      ],
      answer: 0,
      why: l(
        '…f5 weakens e5 and e6. The bishop on g2 aims at exactly those squares and at Black’s queenside. It also keeps your king safe after O-O. That is why g3–Bg2 is the standard antidote to the Dutch.',
        '…f5 debilita e5 y e6. El alfil de g2 apunta exactamente a esas casillas y al flanco de dama negro. También mantiene seguro a tu rey tras O-O. Por eso g3–Ag2 es el antídoto estándar contra la Holandesa.',
      ),
      arrows: arrows('route', 'f1g2'),
      marks: marks('key', 'e5'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: STONEWALL_LINE, notes: STONEWALL_NOTES, theirNotes: STONEWALL_THEIR, text: l('Black builds the Stonewall. Follow the arrows: c4, Nc3, Qc2, and the a4 clamp.', 'Las negras construyen la Stonewall. Sigue las flechas: c4, Cc3, Dc2 y el candado a4.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: STONEWALL_LINE, notes: STONEWALL_NOTES, theirNotes: STONEWALL_THEIR, text: l('The Stonewall answer from memory.', 'La respuesta contra la Stonewall, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: CLASSICAL_LINE, notes: CLASSICAL_NOTES, theirNotes: CLASSICAL_THEIR, text: l('Black plays the Classical Dutch with …Be7 and …Qe8. From memory: c4, Nc3, b4.', 'Las negras juegan la Holandesa Clásica con …Ae7 y …De8. De memoria: c4, Cc3, b4.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: EARLY_LINE, notes: EARLY_NOTES, theirNotes: EARLY_THEIR, text: l('Black strikes early with …e5. From memory: take it.', 'Las negras golpean pronto con …e5. De memoria: tómalo.') },
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'Four Dutch set-ups, one White method: g3, Bg2, c4 and d5. Against the Stonewall, clamp with a4; against the Classical, expand with b4; against an early …e5, take the pawn.',
        'Cuatro estructuras holandesas, un método blanco: g3, Ag2, c4 y d5. Contra la Stonewall, fija con a4; contra la Clásica, expándete con b4; contra un …e5 temprano, toma el peón.',
      ),
      marks: [...marks('key', 'd5'), ...marks('key', 'g2')],
    },
  ],
}

export const BEAT_DUTCH: Lesson[] = [
  BEAT_DUTCH_SETUP,
  {
    id: 'beat-dutch-1',
    category: 'systems',
    system: 'beat-dutch',
    level: 2,
    side: 'w',
    title: l('Dutch: the long diagonal and the d5 clamp', 'Holandesa: la gran diagonal y el candado d5'),
    intro: l(
      'The Dutch gives Black space on the kingside but weakens the dark squares and the e5 pawn. Your plans are simple: clamp d5, trade the dark-squared bishops, and expand on the queenside.',
      'La Holandesa da a las negras espacio en el flanco de rey pero debilita las casillas negras y el peón e5. Tus planes son simples: fijar d5, cambiar los alfiles de casillas negras y expandirte en el flanco de dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Black’s …f5 pawn is both a spear and a weakness: it takes e5 away from the knight but leaves e5 and e6 soft. Your bishop on g2 and your d5 pawn turn those soft squares into a permanent bind.',
          'El peón …f5 negro es a la vez lanza y debilidad: le quita e5 al caballo pero deja blandas e5 y e6. Tu alfil de g2 y tu peón d5 convierten esas casillas blandas en un candado permanente.',
        ),
        arrows: [...arrows('key', 'g2e4'), ...arrows('plan', 'b2b4')],
        marks: [...marks('key', 'e5'), ...marks('weak', 'e6')],
      },
      {
        kind: 'quiz',
        fen: after('d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6'),
        text: l('Why does White play d5 here?', '¿Por qué juegan las blancas d5 aquí?'),
        options: [
          l('It closes the centre and takes c5 and e5 away from Black’s knights', 'Cierra el centro y les quita c5 y e5 a los caballos negros'),
          l('It frees d4 for the knight, which then jumps to e6 before Black castles', 'Libera d4 para el caballo, que salta a e6 antes de que las negras enroquen'),
          l('It prepares c4–c5, so the queenside pawns roll before Black can castle', 'Prepara c4–c5, para que los peones del flanco de dama avancen antes del enroque negro'),
        ],
        answer: 0,
        why: l(
          'd5 is the clamp. Black’s knights want c5 and e5; d5 takes both. The centre closes, your space becomes permanent, and Black’s kingside attack has to run without central support.',
          'd5 es el candado. Los caballos negros quieren c5 y e5; d5 les quita ambas. El centro se cierra, tu espacio se vuelve permanente y el ataque negro al flanco de rey tiene que correr sin apoyo central.',
        ),
        arrows: arrows('plan', 'd4d5'),
      },
      {
        kind: 'puzzle',
        fen: D5_PUZZLE,
        text: l('Black has just played …Nc6. Find the move that clamps the centre and buries the knight.', 'Las negras acaban de jugar …Cc6. Encuentra la jugada que fija el centro y entierra al caballo.'),
        moves: uci(D5_PUZZLE, 'd5'),
        why: l(
          'd5! takes c5 and e5 away from both black knights and fixes the centre. The bishop on g2 now has a free hand on the long diagonal, and Black’s …e5 break is gone for good.',
          '¡d5! les quita c5 y e5 a ambos caballos negros y fija el centro. El alfil de g2 tiene ahora vía libre en la gran diagonal, y la ruptura …e5 negra desaparece para siempre.',
        ),
        arrows: arrows('plan', 'd4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: STONEWALL,
        text: l('Against the Stonewall, why is a4 the right plan?', 'Contra la Stonewall, ¿por qué a4 es el plan correcto?'),
        options: [
          l('It gains queenside space and stops …b5, the pawn that would free Black', 'Gana espacio en el flanco de dama y detiene …b5, el peón que liberaría a las negras'),
          l('It prepares Ra3, lifting the rook to the kingside to attack the king', 'Prepara Ta3, levantando la torre hacia el flanco de rey para atacar al rey'),
          l('It prepares Ba3, trading off the bishop on d6, which is Black’s best piece', 'Prepara Aa3 para cambiar el alfil de d6, que es la mejor pieza negra'),
        ],
        answer: 0,
        why: l(
          'The Stonewall is cramped on the queenside. a4 takes b5 away from Black and prepares b4 or a5. Without …b5, Black’s position is a passive shell: the bishop on d6 has no target, and the e5 break is blocked.',
          'La Stonewall está apretada en el flanco de dama. a4 le quita b5 a las negras y prepara b4 o a5. Sin …b5, la posición negra es una concha pasiva: el alfil de d6 no tiene objetivo y la ruptura …e5 está bloqueada.',
        ),
        arrows: [...arrows('plan', 'a2a4'), ...arrows('threat', 'b7b5')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: STONEWALL_LINE, notes: STONEWALL_NOTES, theirNotes: STONEWALL_THEIR, text: l('Rebuild the Stonewall answer from move one, ending on the a4 clamp.', 'Reconstruye la respuesta contra la Stonewall desde la primera jugada, terminando en el candado a4.') },
      {
        kind: 'puzzle',
        fen: A4_PUZZLE,
        text: l('Black has completed the Stonewall. Find the move that starts the queenside clamp.', 'Las negras han completado la Stonewall. Encuentra la jugada que inicia el candado en el flanco de dama.'),
        moves: uci(A4_PUZZLE, 'a4'),
        why: l(
          'a4! stops …b5 and prepares b4 or a5. Black has no counterplay on the queenside, and the bishop on d6 is reduced to defending. That is how you beat a Stonewall: take away its only freeing pawn.',
          '¡a4! detiene …b5 y prepara b4 o a5. Las negras no tienen contrajuego en el flanco de dama, y el alfil de d6 queda reducido a defender. Así se vence una Stonewall: quitándole su único peón liberador.',
        ),
        arrows: [...arrows('plan', 'a2a4'), ...arrows('threat', 'b7b5')],
      },
    ],
  },
  {
    id: 'beat-dutch-2',
    category: 'systems',
    system: 'beat-dutch',
    level: 3,
    side: 'w',
    title: l('Dutch traps: the Qh5 attack and the premature e5', 'Trampas holandesas: el ataque Dh5 y el e5 prematuro'),
    intro: l(
      'The Dutch player wants two things: a kingside attack with …Qh5 and …g5, and a central break with …e5. Learn to meet the first with b5 and the second with dxe5.',
      'El jugador de la Holandesa quiere dos cosas: un ataque al flanco de rey con …Dh5 y …g5, y una ruptura central con …e5. Aprende a enfrentar la primera con b5 y la segunda con dxe5.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 b4 Qh5'),
        text: l(
          'Black has spent two moves on …Qe8–…Qh5. The queen looks dangerous, but it has left the queenside undefended. Your b4–b5 plan is faster than the attack.',
          'Las negras han gastado dos jugadas en …De8–…Dh5. La dama parece peligrosa, pero ha dejado indefenso el flanco de dama. Tu plan b4–b5 es más rápido que el ataque.',
        ),
        arrows: [...arrows('plan', 'b4b5'), ...arrows('threat', 'h5h2')],
        marks: [...marks('key', 'b5'), ...marks('weak', 'c7')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: CLASSICAL_LINE, notes: CLASSICAL_NOTES, theirNotes: CLASSICAL_THEIR, text: l('Play the Classical line again, this time watching for …Qe8–…Qh5.', 'Juega otra vez la línea Clásica, esta vez atento a …De8–…Dh5.') },
      {
        kind: 'quiz',
        fen: after('d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 b4 Qh5'),
        text: l('What is the warning sign that Black’s …Qh5 attack is premature?', '¿Cuál es la señal de que el ataque …Dh5 negro es prematuro?'),
        options: [
          l('The queen has left the queenside, where your b5 break is already faster', 'La dama ha dejado el flanco de dama, donde tu ruptura b5 ya es más rápida'),
          l('The queen on h5 is about to be trapped by g4, so the attack must stop', 'La dama de h5 está a punto de quedar atrapada por g4, así que el ataque debe parar'),
          l('White has an extra pawn, so any attack by Black is premature by definition', 'Las blancas tienen un peón de más, así que cualquier ataque negro es prematuro por definición'),
        ],
        answer: 0,
        why: l(
          'An attack needs pieces, not just a queen. …Qh5 alone does not mate, and while the queen is away, b5 hits c6 and opens the queenside. The warning sign is a queen doing all the work by itself.',
          'Un ataque necesita piezas, no solo una dama. …Dh5 por sí sola no da mate, y mientras la dama está fuera, b5 golpea c6 y abre el flanco de dama. La señal es una dama haciendo todo el trabajo sola.',
        ),
        arrows: arrows('plan', 'b4b5'),
      },
      {
        kind: 'puzzle',
        fen: B5_PUZZLE,
        text: l('Black’s queen has gone to h5. Find the move that opens the queenside and ignores the empty threat.', 'La dama negra ha ido a h5. Encuentra la jugada que abre el flanco de dama e ignora la amenaza vacía.'),
        moves: uci(B5_PUZZLE, 'b5'),
        why: l(
          'b5! hits c6 and opens the b-file. Black’s …Qh5 has no follow-up because the knights and bishops are not coordinated. If Black tries …Qxh2+, the king steps to h1 and the attack dies.',
          '¡b5! golpea c6 y abre la columna b. El …Dh5 negro no tiene continuación porque los caballos y alfiles no están coordinados. Si las negras intentan …Dxh2+, el rey va a h1 y el ataque muere.',
        ),
        arrows: [...arrows('plan', 'b4b5'), ...arrows('threat', 'b5c6')],
      },
      {
        kind: 'quiz',
        fen: after('d4 f5 g3 Nf6 Bg2 d6 Nf3 e5'),
        text: l('Black plays …e5 early. What is the correct response?', 'Las negras juegan …e5 temprano. ¿Cuál es la respuesta correcta?'),
        options: [
          l('dxe5, winning a pawn and opening the d-file', 'dxe5, ganando un peón y abriendo la columna d'),
          l('c4, gaining space and leaving e5 for later', 'c4, ganando espacio y dejando e5 para después'),
          l('O-O, castling before the centre opens up', 'O-O, enrocando antes de que se abra el centro'),
        ],
        answer: 0,
        why: l(
          '…e5 is a two-move break: the pawn is not supported by …d6 in the usual way and can be taken. dxe5 opens the d-file while Black’s king is still in the centre. Against the Dutch, punish a premature …e5 at once.',
          '…e5 es una ruptura de dos tiempos: el peón no está apoyado por …d6 de la forma habitual y se puede tomar. dxe5 abre la columna d mientras el rey negro sigue en el centro. Contra la Holandesa, castiga un …e5 prematuro de inmediato.',
        ),
        arrows: arrows('plan', 'd4e5'),
      },
      {
        kind: 'puzzle',
        fen: DXE5_PUZZLE,
        text: l('Black has just played …e5. Punish it.', 'Las negras acaban de jugar …e5. Castígalo.'),
        moves: uci(DXE5_PUZZLE, 'dxe5'),
        why: l(
          'dxe5! wins a pawn and opens the d-file. If …dxe5, Qxd8+ wins the queen; if the knight recaptures, Bxb7 hits the rook. The early …e5 has left Black’s king and queen on the same file.',
          '¡dxe5! gana un peón y abre la columna d. Si …dxe5, Dxd8+ gana la dama; si el caballo recaptura, Axb7 golpea la torre. El …e5 temprano ha dejado al rey y a la dama negros en la misma columna.',
        ),
        arrows: [...arrows('plan', 'd4e5'), ...arrows('threat', 'e5d6')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: EARLY_LINE, notes: EARLY_NOTES, theirNotes: EARLY_THEIR, text: l('Play the early …e5 line again, finishing with dxe5. From memory.', 'Juega otra vez la línea con …e5 temprano, terminando con dxe5. De memoria.') },
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Two Dutch traps, two answers: against …Qh5, play b5 and open the queenside; against …e5, take with dxe5. The Dutch is aggressive, but its aggression leaves squares and pawns behind.',
          'Dos trampas holandesas, dos respuestas: contra …Dh5, juega b5 y abre el flanco de dama; contra …e5, toma con dxe5. La Holandesa es agresiva, pero su agresión deja casillas y peones atrás.',
        ),
        marks: [...marks('key', 'b5'), ...marks('key', 'd5')],
      },
    ],
  },
]
