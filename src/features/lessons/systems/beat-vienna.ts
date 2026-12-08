import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Vienna crash course and Levy Rozman's Vienna chapter in
// "How to Win at Chess". All teaching text is original.

const VI_GAMBIT = "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 f5 d4 Be7 Nge2 O-O"
const VI_FD = "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 Nc6"
const VI_NF3 = "e4 e5 Nc3 Nf6 Nf3 Nc6 Bc4 Bb4 O-O O-O d3 d6"
const VI_G3 = "e4 e5 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3 Bc5"
const START = after('')
const VI_OFFER = after('e4 e5 Nc3 Nf6 f4')
const VI_AFTER_QF3 = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3')
const VI_GAMBIT_POS = after(VI_GAMBIT)
const VI_FD_START = after('e4 e5 Nc3 Nf6 Bc4')
const VI_FD_QH5 = after('e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5')
const VI_FD_POS = after(VI_FD)
const VI_CALM = after(VI_NF3)
const VI_GAMBIT_NOTES = {
  1: l("Take the centre and give White the e4 pawn that must be defended.", "Toma el centro y entrega a las blancas el peón de e4 que deben defender."),
  3: l("Attack e4 and invite the Vienna player to reveal f4 before you commit.", "Ataca e4 e invita al jugador de la Vienesa a revelar f4 antes de comprometerte."),
  5: l("Counter in the centre; accepting f4 only helps White kick your knight.", "Contrarresta en el centro; aceptar f4 solo ayuda a las blancas a expulsar tu caballo."),
  7: l("Win the pawn back and plant the knight where White must spend time on it.", "Recupera el peón y coloca el caballo donde las blancas deban gastar tiempo en él."),
  9: l("Feed the knight instead of retreating it; your broad centre is the antidote.", "Entrega el caballo en lugar de retirarlo; tu amplio centro es el antídoto."),
  11: l("Develop and cover the king before opening the e-file.", "Desarrolla y cubre al rey antes de abrir la columna e."),
  13: l("Castle out of the centre with equal material and active pieces.", "Enroca fuera del centro con material igualado y piezas activas."),
}
const VI_GAMBIT_THEIR = {
  0: l("White claims the centre and opens lines for fast piece play.", "Las blancas reclaman el centro y abren líneas para un juego rápido de piezas."),
  2: l("White defends e4 while keeping f4 and early queen moves available.", "Las blancas defienden e4 y mantienen disponibles f4 y las salidas tempranas de dama."),
  4: l("White offers the f-pawn, hoping acceptance lets e5 kick your knight.", "Las blancas ofrecen el peón f, esperando que si lo aceptas, e5 expulse tu caballo."),
  6: l("White removes your centre pawn and opens the f-file before developing.", "Las blancas eliminan tu peón central y abren la columna f antes de desarrollar."),
  8: l("White attacks e4 quickly, but the queen now blocks the king knight.", "Las blancas atacan e4 rápidamente, pero la dama ahora bloquea al caballo de rey."),
  10: l("White builds the broad centre the gambit was designed to buy.", "Las blancas construyen el amplio centro que el gambito estaba diseñado para conseguir."),
  12: l("White develops around the queen and prepares to catch up safely.", "Las blancas se desarrollan alrededor de la dama y se preparan para recuperar con seguridad."),
}
const VI_FD_NOTES = {
  1: l("Take the centre and give White the e4 pawn that must be defended.", "Toma el centro y entrega a las blancas el peón de e4 que deben defender."),
  3: l("Attack e4 and invite the Vienna player to reveal f4 before you commit.", "Ataca e4 e invita al jugador de la Vienesa a revelar f4 antes de comprometerte."),
  5: l("Take the pawn: if White wins it back, ...d5 forks bishop and knight.", "Toma el peón: si las blancas lo recuperan, ...d5 hace una horquilla a alfil y caballo."),
  7: l("Retreat with gain of time, attacking the c4 bishop and covering f7.", "Retrocede ganando tiempo, atacando el alfil de c4 y cubriendo f7."),
  9: l("Develop the bishop and prepare to castle; calm moves deflate Qh5.", "Desarrolla el alfil y prepárate para enrocar; las jugadas tranquilas desinflan Qh5."),
  11: l("Develop toward the centre and increase pressure on White's loose position.", "Desarrolla hacia el centro y aumenta la presión sobre la posición suelta de las blancas."),
}
const VI_FD_THEIR = {
  0: l("White claims the centre and opens lines for fast piece play.", "Las blancas reclaman el centro y abren líneas para un juego rápido de piezas."),
  2: l("White defends e4 while keeping f4 and early queen moves available.", "Las blancas defienden e4 y mantienen disponibles f4 y las salidas tempranas de dama."),
  4: l("White points at f7 and hopes your knight capture is only greed.", "Las blancas apuntan a f7 y esperan que capturar con tu caballo sea solo codicia."),
  6: l("White attacks e5 and eyes f7, trying to turn the position into a trap.", "Las blancas atacan e5 y apuntan a f7, intentando convertir la posición en una trampa."),
  8: l("White keeps the bishop pointing at f7 for a later discovered shot.", "Las blancas mantienen el alfil apuntando a f7 para un golpe descubierto posterior."),
  10: l("White finally develops and looks for Nb5 or pressure on e5.", "Las blancas por fin se desarrollan y buscan Nb5 o presión sobre e5."),
}
const VI_NF3_NOTES = {
  1: l("Take the centre and give White the e4 pawn that must be defended.", "Toma el centro y entrega a las blancas el peón de e4 que deben defender."),
  3: l("Attack e4 and invite the Vienna player to reveal f4 before you commit.", "Ataca e4 e invita al jugador de la Vienesa a revelar f4 antes de comprometerte."),
  5: l("Develop symmetrically and control d4; now White must declare a plan.", "Desarrolla simétricamente y controla d4; ahora las blancas deben declarar un plan."),
  7: l("Pin the knight that guards e4 and prepare to undo White's coordination.", "Clava el caballo que defiende e4 y prepárate para deshacer la coordinación blanca."),
  9: l("Castle before central tension opens the board.", "Enroca antes de que la tensión central abra el tablero."),
  11: l("Secure e5 and open the light-squared bishop without weakening the king.", "Asegura e5 y abre el alfil de casillas claras sin debilitar al rey."),
}
const VI_NF3_THEIR = {
  0: l("White claims the centre and opens lines for fast piece play.", "Las blancas reclaman el centro y abren líneas para un juego rápido de piezas."),
  2: l("White defends e4 while keeping f4 and early queen moves available.", "Las blancas defienden e4 y mantienen disponibles f4 y las salidas tempranas de dama."),
  4: l("White develops normally and may transpose into quieter Italian structures.", "Las blancas se desarrollan con normalidad y pueden transponer a estructuras italianas más tranquilas."),
  6: l("White points at f7 but no longer has the same early queen jump.", "Las blancas apuntan a f7 pero ya no tienen el mismo salto temprano de dama."),
  8: l("White removes the king from the centre before the tension breaks.", "Las blancas sacan al rey del centro antes de que estalle la tensión."),
  10: l("White keeps the centre compact and waits for your bishop to decide.", "Las blancas mantienen el centro compacto y esperan a que tu alfil se decida."),
}
const VI_G3_NOTES = {
  1: l("Take the centre and give White the e4 pawn that must be defended.", "Toma el centro y entrega a las blancas el peón de e4 que deben defender."),
  3: l("Attack e4 and invite the Vienna player to reveal f4 before you commit.", "Ataca e4 e invita al jugador de la Vienesa a revelar f4 antes de comprometerte."),
  5: l("Strike before the fianchetto settles; the centre matters more than symmetry.", "Golpea antes de que se asiente el fianchetto; el centro importa más que la simetría."),
  7: l("Recapture actively and centralize the knight instead of hiding the queen.", "Recaptura activamente y centraliza el caballo en lugar de esconder la dama."),
  9: l("Exchange at the right moment, leaving White with split queenside pawns.", "Cambia en el momento adecuado, dejando a las blancas con peones de flanco de dama partidos."),
  11: l("Develop actively and eye f2 while White rebuilds the centre.", "Desarrolla activamente y vigila f2 mientras las blancas reconstruyen el centro."),
}
const VI_G3_THEIR = {
  0: l("White claims the centre and opens lines for fast piece play.", "Las blancas reclaman el centro y abren líneas para un juego rápido de piezas."),
  2: l("White defends e4 while keeping f4 and early queen moves available.", "Las blancas defienden e4 y mantienen disponibles f4 y las salidas tempranas de dama."),
  4: l("White chooses a slow fianchetto and hopes to control the centre from afar.", "Las blancas eligen un fianchetto lento y esperan controlar el centro desde lejos."),
  6: l("White exchanges in the centre and tries to make your knight declare itself.", "Las blancas cambian en el centro e intentan obligar a tu caballo a definirse."),
  8: l("White puts the bishop on the long diagonal and pressures your knight.", "Las blancas colocan el alfil en la gran diagonal y presionan tu caballo."),
  10: l("White accepts split pawns to keep a broad central structure.", "Las blancas aceptan peones divididos para mantener una estructura central amplia."),
}

