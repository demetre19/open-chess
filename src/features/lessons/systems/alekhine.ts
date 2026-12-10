import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Graham Burgess, Alekhine's Defence (primary, especially the Kengis
// repertoire and Chase ideas), and Sawyer's Alekhine games for supplementary sidelines. Text is original.

export const ALEKHINE_INFO: SystemInfo = {
  id: 'alekhine',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Alekhine Defence', es: 'Defensa Alekhine' },
  tagline: { en: 'Provoke the e5 wedge, undermine it, counterattack', es: 'Provoca la cuña e5, socávala y contraataca' },
}

const PROVOKED = after('e4 Nf6 e5 Nd5')
const PROVOKED_LAST = lastMoveOf('e4 Nf6 e5 Nd5')
const KENGIS_CHOICE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5')
const KENGIS_CHOICE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5')
const DXE5_CHOICE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5')
const DXE5_CHOICE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5')
const DXE5_POSITION = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5 Bg4 h3 Bxf3 Qxf3 e6')
const DXE5_POSITION_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5 Bg4 h3 Bxf3 Qxf3 e6')
const MODEL_CONTINUATION = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1 O-O Bb3 Be6 c3')
const MODEL_CONTINUATION_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1 O-O Bb3 Be6 c3')
const C4_CHALLENGE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 c4 Nb6 Be3 Bg7 Nc3')
const C4_CHALLENGE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 c4 Nb6 Be3 Bg7 Nc3')
const C4_COUNTER = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 c4 Nb6 Be3 Bg7 Nc3 c5 dxc5 Qxd1+ Rxd1 Bxe5')
const C4_COUNTER_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 c4 Nb6 Be3 Bg7 Nc3 c5 dxc5 Qxd1+ Rxd1 Bxe5')
const BXC3_POSITION = after('e4 Nf6 e5 Nd5 Nc3 Nxc3 bxc3 d5 d4 c5 Nf3 Nc6 Be2 Bg4 O-O e6')
const BXC3_POSITION_LAST = lastMoveOf('e4 Nf6 e5 Nd5 Nc3 Nxc3 bxc3 d5 d4 c5 Nf3 Nc6 Be2 Bg4 O-O e6')
const FOUR_NC3_SYNTH = after('e4 Nf6 e5 Nd5 d4 d6 Nc3 Nxc3 bxc3 dxe5')
const FOUR_NC3_SYNTH_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nc3 Nxc3 bxc3 dxe5')
const QF3_GREED = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Qf3 e6 c4 Nb4 Qxb7')
const QF3_GREED_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Qf3 e6 c4 Nb4 Qxb7')
const CHASE_TRAP = after('e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 e6 Nc3 Bxc5 d4 Bb4 Qg4 Nxc3 bxc3')
const CHASE_TRAP_LAST = lastMoveOf('e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 e6 Nc3 Bxc5 d4 Bb4 Qg4 Nxc3 bxc3')
const KENGIS_TACTIC = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Nd2 Nd7 Ndf3 O-O c3 Nxe5 Nxe5 Be6 Nd3')
const KENGIS_TACTIC_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Nd2 Nd7 Ndf3 O-O c3 Nxe5 Nxe5 Be6 Nd3')

