import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "The Vienna" crash course and Levy Rozman's Vienna chapter in
// "How to Win at Chess" (the gambit, copycat trap, and practical statistics). All teaching text is original.

const OPENING = after('e4 e5 Nc3')
const OPENING_LAST = lastMoveOf('e4 e5 Nc3')
const GAMBIT = after('e4 e5 Nc3 Nf6 f4')
const GAMBIT_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4')
const ACCEPTED = after('e4 e5 Nc3 Nf6 f4 exf4')
const ACCEPTED_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 exf4')
const BROAD_CENTRE = after('e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4')
const BROAD_CENTRE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4')
const MAINLINE = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4')
const MAINLINE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4')
const COPYCAT = after('e4 e5 Nc3 Nc6 Bc4 Bc5')
const COPYCAT_LAST = lastMoveOf('e4 e5 Nc3 Nc6 Bc4 Bc5')
const MAIN_RECAP = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3')
const MAIN_RECAP_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3')
const MAIN_CENTER = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3')
const MAIN_CENTER_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3')
const C5_LINE = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5')
const C5_LINE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5')
const WRONG_DECLINE = after('e4 e5 Nc3 Nf6 f4 Nc6')
const WRONG_DECLINE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 Nc6')
const CORRECT_DECLINE = after('e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5')
const CORRECT_DECLINE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5')
const COPY_QF6 = after('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6')
const COPY_QF6_LAST = lastMoveOf('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6')
const COPY_DEEP = after('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4')
const COPY_DEEP_LAST = lastMoveOf('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4')
const FRANKENSTEIN = after('e4 e5 Nc3 Nf6 Bc4 Nxe4')
const FRANKENSTEIN_LAST = lastMoveOf('e4 e5 Nc3 Nf6 Bc4 Nxe4')
const FRANKENSTEIN_NB5 = after('e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6')
const FRANKENSTEIN_NB5_LAST = lastMoveOf('e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6')
const INITIAL = after('')
const INITIAL_LAST = lastMoveOf('')
const ACCEPTED_CENTRE = after('e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6')
const ACCEPTED_CENTRE_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6')
const C5_QUESTION = after('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5 Qg3 g6')
const C5_QUESTION_LAST = lastMoveOf('e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5 Qg3 g6')
const NET_START = after('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8')
const NET_START_LAST = lastMoveOf('e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8')

