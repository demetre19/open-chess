import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Dutch Defense lesson, Rozman "How to Win at Chess" volumes 1-2
// (setup openings, Stonewall bishop and dark-square weaknesses), Silman "How to Reassess Your Chess"
// (imbalances and pawn structure). All teaching text is original.

export const DUTCH_INFO: SystemInfo = {
  id: "dutch",
  side: 'b',
  family: 'vs-d4',
  name: { en: "Dutch Defence", es: "Defensa Holandesa" },
  tagline: { en: "Fight for e4, choose Leningrad or Stonewall, and respect the king’s price", es: "Lucha por e4, elige Leningrado o Stonewall y respeta el precio del rey" },
}

const START = after('')
const START_LAST = lastMoveOf('')
const DUTCH_MAIN = 'd4 f5 c4 Nf6 g3 g6 Bg2 Bg7 Nf3 O-O O-O d6 Nc3 Qe8'
const DUTCH_BG5 = 'd4 f5 Bg5 g6 e3 Bg7 Bd3 d6 Nf3 h6 Bf4 Nf6 O-O O-O'
const DUTCH_NC3 = 'd4 f5 Nc3 Nf6 Bg5 d5 e3 e6 Nf3 Be7 Bd3 O-O'
const DUTCH_STAUNTON = 'd4 f5 e4 fxe4 Nc3 Nf6 f3 d5'
const DUTCH_NF3 = 'd4 f5 Nf3 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 O-O O-O'
const DUTCH_LENINGRAD_BREAK = 'd4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5'

const DUTCH_LENINGRAD_CORE = {
  1: l('Attack e4 before White occupies it; this is the Dutch bargain.', 'Ataca e4 antes de que las blancas lo ocupen; ese es el trato de la Holandesa.'),
  3: l('Develop the knight and reinforce your control of e4.', 'Desarrolla el caballo y refuerza tu control de e4.'),
  5: l('Choose the Leningrad: the bishop will pressure the centre from g7.', 'Elige la Leningrado: el alfil presionará el centro desde g7.'),
  7: l('The bishop becomes a long-range central piece, especially after …e5.', 'El alfil se convierte en una pieza central de largo alcance, sobre todo tras …e5.'),
}
const DUTCH_MAIN_NOTES = {
  ...DUTCH_LENINGRAD_CORE,
  9: l('Castle before opening the centre; f5 has already loosened your king.', 'Enroca antes de abrir el centro; f5 ya ha aflojado a tu rey.'),
  11: l('d6 supports …e5 and keeps White’s e5 advance under control.', 'd6 apoya …e5 y mantiene bajo control el avance e5 blanco.'),
  13: l('The queen backs …e5 and may later swing toward the kingside.', 'La dama apoya …e5 y luego puede desplazarse hacia el flanco de rey.'),
}
const DUTCH_BG5_NOTES = {
  1: DUTCH_LENINGRAD_CORE[1],
  3: DUTCH_LENINGRAD_CORE[5],
  5: DUTCH_LENINGRAD_CORE[7],
  7: l('d6 keeps the centre compact while you finish development.', 'd6 mantiene compacto el centro mientras terminas el desarrollo.'),
  9: l('Ask the bishop where it stands before it pins or exchanges on your terms.', 'Pregunta al alfil dónde se queda antes de que clave o cambie en tus términos.'),
  11: l('Now develop the knight; the bishop no longer pins it against your queen.', 'Ahora desarrolla el caballo; el alfil ya no lo clava contra tu dama.'),
  13: l('Castle and keep the Leningrad shell intact before any central break.', 'Enroca y mantén intacta la estructura Leningrado antes de cualquier ruptura central.'),
}
const DUTCH_NC3_NOTES = {
  1: DUTCH_LENINGRAD_CORE[1],
  3: DUTCH_LENINGRAD_CORE[3],
  5: l('Because White can prepare e4 quickly, plant a firm foot in the centre with …d5.', 'Como las blancas pueden preparar e4 rápido, planta un pie firme en el centro con …d5.'),
  7: l('Support d5 and open the bishop; solid development beats panic.', 'Apoya d5 y abre el alfil; el desarrollo sólido vence al pánico.'),
  9: l('The bishop covers key dark squares and prepares castling.', 'El alfil cubre casillas oscuras clave y prepara el enroque.'),
  11: l('Castle, then decide whether the position calls for …c5 or a Stonewall plan.', 'Enroca y luego decide si la posición pide …c5 o un plan Stonewall.'),
}
const DUTCH_STAUNTON_NOTES = {
  1: DUTCH_LENINGRAD_CORE[1],
  3: l('Take the offered pawn once; refusing it hands White the centre for free.', 'Toma el peón ofrecido una vez; rechazarlo regala el centro a las blancas.'),
  5: l('Develop and fight back instead of clinging to the extra pawn.', 'Desarrolla y contraataca en vez de aferrarte al peón extra.'),
  7: l('Return material for a solid centre before White’s open lines catch fire.', 'Devuelve material por un centro sólido antes de que las líneas abiertas blancas prendan fuego.'),
}
const DUTCH_NF3_NOTES = {
  1: DUTCH_LENINGRAD_CORE[1],
  3: DUTCH_LENINGRAD_CORE[3],
  5: DUTCH_LENINGRAD_CORE[5],
  7: DUTCH_LENINGRAD_CORE[7],
  9: l('d6 supports the future …e5 break and keeps the centre compact.', 'd6 apoya la futura ruptura …e5 y mantiene compacto el centro.'),
  11: l('Castle first; the Leningrad works when your king is not the target.', 'Enroca primero; la Leningrado funciona cuando tu rey no es el objetivo.'),
}

