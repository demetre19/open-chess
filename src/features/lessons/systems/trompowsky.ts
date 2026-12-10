import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Chess.com and Hindsight Trompowsky guides for the main structures;
// Kryakvin/Hodgson-style Trompowsky coverage for the f3 centre, doubled-pawn plans and b2 tactics.
// All teaching text is original.

export const TROMPOWSKY_INFO: SystemInfo = {
  id: 'trompowsky',
  side: 'w',
  family: 'white-d4',
  name: { en: 'Trompowsky Attack', es: 'Ataque Trompowsky' },
  tagline: { en: 'Question f6, damage the structure, then build with f3 and e4', es: 'Interroga f6, daña la estructura y construye con f3 y e4' },
}

const NE4 = after('d4 Nf6 Bg5 Ne4')
const NE4_LAST = lastMoveOf('d4 Nf6 Bg5 Ne4')
const F3_POINT = after('d4 Nf6 Bg5 Ne4 Bf4 d5 f3')
const F3_POINT_LAST = lastMoveOf('d4 Nf6 Bg5 Ne4 Bf4 d5 f3')
const DAMAGE = after('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3')
const DAMAGE_LAST = lastMoveOf('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3')
const C4_STRIKE = after('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 Bf5')
const C4_STRIKE_LAST = lastMoveOf('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 Bf5')
const STRUCTURE_PLAN = after('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 Bf5 c4 e6 Nc3')
const STRUCTURE_PLAN_LAST = lastMoveOf('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 Bf5 c4 e6 Nc3')
const E6_PIN = after('d4 Nf6 Bg5 e6')
const E6_PIN_LAST = lastMoveOf('d4 Nf6 Bg5 e6')
const PIN_CENTER = after('d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3')
const PIN_CENTER_LAST = lastMoveOf('d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3')
const PIN_GREED = after('d4 Nf6 Bg5 e6 e4 Nxe4')
const PIN_GREED_LAST = lastMoveOf('d4 Nf6 Bg5 e6 e4 Nxe4')
const B2_QUESTION = after('d4 Nf6 Bg5 c5 d5 Qb6 Nc3')
const B2_QUESTION_LAST = lastMoveOf('d4 Nf6 Bg5 c5 d5 Qb6 Nc3')
const POISONED_B2 = after('d4 Nf6 Bg5 c5 d5 Qb6 Nc3 Qxb2')
const POISONED_B2_LAST = lastMoveOf('d4 Nf6 Bg5 c5 d5 Qb6 Nc3 Qxb2')
const NXC3_GREED = after('d4 Nf6 Bg5 Ne4 Bf4 c5 Nc3 Nxc3 bxc3')
const NXC3_GREED_LAST = lastMoveOf('d4 Nf6 Bg5 Ne4 Bf4 c5 Nc3 Nxc3 bxc3')
const QUEEN_GREED = after('d4 Nf6 Bg5 Ne4 Bf4 c5 Nc3 Nxc3 bxc3 Qa5 e3 Qxc3+')
const QUEEN_GREED_LAST = lastMoveOf('d4 Nf6 Bg5 Ne4 Bf4 c5 Nc3 Nxc3 bxc3 Qa5 e3 Qxc3+')
const E5_BLUNDER = after('d4 Nf6 Bg5 Ne4 Bf4 d5 f3 Nf6 e3 e5')
const E5_BLUNDER_LAST = lastMoveOf('d4 Nf6 Bg5 Ne4 Bf4 d5 f3 Nf6 e3 e5')
const CASTLE_INTO_IT = after('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 e6 c4 Bb4+ Nc3 O-O')
const CASTLE_INTO_IT_LAST = lastMoveOf('d4 Nf6 Bg5 d5 Bxf6 gxf6 e3 e6 c4 Bb4+ Nc3 O-O')