const SETUP_MAIN = 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3'
const SETUP_MAIN_NOTES = {
  0: l('e4 claims the centre before the Vienna delay begins.', 'e4 ocupa el centro antes de que empiece la espera vienesa.'),
  2: l('Nc3 defends e4 while keeping the f-pawn free.', 'Cc3 defiende e4 mientras deja libre al peón f.'),
  4: l('Against …Nf6, f4 is the Vienna Gambit.', 'Contra …Cf6, f4 es el Gambito Vienés.'),
  6: l('fxe5 wins back the pawn and opens central play.', 'fxe5 recupera el peón y abre el juego central.'),
  8: l('Qf3 attacks the advanced knight immediately.', 'Df3 ataca de inmediato al caballo avanzado.'),
  10: l('bxc3 accepts doubled pawns to support d4.', 'bxc3 acepta peones doblados para apoyar d4.'),
}
const SETUP_MAIN_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black develops and attacks e4, but invites the Vienna Gambit; f4 immediately questions e5.', 'Las negras desarrollan y atacan e4, pero invitan al Gambito Vienés; f4 interroga de inmediato a e5.'),
  5: l('Black counterstrikes before losing the centre, returning the pawn for activity; fxe5 accepts the central fight.', 'Las negras contragolpean antes de perder el centro, devolviendo el peón por actividad; fxe5 acepta la lucha central.'),
  7: l('Black centralises the knight and regains material, but steps into your camp early; Qf3 attacks it immediately.', 'Las negras centralizan el caballo y recuperan material, pero entran pronto en tu campo; Df3 lo ataca de inmediato.'),
  9: l('Black trades the advanced knight before it gets trapped, yet improves your centre; bxc3 prepares d4.', 'Las negras cambian el caballo avanzado antes de que caiga, pero mejoran tu centro; bxc3 prepara d4.'),
}
const SETUP_COPY = 'e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4 d3'
const SETUP_COPY_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nc3 defends e4 and keeps the queen flexible.', 'Cc3 defiende e4 y mantiene flexible a la dama.'),
  4: l('Bc4 develops toward f7 before Black copies completely.', 'Ac4 desarrolla hacia f7 antes de que las negras copien del todo.'),
  6: l('Because Nf3 is delayed, Qg4 can attack g7 early.', 'Como Cf3 se retrasó, Dg4 puede atacar g7 pronto.'),
  8: l('Nd5 attacks the queen and the tender c7 square.', 'Cd5 ataca la dama y la tierna casilla c7.'),
  10: l('Kd1 steps out of check without panicking.', 'Rd1 sale del jaque sin entrar en pánico.'),
  12: l('Nh3 attacks the queen and covers f2.', 'Ch3 ataca la dama y cubre f2.'),
  14: l('d3 closes the net around the wandering queen.', 'd3 cierra la red alrededor de la dama errante.'),
}
const SETUP_COPY_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black copies your development and guards e5, but ignores the move-order trap; Bc4 starts the mirror test.', 'Las negras copian tu desarrollo y defienden e5, pero ignoran la trampa del orden; Ac4 empieza la prueba del espejo.'),
  5: l('Black mirrors the bishop and eyes f2, yet completes the copy blindly; Qg4 is the move the copy forgot.', 'Las negras copian al alfil y miran f2, pero completan ciegas la imitación; Dg4 es la jugada que olvidó la copia.'),
  7: l('Black defends g7 while attacking f2, but parks the queen early; Nd5 hits queen and c7 together.', 'Las negras defienden g7 atacando f2, pero sacan pronto la dama; Cd5 golpea dama y c7 a la vez.'),
  9: l('Black grabs a pawn with check and expects panic, but strands the queen; Kd1 calmly closes the exits.', 'Las negras toman un peón con jaque y esperan pánico, pero abandonan la dama; Rd1 cierra las salidas con calma.'),
  11: l('Black unpins and protects g7 at the cost of castling rights; Nh3 begins the final queen hunt.', 'Las negras se desclavan y protegen g7 a costa del enroque; Ch3 empieza la caza final de dama.'),
  13: l('Black centralises the trapped queen and threatens pieces, but has no escape squares; d3 finishes the net.', 'Las negras centralizan la dama atrapada y amenazan piezas, pero no tienen escapes; d3 completa la red.'),
}
const SETUP_BC5 = 'e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6 Nf3 Nc6 O-O'
const SETUP_BC5_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nc3 defends e4 and keeps options open.', 'Cc3 defiende e4 y mantiene abiertas las opciones.'),
  4: l('Bc4 answers the bishop copy with development.', 'Ac4 responde a la copia del alfil con desarrollo.'),
  6: l('d3 keeps the centre compact and flexible.', 'd3 mantiene el centro compacto y flexible.'),
  8: l('Nf3 develops and guards e5 before castling.', 'Cf3 desarrolla y vigila e5 antes de enrocar.'),
  10: l('Castle first; the Vienna pressure can wait.', 'Enroca primero; la presión vienesa puede esperar.'),
}
const SETUP_BC5_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black develops actively and eyes f2 before committing the knight; Bc4 matches development without conceding f7.', 'Las negras desarrollan activamente y miran f2 antes de comprometer el caballo; Ac4 iguala desarrollo sin ceder f7.'),
  5: l('Black solidifies e5 and avoids gambit lines, but accepts a passive centre; d3 keeps your structure flexible.', 'Las negras consolidan e5 y evitan gambitos, pero aceptan un centro pasivo; d3 mantiene flexible tu estructura.'),
  7: l('Black develops and attacks e4, but reveals the main setup; Nf3 defends calmly.', 'Las negras desarrollan y atacan e4, pero revelan su estructura principal; Cf3 defiende con calma.'),
  9: l('Black completes natural development and protects e5, yet grabs no centre; castling gives you the safer king.', 'Las negras completan el desarrollo natural y protegen e5, pero no toman el centro; enrocar te da el rey más seguro.'),
}
const SETUP_D6 = 'e4 e5 Nc3 d6 Nf3 Nf6 Bc4 Be7 d3 O-O O-O'
const SETUP_D6_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nc3 defends e4 while staying flexible.', 'Cc3 defiende e4 manteniendo la flexibilidad.'),
  4: l('Against slow …d6, develop Nf3 before committing.', 'Contra el lento …d6, desarrolla Cf3 antes de comprometerte.'),
  6: l('Bc4 develops toward the soft f7 square.', 'Ac4 desarrolla hacia la blanda casilla f7.'),
  8: l('d3 keeps your centre solid.', 'd3 mantiene sólido tu centro.'),
  10: l('Castle before choosing a later f4 plan.', 'Enroca antes de elegir un plan posterior de f4.'),
}
const SETUP_D6_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black reinforces e5 and avoids sharp theory, but concedes space; Nf3 develops without paying for it.', 'Las negras refuerzan e5 y evitan teoría aguda, pero ceden espacio; Cf3 desarrolla sin pagar por ello.'),
  5: l('Black attacks e4 and develops, yet remains cramped; Bc4 points at f7 before committing your centre.', 'Las negras atacan e4 y desarrollan, pero siguen apretadas; Ac4 apunta a f7 antes de comprometer tu centro.'),
  7: l('Black chooses safety over counterplay, but asks no questions; d3 keeps your setup solid.', 'Las negras eligen seguridad sobre contrajuego, pero no preguntan nada; d3 mantiene sólida tu estructura.'),
  9: l('Black secures the king first, but leaves you free to choose; castle before deciding on f4.', 'Las negras aseguran primero al rey, pero te dejan elegir; enroca antes de decidir f4.'),
}
const SETUP_C6 = 'e4 e5 Nc3 c6 d4 exd4 Qxd4 d6 Bf4 Nf6 O-O-O'
const SETUP_C6_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nc3 defends e4 while staying flexible.', 'Cc3 defiende e4 manteniendo la flexibilidad.'),
  4: l('d4 punishes Black’s slow …c6 immediately.', 'd4 castiga de inmediato el lento …c6 negro.'),
  6: l('Qxd4 centralizes the queen before Black can chase it.', 'Dxd4 centraliza la dama antes de que las negras puedan expulsarla.'),
  8: l('Bf4 develops with pressure on the backward d6 pawn.', 'Af4 desarrolla con presión sobre el peón atrasado d6.'),
  10: l('Castle long and connect the rooks with a development lead.', 'Enroca largo y conecta las torres con ventaja de desarrollo.'),
}
const SETUP_C6_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black prepares …d5 and avoids theory, but spends a move not developing; d4 seizes the centre immediately.', 'Las negras preparan …d5 y evitan teoría, pero gastan una jugada sin desarrollar; d4 toma el centro de inmediato.'),
  5: l('Black exchanges to stop a broad pawn centre, but opens lines for your pieces; Qxd4 centralises with tempo.', 'Las negras cambian para frenar un centro amplio, pero abren líneas para tus piezas; Dxd4 centraliza con tiempo.'),
  7: l('Black keeps a compact centre and develops slowly, but remains passive; Bf4 targets the backward pawn.', 'Las negras mantienen un centro compacto y desarrollan lento, pero siguen pasivas; Af4 apunta al peón atrasado.'),
  9: l('Black finally develops the kingside, while the queen’s wing sleeps; castling long exploits your lead.', 'Las negras por fin desarrollan el flanco de rey, mientras el de dama duerme; el enroque largo explota tu ventaja.'),
}
const ACCEPTED_WALK = 'e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4'
const ACCEPTED_WALK_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('Nc3 defends e4 and frees the f-pawn.', 'Cc3 defiende e4 y libera al peón f.'),
  4: l('f4 offers the Vienna Gambit.', 'f4 ofrece el Gambito Vienés.'),
  6: l('e5 kicks the knight before defending the pawn.', 'e5 expulsa al caballo antes de defender el peón.'),
  8: l('Nf3 develops and stops …Qh4+.', 'Cf3 desarrolla y evita …Dh4+.'),
  10: l('d4 builds the broad centre the gambit bought.', 'd4 construye el centro amplio que compró el gambito.'),
}
const ACCEPTED_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 also becomes your f4 target while Nc3 keeps options free.', 'Las negras toman espacio central y abren los alfiles; e5 también se vuelve objetivo de tu f4 mientras Cc3 conserva opciones.'),
  3: l('Black develops and attacks e4, but invites the Vienna Gambit; f4 immediately questions e5.', 'Las negras desarrollan y atacan e4, pero invitan al Gambito Vienés; f4 interroga de inmediato a e5.'),
  5: l('Black accepts a pawn and hopes to hold it, but loses time and central control; e5 kicks the knight.', 'Las negras aceptan un peón y esperan conservarlo, pero pierden tiempo y control central; e5 expulsa al caballo.'),
  7: l('Black saves the knight by retreating home, but undevelops completely; Nf3 stops checks and builds.', 'Las negras salvan el caballo volviendo a casa, pero deshacen el desarrollo; Cf3 evita jaques y construye.'),
  9: l('Black challenges e5 before getting crushed, yet opens development problems; d4 completes the centre you bought.', 'Las negras desafían e5 antes de ser aplastadas, pero abren problemas de desarrollo; d4 completa el centro comprado.'),
}
const C5_THEIR_NOTES = {
  ...SETUP_MAIN_THEIR_NOTES,
  11: l('Black strikes your pawn chain before d4 appears, but leaves g7 loose; Qg3 changes the target.', 'Las negras golpean tu cadena antes de que aparezca d4, pero dejan suelto g7; Dg3 cambia el objetivo.'),
}
const C5_WALK = 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 c5'
const COPY_WALK = 'e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4 d3'

