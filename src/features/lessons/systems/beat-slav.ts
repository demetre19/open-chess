import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Slav Defense in 10 minutes" (slav__cs54KXnGc-0),
// Rozman "How to Win at Chess" 1–2, "Chess Openings for Beginners", and the Slav chapters
// of Yrjölä/Tella's 1...d6 repertoire (for the Black side of the same structures).
// All teaching text is original.

export const BEAT_SLAV_INFO: SystemInfo = {
  id: 'beat-slav',
  side: 'w',
  family: 'beat',
  counters: 'slav',
  name: { en: 'Beat the Slav', es: 'Contra la Eslava' },
  tagline: {
    en: 'The slow Slav: clamp d5, trade the good bishop, break with e4',
    es: 'La Eslava lenta: fija d5, cambia el buen alfil y rompe con e4',
  },
}

const START = after('')
const MAIN_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qb6 Qxb6 axb6 Nc3 e6 Bb5+ Nc6'
const OPEN_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 Bb7 Nc3'
const SEMI_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 e6 Nc3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 e4'
const SCHLECHTER_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 g6 Nc3 Bg7 Be2 O-O O-O Bf5 cxd5 cxd5 Qb3'
const SAFE_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 c4 Bc2'
const TRAP_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qb6 Qxb6 axb6 Nc3 e6 Bb5+ Nc6 Ne5'
const OPEN_PUZZLE = after('d4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 Bb7 Nc3 Nbd7')
const PUSH_PUZZLE = after('d4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 Bb7 Nc3 Nbd7 e4 b4')
const NE5_PUZZLE = after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qb6 Qxb6 axb6 Nc3 e6 Bb5+ Nc6')
const MAIN = after(MAIN_LINE)
const OPEN = after(OPEN_LINE)
const TRAP = after(TRAP_LINE)

