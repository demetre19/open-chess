import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the Sicilian Defense" (sicilian__qM4e7g2RukI),
// Rozman "How to Win at Chess" 1–2 (structures, the IQP, opposite castling),
// Silman "Reassess Your Chess" (imbalances), "Chess Openings for Beginners",
// and Ochess trap notes (Qa4+ fork, Bb5+ material trap, Qxf7#). All teaching text is original.

const START = after('')

// The Alapin: one move answers the whole Sicilian. c3 supports d4, so ...cxd4 is met
// by cxd4; against ...d5 the queen comes out early and becomes a target.
const MAIN = 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 cxd4 cxd4 e6 Nc3 Qa5 O-O Nf6'
const MAIN_NOTES = {
  0: l('Take the centre; the Sicilian will answer on the flank.', 'Ocupa el centro; la Siciliana responderá por el flanco.'),
  2: l('The Alapin move: c3 supports d4, so …cxd4 is met by cxd4.', 'La jugada Alapin: c3 apoya d4, así que …cxd4 se responde con cxd4.'),
  4: l('Trade on d5: Black’s queen recaptures and becomes a target for Nc3.', 'Cambia en d5: la dama negra recaptura y se vuelve un objetivo para Cc3.'),
  6: l('Build the big centre; the d4 pawn is the base of everything.', 'Construye el gran centro; el peón de d4 es la base de todo.'),
  8: l('Develop and cover d4; the knight also prepares Nc3 with tempo.', 'Desarrolla y cubre d4; el caballo también prepara Cc3 con tiempo.'),
  10: l('Develop and prepare to castle; Be2 also breaks the …Bg4 pin.', 'Desarrolla y prepara el enroque; Ae2 también rompe la clavada …Ag4.'),
  12: l('Recapture: the d4 pawn is isolated but strong, and the c-file opens.', 'Recaptura: el peón de d4 queda aislado pero fuerte, y se abre la columna c.'),
  14: l('The knight attacks the queen on d5 and supports the d4 break.', 'El caballo ataca a la dama de d5 y apoya la ruptura d4.'),
  16: l('Castle: the king leaves the centre before the position opens.', 'Enroca: el rey sale del centro antes de que se abra la posición.'),
}
const MAIN_THEIR = {
  1: l('Black trades a flank pawn for the centre — the Sicilian’s bargain.', 'Las negras cambian un peón de flanco por el centro: el trato siciliano.'),
  3: l('Black strikes the centre at once, the main Alapin reply.', 'Las negras golpean el centro de inmediato: la respuesta principal a la Alapin.'),
  5: l('Black recaptures with the queen; the queen is active but exposed.', 'Las negras recapturan con la dama; está activa pero expuesta.'),
  7: l('Black develops and attacks d4.', 'Las negras desarrollan y atacan d4.'),
  9: l('Black pins the f3 knight and pressures d4.', 'Las negras clavan al caballo de f3 y presionan d4.'),
  11: l('Black trades on d4 to open the c-file and free the position.', 'Las negras cambian en d4 para abrir la columna c y liberar la posición.'),
  13: l('Black builds a solid wall and prepares …Nf6.', 'Las negras construyen un muro sólido y preparan …Cf6.'),
  15: l('Black’s queen steps off the d-file and eyes a5–e1 ideas.', 'La dama negra sale de la columna d y mira ideas en a5–e1.'),
  17: l('Black develops and challenges e4.', 'Las negras desarrollan y desafían e4.'),
}