const DUTCH_MAIN_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White takes queenside space and controls d5, but loosens d4. You answer …Nf6 and keep developing.',
    'Las blancas toman espacio en el flanco de dama y controlan d5, pero debilitan d4. Respondes …Nf6 y sigues desarrollando.',
  ),
  4: l(
    'White prepares a fianchetto and long-diagonal pressure, but spends a tempo on solidity. You answer …g6 and contest the diagonal.',
    'Las blancas preparan un fianchetto y presión en la gran diagonal, pero gastan un tiempo en solidez. Respondes …g6 y disputas la diagonal.',
  ),
  6: l(
    'White puts the bishop on the long diagonal, but cannot yet attack your loose kingside. You answer …Bg7 and finish the shell.',
    'Las blancas colocan el alfil en la gran diagonal, pero aún no pueden atacar tu enroque debilitado. Respondes …Bg7 y completas la estructura.',
  ),
  8: l(
    'White develops and controls e5, but does not prevent your Leningrad setup. You castle before opening the centre.',
    'Las blancas desarrollan y controlan e5, pero no impiden tu esquema Leningrado. Enrocas antes de abrir el centro.',
  ),
  10: l(
    'White secures the king and waits for your central plan, but cedes the initiative. You answer …d6 and prepare …e5.',
    'Las blancas aseguran al rey y esperan tu plan central, pero ceden la iniciativa. Respondes …d6 y preparas …e5.',
  ),
  12: l(
    'White develops and fights for central control, but commits the knight before the tension is resolved. You answer …Qe8, preparing …e5.',
    'Las blancas desarrollan y luchan por el control central, pero comprometen el caballo antes de resolverse la tensión. Respondes …Qe8, preparando …e5.',
  ),
}

const DUTCH_BG5_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White avoids main lines and prepares to irritate your knight, but neglects central development. You answer …g6 calmly.',
    'Las blancas evitan las líneas principales y se preparan para molestar a tu caballo, pero descuidan el desarrollo central. Respondes …g6 con calma.',
  ),
  4: l(
    'White solidifies d4 and prepares development, but builds quietly rather than punishing f5. You answer …Bg7 and continue the shell.',
    'Las blancas consolidan d4 y preparan el desarrollo, pero construyen con calma en vez de castigar f5. Respondes …Bg7 y continúas la estructura.',
  ),
  6: l(
    'White develops toward your exposed kingside, but has no immediate threat. You answer …d6, supporting …e5.',
    'Las blancas desarrollan hacia tu enroque expuesto, pero no tienen amenaza inmediata. Respondes …d6, apoyando …e5.',
  ),
  8: l(
    'White develops and eyes e5, but gives you time to ask the bishop a question. You answer …h6 and force a decision.',
    'Las blancas desarrollan y vigilan e5, pero te dan tiempo para preguntarle al alfil. Respondes …h6 y fuerzas una decisión.',
  ),
  10: l(
    'White retreats while keeping kingside pressure, but loses a tempo with the same piece. You answer …Nf6 and control e4.',
    'Las blancas se retiran manteniendo la presión en el flanco de rey, pero pierden un tiempo con la misma pieza. Respondes …Nf6 y controlas e4.',
  ),
  12: l(
    'White castles and completes a quiet setup, but has not punished f5. You castle too and compare activity.',
    'Las blancas enrocan y completan un esquema tranquilo, pero no han castigado f5. Tú también enrocas y comparas la actividad.',
  ),
}

const DUTCH_NC3_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White develops and prepares e4, but blocks the c-pawn and reveals the plan early. You answer …Nf6 and keep e4 controlled.',
    'Las blancas desarrollan y preparan e4, pero bloquean el peón c y revelan el plan pronto. Respondes …Nf6 y mantienes e4 controlado.',
  ),
  4: l(
    'White pins the knight and may double your pawns, but exposes the bishop. You answer …d5 and claim central space.',
    'Las blancas clavan el caballo y pueden doblar tus peones, pero exponen el alfil. Respondes …d5 y reclamas espacio central.',
  ),
  6: l(
    'White supports d4 and prepares development, but gives you time to consolidate. You answer …e6 and keep the Stonewall compact.',
    'Las blancas apoyan d4 y preparan el desarrollo, pero te dan tiempo para consolidarte. Respondes …e6 y mantienes el Stonewall compacto.',
  ),
  8: l(
    'White develops and controls e5, but cannot easily exploit your weakened dark squares. You answer …Be7 and prepare castling.',
    'Las blancas desarrollan y controlan e5, pero no pueden explotar fácilmente tus casillas negras debilitadas. Respondes …Be7 y preparas el enroque.',
  ),
  10: l(
    'White eyes h7 and develops actively, but still lacks central pressure. You castle before any sacrifice appears.',
    'Las blancas apuntan a h7 y desarrollan activamente, pero aún carecen de presión central. Te enrocas antes de que aparezca cualquier sacrificio.',
  ),
}

