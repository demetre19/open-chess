import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess King's Indian lessons, Smirnov's King's Indian material,
// Silman "How to Reassess Your Chess" (closed centres, space, the King's Indian structure),
// and Rozman "How to Win at Chess" (system openings). All teaching text is original.

export const BEAT_KINGS_INDIAN_INFO: SystemInfo = {
  id: 'beat-kings-indian',
  side: 'w',
  family: 'beat',
  counters: 'kings-indian',
  name: { en: "Beat the King's Indian", es: 'Contra la India de Rey' },
  tagline: {
    en: 'The Classical clamp: d5, Ne1–d3, and a queenside plan before the storm',
    es: 'El candado Clásico: d5, Ce1–d3 y un plan en la dama antes de la tormenta',
  },
}

const START = after('')
const MAIN_LINE = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5'
const NA6_LINE = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6 O-O e5 Be3 Ng4 Bg5 f6 Bc1'
const NBD7_LINE = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Nbd7 O-O e5 Be3 c6 d5'
const BENONI_LINE = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 c5 d5 e6 O-O exd5 exd5'
const MAIN = after(MAIN_LINE)
const F3_PUZZLE = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5')
const EXF5_PUZZLE = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6 O-O e5 Be3 Ng4 Bg5 f6 Bc1 f5')
const H3_PUZZLE = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6 O-O e5 Be3 Ng4 Bg5 f6 Bc1 f5 exf5 gxf5')

const MAIN_NOTES = {
  0: l('d4 claims the centre and starts the Classical set-up.', 'd4 ocupa el centro e inicia la estructura Clásica.'),
  2: l('c4 builds the big centre the King’s Indian wants to attack.', 'c4 construye el gran centro que la India de Rey quiere atacar.'),
  4: l('Nc3 supports e4 and controls d5.', 'Cc3 apoya e4 y controla d5.'),
  6: l('e4: both centre pawns together, exactly the target Black dreams of.', 'e4: los dos peones centrales juntos, justo el objetivo con el que sueñan las negras.'),
  8: l('Nf3 develops and protects d4.', 'Cf3 desarrolla y protege d4.'),
  10: l('Be2 is flexible: it avoids …Bg4 and keeps the bishop safe from …Nh5.', 'Ae2 es flexible: evita …Ag4 y mantiene al alfil a salvo de …Ch5.'),
  12: l('O-O: king safe before the centre closes.', 'O-O: rey seguro antes de que se cierre el centro.'),
  14: l('d5! closes the centre and takes c5 and e5 away from Black’s knights.', '¡d5! cierra el centro y les quita c5 y e5 a los caballos negros.'),
  16: l('Ne1 reroutes to d3, where it supports c5 and the queenside.', 'Ce1 se reubica en d3, desde donde apoya c5 y el flanco de dama.'),
  18: l('Be3 takes the long diagonal and prepares f3 and f4.', 'Ae3 ocupa la gran diagonal y prepara f3 y f4.'),
}
const MAIN_THEIR = {
  1: l('…Nf6 controls e4 and develops.', '…Cf6 controla e4 y desarrolla.'),
  3: l('…g6 prepares the fianchetto.', '…g6 prepara el fianchetto.'),
  5: l('…Bg7 puts the bishop on the long diagonal.', '…Ag7 coloca el alfil en la gran diagonal.'),
  7: l('…d6 restrains e5 and prepares …e5.', '…d6 contiene e5 y prepara …e5.'),
  9: l('…O-O: Black castles before the central strike.', '…O-O: las negras enrocan antes del golpe central.'),
  11: l('…e5 is the King’s Indian counterpunch.', '…e5 es el contragolpe de la India de Rey.'),
  13: l('…Nc6 adds pressure to d4.', '…Cc6 añade presión sobre d4.'),
  15: l('…Ne7 reroutes the knight toward f5 and g6.', '…Ce7 reubica el caballo hacia f5 y g6.'),
  17: l('…Nd7 supports the …f5 storm.', '…Cd7 apoya la tormenta …f5.'),
  19: l('…f5 begins Black’s kingside attack.', '…f5 inicia el ataque negro en el flanco de rey.'),
}
const NA6_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
  14: l('Be3 takes the long diagonal and invites …Ng4.', 'Ae3 ocupa la gran diagonal e invita a …Cg4.'),
  16: l('Bg5! pins the knight and stops …f5 for now.', '¡Ag5! clava al caballo y detiene …f5 por ahora.'),
  18: l('Bc1 retreats calmly; the bishop stays on the h6–c1 diagonal.', 'Ac1 se retira con calma; el alfil sigue en la diagonal h6–c1.'),
}
const NA6_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…Na6 keeps the c7 pawn free and prepares …c5 or …Nc5.', '…Ca6 mantiene libre el peón c7 y prepara …c5 o …Cc5.'),
  13: MAIN_THEIR[11],
  15: l('…Ng4 tries to trade the bishop and soften the kingside.', '…Cg4 intenta cambiar el alfil y suavizar el flanco de rey.'),
  17: l('…f6 kicks the bishop and prepares …f5.', '…f6 expulsa al alfil y prepara …f5.'),
}
const NBD7_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: MAIN_NOTES[12],
  14: l('Be3 takes the long diagonal and watches d4.', 'Ae3 ocupa la gran diagonal y vigila d4.'),
  16: l('d5! closes the centre before Black can play …c6 and …b5.', '¡d5! cierra el centro antes de que las negras jueguen …c6 y …b5.'),
}
const NBD7_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…Nbd7 keeps the c7 pawn free and supports …e5.', '…Cbd7 mantiene libre el peón c7 y apoya …e5.'),
  13: MAIN_THEIR[11],
  15: l('…c6 prepares …b5 and …Qc7.', '…c6 prepara …b5 y …Dc7.'),
}
const BENONI_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: MAIN_NOTES[10],
  12: l('d5! grabs space and stops …e5 for good.', '¡d5! gana espacio y detiene …e5 para siempre.'),
  14: l('O-O: king safe before the pawns come off.', 'O-O: rey seguro antes de que se cambien los peones.'),
  16: l('exd5 recaptures with the e-pawn and keeps a mobile centre.', 'exd5 recaptura con el peón e y mantiene un centro móvil.'),
}
const BENONI_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: MAIN_THEIR[7],
  9: MAIN_THEIR[9],
  11: l('…c5 challenges d4 and heads for a Benoni structure.', '…c5 desafía d4 y se dirige a una estructura Benoni.'),
  13: l('…e6 prepares …exd5 and …Re8.', '…e6 prepara …exd5 y …Te8.'),
  15: l('…exd5 opens the e-file and fixes the centre.', '…exd5 abre la columna e y fija el centro.'),
}

