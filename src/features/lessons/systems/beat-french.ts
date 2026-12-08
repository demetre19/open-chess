import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the French Defense" (french__5pec-u6PSvA),
// Rozman "How to Win at Chess" 1–2 (pawn chains, the bad bishop, the IQP),
// Silman "Reassess Your Chess" (imbalances), "Chess Openings for Beginners",
// and Ochess trap notes (Qa5+ fork, Qe4 double attack). All teaching text is original.

const START = after('')

// The Tarrasch: 3.Nd2 sidesteps the Winawer pin, keeps c3 free for the pawn and
// supports e4. Black's ...c5 break is met by trading on d5 and pressuring the IQP.
const MAIN = 'e4 e6 d4 d5 Nd2 c5 Ngf3 Nc6 exd5 exd5 Bb5 Bd6 dxc5 Bxc5 O-O Nge7 Nb3 Bd6'
const MAIN_NOTES = {
  0: l('Take the centre; the French will hit d4, so e4 must be ready to advance.', 'Ocupa el centro; la Francesa golpeará d4, así que e4 debe estar listo para avanzar.'),
  2: l('Build the big centre before Black’s …c5 hits it.', 'Construye el gran centro antes de que …c5 lo golpee.'),
  4: l('The Tarrasch knight: it supports e4, keeps c3 free for the pawn, and dodges the …Bb4 pin.', 'El caballo Tarrasch: apoya e4, deja c3 libre para el peón y evita la clavada …Ab4.'),
  6: l('The second knight supports d4 and prepares e5 if Black allows it.', 'El segundo caballo apoya d4 y prepara e5 si las negras lo permiten.'),
  8: l('Trade on d5: Black’s pawn leaves the centre and d5 becomes the target.', 'Cambia en d5: el peón negro deja el centro y d5 se vuelve el objetivo.'),
  10: l('The bishop pins the c6 knight and pressures the d5 pawn.', 'El alfil clava al caballo de c6 y presiona el peón de d5.'),
  12: l('Take the c5 pawn: Black’s bishop must recapture and d5 is left isolated.', 'Toma el peón de c5: el alfil negro debe recapturar y d5 queda aislado.'),
  14: l('Castle before opening the position; the king must be safe for the middlegame.', 'Enroca antes de abrir la posición; el rey debe estar seguro para el medio juego.'),
  16: l('The knight steps aside and eyes c5/d4; the bishop on c5 is the target.', 'El caballo se aparta y mira c5/d4; el alfil de c5 es el objetivo.'),
}
const MAIN_THEIR = {
  1: l('Black prepares …d5 and keeps the c8 bishop behind the chain for now.', 'Las negras preparan …d5 y dejan por ahora el alfil de c8 detrás de la cadena.'),
  3: l('Black claims the centre and challenges e4.', 'Las negras ocupan el centro y desafían e4.'),
  5: l('Black hits the base of your centre immediately — the French’s main break.', 'Las negras golpean de inmediato la base de tu centro: la ruptura principal francesa.'),
  7: l('Black develops and adds a second attacker to d5/d4.', 'Las negras desarrollan y añaden un segundo atacante a d5/d4.'),
  9: l('Black recaptures with the pawn, keeping a central pawn but leaving d5 alone.', 'Las negras recapturan con el peón y conservan un peón central, pero dejan d5 solo.'),
  11: l('Black develops actively and eyes h2; the bishop also supports …c5 ideas.', 'Las negras desarrollan activamente y miran h2; el alfil también apoya ideas de …c5.'),
  13: l('Black recaptures toward the centre and accepts an isolated d5 pawn.', 'Las negras recapturan hacia el centro y aceptan un peón de d5 aislado.'),
  15: l('Black develops the knight toward f5/g6, where it can blockade or attack d4.', 'Las negras llevan el caballo hacia f5/g6, donde puede bloquear o atacar d4.'),
  17: l('Black drops the bishop back, keeping it on the a7–g1 diagonal.', 'Las negras retiran el alfil y lo mantienen en la diagonal a7–g1.'),
}

