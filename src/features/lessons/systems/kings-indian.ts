import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GM Igor Smirnov King's Indian lessons, GothamChess King's Indian setup,
// Silman "How to Reassess Your Chess" (space, closed centres and King's Indian structures),
// Rozman "How to Win at Chess" (setup-based openings). All teaching text is original.

export const KINGS_INDIAN_INFO: SystemInfo = {
  id: "kings-indian",
  side: 'b',
  family: 'vs-d4',
  name: { en: "King's Indian Defence", es: "Defensa India de Rey" },
  tagline: { en: "Give White the centre, then strike it and storm the king", es: "Cede el centro, golpéalo y asalta al rey" },
}

const START = after('')
const START_LAST = lastMoveOf('')
const KID_MAIN = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6'
const KID_SAMISCH = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5'
const KID_FOUR_PAWNS = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Be2 e5'
const KID_FIANCHETTO = 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6'
const KID_LONDON = 'd4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2 e5'
const KID_STORM_START = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5'
const KID_SAMISCH_DEEP = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8'

const KID_CORE_NOTES = {
  1: l('Develop a piece and control e4 before White can occupy it comfortably.', 'Desarrolla una pieza y controla e4 antes de que las blancas lo ocupen cómodamente.'),
  3: l('Prepare the bishop for g7; the centre is challenged later, not occupied now.', 'Prepara el alfil para g7; el centro se desafiará después, no se ocupa ahora.'),
  5: l('The bishop owns the long diagonal and keeps pressure on White’s centre.', 'El alfil domina la gran diagonal y mantiene presión sobre el centro blanco.'),
  7: l('d6 restrains e5 and prepares your own …e5 counterpunch.', 'd6 contiene e5 y prepara tu propio contragolpe …e5.'),
  9: l('Castle early: the King’s Indian attacks only after the king is safe.', 'Enroca pronto: la India de Rey ataca solo cuando el rey está seguro.'),
}
const KID_MAIN_NOTES = {
  ...KID_CORE_NOTES,
  11: l('Strike d4. White must close the centre, exchange, or live with the tension.', 'Golpea d4. Las blancas deben cerrar el centro, cambiar o convivir con la tensión.'),
  13: l('The knight attacks d4 and e5 while keeping your …f5 ideas alive.', 'El caballo ataca d4 y e5 mientras mantiene vivas tus ideas de …f5.'),
}
const KID_SAMISCH_NOTES = {
  ...KID_CORE_NOTES,
  11: l('Hit the centre before White finishes the attacking shell with Qd2 and Bh6.', 'Golpea el centro antes de que las blancas completen la estructura atacante con Dd2 y Ah6.'),
}
const KID_FOUR_PAWNS_NOTES = {
  ...KID_CORE_NOTES,
  11: l('The knight heads for c5, where it attacks the overextended e4 pawn.', 'El caballo se dirige a c5, desde donde ataca el peón e4 demasiado extendido.'),
  13: l('Challenge the big centre before White’s space advantage becomes permanent.', 'Desafía el gran centro antes de que la ventaja espacial blanca sea permanente.'),
}
const KID_FIANCHETTO_NOTES = {
  ...KID_CORE_NOTES,
  // against the fianchetto the king castles before ...d6
  7: KID_CORE_NOTES[9],
  9: KID_CORE_NOTES[7],
  11: l('Develop toward d4 and e5; the central break can wait until White reveals a target.', 'Desarrolla hacia d4 y e5; la ruptura central puede esperar a que las blancas muestren un blanco.'),
}
const KID_LONDON_NOTES = {
  1: KID_CORE_NOTES[1],
  3: KID_CORE_NOTES[3],
  5: KID_CORE_NOTES[5],
  7: KID_CORE_NOTES[7],
  9: KID_CORE_NOTES[9],
  11: l('The knight pressures d4 and prepares the central strike rather than passive defence.', 'El caballo presiona d4 y prepara el golpe central en vez de una defensa pasiva.'),
  13: l('Strike e5 before the London pieces settle; both bishops can become targets.', 'Golpea con e5 antes de que las piezas del London se asienten; ambos alfiles pueden volverse blancos.'),
}

const KID_C4_THEIR_OPENING = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a fixed target. You answer …Nf6 and fight for e4.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo fijo. Respondes …Nf6 y luchas por e4.',
  ),
  2: l(
    'White adds queenside space and controls d5, but loosens d4. You answer …g6 and prepare the long-diagonal bishop.',
    'Las blancas añaden espacio en el flanco de dama y controlan d5, pero debilitan d4. Respondes …g6 y preparas el alfil de la gran diagonal.',
  ),
}