const VIENNA_SETUP: Lesson = {
  id: 'vienna-setup',
  category: 'systems',
  system: 'vienna',
  level: 1,
  side: 'w',
  title: l('Build the Vienna from move one', 'Construye la Vienesa desde la primera jugada'),
  intro: l(
    'The Vienna is a move-order system, so you will build it by hand: first guided, then from memory, then against the replies club players actually use.',
    'La Vienesa es un sistema de orden de jugadas, así que la construirás a mano: primero guiado, luego de memoria y después contra las respuestas reales de club.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN_CENTER,
          before: MAIN_CENTER_LAST,
      text: l(
        'This is the Vienna receipt: e5 advanced, the knight traded on c3, and the b-pawn recaptured to support d4. Now build the road that gets here.',
        'Este es el recibo de la Vienesa: e5 avanzado, el caballo cambiado en c3 y el peón b recapturado para apoyar d4. Ahora construye el camino hasta aquí.',
      ),
      marks: marks('key', 'c3 d4 e5'),
      arrows: arrows('plan', 'd2d4'),
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_MAIN, notes: SETUP_MAIN_NOTES, theirNotes: SETUP_MAIN_THEIR_NOTES, text: l('Play the main Vienna Gambit against …Nf6, guided one move at a time.', 'Juega el Gambito Vienés principal contra …Cf6, guiado jugada a jugada.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_MAIN, notes: SETUP_MAIN_NOTES, theirNotes: SETUP_MAIN_THEIR_NOTES, text: l('Now repeat the …Nf6 main line from memory.', 'Ahora repite de memoria la línea principal de …Cf6.') },
    {
      kind: 'quiz',
      fen: after('e4 e5'),
          before: lastMoveOf('e4 e5'),
      text: l('Why does the Vienna play Nc3 before Nf3?', '¿Por qué la Vienesa juega Cc3 antes que Cf3?'),
      options: [
        l('It guards e4 while keeping f4 and early queen ideas available', 'Defiende e4 manteniendo disponibles f4 y las ideas tempranas de dama'),
        l('It permanently stops the ...d5 break, so Black can never free the centre', 'Impide para siempre la ruptura ...d5, así que las negras nunca liberan el centro'),
        l('It prepares quick queenside castling, since Nf3 would commit White to O-O', 'Prepara un enroque largo rápido, ya que Nf3 comprometería a las blancas al O-O'),
      ],
      answer: 0,
      why: l(
        'The uncommitted knight is the point. With no piece on f3, White can choose f4, Qg4, or a calm Nf3 only after Black reveals the setup.',
        'El caballo no comprometido es la clave. Sin pieza en f3, las blancas pueden elegir f4, Dg4 o un tranquilo Cf3 solo después de ver la configuración negra.',
      ),
      arrows: [...arrows('key', 'b1c3'), ...arrows('plan', 'f2f4')],
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_COPY, notes: SETUP_COPY_NOTES, theirNotes: SETUP_COPY_THEIR_NOTES, text: l('Black copies with …Nc6 and …Bc5. Follow the arrows into the queen-net setup.', 'Las negras copian con …Cc6 y …Ac5. Sigue las flechas hasta la red de dama.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_COPY, notes: SETUP_COPY_NOTES, theirNotes: SETUP_COPY_THEIR_NOTES, text: l('Repeat the copycat punishment from memory.', 'Repite de memoria el castigo a los imitadores.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_BC5, notes: SETUP_BC5_NOTES, theirNotes: SETUP_BC5_THEIR_NOTES, text: l('Black develops …Bc5 without copying the knight. Build the calm Vienna from memory.', 'Las negras desarrollan …Ac5 sin copiar el caballo. Construye la Vienesa tranquila de memoria.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_D6, notes: SETUP_D6_NOTES, theirNotes: SETUP_D6_THEIR_NOTES, text: l('Black plays the solid …d6 sideline. From memory, develop first and keep flexibility.', 'Las negras juegan la sólida línea …d6. De memoria, desarrolla primero y conserva flexibilidad.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_C6, notes: SETUP_C6_NOTES, theirNotes: SETUP_C6_THEIR_NOTES, text: l('Black tries the slow …c6 sideline. From memory, take the centre before the plan works.', 'Las negras prueban la lenta línea …c6. De memoria, toma el centro antes de que el plan funcione.') },
    {
      kind: 'concept',
      fen: MAIN_CENTER,
          before: MAIN_CENTER_LAST,
      text: l(
        'Five replies, one skill: choose the Vienna branch by what Black reveals. …Nf6 invites f4, copying invites Qg4, and slow sidelines reward calm central development.',
        'Cinco respuestas, una habilidad: elige la rama vienesa según lo que revelen las negras. …Cf6 invita a f4, copiar invita a Dg4, y las líneas lentas premian el desarrollo central tranquilo.',
      ),
      marks: marks('key', 'c3 d4 e5'),
      arrows: arrows('plan', 'd2d4 c1e3'),
    },
  ],
}


export const VIENNA_INFO: SystemInfo = {
  id: 'vienna',
  side: 'w',
  family: 'white-e4',
  name: l('Vienna Game', 'Vienesa'),
  tagline: l('Delay Nf3, strike with f4 — and let greedy copycats fall into the net', 'Retrasa Cf3, golpea con f4 y deja que los imitadores codiciosos caigan en la red'),
}

export const VIENNA: Lesson[] = [
  VIENNA_SETUP,
  {
    id: 'vienna-1',
    category: 'systems',
    system: 'vienna',
    level: 2,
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
          before: OPENING_LAST,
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
          before: GAMBIT_LAST,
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
          before: GAMBIT_LAST,
        text: l('Why is grabbing the f4 pawn so dangerous for Black?', '¿Por qué es tan peligroso para las negras tomar el peón de f4?'),
        options: [
          l('e5 kicks the knight back, then White builds a broad centre with a lead in development', 'e5 expulsa al caballo, y luego las blancas construyen un centro amplio con ventaja de desarrollo'),
          l('White regains the pawn at once with Qf3, so Black has merely wasted a tempo on ...exf4', 'Las blancas recuperan el peón enseguida con Qf3, así que las negras solo pierden un tiempo con ...exf4'),
          l('White castles short and the half-open f-file lets the rook hit f7 before Black can defend it', 'Las blancas enrocan corto y la columna f semiabierta permite a la torre atacar f7 antes de que las negras lo defiendan'),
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
          before: ACCEPTED_LAST,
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
          before: BROAD_CENTRE_LAST,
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
          before: MAINLINE_LAST,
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
          before: MAINLINE_LAST,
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
          before: COPYCAT_LAST,
        text: l(
          'If Black copies with …Nc6 and …Bc5, the mirror cracks. Because your knight is not on f3, Qg4 can jump out early and attack g7 before Black has a comfortable defence.',
          'Si las negras copian con …Cc6 y …Ac5, el espejo se rompe. Como tu caballo no está en f3, Dg4 puede saltar pronto y atacar g7 antes de que las negras tengan una defensa cómoda.',
        ),
        arrows: [...arrows('key', 'd1g4'), ...arrows('threat', 'g4g7')],
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: ACCEPTED_WALK,
        notes: ACCEPTED_WALK_NOTES,
        text: l('Rebuild the accepted gambit from move one until the broad centre appears.', 'Reconstruye el gambito aceptado desde la primera jugada hasta que aparece el centro amplio.'),
        theirNotes: ACCEPTED_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: ACCEPTED_CENTRE,
          before: ACCEPTED_CENTRE_LAST,
        text: l('Black kept the extra pawn but fell behind. Build the centre the gambit was meant to buy.', 'Las negras conservaron el peón extra pero se atrasaron. Construye el centro que el gambito debía comprar.'),
        moves: uci(ACCEPTED_CENTRE, 'd4'),
        why: l(
          'd4! completes the broad centre. Black still has f4, but every white piece will develop with gain of time against the exposed pawn and cramped knights.',
          '¡d4! completa el centro amplio. Las negras aún tienen f4, pero cada pieza blanca se desarrollará ganando tiempo contra el peón expuesto y los caballos apretados.',
        ),
        arrows: [...arrows('key', 'd2d4'), ...arrows('plan', 'c1f4')],
        marks: marks('key', 'd4 e5'),
      },
    ],
  },
  {
    id: 'vienna-2',
    category: 'systems',
    system: 'vienna',
    level: 3,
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
          before: MAIN_CENTER_LAST,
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
          before: C5_LINE_LAST,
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
          before: C5_LINE_LAST,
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
          before: WRONG_DECLINE_LAST,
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
          before: WRONG_DECLINE_LAST,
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
          before: MAIN_RECAP_LAST,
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
          before: CORRECT_DECLINE_LAST,
        text: l(
          '…d6 is the sound decline. Now develop naturally: Bb5 or Bc4, d3, castle, and only then use the f-file. The Vienna gives pressure, not a forced knockout every game.',
          '…d6 es la declinación correcta. Ahora desarrolla naturalmente: Ab5 o Ac4, d3, enroque, y solo después usa la columna f. La Vienesa da presión, no un nocaut forzado en cada partida.',
        ),
        arrows: [...arrows('key', 'f1b5'), ...arrows('plan', 'd2d3 e1g1')],
        marks: marks('key', 'f4 f5'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: C5_WALK,
        notes: SETUP_MAIN_NOTES,
        text: l('Play the main line from move one until Black attacks your rebuilt centre with …c5.', 'Juega la línea principal desde la primera jugada hasta que las negras atacan tu centro reconstruido con …c5.'),
        theirNotes: C5_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: C5_QUESTION,
          before: C5_QUESTION_LAST,
        text: l('Black answered Qg3 with …g6. Use the pin that develops while your centre is still tense.', 'Las negras respondieron a Dg3 con …g6. Usa la clavada que desarrolla mientras tu centro sigue tenso.'),
        moves: uci(C5_QUESTION, 'Bb5+'),
        why: l(
          'Bb5+! develops with check and pins the knight before Black can challenge your centre comfortably. You improve pieces first, then decide when d4 is ready.',
          '¡Ab5+! desarrolla con jaque y clava el caballo antes de que las negras desafíen cómodamente tu centro. Mejora primero las piezas y luego decide cuándo d4 está listo.',
        ),
        arrows: [...arrows('key', 'f1b5'), ...arrows('threat', 'b5c6')],
        marks: marks('key', 'c6 d4'),
      },
    ],
  },
  {
    id: 'vienna-3',
    category: 'systems',
    system: 'vienna',
    level: 4,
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
          before: COPYCAT_LAST,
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
          before: COPY_QF6_LAST,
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
          before: COPY_QF6_LAST,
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
          before: COPY_DEEP_LAST,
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
          before: FRANKENSTEIN_LAST,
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
          before: FRANKENSTEIN_NB5_LAST,
        text: l('The knight has retreated to d6, but Black’s queenside is still asleep. Find the pressure move.', 'El caballo retrocedió a d6, pero el flanco de dama negro sigue dormido. Encuentra la jugada de presión.'),
        moves: uci(FRANKENSTEIN_NB5, 'Nb5'),
        why: l(
          'Nb5! attacks c7 before Black can coordinate. The point of the line is not an immediate mate; it is relentless pressure against a side that moved pieces backward to defend.',
          '¡Cb5! ataca c7 antes de que las negras puedan coordinarse. La clave de la línea no es un mate inmediato; es presión implacable contra un bando que movió piezas hacia atrás para defenderse.',
        ),
        arrows: [...arrows('key', 'c3b5'), ...arrows('threat', 'b5c7')],
        marks: marks('weak', 'c7'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: COPY_WALK,
        notes: SETUP_COPY_NOTES,
        text: l('Rebuild the copycat line from move one until the black queen is caught in your net.', 'Reconstruye la línea imitadora desde la primera jugada hasta que la dama negra cae en tu red.'),
        theirNotes: SETUP_COPY_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: NET_START,
          before: NET_START_LAST,
        text: l('The black queen is deep inside your camp. Start the final tightening of the net.', 'La dama negra está profundamente en tu campo. Empieza el cierre final de la red.'),
        moves: uci(NET_START, 'Nh3 Qd4 d3'),
        why: l(
          'Nh3! attacks the queen while covering f2. When it retreats to d4, d3 removes the last air and prepares c3 — restriction beats wild chasing.',
          '¡Ch3! ataca la dama mientras cubre f2. Cuando retrocede a d4, d3 elimina el último aire y prepara c3: restringir supera a perseguir como loco.',
        ),
        arrows: [...arrows('key', 'g1h3'), ...arrows('plan', 'd2d3 c2c3')],
        marks: marks('weak', 'd4 f2'),
      },
    ],
  },
]
