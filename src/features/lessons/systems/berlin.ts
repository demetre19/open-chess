import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Michael Roiz, Grandmaster Repertoire: The Berlin Defence;
// Kiril Georgiev's Berlin-endgame survey; current opening references for the
// Open Berlin and immediate 4.d4 branches. Text is original.

export const BERLIN_INFO: SystemInfo = {
  id: 'berlin',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Berlin Defence', es: 'Defensa Berlín' },
  tagline: { en: 'Give up castling, keep the bishops, hold the wall', es: 'Renuncia al enroque, conserva los alfiles y sostén el muro' },
}

const BERLIN_ENDGAME_LINE = 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8'
const WALL_ENDGAME = after(BERLIN_ENDGAME_LINE)
const WALL_ENDGAME_LAST = lastMoveOf(BERLIN_ENDGAME_LINE)
const WALL_NC3_LINE = `${BERLIN_ENDGAME_LINE} Nc3 Bd7`
const WALL_NC3 = after(WALL_NC3_LINE)
const WALL_NC3_LAST = lastMoveOf(WALL_NC3_LINE)
const RD1_CHECK_LINE = `${BERLIN_ENDGAME_LINE} Rd1+`
const RD1_CHECK = after(RD1_CHECK_LINE)
const RD1_CHECK_LAST = lastMoveOf(RD1_CHECK_LINE)
const RD1_BRANCH_LINE = `${BERLIN_ENDGAME_LINE} Rd1+ Ke8`
const RD1_BRANCH = after(RD1_BRANCH_LINE)
const RD1_BRANCH_LAST = lastMoveOf(RD1_BRANCH_LINE)
const H3_BRANCH_LINE = `${BERLIN_ENDGAME_LINE} h3 Be7`
const H3_BRANCH = after(H3_BRANCH_LINE)
const H3_BRANCH_LAST = lastMoveOf(H3_BRANCH_LINE)
const H3_NC3_LINE = `${BERLIN_ENDGAME_LINE} h3 Be7 Nc3`
const H3_NC3 = after(H3_NC3_LINE)
const H3_NC3_LAST = lastMoveOf(H3_NC3_LINE)
const C5_BREAK_LINE = `${BERLIN_ENDGAME_LINE} h3 Be7 Nc3 h5 Rd1+ Ke8 g3 b6 a4 Bb7 a5 Rd8 axb6 Rxd1+ Nxd1 axb6 Nc3`
const C5_BREAK = after(C5_BREAK_LINE)
const C5_BREAK_LAST = lastMoveOf(C5_BREAK_LINE)
const FIVE_D4 = after('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4')
const FIVE_D4_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4')
const OPEN_BF6_QUIZ = after('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4')
const OPEN_BF6_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4')
const DXE5_TRAP = after('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5 a4 d6 Re1')
const DXE5_TRAP_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5 a4 d6 Re1')
const QE2_START = after('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2')
const QE2_START_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2')
const NC2_TRAP = after('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2 Ng5 Nxe5 Nd4 Qc4 Nge6 c3')
const NC2_TRAP_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2 Ng5 Nxe5 Nd4 Qc4 Nge6 c3')
const ROOK_TRAP_LINE = `${BERLIN_ENDGAME_LINE} h3 Be7 Nc3 h5 Rd1+ Ke8 g3 b6 a4 Bb7 a5 Rd8 axb6 Rxd1+ Nxd1 axb6 Ra7`
const ROOK_TRAP = after(ROOK_TRAP_LINE)
const ROOK_TRAP_LAST = lastMoveOf(ROOK_TRAP_LINE)

const START = after('')
const START_LAST = lastMoveOf('')