const NF6 = 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 Bc4 Nb6 Bb3 d5 exd6 Qxd6 O-O Be6'
const NF6_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('c3: the Alapin, ready to support d4.', 'c3: la Alapin, lista para apoyar d4.'),
  4: l('The pawn kicks the f6 knight and takes f6/d6 away from Black.', 'El peón expulsa al caballo de f6 y le quita f6/d6.'),
  6: l('Build the centre; the e5 pawn is the head of the chain.', 'Construye el centro; el peón de e5 es la cabeza de la cadena.'),
  8: l('Develop and cover d4.', 'Desarrolla y cubre d4.'),
  10: l('The bishop eyes f7 and supports the attack.', 'El alfil mira f7 y apoya el ataque.'),
  12: l('The bishop steps back and keeps the a2–g8 diagonal.', 'El alfil retrocede y mantiene la diagonal a2–g8.'),
  14: l('Take on d6: Black’s structure is damaged and the e-file opens.', 'Toma en d6: la estructura negra se daña y se abre la columna e.'),
  16: l('Castle and connect the rooks.', 'Enroca y conecta las torres.'),
}
const NF6_THEIR = {
  1: l('Black trades a flank pawn for the centre.', 'Las negras cambian un peón de flanco por el centro.'),
  3: l('Black develops and attacks e4, inviting e5 or defence.', 'Las negras desarrollan y atacan e4, invitando a e5 o a defender.'),
  5: l('Black centralises the knight, but it becomes a target.', 'Las negras centralizan el caballo, pero se vuelve un objetivo.'),
  7: l('Black trades on d4.', 'Las negras cambian en d4.'),
  9: l('Black develops and attacks d4.', 'Las negras desarrollan y atacan d4.'),
  11: l('Black attacks the c4 bishop and defends d5.', 'Las negras atacan al alfil de c4 y defienden d5.'),
  13: l('Black strikes back in the centre.', 'Las negras contraatacan en el centro.'),
  15: l('Black recaptures with the queen, keeping the centre.', 'Las negras recapturan con la dama y conservan el centro.'),
  17: l('Black develops and challenges the b3 bishop.', 'Las negras desarrollan y desafían al alfil de b3.'),
}

const E6 = 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3 c4 Nbd2'
const E6_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('c3: the Alapin.', 'c3: la Alapin.'),
  4: l('Build the centre; Black’s …e6 is a French wall.', 'Construye el centro; el …e6 negro es un muro francés.'),
  6: l('Take space and fix the chain; the attack will come on the kingside.', 'Gana espacio y fija la cadena; el ataque vendrá por el flanco de rey.'),
  8: l('Develop and cover d4.', 'Desarrolla y cubre d4.'),
  10: l('a3 takes b4 away from Black’s pieces and prepares b4.', 'a3 le quita b4 a las piezas negras y prepara b4.'),
  12: l('The knight supports the centre and prepares to meet …c4.', 'El caballo apoya el centro y prepara responder a …c4.'),
}
const E6_THEIR = {
  1: l('Black trades a flank pawn for the centre.', 'Las negras cambian un peón de flanco por el centro.'),
  3: l('Black builds the French wall and prepares …d5.', 'Las negras construyen el muro francés y preparan …d5.'),
  5: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  7: l('Black attacks d4.', 'Las negras atacan d4.'),
  9: l('Black pressures d4 and b2.', 'Las negras presionan d4 y b2.'),
  11: l('Black grabs space and fixes the queenside.', 'Las negras ganan espacio y fijan el flanco de dama.'),
}

const NC6 = 'e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 e5 Bf5 Nc3 e6 Nf3 Nge7 Nh4'
const NC6_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('c3.', 'c3.'),
  4: l('Build the centre; …Nc6 is the most common club reply.', 'Construye el centro; …Cc6 es la respuesta de club más común.'),
  6: l('Recapture: the full centre is yours.', 'Recaptura: el centro completo es tuyo.'),
  8: l('Kick the knight and fix the chain.', 'Expulsa al caballo y fija la cadena.'),
  10: l('Develop and support the centre.', 'Desarrolla y apoya el centro.'),
  12: l('Develop and cover d4.', 'Desarrolla y cubre d4.'),
  14: l('The knight attacks the f5 bishop and prepares to trade it.', 'El caballo ataca al alfil de f5 y prepara cambiarlo.'),
}
const NC6_THEIR = {
  1: l('Black trades a flank pawn for the centre.', 'Las negras cambian un peón de flanco por el centro.'),
  3: l('Black develops and attacks d4.', 'Las negras desarrollan y atacan d4.'),
  5: l('Black trades on d4.', 'Las negras cambian en d4.'),
  7: l('Black strikes the centre.', 'Las negras golpean el centro.'),
  9: l('Black develops the bishop actively.', 'Las negras desarrollan el alfil activamente.'),
  11: l('Black builds the wall.', 'Las negras construyen el muro.'),
  13: l('Black develops and prepares …Ng6 or …Nf5.', 'Las negras desarrollan y preparan …Cg6 o …Cf5.'),
}