const DUTCH_STAUNTON_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White gambits a pawn to open lines against your king, but material can be returned. You answer …fxe4 without greed.',
    'Las blancas gambitan un peón para abrir líneas contra tu rey, pero el material puede devolverse. Respondes …fxe4 sin avaricia.',
  ),
  4: l(
    'White develops and pressures the e4 pawn, but invests time in the attack. You answer …Nf6 and keep developing.',
    'Las blancas desarrollan y presionan el peón e4, pero invierten tiempo en el ataque. Respondes …Nf6 y sigues desarrollando.',
  ),
  6: l(
    'White tries to blast open the centre and recover the pawn, but weakens the king. You answer …d5 and return material for safety.',
    'Las blancas intentan abrir el centro de golpe y recuperar el peón, pero debilitan al rey. Respondes …d5 y devuelves material por seguridad.',
  ),
}

const DUTCH_NF3_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White develops quietly and controls e5, but does not challenge f5 directly. You answer …Nf6 and reinforce e4.',
    'Las blancas desarrollan con calma y controlan e5, pero no desafían f5 directamente. Respondes …Nf6 y refuerzas e4.',
  ),
  4: l(
    'White develops outside the pawn chain and eyes c7 and e5, but delays central tension. You answer …g6 and build the Leningrad shell.',
    'Las blancas desarrollan fuera de la cadena de peones y apuntan a c7 y e5, pero retrasan la tensión central. Respondes …g6 y construyes la estructura Leningrado.',
  ),
  6: l(
    'White solidifies d4 and prepares development, but builds quietly rather than punishing f5. You answer …Bg7 and continue the shell.',
    'Las blancas consolidan d4 y preparan el desarrollo, pero construyen con calma en vez de castigar f5. Respondes …Bg7 y continúas la estructura.',
  ),
  8: l(
    'White develops toward the kingside, but still creates no immediate threat. You answer …d6 and prepare …e5.',
    'Las blancas desarrollan hacia el flanco de rey, pero aún no crean ninguna amenaza inmediata. Respondes …d6 y preparas …e5.',
  ),
  10: l(
    'White castles and completes a quiet setup, but has not punished f5. You castle too and compare activity.',
    'Las blancas enrocan y completan un esquema tranquilo, pero no han castigado f5. Tú también enrocas y comparas la actividad.',
  ),
}

const DUTCH_BREAK_THEIR_NOTES = {
  0: l(
    'White claims the centre and opens the queen’s bishop, but gives you a target. You answer …f5 and fight for e4 immediately.',
    'Las blancas reclaman el centro y abren el alfil de dama, pero te dan un objetivo. Respondes …f5 y luchas por e4 de inmediato.',
  ),
  2: l(
    'White develops quietly and controls e5, but does not challenge f5 directly. You answer …Nf6 and reinforce e4.',
    'Las blancas desarrollan con calma y controlan e5, pero no desafían f5 directamente. Respondes …Nf6 y refuerzas e4.',
  ),
  4: l(
    'White prepares a fianchetto and long-diagonal pressure, but spends a tempo on solidity. You answer …g6 and contest the diagonal.',
    'Las blancas preparan un fianchetto y presión en la gran diagonal, pero gastan un tiempo en solidez. Respondes …g6 y disputas la diagonal.',
  ),
  6: l(
    'White puts the bishop on the long diagonal, but cannot yet attack your loose kingside. You answer …Bg7 and finish the shell.',
    'Las blancas colocan el alfil en la gran diagonal, pero aún no pueden atacar tu enroque debilitado. Respondes …Bg7 y completas la estructura.',
  ),
  8: l(
    'White secures the king and waits for your central plan, but cedes the initiative. You answer …d6 and prepare …e5.',
    'Las blancas aseguran al rey y esperan tu plan central, pero ceden la iniciativa. Respondes …d6 y preparas …e5.',
  ),
  10: l(
    'White takes queenside space and controls d5, but loosens d4 just as you prepare …e5. You answer …d6.',
    'Las blancas toman espacio en el flanco de dama y controlan d5, pero debilitan d4 justo cuando preparas …e5. Respondes …d6.',
  ),
  12: l(
    'White develops and fights for central control, but commits the knight before the tension is resolved. You answer …Qe8, preparing …e5.',
    'Las blancas desarrollan y luchan por el control central, pero comprometen el caballo antes de resolverse la tensión. Respondes …Qe8, preparando …e5.',
  ),
  14: l(
    'White prepares b4 and queenside expansion, but spends a tempo on a slow wing plan. You answer …e5 and strike first.',
    'Las blancas preparan b4 y la expansión en el flanco de dama, pero gastan un tiempo en un plan de ala lento. Respondes …e5 y golpeas primero.',
  ),
  16: l(
    'White releases the tension and captures your breakthrough pawn, but opens the d-file and frees your pieces. You recapture …dxe5.',
    'Las blancas liberan la tensión y capturan tu peón de ruptura, pero abren la columna d y liberan tus piezas. Recapturas …dxe5.',
  ),
}