const BERLIN_WALL = 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Bd7'
const BERLIN_WALL_NOTES = {
  1: l('Meet e4 in the centre. The Berlin begins with classical symmetry, not with passive defence.', 'Responde a e4 en el centro. La Berlín empieza con simetría clásica, no con defensa pasiva.'),
  3: l('Develop and defend e5. The knight also gives White the Ruy Lopez target on c6.', 'Desarrolla y defiende e5. El caballo también ofrece a las blancas el objetivo español de c6.'),
  5: l('Counterattack e4 at once. This is the Berlin: you question White’s centre instead of spending a move on …a6.', 'Contraataca e4 de inmediato. Esta es la Berlín: cuestionas el centro blanco en vez de gastar un tiempo en …a6.'),
  7: l('Take the pawn. White has castled, so the e-file pin is manageable and the centre must prove itself.', 'Toma el peón. Las blancas ya enrocaron, así que la clavada de la columna e es manejable y el centro debe demostrarse.'),
  9: l('Retreat to d6 with tempo on the bishop. Do not capture on d4 and pin your own knight against the king.', 'Retrocede a d6 atacando al alfil. No captures en d4 clavando tu propio caballo contra el rey.'),
  11: l('Recapture toward the centre. You accept doubled c-pawns and keep the bishop pair as long-term compensation.', 'Recaptura hacia el centro. Aceptas los peones doblados de c y conservas la pareja de alfiles como compensación.'),
  13: l('Centralise the knight on f5. It controls key squares and keeps White’s e5 pawn under observation.', 'Centraliza el caballo en f5. Controla casillas clave y vigila el peón blanco de e5.'),
  15: l('Recapture with the king. Losing castling is safe here because the queens have just left the board.', 'Recaptura con el rey. Perder el enroque es seguro aquí porque las damas acaban de abandonar el tablero.'),
  17: l('Develop the bishop and prepare the king’s route. The endgame is a manoeuvring contest, not a race to mate.', 'Desarrolla el alfil y prepara la ruta del rey. El final es una lucha de maniobras, no una carrera de mate.'),
}
const BERLIN_WALL_THEIR_NOTES = {
  0: l('White claims the centre and opens lines for the queen and bishop; your reply must share the centre at once.', 'Las blancas toman el centro y abren líneas para dama y alfil; tu respuesta debe compartirlo de inmediato.'),
  2: l('White develops and attacks e5, so your knight defends the pawn while developing.', 'Las blancas desarrollan y atacan e5, así que tu caballo defiende el peón mientras se desarrolla.'),
  4: l('The Ruy Lopez bishop pressures c6 and indirectly e5; the Berlin ignores the threat and counterattacks e4.', 'El alfil español presiona c6 e indirectamente e5; la Berlín ignora la amenaza y contraataca e4.'),
  6: l('White castles and leaves e4 en prise, inviting the Open Berlin rather than defending passively.', 'Las blancas enrocan y dejan e4 en prise, invitando a la Berlín Abierta en vez de defender pasivamente.'),
  8: l('White challenges the knight and opens the centre; …Nd6 keeps the piece safe without falling into the e-file pin.', 'Las blancas desafían al caballo y abren el centro; …Cd6 lo salva sin caer en la clavada de la columna e.'),
  10: l('White exchanges bishop for knight to damage your queenside structure; in return you receive the bishop pair.', 'Las blancas cambian alfil por caballo para dañar tu estructura lateral; a cambio recibes la pareja de alfiles.'),
  12: l('White wins back the central pawn and fixes a space-grabbing wedge on e5.', 'Las blancas recuperan el peón central y fijan una cuña de espacio en e5.'),
  14: l('White forces the queen exchange. The point is structural: your king loses castling, not its life.', 'Las blancas fuerzan el cambio de damas. La clave es estructural: tu rey pierde el enroque, no la vida.'),
  16: l('White develops toward the centre and prepares rook pressure; your bishop finally leaves its original square.', 'Las blancas desarrollan hacia el centro y preparan presión de torres; tu alfil por fin abandona su casilla inicial.'),
}

