import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: standard Ruy Lopez theory, especially the Closed Spanish move orders,
// Schliemann and Classical defences. All teaching text is original.

export const RUY_LOPEZ_INFO: SystemInfo = {
  id: 'ruy-lopez',
  side: 'w',
  family: 'white-e4',
  name: { en: 'Ruy Lopez', es: 'Ruy López' },
  tagline: { en: 'Pin the defender, build c3–d4, squeeze slowly', es: 'Clava al defensor, construye c3–d4 y estrangula despacio' },
}

const E5_PRESSURE = after('e4 e5 Nf3 Nc6 Bb5')
const E5_PRESSURE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5')
const CENTER_READY = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O')
const CENTER_READY_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O')
const CLOSED_SHELL = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4')
const CLOSED_SHELL_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4')
const MANEUVER_READY = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4 Re8')
const MANEUVER_READY_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4 Re8')
const MANEUVER_DONE = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4 Re8 Nbd2 Bf8 Nf1')
const MANEUVER_DONE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4 Re8 Nbd2 Bf8 Nf1')
const CENTRAL_ASK = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4')
const CENTRAL_ASK_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4')
const CENTRAL_RECEIPT = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4 O-O Be7 Re1')
const CENTRAL_RECEIPT_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4 O-O Be7 Re1')
const QUEENSIDE_TENSION = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 Na5 Bc2 c5')
const QUEENSIDE_TENSION_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 Na5 Bc2 c5')
const EXCHANGE_GREED = after('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5')
const EXCHANGE_GREED_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5')
const NOAH_START = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4')
const NOAH_START_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4')
const NOAH_NET = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4')
const NOAH_NET_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4')
const CLASSICAL_CROSSFIRE = after('e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3')
const CLASSICAL_CROSSFIRE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3')
const SCHLIEMANN_PUSH = after('e4 e5 Nf3 Nc6 Bb5 f5 Nc3 Nf6 exf5 e4')
const SCHLIEMANN_PUSH_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 f5 Nc3 Nf6 exf5 e4')
const OPEN_SPANISH_GREED = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4')
const OPEN_SPANISH_GREED_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4')