const START = after('')
const START_LAST = lastMoveOf('')
const T_MAIN = 'd4 Nf6 Bg5 Ne4 Bf4 d5 f3 Nf6 e3'
const T_MAIN_NOTES = {
  0: l('Claim central space first. d4 also clears c1, so the dark-squared bishop can ask its question immediately.', 'Ocupa primero el centro. d4 también despeja c1, así que el alfil de casillas negras puede hacer su pregunta de inmediato.'),
  2: l('Attack the knight before developing normally. Black must decide at once whether to allow doubled pawns, retreat, or chase your bishop.', 'Ataca el caballo antes de desarrollar normalmente. Las negras deben decidir ya si permiten peones doblados, retroceden o persiguen tu alfil.'),
  4: l('Slide to f4, not back home. The bishop stays active, watches e5 and keeps the option of returning to g5 after Black weakens the pin.', 'Retira a f4, no a casa. El alfil sigue activo, vigila e5 y conserva la opción de volver a g5 cuando las negras debiliten la clavada.'),
  6: l('Kick the knight with f3. You are not just moving a pawn: you win back the tempo Black tried to steal with …Ne4 and prepare e4.', 'Expulsa al caballo con f3. No solo mueves un peón: recuperas el tiempo que las negras intentaron robar con …Ce4 y preparas e4.'),
  8: l('Support d4 and open the light-squared bishop. The centre looks modest, but f3 plus e3 means e4 is now a real plan.', 'Apoya d4 y abre el alfil de casillas blancas. El centro parece modesto, pero f3 más e3 convierte e4 en un plan real.'),
}
const T_MAIN_THEIR_NOTES = {
  1: l('Black develops toward the centre and prevents e4, but puts the knight exactly where your bishop can question it.', 'Las negras desarrollan hacia el centro e impiden e4, pero colocan el caballo justo donde tu alfil puede interrogarlo.'),
  3: l('Black attacks your bishop and occupies e4. The cost is moving the same knight twice before development is complete.', 'Las negras atacan tu alfil y ocupan e4. El coste es mover dos veces el mismo caballo antes de completar el desarrollo.'),
  5: l('Black claims d5 and gives the knight a retreat square, but fixes a central target for your e4 break.', 'Las negras toman d5 y dan al caballo una retirada, pero fijan un objetivo central para tu ruptura e4.'),
  7: l('The knight retreats to f6. Black has a solid centre, but you have gained time to prepare e4.', 'El caballo retrocede a f6. Las negras tienen un centro sólido, pero tú ganaste tiempo para preparar e4.'),
}
const T_D5 = 'd4 Nf6 Bg5 d5 Bxf6 gxf6 e3'
const T_D5_NOTES = {
  0: l('Start with d4. The Trompowsky still begins by claiming the centre.', 'Empieza con d4. El Trompowsky sigue empezando por ocupar el centro.'),
  2: l('Bg5 puts the question before Black is ready for it. …d5 ignores the attack, so now the exchange is real.', 'Ag5 plantea la pregunta antes de que las negras estén listas. …d5 ignora el ataque, así que ahora el cambio es real.'),
  4: l('Take on f6. You give up the bishop pair, but the doubled f-pawns are a permanent target and Black’s king cover is less flexible.', 'Toma en f6. Entregas la pareja de alfiles, pero los peones f doblados son un objetivo permanente y la cobertura del rey pierde flexibilidad.'),
  6: l('Stay solid with e3. The damage will not run away; first protect d4, then use c4 to attack the fixed d5 point.', 'Mantén solidez con e3. El daño no huirá; primero protege d4 y luego usa c4 para atacar el punto fijo d5.'),
}
const T_D5_THEIR_NOTES = {
  1: l('Black develops and stops e4, but accepts that the knight can become a structural target.', 'Las negras desarrollan e impiden e4, pero aceptan que el caballo pueda convertirse en objetivo estructural.'),
  3: l('Black occupies the centre and ignores your threat. In return Black hopes the bishop pair and central mass will matter more than the damage.', 'Las negras ocupan el centro e ignoran tu amenaza. A cambio esperan que la pareja de alfiles y la masa central importen más que el daño.'),
  5: l('Black recaptures toward the centre with the g-pawn. The pawn controls e5, but the f-file structure and the king shelter are weakened.', 'Las negras recapturan hacia el centro con el peón g. El peón controla e5, pero la estructura de la columna f y la cobertura del rey quedan debilitadas.'),
}
const T_G6 = 'd4 Nf6 Bg5 g6 Bxf6 exf6 e3'
const T_G6_NOTES = {
  0: l('The same central claim. Do not change the first move just because Black may fianchetto.', 'La misma toma del centro. No cambies la primera jugada solo porque las negras puedan fianchettar.'),
  2: l('Bg5 is still the point. Black’s …g6 says the structure is less important than completing the fianchetto.', 'Ag5 sigue siendo la clave. El …g6 negro dice que la estructura importa menos que completar el fianchetto.'),
  4: l('Take immediately. Because the e-pawn must recapture, Black gets doubled f-pawns before the fianchetto bishop even reaches g7.', 'Toma de inmediato. Como el peón e debe recapturar, las negras quedan con peones f doblados antes incluso de que el alfil llegue a g7.'),
  6: l('Consolidate with e3. Against the damaged structure you want a stable centre, quick development and later c4 pressure.', 'Consolida con e3. Contra la estructura dañada quieres un centro estable, desarrollo rápido y presión posterior con c4.'),
}
const T_G6_THEIR_NOTES = {
  1: l('Black develops the knight and keeps the position flexible, but does not yet reveal how the centre will be built.', 'Las negras desarrollan el caballo y mantienen flexible la posición, pero aún no revelan cómo construirán el centro.'),
  3: l('Black prepares the fianchetto and ignores the attack on f6. The dark squares around the king gain a guardian, but the knight is abandoned.', 'Las negras preparan el fianchetto e ignoran el ataque a f6. Las casillas negras del rey ganan un guardián, pero el caballo queda abandonado.'),
  5: l('The e-pawn recaptures because the bishop cannot. Black keeps central influence, but the doubled f-pawns are fixed before development begins.', 'El peón e recaptura porque el alfil no puede. Las negras conservan influencia central, pero los peones f doblados quedan fijados antes del desarrollo.'),
}
const T_DAMAGE_QUIZ = after('d4 Nf6 Bg5 d5')
const T_DAMAGE_QUIZ_LAST = lastMoveOf('d4 Nf6 Bg5 d5')