const KID_SPACE_THEIR_OPENING = {
  ...KID_C4_THEIR_OPENING,
  4: l(
    'White develops and supports e4, but the knight blocks the c-pawn. You answer …Bg7 and point at the centre.',
    'Las blancas desarrollan y apoyan e4, pero el caballo bloquea el peón c. Respondes …Bg7 y apuntas al centro.',
  ),
  6: l(
    'White builds a broad centre and threatens e5, but creates a target chain. You answer …d6, restraining the advance.',
    'Las blancas construyen un centro amplio y amenazan e5, pero crean una cadena objetivo. Respondes …d6, frenando el avance.',
  ),
}

const KID_MAIN_THEIR_NOTES = {
  ...KID_SPACE_THEIR_OPENING,
  8: l(
    'White develops naturally and controls e5, but commits before knowing your central break. You castle before challenging d4.',
    'Las blancas desarrollan de forma natural y controlan e5, pero se comprometen antes de conocer tu ruptura central. Te enrocas antes de desafiar d4.',
  ),
  10: l(
    'White develops quietly and keeps the centre flexible, but allows …e5. You strike at once before the pieces coordinate.',
    'Las blancas desarrollan con calma y mantienen el centro flexible, pero permiten …e5. Golpeas de inmediato antes de que las piezas se coordinen.',
  ),
  12: l(
    'White secures the king and waits for your central choice, but surrenders the initiative. You answer …Nc6, attacking d4 and e5.',
    'Las blancas ponen a salvo al rey y esperan tu elección central, pero ceden la iniciativa. Respondes …Nc6, atacando d4 y e5.',
  ),
}

const KID_SAMISCH_THEIR_NOTES = {
  ...KID_SPACE_THEIR_OPENING,
  8: l(
    'White reinforces e4 and builds a wall, but weakens dark squares and slows development. You castle before hitting the chain.',
    'Las blancas refuerzan e4 y construyen un muro, pero debilitan las casillas oscuras y ralentizan el desarrollo. Te enrocas antes de golpear la cadena.',
  ),
  10: l(
    'White develops and protects d4, but shows the attacking setup early. You answer …c5, attacking the base of the wall.',
    'Las blancas desarrollan y protegen d4, pero muestran pronto la formación de ataque. Respondes …c5, atacando la base del muro.',
  ),
}

const KID_FOUR_PAWNS_THEIR_NOTES = {
  ...KID_SPACE_THEIR_OPENING,
  8: l(
    'White takes maximum space and threatens e5, but the pawn avalanche is loose. You castle before attacking its base.',
    'Las blancas toman el máximo espacio y amenazan e5, pero la avalancha de peones es endeble. Te enrocas antes de atacar su base.',
  ),
  10: l(
    'White develops and supports e5, but leaves the huge centre dependent on pieces. You answer …Na6, heading for c5 before …e5.',
    'Las blancas desarrollan y apoyan e5, pero dejan el enorme centro dependiente de las piezas. Respondes …Na6, camino de c5 antes de …e5.',
  ),
  12: l(
    'White develops and prepares castling, but gives you one more tempo. You answer …e5 and challenge the broad centre.',
    'Las blancas desarrollan y preparan el enroque, pero te dan un tiempo más. Respondes …e5 y desafías el amplio centro.',
  ),
}

const KID_FIANCHETTO_THEIR_NOTES = {
  ...KID_C4_THEIR_OPENING,
  4: l(
    'White develops flexibly and avoids committing the centre, but allows your shell. You answer …Bg7 without fearing e4 yet.',
    'Las blancas desarrollan con flexibilidad y evitan comprometer el centro, pero permiten tu coraza. Respondes …Bg7 sin temer aún e4.',
  ),
  6: l(
    'White mirrors your fianchetto and controls the long diagonal, but grants time for development. You castle before choosing the central break.',
    'Las blancas imitan tu fianchetto y controlan la gran diagonal, pero te conceden tiempo para el desarrollo. Enrocas antes de elegir la ruptura central.',
  ),
  8: l(
    'White completes the long-diagonal shell, but still has no broad centre. You answer …d6 and keep …e5 and …c5 available.',
    'Las blancas completan la estructura de la gran diagonal, pero aún no tienen un centro amplio. Respondes …d6 y mantienes disponibles …e5 y …c5.',
  ),
  10: l(
    'White castles into a flexible position, but the lack of central tension gives you freedom. You answer …Nc6 and pressure d4.',
    'Las blancas se enrocan en una posición flexible, pero la falta de tensión central te da libertad. Respondes …Nc6 y presionas d4.',
  ),
}

