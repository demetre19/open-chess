import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: Yrjölä & Tella, "An Explosive Chess Opening Repertoire for Black"
// (the Pirc chapters: the Austrian Attack with ...c5, the ...c6/...b5 set-ups, and Black's
// plans against 4.g3 and 4.Be3), plus "Chess Openings for Beginners". All teaching text is original.

export const BEAT_PIRC_INFO: SystemInfo = {
  id: 'beat-pirc',
  side: 'w',
  family: 'beat',
  counters: 'pirc',
  name: { en: 'Beat the Pirc', es: 'Contra la Pirc' },
  tagline: {
    en: 'The Fianchetto Pirc: g3, h3 and e5 — take the centre before Black does',
    es: 'La Pirc fianchetto: g3, h3 y e5, toma el centro antes que las negras',
  },
}

const START = after('')
const MAIN_LINE = 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nc6 h3 Re8 Be3 exd4 Nxd4'
const C6B5_LINE = 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 c6 O-O b5'
const BG4_LINE = 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 Bg4 h3 Bxe2 Qxe2'
const NBD7_LINE = 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nbd7 h3'
const MAIN = after(MAIN_LINE)
const C6B5 = after(C6B5_LINE)
const BG4 = after(BG4_LINE)
const D5_PUZZLE = after('e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nc6 h3 Re8')
const E5_B5_PUZZLE = after('e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 c6 O-O b5')
const E5_BG4_PUZZLE = after('e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 Bg4')

const MAIN_NOTES = {
  0: l('e4 claims the centre and starts the Fianchetto Pirc.', 'e4 ocupa el centro e inicia la Pirc fianchetto.'),
  2: l('d4 builds the big centre Black wants to attack.', 'd4 construye el gran centro que las negras quieren atacar.'),
  4: l('Nc3 supports e4 and controls d5.', 'Cc3 apoya e4 y controla d5.'),
  6: l('g3 prepares Bg2 — the bishop that will own the long diagonal.', 'g3 prepara Ag2: el alfil que dominará la gran diagonal.'),
  8: l('Bg2 takes the long diagonal and eyes e4 and d5.', 'Ag2 ocupa la gran diagonal y mira a e4 y d5.'),
  10: l('Nge2 develops without blocking the c-pawn or the bishop.', 'Cge2 desarrolla sin bloquear el peón c ni el alfil.'),
  12: l('O-O: king safe before the centre opens.', 'O-O: rey seguro antes de que se abra el centro.'),
  14: l('h3 stops …Bg4 and prepares Be3.', 'h3 detiene …Ag4 y prepara Ae3.'),
  16: l('Be3 takes the long diagonal and prepares the d4–d5 clamp.', 'Ae3 ocupa la gran diagonal y prepara el candado d4–d5.'),
  18: l('Nxd4 recaptures with the knight and keeps the centre mobile.', 'Cxd4 recaptura con el caballo y mantiene móvil el centro.'),
}
const MAIN_THEIR = {
  1: l('…d6 keeps the first move flexible.', '…d6 mantiene flexible la primera jugada.'),
  3: l('…Nf6 controls e4 and develops.', '…Cf6 controla e4 y desarrolla.'),
  5: l('…g6 prepares the fianchetto.', '…g6 prepara el fianchetto.'),
  7: l('…Bg7 puts the bishop on the long diagonal.', '…Ag7 coloca el alfil en la gran diagonal.'),
  9: l('…O-O: Black castles before the central strike.', '…O-O: las negras enrocan antes del golpe central.'),
  11: l('…e5 is the Pirc counterpunch.', '…e5 es el contragolpe de la Pirc.'),
  13: l('…Nc6 adds pressure to d4.', '…Cc6 añade presión sobre d4.'),
  15: l('…Re8 supports …e5 and prepares …Bf8.', '…Te8 apoya …e5 y prepara …Af8.'),
  17: l('…exd4 opens the e-file and challenges the centre.', '…exd4 abre la columna e y desafía el centro.'),
}
const C6B5_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
}
const C6B5_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…c6 prepares …b5 and …Qc7.', '…c6 prepara …b5 y …Dc7.'),
  13: l('…b5 grabs queenside space and prepares …b4.', '…b5 gana espacio en el flanco de dama y prepara …b4.'),
}
const BG4_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: l('h3 asks the bishop to declare before it can pin the knight.', 'h3 le pide al alfil que se declare antes de que pueda clavar al caballo.'),
  14: l('Qxe2 recaptures with the queen and keeps the centre intact.', 'Dxe2 recaptura con la dama y mantiene intacto el centro.'),
}
const BG4_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…Bg4 pins the f3 knight and eyes d4.', '…Ag4 clava al caballo de f3 y mira a d4.'),
  13: l('…Bxe2 trades the bishop for the knight.', '…Axe2 cambia el alfil por el caballo.'),
}
const NBD7_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
  14: MAIN_NOTES[14],
}
const NBD7_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: MAIN_THEIR[11],
  13: l('…Nbd7 supports …e5 and keeps the c-pawn free.', '…Cbd7 apoya …e5 y mantiene libre el peón c.'),
}