const START = after('')
const START_LAST = lastMoveOf('')
const RL_MAIN = 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6'
const RL_MAIN_NOTES = {
  0: l('e4 claims the centre and opens lines for the bishop that will become Spanish.', 'e4 ocupa el centro y abre líneas para el alfil que se volverá español.'),
  2: l('Nf3 develops and attacks e5 immediately. The Ruy Lopez begins by questioning Black’s centre.', 'Cf3 desarrolla y ataca e5 de inmediato. La Ruy López empieza interrogando el centro negro.'),
  4: l('Bb5 pins the defender of e5. You are not winning a pawn yet; you are storing pressure.', 'Ab5 clava al defensor de e5. Todavía no ganas un peón; estás acumulando presión.'),
  6: l('Ba4 keeps the pin alive. Do not trade the bishop just because Black asked it a question.', 'Aa4 mantiene viva la clavada. No cambies el alfil solo porque las negras le preguntaron.'),
  8: l('Castle before opening the centre. The Spanish squeeze works because your king is safe first.', 'Enroca antes de abrir el centro. La estrangulación española funciona porque tu rey está seguro primero.'),
  10: l('Re1 reinforces e4 and waits on the e-file. Now c3 and d4 can be prepared without losing the centre.', 'Te1 refuerza e4 y espera en la columna e. Ahora c3 y d4 pueden prepararse sin perder el centro.'),
  12: l('Bb3 preserves the bishop. It leaves the pin for a moment, but keeps the long diagonal and the squeeze alive.', 'Ab3 conserva el alfil. Abandona la clavada un momento, pero mantiene vivas la gran diagonal y la estrangulación.'),
}
const RL_MAIN_THEIR_NOTES = {
  1: l('Black claims equal central space, but e5 becomes a target; your Nf3 attacks it immediately.', 'Las negras toman espacio central igualado, pero e5 se vuelve objetivo; tu Cf3 lo ataca de inmediato.'),
  3: l('Black develops and defends e5, but the knight steps onto the pinning square; Bb5 uses it at once.', 'Las negras desarrollan y defienden e5, pero el caballo entra en la casilla de clavada; Ab5 lo usa enseguida.'),
  5: l('Black spends a tempo asking the bishop to decide, gaining space but weakening the queenside slightly; Ba4 keeps the tension.', 'Las negras gastan un tiempo preguntando al alfil, ganan espacio pero debilitan algo el flanco de dama; Aa4 mantiene la tensión.'),
  7: l('Black develops and attacks e4, forcing you to choose a centre; castling first keeps every option open.', 'Las negras desarrollan y atacan e4, obligándote a elegir un centro; enrocar primero mantiene abiertas las opciones.'),
  9: l('Black chooses the solid Closed Defence and prepares castling, but accepts a slightly passive bishop; Re1 quietly strengthens e4.', 'Las negras eligen la sólida Defensa Cerrada y preparan el enroque, pero aceptan un alfil algo pasivo; Te1 fortalece e4 con calma.'),
  11: l('Black gains queenside space and chases the bishop, but creates hooks on a6 and b5; Bb3 simply preserves the piece.', 'Las negras ganan espacio lateral y persiguen al alfil, pero crean ganchos en a6 y b5; Ab3 simplemente conserva la pieza.'),
  13: l('Black reinforces e5 and completes the shell, but remains less active; your next plan is c3 followed by d4.', 'Las negras refuerzan e5 y completan la coraza, pero siguen menos activas; tu próximo plan es c3 seguido de d4.'),
}
const RL_D4 = 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4 O-O Be7 Re1 b5 Bb3 d6 c3 dxc3 Nxc3 O-O'
const RL_D4_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bb5 pins the defender of the central pawn.', 'Ab5 clava al defensor del peón central.'),
  6: l('Ba4 keeps the bishop and the pressure.', 'Aa4 conserva el alfil y la presión.'),
  8: l('d4 strikes at once. You offer central tension — and sometimes a pawn — for open lines and speed.', 'd4 golpea de inmediato. Ofreces tensión central, y a veces un peón, por líneas abiertas y velocidad.'),
  10: l('Castle before counting pawns. Development and king safety are the price of the central break.', 'Enroca antes de contar peones. El desarrollo y la seguridad del rey son el precio de la ruptura central.'),
  12: l('Re1 centralizes the rook and reinforces e4. The open file matters more than the pawn on d4.', 'Te1 centraliza la torre y refuerza e4. La columna abierta importa más que el peón de d4.'),
  14: l('Bb3 preserves the Spanish bishop again, still aiming into Black’s kingside.', 'Ab3 conserva otra vez al alfil español, apuntando aún hacia el rey negro.'),
  16: l('c3 undermines the advanced pawn instead of chasing it with the queen. Make Black prove the extra pawn.', 'c3 socava el peón avanzado en vez de perseguirlo con la dama. Haz que las negras demuestren su peón extra.'),
  18: l('Nxc3 recaptures with development. The knight lands centrally while Black still needs time to coordinate.', 'Cxc3 recaptura desarrollando. El caballo cae centralizado mientras las negras aún necesitan tiempo para coordinarse.'),
}
const RL_D4_THEIR_NOTES = {
  1: l('Black claims equal central space, but e5 becomes a target; your Nf3 attacks it immediately.', 'Las negras toman espacio central igualado, pero e5 se vuelve objetivo; tu Cf3 lo ataca de inmediato.'),
  3: l('Black develops and defends e5, but the knight steps onto the pinning square; Bb5 uses it at once.', 'Las negras desarrollan y defienden e5, pero el caballo entra en la casilla de clavada; Ab5 lo usa enseguida.'),
  5: l('Black asks the bishop a question and gains queenside space; Ba4 refuses to release the pressure.', 'Las negras preguntan al alfil y ganan espacio lateral; Aa4 se niega a soltar la presión.'),
  7: l('Black attacks e4 before castling, so your d4 must be a decision rather than a habit.', 'Las negras atacan e4 antes de enrocar, así que tu d4 debe ser una decisión y no una costumbre.'),
  9: l('Black wins a pawn and reduces the centre, but opens lines while behind in development; castling is your answer.', 'Las negras ganan un peón y reducen el centro, pero abren líneas estando atrasadas en desarrollo; enrocar es tu respuesta.'),
  11: l('Black develops toward safety and keeps the extra pawn, but the queenside pieces remain asleep; Re1 increases the central pressure.', 'Las negras desarrollan hacia la seguridad y conservan el peón, pero el flanco de dama sigue dormido; Te1 aumenta la presión central.'),
  13: l('Black chases the bishop and grabs space, yet spends another pawn move; Bb3 keeps your attacking piece.', 'Las negras persiguen al alfil y ganan espacio, pero gastan otra jugada de peón; Ab3 conserva tu pieza de ataque.'),
  15: l('Black reinforces e5 and prepares castling, but remains cramped; c3 attacks the pawn that is trying to hold the centre.', 'Las negras refuerzan e5 y preparan el enroque, pero siguen apretadas; c3 ataca el peón que intenta mantener el centro.'),
  17: l('Black grabs a second pawn for a moment, but allows your knight into the centre with tempo.', 'Las negras toman un segundo peón por un momento, pero permiten que tu caballo entre al centro con tiempo.'),
  19: l('Black finally castles and keeps material balance near, but your development and central squares tell the real story.', 'Las negras por fin enrocan y se acercan al equilibrio material, pero tu desarrollo y tus casillas centrales cuentan la verdadera historia.'),
}
const RL_SCHLIEMANN = 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3 Nf6 exf5 e4 Nd4 Bc5 Be2 O-O O-O'
const RL_SCHLIEMANN_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bb5 still pins the defender of e5.', 'Ab5 sigue clavando al defensor de e5.'),
  6: l('Nc3 meets the Schliemann calmly. Develop, guard e4, and make Black prove the pawn sacrifice.', 'Cc3 responde al Schliemann con calma. Desarrolla, defiende e4 y haz que las negras demuestren el sacrificio.'),
  8: l('exf5 accepts the challenge. Black’s king shelter is now permanently loosened.', 'exf5 acepta el desafío. La protección del rey negro queda aflojada para siempre.'),
  10: l('Nd4 centralizes the attacked knight. It also hits c6 and stops Black’s central pawns from rolling freely.', 'Cd4 centraliza el caballo atacado. También golpea c6 e impide que los peones centrales negros rueden libres.'),
  12: l('Be2 finishes the kingside shell. Do not chase the advanced pawn before your king is safe.', 'Ae2 completa la coraza de rey. No persigas el peón avanzado antes de que tu rey esté seguro.'),
  14: l('Castle. Black has space, but the missing f-pawn and overextended e-pawn are long-term defects.', 'Enroca. Las negras tienen espacio, pero el peón f ausente y el peón e sobreextendido son defectos duraderos.'),
}
const RL_SCHLIEMANN_THEIR_NOTES = {
  1: l('Black claims equal central space, but e5 becomes a target; your Nf3 attacks it immediately.', 'Las negras toman espacio central igualado, pero e5 se vuelve objetivo; tu Cf3 lo ataca de inmediato.'),
  3: l('Black develops and defends e5, but the knight steps onto the pinning square; Bb5 uses it at once.', 'Las negras desarrollan y defienden e5, pero el caballo entra en la casilla de clavada; Ab5 lo usa enseguida.'),
  5: l('The Schliemann attacks e4 and offers a pawn for open lines, but weakens the black king; Nc3 stays calm.', 'El Schliemann ataca e4 y ofrece un peón por líneas abiertas, pero debilita al rey negro; Cc3 se mantiene calmado.'),
  7: l('Black develops and counterattacks e4 instead of defending f5; exf5 accepts the structural damage.', 'Las negras desarrollan y contraatacan e4 en vez de defender f5; exf5 acepta el daño estructural.'),
  9: l('Black drives your knight away and gains space, but the e-pawn may become overextended; Nd4 chooses the central square.', 'Las negras expulsan a tu caballo y ganan espacio, pero el peón e puede sobreextenderse; Cd4 elige la casilla central.'),
  11: l('Black develops actively toward f2 and the centre, yet leaves the king short of cover; Be2 prepares castling.', 'Las negras desarrollan activamente hacia f2 y el centro, pero dejan al rey con poca cobertura; Ae2 prepara el enroque.'),
  13: l('Black castles into a missing f-pawn. You can castle too, then attack the advanced e-pawn and the open king.', 'Las negras enrocan sin su peón f. Tú también puedes enrocar y luego atacar el peón e avanzado y al rey abierto.'),
}
const RL_CLASSICAL = 'e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O'
const RL_CLASSICAL_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bb5 keeps the Spanish pressure even when Black chooses the Classical bishop.', 'Ab5 mantiene la presión española aunque las negras elijan el alfil clásico.'),
  6: l('c3 prepares d4. Against an active bishop, take the centre before it becomes annoying.', 'c3 prepara d4. Contra un alfil activo, toma el centro antes de que se vuelva molesto.'),
  8: l('d4 is the point of the setup: gain space with tempo while Black is still developing.', 'd4 es la clave de la estructura: gana espacio con tiempo mientras las negras aún se desarrollan.'),
  10: l('cxd4 recaptures toward the centre and keeps the broad pawn mass intact.', 'cxd4 recaptura hacia el centro y mantiene intacta la masa amplia de peones.'),
  12: l('Nc3 blocks the check with development. Do not panic about e4; activity is the compensation.', 'Cc3 bloquea el jaque desarrollando. No entres en pánico por e4; la actividad es la compensación.'),
  14: l('Castle immediately. The open centre punishes Black’s greed faster than any queen chase.', 'Enroca de inmediato. El centro abierto castiga la codicia negra más rápido que cualquier persecución de dama.'),
}
const RL_CLASSICAL_THEIR_NOTES = {
  1: l('Black claims equal central space, but e5 becomes a target; your Nf3 attacks it immediately.', 'Las negras toman espacio central igualado, pero e5 se vuelve objetivo; tu Cf3 lo ataca de inmediato.'),
  3: l('Black develops and defends e5, but the knight steps onto the pinning square; Bb5 uses it at once.', 'Las negras desarrollan y defienden e5, pero el caballo entra en la casilla de clavada; Ab5 lo usa enseguida.'),
  5: l('The Classical bishop eyes f2 and develops actively, but gives you time for c3 and d4.', 'El alfil clásico mira f2 y desarrolla activamente, pero te da tiempo para c3 y d4.'),
  7: l('Black counterattacks e4 and develops, so passive defence would hand over the initiative; d4 fights back.', 'Las negras contraatacan e4 y desarrollan, así que defender pasivamente entregaría la iniciativa; d4 contraataca.'),
  9: l('Black releases the tension before being squeezed, but opens the road for your c-pawn; recapture centrally.', 'Las negras sueltan la tensión antes de ser estranguladas, pero abren el camino a tu peón c; recaptura al centro.'),
  11: l('Black checks to interrupt your development and drag a piece to c3; answer by developing, not hiding.', 'Las negras dan jaque para interrumpir tu desarrollo y arrastrar una pieza a c3; responde desarrollando, no escondiéndote.'),
  13: l('Black grabs e4 and centralizes the knight, but is badly behind in development; castle and use the open centre.', 'Las negras toman e4 y centralizan el caballo, pero van muy atrasadas en desarrollo; enroca y usa el centro abierto.'),
}
const RL_BISHOP_QUIZ = after('e4 e5 Nf3 Nc6')
const RL_BISHOP_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nc6')
const RL_A4_QUIZ = after('e4 e5 Nf3 Nc6 Bb5 a6')
const RL_A4_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bb5 a6')