const BEAT_KID_SETUP: Lesson = {
  id: 'beat-kings-indian-setup',
  category: 'systems',
  system: 'beat-kings-indian',
  level: 1,
  side: 'w',
  title: l("Meet the King's Indian from move one", 'Enfrenta la India de Rey desde la primera jugada'),
  intro: l(
    'The King’s Indian gives you the centre and then attacks it. Your answer is the Classical clamp: d5 closes the position, Ne1–d3 reroutes the knight, and your queenside plan starts before Black’s storm arrives.',
    'La India de Rey te cede el centro y luego lo ataca. Tu respuesta es el candado Clásico: d5 cierra la posición, Ce1–d3 reubica el caballo y tu plan en el flanco de dama empieza antes de que llegue la tormenta negra.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'This is the Classical clamp: the centre is closed, your knight is heading to d3, and Black’s bishop on g7 stares at a wall. White’s play is on the queenside — b4, a4, Rc1 — not in the centre.',
        'Este es el candado Clásico: el centro está cerrado, tu caballo se dirige a d3 y el alfil negro de g7 mira una pared. El juego blanco está en el flanco de dama —b4, a4, Tc1—, no en el centro.',
      ),
      arrows: [...arrows('route', 'f3e1 e1d3'), ...arrows('plan', 'b2b4 a2a4')],
      marks: [...marks('key', 'd5'), ...marks('key', 'd3')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the Classical main line. Follow the arrows and read why each move is played.', 'Juega la línea principal Clásica. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same clamp, no arrows.', 'Ahora de memoria. El mismo candado, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6'),
      text: l('Why does White play d5 here instead of dxe5?', '¿Por qué las blancas juegan d5 aquí en vez de dxe5?'),
      options: [
        l('It closes the centre and takes c5 and e5 away from Black’s knights', 'Cierra el centro y les quita c5 y e5 a los caballos negros'),
        l('It prepares c5 and wins the e5 pawn once Black runs out of defenders', 'Prepara c5 y gana el peón de e5 cuando las negras se queden sin defensores'),
        l('It prepares queenside castling, since the king is safer on c1 than on g1', 'Prepara el enroque largo, porque el rey está más seguro en c1 que en g1'),
      ],
      answer: 0,
      why: l(
        'dxe5 opens the position, and the King’s Indian loves open positions: the bishop on g7 and the knights get active. d5 says: no thanks. The centre is closed, your space is permanent, and Black must find a plan that does not involve …e5.',
        'dxe5 abre la posición, y a la India de Rey le encantan las posiciones abiertas: el alfil de g7 y los caballos se activan. d5 dice: no, gracias. El centro está cerrado, tu espacio es permanente y las negras deben encontrar un plan que no incluya …e5.',
      ),
      arrows: arrows('plan', 'd4d5'),
      marks: marks('key', 'd5'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: NA6_LINE, notes: NA6_NOTES, theirNotes: NA6_THEIR, text: l('Black plays …Na6 and …Ng4. Follow the arrows: Bg5, then the calm Bc1.', 'Las negras juegan …Ca6 y …Cg4. Sigue las flechas: Ag5 y luego el tranquilo Ac1.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NA6_LINE, notes: NA6_NOTES, theirNotes: NA6_THEIR, text: l('The …Na6 line from memory.', 'La línea con …Ca6, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NBD7_LINE, notes: NBD7_NOTES, theirNotes: NBD7_THEIR, text: l('Black keeps the c-pawn free with …Nbd7. From memory: Be3, then d5.', 'Las negras mantienen libre el peón c con …Cbd7. De memoria: Ae3 y luego d5.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: BENONI_LINE, notes: BENONI_NOTES, theirNotes: BENONI_THEIR, text: l('Black chooses …c5 and a Benoni structure. From memory: d5, O-O, exd5.', 'Las negras eligen …c5 y una estructura Benoni. De memoria: d5, O-O, exd5.') },
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'Four Black set-ups, one White idea: close the centre with d5, reroute the knight to d3, and play on the queenside. The King’s Indian is only dangerous when the centre is open — keep it shut.',
        'Cuatro estructuras negras, una idea blanca: cerrar el centro con d5, reubicar el caballo en d3 y jugar en el flanco de dama. La India de Rey solo es peligrosa cuando el centro está abierto: mantenlo cerrado.',
      ),
      marks: [...marks('key', 'd5'), ...marks('key', 'c5')],
    },
  ],
}

export const BEAT_KINGS_INDIAN: Lesson[] = [
  BEAT_KID_SETUP,
  {
    id: 'beat-kings-indian-1',
    category: 'systems',
    system: 'beat-kings-indian',
    level: 2,
    side: 'w',
    title: l("King's Indian: the queenside plan", 'India de Rey: el plan de dama'),
    intro: l(
      'Once the centre is closed, the game is a race: Black storms the kingside, you break through on the queenside. Learn the moves that make your side of the race faster.',
      'Con el centro cerrado, la partida es una carrera: las negras asaltan el flanco de rey y tú rompes por el flanco de dama. Aprende las jugadas que hacen más rápida tu parte de la carrera.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Black’s coming plan is …f5–…f4 and a kingside avalanche. Your plan is b4, a4, and c5 or b5. The player who opens a file first usually wins the race — and your file is the c-file.',
          'El plan negro que viene es …f5–…f4 y una avalancha en el flanco de rey. Tu plan es b4, a4 y c5 o b5. El jugador que abre primero una columna suele ganar la carrera, y tu columna es la c.',
        ),
        arrows: [...arrows('plan', 'b2b4 a2a4'), ...arrows('threat', 'f5f4')],
        marks: [...marks('key', 'c5'), ...marks('weak', 'b7')],
      },
      {
        kind: 'quiz',
        fen: MAIN,
        text: l('Why is Black’s …f5 not scary yet?', '¿Por qué …f5 negro todavía no da miedo?'),
        options: [
          l('The centre is closed, so the pawn storm is slow and your queenside play is faster', 'El centro está cerrado, así que la tormenta de peones es lenta y tu juego de dama es más rápido'),
          l('Because …f5 loses a pawn by force to exf5, and Black cannot win it back for many moves', 'Porque …f5 pierde un peón por fuerza tras exf5, y las negras tardan mucho en recuperarlo'),
          l('Because Black has no pieces on the kingside, so the storm has nothing behind it at all', 'Porque las negras no tienen piezas en el flanco de rey, así que la tormenta no tiene nada detrás'),
        ],
        answer: 0,
        why: l(
          'A pawn storm is only fast when the centre is open or the defender has no counterplay. Here d5 has shut the centre, and your b4–c5 plan opens the c-file directly onto Black’s queen and rook. Speed beats space.',
          'Una tormenta de peones solo es rápida cuando el centro está abierto o el defensor no tiene contrajuego. Aquí d5 ha cerrado el centro y tu plan b4–c5 abre la columna c directamente contra la dama y la torre negras. La velocidad vence al espacio.',
        ),
        arrows: arrows('plan', 'b2b4 c4c5'),
      },
      {
        kind: 'puzzle',
        fen: F3_PUZZLE,
        text: l('Black has just played …f5. Find the move that stops …f4 and prepares to meet the storm.', 'Las negras acaban de jugar …f5. Encuentra la jugada que detiene …f4 y prepara la respuesta a la tormenta.'),
        moves: uci(F3_PUZZLE, 'f3'),
        why: l(
          'f3! is the quiet move that takes …f4 away. If Black pushes anyway, exf5 opens the centre while Black’s king is committed to the kingside. The pawn storm needs squares, and f3 denies it the most important one.',
          '¡f3! es la jugada tranquila que le quita …f4. Si las negras empujan igual, exf5 abre el centro mientras el rey negro está comprometido en el flanco de rey. La tormenta necesita casillas, y f3 le niega la más importante.',
        ),
        arrows: [...arrows('plan', 'f2f3'), ...arrows('threat', 'f5f4')],
        marks: marks('key', 'f3'),
      },
      {
        kind: 'quiz',
        fen: F3_PUZZLE,
        text: l('What is the point of f3 beyond stopping …f4?', '¿Cuál es el sentido de f3 además de detener …f4?'),
        options: [
          l('It prepares exf5, opening the centre when Black’s king is committed', 'Prepara exf5, abriendo el centro cuando el rey negro está comprometido'),
          l('It prepares g4 and h4, starting White’s own attack on Black’s king', 'Prepara g4 y h4, iniciando el propio ataque blanco contra el rey negro'),
          l('It frees f2 for the king, so White can walk it to the queenside early', 'Libera f2 para el rey, para que las blancas lo lleven pronto al flanco de dama'),
        ],
        answer: 0,
        why: l(
          'f3 is a two-way move: it stops …f4 and prepares exf5. The moment Black’s king walks into the storm, every central exchange helps you. That is the deeper point of the Classical clamp.',
          'f3 es una jugada de doble filo: detiene …f4 y prepara exf5. En el momento en que el rey negro entra en la tormenta, cada cambio central te ayuda. Ese es el sentido profundo del candado Clásico.',
        ),
        arrows: arrows('plan', 'e4f5'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Rebuild the Classical clamp from move one, ending on the Be3–f3 set-up.', 'Reconstruye el candado Clásico desde la primera jugada, terminando en la estructura Ae3–f3.') },
      {
        kind: 'puzzle',
        fen: H3_PUZZLE,
        text: l('Black has grabbed on f5 and recaptured with the g-pawn. Find the move that wins the knight on g4.', 'Las negras han tomado en f5 y recapturado con el peón g. Encuentra la jugada que gana el caballo de g4.'),
        moves: uci(H3_PUZZLE, 'h3'),
        why: l(
          'h3! attacks the knight on g4, and the knight has no good square: …Nf6 walks into e5, …Nh6 is met by Bxh6, and …Ne5 is met by dxe5. The pawn storm has left the knight stranded.',
          '¡h3! ataca al caballo de g4, y el caballo no tiene buena casilla: …Cf6 cae en e5, …Ch6 recibe Axh6 y …Ce5 recibe dxe5. La tormenta de peones ha dejado al caballo varado.',
        ),
        arrows: arrows('threat', 'h2h3'),
        marks: marks('key', 'g4'),
      },
    ],
  },
  {
    id: 'beat-kings-indian-2',
    category: 'systems',
    system: 'beat-kings-indian',
    level: 3,
    side: 'w',
    title: l("King's Indian traps: the f5 storm and the stranded knight", "Trampas de la India de Rey: la tormenta f5 y el caballo varado"),
    intro: l(
      'The King’s Indian player wants you to panic when …f5 arrives. Learn the two calm answers — exf5 and h3 — and the storm turns into a target.',
      'El jugador de la India de Rey quiere que entres en pánico cuando llega …f5. Aprende las dos respuestas tranquilas —exf5 y h3— y la tormenta se convierte en un objetivo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6 O-O e5 Be3 Ng4 Bg5 f6 Bc1 f5'),
        text: l(
          'Black has spent three moves on …Ng4, …f6 and …f5 to break your kingside. The bill comes due: the knight on g4 is loose and the e5 pawn is pinned to the king’s defence.',
          'Las negras han gastado tres jugadas en …Cg4, …f6 y …f5 para romper tu flanco de rey. La factura llega: el caballo de g4 está suelto y el peón e5 está atado a la defensa del rey.',
        ),
        arrows: arrows('threat', 'f5f4'),
        marks: marks('weak', 'g4'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NA6_LINE, notes: NA6_NOTES, theirNotes: NA6_THEIR, text: l('Play the …Na6 line again, this time watching for the moment the knight lands on g4.', 'Juega otra vez la línea con …Ca6, esta vez atento al momento en que el caballo llega a g4.') },
      {
        kind: 'quiz',
        fen: after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6 O-O e5 Be3 Ng4 Bg5 f6 Bc1 f5'),
        text: l('What is the warning sign that Black’s …f5 storm is premature?', '¿Cuál es la señal de que la tormenta …f5 negra es prematura?'),
        options: [
          l('The knight on g4 has no retreat and the e5 pawn is pinned', 'El caballo de g4 no tiene retirada y el peón e5 está clavado'),
          l('Black has not castled yet, so the king is still stuck in the centre', 'Las negras aún no han enrocado, así que el rey sigue atascado en el centro'),
          l('White has more pawns on the queenside, so the race is already won', 'Las blancas tienen más peones en el flanco de dama, así que la carrera ya está ganada'),
        ],
        answer: 0,
        why: l(
          'A storm is only sound when the pieces behind it are safe. Here …Ng4 has jumped into a square where h3 wins it, and …f6 has weakened e6. The warning sign is not the pawn on f5 — it is the stranded knight.',
          'Una tormenta solo es sana cuando las piezas que la siguen están seguras. Aquí …Cg4 ha saltado a una casilla donde h3 lo gana, y …f6 ha debilitado e6. La señal no es el peón de f5, sino el caballo varado.',
        ),
        arrows: arrows('threat', 'h2h3'),
      },
      {
        kind: 'puzzle',
        fen: EXF5_PUZZLE,
        text: l('Black pushes …f5 to open the kingside. Find the calm capture that turns the storm against him.', 'Las negras empujan …f5 para abrir el flanco de rey. Encuentra la captura tranquila que vuelve la tormenta contra ellas.'),
        moves: uci(EXF5_PUZZLE, 'exf5'),
        why: l(
          'exf5! opens the centre while Black’s king is still the main target. If …gxf5, h3 wins the knight on g4; if Black recaptures with the bishop, your centre is mobile and Black’s attack has lost its fuel.',
          '¡exf5! abre el centro mientras el rey negro sigue siendo el objetivo principal. Si …gxf5, h3 gana el caballo de g4; si las negras recapturan con el alfil, tu centro es móvil y su ataque ha perdido el combustible.',
        ),
        arrows: arrows('plan', 'e4f5'),
        marks: marks('key', 'g4'),
      },
      {
        kind: 'quiz',
        fen: EXF5_PUZZLE,
        text: l('Why does exf5 work even though it opens lines near your own king?', '¿Por qué funciona exf5 aunque abra líneas cerca de tu propio rey?'),
        options: [
          l('Because Black’s king is the one with weakened dark squares and a stranded knight', 'Porque el rey negro es el que tiene casillas negras débiles y un caballo varado'),
          l('Because White’s king is completely safe once the f3 knight covers h2 and g5', 'Porque el rey blanco está totalmente seguro en cuanto el caballo de f3 cubre h2 y g5'),
          l('Because opening lines always favours the side with more space, whatever the kings', 'Porque abrir líneas siempre favorece al bando con más espacio, sean como sean los reyes'),
        ],
        answer: 0,
        why: l(
          'Opening the centre is a calculation, not a mood. Count the kings: Black’s has …f6 and …g6 holes around it, and the g4 knight is loose. Yours has pawns on f2, g3 and h3. The open lines favour the side whose king is safer.',
          'Abrir el centro es un cálculo, no un estado de ánimo. Cuenta los reyes: el negro tiene agujeros en …f6 y …g6, y el caballo de g4 está suelto. El tuyo tiene peones en f2, g3 y h3. Las líneas abiertas favorecen al rey más seguro.',
        ),
        arrows: arrows('plan', 'e4f5'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Rebuild the main clamp and finish on the Be3 position. From memory.', 'Reconstruye el candado principal y termina en la posición con Ae3. De memoria.') },
      {
        kind: 'concept',
        fen: MAIN,
        text: l(
          'Two answers to the storm: f3 stops …f4, and exf5 or h3 punishes a premature …f5. The King’s Indian is a race — but only if you let it be one. Close the centre, then make Black’s pawns the target.',
          'Dos respuestas a la tormenta: f3 detiene …f4, y exf5 o h3 castigan un …f5 prematuro. La India de Rey es una carrera, pero solo si se lo permites. Cierra el centro y luego haz de los peones negros el objetivo.',
        ),
        marks: [...marks('key', 'd5'), ...marks('key', 'f3')],
      },
    ],
  },
]