export const BEAT_VIENNA: Lesson[] = [
{
  id: 'beat-vienna-setup',
  category: 'systems',
  system: 'beat-vienna',
  level: 1,
  side: 'b',
  title: l("Meet the Vienna from move one", "Enfrenta la Vienesa desde la primera jugada"),
  intro: l("You will answer the Vienna by hand: counter the gambit with ...d5, use the Frankenstein-Dracula capture against Bc4, and stay active against calm versions.", "Responderás a la Vienesa jugando tú mismo: contra el gambito con ...d5, la captura Frankenstein-Dracula contra Bc4 y actividad contra las versiones tranquilas."),
  steps: [
    {
      kind: 'concept',
      fen: VI_GAMBIT_POS,
      text: l("This is the anti-gambit picture: your knight is secure on e4, your king is safe, and White still has to justify the loosening f4. Build the road yourself.", "Esta es la imagen anti-gambito: tu caballo está seguro en e4, tu rey está a salvo y las blancas todavía tienen que justificar el debilitamiento f4. Construye el camino tú mismo."),
      arrows: arrows('key','d7d5 f7f5'),
      marks: marks('key','e4 d5 f4'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'guided',
      line: VI_GAMBIT,
      notes: VI_GAMBIT_NOTES,
      theirNotes: VI_GAMBIT_THEIR,
      text: l("Play the main answer to the Vienna Gambit, guided one move at a time.", "Juega la respuesta principal al Gambito de Viena, guiado movimiento a movimiento."),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_GAMBIT,
      notes: VI_GAMBIT_NOTES,
      theirNotes: VI_GAMBIT_THEIR,
      text: l("Repeat the Vienna Gambit antidote from memory.", "Repite de memoria el antídoto contra el Gambito de Viena."),
    },
    {
      kind: 'quiz',
      fen: VI_OFFER,
      options: [
        l("It challenges the centre before White can kick the knight with e5", "Desafía el centro antes de que las blancas puedan expulsar el caballo con e5"),
        l("It wins the f4 pawn immediately, since White can no longer defend it", "Gana el peón de f4 de inmediato, porque las blancas ya no pueden defenderlo"),
        l("It prevents White from ever developing the queen to f3 or h5", "Impide que las blancas desarrollen nunca la dama a f3 o h5")
      ],
      answer: 0,
      text: l("Why is ...d5 the key answer to the Vienna Gambit?", "¿Por qué es ...d5 la respuesta clave al Gambito de Viena?"),
      why: l("The gambit wants ...exf4, when e5 kicks your knight and White builds a broad centre. ...d5 counterattacks at once, so the knight later lands on e4 with purpose.", "El gambito busca ...exf4, cuando e5 expulsa tu caballo y las blancas construyen un centro amplio. ...d5 contraataca de inmediato, así que el caballo llega después a e4 con sentido."),
      arrows: arrows('key','d7d5'),
      marks: marks('weak','f4'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'guided',
      line: VI_FD,
      notes: VI_FD_NOTES,
      theirNotes: VI_FD_THEIR,
      text: l("White chooses Bc4. Walk the Frankenstein-Dracula counter carefully.", "Las blancas eligen Bc4. Recorre con cuidado la defensa Frankenstein-Dracula."),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_FD,
      notes: VI_FD_NOTES,
      theirNotes: VI_FD_THEIR,
      text: l("Repeat the Frankenstein-Dracula defence from memory.", "Repite de memoria la defensa Frankenstein-Dracula."),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_NF3,
      notes: VI_NF3_NOTES,
      theirNotes: VI_NF3_THEIR,
      text: l("White plays the calm Vienna. From memory, pin the important knight and finish development.", "Las blancas juegan la Viena tranquila. De memoria, fija el caballo importante y termina el desarrollo."),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_G3,
      notes: VI_G3_NOTES,
      theirNotes: VI_G3_THEIR,
      text: l("White fianchettoes. From memory, strike the centre before the bishop becomes strong.", "Las blancas hacen fianchetto. De memoria, golpea el centro antes de que el alfil se vuelva fuerte."),
    },
    {
      kind: 'concept',
      fen: VI_FD_POS,
      text: l("You now own four Vienna answers. The rule is simple: meet f4 with ...d5, meet Bc4 with a tactical capture, and meet slow play with active development.", "Ahora dominas cuatro respuestas a la Viena. La regla es simple: responde a f4 con ...d5, responde a Bc4 con una captura táctica y responde al juego lento con desarrollo activo."),
      arrows: arrows('key','f6e4 d7d5'),
      marks: marks('key','e4 f2'),
    },
  ],
},
{
  id: 'beat-vienna-1',
  category: 'systems',
  system: 'beat-vienna',
  level: 2,
  side: 'b',
  title: l("Exploit the Vienna looseness", "Aprovecha la debilidad de la Vienesa"),
  intro: l("The Vienna hides aggression behind Nc3, but f4 weakens the king and Qf3 can block White's own knight. Learn how Black turns those costs into central counterplay.", "La Vienesa esconde agresión tras Cc3, pero f4 debilita al rey y Df3 puede bloquear al propio caballo blanco. Aprende cómo las negras convierten esos costes en contrajuego central."),
  steps: [
    {
      kind: 'concept',
      fen: VI_GAMBIT_POS,
      text: l("The gambit position is a receipt. White opened the f-file and built d4-e5, but the king is looser and the queen spent a move on f3. Your pieces are natural and safe.", "La posición del gambito es un recibo. Las blancas abrieron la columna f y construyeron d4-e5, pero el rey está más expuesto y la dama gastó un movimiento en f3. Tus piezas son naturales y seguras."),
      arrows: arrows('key','e8g8 f7f5'),
      marks: marks('weak','f4 e5'),
    },
    {
      kind: 'quiz',
      fen: VI_OFFER,
      options: [
        l("White kicks the knight with e5 and gains the centre with tempo", "Las blancas expulsan el caballo con e5 y ganan el centro con tempo"),
        l("The f-pawn is defended by the queen, so it cannot really be won", "El peón f está defendido por la dama, así que en realidad no se puede ganar"),
        l("Black loses the right to castle at once and the king gets stuck", "Las negras pierden de inmediato el derecho a enrocar y el rey queda atascado")
      ],
      answer: 0,
      text: l("Why is grabbing the f4 pawn usually wrong for Black?", "¿Por qué capturar el peón de f4 suele ser un error para las negras?"),
      why: l("After ...exf4 White plays e5 and the knight has no forward square. The gambit pawn costs White little because Black pays with time, central control, and king safety.", "Tras ...exf4 las blancas juegan e5 y el caballo no tiene casilla hacia delante. El peón de gambito le cuesta poco a las blancas porque las negras pagan con tiempo, control del centro y seguridad del rey."),
      arrows: arrows('threat','e4e5 f6g8'),
      marks: marks('weak','f4'),
    },
    {
      kind: 'puzzle',
      fen: VI_OFFER,
      moves: uci(VI_OFFER, 'd5'),
      text: l("White has just pushed f4. Choose the move that takes away the gambit's point.", "Las blancas acaban de jugar f4. Elige el movimiento que le quita la razón de ser al gambito."),
      why: l("...d5! counterattacks before e5 can kick the knight. The centre becomes a fight Black welcomes, not a trap Black accepts.", "¡...d5! contraataca antes de que e5 pueda expulsar el caballo. El centro se convierte en una lucha que las negras reciben con gusto, no en una trampa que aceptan."),
      arrows: arrows('key','d7d5'),
      marks: marks('key','d5'),
    },
    {
      kind: 'concept',
      fen: VI_FD_START,
      text: l("Bc4 looks like a normal developing move, but Nc3 blocks the c-pawn and f2 is tender. ...Nxe4 tests whether White understands the Frankenstein-Dracula tactics.", "Bc4 parece un movimiento normal de desarrollo, pero Nc3 bloquea el peón c y f2 está tierno. ...Nxe4 comprueba si las blancas entienden las tácticas Frankenstein-Dracula."),
      arrows: arrows('key','f6e4'),
      marks: marks('weak','f2 c4'),
    },
    {
      kind: 'puzzle',
      fen: VI_FD_START,
      moves: uci(VI_FD_START, 'Nxe4 Nxe4 d5'),
      text: l("Use the loose move order. Take the central pawn, then fork your way back.", "Aprovecha el orden de movimientos flojo. Toma el peón central y luego vuelve con la horquilla."),
      why: l("...Nxe4! works because ...d5 forks bishop and knight after White recaptures. Black temporarily invests a piece and gets it back with central control.", "¡...Nxe4! funciona porque ...d5 hace una horquilla a alfil y caballo después de que las blancas recapturen. Las negras invierten temporalmente una pieza y la recuperan con control del centro."),
      arrows: arrows('key','f6e4 d7d5'),
      marks: marks('key','e4 d5'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_GAMBIT,
      notes: VI_GAMBIT_NOTES,
      theirNotes: VI_GAMBIT_THEIR,
      text: l("Rebuild the gambit antidote from memory, ending with the knight secure and the king castled.", "Reconstruye de memoria el antídoto del gambito, terminando con el caballo seguro y el rey enrocado."),
    },
    {
      kind: 'concept',
      fen: VI_AFTER_QF3,
      text: l("Qf3 is fast but costly. The queen blocks the king knight, so White often needs awkward Nge2 development. Black can reinforce e4 instead of running away.", "Qf3 es rápido pero costoso. La dama bloquea el caballo de rey, así que las blancas a menudo necesitan un desarrollo incómodo con Nge2. Las negras pueden reforzar e4 en lugar de huir."),
      arrows: arrows('key','f7f5'),
      marks: marks('weak','f3 e4'),
    },
  ],
},
{
  id: 'beat-vienna-2',
  category: 'systems',
  system: 'beat-vienna',
  level: 3,
  side: 'b',
  title: l("Vienna traps turned back", "Trampas de la Vienesa devueltas"),
  intro: l("Vienna players rely on speed: the f4 pawn bait, the Qh5 attack, and tactical tricks around f7. Learn what they want, then turn the same move-order tricks against them.", "Los jugadores de la Vienesa dependen de la velocidad: el cebo del peón f4, el ataque Dh5 y los trucos tácticos alrededor de f7. Aprende lo que quieren y devuelve los mismos trucos de orden de jugadas."),
  steps: [
    {
      kind: 'concept',
      fen: VI_OFFER,
      text: l("The first Vienna trap is acceptance. The f-pawn looks free, but e5 is waiting and your knight goes backwards. Countering with ...d5 removes the trap before it starts.", "La primera trampa de la Viena es la aceptación. El peón f parece libre, pero e5 está esperando y tu caballo retrocede. Contrarrestar con ...d5 elimina la trampa antes de que empiece."),
      arrows: arrows('threat','e5f4 e4e5'),
      marks: marks('weak','f4'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_GAMBIT,
      notes: VI_GAMBIT_NOTES,
      theirNotes: VI_GAMBIT_THEIR,
      text: l("Walk the safe Vienna Gambit road from memory and notice every pawn bait.", "Recorre de memoria el camino seguro del Gambito Viena y fíjate en cada cebo de peón."),
    },
    {
      kind: 'quiz',
      fen: VI_OFFER,
      options: [
        l("White is using a pawn kick as bait before developing the king knight", "Las blancas usan una patada de peón como cebo antes de desarrollar el caballo de rey"),
        l("White has already trapped the black queen, so Black must react now", "Las blancas ya han atrapado a la dama negra, así que las negras deben reaccionar ya"),
        l("The f4 pawn can never be defended again, so it is free to take", "El peón de f4 ya nunca podrá defenderse, así que se puede tomar gratis")
      ],
      answer: 0,
      text: l("What is the warning sign when White plays f4 this early?", "¿Cuál es la señal de advertencia cuando las blancas juegan f4 tan pronto?"),
      why: l("Early f4 is a tactical offer, not a free pawn. The point is e5 with tempo and a broad centre. Recognize the bait and answer in the centre instead.", "Un f4 temprano es una oferta táctica, no un peón gratis. La clave es e5 con tempo y un centro amplio. Reconoce el cebo y responde en el centro."),
      arrows: arrows('threat','f4e5 e4e5'),
      marks: marks('key','d5'),
    },
    {
      kind: 'concept',
      fen: VI_FD_QH5,
      text: l("The Frankenstein-Dracula trap begins with Qh5. White attacks e5 and eyes f7, hoping you panic. The calm retreat ...Nd6 attacks the bishop and keeps everything covered.", "La trampa Frankenstein-Dracula comienza con Qh5. Las blancas atacan e5 y apuntan a f7, esperando que entres en pánico. La retirada tranquila ...Nd6 ataca el alfil y mantiene todo cubierto."),
      arrows: arrows('threat','h5e5 h5e4'),
      marks: marks('key','d6'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'b',
      mode: 'recall',
      line: VI_FD,
      notes: VI_FD_NOTES,
      theirNotes: VI_FD_THEIR,
      text: l("Repeat the Frankenstein-Dracula safe road from memory.", "Repite de memoria el camino seguro del Frankenstein-Dracula."),
    },
    {
      kind: 'puzzle',
      fen: VI_FD_QH5,
      moves: uci(VI_FD_QH5, 'Nd6'),
      text: l("White's queen has jumped out. Find the calm knight retreat that defuses the trap.", "La dama blanca ha salido. Encuentra la retirada tranquila del caballo que desactiva la trampa."),
      why: l("...Nd6! retreats with gain of time. It attacks the c4 bishop, covers f7, and leaves White's queen exposed.", "...Nd6! retrocede ganando tiempo. Ataca el alfil de c4, cubre f7 y deja expuesta a la dama blanca."),
      arrows: arrows('key','e4d6'),
      marks: marks('key','d6'),
    },
    {
      kind: 'puzzle',
      fen: VI_FD_START,
      moves: uci(VI_FD_START, 'Nxe4 Nxe4 d5'),
      text: l("White has copied the Italian shape without the right support. Punish the loose move order.", "Las blancas han copiado la estructura italiana sin el apoyo adecuado. Castiga el orden de jugadas flojo."),
      why: l("...Nxe4! is the counter-trap. If White recaptures, ...d5 forks the pieces and Black wins the central argument.", "...Nxe4! es la contramedida. Si las blancas recapturan, ...d5 bifurca las piezas y las negras ganan el debate central."),
      arrows: arrows('key','f6e4 d7d5'),
      marks: marks('key','d5'),
    },
    {
      kind: 'concept',
      fen: VI_CALM,
      text: l("The Vienna is dangerous only when you accept its framing. Counter the gambit in the centre, answer queen jumps calmly, and use slow lines to pin or exchange White's key defenders.", "La Viena solo es peligrosa cuando aceptas su planteamiento. Contrarresta el gambito en el centro, responde con calma a los saltos de dama y usa líneas lentas para fijar o cambiar a los defensores clave de las blancas."),
      arrows: arrows('plan','d7d5 f6e4'),
      marks: marks('key','d5 e4 c3'),
    },
  ],
},
]

export const BEAT_VIENNA_INFO: SystemInfo = {
  id: 'beat-vienna',
  side: 'b',
  family: 'beat',
  counters: 'vienna',
  name: l("Beat the Vienna", "Vence a la Vienesa"),
  tagline: l("Answer f4 with d5, defuse Qh5, and use the Frankenstein-Dracula counter", "Responde a f4 con d5, desactiva Qh5 y usa el contragolpe Frankenstein-Dracula"),
}