const MAIN_FEN = after(MAIN)
const NF6_FEN = after(NF6)
const E6_FEN = after(E6)
const IQP = after('e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 cxd4 cxd4 e6')
const AL_C4 = after('e4 c5 c3 d5 exd5 Qxd5 d4 e6 Nf3 Nf6 Bd3 c4')
const AL_MATE = after('e4 c5 c3 Nf6 e5 Nd5 Bc4 Nf4 Qf3 Ng6')
const AL_QA4 = after('e4 c5 c3 d6 d4 Nf6 dxc5 Nxe4')
const AL_BB5 = after('e4 c5 Nf3 d6 c3 Nc6 d4 cxd4 cxd4 Bg4 d5 Ne5 Nxe5 Bxd1')
const AL_NH4 = after('e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 e5 Bf5 Nc3 e6 Nf3 Nge7')

const BEAT_SICILIAN_SETUP: Lesson = {
  id: 'beat-sicilian-setup',
  category: 'systems',
  system: 'beat-sicilian',
  level: 1,
  side: 'w',
  title: l('Beat the Sicilian: the Alapin from move one', 'Contra la Siciliana: la Alapin desde la primera jugada'),
  intro: l(
    'One move answers the whole Sicilian: 2.c3. It supports d4, meets …cxd4 with cxd4, and steps around the Open Sicilian’s theory. Play the four main replies by hand, then from memory.',
    'Una jugada responde a toda la Siciliana: 2.c3. Apoya d4, responde a …cxd4 con cxd4 y evita la teoría de la Siciliana Abierta. Juega las cuatro respuestas principales con tus manos y luego de memoria.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Your target: pawns on d4 and e4 (or e5), a knight on c3, and Black’s queen or d-pawn under pressure. The Alapin is not a trick — it is a centre you understand.',
        'Tu objetivo: peones en d4 y e4 (o e5), un caballo en c3 y la dama o el peón d negro bajo presión. La Alapin no es un truco: es un centro que entiendes.',
      ),
      marks: marks('key', 'd4 e4'),
      arrows: arrows('plan', 'c3d4 f3d4'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Black strikes with …d5. Follow the arrows and watch the queen become a target.', 'Las negras golpean con …d5. Sigue las flechas y observa cómo la dama se vuelve un objetivo.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('The …d5 main line from memory.', 'La línea principal con …d5, de memoria.') },
    {
      kind: 'quiz',
      fen: after('e4 c5'),
      text: l('Why does 2.c3 answer the Sicilian so well?', '¿Por qué 2.c3 responde tan bien a la Siciliana?'),
      options: [
        l('It supports d4, so …cxd4 is met by cxd4 and White keeps a full centre', 'Apoya d4, así que …cxd4 se responde con cxd4 y las blancas conservan un centro completo'),
        l('It prepares b4, hitting the c5 pawn and dragging it away from the centre', 'Prepara b4, que golpea el peón de c5 y lo aleja del centro'),
        l('It prepares Qa4+, pinning the d7 pawn before Black can develop', 'Prepara Da4+, clavando el peón de d7 antes de que las negras desarrollen'),
      ],
      answer: 0,
      why: l(
        'The Open Sicilian gives Black a pawn trade and a target on d4. The Alapin keeps the pawns together: c3 supports d4, and if Black takes, cxd4 recaptures toward the centre.',
        'La Siciliana Abierta le da a las negras un cambio de peón y un objetivo en d4. La Alapin mantiene los peones juntos: c3 apoya d4, y si las negras toman, cxd4 recaptura hacia el centro.',
      ),
      arrows: arrows('route', 'c2c3'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: NF6, notes: NF6_NOTES, theirNotes: NF6_THEIR, text: l('Black develops with …Nf6. The knight on d5 becomes the target: play e5 and build behind it.', 'Las negras desarrollan con …Cf6. El caballo de d5 se vuelve el objetivo: juega e5 y construye detrás.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NF6, notes: NF6_NOTES, theirNotes: NF6_THEIR, text: l('The …Nf6 line from memory.', 'La línea con …Cf6, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: E6, notes: E6_NOTES, theirNotes: E6_THEIR, text: l('Black plays …e6 and builds a French wall. From memory: take space and fix the chain.', 'Las negras juegan …e6 y construyen un muro francés. De memoria: gana espacio y fija la cadena.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NC6, notes: NC6_NOTES, theirNotes: NC6_THEIR, text: l('Black develops with …Nc6. From memory: full centre, then e5 and Nh4.', 'Las negras desarrollan con …Cc6. De memoria: centro completo, luego e5 y Ch4.') },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Four replies, one idea: a full centre, pieces on active squares, and the d4–d5 break or the e5 clamp. The Sicilian’s counterplay comes later — your centre comes first.',
        'Cuatro respuestas, una idea: un centro completo, piezas en casillas activas y la ruptura d4–d5 o la pinza e5. El contrajuego siciliano llega después; tu centro va primero.',
      ),
      marks: marks('key', 'd4 e4 e5'),
    },
    {
      kind: 'puzzle',
      fen: AL_MATE,
      text: l('Black’s knight has wandered to g6. Punish the missing f7 defender.', 'El caballo negro se ha ido a g6. Castiga la falta de defensor de f7.'),
      moves: uci(AL_MATE, 'Qxf7#'),
      why: l(
        'Qxf7 is mate: the bishop on c4 covers the diagonal and the knight on f6 is gone. The wandering knight trap is the Alapin’s fastest win.',
        'Dxf7 es mate: el alfil de c4 cubre la diagonal y el caballo de f6 ya no está. La trampa del caballo errante es la victoria más rápida de la Alapin.',
      ),
      arrows: arrows('key', 'f3f7 c4f7'),
      marks: marks('key', 'f7'),
    },
  ],
}

const BEAT_SICILIAN_1: Lesson = {
  id: 'beat-sicilian-1',
  category: 'systems',
  system: 'beat-sicilian',
  level: 2,
  side: 'w',
  title: l('Beat the Sicilian: the centre and the d5 break', 'Contra la Siciliana: el centro y la ruptura d5'),
  intro: l(
    'The Alapin gives you three structures: an isolated d-pawn, a space chain with e5, and a French-style wall. Each has one plan. Learn to recognise the structure before you move.',
    'La Alapin te da tres estructuras: un peón aislado, una cadena con e5 y un muro estilo francés. Cada una tiene un plan. Aprende a reconocer la estructura antes de mover.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: IQP,
      text: l(
        'Structure one: the isolated d-pawn. Black’s queen is active but the d5 pawn has no pawn partner. Put a knight on c3, a bishop on e2, castle, and play d4–d5 or pile on d5.',
        'Estructura uno: el peón aislado. La dama negra está activa pero el peón de d5 no tiene compañero. Coloca un caballo en c3, un alfil en e2, enroca y juega d4–d5 o acumula presión sobre d5.',
      ),
      marks: marks('weak', 'd5'),
      arrows: arrows('plan', 'd4d5 c3d5'),
    },
    {
      kind: 'concept',
      fen: NF6_FEN,
      text: l(
        'Structure two: the e5 chain. The pawn on e5 takes f6 and d6 away from Black. Your plan is on the kingside: Bc4–b3, Nbd2–f1–g3, and a slow build against f7.',
        'Estructura dos: la cadena con e5. El peón de e5 le quita f6 y d6 a las negras. Tu plan está en el flanco de rey: Ac4–b3, Cbd2–f1–g3 y una construcción lenta contra f7.',
      ),
      marks: marks('key', 'e5 f7'),
      arrows: arrows('plan', 'c4b3 d2f1 f1g3'),
    },
    {
      kind: 'quiz',
      fen: IQP,
      text: l('Why does Nc3 come with tempo in the …d5 line?', '¿Por qué Cc3 gana tiempo en la línea con …d5?'),
      options: [
        l('The knight attacks the queen on d5 and supports the d4–d5 break', 'El caballo ataca a la dama de d5 y apoya la ruptura d4–d5'),
        l('It guards the e4 square and stops ...Qe4+ from trading queens', 'Cubre la casilla e4 e impide que ...De4+ cambie las damas'),
        l('It prepares queenside castling and a quick attack on the king', 'Prepara el enroque largo y un ataque rápido contra el rey'),
      ],
      answer: 0,
      why: l(
        'Black’s queen is on d5. Nc3 hits it, gains a tempo, and puts the knight on the square that supports d5. Every piece should join the fight against the isolated pawn.',
        'La dama negra está en d5. Cc3 la golpea, gana un tiempo y coloca al caballo en la casilla que apoya d5. Cada pieza debe unirse a la lucha contra el peón aislado.',
      ),
      arrows: arrows('key', 'c3d5'),
      marks: marks('key', 'd5'),
    },
    {
      kind: 'puzzle',
      fen: AL_NH4,
      text: l('Black’s bishop on f5 is loose. Find the knight jump that attacks it.', 'El alfil negro de f5 está flojo. Encuentra el salto de caballo que lo ataca.'),
      moves: uci(AL_NH4, 'Nh4'),
      why: l(
        'Nh4 hits the f5 bishop and prepares to trade it. The bishop must move or be exchanged, and your e5 pawn keeps the centre fixed — the standard plan against …Bf5.',
        'Ch4 ataca al alfil de f5 y prepara cambiarlo. El alfil debe moverse o cambiarse, y tu peón de e5 mantiene fijo el centro: el plan estándar contra …Af5.',
      ),
      arrows: arrows('key', 'f3h4 f5h7'),
      marks: marks('key', 'h4 f5'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: MAIN,
      notes: MAIN_NOTES,
      theirNotes: MAIN_THEIR,
      text: l('Rebuild the IQP position from memory and stop where the pressure starts.', 'Reconstruye la posición del peón aislado de memoria y detente donde empieza la presión.'),
    },
    {
      kind: 'concept',
      fen: E6_FEN,
      text: l(
        'Structure three: the French wall. Black’s …e6 and …d5 block the c8 bishop. Your plan is the kingside and the queenside squeeze: a3, b4, and a knight on f3–h4 or d2–b3.',
        'Estructura tres: el muro francés. Los peones …e6 y …d5 negros bloquean al alfil de c8. Tu plan es el flanco de rey y la presión en el flanco de dama: a3, b4 y un caballo en f3–h4 o d2–b3.',
      ),
      marks: marks('weak', 'c8'),
      arrows: arrows('plan', 'a2a3 b2b4'),
    },
    {
      kind: 'quiz',
      fen: E6_FEN,
      text: l('What is Black’s permanent problem in the French wall?', '¿Cuál es el problema permanente de las negras en el muro francés?'),
      options: [
        l('The c8 bishop is blocked by its own …e6 and …d5 pawns', 'El alfil de c8 está bloqueado por sus propios peones …e6 y …d5'),
        l('The king is already exposed, because f7 has no defender left', 'El rey ya está expuesto, porque f7 no tiene ningún defensor'),
        l('Black has no queenside pawn moves left to start counterplay', 'Las negras no tienen jugadas de peón en el flanco de dama para crear contrajuego'),
      ],
      answer: 0,
      why: l(
        'A bishop behind its own chain is nearly a spectator. That is why the French player needs …b6 and …Bb7 or a bishop trade. Your space on the kingside is the other half of the same coin.',
        'Un alfil detrás de su propia cadena es casi un espectador. Por eso el jugador francés necesita …b6 y …Ab7 o cambiar el alfil. Tu espacio en el flanco de rey es la otra cara de la misma moneda.',
      ),
      marks: marks('weak', 'c8'),
    },
  ],
}

const BEAT_SICILIAN_2: Lesson = {
  id: 'beat-sicilian-2',
  category: 'systems',
  system: 'beat-sicilian',
  level: 3,
  side: 'w',
  title: l('Beat the Sicilian: queen traps and mating nets', 'Contra la Siciliana: trampas de dama y redes de mate'),
  intro: l(
    'The Sicilian is a trap country. Black sets the …c4 bishop trap and the …Qa4+ queen hunt; you set the Qa4+ fork, the Bb5+ material trap and the wandering-knight mate. Spot, avoid, then spring.',
    'La Siciliana es tierra de trampas. Las negras ponen la trampa del alfil con …c4 y la caza de dama con …Da4+; tú pones la horquilla Da4+, la trampa material Ab5+ y el mate del caballo errante. Ver, evitar y luego disparar.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: AL_C4,
      text: l(
        'Black’s …c4 hits your d3 bishop and fixes the queenside. The tempting Qa4+ looks like a tempo gain, but …b5! blocks the check and attacks the queen, and the bishop on d3 falls next.',
        'El …c4 negro golpea a tu alfil de d3 y fija el flanco de dama. La tentadora Da4+ parece ganar un tiempo, pero ¡…b5! bloquea el jaque y ataca a la dama, y el alfil de d3 cae después.',
      ),
      marks: marks('weak', 'd3 c4'),
      arrows: arrows('threat', 'c4d3 d8a5'),
    },
    {
      kind: 'quiz',
      fen: AL_C4,
      text: l('Why is 7.Qa4+ a mistake here?', '¿Por qué 7.Da4+ es un error aquí?'),
      options: [
        l('…b5! blocks the check, attacks the queen, and the d3 bishop is lost', '¡…b5! bloquea el jaque, ataca a la dama y el alfil de d3 se pierde'),
        l('It allows …Qxd4 at once, because the queen no longer guards d4', 'Permite …Dxd4 de inmediato, porque la dama ya no protege d4'),
        l('It lets Black castle long with tempo, hitting the d4 pawn twice', 'Permite a las negras enrocar largo ganando tiempo y atacar dos veces el peón de d4'),
      ],
      answer: 0,
      why: l(
        'A check is not a tempo if the block also attacks you. Be2 is the quiet move: it saves the bishop and keeps the centre. The trap works because Qa4+ looks active.',
        'Un jaque no es un tiempo si el bloqueo también te ataca. Ae2 es la jugada tranquila: salva el alfil y mantiene el centro. La trampa funciona porque Da4+ parece activa.',
      ),
      arrows: arrows('key', 'b7b5 a4d1 c4d3'),
      marks: marks('weak', 'd3'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 e6 Nf3 Nf6 Bd3 c4 Be2 Nc6 Nbd2',
      notes: {
        0: l('e4.', 'e4.'),
        2: l('c3: the Alapin.', 'c3: la Alapin.'),
        4: l('Trade on d5 and make the queen recapture.', 'Cambia en d5 y haz que la dama recapture.'),
        6: l('Build the centre.', 'Construye el centro.'),
        8: l('Develop and cover d4.', 'Desarrolla y cubre d4.'),
        10: l('The bishop takes the b1–h7 diagonal.', 'El alfil ocupa la diagonal b1–h7.'),
        12: l('The quiet move: Be2 saves the bishop and refuses the Qa4+ bait.', 'La jugada tranquila: Ae2 salva el alfil y rechaza el cebo Da4+.'),
        14: l('The knight supports the centre and prepares to meet …c4.', 'El caballo apoya el centro y prepara responder a …c4.'),
      },
      theirNotes: {
        1: l('Black trades a flank pawn for the centre.', 'Las negras cambian un peón de flanco por el centro.'),
        3: l('Black strikes the centre with …d5.', 'Las negras golpean el centro con …d5.'),
        5: l('Black recaptures with the queen.', 'Las negras recapturan con la dama.'),
        7: l('Black builds the French wall.', 'Las negras construyen el muro francés.'),
        9: l('Black develops and attacks e4.', 'Las negras desarrollan y atacan e4.'),
        11: l('Black grabs space with …c4 and attacks the d3 bishop.', 'Las negras ganan espacio con …c4 y atacan al alfil de d3.'),
        13: l('Black develops and keeps the queenside fixed.', 'Las negras desarrollan y mantienen fijo el flanco de dama.'),
      },
      text: l('Take the safe road: meet …c4 with Be2, not Qa4+.', 'Toma el camino seguro: responde a …c4 con Ae2, no con Da4+.'),
    },
    {
      kind: 'puzzle',
      fen: AL_QA4,
      text: l('Black grabbed the e4 pawn, but the a4–e8 diagonal is open. Win the piece back with check.', 'Las negras tomaron el peón de e4, pero la diagonal a4–e8 está abierta. Recupera la pieza con jaque.'),
      moves: uci(AL_QA4, 'Qa4+ Nc6 Qxe4'),
      why: l(
        'Qa4+ checks the king and attacks the knight on e4. After the forced block, Qxe4 wins the piece. The trap is the free pawn: the knight on e4 and the king share a diagonal.',
        'Da4+ da jaque al rey y ataca al caballo de e4. Tras el bloqueo forzado, Dxe4 gana la pieza. La trampa es el peón gratis: el caballo de e4 y el rey comparten diagonal.',
      ),
      arrows: arrows('key', 'd1a4 a4e4'),
      marks: marks('key', 'e4 a4'),
    },
    {
      kind: 'puzzle',
      fen: AL_BB5,
      text: l('Black took the queen on d1. Ignore it: the b5 check wins everything back.', 'Las negras tomaron la dama en d1. Ignóralo: el jaque en b5 lo recupera todo.'),
      moves: uci(AL_BB5, 'Bb5+ Qd7 Bxd7+ Kd8 Nxf7+ Kxd7 Kxd1 Nf6 Nxh8'),
      why: l(
        'Bb5+ forces the queen to block, Bxd7+ drags the king out, and Nxf7+ forks king and rook. The queen on d1 was bait; the checks are worth more.',
        'Ab5+ obliga a la dama a bloquear, Axd7+ arrastra al rey y Cxf7+ da horquilla a rey y torre. La dama de d1 era un cebo; los jaques valen más.',
      ),
      arrows: arrows('key', 'f1b5 b5d7 e5f7'),
      marks: marks('key', 'b5 d7 f7'),
    },
    {
      kind: 'puzzle',
      fen: AL_MATE,
      text: l('The wandering knight has left f6. Deliver the mate.', 'El caballo errante ha dejado f6. Da el mate.'),
      moves: uci(AL_MATE, 'Qxf7#'),
      why: l(
        'Qxf7#: the bishop on c4 covers the escape and f7 has no defender. In the Alapin, a knight that leaves f6 is a mating invitation.',
        'Dxf7#: el alfil de c4 cubre la fuga y f7 no tiene defensor. En la Alapin, un caballo que deja f6 es una invitación al mate.',
      ),
      arrows: arrows('key', 'f3f7 c4f7'),
      marks: marks('key', 'f7'),
    },
    {
      kind: 'quiz',
      fen: AL_BB5,
      text: l('Why does Bb5+ work even though Black is a queen up?', '¿Por qué funciona Ab5+ aunque las negras tengan una dama de más?'),
      options: [
        l('The checks come first: the king is dragged out and the knight forks the rook, so material follows', 'Primero vienen los jaques: el rey es arrastrado y el caballo da horquilla a la torre, así que el material llega después'),
        l('Because Black’s queen is stuck on d8 and can never reach the kingside defence in time', 'Porque la dama negra está atascada en d8 y nunca llega a tiempo a defender el flanco de rey'),
        l('Because Black can no longer castle, and a king stuck on e8 always loses to two bishops', 'Porque las negras ya no pueden enrocar, y un rey atascado en e8 siempre pierde ante dos alfiles'),
      ],
      answer: 0,
      why: l(
        'A queen win only counts if the king survives. Here every White move is a check, so Black never gets a free move to consolidate. Count checks before material.',
        'Ganar una dama solo cuenta si el rey sobrevive. Aquí cada jugada blanca es jaque, así que las negras nunca tienen un turno libre para consolidar. Cuenta los jaques antes que el material.',
      ),
      marks: marks('key', 'b5 f7'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Three triggers: a queen on d5 with a loose knight on c6, a king on e8 behind its own pieces, and a knight that leaves f6. Spot the trigger, calculate the checks, and the trap becomes yours.',
        'Tres detonantes: una dama en d5 con un caballo de c6 flojo, un rey en e8 detrás de sus propias piezas y un caballo que deja f6. Ve el detonante, calcula los jaques y la trampa se vuelve tuya.',
      ),
      marks: marks('key', 'd5 c6 f7'),
      arrows: arrows('threat', 'a4e4 f1b5 f3f7'),
    },
  ],
}

export const BEAT_SICILIAN_INFO: SystemInfo = {
  id: 'beat-sicilian',
  side: 'w',
  family: 'beat',
  counters: 'sicilian',
  name: { en: 'Beat the Sicilian', es: 'Contra la Siciliana' },
  tagline: {
    en: 'The Alapin: one move, a full centre, and the traps come to you',
    es: 'La Alapin: una jugada, un centro completo y las trampas vienen a ti',
  },
}

export const BEAT_SICILIAN: Lesson[] = [BEAT_SICILIAN_SETUP, BEAT_SICILIAN_1, BEAT_SICILIAN_2]