const NF6 = 'e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6 exf6 Nxf6 Nf3 Bd6 O-O O-O'
const NF6_NOTES = {
  0: l('e4: the French starts the same way.', 'e4: la Francesa empieza igual.'),
  2: l('d4 builds the centre before …c5 arrives.', 'd4 construye el centro antes de que llegue …c5.'),
  4: l('Nd2: the Tarrasch knight, ready to support e4.', 'Cd2: el caballo Tarrasch, listo para apoyar e4.'),
  6: l('The pawn takes space and kicks the f6 knight; the chain points at d6.', 'El peón gana espacio y expulsa al caballo de f6; la cadena apunta a d6.'),
  8: l('The bishop eyes h7 and supports the e5 pawn.', 'El alfil mira h7 y apoya el peón de e5.'),
  10: l('c3 supports d4 and prepares to meet …cxd4 with cxd4.', 'c3 apoya d4 y prepara responder a …cxd4 con cxd4.'),
  12: l('The knight heads for f4/g3 and supports d4; it also clears c1 for the bishop.', 'El caballo va hacia f4/g3 y apoya d4; también despeja c1 para el alfil.'),
  14: l('Recapture: d4 is now the base of the chain and the c-file opens.', 'Recaptura: d4 es ahora la base de la cadena y se abre la columna c.'),
  16: l('Take on f6: Black’s …f6 break is answered by opening the e-file.', 'Toma en f6: la ruptura …f6 negra se responde abriendo la columna e.'),
  18: l('The knight returns to f3, covering d4 and attacking the backward e6/d6 pawns.', 'El caballo vuelve a f3, cubre d4 y ataca los peones retrasados de e6/d6.'),
  20: l('Castle: the king leaves the centre before the position opens.', 'Enroca: el rey sale del centro antes de que se abra la posición.'),
}
const NF6_THEIR = {
  1: l('Black prepares …d5.', 'Las negras preparan …d5.'),
  3: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  5: l('Black develops and attacks e4, inviting you to advance or defend.', 'Las negras desarrollan y atacan e4, invitándote a avanzar o defender.'),
  7: l('Black retreats the knight and prepares …c5 against your chain.', 'Las negras retiran el caballo y preparan …c5 contra tu cadena.'),
  9: l('Black hits the base of the chain: the standard French counter.', 'Las negras golpean la base de la cadena: el contraataque francés estándar.'),
  11: l('Black adds a second attacker to d4.', 'Las negras añaden un segundo atacante a d4.'),
  13: l('Black trades on d4 to loosen the chain.', 'Las negras cambian en d4 para aflojar la cadena.'),
  15: l('Black attacks the head of the chain with the second French break.', 'Las negras atacan la cabeza de la cadena con la segunda ruptura francesa.'),
  17: l('Black recaptures and challenges your e5 pawn.', 'Las negras recapturan y desafían tu peón de e5.'),
  19: l('Black develops and eyes h2, preparing to castle.', 'Las negras desarrollan y miran h2, preparando el enroque.'),
  21: l('Black castles; the race between the two kings begins.', 'Las negras enrocan; empieza la carrera entre los dos reyes.'),
}

const RUB = 'e4 e6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 Be7 O-O O-O'
const RUB_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('d4 claims the centre.', 'd4 ocupa el centro.'),
  4: l('Nd2 keeps the Tarrasch shape.', 'Cd2 mantiene la estructura Tarrasch.'),
  6: l('Recapture: the knight on e4 is active and the e-file is open.', 'Recaptura: el caballo de e4 está activo y la columna e está abierta.'),
  8: l('Develop and cover d4/e5; the knight also prepares Nxf6+.', 'Desarrolla y cubre d4/e5; el caballo también prepara Cxf6+.'),
  10: l('Trade the knight: Black’s recapture leaves the e-file and d5 as targets.', 'Cambia el caballo: la recaptura negra deja la columna e y d5 como objetivos.'),
  12: l('The bishop takes the b1–h7 diagonal and eyes the kingside.', 'El alfil ocupa la diagonal b1–h7 y mira al flanco de rey.'),
  14: l('Castle and connect the rooks.', 'Enroca y conecta las torres.'),
}
const RUB_THEIR = {
  1: l('Black prepares …d5.', 'Las negras preparan …d5.'),
  3: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  5: l('Black takes the e4 pawn, the French’s central trade.', 'Las negras toman el peón de e4, el cambio central francés.'),
  7: l('Black develops and prepares …Ngf6 to challenge the e4 knight.', 'Las negras desarrollan y preparan …Cgf6 para desafiar al caballo de e4.'),
  9: l('Black develops and attacks e4 again.', 'Las negras desarrollan y atacan e4 de nuevo.'),
  11: l('Black recaptures with the knight, keeping the structure intact.', 'Las negras recapturan con el caballo y mantienen intacta la estructura.'),
  13: l('Black develops and prepares to castle.', 'Las negras desarrollan y preparan el enroque.'),
  15: l('Black castles; the position is symmetrical but your bishop is more active.', 'Las negras enrocan; la posición es simétrica pero tu alfil es más activo.'),
}