const BEAT_PIRC_SETUP: Lesson = {
  id: 'beat-pirc-setup',
  category: 'systems',
  system: 'beat-pirc',
  level: 1,
  side: 'w',
  title: l('Meet the Pirc from move one', 'Enfrenta la Pirc desde la primera jugada'),
  intro: l(
    'The Pirc lets you build a big centre and then attacks it. Your answer is the Fianchetto Pirc: g3, Bg2, Nge2, h3 and Be3 — a flexible clamp that keeps the centre strong and the long diagonal yours.',
    'La Pirc te deja construir un gran centro y luego lo ataca. Tu respuesta es la Pirc fianchetto: g3, Ag2, Cge2, h3 y Ae3, un candado flexible que mantiene fuerte el centro y tuya la gran diagonal.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'This is the Fianchetto clamp: the bishop on g2 rakes the long diagonal, h3 has stopped …Bg4, and Be3 prepares d5. Black’s …e5 break has been met and the centre is still yours.',
        'Este es el candado fianchetto: el alfil de g2 barre la gran diagonal, h3 ha detenido …Ag4 y Ae3 prepara d5. La ruptura …e5 negra ha sido enfrentada y el centro sigue siendo tuyo.',
      ),
      arrows: [...arrows('key', 'g2a8'), ...arrows('plan', 'd4d5')],
      marks: [...marks('key', 'd5'), ...marks('weak', 'e5')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the Fianchetto main line. Follow the arrows and read why each move is played.', 'Juega la línea principal fianchetto. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same clamp, no arrows.', 'Ahora de memoria. El mismo candado, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2'),
      text: l('Why does White develop the knight to e2 instead of f3?', '¿Por qué desarrollan las blancas el caballo a e2 en vez de f3?'),
      options: [
        l('It keeps f3 free for the pawn and avoids …Bg4 pins', 'Mantiene f3 libre para el peón y evita las clavadas …Ag4'),
        l('It heads for c3 and then b5, winning the d6 pawn within two moves', 'Se dirige a c3 y luego a b5, ganando el peón de d6 en dos jugadas'),
        l('It prepares queenside castling by clearing the back rank faster', 'Prepara el enroque largo despejando más rápido la primera fila'),
      ],
      answer: 0,
      why: l(
        'On f3 the knight is a target for …Bg4 and …e4 tricks. On e2 it supports d4 and c3, keeps f3 available for the pawn, and can reroute to f4 or d5 later. Against the Pirc, flexibility beats convention.',
        'En f3 el caballo es blanco de …Ag4 y de los trucos …e4. En e2 apoya d4 y c3, mantiene f3 disponible para el peón y puede reubicarse en f4 o d5 después. Contra la Pirc, la flexibilidad vence a la convención.',
      ),
      arrows: [...arrows('route', 'g1e2'), ...arrows('threat', 'c8g4')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: C6B5_LINE, notes: C6B5_NOTES, theirNotes: C6B5_THEIR, text: l('Black plays …c6 and …b5. Follow the arrows: castle, then prepare the central reply.', 'Las negras juegan …c6 y …b5. Sigue las flechas: enroca y luego prepara la respuesta central.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: C6B5_LINE, notes: C6B5_NOTES, theirNotes: C6B5_THEIR, text: l('The …c6/…b5 line from memory.', 'La línea con …c6/…b5, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: BG4_LINE, notes: BG4_NOTES, theirNotes: BG4_THEIR, text: l('Black pins with …Bg4. From memory: h3, Qxe2.', 'Las negras clavan con …Ag4. De memoria: h3, Dxe2.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NBD7_LINE, notes: NBD7_NOTES, theirNotes: NBD7_THEIR, text: l('Black keeps the c-pawn free with …Nbd7. From memory: h3 and the central clamp.', 'Las negras mantienen libre el peón c con …Cbd7. De memoria: h3 y el candado central.') },
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'Four Black set-ups, one White method: g3, Bg2, Nge2, h3 and Be3. The Fianchetto Pirc is not a mating attack — it is a clamp that makes Black’s …e5 and …b5 breaks cost more than they gain.',
        'Cuatro estructuras negras, un método blanco: g3, Ag2, Cge2, h3 y Ae3. La Pirc fianchetto no es un ataque de mate: es un candado que hace que las rupturas …e5 y …b5 negras cuesten más de lo que ganan.',
      ),
      marks: [...marks('key', 'd5'), ...marks('key', 'g2')],
    },
  ],
}

export const BEAT_PIRC: Lesson[] = [
  BEAT_PIRC_SETUP,
  {
    id: 'beat-pirc-1',
    category: 'systems',
    system: 'beat-pirc',
    level: 2,
    side: 'w',
    title: l('Pirc: the centre clamp and the long diagonal', 'Pirc: el candado central y la gran diagonal'),
    intro: l(
      'The Pirc player wants you to overextend the centre so it can be attacked. Your plans are the opposite: keep the centre solid, clamp with d5, and use the long diagonal and the queenside.',
      'El jugador de la Pirc quiere que extiendas demasiado el centro para poder atacarlo. Tus planes son lo contrario: mantener sólido el centro, fijarlo con d5 y usar la gran diagonal y el flanco de dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Black’s …e5 break has been met, and the centre is still yours. The next step is d5: it takes c5 and e5 away from the knights and turns your space into a permanent bind.',
          'La ruptura …e5 negra ha sido enfrentada y el centro sigue siendo tuyo. El siguiente paso es d5: les quita c5 y e5 a los caballos y convierte tu espacio en un candado permanente.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('key', 'g2a8')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'c6')],
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nc6 h3 Re8'),
        text: l('Why is d5 the right plan here?', '¿Por qué d5 es el plan correcto aquí?'),
        options: [
          l('It closes the centre and takes c5 and e5 away from Black’s knights', 'Cierra el centro y les quita c5 y e5 a los caballos negros'),
          l('It wins the e5 pawn, since Black can no longer defend it with ...d6', 'Gana el peón de e5, porque las negras ya no pueden defenderlo con ...d6'),
          l('It prepares queenside castling by gaining space in front of the king', 'Prepara el enroque largo ganando espacio delante del rey'),
        ],
        answer: 0,
        why: l(
          'd5 is the clamp. The knights on c6 and f6 want c5 and e5; d5 takes both. The centre closes, Black’s …e5 break is gone, and your bishop on g2 gets a free hand on the long diagonal.',
          'd5 es el candado. Los caballos de c6 y f6 quieren c5 y e5; d5 les quita ambas. El centro se cierra, la ruptura …e5 negra desaparece y tu alfil de g2 tiene vía libre en la gran diagonal.',
        ),
        arrows: arrows('plan', 'd4d5'),
      },
      {
        kind: 'puzzle',
        fen: D5_PUZZLE,
        text: l('Black has just played …Re8. Find the move that clamps the centre for good.', 'Las negras acaban de jugar …Te8. Encuentra la jugada que fija el centro para siempre.'),
        moves: uci(D5_PUZZLE, 'd5'),
        why: l(
          'd5! takes c5 and e5 away from both knights and fixes the centre. Black’s …e5 break is gone, and the bishop on g2 now looks straight at Black’s queenside. This is the Pirc player’s least favourite position.',
          '¡d5! les quita c5 y e5 a ambos caballos y fija el centro. La ruptura …e5 negra desaparece, y el alfil de g2 ahora mira directo al flanco de dama negro. Es la posición menos favorita del jugador de la Pirc.',
        ),
        arrows: arrows('plan', 'd4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: C6B5,
        text: l('Black has played …c6 and …b5. What is the danger?', 'Las negras han jugado …c6 y …b5. ¿Cuál es el peligro?'),
        options: [
          l('…b4 will kick the c3 knight and hit e4', '…b4 expulsará al caballo de c3 y golpeará e4'),
          l('Black threatens mate along the long diagonal', 'Las negras amenazan mate por la gran diagonal'),
          l('White is about to lose the g2 bishop to ...Bh3', 'Las blancas van a perder el alfil de g2 por ...Ah3'),
        ],
        answer: 0,
        why: l(
          'The …b5–…b4 plan is the Pirc player’s queenside counterplay: it hits the knight that defends e4. The answer is not to wait — e5! opens the centre before …b4 arrives and turns the wing attack into a target.',
          'El plan …b5–…b4 es el contrajuego de dama del jugador de la Pirc: golpea al caballo que defiende e4. La respuesta no es esperar: ¡e5! abre el centro antes de que llegue …b4 y convierte el ataque de flanco en un objetivo.',
        ),
        arrows: [...arrows('threat', 'b5b4'), ...arrows('plan', 'e4e5')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Rebuild the Fianchetto main line from move one, ending on the Be3–Nxd4 set-up.', 'Reconstruye la línea principal fianchetto desde la primera jugada, terminando en la estructura Ae3–Cxd4.') },
      {
        kind: 'puzzle',
        fen: E5_B5_PUZZLE,
        text: l('Black has just played …b5. Find the move that opens the centre before …b4 arrives.', 'Las negras acaban de jugar …b5. Encuentra la jugada que abre el centro antes de que llegue …b4.'),
        moves: uci(E5_B5_PUZZLE, 'e5'),
        why: l(
          'e5! hits the f6 knight and opens the centre while Black’s king is committed to the kingside. If …b4, exf6 wins a piece; if the knight retreats, d5 falls and your centre rolls forward.',
          '¡e5! golpea al caballo de f6 y abre el centro mientras el rey negro está comprometido en el flanco de rey. Si …b4, exf6 gana una pieza; si el caballo retrocede, d5 cae y tu centro avanza.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('threat', 'e5f6')],
      },
    ],
  },
  {
    id: 'beat-pirc-2',
    category: 'systems',
    system: 'beat-pirc',
    level: 3,
    side: 'w',
    title: l('Pirc traps: the b5 push and the Bg4 pin', 'Trampas de la Pirc: el empuje b5 y la clavada Ag4'),
    intro: l(
      'The Pirc player’s two favourite baits are …b5–…b4 and …Bg4. Both look active, and both leave the centre undefended. Learn the e5 reply and the h3 answer.',
      'Los dos cebos favoritos del jugador de la Pirc son …b5–…b4 y …Ag4. Ambos parecen activos y ambos dejan indefenso el centro. Aprende la respuesta e5 y el antídoto h3.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: C6B5,
        text: l(
          'Black’s …b5 is a wing attack with a hidden cost: it takes a defender away from the centre. e5 hits f6, opens the position, and turns the queenside push into a weakness.',
          'El …b5 negro es un ataque de flanco con un coste oculto: aleja un defensor del centro. e5 golpea f6, abre la posición y convierte el empuje de dama en una debilidad.',
        ),
        arrows: [...arrows('threat', 'b5b4'), ...arrows('plan', 'e4e5')],
        marks: [...marks('key', 'f6'), ...marks('weak', 'b5')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: C6B5_LINE, notes: C6B5_NOTES, theirNotes: C6B5_THEIR, text: l('Play the …c6/…b5 line again, watching for the moment …b4 becomes a threat.', 'Juega otra vez la línea con …c6/…b5, atento al momento en que …b4 se vuelve una amenaza.') },
      {
        kind: 'quiz',
        fen: C6B5,
        text: l('What is the warning sign that Black’s …b5 is premature?', '¿Cuál es la señal de que el …b5 negro es prematuro?'),
        options: [
          l('The centre is still open and the f6 knight is the only defender of e4', 'El centro sigue abierto y el caballo de f6 es el único defensor de e4'),
          l('Black has not castled yet, so the king will be caught in the centre', 'Las negras aún no han enrocado, así que el rey quedará atrapado en el centro'),
          l('White has more pawns on the queenside, so b5 will simply be won', 'Las blancas tienen más peones en el flanco de dama, así que b5 simplemente caerá'),
        ],
        answer: 0,
        why: l(
          'A wing attack is only safe when the centre is closed. Here e4–e5 opens the position, and the f6 knight is overloaded: it defends e4 and d5. The warning sign is an open centre plus a wing push.',
          'Un ataque de flanco solo es seguro cuando el centro está cerrado. Aquí e4–e5 abre la posición, y el caballo de f6 está sobrecargado: defiende e4 y d5. La señal es un centro abierto más un empuje de flanco.',
        ),
        arrows: arrows('plan', 'e4e5'),
      },
      {
        kind: 'puzzle',
        fen: E5_B5_PUZZLE,
        text: l('Punish …b5 with the central break.', 'Castiga …b5 con la ruptura central.'),
        moves: uci(E5_B5_PUZZLE, 'e5'),
        why: l(
          'e5! wins a piece or the centre. If …b4, exf6 wins the knight; if …dxe5, dxe5 hits the queen; if the knight retreats, d5 falls and White is winning.',
          '¡e5! gana una pieza o el centro. Si …b4, exf6 gana el caballo; si …dxe5, dxe5 golpea a la dama; si el caballo retrocede, d5 cae y las blancas ganan.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('threat', 'e5f6')],
      },
      {
        kind: 'quiz',
        fen: BG4,
        text: l('Black pins with …Bg4. Why is e5 the right reply?', 'Las negras clavan con …Ag4. ¿Por qué e5 es la respuesta correcta?'),
        options: [
          l('The bishop has left the queenside, so the centre opens in White’s favour', 'El alfil ha dejado el flanco de dama, así que el centro se abre a favor de las blancas'),
          l('It wins the bishop on g4, which is cut off once the f6 knight is gone', 'Gana el alfil de g4, que queda aislado en cuanto desaparece el caballo de f6'),
          l('It forces Black to castle at once, before the d-file opens against the king', 'Obliga a las negras a enrocar ya, antes de que la columna d se abra contra el rey'),
        ],
        answer: 0,
        why: l(
          '…Bg4 is a pin, not a threat to the centre. e5 hits f6 and opens the position while Black’s bishop is away from the queenside. If Black takes on e2, Qxe2 keeps your centre intact and your queen active.',
          '…Ag4 es una clavada, no una amenaza al centro. e5 golpea f6 y abre la posición mientras el alfil negro está lejos del flanco de dama. Si las negras toman en e2, Dxe2 mantiene intacto tu centro y activa a tu dama.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('threat', 'e5f6')],
      },
      {
        kind: 'puzzle',
        fen: E5_BG4_PUZZLE,
        text: l('Black has just played …Bg4. Find the central break that punishes the pin.', 'Las negras acaban de jugar …Ag4. Encuentra la ruptura central que castiga la clavada.'),
        moves: uci(E5_BG4_PUZZLE, 'e5'),
        why: l(
          'e5! hits the f6 knight and opens the centre. Black’s bishop is on g4, far from the queenside, and the pin on f3 does not stop the pawn. The Pirc player’s pieces are suddenly uncoordinated.',
          '¡e5! golpea al caballo de f6 y abre el centro. El alfil negro está en g4, lejos del flanco de dama, y la clavada en f3 no detiene al peón. Las piezas del jugador de la Pirc quedan de pronto descoordinadas.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('threat', 'e5f6')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: BG4_LINE, notes: BG4_NOTES, theirNotes: BG4_THEIR, text: l('Play the …Bg4 line again, finishing with h3 and Qxe2. From memory.', 'Juega otra vez la línea con …Ag4, terminando con h3 y Dxe2. De memoria.') },
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Two Pirc traps, two answers: against …b5–…b4, play e5 and open the centre; against …Bg4, play h3 and then e5. The Pirc is a counterpunching opening — punch first and it has nothing to counter.',
          'Dos trampas de la Pirc, dos respuestas: contra …b5–…b4, juega e5 y abre el centro; contra …Ag4, juega h3 y luego e5. La Pirc es una apertura de contragolpe: golpea primero y no tendrá nada que contragolpear.',
        ),
        marks: [...marks('key', 'e5'), ...marks('key', 'd5')],
      },
    ],
  },
]