const OPEN_BERLIN = 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6'
const OPEN_BERLIN_NOTES = {
  1: l('Take the centre first. The Berlin still starts with classical development.', 'Ocupa primero el centro. La Berlín sigue empezando con desarrollo clásico.'),
  3: l('Defend e5 while developing the queenside knight.', 'Defiende e5 mientras desarrollas el caballo de dama.'),
  5: l('Attack e4 before White can protect it comfortably.', 'Ataca e4 antes de que las blancas lo defiendan cómodamente.'),
  7: l('Accept the pawn. The Open Berlin asks White to prove that the e-file matters more than the centre.', 'Acepta el peón. La Berlín Abierta exige que las blancas demuestren que la columna e importa más que el centro.'),
  9: l('Retreat the exposed knight. It attacks the bishop and keeps your king out of lasting pins.', 'Retira el caballo expuesto. Ataca al alfil y evita clavadas duraderas contra tu rey.'),
  11: l('Block the e-file and finish the kingside shell. Safety comes before grabbing material back.', 'Bloquea la columna e y completa la coraza de rey. La seguridad va antes de recuperar material.'),
  13: l('Capture the knight when it is offered. You simplify while White’s rook occupies the open file.', 'Captura el caballo cuando se ofrece. Simplificas mientras la torre blanca ocupa la columna abierta.'),
  15: l('Castle out of the pin. The king leaves the file before White can build pressure on it.', 'Enroca fuera de la clavada. El rey abandona la columna antes de que las blancas acumulen presión.'),
  17: l('Attack the rook with …Bf6. Black is fully developed and no longer has to defend passively.', 'Ataca la torre con …Af6. Las negras han completado el desarrollo y ya no deben defender pasivamente.'),
}
const OPEN_BERLIN_THEIR_NOTES = {
  0: l('White takes central space; your reply must challenge it immediately.', 'Las blancas toman espacio central; tu respuesta debe desafiarlo de inmediato.'),
  2: l('White attacks e5 and develops the king knight.', 'Las blancas atacan e5 y desarrollan el caballo de rey.'),
  4: l('White uses the Ruy Lopez pin, but your knight still attacks e4.', 'Las blancas usan la clavada española, pero tu caballo sigue atacando e4.'),
  6: l('White castles and invites the capture on e4.', 'Las blancas enrocan e invitan a capturar en e4.'),
  8: l('White chooses Re1 to avoid the endgame and put immediate pressure on the exposed knight.', 'Las blancas eligen Te1 para evitar el final y presionar de inmediato al caballo expuesto.'),
  10: l('White wins the e5 pawn and opens the file against your king; …Be7 blocks the tactic.', 'Las blancas ganan el peón e5 y abren la columna contra tu rey; …Ae7 bloquea la táctica.'),
  12: l('White preserves the bishop by retreating it home, conceding time to keep the piece.', 'Las blancas conservan el alfil retirándolo a casa y conceden tiempo por mantener la pieza.'),
  14: l('White recaptures with the rook and centralises it, but the rook can become a target.', 'Las blancas recapturan con la torre y la centralizan, pero esa torre puede volverse objetivo.'),
  16: l('White claims the centre with d4; your bishop uses the new target on e5 at once.', 'Las blancas reclaman el centro con d4; tu alfil usa de inmediato el nuevo objetivo en e5.'),
}

const IMMEDIATE_D4 = 'e4 e5 Nf3 Nc6 Bb5 Nf6 d4 Nxd4 Nxd4 c6 Bc4 exd4 O-O d5 exd5 cxd5 Bb3 Be7 Re1 O-O'
const IMMEDIATE_D4_NOTES = {
  1: l('Meet e4 symmetrically. The immediate-d4 branch still starts with the classical centre.', 'Responde simétricamente a e4. La rama del d4 inmediato también empieza con el centro clásico.'),
  3: l('Develop and defend e5 before White accelerates the central fight.', 'Desarrolla y defiende e5 antes de que las blancas aceleren la lucha central.'),
  5: l('Attack e4. Even when White chooses an immediate d4, the Berlin knight is your counterpunch.', 'Ataca e4. Aunque las blancas elijan d4 inmediato, el caballo berlinés es tu contragolpe.'),
  7: l('Capture the d4 pawn with the knight. This tactical counterattack is Roiz’s recommended answer.', 'Captura el peón d4 con el caballo. Este contraataque táctico es la respuesta recomendada por Roiz.'),
  9: l('Play …c6 before recapturing. The bishop is attacked first, so White cannot simply keep the extra piece.', 'Juega …c6 antes de recapturar. El alfil es atacado primero, así que las blancas no pueden conservar la pieza de más.'),
  11: l('Now recapture on d4. Material is level and your central pawn mass becomes the new question.', 'Ahora recaptura en d4. El material está igualado y tu masa central se convierte en la nueva pregunta.'),
  13: l('Strike back with …d5. The pawn attacks the bishop and keeps White from consolidating the centre.', 'Contraataca con …d5. El peón ataca al alfil e impide que las blancas consoliden el centro.'),
  15: l('Recapture with the c-pawn and keep two connected central pawns.', 'Recaptura con el peón c y conserva dos peones centrales unidos.'),
  17: l('Develop the bishop so the king can finally leave the centre.', 'Desarrolla el alfil para que el rey pueda por fin abandonar el centro.'),
  19: l('Castle. Your central pawns are broad, but the king must be safe before they advance further.', 'Enroca. Tus peones centrales son amplios, pero el rey debe estar seguro antes de que avancen más.'),
}
const IMMEDIATE_D4_THEIR_NOTES = {
  0: l('White takes the centre and asks how you will answer.', 'Las blancas toman el centro y preguntan cómo responderás.'),
  2: l('White develops while attacking e5.', 'Las blancas desarrollan atacando e5.'),
  4: l('White pins the defender of e5 with the Ruy Lopez bishop.', 'Las blancas clavan al defensor de e5 con el alfil español.'),
  6: l('White plays d4 immediately, hoping the opening becomes a pawn-grabbing exercise.', 'Las blancas juegan d4 de inmediato, esperando convertir la apertura en un ejercicio de capturas.'),
  8: l('White captures your knight and expects to stay a piece up; …c6 attacks the bishop before it escapes.', 'Las blancas capturan tu caballo y esperan quedar con pieza de más; …c6 ataca al alfil antes de que escape.'),
  10: l('White saves the bishop actively, but must watch the knight on d4 and the central tension.', 'Las blancas salvan el alfil activamente, pero deben vigilar al caballo de d4 y la tensión central.'),
  12: l('White castles before resolving the centre; your …d5 counterattack arrives immediately.', 'Las blancas enrocan antes de resolver el centro; tu contraataque …d5 llega de inmediato.'),
  14: l('White exchanges on d5 to reduce the central mass.', 'Las blancas cambian en d5 para reducir la masa central.'),
  16: l('White retreats the bishop and preserves it, conceding you a broad centre.', 'Las blancas retiran el alfil y lo conservan, concediéndote un centro amplio.'),
  18: l('White uses the e-file before you castle; finish development without panicking.', 'Las blancas usan la columna e antes de que enroques; completa el desarrollo sin entrar en pánico.'),
}