const DUTCH_SETUP: Lesson = {
  id: 'dutch-setup',
  category: 'systems',
  system: 'dutch',
  level: 1,
  side: 'b',
  title: l('Build the Dutch from move one', 'Construye la Holandesa desde la primera jugada'),
  intro: l(
    'The Dutch begins before development: f5 is the first decision, not an afterthought. Play the setup yourself against the main line and every anti-Dutch try you are likely to face.',
    'La Holandesa empieza antes del desarrollo: f5 es la primera decisión, no un añadido. Juega tú la estructura contra la línea principal y cada sistema anti-Holandesa que probablemente enfrentarás.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(DUTCH_MAIN),
          before: lastMoveOf(DUTCH_MAIN),
      text: l(
        'This is the Leningrad target: pawn f5, knight f6, bishop g7, king castled, pawn d6 and queen e8 preparing …e5. You concede king cover for central counterplay.',
        'Este es el objetivo Leningrado: peón f5, caballo f6, alfil g7, rey enrocado, peón d6 y dama e8 preparando …e5. Cedes cobertura del rey por contrajuego central.',
      ),
      arrows: [...arrows('plan', 'e7e5 e8h5'), ...arrows('key', 'g7b2')],
      marks: [...marks('key', 'e4'), ...marks('key', 'e5')],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: DUTCH_MAIN, notes: DUTCH_MAIN_NOTES, theirNotes: DUTCH_MAIN_THEIR_NOTES, text: l('Play the main Leningrad setup by hand from move one.', 'Juega la estructura principal Leningrado con tus manos desde la primera jugada.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: DUTCH_MAIN, notes: DUTCH_MAIN_NOTES, theirNotes: DUTCH_MAIN_THEIR_NOTES, text: l('Now rebuild the Leningrad main line from memory.', 'Ahora reconstruye la línea principal Leningrado de memoria.') },
    {
      kind: 'quiz',
      fen: after('d4 f5 c4'),
          before: lastMoveOf('d4 f5 c4'),
      text: l('Why play …Nf6 before choosing between …g6 and …e6?', '¿Por qué jugar …Cf6 antes de elegir entre …g6 y …e6?'),
      options: [
        l('It develops while controlling e4 and keeps both Dutch structures available', 'Desarrolla controlando e4 y mantiene disponibles ambas estructuras holandesas'),
        l('It commits Black to the Leningrad, since …g6 and …Bg7 must follow next', 'Compromete a las negras con el Leningrado, ya que …g6 y …Ag7 deben seguir'),
        l('It is mainly a defensive move, guarding h7 before White’s queen arrives', 'Es sobre todo una jugada defensiva que protege h7 antes de que llegue la dama blanca'),
      ],
      answer: 0,
      why: l(
        'The knight is useful in every Dutch: it reinforces e4 control and develops without committing the central pawns. Only after White shows a setup do you pick Leningrad or Stonewall.',
        'El caballo es útil en toda Holandesa: refuerza el control de e4 y desarrolla sin comprometer los peones centrales. Solo cuando las blancas muestran su estructura eliges Leningrado o Stonewall.',
      ),
      arrows: arrows('route', 'g8f6'),
      marks: marks('key', 'e4'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: DUTCH_BG5, notes: DUTCH_BG5_NOTES, theirNotes: DUTCH_BG5_THEIR_NOTES, text: l('White tries the Bg5 anti-Dutch. Follow the calm Leningrad answer.', 'Las blancas prueban el sistema anti-Holandesa con Ag5. Sigue la respuesta Leningrado tranquila.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: DUTCH_BG5, notes: DUTCH_BG5_NOTES, theirNotes: DUTCH_BG5_THEIR_NOTES, text: l('Recall the answer to Bg5 from move one.', 'Recuerda la respuesta a Ag5 desde la primera jugada.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: DUTCH_NC3, notes: DUTCH_NC3_NOTES, theirNotes: DUTCH_NC3_THEIR_NOTES, text: l('White chooses Nc3 and quick e4 ideas. Recall the firm …d5 answer.', 'Las blancas eligen Cc3 e ideas rápidas de e4. Recuerda la firme respuesta …d5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: DUTCH_STAUNTON, notes: DUTCH_STAUNTON_NOTES, theirNotes: DUTCH_STAUNTON_THEIR_NOTES, text: l('White gambits with e4. Recall the disciplined Staunton defence.', 'Las blancas gambitan con e4. Recuerda la defensa disciplinada del Staunton.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: DUTCH_NF3, notes: DUTCH_NF3_NOTES, theirNotes: DUTCH_NF3_THEIR_NOTES, text: l('White stays quiet with Nf3 and Bf4. Recall the normal Leningrad shell.', 'Las blancas se mantienen tranquilas con Cf3 y Af4. Recuerda la estructura normal Leningrado.') },
    {
      kind: 'concept',
      fen: after(DUTCH_MAIN),
          before: lastMoveOf(DUTCH_MAIN),
      text: l(
        'The move order is now concrete: f5 first, Nf6 second, then Leningrad development unless White’s anti-system demands …d5 or gambit discipline. Build first; attack only after the king is safe.',
        'El orden ya es concreto: primero f5, después Cf6 y luego desarrollo Leningrado salvo que el sistema anti-Holandesa exija …d5 o disciplina contra el gambito. Construye primero; ataca solo con el rey seguro.',
      ),
      arrows: [...arrows('plan', 'e7e5'), ...arrows('key', 'f5e4')],
      marks: [...marks('key', 'e4'), ...marks('weak', 'e6')],
    },
  ],
}

export const DUTCH: Lesson[] = [
  DUTCH_SETUP,
  {
    id: "dutch-1",
    category: 'systems',
    system: "dutch",
    level: 2,
    side: 'b',
    title: l("Dutch: the e4 challenge", "Holandesa: el desafío a e4"),
    intro: l(
      "The Dutch starts a fight for e4 on move one. Learn what f5 buys, what it weakens, and the difference between the Leningrad and Stonewall structures.",
      "La Holandesa empieza la lucha por e4 en la primera jugada. Aprende qué compra f5, qué debilita y la diferencia entre las estructuras Leningrado y Stonewall.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5"),
        text: l("f5 is a fighting move. Before White can build the dream centre with e4 and d4, Black puts a pawn on the e4 square’s throat.", "f5 es una jugada combativa. Antes de que las blancas construyan el centro soñado con e4 y d4, las negras ponen un peón sobre la garganta de e4."),
        arrows: [...arrows("key", "f5e4"), ...arrows("threat", "e2e4")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5"),
        text: l("Why play f5 instead of a normal developing move first?", "¿Por qué jugar f5 en vez de primero hacer una jugada normal de desarrollo?"),
        options: [
          l("To fight for e4 before White owns it", "Para luchar por e4 antes de que las blancas lo posean"),
          l("To prepare a quick kingside pawn storm", "Para preparar un rápido avance de peones en el flanco de rey"),
          l("To mirror d4 and claim equal space early", "Para responder simétricamente a d4 y ganar el mismo espacio"),
        ],
        answer: 0,
        why: l(
          "The Dutch uses the f-pawn as a central weapon: it prevents White from playing e4 comfortably. The price is that it develops no piece and loosens the king.",
          "La Holandesa usa el peón f como arma central: impide que las blancas jueguen e4 cómodamente. El precio es que no desarrolla ninguna pieza y afloja al rey.",
        ),
        arrows: [...arrows("key", "f5e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6"),
        text: l("The price appears at once: e6 is tender, and the diagonal toward your king has lost a defender. The Dutch is playable because you know this price and budget for it.", "El precio aparece de inmediato: e6 queda sensible y la diagonal hacia tu rey perdió un defensor. La Holandesa es jugable porque conoces ese precio y lo presupuestas."),
        arrows: [...arrows("threat", "d1h5 h5e8")],
        marks: [...marks("weak", "e6")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"),
        text: l("The Leningrad is a King’s Indian with f5 already played: bishop g7, castle, d6, knight f6. The dream is …e5, when Black grabs real central space.", "La Leningrado es una India de Rey con f5 ya jugado: alfil g7, enroque, d6, caballo f6. El sueño es …e5, cuando las negras conquistan espacio central real."),
        arrows: [...arrows("plan", "e7e5"), ...arrows("route", "f8g7")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"),
        text: l("The Leningrad shell is complete. Choose the queen move that prepares the central break without weakening your king again.", "La estructura Leningrado está completa. Elige la jugada de dama que prepara la ruptura central sin debilitar otra vez tu rey."),
        moves: uci(after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"), "Qe8"),
        why: l(
          "Qe8 supports …e5 while keeping the queen flexible; sometimes she later swings toward h5. You prepare the break with pieces before committing another pawn.",
          "De8 apoya …e5 manteniendo flexible a la dama; a veces luego se desplaza hacia h5. Preparas la ruptura con piezas antes de comprometer otro peón.",
        ),
        arrows: [...arrows("route", "d8e8 e8h5"), ...arrows("plan", "e7e5")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6"),
        text: l("The Stonewall builds a wall: c6, d5, e6 and f5. It controls e4 beautifully, but six light-square pawns can leave the c8 bishop bad and the dark squares airy.", "El Stonewall construye un muro: c6, d5, e6 y f5. Controla e4 magníficamente, pero seis peones en casillas claras pueden dejar mal al alfil de c8 y llenas de huecos las casillas oscuras."),
        arrows: [...arrows("key", "f5e4 d5e4")],
        marks: [...marks("key", "e4"), ...marks("weak", "e5"), ...marks("weak", "c8")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6"),
        text: l("What is the Stonewall bargain?", "¿Cuál es el trato del Stonewall?"),
        options: [
          l("A rock on e4 in exchange for a bad bishop and holes", "Una roca en e4 a cambio de un alfil malo y huecos"),
          l("Solid pawns that leave Black with no weak squares", "Peones sólidos que no dejan a las negras ninguna casilla débil"),
          l("An open f-file in exchange for a slightly weak e6 pawn", "Una columna f abierta a cambio de un peón e6 algo débil"),
        ],
        answer: 0,
        why: l(
          "The Stonewall gives Black a powerful e4 outpost and simple attacking plans. In exchange, the light-squared bishop is often bad and the dark squares need constant care.",
          "El Stonewall da a las negras un poderoso puesto en e4 y planes sencillos de ataque. A cambio, el alfil de casillas claras suele ser malo y las casillas oscuras necesitan cuidado constante.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "c8d7")],
        marks: [...marks("weak", "c8"), ...marks("weak", "e5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 e4 fxe4 Nc3"),
        text: l("White has offered the Staunton gambit. You have taken once; now choose the correct spirit of defence.", "Las blancas ofrecieron el gambito Staunton. Ya capturaste una vez; ahora elige el espíritu correcto de defensa."),
        moves: uci(after("d4 f5 e4 fxe4 Nc3"), "Nf6"),
        why: l(
          "Nf6 develops and fights back instead of clinging to the extra pawn. Against gambits, return material for development and central control before White’s initiative catches fire.",
          "Cf6 desarrolla y contraataca en vez de aferrarse al peón extra. Contra gambitos, devuelve material por desarrollo y control central antes de que la iniciativa blanca prenda fuego.",
        ),
        arrows: [...arrows("route", "g8f6"), ...arrows("plan", "d7d5")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: DUTCH_MAIN,
        theirNotes: DUTCH_MAIN_THEIR_NOTES,
        text: l('Rebuild the main Leningrad setup from move one until Qe8 prepares the break.', 'Reconstruye la estructura principal Leningrado desde la primera jugada hasta que De8 prepare la ruptura.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3'),
          before: lastMoveOf('d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3'),
        text: l('The Stonewall wall is finished. Occupy the square the whole structure was built around.', 'El muro Stonewall está terminado. Ocupa la casilla alrededor de la cual se construyó toda la estructura.'),
        moves: uci(after('d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3'), 'Ne4'),
        why: l(
          'Ne4 uses the outpost before White exchanges or undermines it. The knight also connects your queen and bishop with kingside attacking ideas.',
          'Ce4 usa el puesto avanzado antes de que las blancas lo cambien o lo socaven. El caballo también conecta dama y alfil con ideas de ataque en el flanco de rey.',
        ),
        arrows: arrows('key', 'f6e4'),
        marks: marks('key', 'e4'),
      },
    ],
  },
  {
    id: "dutch-2",
    category: 'systems',
    system: "dutch",
    level: 3,
    side: 'b',
    title: l("Dutch middlegame plans", "Planes de la Holandesa"),
    intro: l(
      "Both Dutch structures are attacking systems, but the attack must be built. Learn when to break with e5, how Stonewall pieces swing kingside, and what White is trying to trade away.",
      "Ambas estructuras holandesas son sistemas de ataque, pero el ataque debe construirse. Aprende cuándo romper con e5, cómo las piezas Stonewall giran al flanco de rey y qué intentan cambiar las blancas.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"),
        text: l("In the Leningrad, development comes first and the break second. Qe8 has prepared …e5; if you get it in safely, your bishop on g7 suddenly becomes a long-range piece.", "En la Leningrado, primero va el desarrollo y después la ruptura. De8 preparó …e5; si la logras con seguridad, tu alfil de g7 se convierte de repente en una pieza de largo alcance."),
        arrows: [...arrows("plan", "e7e5"), ...arrows("key", "g7b2")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"),
        text: l("The queen supports the centre and White has spent a move on the queenside. Strike now.", "La dama apoya el centro y las blancas gastaron una jugada en el flanco de dama. Golpea ahora."),
        moves: uci(after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"), "e5"),
        why: l(
          "e5 is the Leningrad payoff. Even if the pawn is exchanged, Black gains central influence, opens the long diagonal and frees the pieces for active play.",
          "e5 es la recompensa de la Leningrado. Incluso si el peón se cambia, las negras ganan influencia central, abren la gran diagonal y liberan sus piezas para juego activo.",
        ),
        arrows: [...arrows("key", "e7e5"), ...arrows("plan", "g7b2")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5"),
        text: l("After the exchange the centre is fluid. Do not mourn the pawn structure: the point is piece activity, pressure down the long diagonal and quick use of the e- and f-files.", "Tras el cambio el centro es fluido. No lamentes la estructura de peones: la clave es la actividad de piezas, la presión por la gran diagonal y el uso rápido de las columnas e y f."),
        arrows: [...arrows("plan", "g7b2 f8f2 a8e8")],
        marks: [...marks("key", "e5"), ...marks("weak", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5"),
        text: l("Why can Black accept a loose or isolated pawn after …e5?", "¿Por qué pueden aceptar las negras un peón suelto o aislado tras …e5?"),
        options: [
          l("Activity and open lines are immediate compensation", "La actividad y las líneas abiertas son compensación inmediata"),
          l("The isolated pawn will soon be traded off for free", "El peón aislado pronto se cambiará sin coste alguno"),
          l("White’s pieces are badly placed to attack any pawns", "Las piezas blancas están mal situadas para atacar peones"),
        ],
        answer: 0,
        why: l(
          "The Dutch is a dynamic opening. If Black’s pieces become active first, structural defects can wait; if the pieces are passive, those same defects become fatal.",
          "La Holandesa es una apertura dinámica. Si las piezas negras se activan primero, los defectos estructurales pueden esperar; si las piezas son pasivas, esos mismos defectos se vuelven fatales.",
        ),
        arrows: [...arrows("key", "g7b2 f8f2")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"),
        text: l("The Stonewall attack is built with pieces first: knight e4, knight d7, queen toward h6. Only when the defenders are tied down do the g- and h-pawns join.", "El ataque Stonewall se construye primero con piezas: caballo e4, caballo d7, dama hacia h6. Solo cuando las defensoras están atadas se suman los peones g y h."),
        arrows: [...arrows("route", "f6e4 b8d7 d8f6"), ...arrows("plan", "f6h6")],
        marks: [...marks("key", "e4"), ...marks("weak", "h2")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"),
        text: l("White retreated the knight and loosened the defence of h2. Bring your queen into the attack.", "Las blancas retiraron el caballo y aflojaron la defensa de h2. Lleva tu dama al ataque."),
        moves: uci(after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"), "Qh6"),
        why: l(
          "Qh6 hits h2 and connects with the bishop on d6. It is not mate yet, but every new attacker will force White into passive squares.",
          "Dh6 ataca h2 y conecta con el alfil de d6. Todavía no es mate, pero cada nueva atacante obligará a las blancas a casillas pasivas.",
        ),
        arrows: [...arrows("key", "f6h6"), ...arrows("threat", "h6h2 d6h2")],
        marks: [...marks("weak", "h2")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3"),
        text: l("Why does White so often try to exchange dark-squared bishops against the Stonewall?", "¿Por qué intentan tan a menudo las blancas cambiar los alfiles de casillas oscuras contra el Stonewall?"),
        options: [
          l("Without that bishop, Black’s dark squares become holes", "Sin ese alfil, las casillas oscuras negras se convierten en huecos"),
          l("The bishop trade opens the c-file for White’s rooks", "El cambio de alfiles abre la columna c para las torres blancas"),
          l("Trading minor pieces always favors the side with more space", "Cambiar piezas menores siempre favorece al bando con más espacio"),
        ],
        answer: 0,
        why: l(
          "The Stonewall pawns sit on light squares, so the dark-squared bishop is Black’s guardian. Trade it away and squares like e5, f4 and the king’s approach roads become Swiss cheese.",
          "Los peones Stonewall están en casillas claras, así que el alfil de casillas oscuras es el guardián negro. Si se cambia, casillas como e5, f4 y los caminos hacia el rey se convierten en queso suizo.",
        ),
        arrows: [...arrows("threat", "c1a3 a3d6")],
        marks: [...marks("weak", "e5"), ...marks("weak", "f4")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: DUTCH_LENINGRAD_BREAK,
        theirNotes: DUTCH_BREAK_THEIR_NOTES,
        text: l('Recall the Leningrad route from move one through the …e5 break and the recapture.', 'Recuerda la ruta Leningrado desde la primera jugada a través de la ruptura …e5 y la recaptura.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5 Qc2'),
          before: lastMoveOf('d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5 Qc2'),
        text: l('The centre has opened and both sides are racing for activity. Develop with pressure.', 'El centro se abrió y ambos bandos compiten por actividad. Desarrolla con presión.'),
        moves: uci(after('d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5 Qc2'), 'Nc6'),
        why: l(
          'Nc6 develops toward d4 and e5 while keeping the long diagonal alive. In the Leningrad, piece activity matters more than cosmetic pawn structure.',
          'Cc6 desarrolla hacia d4 y e5 manteniendo viva la gran diagonal. En la Leningrado, la actividad de las piezas importa más que la estética de los peones.',
        ),
        arrows: [...arrows('key', 'b8c6'), ...arrows('plan', 'g7b2 f8f2')],
        marks: marks('key', 'd4'),
      },
    ],
  },
  {
    id: "dutch-3",
    category: 'systems',
    system: "dutch",
    level: 4,
    side: 'b',
    title: l("Dutch traps and dangers", "Trampas y peligros holandeses"),
    intro: l(
      "The same pawn that controls e4 exposes your king. Learn how to survive the gambits, punish careless centres and use the Stonewall pawn break.",
      "El mismo peón que controla e4 expone a tu rey. Aprende a sobrevivir a los gambitos, castigar centros descuidados y usar la ruptura de peones del Stonewall.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("Anti-Dutch systems attack the move f5 itself: Staunton gambit, Bg5 ideas, g4 and h4. The answer is rarely greed; it is fast development and central counterplay.", "Los sistemas anti-Holandesa atacan la propia jugada f5: gambito Staunton, ideas con Ag5, g4 y h4. La respuesta rara vez es avaricia; es desarrollo rápido y contrajuego central."),
        arrows: [...arrows("threat", "f3e4 c1g5 g2g4")],
        marks: [...marks("weak", "e4"), ...marks("weak", "f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("White offers a second pawn with f3. Do not cling to the booty: choose the move that gives it back for the centre.", "Las blancas ofrecen un segundo peón con f3. No te aferres al botín: elige la jugada que lo devuelve a cambio del centro."),
        moves: uci(after("d4 f5 e4 fxe4 Nc3 Nf6 f3"), "d5"),
        why: l(
          "d5 returns material for a solid centre and rapid development. White’s open lines lose their fuel, while Black keeps the healthier king and easier game.",
          "d5 devuelve material por un centro sólido y desarrollo rápido. Las líneas abiertas blancas pierden combustible, mientras las negras conservan el rey más sano y la partida más fácil.",
        ),
        arrows: [...arrows("key", "d7d5"), ...arrows("plan", "c8f5 g8f6")],
        marks: [...marks("key", "d5")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("Why is greed dangerous in the Staunton gambit?", "¿Por qué es peligrosa la avaricia en el gambito Staunton?"),
        options: [
          l("Every capture gives White time and open lines", "Cada captura da a las blancas tiempo y líneas abiertas"),
          l("Extra pawns cannot be converted in the endgame", "Los peones de más no se pueden convertir en el final"),
          l("White always regains the pawns, so Black gains nothing", "Las blancas siempre recuperan los peones, así que las negras no ganan nada"),
        ],
        answer: 0,
        why: l(
          "A gambit is a trade: material for speed. If Black spends more moves grabbing pawns, White develops first and the exposed king becomes a target.",
          "Un gambito es un intercambio: material por velocidad. Si las negras gastan más jugadas capturando peones, las blancas se desarrollan primero y el rey expuesto se convierte en objetivo.",
        ),
        arrows: [...arrows("threat", "f3e4 d1h5"), ...arrows("plan", "d7d5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 g4"),
        text: l("White tries the immediate g4 hack against your pawn. Answer accurately, then resist the urge to cling to material.", "Las blancas intentan el golpe inmediato g4 contra tu peón. Responde con precisión y luego resiste el impulso de aferrarte al material."),
        moves: uci(after("d4 f5 g4"), "fxg4 h3 d5"),
        why: l(
          "Taking once is fine; trying to keep everything is not. After h3, d5 plants a centre and opens lines for development instead of defending a loose extra pawn forever.",
          "Capturar una vez está bien; intentar conservarlo todo no. Tras h3, d5 planta un centro y abre líneas para el desarrollo en vez de defender para siempre un peón extra suelto.",
        ),
        arrows: [...arrows("key", "f5g4 d7d5"), ...arrows("plan", "c8f5 g8f6")],
        marks: [...marks("key", "d5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 c4 g6 Nc3 Bg7 e4"),
        text: l("White copies the ideal centre before finishing development. Exploit the overloaded centre.", "Las blancas copian el centro ideal antes de terminar el desarrollo. Aprovecha el centro sobrecargado."),
        moves: uci(after("d4 f5 Nf3 Nf6 c4 g6 Nc3 Bg7 e4"), "Nxe4"),
        why: l(
          "Nxe4 is the direct punishment. e4 is attacked by both knight and f-pawn while only one knight defends it, so Black wins the central battle and keeps active play.",
          "Cxe4 es el castigo directo. e4 está atacado por el caballo y el peón f mientras solo un caballo lo defiende, así que las negras ganan la batalla central y mantienen juego activo.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("threat", "g7b2")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1 Qh6 Nf3 g5 h3"),
        text: l("White created a hook with h3 while your attackers are already in place. Smash the defensive wall.", "Las blancas crearon un gancho con h3 mientras tus atacantes ya están colocados. Rompe el muro defensivo."),
        moves: uci(after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1 Qh6 Nf3 g5 h3"), "g4 hxg4 fxg4"),
        why: l(
          "g4 uses the h3 pawn as a hook. If White takes, fxg4 opens the f-file and drags more defenders away, exactly what the Stonewall attack wants.",
          "g4 usa el peón h3 como gancho. Si las blancas capturan, fxg4 abre la columna f y arrastra defensores, exactamente lo que busca el ataque Stonewall.",
        ),
        arrows: [...arrows("plan", "g5g4 f5g4"), ...arrows("key", "f8f1")],
        marks: [...marks("weak", "h3"), ...marks("weak", "h2")],
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'b',
        mode: 'recall',
        line: DUTCH_STAUNTON,
        theirNotes: DUTCH_STAUNTON_THEIR_NOTES,
        text: l('Recall the Staunton defence from move one: take once, develop, then return the pawn with …d5.', 'Recuerda la defensa Staunton desde la primera jugada: toma una vez, desarrolla y devuelve el peón con …d5.'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 f5 c4 Nf6 Nc3 g6 e4'),
          before: lastMoveOf('d4 f5 c4 Nf6 Nc3 g6 e4'),
        text: l('White grabbed the dream centre before developing. Show why f5 and Nf6 were watching e4.', 'Las blancas tomaron el centro soñado antes de desarrollarse. Muestra por qué f5 y Cf6 vigilaban e4.'),
        moves: uci(after('d4 f5 c4 Nf6 Nc3 g6 e4'), 'Nxe4 Nxe4 fxe4'),
        why: l(
          'Both the knight and the f-pawn attack e4 while only one knight defends it. Black trades knights and wins the central pawn.',
          'Tanto el caballo como el peón f atacan e4 mientras solo un caballo lo defiende. Las negras cambian caballos y ganan el peón central.',
        ),
        arrows: [...arrows('key', 'f6e4 f5e4'), ...arrows('threat', 'g7b2')],
        marks: marks('weak', 'e4'),
      },
    ],
  },
]