const CXD4 = 'e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4 Nxd4 dxe4 Nxe4 Nf6 Nxf6+ Qxf6 Nb5'
const CXD4_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('d4.', 'd4.'),
  4: l('Nd2.', 'Cd2.'),
  6: l('The second knight supports d4.', 'El segundo caballo apoya d4.'),
  8: l('Recapture: the knight on d4 is a rock, and …dxe4 will not win a pawn.', 'Recaptura: el caballo de d4 es una roca, y …dxe4 no ganará un peón.'),
  10: l('Recapture: the knight on e4 hits f6 and d6.', 'Recaptura: el caballo de e4 golpea f6 y d6.'),
  12: l('Trade before Black untangles; the queen recapture blocks the d8–h4 diagonal.', 'Cambia antes de que las negras se desenreden; la recaptura de dama bloquea la diagonal d8–h4.'),
  14: l('The knight heads for c7/d6 and steps away from …Qe5 ideas.', 'El caballo apunta a c7/d6 y se aparta de las ideas …De5.'),
}
const CXD4_THEIR = {
  1: l('Black prepares …d5.', 'Las negras preparan …d5.'),
  3: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  5: l('Black hits d4 at once.', 'Las negras golpean d4 de inmediato.'),
  7: l('Black trades on d4 to open the c-file and free the position.', 'Las negras cambian en d4 para abrir la columna c y liberar la posición.'),
  9: l('Black takes the e4 pawn, hoping the knight recapture leaves d4 loose.', 'Las negras toman el peón de e4, esperando que la recaptura del caballo deje d4 flojo.'),
  11: l('Black develops and attacks e4.', 'Las negras desarrollan y atacan e4.'),
  13: l('Black recaptures with the queen, keeping the pawns intact but exposing the queen.', 'Las negras recapturan con la dama: conservan los peones pero exponen a la dama.'),
}

const MAIN_FEN = after(MAIN)
const NF6_FEN = after(NF6)
const FR_TRAP = after('e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4 Nxd4 dxe4 Nxe4 Nf6 Bg5')
const FR_QE4 = after('e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Nbd7 Bd3 Be7 Nxf6+ Nxf6 Nf3 O-O Qe2 b6 Bxf6 Bxf6')
const FR_IQP = after('e4 e6 d4 d5 Nd2 c5 Ngf3 Nc6 exd5 exd5 Bb5')