const KID_LONDON_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a fixed target. You answer …Nf6 and fight for e4.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo fijo. Respondes …Nf6 y luchas por e4.',
  ),
  2: l(
    'White develops outside the pawn chain and eyes c7, but abandons central ambition. You answer …g6 and build the King’s Indian shell.',
    'Las blancas desarrollan fuera de la cadena de peones y apuntan a c7, pero abandonan la ambición central. Respondes …g6 y construyes la estructura de la India de Rey.',
  ),
  4: l(
    'White solidifies d4 and keeps the structure safe, but plays without central ambition. You answer …Bg7 and prepare …e5.',
    'Las blancas consolidan d4 y mantienen la estructura segura, pero juegan sin ambición central. Respondes …Bg7 y preparas …e5.',
  ),
  6: l(
    'White develops toward the kingside and eyes h7, but does not contest e4 strongly. You answer …d6, preparing …e5.',
    'Las blancas desarrollan hacia el flanco de rey y apuntan a h7, pero no disputan e4 con fuerza. Respondes …d6, preparando …e5.',
  ),
  8: l(
    'White reinforces d4 in the familiar pyramid, but cedes a tempo to your development. You castle before breaking with …e5.',
    'Las blancas refuerzan d4 en la conocida pirámide, pero ceden un tiempo a tu desarrollo. Te enrocas antes de romper con …e5.',
  ),
  10: l(
    'White develops and guards e5, but the London structure remains passive. You answer …Nc6 and increase pressure on d4.',
    'Las blancas desarrollan y defienden e5, pero la estructura London sigue siendo pasiva. Respondes …Nc6 y aumentas la presión sobre d4.',
  ),
  12: l(
    'White completes the quiet setup, but the knights cannot control e5 enough. You answer …e5, seizing the freeing break.',
    'Las blancas completan la formación tranquila, pero los caballos no controlan e5 lo suficiente. Respondes …e5, tomando la ruptura liberadora.',
  ),
}

const KID_STORM_THEIR_NOTES = {
  ...KID_MAIN_THEIR_NOTES,
  14: l(
    'White gains space and attacks your knight, but closes the centre and frees your kingside pawn storm. You retreat …Ne7.',
    'Las blancas ganan espacio y atacan tu caballo, pero cierran el centro y liberan tu avalancha de peones en el flanco de rey. Retrocedes …Ne7.',
  ),
  16: l(
    'White reroutes the knight for queenside play, but leaves the kingside less guarded. You answer …Nd7 and prepare …f5.',
    'Las blancas reubican el caballo para el juego en el flanco de dama, pero dejan el flanco de rey menos defendido. Respondes …Nd7 y preparas …f5.',
  ),
  18: l(
    'White develops and supports the queenside advance, but does not stop your break. You answer …f5 and start the king hunt.',
    'Las blancas desarrollan y apoyan el avance en el flanco de dama, pero no impiden tu ruptura. Respondes …f5 e inicias la caza del rey.',
  ),
}

const KID_SAMISCH_DEEP_THEIR_NOTES = {
  ...KID_SAMISCH_THEIR_NOTES,
  12: l(
    'White closes the centre and grabs space, but creates a clear target chain. You answer …e6 and undermine it immediately.',
    'Las blancas cierran el centro y ganan espacio, pero crean una cadena de objetivos clara. Respondes …e6 y la socavas de inmediato.',
  ),
  14: l(
    'White connects heavy pieces and eyes the kingside, but cannot maintain every central pawn. You answer …exd5 and open lines.',
    'Las blancas conectan las piezas pesadas y apuntan al flanco de rey, pero no pueden mantener todos los peones centrales. Respondes …exd5 y abres líneas.',
  ),
  16: l(
    'White recaptures and keeps central space, but opens the e-file for counterplay. You answer …Re8 with immediate pressure.',
    'Las blancas recapturan y mantienen espacio central, pero abren la columna e para el contrajuego. Respondes …Re8 con presión inmediata.',
  ),
}