const TROMPOWSKY_SETUP: Lesson = {
  id: 'trompowsky-setup',
  category: 'systems',
  system: 'trompowsky',
  level: 1,
  side: 'w',
  title: l('Build the Trompowsky from move one', 'Construye el Trompowsky desde la primera jugada'),
  intro: l(
    'Do not memorise a bishop move — learn the question it asks. Play the main …Ne4 line by hand, then repeat the structural branches after …d5 and …g6.',
    'No memorices una jugada de alfil: aprende la pregunta que hace. Juega la línea principal de …Ce4 con tus manos y repite las ramas estructurales tras …d5 y …g6.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(T_MAIN),
          before: lastMoveOf(T_MAIN),
      text: l(
        'This is the main Trompowsky bargain. Black chased your bishop with …Ne4, but f3 kicked the knight back and e3 prepared the e4 break. You lost time with the bishop; Black lost time with the knight. Now build it yourself.',
        'Este es el trueque principal del Trompowsky. Las negras persiguieron tu alfil con …Ce4, pero f3 expulsó al caballo y e3 preparó la ruptura e4. Tú perdiste tiempo con el alfil; las negras lo perdieron con el caballo. Ahora constrúyelo tú.',
      ),
      arrows: [...arrows('route', 'c1g5 g5f4'), ...arrows('plan', 'e3e4')],
      marks: [marks('key', 'e4')[0], marks('key', 'd4')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: T_MAIN, notes: T_MAIN_NOTES, theirNotes: T_MAIN_THEIR_NOTES, text: l('Play the main …Ne4 line — follow the arrows and the reasons.', 'Juega la línea principal de …Ce4: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: T_MAIN, notes: T_MAIN_NOTES, theirNotes: T_MAIN_THEIR_NOTES, text: l('Now from memory. Same question, same tempo fight, no arrows.', 'Ahora de memoria. La misma pregunta, la misma lucha de tiempos, sin flechas.') },
    {
      kind: 'quiz',
      fen: NE4,
          before: NE4_LAST,
      text: l('Black attacks your bishop with …Ne4. Why is Bf4 the right retreat?', 'Las negras atacan tu alfil con …Ce4. ¿Por qué Af4 es la retirada correcta?'),
      options: [
        l('It keeps the bishop active, watches e5, and allows f3 to win the tempo back', 'Mantiene activo el alfil, vigila e5 y permite que f3 recupere el tiempo'),
        l('It defends the d4 pawn directly, so White never has to worry about the centre', 'Defiende directamente el peón d4, así que las blancas nunca deben preocuparse por el centro'),
        l('It prepares to capture the e4 knight before Black can support it', 'Prepara capturar el caballo de e4 antes de que las negras puedan apoyarlo'),
      ],
      answer: 0,
      why: l(
        'Bf4 gives ground without giving up activity. The bishop controls e5, can return to g5 in some lines, and most importantly f3 next asks Black whether the knight adventure was worth two moves.',
        'Af4 cede espacio sin entregar actividad. El alfil controla e5, puede volver a g5 en algunas líneas y, sobre todo, f3 pregunta luego si la aventura del caballo valió dos jugadas.',
      ),
      arrows: [...arrows('route', 'g5f4'), ...arrows('plan', 'f2f3')],
      marks: marks('key', 'e5'),
    },
    {
      kind: 'quiz',
      fen: T_DAMAGE_QUIZ,
          before: T_DAMAGE_QUIZ_LAST,
      text: l('Black ignores the attack with …d5. Why is Bxf6 a real Trompowsky idea rather than a mindless trade?', 'Las negras ignoran el ataque con …d5. ¿Por qué Axf6 es una idea real del Trompowsky y no un cambio automático?'),
      options: [
        l('The knight was trapped, so White simply wins a piece', 'El caballo estaba atrapado, así que las blancas ganan una pieza'),
        l('White trades bishop for knight only because the doubled f-pawns and weakened king cover are lasting damage', 'Las blancas cambian alfil por caballo solo porque los peones f doblados y la cobertura dañada del rey son daños duraderos'),
        l('White must trade before Black plays …h6 and traps the bishop', 'Las blancas deben cambiar antes de que las negras jueguen …h6 y atrapen al alfil'),
      ],
      answer: 1,
      why: l(
        'The bishop pair is a real price, so the capture needs a real reward. Here the reward is structural: doubled f-pawns, less flexible king shelter, and a fixed central structure you can later hit with c4.',
        'La pareja de alfiles es un precio real, así que la captura necesita una recompensa real. Aquí la recompensa es estructural: peones f doblados, cobertura menos flexible y un centro fijo que luego puedes golpear con c4.',
      ),
      arrows: arrows('key', 'g5f6 c2c4'),
      marks: [marks('weak', 'f6')[0], marks('key', 'd5')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: T_D5, notes: T_D5_NOTES, theirNotes: T_D5_THEIR_NOTES, text: l('Black ignores you with …d5. Follow the arrows and inflict the structural damage.', 'Las negras te ignoran con …d5. Sigue las flechas e inflige el daño estructural.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: T_D5, notes: T_D5_NOTES, theirNotes: T_D5_THEIR_NOTES, text: l('The …d5 structural branch from memory.', 'La rama estructural de …d5 de memoria.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: T_G6, notes: T_G6_NOTES, theirNotes: T_G6_THEIR_NOTES, text: l('Black prepares a fianchetto with …g6. Follow the arrows: take before the structure escapes.', 'Las negras preparan el fianchetto con …g6. Sigue las flechas: toma antes de que escape la estructura.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: T_G6, notes: T_G6_NOTES, theirNotes: T_G6_THEIR_NOTES, text: l('The …g6 structural branch from memory.', 'La rama estructural de …g6 de memoria.') },
    {
      kind: 'concept',
      fen: DAMAGE,
          before: DAMAGE_LAST,
      text: l(
        'You have now built the three basic shapes: chase and kick after …Ne4, structural damage after …d5, and structural damage before the fianchetto after …g6. The common thread is not “take everything” — it is making Black pay a concrete price for every answer.',
        'Ya construiste las tres formas básicas: perseguir y expulsar tras …Ce4, daño estructural tras …d5 y daño estructural antes del fianchetto tras …g6. El hilo común no es “cambia todo”: es hacer que las negras paguen un precio concreto por cada respuesta.',
      ),
      marks: [marks('weak', 'f6')[0], marks('key', 'd4')[0], marks('key', 'e4')[0]],
      arrows: arrows('plan', 'c2c4 e3e4'),
    },
  ],
}

export const TROMPOWSKY: Lesson[] = [
  TROMPOWSKY_SETUP,
  {
    id: 'trompowsky-1',
    category: 'systems',
    system: 'trompowsky',
    level: 2,
    side: 'w',
    title: l('Trompowsky plans: centre and structure', 'Planes del Trompowsky: centro y estructura'),
    intro: l(
      'The opening question is only the start. Learn when to build f3–e4, how c4 attacks damaged pawn structures, why the pin after …e6 matters, and why b2 is the price of the bishop sortie.',
      'La pregunta inicial solo es el comienzo. Aprende cuándo construir f3–e4, cómo c4 ataca las estructuras dañadas, por qué importa la clavada tras …e6 y por qué b2 es el precio de la salida del alfil.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(T_MAIN),
          before: lastMoveOf(T_MAIN),
        text: l(
          'f3 plus e3 is not a pretty shape, but it has a point: e4. The f-pawn supports the break, while the d4 pawn keeps a second central foothold. Do not rush e4 into a tactic; prepare it and make Black worry about it.',
          'f3 más e3 no es una forma bonita, pero tiene sentido: e4. El peón f apoya la ruptura, mientras el peón d4 conserva un segundo punto central. No lances e4 hacia una táctica; prepáralo y haz que las negras se preocupen.',
        ),
        arrows: [...arrows('plan', 'e3e4'), ...arrows('key', 'f3e4')],
        marks: [marks('key', 'e4')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'concept',
        fen: STRUCTURE_PLAN,
          before: STRUCTURE_PLAN_LAST,
        text: l(
          'After Bxf6 and …gxf6, the structure is fixed. c4 is the natural crowbar: it attacks d5 before Black can organise …c6, and every exchange leaves the damaged f-pawns in a more open position.',
          'Tras Axf6 y …gxf6, la estructura queda fija. c4 es la palanca natural: ataca d5 antes de que las negras organicen …c6, y cada cambio deja los peones f dañados en una posición más abierta.',
        ),
        arrows: [...arrows('plan', 'c4d5'), ...arrows('key', 'c3d5')],
        marks: [marks('key', 'd5')[0], marks('weak', 'f6')[0]],
      },
      {
        kind: 'puzzle',
        fen: C4_STRIKE,
          before: C4_STRIKE_LAST,
        text: l('Black developed the bishop and trusted the damaged structure. Strike the fixed centre now.', 'Las negras desarrollaron el alfil y confiaron en la estructura dañada. Golpea ahora el centro fijo.'),
        moves: uci(C4_STRIKE, 'c4'),
        why: l(
          'c4! is the point of the whole exchange on f6. You are not grabbing a pawn; you are questioning d5 while Black’s bishops are still uncoordinated. The structural damage only matters if you attack it.',
          '¡c4! es la clave de todo el cambio en f6. No vas a ganar un peón; interrogas d5 mientras los alfiles negros aún no se coordinan. El daño estructural solo importa si lo atacas.',
        ),
        arrows: arrows('key', 'c2c4 c4d5'),
        marks: [marks('key', 'd5')[0], marks('weak', 'f6')[0]],
      },
      {
        kind: 'concept',
        fen: E6_PIN,
          before: E6_PIN_LAST,
        text: l(
          'When Black plays …e6, the e7 square becomes empty. Now the bishop on g5 pins the f6 knight to the queen on d8. It is not an absolute pin on the king, but it is a powerful tactical leash.',
          'Cuando las negras juegan …e6, la casilla e7 queda vacía. Ahora el alfil de g5 clava el caballo de f6 contra la dama de d8. No es una clavada absoluta al rey, pero sí una correa táctica poderosa.',
        ),
        arrows: [...arrows('threat', 'g5f6 f6d8'), ...arrows('plan', 'e2e4')],
        marks: [marks('key', 'f6')[0], marks('weak', 'd8')[0]],
      },
      {
        kind: 'puzzle',
        fen: E6_PIN,
          before: E6_PIN_LAST,
        text: l('Black’s e-pawn has left e7, so the knight is pinned to the queen. Take the centre.', 'El peón e negro dejó e7, así que el caballo está clavado contra la dama. Toma el centro.'),
        moves: uci(E6_PIN, 'e4'),
        why: l(
          'e4! exploits the pin immediately. The knight attacks the pawn in theory, but capturing it drags Black into the queen-for-piece trap you will see in the tactics level.',
          '¡e4! aprovecha la clavada de inmediato. El caballo ataca el peón en teoría, pero capturarlo arrastra a las negras a la trampa de dama por piezas que verás en el nivel táctico.',
        ),
        arrows: [...arrows('key', 'e2e4'), ...arrows('threat', 'g5f6')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'concept',
        fen: PIN_CENTER,
          before: PIN_CENTER_LAST,
        text: l(
          'Black can avoid doubled pawns by recapturing with the queen. That is not a disaster for you: e4 gave central space, and Nc3 develops while Black’s queen may become a target after e5 or d5.',
          'Las negras pueden evitar los peones doblados recapturando con la dama. Eso no es un desastre para ti: e4 dio espacio central, y Cc3 desarrolla mientras la dama negra puede volverse objetivo tras e5 o d5.',
        ),
        arrows: [...arrows('plan', 'e4e5 d4d5'), ...arrows('key', 'b1c3')],
        marks: [marks('key', 'e4')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'concept',
        fen: B2_QUESTION,
          before: B2_QUESTION_LAST,
        text: l(
          'The Trompowsky bishop leaves c1, so b2 loses its natural defender. Black’s …c5 and …Qb6 are not random attacks: they ask whether you will defend the pawn or sell it for development and a broad centre.',
          'El alfil Trompowsky deja c1, así que b2 pierde a su defensor natural. …c5 y …Db6 no son ataques aleatorios: preguntan si defenderás el peón o lo venderás por desarrollo y un centro amplio.',
        ),
        arrows: [...arrows('threat', 'b6b2'), ...arrows('plan', 'e2e4 f2f4')],
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'concept',
        fen: F3_POINT,
          before: F3_POINT_LAST,
        text: l(
          'Remember the cost of f3: the g1 knight can no longer use its favourite square. Often it must come to e2 or h3. Play f3 because it wins a tempo and supports e4 — never because it is automatic.',
          'Recuerda el coste de f3: el caballo de g1 ya no puede usar su casilla favorita. A menudo debe salir a e2 o h3. Juega f3 porque gana un tiempo y apoya e4, nunca por automatismo.',
        ),
        arrows: [...arrows('route', 'g1e2 g1h3'), ...arrows('plan', 'e3e4')],
        marks: marks('key', 'f3'),
      },
    ],
  },
  {
    id: 'trompowsky-2',
    category: 'systems',
    system: 'trompowsky',
    level: 3,
    side: 'w',
    title: l('Trompowsky traps: greed and loose kings', 'Trampas del Trompowsky: codicia y reyes sueltos'),
    intro: l(
      'Trompowsky tactics appear when Black grabs material too early, opens the centre before developing, or castles behind damaged pawns. Learn the triggers and the exact punishments.',
      'Las tácticas del Trompowsky aparecen cuando las negras toman material demasiado pronto, abren el centro sin desarrollar o enrocan tras peones dañados. Aprende los detonantes y los castigos exactos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NXC3_GREED,
          before: NXC3_GREED_LAST,
        text: l(
          '…Nxc3 looks clever because it doubles your c-pawns. Look deeper: bxc3 opens the b-file, reinforces the centre, and Black has spent three knight moves to exchange one developed piece.',
          '…Cxc3 parece ingeniosa porque dobla tus peones c. Mira más hondo: bxc3 abre la columna b, refuerza el centro, y las negras gastaron tres jugadas de caballo para cambiar una pieza desarrollada.',
        ),
        arrows: [...arrows('key', 'b2c3'), ...arrows('plan', 'e2e4 a1b1')],
        marks: [marks('key', 'c3')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'puzzle',
        fen: QUEEN_GREED,
          before: QUEEN_GREED_LAST,
        text: l('Black’s queen grabbed c3 with check. Block it in the way that attacks the queen, then keep hunting.', 'La dama negra tomó c3 con jaque. Bloquéalo de la manera que ataca a la dama y sigue la caza.'),
        moves: uci(QUEEN_GREED, 'Qd2 Qxa1 Qd1'),
        why: l(
          'Qd2! blocks and attacks at once. If the queen greedily eats the a1 rook, Qd1! attacks it again and Black must choose between a losing queen trade or more time wasted. The c-pawn was bait for development.',
          '¡Dd2! bloquea y ataca a la vez. Si la dama codiciosa come la torre de a1, ¡Dd1! la ataca otra vez y las negras deben elegir entre un cambio de damas perdedor o perder más tiempo. El peón c era un cebo de desarrollo.',
        ),
        arrows: [...arrows('key', 'd1d2 c3a1 d2d1'), ...arrows('threat', 'd1a1')],
        marks: marks('weak', 'c3 a1'),
      },
      {
        kind: 'concept',
        fen: E5_BLUNDER,
          before: E5_BLUNDER_LAST,
        text: l(
          'After f3 and e3, Black often wants the freeing …e5 break. Here it is premature: the bishop on f4 already controls e5, and Black’s king is still in the centre. A central break must be prepared, not wished into existence.',
          'Tras f3 y e3, las negras suelen desear la ruptura liberadora …e5. Aquí es prematura: el alfil de f4 ya controla e5 y el rey negro sigue en el centro. Una ruptura central debe prepararse, no desearla.',
        ),
        arrows: [...arrows('threat', 'f4e5'), ...arrows('plan', 'e3e4')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: E5_BLUNDER,
          before: E5_BLUNDER_LAST,
        text: l('Black just opened the centre too early with …e5. Collect the central pawn.', 'Las negras acaban de abrir el centro demasiado pronto con …e5. Recoge el peón central.'),
        moves: uci(E5_BLUNDER, 'Bxe5'),
        why: l(
          'Bxe5! simply wins the pawn because nothing on e5 can take back. This is why Bf4 was the active retreat: the bishop did not hide from …Ne4; it moved to the exact diagonal that punishes careless central breaks.',
          '¡Axe5! gana simplemente el peón porque nada puede recapturar en e5. Por eso Af4 era la retirada activa: el alfil no se escondió de …Ce4; se movió a la diagonal exacta que castiga rupturas centrales descuidadas.',
        ),
        arrows: arrows('key', 'f4e5'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: CASTLE_INTO_IT,
          before: CASTLE_INTO_IT_LAST,
        text: l(
          'Doubled f-pawns are not just endgame weaknesses. If Black castles behind them, the king shelter is already cracked. Your queen can use h5 before Black’s pieces reorganise.',
          'Los peones f doblados no son solo debilidades de final. Si las negras enrocan detrás de ellos, la cobertura del rey ya está agrietada. Tu dama puede usar h5 antes de que las piezas negras se organicen.',
        ),
        arrows: [...arrows('route', 'd1h5'), ...arrows('threat', 'h5f7')],
        marks: [marks('weak', 'f6')[0], marks('weak', 'f7')[0]],
      },
      {
        kind: 'puzzle',
        fen: CASTLE_INTO_IT,
          before: CASTLE_INTO_IT_LAST,
        text: l('Black castled into the damaged f-file structure. Start the attack and be ready to recapture on c4.', 'Las negras enrocaron dentro de la estructura dañada de la columna f. Inicia el ataque y prepárate para recapturar en c4.'),
        moves: uci(CASTLE_INTO_IT, 'Qh5 dxc4 Bxc4'),
        why: l(
          'Qh5! immediately attacks the fragile kingside. If Black uses …dxc4 to seek counterplay, Bxc4 recaptures with tempo on f7 and completes the attacking setup.',
          '¡Dh5! ataca de inmediato el frágil flanco de rey. Si las negras buscan contrajuego con …dxc4, Axc4 recaptura con tiempo contra f7 y completa la estructura de ataque.',
        ),
        arrows: [...arrows('key', 'd1h5 f1c4'), ...arrows('threat', 'h5f7 c4f7')],
        marks: [marks('weak', 'f7')[0], marks('weak', 'f6')[0]],
      },
      {
        kind: 'concept',
        fen: PIN_GREED,
          before: PIN_GREED_LAST,
        text: l(
          'The e4 pawn is protected by geometry, not by another pawn. If the pinned knight captures it, your bishop can travel through f6 and take the queen on d8. Black can recapture with the king — but then the king and the e4 knight are both targets.',
          'El peón e4 está protegido por geometría, no por otro peón. Si el caballo clavado lo captura, tu alfil puede pasar por f6 y tomar la dama de d8. Las negras recapturan con el rey, pero entonces el rey y el caballo de e4 son objetivos.',
        ),
        arrows: [...arrows('threat', 'g5d8'), ...arrows('key', 'f6e4')],
        marks: [marks('key', 'e4')[0], marks('weak', 'd8')[0]],
      },
      {
        kind: 'puzzle',
        fen: PIN_GREED,
          before: PIN_GREED_LAST,
        text: l('Black took the poisoned e4 pawn with the pinned knight. Strip the queen and attack the stranded knight.', 'Las negras tomaron el peón envenenado de e4 con el caballo clavado. Desnuda a la dama y ataca al caballo varado.'),
        moves: uci(PIN_GREED, 'Bxd8 Kxd8 Nd2'),
        why: l(
          'Bxd8! exploits the pin. After …Kxd8 the black king has lost its shelter, and Nd2 attacks the advanced knight before it can escape. Black’s temporary pawn grab becomes a disaster of king safety and development.',
          '¡Axd8! aprovecha la clavada. Tras …Rxd8 el rey negro perdió su cobertura, y Cd2 ataca al caballo avanzado antes de que escape. La captura temporal del peón se convierte en un desastre de seguridad y desarrollo.',
        ),
        arrows: [...arrows('key', 'g5d8 b1d2'), ...arrows('threat', 'd2e4')],
        marks: [marks('weak', 'd8')[0], marks('weak', 'e4')[0]],
      },
      {
        kind: 'concept',
        fen: POISONED_B2,
          before: POISONED_B2_LAST,
        text: l(
          'The b2 pawn can be poisoned too. Black’s queen wins material, but it leaves home while your centre is broad and your pieces are ready. Do not panic: use the capture as a clock against the queen.',
          'El peón b2 también puede estar envenenado. La dama negra gana material, pero sale de casa mientras tu centro es amplio y tus piezas están listas. No entres en pánico: usa la captura como un reloj contra la dama.',
        ),
        arrows: [...arrows('threat', 'b2a1'), ...arrows('plan', 'g5d2 f2f4')],
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'puzzle',
        fen: POISONED_B2,
          before: POISONED_B2_LAST,
        text: l('Black grabbed b2. Retreat with gain of time, then build the broad centre the queen raid paid for.', 'Las negras tomaron b2. Retira ganando tiempo y luego construye el centro amplio que pagó la incursión de dama.'),
        moves: uci(POISONED_B2, 'Bd2 Qb6 f4'),
        why: l(
          'Bd2! develops while hitting the queen. After she retreats, f4 supports the centre and prepares e4. You are down a pawn, but ahead in time, space and targets — exactly the Trompowsky bargain.',
          '¡Ad2! desarrolla atacando a la dama. Cuando retrocede, f4 apoya el centro y prepara e4. Estás un peón abajo, pero arriba en tiempo, espacio y objetivos: exactamente el trueque del Trompowsky.',
        ),
        arrows: [...arrows('key', 'g5d2 f2f4'), ...arrows('plan', 'e2e4')],
        marks: [marks('key', 'd5')[0], marks('key', 'f4')[0]],
      },
    ],
  },
]