const BEAT_FRENCH_SETUP: Lesson = {
  id: 'beat-french-setup',
  category: 'systems',
  system: 'beat-french',
  level: 1,
  side: 'w',
  title: l('Beat the French: the Tarrasch from move one', 'Contra la Francesa: el Tarrasch desde la primera jugada'),
  intro: l(
    'The French builds a wall and hits d4 with …c5. You answer with the Tarrasch: 3.Nd2 supports e4, keeps c3 free and sidesteps the …Bb4 pin. Play the main lines by hand, then from memory.',
    'La Francesa construye un muro y golpea d4 con …c5. Tú respondes con el Tarrasch: 3.Cd2 apoya e4, deja c3 libre y evita la clavada …Ab4. Juega las líneas principales con tus manos y luego de memoria.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Your target: a knight on d4, a bishop on b5, and Black’s d5 pawn isolated on an open file. The Tarrasch trades the c-pawns, then pressures d5 with every piece.',
        'Tu objetivo: un caballo en d4, un alfil en b5 y el peón negro de d5 aislado en una columna abierta. El Tarrasch cambia los peones c y luego presiona d5 con todas las piezas.',
      ),
      marks: marks('key', 'd4 d5'),
      arrows: arrows('key', 'b5d7 f3d4'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Black plays …c5 at once. Follow the arrows and read both plans.', 'Las negras juegan …c5 de inmediato. Sigue las flechas y lee ambos planes.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('The …c5 main line from memory.', 'La línea principal con …c5, de memoria.') },
    {
      kind: 'quiz',
      fen: after('e4 e6 d4 d5'),
      text: l('Why 3.Nd2 instead of 3.Nc3 in the French?', '¿Por qué 3.Cd2 en vez de 3.Cc3 en la Francesa?'),
      options: [
        l('It supports e4, keeps c3 free for the pawn, and avoids the …Bb4 pin', 'Apoya e4, deja c3 libre para el peón y evita la clavada …Ab4'),
        l('It prepares Nb3 and c4, aiming the knight at the c5 square early on', 'Prepara Cb3 y c4, apuntando pronto el caballo a la casilla c5'),
        l('It keeps the c1 bishop’s diagonal open so it can reach g5 at once', 'Mantiene abierta la diagonal del alfil de c1 para que llegue a g5 de inmediato'),
      ],
      answer: 0,
      why: l(
        '3.Nc3 invites …Bb4 and the Winawer pawn storm. 3.Nd2 keeps the c-pawn mobile and the e4 pawn defended, so Black’s …c5 break costs a pawn structure, not a piece.',
        '3.Cc3 invita a …Ab4 y a la tormenta de peones Winawer. 3.Cd2 mantiene móvil el peón c y defiende e4, así que la ruptura …c5 negra cuesta estructura, no una pieza.',
      ),
      arrows: arrows('route', 'b1d2'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: NF6, notes: NF6_NOTES, theirNotes: NF6_THEIR, text: l('Black develops with …Nf6. The centre becomes a chain: play e5 and build behind it.', 'Las negras desarrollan con …Cf6. El centro se vuelve una cadena: juega e5 y construye detrás.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: NF6, notes: NF6_NOTES, theirNotes: NF6_THEIR, text: l('The …Nf6 chain from memory.', 'La cadena con …Cf6, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: RUB, notes: RUB_NOTES, theirNotes: RUB_THEIR, text: l('Black takes on e4. From memory: recapture, trade on f6, develop.', 'Las negras toman en e4. De memoria: recaptura, cambia en f6 y desarrolla.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: CXD4, notes: CXD4_NOTES, theirNotes: CXD4_THEIR, text: l('Black trades on d4. From memory: recapture, then avoid the …Qa5+ fork.', 'Las negras cambian en d4. De memoria: recaptura y evita la horquilla …Da5+.') },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'One rule covers all four lines: develop the knights, support e4, and make Black’s …c5 or …dxe4 pay by opening a file. The French wall is strong only while it stays closed.',
        'Una regla cubre las cuatro líneas: desarrolla los caballos, apoya e4 y haz que …c5 o …dxe4 negras paguen abriendo una columna. El muro francés solo es fuerte mientras permanece cerrado.',
      ),
      marks: marks('key', 'd4 e4'),
    },
    {
      kind: 'quiz',
      fen: NF6_FEN,
      text: l('In the chain position, why does White attack d4 and e6 rather than the king?', 'En la posición de cadena, ¿por qué las blancas atacan d4 y e6 en vez del rey?'),
      options: [
        l('The chain’s base is d4 and its head is e5; pressure the base, then the backward pawns', 'La base de la cadena es d4 y su cabeza e5; presiona la base y luego los peones retrasados'),
        l('Because the black king is always safe behind the e6 pawn, so attacking it is pointless', 'Porque el rey negro siempre está a salvo detrás del peón de e6, así que atacarlo no sirve'),
        l('Because only bishops could reach the king, and White’s own e5 pawn blocks them', 'Porque solo los alfiles podrían llegar al rey, y el propio peón blanco de e5 los bloquea'),
      ],
      answer: 0,
      why: l(
        'A chain is only as strong as its base. Hit d4 with …c5 and the whole structure loosens; then the e6/d6 pawns become targets for the rooks and the f3 knight.',
        'Una cadena es tan fuerte como su base. Golpea d4 con …c5 y toda la estructura se afloja; luego los peones de e6/d6 se vuelven objetivos para las torres y el caballo de f3.',
      ),
      marks: marks('weak', 'd4 e6'),
    },
  ],
}

const BEAT_FRENCH_1: Lesson = {
  id: 'beat-french-1',
  category: 'systems',
  system: 'beat-french',
  level: 2,
  side: 'w',
  title: l('Beat the French: play against the isolated pawn', 'Contra la Francesa: juega contra el peón aislado'),
  intro: l(
    'The French’s central trade leaves Black with a pawn on d5 and no pawn partner. That pawn is not weak by itself — it is weak when your pieces control the square in front of it.',
    'El cambio central francés deja a las negras con un peón en d5 y sin compañero de peón. Ese peón no es débil por sí solo: es débil cuando tus piezas controlan la casilla que tiene delante.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: FR_IQP,
      text: l(
        'The isolated d5 pawn. It cannot be defended by another pawn, so it needs pieces. Your job is to blockade the square d4, pile on d5, and trade pieces — the endgame makes the weakness permanent.',
        'El peón aislado de d5. No puede ser defendido por otro peón, así que necesita piezas. Tu trabajo es bloquear la casilla d4, acumular presión sobre d5 y cambiar piezas: el final hace permanente la debilidad.',
      ),
      marks: marks('weak', 'd5'),
      arrows: arrows('plan', 'f3d4 c1g5'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'The plan: Re1, Be3 or Bg5, and Nb3–d4. The rook on e1 supports the e5 break; the bishop pins the c6 knight; the knight on d4 blockades the square in front of the pawn.',
        'El plan: Te1, Ae3 o Ag5, y Cb3–d4. La torre de e1 apoya la ruptura e5; el alfil clava al caballo de c6; el caballo de d4 bloquea la casilla delante del peón.',
      ),
      marks: marks('key', 'd4 e1'),
      arrows: arrows('plan', 'f1e1 c1e3 b3d4'),
    },
    {
      kind: 'quiz',
      fen: MAIN_FEN,
      text: l('Why is trading pieces good for White here?', '¿Por qué cambiar piezas es bueno para las blancas aquí?'),
      options: [
        l('Every trade leaves Black’s d5 pawn with fewer defenders, and the endgame exposes it', 'Cada cambio deja al peón negro de d5 con menos defensores, y el final lo expone'),
        l('Because White is behind in development, and every trade cuts Black’s lead in activity', 'Porque las blancas van atrasadas en desarrollo, y cada cambio reduce la ventaja negra en actividad'),
        l('Because the French bishop is bad in every structure, and trades leave Black stuck with it', 'Porque el alfil francés es malo en cualquier estructura, y los cambios dejan a las negras con él'),
      ],
      answer: 0,
      why: l(
        'An isolated pawn is a middlegame nuisance and an endgame liability. Trade the pieces that defend d5, keep one rook and one knight, and the pawn falls or freezes forever.',
        'Un peón aislado es una molestia en el medio juego y una carga en el final. Cambia las piezas que defienden d5, conserva una torre y un caballo, y el peón cae o se congela para siempre.',
      ),
      marks: marks('weak', 'd5'),
    },
    {
      kind: 'puzzle',
      fen: MAIN_FEN,
      text: l('Black has just dropped the bishop back to d6. Find the rook move that takes the e-file.', 'Las negras acaban de retirar el alfil a d6. Encuentra la jugada de torre que toma la columna e.'),
      moves: uci(MAIN_FEN, 'Re1'),
      why: l(
        'Re1 seizes the e-file before Black can contest it. It supports e5, protects the e4 pawn and prepares to double with the queen — the standard pressure against the IQP.',
        'Te1 se apodera de la columna e antes de que las negras puedan disputarla. Apoya e5, protege el peón de e4 y prepara doblar con la dama: la presión estándar contra el peón aislado.',
      ),
      arrows: arrows('key', 'f1e1'),
      marks: marks('key', 'e1 e5'),
    },
    {
      kind: 'concept',
      fen: NF6_FEN,
      text: l(
        'Against the chain, the target changes: the base d4 and the backward pawns e6/d6. Use the c-file and the e-file, and only then look for the king.',
        'Contra la cadena, el objetivo cambia: la base d4 y los peones retrasados e6/d6. Usa la columna c y la columna e, y solo después busca al rey.',
      ),
      marks: marks('weak', 'd4 e6'),
      arrows: arrows('plan', 'f1e1 a1c1'),
    },
    {
      kind: 'quiz',
      fen: NF6_FEN,
      text: l('What is the correct order against a pawn chain?', '¿Cuál es el orden correcto contra una cadena de peones?'),
      options: [
        l('Attack the base first, then the head — the base supports everything', 'Ataca primero la base y luego la cabeza: la base lo sostiene todo'),
        l('Attack the head first — once the front pawn falls, the base cannot hold on', 'Ataca primero la cabeza: cuando cae el peón delantero, la base no aguanta'),
        l('Trade every pawn at once, because open positions always favour the attacker', 'Cambia todos los peones ya, porque las posiciones abiertas siempre favorecen al atacante'),
      ],
      answer: 0,
      why: l(
        'The base d4 holds the e5 head. Undermine d4 with …c5 or c3 ideas, and the head loses its support. This is the same logic Black uses against you — now you use it first.',
        'La base d4 sostiene la cabeza e5. Socava d4 con ideas de …c5 o c3, y la cabeza pierde su apoyo. Es la misma lógica que usan las negras contra ti, pero ahora la usas tú primero.',
      ),
      marks: marks('weak', 'd4'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: MAIN,
      notes: MAIN_NOTES,
      theirNotes: MAIN_THEIR,
      text: l('Rebuild the whole main line from memory and stop on the IQP position.', 'Reconstruye toda la línea principal de memoria y detente en la posición del peón aislado.'),
    },
  ],
}

const BEAT_FRENCH_2: Lesson = {
  id: 'beat-french-2',
  category: 'systems',
  system: 'beat-french',
  level: 3,
  side: 'w',
  title: l('Beat the French: the queen fork and the e-file', 'Contra la Francesa: la horquilla de dama y la columna e'),
  intro: l(
    'The French player has one favourite trap — the …Qa5+ fork — and one recurring nightmare — the e-file and the h7 diagonal. Learn to spot the fork, then aim the nightmare at Black.',
    'El jugador de la Francesa tiene una trampa favorita —la horquilla …Da5+— y una pesadilla recurrente: la columna e y la diagonal h7. Aprende a ver la horquilla y luego dirige la pesadilla contra las negras.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: FR_TRAP,
      text: l(
        'The …Qa5+ fork. Black’s queen checks on a5, and after Bd2, …Qe5 hits both knights. It appears whenever White plays Bg5 too early and the d4/e4 knights lose their cover.',
        'La horquilla …Da5+. La dama negra da jaque en a5 y, tras Ad2, …De5 ataca ambos caballos. Aparece cuando las blancas juegan Ag5 demasiado pronto y los caballos de d4/e4 pierden cobertura.',
      ),
      marks: marks('weak', 'd4 e4'),
      arrows: arrows('threat', 'd8a5 a5e5'),
    },
    {
      kind: 'quiz',
      fen: FR_TRAP,
      text: l('White has just played Bg5. What is Black’s refutation?', 'Las blancas acaban de jugar Ag5. ¿Cuál es la refutación negra?'),
      options: [
        l('The check on a5 forces Bd2, then the queen lands on e5 and hits both central knights', 'El jaque en a5 obliga a Ad2 y luego la dama aterriza en e5 y ataca a los dos caballos centrales'),
        l('The queen goes to d6 and attacks the d4 knight, which White cannot defend in time', 'La dama va a d6 y ataca al caballo de d4, que las blancas no pueden defender a tiempo'),
        l('The bishop develops quietly to d7, and Black castles before White’s pin can matter', 'El alfil se desarrolla tranquilo a d7 y las negras enrocan antes de que la clavada importe'),
      ],
      answer: 0,
      why: l(
        'The check gains a tempo and the queen lands on e5 with a double attack. The lesson is not “never play Bg5” — it is “count the defenders of your central knights before you pin”.',
        'El jaque gana un tiempo y la dama aterriza en e5 con ataque doble. La lección no es “nunca juegues Ag5”, sino “cuenta los defensores de tus caballos centrales antes de clavar”.',
      ),
      arrows: arrows('key', 'd8a5 a5e5'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: CXD4,
      notes: CXD4_NOTES,
      theirNotes: CXD4_THEIR,
      text: l('Take the safe road: recapture on d4, trade on f6, and keep the knights covered.', 'Toma el camino seguro: recaptura en d4, cambia en f6 y mantén cubiertos los caballos.'),
    },
    {
      kind: 'puzzle',
      fen: FR_QE4,
      text: l('Black’s last move …b6 was natural. Find the double attack on the e-file.', 'La última jugada negra, …b6, fue natural. Encuentra el ataque doble en la columna e.'),
      moves: uci(FR_QE4, 'Qe4 g6 Qxa8'),
      why: l(
        'Qe4! hits h7 and the a8 rook at once. The bishop on d3 covers h7, so …g6 is forced, and Qxa8 collects the rook. The French player’s …b6 is the move that opens the diagonal.',
        '¡De4! golpea h7 y la torre de a8 a la vez. El alfil de d3 cubre h7, así que …g6 es forzado, y Dxa8 cobra la torre. El …b6 del jugador francés es la jugada que abre la diagonal.',
      ),
      arrows: arrows('key', 'e2e4 e4a8 d3h7'),
      marks: marks('key', 'e4 h7 a8'),
    },
    {
      kind: 'quiz',
      fen: FR_QE4,
      text: l('Why does …b6 lose a rook here?', '¿Por qué …b6 pierde una torre aquí?'),
      options: [
        l('It opens the a8–h1 diagonal before the c8 bishop can occupy it, and Qe4 hits both h7 and a8', 'Abre la diagonal a8–h1 antes de que el alfil de c8 pueda ocuparla, y De4 golpea h7 y a8'),
        l('It allows Qxb6 at once, because the b6 pawn is defended only by a pawn that is pinned', 'Permite Dxb6 de inmediato, porque el peón de b6 solo lo defiende un peón clavado'),
        l('It traps Black’s own queen after Nc4, and Black has to give up the rook to free her', 'Atrapa a la propia dama negra tras Cc4, y las negras deben entregar la torre para liberarla'),
      ],
      answer: 0,
      why: l(
        'Move order is the whole trap. …b6 is fine once …Bb7 is ready; played one move early, it leaves the a8 rook behind the open diagonal. The queen fork does the rest.',
        'El orden de jugadas es toda la trampa. …b6 está bien cuando …Ab7 está listo; jugado un tiempo antes, deja la torre de a8 detrás de la diagonal abierta. La horquilla de dama hace el resto.',
      ),
      marks: marks('weak', 'a8 h7'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Two French lessons in one: never let the …Qa5+ fork catch your central knights, and always count the a8–h1 diagonal before Black plays …b6. The same geometry wins and loses games.',
        'Dos lecciones francesas en una: nunca dejes que la horquilla …Da5+ atrape a tus caballos centrales, y cuenta siempre la diagonal a8–h1 antes de que las negras jueguen …b6. La misma geometría gana y pierde partidas.',
      ),
      marks: marks('key', 'd4 e4 a8 h7'),
    },
    {
      kind: 'quiz',
      fen: MAIN_FEN,
      text: l('What is the common thread in both French traps?', '¿Cuál es el hilo común de las dos trampas francesas?'),
      options: [
        l('A queen check or a queen fork on an open diagonal decides the game before development finishes', 'Un jaque o una horquilla de dama en una diagonal abierta decide la partida antes de terminar el desarrollo'),
        l('Pawn grabs always win against the French, because Black is too slow to punish them', 'Comer peones siempre gana contra la Francesa, porque las negras son demasiado lentas para castigarlo'),
        l('The bad bishop is irrelevant: both traps only work because Black castles too early', 'El alfil malo no importa: ambas trampas funcionan solo porque las negras enrocan demasiado pronto'),
      ],
      answer: 0,
      why: l(
        'French traps are geometry traps: the a4–e8 and a8–h1 diagonals. Keep your king and queen off them until your pieces are developed, and the traps disappear.',
        'Las trampas francesas son trampas de geometría: las diagonales a4–e8 y a8–h1. Mantén tu rey y tu dama fuera de ellas hasta desarrollar las piezas, y las trampas desaparecen.',
      ),
    },
  ],
}

export const BEAT_FRENCH_INFO: SystemInfo = {
  id: 'beat-french',
  side: 'w',
  family: 'beat',
  counters: 'french',
  name: { en: 'Beat the French', es: 'Contra la Francesa' },
  tagline: {
    en: 'The Tarrasch: support e4, trade on d5, and make the wall pay',
    es: 'El Tarrasch: apoya e4, cambia en d5 y haz pagar al muro',
  },
}

export const BEAT_FRENCH: Lesson[] = [BEAT_FRENCH_SETUP, BEAT_FRENCH_1, BEAT_FRENCH_2]