const BERLIN_SETUP: Lesson = {
  id: 'berlin-setup',
  category: 'systems',
  system: 'berlin',
  level: 1,
  side: 'b',
  title: l('Build the Berlin Wall', 'Construye el Muro de Berlín'),
  intro: l(
    'Play the Berlin by hand: counterattack e4, accept the queenless endgame, and learn the two important anti-endgame branches White uses to avoid it.',
    'Juega la Berlín con tus manos: contraataca e4, acepta el final sin damas y aprende las dos ramas importantes con que las blancas intentan evitarlo.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: WALL_NC3,
          before: WALL_NC3_LAST,
      text: l(
        'This is the Berlin Wall endgame: no queens, doubled c-pawns, a king that cannot castle — and the bishop pair plus very few targets. White has the healthier majority; Black has the pieces. Now build it yourself.',
        'Este es el final del Muro de Berlín: sin damas, peones c doblados y un rey que no puede enrocar, pero con pareja de alfiles y muy pocos objetivos. Las blancas tienen la mayoría más sana; las negras tienen las piezas. Ahora constrúyelo tú.',
      ),
      arrows: [...arrows('plan', 'h7h5 c6c5'), ...arrows('route', 'd8c8 c8d7')],
      marks: [marks('key', 'e5')[0], marks('weak', 'c6')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: BERLIN_WALL, notes: BERLIN_WALL_NOTES, theirNotes: BERLIN_WALL_THEIR_NOTES, text: l('Play the Berlin Wall against the main 5.d4 line — follow the arrows and the reasons.', 'Juega el Muro de Berlín contra la línea principal 5.d4: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: BERLIN_WALL, notes: BERLIN_WALL_NOTES, theirNotes: BERLIN_WALL_THEIR_NOTES, text: l('Now from memory. Same counterattack, same queenless endgame, no arrows.', 'Ahora de memoria. Mismo contraataque, mismo final sin damas, sin flechas.') },
    {
      kind: 'quiz',
      fen: FIVE_D4,
          before: FIVE_D4_LAST,
      text: l('White has just played 5.d4. Why is …Nd6 the Berlin move?', 'Las blancas acaban de jugar 5.d4. ¿Por qué …Cd6 es la jugada berlinesa?'),
      options: [
        l('It saves the knight with tempo on the bishop and avoids the e-file pin', 'Salva el caballo atacando al alfil y evita la clavada de la columna e'),
        l('It prepares to castle queenside before the centre opens', 'Prepara el enroque largo antes de que se abra el centro'),
        l('It wins the d4 pawn because White cannot defend it again', 'Gana el peón d4 porque las blancas no pueden defenderlo otra vez'),
      ],
      answer: 0,
      why: l(
        '…Nd6! attacks Bb5 while stepping out of danger. Capturing on d4 instead allows Re1 with a nasty pin: the knight is tied to the king and White wins the central battle.',
        '¡…Cd6! ataca Ab5 mientras sale del peligro. Capturar en d4 permite Te1 con una clavada desagradable: el caballo queda atado al rey y las blancas ganan la batalla central.',
      ),
      arrows: [...arrows('route', 'e4d6'), ...arrows('threat', 'd6b5')],
      marks: [marks('key', 'd6')[0], marks('weak', 'e4')[0]],
    },
    {
      kind: 'quiz',
      fen: OPEN_BF6_QUIZ,
          before: OPEN_BF6_QUIZ_LAST,
      text: l('White has just claimed the centre with d4 in the Open Berlin. Why does …Bf6 fit the position?', 'Las blancas acaban de reclamar el centro con d4 en la Berlín Abierta. ¿Por qué encaja …Af6 en la posición?'),
      options: [
        l('It attacks the exposed rook while completing Black’s harmonious development', 'Ataca la torre expuesta mientras completa el desarrollo armonioso de las negras'),
        l('It wins the d4 pawn immediately because White has no way to defend it', 'Gana el peón d4 de inmediato porque las blancas no tienen forma de defenderlo'),
        l('It prepares to hide the bishop on g7 and give up the centre', 'Prepara esconder el alfil en g7 y abandonar el centro'),
      ],
      answer: 0,
      why: l(
        'The rook on e5 is active but loose. …Bf6! questions it at once, so White must spend a tempo moving it while Black has already castled and developed every kingside piece.',
        'La torre de e5 está activa pero floja. ¡…Af6! la interroga de inmediato, así que las blancas deben gastar un tiempo en moverla mientras las negras ya enrocaron y desarrollaron todas las piezas del flanco de rey.',
      ),
      arrows: [...arrows('key', 'e7f6'), ...arrows('threat', 'f6e5')],
      marks: [marks('weak', 'e5')[0], marks('key', 'f6')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: OPEN_BERLIN, notes: OPEN_BERLIN_NOTES, theirNotes: OPEN_BERLIN_THEIR_NOTES, text: l('White chooses 5.Re1 to avoid the endgame. Follow the arrows into the Open Berlin tabiya.', 'Las blancas eligen 5.Te1 para evitar el final. Sigue las flechas hasta el tabiya de la Berlín Abierta.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: OPEN_BERLIN, notes: OPEN_BERLIN_NOTES, theirNotes: OPEN_BERLIN_THEIR_NOTES, text: l('The Open Berlin from memory: retreat, block the file, exchange, castle, hit the rook.', 'La Berlín Abierta de memoria: retira, bloquea la columna, cambia, enroca y golpea la torre.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: IMMEDIATE_D4, notes: IMMEDIATE_D4_NOTES, theirNotes: IMMEDIATE_D4_THEIR_NOTES, text: l('White plays 4.d4 immediately. From memory: take with the knight, hit the bishop with …c6, then rebuild the centre.', 'Las blancas juegan 4.d4 de inmediato. De memoria: captura con el caballo, golpea al alfil con …c6 y reconstruye el centro.') },
    {
      kind: 'concept',
      fen: after(OPEN_BERLIN),
          before: lastMoveOf(OPEN_BERLIN),
      text: l(
        'You have built the Berlin three ways. Against 5.d4 you enter the Wall; against 5.Re1 you develop and castle before hitting the rook; against 4.d4 the tactical …Nxd4 and …c6 sequence keeps White honest.',
        'Construiste la Berlín de tres maneras. Contra 5.d4 entras en el Muro; contra 5.Te1 desarrollas y enrocas antes de golpear la torre; contra 4.d4 la secuencia táctica …Cxd4 y …c6 mantiene honestas a las blancas.',
      ),
      arrows: [...arrows('key', 'f6d4'), ...arrows('route', 'f8e7 e7f6')],
      marks: [marks('key', 'e4')[0], marks('key', 'f6')[0]],
    },
  ],
}

export const BERLIN: Lesson[] = [
  BERLIN_SETUP,
  {
    id: 'berlin-1',
    category: 'systems',
    system: 'berlin',
    level: 2,
    side: 'b',
    title: l('Hold the Berlin endgame', 'Sostén el final berlinés'),
    intro: l(
      'The Wall is not a trick. It is an endgame structure: understand the bishop pair, the king routes, the kingside restraint and the freeing …c5 break.',
      'El Muro no es un truco. Es una estructura de final: entiende la pareja de alfiles, las rutas del rey, el control lateral de rey y la ruptura liberadora …c5.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: WALL_ENDGAME,
          before: WALL_ENDGAME_LAST,
        text: l(
          'White’s trumps are visible: the e5 wedge, the healthy kingside majority and your uncastled king. Black’s trumps are quieter but real: two bishops, no pawn weakness White can attack at once, and c6 controlling b5 and d5.',
          'Los triunfos blancos son visibles: la cuña e5, la mayoría sana de rey y tu rey sin enrocar. Los triunfos negros son más discretos pero reales: dos alfiles, ninguna debilidad atacable de inmediato y c6 controlando b5 y d5.',
        ),
        arrows: [...arrows('key', 'c6d5 c6b5'), ...arrows('plan', 'h7h5')],
        marks: [marks('key', 'c6')[0], marks('weak', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: WALL_ENDGAME,
          before: WALL_ENDGAME_LAST,
        text: l('Why is this endgame holdable despite the doubled c-pawns and lost castling rights?', '¿Por qué se puede sostener este final pese a los peones doblados y a la pérdida del enroque?'),
        options: [
          l('The bishop pair and lack of immediate targets compensate the structural damage', 'La pareja de alfiles y la ausencia de objetivos inmediatos compensan el daño estructural'),
          l('Black is already winning because White has no queenside majority', 'Las negras ya ganan porque las blancas no tienen mayoría en el flanco de dama'),
          l('The king on d8 is safe because kings can never be active in endgames', 'El rey de d8 está seguro porque los reyes nunca pueden activarse en los finales'),
        ],
        answer: 0,
        why: l(
          'The damage is real, but static. White cannot attack both c-pawns at once, while the bishops cover long diagonals and the black king is close to the centre. Hold first; later the structure can even become a weapon.',
          'El daño es real pero estático. Las blancas no pueden atacar ambos peones c a la vez, mientras los alfiles cubren grandes diagonales y el rey negro está cerca del centro. Sostén primero; luego la estructura incluso puede ser arma.',
        ),
        arrows: [...arrows('route', 'c8d7 f8e7'), ...arrows('key', 'd8e8')],
        marks: marks('key', 'c6 d7 e7'),
      },
      {
        kind: 'concept',
        fen: WALL_NC3,
          before: WALL_NC3_LAST,
        text: l(
          'The 9.Nc3 Bd7 branch is a development lesson. …Bd7 is not passive: it clears c8 for the king or the bishop, protects c6 indirectly, and keeps both bishops flexible before committing them.',
          'La rama 9.Cc3 Ad7 es una lección de desarrollo. …Ad7 no es pasivo: libera c8 para el rey o el alfil, protege indirectamente c6 y mantiene flexibles a ambos alfiles antes de comprometerlos.',
        ),
        arrows: [...arrows('route', 'd8c8 c8b8'), ...arrows('key', 'd7c6')],
        marks: [marks('key', 'd7')[0], marks('key', 'c8')[0]],
      },
      {
        kind: 'concept',
        fen: RD1_BRANCH,
          before: RD1_BRANCH_LAST,
        text: l(
          'After 9.Rd1+ the king chooses e8. It looks exposed, but there are no queens and the e-file is not yet decisive. From e8 the king can later reach d7, while the f8 bishop and h8 rook become easier to coordinate.',
          'Tras 9.Td1+ el rey elige e8. Parece expuesto, pero no hay damas y la columna e aún no decide. Desde e8 el rey puede llegar luego a d7, mientras el alfil f8 y la torre h8 se coordinan con más facilidad.',
        ),
        arrows: [...arrows('key', 'd8e8'), ...arrows('route', 'f8e7 h8d8')],
        marks: marks('key', 'e8'),
      },
      {
        kind: 'puzzle',
        fen: RD1_CHECK,
          before: RD1_CHECK_LAST,
        text: l('White has just checked with Rd1. Choose the calm king move.', 'Las blancas acaban de dar jaque con Td1. Elige la jugada tranquila de rey.'),
        moves: uci(RD1_CHECK, 'Ke8'),
        why: l(
          '…Ke8! is the point of the branch: the king sidesteps without conceding the centre. Panic moves or passive defence only help White connect the rook pressure with Nc3 and Bf4.',
          '¡…Re8! es la clave de la rama: el rey se aparta sin conceder el centro. Las jugadas de pánico o la defensa pasiva solo ayudan a las blancas a conectar la presión de torre con Cc3 y Af4.',
        ),
        arrows: arrows('key', 'd8e8'),
        marks: marks('key', 'e8'),
      },
      {
        kind: 'concept',
        fen: H3_BRANCH,
          before: H3_BRANCH_LAST,
        text: l(
          'The 9.h3 Be7 branch prepares a different fight. White wants g4 or a slow kingside squeeze; Black first finishes development with …Be7, then restrains the majority before it starts rolling.',
          'La rama 9.h3 Ae7 prepara otra lucha. Las blancas quieren g4 o una presión lenta en el flanco de rey; las negras primero completan el desarrollo con …Ae7 y luego frenan la mayoría antes de que ruede.',
        ),
        arrows: [...arrows('route', 'f8e7'), ...arrows('threat', 'g2g4')],
        marks: [marks('key', 'e7')[0], marks('weak', 'g4')[0]],
      },
      {
        kind: 'puzzle',
        fen: H3_NC3,
          before: H3_NC3_LAST,
        text: l('White is ready to expand with g4. Restrain the kingside majority now.', 'Las blancas están listas para expandirse con g4. Frena ahora la mayoría de flanco de rey.'),
        moves: uci(H3_NC3, 'h5'),
        why: l(
          '…h5! is a structural move, not a weakening reflex. It makes g4 harder, fixes dark-square control and gives Black time to coordinate the bishops before the pawn storm exists.',
          '¡…h5! es una jugada estructural, no un reflejo debilitador. Dificulta g4, fija el control de casillas oscuras y da tiempo para coordinar los alfiles antes de que exista la avalancha.',
        ),
        arrows: [...arrows('plan', 'h7h5'), ...arrows('threat', 'g2g4')],
        marks: [marks('key', 'h5')[0], marks('key', 'g4')[0]],
      },
      {
        kind: 'concept',
        fen: C5_BREAK,
          before: C5_BREAK_LAST,
        text: l(
          'The doubled c-pawns are not dead wood. Once the position is stable, the front pawn can advance with …c5, challenging White’s centre, freeing c6 and turning the “weakness” into a breaker of space.',
          'Los peones doblados de c no son madera muerta. Cuando la posición se estabiliza, el peón delantero puede avanzar con …c5, desafiando el centro blanco, liberando c6 y convirtiendo la “debilidad” en una ruptura de espacio.',
        ),
        arrows: [...arrows('plan', 'c6c5'), ...arrows('key', 'b7d5')],
        marks: [marks('key', 'c6')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'puzzle',
        fen: C5_BREAK,
          before: C5_BREAK_LAST,
        text: l('The position is stable and White has no immediate tactic. Use the hidden break in the doubled pawns.', 'La posición es estable y las blancas no tienen táctica inmediata. Usa la ruptura oculta de los peones doblados.'),
        moves: uci(C5_BREAK, 'c5'),
        why: l(
          '…c5! is why the c6 pawn matters. It attacks the centre from a square that also guarded d5 and b5; if White ignores it, Black gains space and the bishops wake up.',
          '¡…c5! es la razón de ser del peón c6. Ataca el centro desde una casilla que también vigilaba d5 y b5; si las blancas lo ignoran, las negras ganan espacio y los alfiles despiertan.',
        ),
        arrows: [...arrows('plan', 'c6c5'), ...arrows('key', 'b7e4')],
        marks: [marks('key', 'c5')[0], marks('weak', 'e5')[0]],
      },
    ],
  },
  {
    id: 'berlin-2',
    category: 'systems',
    system: 'berlin',
    level: 3,
    side: 'b',
    title: l('Berlin traps and tactical refutations', 'Trampas y refutaciones tácticas berlinesas'),
    intro: l(
      'The Berlin is solid, not toothless. These Roiz motifs punish White’s move-order greed: the premature dxe5, the queen sortie Qe2, and a rook that climbs too far into the queenside.',
      'La Berlín es sólida, no inofensiva. Estos motivos de Roiz castigan la codicia de orden blanca: el dxe5 prematuro, la salida de dama De2 y una torre que sube demasiado por el flanco de dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DXE5_TRAP,
          before: DXE5_TRAP_LAST,
        text: l(
          'After 6.dxe5 Nxb5 7.a4 d6 8.Re1? White thinks the e-file and e5 pawn are assets. In fact both knights are ready: one jumps to d4, and if it is captured, the other lands on e5.',
          'Tras 6.dxe5 Cxb5 7.a4 d6 8.Te1? las blancas creen que la columna e y el peón e5 son ventajas. En realidad ambos caballos están listos: uno salta a d4 y, si lo capturan, el otro aterriza en e5.',
        ),
        arrows: [...arrows('route', 'b5d4 c6e5'), ...arrows('threat', 'd4f3')],
        marks: [marks('weak', 'e5')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'puzzle',
        fen: DXE5_TRAP,
          before: DXE5_TRAP_LAST,
        text: l('Exploit the premature Re1. Win the e5 pawn cleanly.', 'Explota el Te1 prematuro. Gana limpiamente el peón e5.'),
        moves: uci(DXE5_TRAP, 'Nbd4 Nxd4 Nxe5'),
        why: l(
          '…Nbd4! attacks the knight on f3. If White exchanges, …Nxe5 removes the advanced pawn with the other knight. Black is not just regaining material — the centre disappears and the pieces become active.',
          '¡…Cbd4! ataca al caballo de f3. Si las blancas cambian, …Cxe5 elimina el peón avanzado con el otro caballo. Las negras no solo recuperan material: el centro desaparece y las piezas se activan.',
        ),
        arrows: [...arrows('key', 'b5d4'), ...arrows('threat', 'd4f3 c6e5')],
        marks: [marks('weak', 'e5')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'concept',
        fen: QE2_START,
          before: QE2_START_LAST,
        text: l(
          'White’s 5.Qe2 attacks the knight while defending e4. The Berlin answer is counterintuitive: do not defend passively — retreat with …Ng5!? and invite White to grab e5.',
          'La jugada 5.De2 ataca al caballo mientras defiende e4. La respuesta berlinesa es contraintuitiva: no defiendas pasivamente; retrocede con …Cg5!? e invita a las blancas a tomar e5.',
        ),
        arrows: [...arrows('route', 'e4g5 c6d4'), ...arrows('threat', 'f3e5')],
        marks: [marks('key', 'g5')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'puzzle',
        fen: QE2_START,
          before: QE2_START_LAST,
        text: l('Use the Berlin counterattack. Retreat the knight, then hit White’s queen after Nxe5.', 'Usa el contraataque berlinés. Retira el caballo y luego golpea a la dama blanca tras Cxe5.'),
        moves: uci(QE2_START, 'Ng5 Nxe5 Nd4'),
        why: l(
          '…Ng5!? keeps the piece active. After Nxe5, …Nd4! attacks the queen and forces White to spend another tempo; Black regains the pawn with development and central influence.',
          '¡…Cg5!? mantiene activa la pieza. Tras Cxe5, ¡…Cd4! ataca a la dama y obliga a las blancas a gastar otro tiempo; las negras recuperan el peón con desarrollo e influencia central.',
        ),
        arrows: [...arrows('route', 'e4g5'), ...arrows('key', 'c6d4')],
        marks: [marks('key', 'd4')[0], marks('weak', 'e2')[0]],
      },
      {
        kind: 'puzzle',
        fen: NC2_TRAP,
          before: NC2_TRAP_LAST,
        text: l('White tried to kick the d4 knight with c3. Find the square that ignores the threat and invades the camp.', 'Las blancas intentaron expulsar al caballo de d4 con c3. Encuentra la casilla que ignora la amenaza e invade el campo enemigo.'),
        moves: uci(NC2_TRAP, 'Nc2'),
        why: l(
          '…Nc2! is the tactical point. The knight cannot be chased by the pawn it has just jumped past, attacks the a1 rook, and leaves White’s queen and bishop badly coordinated. Activity matters more than retreating.',
          '¡…Cc2! es la clave táctica. El peón que acaba de saltar ya no puede expulsar al caballo, que ataca la torre a1 y deja mal coordinadas a dama y alfil blancos. La actividad importa más que retirarse.',
        ),
        arrows: [...arrows('key', 'd4c2'), ...arrows('threat', 'c2a1')],
        marks: [marks('weak', 'a1')[0], marks('key', 'c2')[0]],
      },
      {
        kind: 'concept',
        fen: ROOK_TRAP,
          before: ROOK_TRAP_LAST,
        text: l(
          'White’s rook reached a7 in the Wall endgame, but activity is not the same as safety. Black’s king can step toward the queenside while the bishop on b7 controls the a8 square.',
          'La torre blanca llegó a a7 en el final del Muro, pero actividad no es lo mismo que seguridad. El rey negro puede acercarse al flanco de dama mientras el alfil de b7 controla la casilla a8.',
        ),
        arrows: [...arrows('route', 'e8d7'), ...arrows('key', 'b7a8')],
        marks: [marks('weak', 'a7')[0], marks('key', 'a8')[0]],
      },
      {
        kind: 'puzzle',
        fen: ROOK_TRAP,
          before: ROOK_TRAP_LAST,
        text: l('Corner the a7 rook. Bring the king closer, then challenge the rook along the a-file.', 'Arrincona la torre de a7. Acerca el rey y luego desafía a la torre por la columna a.'),
        moves: uci(ROOK_TRAP, 'Kd7 Nc3 Ra8'),
        why: l(
          '…Kd7! first improves the king and covers the seventh rank. After a neutral move such as Nc3, …Ra8! uses the bishop’s protection of a8: White’s rook must exchange itself or remain cornered on the edge.',
          '¡…Rd7! primero mejora al rey y cubre la séptima fila. Tras una jugada neutra como Cc3, ¡…Ta8! usa la protección del alfil sobre a8: la torre blanca debe cambiarse o quedarse arrinconada en el borde.',
        ),
        arrows: [...arrows('route', 'e8d7 h8a8'), ...arrows('key', 'b7a8')],
        marks: [marks('weak', 'a7')[0], marks('key', 'a8')[0]],
      },
    ],
  },
]