const RUY_LOPEZ_SETUP: Lesson = {
  id: 'ruy-lopez-setup',
  category: 'systems',
  system: 'ruy-lopez',
  level: 1,
  side: 'w',
  title: l('Build the Ruy Lopez from move one', 'Construye la Ruy López desde la primera jugada'),
  intro: l(
    'Do not just recognise the Spanish — play it. Build the Closed main line by hand, then repeat it against the central break, the Schliemann and the Classical Defence.',
    'No reconozcas solo la Española: juégala. Construye la línea principal Cerrada con tus manos y repítela contra la ruptura central, el Schliemann y la Defensa Clásica.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(RL_MAIN),
          before: lastMoveOf(RL_MAIN),
      text: l(
        'This is the Closed Spanish position: bishop preserved on b3, rook behind e4, king safe, and Black solid but passive. The next layer is c3 followed by d4. Now build the road yourself.',
        'Esta es la posición de la Española Cerrada: alfil conservado en b3, torre detrás de e4, rey seguro y negras sólidas pero pasivas. La siguiente capa es c3 seguido de d4. Ahora construye tú el camino.',
      ),
      arrows: [...arrows('plan', 'c2c3 d2d4'), ...arrows('route', 'b1d2 d2f1')],
      marks: [marks('key', 'e5')[0], marks('key', 'd4')[0], marks('key', 'b3')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: RL_MAIN, notes: RL_MAIN_NOTES, theirNotes: RL_MAIN_THEIR_NOTES, text: l('Play the Morphy Closed Defence line against the standard setup — follow the arrows and the reasons.', 'Juega la línea Morphy de la Defensa Cerrada contra la estructura estándar: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: RL_MAIN, notes: RL_MAIN_NOTES, theirNotes: RL_MAIN_THEIR_NOTES, text: l('Now rebuild the Closed Spanish from memory. Same pressure, same patience, no arrows.', 'Ahora reconstruye la Española Cerrada de memoria. Misma presión, misma paciencia, sin flechas.') },
    {
      kind: 'quiz',
      fen: RL_BISHOP_QUIZ,
          before: RL_BISHOP_QUIZ_LAST,
      text: l('Why does the Ruy Lopez play Bb5 instead of defending e4 or occupying the centre again?', '¿Por qué la Ruy López juega Ab5 en vez de defender e4 u ocupar otra vez el centro?'),
      options: [
        l('It pins the knight that defends e5 and creates long-term pressure', 'Clava al caballo que defiende e5 y crea presión duradera'),
        l('It wins the e5 pawn immediately because the knight is unable to recapture', 'Gana el peón e5 inmediatamente porque el caballo no puede recapturar'),
        l('It mainly prepares Bxc6 so White can castle queenside faster', 'Principalmente prepara Axc6 para que las blancas enroquen largo más rápido'),
      ],
      answer: 0,
      why: l(
        'The bishop attacks the defender, not yet the pawn. Because Nc6 is tied to e5, Black must organise every central answer carefully. That slow pressure is the Spanish.',
        'El alfil ataca al defensor, todavía no al peón. Como Cc6 está atado a e5, las negras deben organizar cada respuesta central con cuidado. Esa presión lenta es la Española.',
      ),
      arrows: [...arrows('key', 'f1b5'), ...arrows('threat', 'b5c6 c6e5')],
      marks: marks('key', 'c6 e5'),
    },
    {
      kind: 'quiz',
      fen: RL_A4_QUIZ,
          before: RL_A4_QUIZ_LAST,
      text: l('Black has just played …a6. Why is Ba4 the normal Spanish answer?', 'Las negras acaban de jugar …a6. ¿Por qué Aa4 es la respuesta española normal?'),
      options: [
        l('It keeps the pin and the bishop pair without giving Black free central clarity', 'Mantiene la clavada y la pareja de alfiles sin regalar claridad central a las negras'),
        l('It protects the a-pawn so White can push a4 without losing material', 'Protege al peón a para que las blancas jueguen a4 sin perder material'),
        l('It prepares Bb3 permanently, because the bishop can never again pin the knight', 'Prepara Ab3 permanentemente, porque el alfil ya nunca podrá clavar al caballo'),
      ],
      answer: 0,
      why: l(
        'Ba4 is a disciplined retreat. The bishop remains useful, the pin remains annoying, and Black has spent a queenside pawn move without solving e5.',
        'Aa4 es una retirada disciplinada. El alfil sigue útil, la clavada sigue molestando y las negras gastaron una jugada de peón lateral sin resolver e5.',
      ),
      arrows: [...arrows('key', 'b5a4'), ...arrows('route', 'a4b3')],
      marks: marks('key', 'c6'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: RL_D4, notes: RL_D4_NOTES, theirNotes: RL_D4_THEIR_NOTES, text: l('Black allows the early central break. Follow the guided moves and notice how development matters more than the pawn.', 'Las negras permiten la ruptura central temprana. Sigue las jugadas guiadas y observa que el desarrollo importa más que el peón.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: RL_D4, notes: RL_D4_NOTES, theirNotes: RL_D4_THEIR_NOTES, text: l('Repeat the Marshall-flavoured central break from memory: strike, castle, then undermine with c3.', 'Repite de memoria la ruptura central de sabor Marshall: golpea, enroca y luego socava con c3.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: RL_SCHLIEMANN, notes: RL_SCHLIEMANN_NOTES, theirNotes: RL_SCHLIEMANN_THEIR_NOTES, text: l('Black offers the Schliemann Gambit. From memory: develop calmly, accept the pawn, and finish your king safety.', 'Las negras ofrecen el Gambito Schliemann. De memoria: desarrolla con calma, acepta el peón y completa la seguridad del rey.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: RL_CLASSICAL, notes: RL_CLASSICAL_NOTES, theirNotes: RL_CLASSICAL_THEIR_NOTES, text: l('Black chooses the Classical …Bc5. From memory: prepare c3–d4 and use the open centre before greed catches up.', 'Las negras eligen la clásica …Ac5. De memoria: prepara c3–d4 y usa el centro abierto antes de que la codicia se estabilice.') },
    {
      kind: 'concept',
      fen: after(RL_MAIN),
          before: lastMoveOf(RL_MAIN),
      text: l(
        'You have rebuilt the Spanish against four different replies. The constant is not a memorised trap: it is pressure on e5, preservation of the bishop, king safety, and the c3–d4 central lever.',
        'Has reconstruido la Española contra cuatro respuestas distintas. La constante no es una trampa memorizada: es presión sobre e5, conservación del alfil, seguridad del rey y la palanca central c3–d4.',
      ),
      marks: [marks('key', 'e5')[0], marks('key', 'b3')[0], marks('key', 'd4')[0]],
      arrows: arrows('plan', 'c2c3 d2d4 b1d2'),
    },
  ],
}

export const RUY_LOPEZ: Lesson[] = [
  RUY_LOPEZ_SETUP,
  {
    id: 'ruy-lopez-plans',
    category: 'systems',
    system: 'ruy-lopez',
    level: 2,
    side: 'w',
    title: l('Play the Spanish squeeze', 'Juega la estrangulación española'),
    intro: l(
      'The Ruy Lopez is not a race for cheap pawns. Learn how pressure on e5, the c3–d4 break, and the knight manoeuvre turn a quiet opening into a long-term squeeze.',
      'La Ruy López no es una carrera por peones baratos. Aprende cómo la presión sobre e5, la ruptura c3–d4 y la maniobra de caballo convierten una apertura tranquila en estrangulación duradera.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: E5_PRESSURE,
          before: E5_PRESSURE_LAST,
        text: l(
          'Bb5 is pressure with patience. The knight on c6 defends e5, so every exchange or advance around the centre must be calculated through that pin.',
          'Ab5 es presión con paciencia. El caballo de c6 defiende e5, así que cada cambio o avance alrededor del centro debe calcularse a través de esa clavada.',
        ),
        arrows: [...arrows('key', 'f1b5'), ...arrows('threat', 'b5c6')],
        marks: marks('key', 'c6 e5'),
      },
      {
        kind: 'concept',
        fen: CLOSED_SHELL,
          before: CLOSED_SHELL_LAST,
        text: l(
          'This is the dream shell after the lever lands: king castled, rook on e1, bishop safe on b3, pawns on c3 and d4. Black must now exchange, hold e5, or concede space.',
          'Esta es la coraza soñada después de soltar la palanca: rey enrocado, torre en e1, alfil seguro en b3 y peones en c3 y d4. Las negras deben cambiar, mantener e5 o conceder espacio.',
        ),
        arrows: [...arrows('key', 'c2c3'), ...arrows('plan', 'd2d4')],
        marks: marks('key', 'd4 e4'),
      },
      {
        kind: 'quiz',
        fen: CENTER_READY,
          before: CENTER_READY_LAST,
        text: l('Why does White spend a tempo on c3 before pushing d4?', '¿Por qué gastan las blancas un tiempo en c3 antes de empujar d4?'),
        options: [
          l('It supports the centre and lets White recapture on d4 with a pawn', 'Apoya el centro y permite recapturar en d4 con un peón'),
          l('It permanently prevents ...Na5, so the Spanish bishop can never be chased', 'Impide permanentemente ...Ca5, así que el alfil español nunca puede ser perseguido'),
          l('It mainly prepares Qc2, connecting the rooks before any central action', 'Principalmente prepara Dc2, conectando las torres antes de cualquier acción central'),
        ],
        answer: 0,
        why: l(
          'c3 turns d4 from a one-move gesture into a structure. If Black exchanges there, cxd4 keeps a broad centre; if Black waits, the tension keeps costing time.',
          'c3 convierte d4 en una estructura, no en un gesto de una jugada. Si las negras cambian ahí, cxd4 conserva un centro amplio; si esperan, la tensión sigue costando tiempo.',
        ),
        arrows: arrows('plan', 'c2c3 d2d4'),
        marks: marks('key', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: CENTER_READY,
          before: CENTER_READY_LAST,
        text: l('The shell is complete. Release the central lever.', 'La coraza está completa. Libera la palanca central.'),
        moves: uci(CENTER_READY, 'd4'),
        why: l(
          'd4! is the move the whole setup prepared. It challenges e5, gains space, and forces Black to choose between tension, exchange, or passive defence.',
          '¡d4! es la jugada que toda la estructura preparó. Desafía e5, gana espacio y obliga a las negras a elegir entre tensión, cambio o defensa pasiva.',
        ),
        arrows: [...arrows('key', 'd2d4'), ...arrows('threat', 'd4e5')],
        marks: marks('key', 'd4 e5'),
      },
      {
        kind: 'concept',
        fen: MANEUVER_DONE,
          before: MANEUVER_DONE_LAST,
        text: l(
          'The Spanish squeeze is slow. Nbd2–f1 is not an odd dance: the knight heads toward g3 or e3, watches f5 and d5, and frees c2 for the bishop.',
          'La estrangulación española es lenta. Cbd2–f1 no es una danza rara: el caballo se dirige a g3 o e3, vigila f5 y d5, y libera c2 para el alfil.',
        ),
        arrows: [...arrows('route', 'b1d2 d2f1 f1g3'), ...arrows('route', 'b3c2')],
        marks: marks('key', 'f1 g3 d5'),
      },
      {
        kind: 'puzzle',
        fen: MANEUVER_READY,
          before: MANEUVER_READY_LAST,
        text: l('Black has reinforced the e-file. Improve your worst piece with the classic Spanish manoeuvre.', 'Las negras reforzaron la columna e. Mejora tu peor pieza con la maniobra clásica española.'),
        moves: uci(MANEUVER_READY, 'Nbd2 Bf8 Nf1'),
        why: l(
          'Nbd2 and Nf1 reposition the knight before forcing anything. In the Ruy Lopez, the side with more patient piece improvement often owns the break when it finally lands.',
          'Cbd2 y Cf1 recolocan el caballo antes de forzar nada. En la Ruy López, el bando que mejora piezas con más paciencia suele dominar la ruptura cuando por fin llega.',
        ),
        arrows: [...arrows('route', 'b1d2 d2f1'), ...arrows('plan', 'f1g3')],
        marks: marks('key', 'f1 g3'),
      },
      {
        kind: 'concept',
        fen: CENTRAL_RECEIPT,
          before: CENTRAL_RECEIPT_LAST,
        text: l(
          'The early d4 branch is a different weapon: Black has the pawn, but you have castled, centralised the rook, and kept the bishop alive. Do not grab it back carelessly; use the lead first.',
          'La rama del d4 temprano es un arma distinta: las negras tienen el peón, pero tú enrocaste, centralizaste la torre y conservaste el alfil. No lo recuperes descuidadamente; primero usa la ventaja de desarrollo.',
        ),
        arrows: [...arrows('key', 'f1e1'), ...arrows('plan', 'c2c3')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_ASK,
          before: CENTRAL_ASK_LAST,
        text: l('Black accepted the central pawn. Answer with development, not greed.', 'Las negras aceptaron el peón central. Responde con desarrollo, no con codicia.'),
        moves: uci(CENTRAL_ASK, 'O-O Be7 Re1'),
        why: l(
          'O-O and Re1 put king safety and central pressure first. The pawn on d4 is not going anywhere; Black’s lack of development is the real target.',
          'O-O y Te1 priorizan la seguridad del rey y la presión central. El peón de d4 no se escapa; el atraso de desarrollo negro es el verdadero objetivo.',
        ),
        arrows: [...arrows('key', 'e1g1 f1e1'), ...arrows('threat', 'e1e4')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: QUEENSIDE_TENSION,
          before: QUEENSIDE_TENSION_LAST,
        text: l(
          'Black often wins a “free” tempo by chasing the bishop with …Na5 and expanding with …c5. Do not answer cheaply on the queenside. Keep the bishop, keep the centre, and make the offside knight justify itself.',
          'Las negras suelen ganar un tiempo “gratis” persiguiendo al alfil con …Ca5 y expandiéndose con …c5. No respondas con trucos baratos en el flanco de dama. Conserva el alfil, conserva el centro y haz que el caballo marginal se justifique.',
        ),
        arrows: [...arrows('route', 'b3c2'), ...arrows('plan', 'd2d4')],
        marks: [marks('key', 'c2')[0], marks('weak', 'a5')[0]],
      },
      {
        kind: 'quiz',
        fen: QUEENSIDE_TENSION,
          before: QUEENSIDE_TENSION_LAST,
        text: l('What is the disciplined Spanish response to Black’s queenside chase?', '¿Cuál es la respuesta española disciplinada a la persecución lateral negra?'),
        options: [
          l('Use d4 to open the centre while the a5 knight is far from it', 'Usar d4 para abrir el centro mientras el caballo de a5 está lejos'),
          l('Chase the b5 pawn with a4 before doing anything in the centre', 'Perseguir el peón b5 con a4 antes de hacer nada en el centro'),
          l('Trade the bishop for the a5 knight immediately, before it becomes strong', 'Cambiar de inmediato el alfil por el caballo de a5 antes de que se vuelva fuerte'),
        ],
        answer: 0,
        why: l(
          'The queenside demonstration costs Black coordination. The centre is where your pieces already point, and a knight on a5 often returns only after the important decisions are over.',
          'La demostración lateral cuesta coordinación a las negras. El centro es donde ya apuntan tus piezas, y un caballo en a5 suele volver solo después de las decisiones importantes.',
        ),
        arrows: [...arrows('plan', 'd2d4'), ...arrows('threat', 'd4e5')],
        marks: marks('weak', 'a5'),
      },
    ],
  },
  {
    id: 'ruy-lopez-traps',
    category: 'systems',
    system: 'ruy-lopez',
    level: 3,
    side: 'w',
    title: l('Ruy Lopez traps: greed has a price', 'Trampas de la Ruy López: la codicia tiene precio'),
    intro: l(
      'Spanish tactics usually punish haste: a pawn grabbed too early, a bishop chased too far, or a central break made without development. Learn the sharp moments without abandoning the squeeze.',
      'Las tácticas españolas suelen castigar la prisa: un peón tomado demasiado pronto, un alfil perseguido demasiado lejos o una ruptura central sin desarrollo. Aprende los momentos agudos sin abandonar la estrangulación.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NOAH_NET,
          before: NOAH_NET_LAST,
        text: l(
          'The Noah’s Ark Trap is the warning label on the Spanish bishop. After a careless Qxd4, Black’s …c5, …Be6 and …c4 pawn roller can trap the bishop on b3 inside a queenside “ark”.',
          'La trampa del Arca de Noé es la etiqueta de advertencia del alfil español. Tras un descuidado Dxd4, la avalancha …c5, …Ae6 y …c4 puede atrapar al alfil de b3 dentro de un “arca” lateral.',
        ),
        arrows: [...arrows('threat', 'c5c4 c4b3'), ...arrows('route', 'c8e6 e6d7')],
        marks: [marks('weak', 'b3')[0], marks('weak', 'd5')[0]],
      },
      {
        kind: 'quiz',
        fen: NOAH_START,
          before: NOAH_START_LAST,
        text: l('Black has just given you the d4 pawn. Why is Qxd4 the wrong kind of greed?', 'Las negras acaban de ofrecerte el peón d4. ¿Por qué Dxd4 es el tipo equivocado de codicia?'),
        options: [
          l('It puts the queen on the pawn roller’s road and leaves b3 short of air', 'Coloca la dama en el camino de la avalancha y deja a b3 sin aire'),
          l('It loses e4 immediately to a check on b4', 'Pierde e4 inmediatamente por un jaque en b4'),
          l('It blocks the e-file, so White can never castle short again', 'Bloquea la columna e, así que las blancas nunca podrán volver a enrocar corto'),
        ],
        answer: 0,
        why: l(
          'The pawn is not going anywhere. Qxd4 allows …c5 with tempo, then …Be6 and …c4: suddenly both queen and bishop are fighting for the same few squares.',
          'El peón no se escapa. Dxd4 permite …c5 con tiempo, luego …Ae6 y …c4: de repente dama y alfil pelean por las mismas pocas casillas.',
        ),
        arrows: [...arrows('threat', 'c7c5 c5c4'), ...arrows('key', 'd1d4')],
        marks: marks('weak', 'b3'),
      },
      {
        kind: 'puzzle',
        fen: NOAH_START,
          before: NOAH_START_LAST,
        text: l('Refuse the queen grab. Undermine the pawn and recapture with development.', 'Rechaza la captura de dama. Socava el peón y recaptura desarrollando.'),
        moves: uci(NOAH_START, 'c3 dxc3 Nxc3'),
        why: l(
          'c3! attacks the advanced pawn without exposing the queen. If Black captures, Nxc3 develops with tempo and keeps the Spanish bishop safe behind the centre.',
          '¡c3! ataca el peón avanzado sin exponer a la dama. Si las negras capturan, Cxc3 desarrolla con tiempo y mantiene seguro al alfil español detrás del centro.',
        ),
        arrows: [...arrows('key', 'c2c3'), ...arrows('route', 'b1c3')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: EXCHANGE_GREED,
          before: EXCHANGE_GREED_LAST,
        text: l(
          'The exchange on c6 followed by Nxe5 looks like a clean pawn. It is only borrowed: …Qd4 hits both the knight on e5 and the pawn on e4, while Black keeps the bishop pair and open lines.',
          'El cambio en c6 seguido de Cxe5 parece un peón limpio. Solo es prestado: …Dd4 golpea tanto al caballo de e5 como al peón de e4, mientras las negras conservan la pareja de alfiles y líneas abiertas.',
        ),
        arrows: [...arrows('threat', 'd8d4 d4e5 d4e4'), ...arrows('key', 'f3e5')],
        marks: [marks('weak', 'e4')[0], marks('weak', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: RL_A4_QUIZ,
          before: RL_A4_QUIZ_LAST,
        text: l('Why is the automatic Bxc6 followed by Nxe5 usually a false shortcut?', '¿Por qué el automático Axc6 seguido de Cxe5 suele ser un atajo falso?'),
        options: [
          l('Because Black’s queen can hit e4 and the knight together, restoring the balance with activity', 'Porque la dama negra puede golpear e4 y al caballo a la vez, restaurando el equilibrio con actividad'),
          l('Because the a6 pawn can capture the bishop on c6 before the knight moves', 'Porque el peón a6 puede capturar al alfil en c6 antes de que el caballo se mueva'),
          l('Because White is then forced to castle queenside and abandon the centre', 'Porque las blancas quedan obligadas a enrocar largo y abandonar el centro'),
        ],
        answer: 0,
        why: l(
          'The Spanish pin is pressure, not a coupon for a free pawn. Until Black is undeveloped or the e-file works for you, exchanging the bishop can solve Black’s defence for them.',
          'La clavada española es presión, no un cupón de peón gratis. Hasta que las negras estén atrasadas o la columna e trabaje para ti, cambiar el alfil puede resolverles la defensa.',
        ),
        arrows: [...arrows('threat', 'd8d4'), ...arrows('key', 'a4c6')],
        marks: marks('weak', 'e4 e5'),
      },
      {
        kind: 'puzzle',
        fen: CLASSICAL_CROSSFIRE,
          before: CLASSICAL_CROSSFIRE_LAST,
        text: l('Black grabbed pieces in the Classical centre. Use the pawn lever that attacks the knight and opens the crossfire.', 'Las negras tomaron piezas en el centro clásico. Usa la palanca de peón que ataca al caballo y abre el fuego cruzado.'),
        moves: uci(CLASSICAL_CROSSFIRE, 'd5'),
        why: l(
          'd5! hits the knight on c6 while Black’s bishop and e4 knight are still loose. The exact continuation depends on Black, but the central lever is the move that makes greed hurt.',
          '¡d5! golpea al caballo de c6 mientras el alfil y el caballo de e4 negros siguen sueltos. La continuación exacta depende de las negras, pero la palanca central es la jugada que hace doler la codicia.',
        ),
        arrows: [...arrows('key', 'd4d5'), ...arrows('threat', 'd5c6')],
        marks: [marks('weak', 'c6')[0], marks('weak', 'e4')[0]],
      },
      {
        kind: 'puzzle',
        fen: SCHLIEMANN_PUSH,
          before: SCHLIEMANN_PUSH_LAST,
        text: l('Black pushed the Schliemann pawn to e4 and attacked your knight. Choose the central response.', 'Las negras empujaron el peón Schliemann a e4 y atacaron tu caballo. Elige la respuesta central.'),
        moves: uci(SCHLIEMANN_PUSH, 'Nd4'),
        why: l(
          'Nd4! centralizes instead of retreating home. The knight attacks c6, blocks Black’s central expansion, and leaves the e4 pawn exposed as a long-term target.',
          '¡Cd4! centraliza en vez de retroceder a casa. El caballo ataca c6, bloquea la expansión central negra y deja al peón e4 expuesto como objetivo duradero.',
        ),
        arrows: [...arrows('key', 'f3d4'), ...arrows('threat', 'd4c6')],
        marks: marks('weak', 'e4 c6'),
      },
      {
        kind: 'puzzle',
        fen: QUEENSIDE_TENSION,
          before: QUEENSIDE_TENSION_LAST,
        text: l('Black chased your bishop and expanded on the queenside. Punish the offside knight through the centre.', 'Las negras persiguieron tu alfil y se expandieron en el flanco de dama. Castiga al caballo marginal a través del centro.'),
        moves: uci(QUEENSIDE_TENSION, 'd4 cxd4 cxd4'),
        why: l(
          'd4! opens the position while the knight sits on a5. After cxd4 cxd4, your centre is broad and the queenside demonstration has not helped Black defend it.',
          '¡d4! abre la posición mientras el caballo está en a5. Tras cxd4 cxd4, tu centro es amplio y la demostración lateral no ayudó a las negras a defenderlo.',
        ),
        arrows: [...arrows('key', 'd2d4'), ...arrows('route', 'c3d4'), ...arrows('threat', 'd4e5')],
        marks: [marks('weak', 'a5')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'puzzle',
        fen: OPEN_SPANISH_GREED,
          before: OPEN_SPANISH_GREED_LAST,
        text: l('Black took e4 before completing development. Use the open file, then question the knight.', 'Las negras tomaron e4 antes de completar el desarrollo. Usa la columna abierta y luego interroga al caballo.'),
        moves: uci(OPEN_SPANISH_GREED, 'Re1 d5 d3'),
        why: l(
          'Re1! attacks the intruder immediately. When …d5 supports it, d3 asks again: the knight must move or become a target while Black’s king is still in the centre.',
          '¡Te1! ataca al intruso de inmediato. Cuando …d5 lo apoya, d3 pregunta otra vez: el caballo debe moverse o convertirse en objetivo mientras el rey negro sigue en el centro.',
        ),
        arrows: [...arrows('key', 'f1e1'), ...arrows('threat', 'e1e4 d2d3')],
        marks: marks('weak', 'e4'),
      },
    ],
  },
]