const MAIN_NOTES = {
  0: l('d4 takes the centre; every Slav decision is about d5.', 'd4 ocupa el centro; toda decisión eslava gira en torno a d5.'),
  2: l('c4 challenges d5 at once.', 'c4 desafía d5 de inmediato.'),
  4: l('Nf3 develops and supports the e5 and d4 squares.', 'Cf3 desarrolla y apoya las casillas e5 y d4.'),
  6: l('e3 is the slow Slav: solid, low-theory, and it opens the bishop’s road to c4.', 'e3 es la Eslava lenta: sólida, con poca teoría y abre el camino del alfil a c4.'),
  8: l('Trade on d5 while Black’s bishop is on f5; the recapture opens the c-file.', 'Cambia en d5 mientras el alfil negro está en f5; la recaptura abre la columna c.'),
  10: l('Qb3 hits b7 and d5 and forces Black to answer.', 'Db3 ataca b7 y d5 y obliga a las negras a responder.'),
  12: l('Qxb6! removes Black’s active queen and leaves doubled b-pawns.', '¡Dxb6! elimina la dama activa negra y deja peones b doblados.'),
  14: l('Nc3 develops and eyes d5 and e4.', 'Cc3 desarrolla y mira a d5 y e4.'),
  16: l('Bb5+ uses the e6 pawn: the check gains time and pins the c6 knight.', 'Ab5+ aprovecha el peón e6: el jaque gana tiempo y clava al caballo de c6.'),
}
const MAIN_THEIR = {
  1: l('Black guards d5 with c6 — the Slav bodyguard.', 'Las negras defienden d5 con c6: el guardaespaldas eslavo.'),
  3: l('…c6 supports d5 without locking in the light bishop.', '…c6 sostiene d5 sin encerrar al alfil claro.'),
  5: l('…Nf6 develops and hits e4.', '…Cf6 desarrolla y golpea e4.'),
  7: l('…Bf5 gets the bishop outside before …e6.', '…Af5 saca el alfil antes de …e6.'),
  9: l('…cxd5 recaptures and keeps a pawn on d5.', '…cxd5 recaptura y mantiene un peón en d5.'),
  11: l('…Qb6 challenges the queen and eyes b2.', '…Db6 desafía a la dama y mira a b2.'),
  13: l('…axb6 recaptures away from the centre, leaving doubled b-pawns.', '…axb6 recaptura lejos del centro y deja peones b doblados.'),
  15: l('…e6 opens the bishop and prepares …Nc6.', '…e6 abre el alfil y prepara …Cc6.'),
  17: l('…Nc6 blocks the check and develops.', '…Cc6 bloquea el jaque y desarrolla.'),
}
const OPEN_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('Bxc4 recaptures with the bishop, aiming at f7.', 'Axc4 recaptura con el alfil, apuntando a f7.'),
  10: l('O-O: king safe before the centre opens.', 'O-O: rey seguro antes de que se abra el centro.'),
  12: l('Qe2 supports e4 and connects the rooks.', 'De2 apoya e4 y conecta las torres.'),
  14: l('Rd1 puts the rook on the d-file and backs d4.', 'Td1 pone la torre en la columna d y respalda d4.'),
  16: l('Bb3 keeps the bishop on the a2–g8 diagonal and avoids …c4.', 'Ab3 mantiene el alfil en la diagonal a2–g8 y evita …c4.'),
  18: l('Nc3 completes development and prepares e4.', 'Cc3 completa el desarrollo y prepara e4.'),
}
const OPEN_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: l('…dxc4 grabs the pawn and frees the position.', '…dxc4 toma el peón y libera la posición.'),
  9: l('…e6 opens the bishop and prepares …c5.', '…e6 abre el alfil y prepara …c5.'),
  11: l('…c5 hits d4 and claims space.', '…c5 golpea d4 y reclama espacio.'),
  13: l('…a6 prepares …b5.', '…a6 prepara …b5.'),
  15: l('…b5 gains queenside space and kicks the bishop.', '…b5 gana espacio en el flanco de dama y expulsa al alfil.'),
  17: l('…Bb7 develops and eyes the long diagonal.', '…Ab7 desarrolla y mira la gran diagonal.'),
}
const SEMI_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('Nc3 develops and supports e4.', 'Cc3 desarrolla y apoya e4.'),
  10: l('Bd3 aims at h7 and prepares the e4 break.', 'Ad3 apunta a h7 y prepara la ruptura e4.'),
  12: l('Bxc4 recaptures; the bishop is active on the a2–g8 diagonal.', 'Axc4 recaptura; el alfil está activo en la diagonal a2–g8.'),
  14: l('Bd3 retreats to the diagonal — the e4 break is coming.', 'Ad3 se retira a la diagonal: la ruptura e4 ya viene.'),
  16: l('e4! strikes in the centre before Black finishes …c5.', '¡e4! golpea en el centro antes de que las negras completen …c5.'),
}
const SEMI_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: l('…e6 builds the Semi-Slav triangle.', '…e6 construye el triángulo Semi-Eslavo.'),
  9: l('…Nbd7 supports e5 and c5 and prepares …dxc4.', '…Cbd7 apoya e5 y c5 y prepara …dxc4.'),
  11: l('…dxc4 grabs the pawn.', '…dxc4 toma el peón.'),
  13: l('…b5 gains space and holds c4.', '…b5 gana espacio y sostiene c4.'),
  15: l('…Bb7 develops and pressures e4.', '…Ab7 desarrolla y presiona e4.'),
}
const SCHLECHTER_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('Nc3 develops and supports the centre.', 'Cc3 desarrolla y apoya el centro.'),
  10: l('Be2 is flexible and avoids …Bg4 pins.', 'Ae2 es flexible y evita las clavadas …Ag4.'),
  12: l('O-O: king safe before the c-file opens.', 'O-O: rey seguro antes de que se abra la columna c.'),
  14: l('cxd5 opens the c-file and fixes Black’s d5 pawn.', 'cxd5 abre la columna c y fija el peón d5 negro.'),
  16: l('Qb3 hits b7 and d5.', 'Db3 ataca b7 y d5.'),
}
const SCHLECHTER_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: l('…g6 prepares the fianchetto.', '…g6 prepara el fianchetto.'),
  9: l('…Bg7 puts the bishop on the long diagonal.', '…Ag7 coloca el alfil en la gran diagonal.'),
  11: l('…O-O: Black castles before committing the centre.', '…O-O: las negras enrocan antes de comprometer el centro.'),
  13: l('…Bf5 gets the bishop outside before …e6.', '…Af5 saca el alfil antes de …e6.'),
  15: l('…cxd5 recaptures and keeps the centre balanced.', '…cxd5 recaptura y mantiene equilibrado el centro.'),
}
const SAFE_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: OPEN_NOTES[8],
  10: OPEN_NOTES[10],
  12: OPEN_NOTES[12],
  14: OPEN_NOTES[14],
  16: l('Bb3 keeps the bishop on the a2–g8 diagonal — but now …c4 can hit it.', 'Ab3 mantiene el alfil en la diagonal a2–g8, pero ahora …c4 puede golpearlo.'),
  18: l('Bc2! steps back before …c4 traps the bishop on b3.', '¡Ac2! retrocede antes de que …c4 atrape al alfil en b3.'),
}
const SAFE_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: MAIN_THEIR[5],
  7: OPEN_THEIR[7],
  9: OPEN_THEIR[9],
  11: OPEN_THEIR[11],
  13: OPEN_THEIR[13],
  15: OPEN_THEIR[15],
  17: l('…c4 kicks the bishop and tries to fix the queenside.', '…c4 expulsa al alfil e intenta fijar el flanco de dama.'),
}
const TRAP_NOTES = {
  ...MAIN_NOTES,
  18: l('Ne5! the knight lands on the square the e6 pawn cannot cover.', '¡Ce5! el caballo aterriza en la casilla que el peón e6 no cubre.'),
}
const TRAP_THEIR = {
  ...MAIN_THEIR,
  17: l('…Nc6 blocked the check but left e5 unguarded.', '…Cc6 bloqueó el jaque pero dejó e5 sin vigilancia.'),
}