const START = after('')
const START_LAST = lastMoveOf('')
const AL_MAIN = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1 O-O Bb3 Be6'
const AL_MAIN_NOTES = {
  1: l('Challenge e4 immediately. You invite the pawn forward instead of defending passively.', 'Desafía e4 de inmediato. Invitas al peón a avanzar en vez de defenderte pasivamente.'),
  3: l('Centralise the knight when it is kicked. d5 is a strong post, not a retreat of shame.', 'Centraliza el caballo cuando lo expulsan. d5 es un puesto fuerte, no una retirada vergonzosa.'),
  5: l('Undermine the wedge at once. The e5 pawn is space today and a target tomorrow.', 'Socava la cuña de inmediato. El peón e5 hoy es espacio y mañana será objetivo.'),
  7: l('Exchange the advanced pawn before White surrounds it with pieces.', 'Cambia el peón avanzado antes de que las blancas lo rodeen de piezas.'),
  9: l('Choose the Kengis move …g6. You develop the dark bishop and leave the d5 knight in place until White makes it move.', 'Elige la jugada Kengis …g6. Desarrollas el alfil de casillas negras y dejas el caballo de d5 hasta que las blancas lo obliguen a moverse.'),
  11: l('Support d5 and prepare the freeing …c5 break. This small pawn move is the Kengis backbone.', 'Apoya d5 y prepara la ruptura liberadora …c5. Este pequeño peón es la espina dorsal Kengis.'),
  13: l('Complete the fianchetto. The g7 bishop protects the king and watches the central dark squares.', 'Completa el fianchetto. El alfil de g7 protege al rey y vigila las casillas negras centrales.'),
  15: l('Castle before opening the centre. Counterplay is strongest when your king is already safe.', 'Enroca antes de abrir el centro. El contrajuego es más fuerte cuando tu rey ya está seguro.'),
  17: l('Develop the bishop to e6 and challenge White’s active bishop. The knight on d5 still waits for the right moment.', 'Desarrolla el alfil a e6 y desafía al alfil activo blanco. El caballo de d5 aún espera el momento justo.'),
}
const AL_MAIN_THEIR_NOTES = {
  0: l('White claims the centre and opens lines for the queen and bishop; your knight starts the provocation.', 'Las blancas toman el centro y abren líneas para dama y alfil; tu caballo inicia la provocación.'),
  2: l('White accepts the invitation and gains space, but the pawn on e5 becomes a fixed target.', 'Las blancas aceptan la invitación y ganan espacio, pero el peón e5 se vuelve un objetivo fijo.'),
  4: l('White supports the wedge with d4 and tries to make the space grab permanent.', 'Las blancas apoyan la cuña con d4 e intentan hacer permanente la conquista de espacio.'),
  6: l('White develops and defends e5, preparing to recapture without losing the centre.', 'Las blancas desarrollan y defienden e5, preparando recapturar sin perder el centro.'),
  8: l('White recaptures toward the centre and posts a knight deep in your half.', 'Las blancas recapturan hacia el centro y plantan un caballo en tu mitad.'),
  10: l('White develops the bishop actively and eyes the knight, f7 and the central light squares.', 'Las blancas desarrollan el alfil activamente y miran al caballo, f7 y las casillas claras centrales.'),
  12: l('White castles before deciding how to protect the advanced knight and central pawns.', 'Las blancas enrocan antes de decidir cómo proteger el caballo avanzado y los peones centrales.'),
  14: l('White centralises the rook and prepares to keep e5 defended for as long as possible.', 'Las blancas centralizan la torre y preparan mantener defendido e5 el mayor tiempo posible.'),
  16: l('White retreats the bishop rather than exchange it, preserving pressure on the light squares.', 'Las blancas retiran el alfil en vez de cambiarlo, conservando presión sobre las casillas claras.'),
}
const AL_DXE5 = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5 Bg4 h3 Bxf3 Qxf3 e6'
const AL_DXE5_NOTES = {
  1: l('Challenge e4 immediately; the same provocation applies before White chooses the recapture.', 'Desafía e4 de inmediato; la misma provocación sirve antes de que las blancas elijan la recaptura.'),
  3: l('Centralise the knight and make White support the advanced pawn.', 'Centraliza el caballo y obliga a las blancas a apoyar el peón avanzado.'),
  5: l('Undermine e5 at once; the whole move order is built around this lever.', 'Socava e5 de inmediato; todo el orden de jugadas gira alrededor de esta palanca.'),
  7: l('Exchange the wedge while inviting White to choose how the centre will look.', 'Cambia la cuña e invita a las blancas a elegir cómo quedará el centro.'),
  9: l('Switch to …Bg4 when the pawn recaptures. Pin the knight that would defend the loose e5 pawn.', 'Cambia a …Ag4 cuando el peón recaptura. Clava al caballo que defendería el peón flojo e5.'),
  11: l('Exchange the defender instead of retreating. White’s queen must leave its ideal square.', 'Cambia al defensor en vez de retirarte. La dama blanca debe abandonar su casilla ideal.'),
  13: l('Build the compact …e6 wall and keep the e5 pawn as a long-term target.', 'Construye el muro compacto …e6 y conserva el peón e5 como objetivo a largo plazo.'),
}
const AL_DXE5_THEIR_NOTES = {
  0: l('White claims the centre; your knight starts the familiar provocation.', 'Las blancas toman el centro; tu caballo inicia la provocación familiar.'),
  2: l('White gains space and expects your knight to waste time.', 'Las blancas ganan espacio y esperan que tu caballo pierda tiempo.'),
  4: l('White supports e5 with d4 and tries to build a fixed broad centre.', 'Las blancas apoyan e5 con d4 e intentan construir un centro amplio fijo.'),
  6: l('White develops and prepares to recapture on e5 with either knight or pawn.', 'Las blancas desarrollan y preparan recapturar en e5 con caballo o peón.'),
  8: l('White recaptures with the pawn, keeping pieces at home but leaving e5 exposed.', 'Las blancas recapturan con el peón, manteniendo las piezas atrás pero dejando e5 expuesto.'),
  10: l('White questions the bishop immediately, but spends a tempo before developing.', 'Las blancas interrogan al alfil de inmediato, pero gastan un tiempo antes de desarrollar.'),
  12: l('White recaptures with the queen and centralises it early, accepting a future target.', 'Las blancas recapturan con la dama y la centralizan pronto, aceptando un objetivo futuro.'),
}
const AL_BXC3 = 'e4 Nf6 e5 Nd5 Nc3 Nxc3 bxc3 d5 d4 c5 Nf3 Nc6 Be2 Bg4 O-O e6'
const AL_BXC3_NOTES = {
  1: l('Challenge e4 immediately; do not fear the direct knight attack on d5.', 'Desafía e4 de inmediato; no temas el ataque directo del caballo sobre d5.'),
  3: l('Centralise the knight and make White prove the attack is useful.', 'Centraliza el caballo y obliga a las blancas a demostrar que el ataque es útil.'),
  5: l('Exchange when challenged. Doubling White’s c-pawns is a structural achievement, not a concession.', 'Cambia cuando te desafíen. Doblar los peones c blancos es un logro estructural, no una concesión.'),
  7: l('Occupy the centre immediately with …d5. Speed matters more than preserving the knight.', 'Ocupa el centro de inmediato con …d5. La velocidad importa más que conservar el caballo.'),
  9: l('Strike with …c5 before White supports the broad centre. Attack both d4 and the doubled c-pawns.', 'Golpea con …c5 antes de que las blancas apoyen el centro amplio. Ataca d4 y los peones c doblados.'),
  11: l('Develop with pressure on d4 instead of defending passively.', 'Desarrolla con presión sobre d4 en vez de defenderte pasivamente.'),
  13: l('Pin the knight and add another question to White’s centre.', 'Clava al caballo y añade otra pregunta al centro blanco.'),
  15: l('Secure the king position with …e6 while keeping the central tension alive.', 'Asegura la posición del rey con …e6 manteniendo viva la tensión central.'),
}
const AL_BXC3_THEIR_NOTES = {
  0: l('White claims the centre; your knight starts the familiar provocation.', 'Las blancas toman el centro; tu caballo inicia la provocación familiar.'),
  2: l('White gains space and expects your knight to keep running.', 'Las blancas ganan espacio y esperan que tu caballo siga huyendo.'),
  4: l('White attacks d5 directly and invites the exchange that defines this branch.', 'Las blancas atacan d5 directamente e invitan al cambio que define esta rama.'),
  6: l('White recaptures toward the centre, but accepts doubled c-pawns and queenside weaknesses.', 'Las blancas recapturan hacia el centro, pero aceptan peones c doblados y debilidades laterales.'),
  8: l('White rebuilds the centre with d4 and hopes the pawn mass restricts you.', 'Las blancas reconstruyen el centro con d4 y esperan que la masa de peones te restrinja.'),
  10: l('White develops and protects the central squares before castling.', 'Las blancas desarrollan y protegen las casillas centrales antes de enrocar.'),
  12: l('White develops modestly and prepares to secure the king.', 'Las blancas desarrollan modestamente y preparan asegurar al rey.'),
  14: l('White castles, but the c3 and d4 pawns still need piece protection.', 'Las blancas enrocan, pero los peones c3 y d4 aún necesitan protección de piezas.'),
}
const AL_DXC3 = 'e4 Nf6 e5 Nd5 Nc3 Nxc3 dxc3 d5 Qf3 c6 Bf4 Bf5 O-O-O e6 Qe3 h6 h4 Qa5 Kb1 b5 Nf3 c5'
const AL_DXC3_NOTES = {
  1: l('Challenge e4 immediately; the direct Nc3 branch begins the same way.', 'Desafía e4 de inmediato; la rama directa Cc3 empieza igual.'),
  3: l('Centralise the knight and wait for White to choose the recapture.', 'Centraliza el caballo y espera que las blancas elijan la recaptura.'),
  5: l('Exchange the knight. You gain time for the centre while White’s pawn structure changes shape.', 'Cambia el caballo. Ganas tiempo para el centro mientras la estructura blanca cambia de forma.'),
  7: l('Occupy the centre with …d5 before White’s queen and bishops coordinate.', 'Ocupa el centro con …d5 antes de que la dama y los alfiles blancos se coordinen.'),
  9: l('Support the centre and keep the light squares firm before expanding.', 'Apoya el centro y mantén firmes las casillas claras antes de expandirte.'),
  11: l('Develop the bishop actively outside the pawn chain.', 'Desarrolla el alfil activamente fuera de la cadena de peones.'),
  13: l('Build the …e6 wall only after the bishop has escaped.', 'Construye el muro …e6 solo después de que el alfil escapó.'),
  15: l('Use …h6 to give the bishop air and slow White’s kingside pawn storm.', 'Usa …h6 para dar aire al alfil y frenar la avalancha blanca de rey.'),
  17: l('Activate the queen and start the queenside counterplay while White is committed long.', 'Activa la dama e inicia el contrajuego lateral cuando las blancas ya están comprometidas largo.'),
  19: l('Expand with …b5. This is not greed; it is the prepared minority-style pawn wave.', 'Expándete con …b5. No es codicia; es la ola de peones preparada en el flanco de dama.'),
  21: l('Add …c5 and open lines toward White’s king. The central occupation becomes a queenside attack.', 'Añade …c5 y abre líneas hacia el rey blanco. La ocupación central se convierte en ataque lateral.'),
}
const AL_DXC3_THEIR_NOTES = {
  0: l('White claims the centre; your knight starts the familiar provocation.', 'Las blancas toman el centro; tu caballo inicia la provocación familiar.'),
  2: l('White gains space and expects your knight to move again.', 'Las blancas ganan espacio y esperan que tu caballo se mueva otra vez.'),
  4: l('White attacks d5 directly, forcing the exchange you were already willing to make.', 'Las blancas atacan d5 directamente, forzando el cambio que ya estabas dispuesto a hacer.'),
  6: l('White recaptures with the d-pawn, avoiding doubled c-pawns but opening quick development for both sides.', 'Las blancas recapturan con el peón d, evitando doblar los c pero abriendo desarrollo rápido para ambos bandos.'),
  8: l('White centralises the queen early and prepares long castling.', 'Las blancas centralizan pronto la dama y preparan el enroque largo.'),
  10: l('White develops the bishop actively and supports the attacking setup.', 'Las blancas desarrollan el alfil activamente y apoyan la estructura de ataque.'),
  12: l('White castles long and announces a race: your queenside play must be direct.', 'Las blancas enrocan largo y anuncian una carrera: tu juego lateral debe ser directo.'),
  14: l('White centralises the queen more safely and keeps the kingside pawn storm available.', 'Las blancas centralizan la dama más segura y mantienen disponible la avalancha de rey.'),
  16: l('White pushes h4 and tries to make your fianchetto-free king position uncomfortable.', 'Las blancas empujan h4 e intentan incomodar a tu rey sin fianchetto.'),
  18: l('White steps off the c-file and admits your queenside expansion is dangerous.', 'Las blancas salen de la columna c y admiten que tu expansión lateral es peligrosa.'),
  20: l('White develops the last knight, but your …c5 opens lines before the attack lands.', 'Las blancas desarrollan el último caballo, pero tu …c5 abre líneas antes de que llegue el ataque.'),
}
const AL_CHASE = 'e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Nc3 e6 d4 Nxc3 bxc3 b6 cxb6 axb6 Nf3 Bb7'
const AL_CHASE_NOTES = {
  1: l('Challenge e4 and invite the chase. Every pawn step forward is a square left behind.', 'Desafía e4 e invita a la persecución. Cada paso de peón deja casillas atrás.'),
  3: l('Centralise the knight; the first chase has not harmed you.', 'Centraliza el caballo; la primera persecución no te ha dañado.'),
  5: l('Retreat with tempo and tempt the c-pawn one step too far.', 'Retrocede con tiempo y tienta al peón c a dar un paso de más.'),
  7: l('Return to d5. The knight lost time, but White paid with an overextended pawn chain.', 'Vuelve a d5. El caballo perdió tiempo, pero las blancas pagaron con una cadena sobreextendida.'),
  9: l('Support the knight and open the dark bishop before striking the chain.', 'Apoya el caballo y abre el alfil de casillas negras antes de golpear la cadena.'),
  11: l('Exchange when the knight is challenged; doubled c-pawns weaken White’s queenside.', 'Cambia cuando el caballo sea desafiado; los peones c doblados debilitan el flanco de dama blanco.'),
  13: l('Attack the advanced c-pawn with …b6. The chase pawn becomes the target.', 'Ataca el peón c avanzado con …b6. El peón perseguidor se convierte en objetivo.'),
  15: l('Recapture with the a-pawn and open the a-file while keeping a healthy structure.', 'Recaptura con el peón a y abre la columna a manteniendo una estructura sana.'),
  17: l('Develop the bishop to b7 and point it at the centre White tried to build.', 'Desarrolla el alfil a b7 y apúntalo al centro que las blancas intentaron construir.'),
}
const AL_CHASE_THEIR_NOTES = {
  0: l('White claims the centre; your knight immediately asks for a decision.', 'Las blancas toman el centro; tu caballo pide de inmediato una decisión.'),
  2: l('White pushes the knight and gains space, accepting the Alekhine bargain.', 'Las blancas expulsan al caballo y ganan espacio, aceptando el trueque Alekhine.'),
  4: l('White starts the Chase Variation, using the c-pawn as a battering ram.', 'Las blancas inician la variante de la Persecución, usando el peón c como ariete.'),
  6: l('White chases the knight again and grabs queenside space, but leaves holes behind.', 'Las blancas persiguen otra vez al caballo y ganan espacio lateral, pero dejan huecos atrás.'),
  8: l('White attacks the knight a third time and tries to force a concession.', 'Las blancas atacan el caballo por tercera vez e intentan forzar una concesión.'),
  10: l('White builds the centre with d4 and hopes the c5-e5 chain will cramp you.', 'Las blancas construyen el centro con d4 y esperan que la cadena c5-e5 te ahogue.'),
  12: l('White recaptures toward the centre but accepts doubled c-pawns and a fragile queenside.', 'Las blancas recapturan hacia el centro pero aceptan peones c doblados y un flanco de dama frágil.'),
  14: l('White exchanges the overextended pawn before it becomes a permanent weakness.', 'Las blancas cambian el peón sobreextendido antes de que sea una debilidad permanente.'),
  16: l('White develops and protects the central squares after the structural exchange.', 'Las blancas desarrollan y protegen las casillas centrales tras el cambio estructural.'),
}