const KID_SETUP: Lesson = {
  id: 'kings-indian-setup',
  category: 'systems',
  system: 'kings-indian',
  level: 1,
  side: 'b',
  title: l('Build the King’s Indian from move one', 'Construye la India de Rey desde la primera jugada'),
  intro: l(
    'You do not “get” a King’s Indian position by accident. Build it by hand from move one, first with guidance, then from memory, then against the five White systems you will actually meet.',
    'No se llega a una India de Rey por accidente. Constrúyela con tus manos desde la primera jugada: primero guiado, luego de memoria y después contra los cinco sistemas blancos que verás de verdad.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(KID_MAIN),
          before: lastMoveOf(KID_MAIN),
      text: l(
        'This is the target: knight f6, bishop g7, king safe, pawns g6 and d6, then …e5 and …Nc6 hitting back. White owns space; you own the counterpunch.',
        'Este es el objetivo: caballo f6, alfil g7, rey seguro, peones g6 y d6, y luego …e5 y …Cc6 contraatacando. Las blancas poseen espacio; tú posees el contragolpe.',
      ),
      arrows: [...arrows('plan', 'e5d4 f7f5'), ...arrows('key', 'g7b2')],
      marks: [...marks('key', 'd4'), ...marks('key', 'e5')],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: KID_MAIN, notes: KID_MAIN_NOTES, theirNotes: KID_MAIN_THEIR_NOTES, text: l('Play the Classical main line by hand. Follow the arrows and read why each Black move belongs.', 'Juega la línea principal Clásica con tus manos. Sigue las flechas y lee por qué pertenece cada jugada negra.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: KID_MAIN, notes: KID_MAIN_NOTES, theirNotes: KID_MAIN_THEIR_NOTES, text: l('Now rebuild the Classical setup from memory, without help.', 'Ahora reconstruye la estructura contra la Clásica de memoria, sin ayuda.') },
    {
      kind: 'quiz',
      fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3'),
      text: l('Why does Black usually castle before launching the central counterpunch?', '¿Por qué suelen enrocarse las negras antes de lanzar el contragolpe central?'),
      options: [
        l('The centre may open, so the king must be safe first', 'El centro puede abrirse, así que el rey debe estar seguro primero'),
        l('It stops White’s e4-e5 push from hitting the f6-knight', 'Evita que el avance e4-e5 de las blancas ataque al caballo de f6'),
        l('The rook must reach e8 before …e5 can be played', 'La torre debe llegar a e8 antes de poder jugar …e5'),
      ],
      answer: 0,
      why: l(
        'The King’s Indian invites central tension. If the position opens while your king is still in the middle, the counterpunch rebounds on you; castle first, then strike.',
        'La India de Rey invita a la tensión central. Si la posición se abre con tu rey aún en el centro, el contragolpe se vuelve contra ti; enroca primero y golpea después.',
      ),
      arrows: arrows('key', 'e8g8'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: KID_SAMISCH, notes: KID_SAMISCH_NOTES, theirNotes: KID_SAMISCH_THEIR_NOTES, text: l('White chooses the Sämisch wall with f3. Same shell, sharper central answer.', 'Las blancas eligen el muro Sämisch con f3. Misma estructura, respuesta central más afilada.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: KID_SAMISCH, notes: KID_SAMISCH_NOTES, theirNotes: KID_SAMISCH_THEIR_NOTES, text: l('Recall the Sämisch answer from move one.', 'Recuerda la respuesta a la Sämisch desde la primera jugada.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: KID_FOUR_PAWNS, notes: KID_FOUR_PAWNS_NOTES, theirNotes: KID_FOUR_PAWNS_THEIR_NOTES, text: l('White builds the Four Pawns centre. Recall the knight route and the strike.', 'Las blancas construyen el centro de los Cuatro Peones. Recuerda la ruta del caballo y el golpe.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: KID_FIANCHETTO, notes: KID_FIANCHETTO_NOTES, theirNotes: KID_FIANCHETTO_THEIR_NOTES, text: l('White fianchettoes quietly. Recall the flexible setup with …Nc6.', 'Las blancas fianchettan con calma. Recuerda la estructura flexible con …Cc6.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: KID_LONDON, notes: KID_LONDON_NOTES, theirNotes: KID_LONDON_THEIR_NOTES, text: l('A London player appears. Recall how the King’s Indian setup strikes it.', 'Aparece un jugador de London. Recuerda cómo la estructura india de rey lo golpea.') },
    {
      kind: 'concept',
      fen: after(KID_MAIN),
          before: lastMoveOf(KID_MAIN),
      text: l(
        'Five White systems, one Black identity: …Nf6, …g6, …Bg7, …d6 and castling first. Then strike — …e5 against the Classical, …c5 against the Sämisch, and piece pressure against the rest.',
        'Cinco sistemas blancos, una identidad negra: …Cf6, …g6, …Ag7, …d6 y primero el enroque. Luego golpea: …e5 contra la Clásica, …c5 contra la Sämisch y presión de piezas contra el resto.',
      ),
      arrows: [...arrows('plan', 'e5d4 c7c5 f7f5'), ...arrows('key', 'g7b2')],
    },
  ],
}

export const KINGS_INDIAN: Lesson[] = [
  KID_SETUP,
  {
    id: "kings-indian-1",
    category: 'systems',
    system: "kings-indian",
    level: 2,
    side: 'b',
    title: l("King's Indian: the counterpunch", "India de Rey: el contragolpe"),
    intro: l(
      "Black lets White build a big centre, then attacks it with pieces and pawn breaks. Learn the setup, the e5 strike, and the knight route that makes it practical.",
      "Las negras dejan que las blancas construyan un gran centro y luego lo atacan con piezas y rupturas. Aprende la estructura, el golpe e5 y la ruta de caballo que lo hace práctico.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6"),
        text: l("Nf6 already controls e4. Then g6 prepares the bishop on g7. You are not ignoring the centre; you are inviting White to overextend it first.", "Cf6 ya controla e4. Después g6 prepara el alfil en g7. No ignoras el centro; invitas a las blancas a extenderlo primero."),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "f8g7")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6"),
        text: l("White owns space for now. The small pawn on d6 is the lockpick: it stops e5 chasing your knight and supports your own central strike.", "Las blancas poseen espacio por ahora. El pequeño peón de d6 es la llave: evita que e5 expulse tu caballo y apoya tu propio golpe central."),
        arrows: [...arrows("threat", "e4e5"), ...arrows("plan", "e7e5")],
        marks: [...marks("key", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4"),
        text: l("White has four central squares under pressure. Why does Black spend a tempo on …d6?", "Las blancas presionan cuatro casillas centrales. ¿Por qué gastan las negras un tiempo en …d6?"),
        options: [
          l("It hides the king bishop", "Esconde el alfil de rey"),
          l("It restrains e5 and prepares …e5", "Contiene e5 y prepara …e5"),
          l("It wins the e4 pawn immediately", "Gana el peón de e4 de inmediato"),
        ],
        answer: 1,
        why: l(
          "d6 keeps White’s e-pawn from advancing with tempo and gives Black a supported …e5 break. The King’s Indian is a counterpunch, not a passive shell.",
          "d6 evita que el peón e blanco avance con tempo y da a las negras una ruptura …e5 apoyada. La India de Rey es un contragolpe, no una defensa pasiva.",
        ),
        arrows: [...arrows("threat", "e4e5"), ...arrows("plan", "d7d6")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5"),
        text: l("Now …e5 is the counterpunch. You challenge d4, force White to make a decision, and every exchange or advance can reopen the long diagonal for your bishop.", "Ahora …e5 es el contragolpe. Desafías d4, obligas a las blancas a decidir, y cada cambio o avance puede reabrir la gran diagonal de tu alfil."),
        arrows: [...arrows("plan", "e5d4"), ...arrows("key", "g7b2")],
        marks: [...marks("key", "d4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O"),
        text: l("White has castled and kept central tension. Choose the flexible knight move that heads for c5.", "Las blancas se enrocaron y mantienen la tensión central. Elige la jugada flexible de caballo que se dirige a c5."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O"), "Na6"),
        why: l(
          "Na6 looks odd, but the knight is really going to c5. From there it attacks e4, and …a5 will stop b4 from kicking it away.",
          "Ca6 parece raro, pero el caballo realmente va a c5. Desde ahí ataca e4, y …a5 impedirá que b4 lo expulse.",
        ),
        arrows: [...arrows("route", "a6c5")],
        marks: [...marks("key", "c5"), ...marks("weak", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2 a5"),
        text: l("The point revealed: knight on c5, pawn on a5. White cannot play b4 because you would simply capture, so your “rim knight” has become a central rock.", "La idea revelada: caballo en c5, peón en a5. Las blancas no pueden jugar b4 porque simplemente capturarías, así que tu “caballo al borde” es una roca central."),
        arrows: [...arrows("route", "a6c5"), ...arrows("key", "a5b4")],
        marks: [...marks("key", "c5"), ...marks("weak", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2 a5 a3"),
        text: l("White plays a3 to prepare b4. Why is that often a positional mistake here?", "Las blancas juegan a3 para preparar b4. ¿Por qué suele ser un error posicional aquí?"),
        options: [
          l("Because …a4 fixes b4 forever", "Porque …a4 impide b4 para siempre"),
          l("Because a3 loses the queen", "Porque a3 pierde la dama"),
          l("Because b4 was already checkmate", "Porque b4 ya era mate"),
        ],
        answer: 0,
        why: l(
          "After …a4, b4 can be met by capture en passant or by a fixed target on b3/a3. White has spent a move creating a hook, while your knight stays stable.",
          "Tras …a4, b4 puede responderse con una captura al paso o dejar un blanco fijo en b3/a3. Las blancas gastaron un tiempo creando un gancho mientras tu caballo sigue estable.",
        ),
        arrows: [...arrows("threat", "a5a4"), ...arrows("plan", "a2a3")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"),
        text: l("The bargain: White has more space, Black has the counterplay. If you never achieve …f5, your pieces suffocate; every King’s Indian plan should point toward that break.", "El trato: las blancas tienen más espacio, las negras contrajuego. Si nunca logras …f5, tus piezas se ahogan; todo plan de la India de Rey debe apuntar a esa ruptura."),
        arrows: [...arrows("plan", "f7f5"), ...arrows("threat", "c4c5")],
        marks: [...marks("key", "f5"), ...marks("weak", "d6")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: KID_MAIN,
        theirNotes: KID_MAIN_THEIR_NOTES,
        text: l('Rebuild the Classical King’s Indian from move one until …Nc6. This is the launch position.', 'Reconstruye la India de Rey contra la Clásica desde la primera jugada hasta …Cc6. Esta es la posición de lanzamiento.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2'),
        text: l('White wants b4 to chase your knight away. Secure the outpost before continuing.', 'Las blancas quieren b4 para expulsar tu caballo. Asegura el puesto antes de continuar.'),
        moves: uci(after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2'), 'a5'),
        why: l(
          'a5 stops b4 at the source. The knight stays on c5, where it attacks e4 and keeps White’s centre under pressure.',
          'a5 detiene b4 en origen. El caballo permanece en c5, donde ataca e4 y mantiene presión sobre el centro blanco.',
        ),
        arrows: arrows('key', 'a5b4 c5e4'),
        marks: marks('key', 'c5'),
      },
    ],
  },
  {
    id: "kings-indian-2",
    category: 'systems',
    system: "kings-indian",
    level: 3,
    side: 'b',
    title: l("The King’s Indian plans", "Los planes de la India de Rey"),
    intro: l(
      "Once the centre closes, the board tells you where to attack. Learn the f5-f4-g5 storm, White’s queenside race, and when to hit the centre instead.",
      "Cuando el centro se cierra, el tablero te dice dónde atacar. Aprende la tormenta f5-f4-g5, la carrera blanca en el flanco de dama y cuándo golpear el centro.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"),
        text: l("Closed-centre rule: attack where your pawn chain points. White’s chain points toward c5 and the queenside; Black’s e5-f7 mass points toward f5 and the king.", "Regla del centro cerrado: ataca hacia donde apunta tu cadena de peones. La blanca apunta a c5 y al flanco de dama; la masa negra e5-f7 apunta a f5 y al rey."),
        arrows: [...arrows("threat", "c4c5"), ...arrows("plan", "f7f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1"),
        text: l("White reroutes the knight and keeps the centre locked. Prepare your main break without blocking your own pieces.", "Las blancas redirigen el caballo y mantienen el centro cerrado. Prepara tu ruptura principal sin bloquear tus propias piezas."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1"), "Nd7"),
        why: l(
          "Nd7 clears f6 for the f-pawn’s advance and keeps the knight flexible. From d7 it can later support …f5, …c5 or jump back into the centre.",
          "Cd7 libera f6 para el avance del peón f y mantiene flexible al caballo. Desde d7 luego puede apoyar …f5, …c5 o volver al centro.",
        ),
        arrows: [...arrows("route", "f6d7"), ...arrows("plan", "f7f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"),
        text: l("The centre is bolted shut and your f-pawn has advanced. Start the pawn avalanche.", "El centro está completamente cerrado y tu peón f avanzó. Inicia la avalancha de peones."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"), "g5"),
        why: l(
          "g5 is not a random lunge. It prepares …g4 to loosen f3 and open files while your knights and queen move in behind the pawns.",
          "g5 no es un avance impulsivo. Prepara …g4 para aflojar f3 y abrir columnas mientras tus caballos y tu dama avanzan detrás de los peones.",
        ),
        arrows: [...arrows("plan", "g5g4 h7h5")],
        marks: [...marks("key", "g4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5"),
        text: l("This is the Mar del Plata storm. First …f5 wins space, then …f4 seals the centre, and finally …g5-g4 attacks the defensive wall directly.", "Esta es la tormenta de Mar del Plata. Primero …f5 gana espacio, después …f4 sella el centro y finalmente …g5-g4 ataca directamente el muro defensivo."),
        arrows: [...arrows("plan", "g5g4 h7h5 f8f7")],
        marks: [...marks("key", "f4"), ...marks("weak", "f3")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"),
        text: l("Why push …f4 instead of exchanging on e4 and opening the centre?", "¿Por qué empujar …f4 en vez de cambiar en e4 y abrir el centro?"),
        options: [
          l("A closed centre makes the kingside race safe", "Un centro cerrado hace segura la carrera en el flanco de rey"),
          l("…f4 frees the g7-bishop to use the long diagonal", "…f4 libera al alfil de g7 para usar la gran diagonal"),
          l("Black wants to keep the f-file closed for defence", "Las negras quieren mantener cerrada la columna f para defender"),
        ],
        answer: 0,
        why: l(
          "If the centre stays closed, White cannot use central counterplay to distract your attack. Closing with …f4 is what makes the pawn storm logical.",
          "Si el centro permanece cerrado, las blancas no pueden usar contrajuego central para distraer tu ataque. Cerrar con …f4 es lo que vuelve lógica la tormenta de peones.",
        ),
        arrows: [...arrows("key", "f5f4"), ...arrows("threat", "d5e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5"),
        text: l("White is racing too. c5 undermines d6 and opens the c-file, so the middlegame is a timed race: delay your storm too long and the queenside collapses first.", "Las blancas también compiten. c5 socava d6 y abre la columna c, así que el medio juego es una carrera: si retrasas demasiado tu ataque, el flanco de dama se derrumba primero."),
        arrows: [...arrows("threat", "c5d6 c5c6"), ...arrows("plan", "g5g4")],
        marks: [...marks("weak", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3"),
        text: l("Against the Sämisch setup, White wants Qd2, Bh6 and a pawn storm. What is Black’s best strategic response?", "Contra la estructura Sämisch, las blancas quieren Dd2, Ah6 y una tormenta de peones. ¿Cuál es la mejor respuesta estratégica negra?"),
        options: [
          l("Hit the centre with …c5 and …e6", "Golpear el centro con …c5 y …e6"),
          l("Copy White and push the h-pawn", "Copiar a las blancas y empujar el peón h"),
          l("Hide the bishop forever on h8", "Esconder el alfil para siempre en h8"),
        ],
        answer: 0,
        why: l(
          "White’s king is still in the centre and development is behind the pawns. Opening the centre with …c5 and …e6 turns White’s attacking shell into a target.",
          "El rey blanco sigue en el centro y su desarrollo va por detrás de los peones. Abrir el centro con …c5 y …e6 convierte la estructura atacante blanca en un blanco.",
        ),
        arrows: [...arrows("plan", "c7c5 e7e6"), ...arrows("threat", "h2h4")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: KID_STORM_START,
        theirNotes: KID_STORM_THEIR_NOTES,
        text: l('Recall the full Classical route from move one until the …f5 break is on the board.', 'Recuerda toda la ruta contra la Clásica desde la primera jugada hasta colocar la ruptura …f5 en el tablero.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3'),
        text: l('White has reinforced e4 with f3. Close the centre and begin the kingside race.', 'Las blancas reforzaron e4 con f3. Cierra el centro y comienza la carrera del flanco de rey.'),
        moves: uci(after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3'), 'f4'),
        why: l(
          'f4 seals the centre, so White cannot answer your pawn storm with central counterplay. Next comes …g5-g4 against the defensive wall.',
          'f4 sella el centro, así que las blancas no pueden responder a tu tormenta de peones con contrajuego central. Después llega …g5-g4 contra el muro defensivo.',
        ),
        arrows: [...arrows('key', 'f5f4'), ...arrows('plan', 'g6g5 g5g4')],
        marks: marks('weak', 'f3'),
      },
    ],
  },
  {
    id: "kings-indian-3",
    category: 'systems',
    system: "kings-indian",
    level: 4,
    side: 'b',
    title: l("King’s Indian traps", "Trampas de la India de Rey"),
    intro: l(
      "The same structures create repeatable tactics: overloaded defenders, the long diagonal, knight sacrifices on e4 and pawn breaks against the king.",
      "Las mismas estructuras crean tácticas repetibles: defensores sobrecargados, la gran diagonal, sacrificios de caballo en e4 y rupturas contra el rey.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8"),
        text: l("When White builds the Sämisch wall, do not wait to be mated. …c5 and …e6 opened lines while White’s king was still central and the pieces were undeveloped.", "Cuando las blancas construyen el muro Sämisch, no esperes a que te den mate. …c5 y …e6 abrieron líneas mientras el rey blanco seguía central y las piezas sin desarrollar."),
        arrows: [...arrows("plan", "c5d4 e6d5"), ...arrows("key", "g7a1")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8"),
        text: l("Why does opening the centre make White’s attacking plan less scary?", "¿Por qué abrir el centro hace menos temible el plan de ataque blanco?"),
        options: [
          l("White’s own king and loose pieces become targets", "El rey blanco y sus piezas sueltas se vuelven blancos"),
          l("Open lines give White’s rooks more files to attack", "Las líneas abiertas dan a las torres blancas más columnas para atacar"),
          l("Black’s queenside majority becomes decisive at once", "La mayoría de peones negra en el flanco de dama decide de inmediato"),
        ],
        answer: 0,
        why: l(
          "An attack that starts before development is finished cuts both ways. Open lines expose the uncastled king and make every loose piece a tactical hook.",
          "Un ataque que comienza antes de terminar el desarrollo corta en ambas direcciones. Las líneas abiertas exponen al rey sin enrocar y convierten cada pieza suelta en un gancho táctico.",
        ),
        arrows: [...arrows("threat", "e8e1"), ...arrows("key", "d8h4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8 Bh6"),
        text: l("White plays Bh6 to exchange your king’s best defender. Punish the move immediately.", "Las blancas juegan Ah6 para cambiar el mejor defensor de tu rey. Castiga la jugada de inmediato."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8 Bh6"), "Nxe4 Nxe4 Qh4+ g3 Qxh6"),
        why: l(
          "The knight sacrifice deflects the defender. Qh4+ is a double attack: check first, then the queen simply captures the exposed bishop on h6.",
          "El sacrificio de caballo desvía al defensor. Dh4+ es un ataque doble: primero jaque y luego la dama simplemente captura el alfil expuesto de h6.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("plan", "d8h4 h4h6")],
        marks: [...marks("weak", "h6")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Be2 e5 fxe5 dxe5 d5 Nc5 Qc2"),
        text: l("White’s Four Pawns centre looks huge but is short of defenders. Strike the loosest point.", "El centro de los Cuatro Peones parece enorme, pero carece de defensores. Golpea el punto más suelto."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Be2 e5 fxe5 dxe5 d5 Nc5 Qc2"), "Nfxe4 Nxe4 Bf5"),
        why: l(
          "Nfxe4 exploits the overextended centre. After the recapture, Bf5 pins the knight to the queen and Black’s pieces come alive along the opened lines.",
          "Cfxe4 aprovecha el centro demasiado extendido. Tras la recaptura, Af5 clava el caballo contra la dama y las piezas negras cobran vida en las líneas abiertas.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("plan", "c8f5"), ...arrows("threat", "g7b2")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2 e5 dxe5"),
        text: l("A London player has just taken on e5. Both white bishops are suddenly in danger. Collect one.", "Un jugador de London acaba de capturar en e5. Ambos alfiles blancos están en peligro de repente. Cobra uno."),
        moves: uci(after("d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2 e5 dxe5"), "dxe5 Bxe5 Qxd3"),
        why: l(
          "The recapture opens the d-file. Now the pawn attacks f4 while the queen sees d3: a double attack against both bishops, so White cannot save everything.",
          "La recaptura abre la columna d. Ahora el peón ataca f4 mientras la dama ve d3: un ataque doble contra ambos alfiles, así que las blancas no pueden salvar todo.",
        ),
        arrows: [...arrows("threat", "e5f4 d8d3")],
        marks: [...marks("weak", "f4"), ...marks("weak", "d3")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5 Ng6 cxd6 cxd6 Rc1 Rf7 a4 h5 a5 g4 b5"),
        text: l("The kingside avalanche is ready and White is still busy on the queenside. Break the wall.", "La avalancha del flanco de rey está lista y las blancas siguen ocupadas en el flanco de dama. Rompe el muro."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5 Ng6 cxd6 cxd6 Rc1 Rf7 a4 h5 a5 g4 b5"), "g3 hxg3 fxg3"),
        why: l(
          "g3 trades a pawn to tear open the king’s shelter. After fxg3 the f-file, h-file and dark squares all become invasion routes for Black’s pieces.",
          "g3 cambia un peón para romper el refugio del rey. Tras fxg3, las columnas f y h y las casillas oscuras se convierten en rutas de invasión para las piezas negras.",
        ),
        arrows: [...arrows("plan", "g4g3 f4g3"), ...arrows("key", "f8f1 h5h4")],
        marks: [...marks("weak", "g3"), ...marks("weak", "h2")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: KID_SAMISCH_DEEP,
        theirNotes: KID_SAMISCH_DEEP_THEIR_NOTES,
        text: l('Recall the anti-Sämisch route from move one: castle, strike with …c5, then open the centre with …e6.', 'Recuerda la ruta anti-Sämisch desde la primera jugada: enroca, golpea con …c5 y luego abre el centro con …e6.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2'),
          before: lastMoveOf('d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2'),
        text: l('The London pieces have settled behind their pawns. Strike the centre before they become comfortable.', 'Las piezas del London se instalaron detrás de sus peones. Golpea el centro antes de que se sientan cómodas.'),
        moves: uci(after('d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2'), 'e5'),
        why: l(
          'e5 challenges the London bishop and opens tactical possibilities against both white bishops. Passive play lets the pyramid harden.',
          'e5 desafía al alfil del London y abre posibilidades tácticas contra ambos alfiles blancos. El juego pasivo permite que la pirámide se endurezca.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('threat', 'e5f4 d8d3')],
        marks: marks('weak', 'f4'),
      },
    ],
  },
]