const BEAT_SLAV_SETUP: Lesson = {
  id: 'beat-slav-setup',
  category: 'systems',
  system: 'beat-slav',
  level: 1,
  side: 'w',
  title: l('Meet the Slav from move one', 'Enfrenta la Eslava desde la primera jugada'),
  intro: l(
    'The Slav is solid because d5 is guarded by c6 and the light bishop escapes. Your answer is the slow Slav: e3, trade on d5, and make the c-file and the e4 break your weapons. Play it by hand first.',
    'La Eslava es sólida porque d5 está defendido por c6 y el alfil claro escapa. Tu respuesta es la Eslava lenta: e3, cambia en d5 y haz de la columna c y la ruptura e4 tus armas. Juégala primero con tus manos.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'This is the position you are aiming for: the queens are off, Black’s b-pawns are doubled, and your bishop on b5 pins the knight. White has a clean, practical edge.',
        'Esta es la posición a la que vas: damas cambiadas, peones b negros doblados y tu alfil en b5 clavando al caballo. Las blancas tienen una ventaja limpia y práctica.',
      ),
      arrows: arrows('key', 'b5c6'),
      marks: [...marks('key', 'd5'), ...marks('weak', 'b6 b7')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the main slow-Slav line. Follow the arrows and read why each move is played.', 'Juega la línea principal de la Eslava lenta. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same line, no arrows.', 'Ahora de memoria. La misma línea, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 d5 c4 c6 Nf3 Nf6'),
      text: l('Why does White choose e3 here instead of Nc3?', '¿Por qué las blancas eligen e3 aquí en vez de Cc3?'),
      options: [
        l('It keeps the centre solid, avoids the Open Slav’s theory, and opens the bishop’s road to c4', 'Mantiene sólido el centro, evita la teoría de la Eslava Abierta y abre el camino del alfil a c4'),
        l('It wins the d5 pawn at once, because cxd5 cxd5 Qb3 hits b7 and d5 at the same time', 'Gana el peón de d5 de inmediato, porque cxd5 cxd5 Db3 golpea b7 y d5 a la vez'),
        l('It prepares queenside castling, since the king is safer on c1 when the centre stays closed', 'Prepara el enroque largo, porque el rey está más seguro en c1 si el centro sigue cerrado'),
      ],
      answer: 0,
      why: l(
        'Nc3 invites …dxc4 and a sharp Open Slav. e3 says: I will recapture on c4 with the bishop, develop normally, and play e4 when the time is right. The price is a slower start — the reward is a position you understand.',
        'Cc3 invita a …dxc4 y a una Eslava Abierta afilada. e3 dice: recapturaré en c4 con el alfil, desarrollaré con normalidad y jugaré e4 cuando toque. El precio es un inicio más lento; la recompensa es una posición que entiendes.',
      ),
      arrows: [...arrows('plan', 'e2e3'), ...arrows('route', 'f1c4')],
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: OPEN_LINE, notes: OPEN_NOTES, theirNotes: OPEN_THEIR, text: l('Black takes on c4. Follow the arrows: recapture, castle, then hit d4’s defenders.', 'Las negras toman en c4. Sigue las flechas: recaptura, enroca y luego golpea a los defensores de d4.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: OPEN_LINE, notes: OPEN_NOTES, theirNotes: OPEN_THEIR, text: l('The Open Slav answer from memory.', 'La respuesta contra la Eslava Abierta, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: SEMI_LINE, notes: SEMI_NOTES, theirNotes: SEMI_THEIR, text: l('Black builds the Semi-Slav triangle. From memory: Bd3, Bxc4, and the e4 break.', 'Las negras construyen el triángulo Semi-Eslavo. De memoria: Ad3, Axc4 y la ruptura e4.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: SCHLECHTER_LINE, notes: SCHLECHTER_NOTES, theirNotes: SCHLECHTER_THEIR, text: l('Black fianchettoes with …g6. From memory: Be2, O-O, cxd5, Qb3.', 'Las negras fianchettan con …g6. De memoria: Ae2, O-O, cxd5, Db3.') },
    {
      kind: 'concept',
      fen: MAIN,
      text: l(
        'Four Black set-ups, one White method: e3, trade on d5, develop the bishop to c4 or b5, and use the c-file and the e4 break. The Slav is solid — but it is also passive if you never ask it a question.',
        'Cuatro estructuras negras, un método blanco: e3, cambiar en d5, desarrollar el alfil a c4 o b5 y usar la columna c y la ruptura e4. La Eslava es sólida, pero también pasiva si nunca le haces una pregunta.',
      ),
      marks: [...marks('key', 'd5'), ...marks('key', 'c4')],
    },
  ],
}

export const BEAT_SLAV: Lesson[] = [
  BEAT_SLAV_SETUP,
  {
    id: 'beat-slav-1',
    category: 'systems',
    system: 'beat-slav',
    level: 2,
    side: 'w',
    title: l('Slav: the c-file and the e4 break', 'Eslava: la columna c y la ruptura e4'),
    intro: l(
      'The Slav’s structure has two soft spots: the d5 pawn is a permanent target, and the b7 pawn is loose once the light bishop leaves. Learn the plans that turn those spots into an advantage.',
      'La estructura eslava tiene dos puntos blandos: el peón d5 es un objetivo permanente y el peón b7 queda suelto cuando el alfil claro sale. Aprende los planes que convierten esos puntos en ventaja.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qb6 Qxb6 axb6'),
        text: l(
          'After the queen trade, Black’s b6-pawns are doubled and the d5 pawn is fixed. Your rook belongs on the c-file, your knight on c3 or e5, and the e4 break comes when Black’s pieces are tied to d5.',
          'Tras el cambio de damas, los peones b6 negros están doblados y el peón d5 queda fijo. Tu torre pertenece a la columna c, tu caballo a c3 o e5, y la ruptura e4 llega cuando las piezas negras están atadas a d5.',
        ),
        arrows: [...arrows('route', 'a1c1'), ...arrows('plan', 'e3e4')],
        marks: [...marks('weak', 'b6'), ...marks('key', 'd5')],
      },
      {
        kind: 'quiz',
        fen: after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qb6'),
        text: l('Why is Qxb6 the right move, not Qxd5?', '¿Por qué Dxb6 es la jugada correcta y no Dxd5?'),
        options: [
          l('It removes Black’s active queen and leaves doubled b-pawns', 'Elimina la dama activa negra y deja peones b doblados'),
          l('It wins a second pawn, because b7 drops right after the trade', 'Gana un segundo peón, porque b7 cae justo después del cambio'),
          l('It avoids Qxd5, which only trades queens and lets Black equalise', 'Evita Dxd5, que solo cambia damas y deja igualar a las negras'),
        ],
        answer: 0,
        why: l(
          'Qxd5?? loses the queen to …Bxc2+ or …Nc6. Qxb6 is a real trade: Black must recapture with the a-pawn, and those doubled b-pawns become targets for the rest of the game. You are not trying to win material here — you are improving the structure.',
          'Dxd5?? pierde la dama por …Axc2+ o …Cc6. Dxb6 es un cambio real: las negras deben recapturar con el peón a, y esos peones b doblados se vuelven objetivos el resto de la partida. Aquí no buscas ganar material: mejoras la estructura.',
        ),
        arrows: arrows('key', 'b3b6'),
      },
      {
        kind: 'concept',
        fen: OPEN,
        text: l(
          'In the Open Slav the c-file is already half-open and your bishop is on the a2–g8 diagonal. The plan is Rd1, Nc3, and e4 — the break that finally challenges Black’s d5 pawn.',
          'En la Eslava Abierta la columna c ya está medio abierta y tu alfil está en la diagonal a2–g8. El plan es Td1, Cc3 y e4: la ruptura que por fin desafía el peón d5 negro.',
        ),
        arrows: [...arrows('plan', 'e3e4'), ...arrows('route', 'f1d1')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_PUZZLE,
        text: l('Black has just played …Nbd7. Find the central break that punishes the loose d5 pawn.', 'Las negras acaban de jugar …Cbd7. Encuentra la ruptura central que castiga el peón d5 suelto.'),
        moves: uci(OPEN_PUZZLE, 'e4'),
        why: l(
          'e4! hits d5 and opens the position while Black’s king is still in the centre. If Black takes, Bxd5 wins the pawn back with a dominant bishop; if Black pushes …b4, e5 gains even more space.',
          '¡e4! golpea d5 y abre la posición mientras el rey negro sigue en el centro. Si las negras toman, Axd5 recupera el peón con un alfil dominante; si empujan …b4, e5 gana aún más espacio.',
        ),
        arrows: arrows('plan', 'e3e4'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: OPEN_PUZZLE,
        text: l('Why does e4 work even though Black’s pawn on b5 can push to b4?', '¿Por qué funciona e4 aunque el peón negro de b5 pueda avanzar a b4?'),
        options: [
          l('Because the centre opens first and Black’s king is still uncastled', 'Porque el centro se abre primero y el rey negro sigue sin enrocar'),
          l('Because …b4 simply loses a pawn by force to Na4 and then Qxb4', 'Porque …b4 simplemente pierde un peón por fuerza tras Ca4 y luego Dxb4'),
          l('Because White can ignore the queenside completely in the Slav', 'Porque en la Eslava las blancas pueden ignorar por completo el flanco de dama'),
        ],
        answer: 0,
        why: l(
          'A wing attack is only dangerous when the centre is closed. Here e4 opens the centre immediately, and Black’s king is still on e8. That is the general rule against the Slav: answer a queenside push with a central break, not with panic.',
          'Un ataque de flanco solo es peligroso cuando el centro está cerrado. Aquí e4 abre el centro de inmediato y el rey negro sigue en e8. Esa es la regla general contra la Eslava: responde a un empuje de dama con una ruptura central, no con pánico.',
        ),
        arrows: arrows('plan', 'e3e4'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: OPEN_LINE, notes: OPEN_NOTES, theirNotes: OPEN_THEIR, text: l('Rebuild the Open Slav plan from move one, ending on the Rd1–Nc3–e4 setup.', 'Reconstruye el plan de la Eslava Abierta desde la primera jugada, terminando en la estructura Td1–Cc3–e4.') },
      {
        kind: 'puzzle',
        fen: PUSH_PUZZLE,
        text: l('Black pushes …b4 to kick your knight. Find the move that turns the wing attack into a central breakthrough.', 'Las negras empujan …b4 para expulsar a tu caballo. Encuentra la jugada que convierte el ataque de flanco en una ruptura central.'),
        moves: uci(PUSH_PUZZLE, 'e5'),
        why: l(
          'e5! hits the f6 knight and opens the a2–g8 diagonal for your bishop. If Black takes on e5, Bxe5 wins a piece; if the knight retreats, d5 falls and your centre rolls forward.',
          '¡e5! golpea al caballo de f6 y abre la diagonal a2–g8 para tu alfil. Si las negras toman en e5, Axe5 gana una pieza; si el caballo retrocede, d5 cae y tu centro avanza.',
        ),
        arrows: arrows('plan', 'e4e5'),
        marks: marks('key', 'f6'),
      },
    ],
  },
  {
    id: 'beat-slav-2',
    category: 'systems',
    system: 'beat-slav',
    level: 3,
    side: 'w',
    title: l('Slav traps: the b3 bishop and the e5 break', 'Trampas eslavas: el alfil de b3 y la ruptura e5'),
    intro: l(
      'The Slav player’s favourite trick is …b5–…c4, trapping the bishop on b3. Learn to see it coming, step back with Bc2, and then turn the same queenside space into a target with e5.',
      'El truco favorito del jugador eslavo es …b5–…c4, atrapando al alfil en b3. Aprende a verlo venir, retrocede con Ac2 y luego convierte ese mismo espacio de dama en un objetivo con e5.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Bb3 b5 Nc3'),
        text: l(
          'Black’s …b5 is not just space: it prepares …c4. The moment that pawn lands, your bishop on b3 has only one safe square. See the trap before it closes.',
          'El …b5 negro no es solo espacio: prepara …c4. En el momento en que ese peón llega, tu alfil de b3 solo tiene una casilla segura. Ve la trampa antes de que se cierre.',
        ),
        arrows: [...arrows('threat', 'c5c4'), ...arrows('route', 'b3c2')],
        marks: marks('weak', 'b3'),
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: SAFE_LINE, notes: SAFE_NOTES, theirNotes: SAFE_THEIR, text: l('Play the safe road: …b5, …c4, and the calm Bc2. From memory.', 'Juega el camino seguro: …b5, …c4 y el tranquilo Ac2. De memoria.') },
      {
        kind: 'quiz',
        fen: after('d4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Bb3 b5 Nc3 c4'),
        text: l('What is the warning sign that …c4 is coming?', '¿Cuál es la señal de que …c4 se acerca?'),
        options: [
          l('Black’s b-pawn has advanced and the c5 pawn is ready to push', 'El peón b negro ha avanzado y el peón c5 está listo para empujar'),
          l('Black has traded queens, so pawn moves no longer cost time', 'Las negras han cambiado damas, así que las jugadas de peón ya no cuestan tiempo'),
          l('White has castled kingside, so the queenside is left undefended', 'Las blancas han enrocado corto, así que el flanco de dama queda indefenso'),
        ],
        answer: 0,
        why: l(
          'The …b5 pawn is the trigger. Once it is supported by …c5 and the c-pawn can advance without being taken, the bishop on b3 is the target. Bc2 steps out of the pawn’s path and keeps the bishop active on the b1–h7 diagonal.',
          'El peón …b5 es el detonante. Cuando está apoyado por …c5 y el peón c puede avanzar sin ser capturado, el alfil de b3 es el objetivo. Ac2 sale del camino del peón y mantiene el alfil activo en la diagonal b1–h7.',
        ),
        arrows: arrows('threat', 'c5c4'),
      },
      {
        kind: 'puzzle',
        fen: NE5_PUZZLE,
        text: l('Black’s last move …Nc6 blocked the check but left a square unguarded. Punish it.', 'La última jugada negra …Cc6 bloqueó el jaque pero dejó una casilla sin vigilancia. Castígalo.'),
        moves: uci(NE5_PUZZLE, 'Ne5'),
        why: l(
          'Ne5! the knight is supported by d4 and cannot be kicked by …f6 without weakening the king. Black’s e6 pawn is pinned by the bishop on b5, so the knight on e5 is a permanent thorn.',
          '¡Ce5! el caballo está apoyado por d4 y no puede ser expulsado con …f6 sin debilitar al rey. El peón e6 negro está clavado por el alfil de b5, así que el caballo de e5 es una espina permanente.',
        ),
        arrows: arrows('key', 'f3e5'),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'quiz',
        fen: NE5_PUZZLE,
        text: l('Why can Black not simply play …f6 to kick the knight?', '¿Por qué no puede Black jugar simplemente …f6 para expulsar al caballo?'),
        options: [
          l('Because …f6 weakens e6 and the knight on e5 cannot be taken', 'Porque …f6 debilita e6 y el caballo de e5 no se puede tomar'),
          l('Because …f6 is illegal while the bishop sits on b5 giving check', 'Porque …f6 es ilegal mientras el alfil está en b5 dando jaque'),
          l('Because the f-pawn is needed to guard g6 against the queen', 'Porque el peón f hace falta para proteger g6 de la dama'),
        ],
        answer: 0,
        why: l(
          'The e6 pawn is pinned against the king by Bb5. …f6 would not remove the knight and would leave e6 hanging. That is the practical value of the check: it creates a square your knight can occupy for the rest of the game.',
          'El peón e6 está clavado contra el rey por Ab5. …f6 no eliminaría al caballo y dejaría e6 colgando. Ese es el valor práctico del jaque: crea una casilla que tu caballo puede ocupar el resto de la partida.',
        ),
        arrows: [...arrows('key', 'b5e8'), ...arrows('threat', 'f7f6')],
      },
      { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: TRAP_LINE, notes: TRAP_NOTES, theirNotes: TRAP_THEIR, text: l('Now play the trap line yourself, finishing with Ne5. From memory.', 'Ahora juega tú la línea de la trampa, terminando con Ce5. De memoria.') },
      {
        kind: 'concept',
        fen: TRAP,
        text: l(
          'Two Slav traps, two answers: against …b5–…c4, step back with Bc2 and keep the bishop; against a passive …Nc6, plant the knight on e5. Never defend the Slav with fear — always with a concrete square.',
          'Dos trampas eslavas, dos respuestas: contra …b5–…c4, retrocede con Ac2 y conserva el alfil; contra un …Cc6 pasivo, planta el caballo en e5. Nunca defiendas la Eslava con miedo, sino con una casilla concreta.',
        ),
        marks: [...marks('key', 'c2'), ...marks('key', 'e5')],
      },
    ],
  },
]