const ALEKHINE_SETUP: Lesson = {
  id: 'alekhine-setup',
  category: 'systems',
  system: 'alekhine',
  level: 1,
  side: 'b',
  title: l('Build the Alekhine from move one', 'Construye la Alekhine desde la primera jugada'),
  intro: l(
    'Do not memorise a knight tour — learn the bargain. You let White build a broad centre, then undermine it with …d6, …c6, …Bg7 and the freeing …c5 break.',
    'No memorices un paseo de caballo: aprende el trueque. Dejas que las blancas construyan un centro amplio y luego lo socavas con …d6, …c6, …Ag7 y la ruptura liberadora …c5.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(AL_MAIN),
          before: lastMoveOf(AL_MAIN),
      text: l(
        'This is the Kengis shell: the knight is still on d5, the bishop guards the king from g7, …c6 supports the centre, and …Be6 challenges White’s bishop. Next come …Nd7, sometimes …Nxe5, and the freeing …c5 break. Now build it yourself.',
        'Esta es la coraza Kengis: el caballo sigue en d5, el alfil protege al rey desde g7, …c6 apoya el centro y …Ae6 desafía al alfil blanco. Luego vienen …Cd7, a veces …Cxe5 y la ruptura liberadora …c5. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('plan', 'b8d7 c6c5'), ...arrows('key', 'g7e5')],
      marks: [marks('key', 'd5')[0], marks('key', 'e5')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: AL_MAIN, notes: AL_MAIN_NOTES, theirNotes: AL_MAIN_THEIR_NOTES, text: l('Play the Kengis main line — follow the arrows and the reason for every black move.', 'Juega la línea principal Kengis: sigue las flechas y la razón de cada jugada negra.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_MAIN, notes: AL_MAIN_NOTES, theirNotes: AL_MAIN_THEIR_NOTES, text: l('Now from memory. Provoke, undermine, fianchetto, and leave the knight on d5.', 'Ahora de memoria. Provoca, socava, fianchetta y deja el caballo en d5.') },
    {
      kind: 'quiz',
      fen: KENGIS_CHOICE,
          before: KENGIS_CHOICE_LAST,
      text: l('White has recaptured on e5 with the knight. Why is …g6 the modern Kengis answer?', 'Las blancas recapturaron en e5 con el caballo. ¿Por qué …g6 es la respuesta Kengis moderna?'),
      options: [
        l('It develops the bishop, keeps the knight on d5 and avoids the violent …Nd7 king-hunt lines', 'Desarrolla el alfil, mantiene el caballo en d5 y evita las violentas líneas de caza de rey con …Cd7'),
        l('It prepares …Bg4 next, pinning the knight before it can capture anything', 'Prepara …Ag4 después, clavando al caballo antes de que capture algo'),
        l('It wins e5 immediately because the knight is pinned to the king', 'Gana e5 inmediatamente porque el caballo está clavado con el rey'),
      ],
      answer: 0,
      why: l(
        'Kengis’s idea is patience. Black does not rush to challenge the knight with …Nd7; instead …g6, …Bg7, …c6 and castling build a compact shell. The d5 knight stays central until White spends a move forcing it away.',
        'La idea Kengis es paciencia. Las negras no se apuran a desafiar al caballo con …Cd7; en cambio …g6, …Ag7, …c6 y el enroque construyen una coraza compacta. El caballo de d5 queda central hasta que las blancas gasten un tiempo en expulsarlo.',
      ),
      arrows: [...arrows('route', 'f8g7'), ...arrows('plan', 'c7c6')],
      marks: [marks('key', 'g7')[0], marks('key', 'd5')[0]],
    },
    {
      kind: 'quiz',
      fen: DXE5_CHOICE,
          before: DXE5_CHOICE_LAST,
      text: l('White recaptured on e5 with the pawn. Why must the move order switch to …Bg4?', 'Las blancas recapturaron en e5 con el peón. ¿Por qué el orden debe cambiar a …Ag4?'),
      options: [
        l('Because the pin removes the knight that defends the now-loose e5 pawn', 'Porque la clavada elimina al caballo que defiende el ahora flojo peón e5'),
        l('Because …Bg4 prepares a forced checkmate before White develops', 'Porque …Ag4 prepara un mate forzado antes de que las blancas desarrollen'),
        l('Because the bishop had no future on c8 after …e6 in every variation', 'Porque el alfil no tenía futuro en c8 tras …e6 en todas las variantes'),
      ],
      answer: 0,
      why: l(
        'After dxe5 the pawn itself is weak and the f3 knight is its important defender. …Bg4! exchanges that defender. The automatic …g6 is less accurate here because White can use Bc4 and Nc3 before your counterplay starts.',
        'Tras dxe5 el propio peón queda débil y el caballo de f3 es su defensor importante. ¡…Ag4! cambia ese defensor. La automática …g6 es menos precisa aquí porque las blancas pueden usar Ac4 y Cc3 antes de que empiece tu contrajuego.',
      ),
      arrows: [...arrows('route', 'c8g4'), ...arrows('threat', 'g4f3')],
      marks: [marks('weak', 'e5')[0], marks('key', 'f3')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: AL_BXC3, notes: AL_BXC3_NOTES, theirNotes: AL_BXC3_THEIR_NOTES, text: l('White chooses 3.Nc3 and recaptures toward the centre with bxc3. Follow the arrows: exchange, occupy, then hit with …c5.', 'Las blancas eligen 3.Cc3 y recapturan hacia el centro con bxc3. Sigue las flechas: cambia, ocupa y luego golpea con …c5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_BXC3, notes: AL_BXC3_NOTES, theirNotes: AL_BXC3_THEIR_NOTES, text: l('The bxc3 branch from memory: …Nxc3, …d5 and the immediate …c5 lever.', 'La rama bxc3 de memoria: …Cxc3, …d5 y la palanca inmediata …c5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_DXC3, notes: AL_DXC3_NOTES, theirNotes: AL_DXC3_THEIR_NOTES, text: l('White recaptures with dxc3. From memory: occupy the centre, develop, then expand with …b5 and …c5.', 'Las blancas recapturan con dxc3. De memoria: ocupa el centro, desarrolla y luego expande con …b5 y …c5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_DXE5, notes: AL_DXE5_NOTES, theirNotes: AL_DXE5_THEIR_NOTES, text: l('White recaptures on e5 with the pawn. From memory: switch to …Bg4 and target the weak pawn.', 'Las blancas recapturan en e5 con el peón. De memoria: cambia a …Ag4 y apunta al peón débil.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_CHASE, notes: AL_CHASE_NOTES, theirNotes: AL_CHASE_THEIR_NOTES, text: l('The Chase Variation from memory: let the c-pawn run, exchange on c3, then hit it with …b6.', 'La variante de la Persecución de memoria: deja correr al peón c, cambia en c3 y luego golpéalo con …b6.') },
    {
      kind: 'concept',
      fen: after(AL_MAIN),
          before: lastMoveOf(AL_MAIN),
      text: l(
        'You have rebuilt the Alekhine against the important move orders. The logic never changes: provoke the pawn to e5, exchange it or attack it, keep your own centre compact, and use …c5 before White’s space becomes permanent.',
        'Reconstruiste la Alekhine contra los órdenes importantes. La lógica nunca cambia: provoca el peón a e5, cámbialo o atácalo, mantén compacto tu centro y usa …c5 antes de que el espacio blanco sea permanente.',
      ),
      marks: [marks('key', 'e5')[0], marks('key', 'd4')[0], marks('key', 'd5')[0]],
      arrows: arrows('plan', 'c6c5 d5f4 g7e5'),
    },
  ],
}

export const ALEKHINE: Lesson[] = [
  ALEKHINE_SETUP,
  {
    id: 'alekhine-plans',
    category: 'systems',
    system: 'alekhine',
    level: 2,
    side: 'b',
    title: l('Kengis patience and the c5 break', 'Paciencia Kengis y la ruptura c5'),
    intro: l(
      'The Alekhine is not passive defence. Learn why the knight can stay on d5, when …Nd7 comes, how …c5 frees the position, and why the recapture on e5 changes your move order.',
      'La Alekhine no es defensa pasiva. Aprende por qué el caballo puede quedarse en d5, cuándo llega …Cd7, cómo libera …c5 y por qué la recaptura en e5 cambia tu orden de jugadas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PROVOKED,
          before: PROVOKED_LAST,
        text: l(
          'The opening bargain is visible already: White owns more space, but the e5 pawn has advanced beyond its friends. Your plan is to make every advanced pawn defend itself, not to retreat forever.',
          'El trueque inicial ya se ve: las blancas tienen más espacio, pero el peón e5 avanzó lejos de sus amigos. Tu plan es obligar a cada peón avanzado a defenderse, no retirarte para siempre.',
        ),
        arrows: arrows('plan', 'd7d6 c7c5'),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after(AL_MAIN),
          before: lastMoveOf(AL_MAIN),
        text: l(
          'The Kengis position is deliberately patient. Black has not moved the d5 knight yet because White has not forced it. …Nd7 challenges e5, …Nc7 can reroute the knight, and …c5 remains the freeing break.',
          'La posición Kengis es deliberadamente paciente. Las negras aún no movieron el caballo de d5 porque las blancas no lo obligaron. …Cd7 desafía e5, …Cc7 puede recolocar el caballo y …c5 sigue siendo la ruptura liberadora.',
        ),
        arrows: [...arrows('plan', 'b8d7 d5c7 c6c5'), ...arrows('key', 'g7e5')],
        marks: [marks('key', 'd5')[0], marks('key', 'c6')[0]],
      },
      {
        kind: 'quiz',
        fen: KENGIS_CHOICE,
          before: KENGIS_CHOICE_LAST,
        text: l('Why does Black play …g6 here rather than immediately challenging the knight with …Nd7?', '¿Por qué las negras juegan …g6 aquí en vez de desafiar de inmediato al caballo con …Cd7?'),
        options: [
          l('Because …Nd7 invites violent sacrificial lines, while …g6 develops and keeps the position compact', 'Porque …Cd7 invita a líneas violentas de sacrificio, mientras …g6 desarrolla y mantiene la posición compacta'),
          l('Because …Nd7 blocks the queen and loses the d5 knight immediately', 'Porque …Cd7 bloquea a la dama y pierde inmediatamente el caballo de d5'),
          l('Because …g6 attacks the knight on e5 and forces it to retreat at once', 'Porque …g6 ataca al caballo de e5 y lo obliga a retirarse de inmediato'),
        ],
        answer: 0,
        why: l(
          'The old …Nd7 lines can lead to Nxf7-style chaos. Kengis’s …g6! avoids that forced-memory race, develops the bishop and keeps every central decision available.',
          'Las antiguas líneas con …Cd7 pueden llevar al caos estilo Cxf7. La …g6! de Kengis evita esa carrera de memoria, desarrolla el alfil y conserva todas las decisiones centrales.',
        ),
        arrows: [...arrows('route', 'f8g7'), ...arrows('plan', 'c7c6')],
        marks: marks('key', 'g6'),
      },
      {
        kind: 'puzzle',
        fen: MODEL_CONTINUATION,
          before: MODEL_CONTINUATION_LAST,
        text: l('White has played c3 quietly. Start the Kengis knight manoeuvre that challenges e5 without panic.', 'Las blancas jugaron c3 tranquilamente. Inicia la maniobra Kengis que desafía e5 sin pánico.'),
        moves: uci(MODEL_CONTINUATION, 'Nd7 Nf3 Nc7'),
        why: l(
          '…Nd7! attacks the advanced knight. When it retreats, …Nc7 keeps the other knight flexible and clears d5 ideas; Black is reorganising, not running away.',
          '¡…Cd7! ataca al caballo avanzado. Cuando retrocede, …Cc7 mantiene flexible al otro caballo y despeja ideas de d5; las negras se reorganizan, no huyen.',
        ),
        arrows: [...arrows('route', 'b8d7 d5c7'), ...arrows('threat', 'd7e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: DXE5_POSITION,
          before: DXE5_POSITION_LAST,
        text: l(
          'The pawn recapture changes everything. After …Bg4 and …Bxf3, White’s queen holds the position together while the e5 pawn remains weak. Black’s …e6 wall is compact and the knight still sits on d5.',
          'La recaptura de peón lo cambia todo. Tras …Ag4 y …Axf3, la dama blanca mantiene unida la posición mientras el peón e5 sigue débil. El muro …e6 negro es compacto y el caballo sigue en d5.',
        ),
        arrows: [...arrows('plan', 'b8c6 d8e7'), ...arrows('key', 'd5e3')],
        marks: [marks('weak', 'e5')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'concept',
        fen: C4_COUNTER,
          before: C4_COUNTER_LAST,
        text: l(
          'Against an early c4 the freeing break is concrete: …c5, …Qxd1+ and …Bxe5 trade queens while White’s centre dissolves. The broad front was never permanent.',
          'Contra un c4 temprano la ruptura liberadora es concreta: …c5, …Dxd1+ y …Axe5 cambian damas mientras el centro blanco se disuelve. El frente amplio nunca fue permanente.',
        ),
        arrows: [...arrows('threat', 'b6c4 e5b2')],
        marks: [marks('weak', 'c4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'puzzle',
        fen: C4_CHALLENGE,
          before: C4_CHALLENGE_LAST,
        text: l('White chased the knight with c4 and developed behind the centre. Use the Kengis break before the chain settles.', 'Las blancas persiguieron al caballo con c4 y desarrollaron detrás del centro. Usa la ruptura Kengis antes de que la cadena se asiente.'),
        moves: uci(C4_CHALLENGE, 'c5 dxc5 Qxd1+ Rxd1 Bxe5'),
        why: l(
          '…c5! strikes d4 immediately. The liquidation is fine for Black: queens come off, the g7 bishop eats the loose e5 knight, and White’s space has become weak squares.',
          '¡…c5! golpea d4 de inmediato. La liquidación favorece a las negras: las damas se cambian, el alfil de g7 captura al caballo flojo de e5 y el espacio blanco se convirtió en casillas débiles.',
        ),
        arrows: [...arrows('key', 'c7c5 d8d1 g7e5'), ...arrows('threat', 'c5d4')],
        marks: [marks('key', 'd4')[0], marks('weak', 'e5')[0]],
      },
      {
        kind: 'concept',
        fen: BXC3_POSITION,
          before: BXC3_POSITION_LAST,
        text: l(
          'After 3.Nc3 Nxc3 4.bxc3, quick central occupation matters: …d5 first, then …c5. Black attacks the doubled structure before White can use it as a platform.',
          'Tras 3.Cc3 Cxc3 4.bxc3 importa la ocupación central rápida: primero …d5, luego …c5. Las negras atacan la estructura doblada antes de que las blancas la usen como plataforma.',
        ),
        arrows: [...arrows('threat', 'c5d4 c6d4 g4f3'), ...arrows('plan', 'c5c4')],
        marks: [marks('weak', 'c3')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'concept',
        fen: FOUR_NC3_SYNTH,
          before: FOUR_NC3_SYNTH_LAST,
        text: l(
          'Against 4.Nc3 the consistent synthesis is …Nxc3 followed by …dxe5. Neither source treats 4.Nc3 as an independent main line, so the lesson uses the same doubled-c-pawn logic rather than inventing a separate repertoire.',
          'Contra 4.Cc3 la síntesis consistente es …Cxc3 seguido de …dxe5. Ninguna fuente trata 4.Cc3 como línea principal independiente, así que la lección usa la misma lógica de peones c doblados en vez de inventar un repertorio separado.',
        ),
        arrows: [...arrows('plan', 'b8c6 c7c5'), ...arrows('threat', 'e5d4')],
        marks: [marks('weak', 'c3')[0], marks('key', 'd4')[0]],
      },
    ],
  },
  {
    id: 'alekhine-traps',
    category: 'systems',
    system: 'alekhine',
    level: 3,
    side: 'b',
    title: l('Punish greedy pawn grabs', 'Castiga las capturas codiciosas'),
    intro: l(
      'Alekhine tactics punish the price of greed: queens that raid before development, pawns pushed beyond support, and pieces dragged away from the bishop they were protecting.',
      'Las tácticas Alekhine castigan el precio de la codicia: damas que saquean antes del desarrollo, peones empujados sin apoyo y piezas arrastradas lejos del alfil que protegían.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: QF3_GREED,
          before: QF3_GREED_LAST,
        text: l(
          'White’s queen has eaten b7 in the sharpest Kengis sideline. The natural …Qxd4 is not the book answer; the punishment is the knight leap …Nc2+, dragging the king and tearing at White’s coordination.',
          'La dama blanca se comió b7 en la línea más aguda Kengis. La natural …Dxd4 no es la respuesta del libro; el castigo es el salto …Cc2+, arrastrando al rey y rompiendo la coordinación blanca.',
        ),
        arrows: arrows('key', 'b4c2'),
        marks: [marks('weak', 'b7')[0], marks('key', 'c2')[0]],
      },
      {
        kind: 'quiz',
        fen: QF3_GREED,
          before: QF3_GREED_LAST,
        text: l('Why is …Nc2+ the correct punishment rather than grabbing a pawn back with …Qxd4?', '¿Por qué …Cc2+ es el castigo correcto en vez de recuperar un peón con …Dxd4?'),
        options: [
          l('It checks first, displaces the king and keeps the initiative instead of letting White consolidate the queen raid', 'Da jaque primero, desplaza al rey y mantiene la iniciativa en vez de dejar que las blancas consoliden el saqueo de dama'),
          l('It wins the queen immediately because a1 is protected by the rook', 'Gana la dama inmediatamente porque a1 está protegida por la torre'),
          l('It is the only way to stop White from castling kingside on the next move', 'Es la única forma de impedir que las blancas enroquen corto en la próxima jugada'),
        ],
        answer: 0,
        why: l(
          'The position is about initiative, not bookkeeping. …Nc2+! forces the king to move and …Nxa1 follows; even when White captures back on a8, Black develops with …Bg7 and hits the centre with …c5.',
          'La posición trata de iniciativa, no de contabilidad. ¡…Cc2+! obliga al rey a moverse y sigue …Cxa1; incluso cuando las blancas recapturan en a8, las negras desarrollan con …Ag7 y golpean el centro con …c5.',
        ),
        arrows: [...arrows('key', 'b4c2 c2a1'), ...arrows('plan', 'f8g7 c7c5')],
        marks: [marks('key', 'c2')[0], marks('weak', 'e1')[0]],
      },
      {
        kind: 'puzzle',
        fen: QF3_GREED,
          before: QF3_GREED_LAST,
        text: l('Punish the queen raid with the book sequence: check, take the rook, then develop against White’s exposed king.', 'Castiga el saqueo de dama con la secuencia del libro: jaque, toma la torre y desarrolla contra el rey blanco expuesto.'),
        moves: uci(QF3_GREED, 'Nc2+ Kd1 Nxa1 Qxa8 Bg7'),
        why: l(
          '…Nc2+! is the move White’s greed forgot. After …Nxa1 and Qxa8, …Bg7 completes development while the white king remains displaced; …c5 is the next central strike.',
          '¡…Cc2+! es la jugada que la codicia blanca olvidó. Tras …Cxa1 y Dxa8, …Ag7 completa el desarrollo mientras el rey blanco sigue desplazado; …c5 es el próximo golpe central.',
        ),
        arrows: [...arrows('key', 'b4c2 c2a1 f8g7'), ...arrows('plan', 'c7c5')],
        marks: [marks('weak', 'd1')[0], marks('key', 'a1')[0]],
      },
      {
        kind: 'concept',
        fen: CHASE_TRAP,
          before: CHASE_TRAP_LAST,
        text: l(
          'The Chase trap begins with patience: …Bxc5! accepts the advanced pawn only when the timing is right, and …Nxc3! drags White’s b-pawn away from the queenside defence.',
          'La trampa de la Persecución empieza con paciencia: ¡…Axc5! acepta el peón avanzado solo cuando el momento es correcto, y ¡…Cxc3! arrastra al peón b lejos de la defensa lateral.',
        ),
        arrows: [...arrows('key', 'b4c3 d8e7'), ...arrows('threat', 'e7e5')],
        marks: [marks('weak', 'c3')[0], marks('weak', 'e1')[0]],
      },
      {
        kind: 'puzzle',
        fen: CHASE_TRAP,
          before: CHASE_TRAP_LAST,
        text: l('White recaptured with bxc3 and loosened the king. Use the pin and check, then centralise the queen.', 'Las blancas recapturaron con bxc3 y aflojaron al rey. Usa la clavada y el jaque, luego centraliza la dama.'),
        moves: uci(CHASE_TRAP, 'Bxc3+ Kf1 Qe7'),
        why: l(
          '…Bxc3+! is the point of the deflection. The white king is forced to f1, and …Qe7! centralises with pressure on e5 and the dark squares while White remains uncoordinated.',
          '¡…Axc3+! es la clave de la desviación. El rey blanco queda forzado a f1 y …De7! centraliza presionando e5 y las casillas negras mientras las blancas siguen descoordinadas.',
        ),
        arrows: [...arrows('key', 'b4c3 d8e7'), ...arrows('threat', 'e7e5')],
        marks: [marks('weak', 'f1')[0], marks('weak', 'c3')[0]],
      },
      {
        kind: 'concept',
        fen: KENGIS_TACTIC,
          before: KENGIS_TACTIC_LAST,
        text: l(
          'Even the quiet Kengis has tactics. White’s knight retreat to d3 looks natural, but the bishop on c4 is protected through the b-pawn. …Nxc3! drags that pawn away.',
          'Incluso la tranquila Kengis tiene táctica. La retirada del caballo a d3 parece natural, pero el alfil de c4 se protege mediante el peón b. ¡…Cxc3! arrastra ese peón.',
        ),
        arrows: [...arrows('key', 'd5c3 e6c4'), ...arrows('threat', 'b2c3')],
        marks: [marks('weak', 'c4')[0], marks('key', 'c3')[0]],
      },
      {
        kind: 'puzzle',
        fen: KENGIS_TACTIC,
          before: KENGIS_TACTIC_LAST,
        text: l('Use the deflection: drag the b-pawn to c3, take the exposed bishop, then break in the centre.', 'Usa la desviación: arrastra el peón b a c3, toma el alfil expuesto y rompe en el centro.'),
        moves: uci(KENGIS_TACTIC, 'Nxc3 bxc3 Bxc4 Re1 Bxd3 Qxd3 e5'),
        why: l(
          '…Nxc3! is not a random sacrifice. After bxc3 the c4 bishop is loose, …Bxc4 wins it, and the later …e5 gives Black central momentum against White’s damaged structure.',
          '¡…Cxc3! no es un sacrificio aleatorio. Tras bxc3 el alfil de c4 queda flojo, …Axc4 lo gana y la posterior …e5 da a las negras impulso central contra la estructura dañada blanca.',
        ),
        arrows: [...arrows('key', 'd5c3 e6c4 c4d3'), ...arrows('plan', 'e7e5')],
        marks: [marks('key', 'c3')[0], marks('weak', 'c4')[0]],
      },
    ],
  },
]
