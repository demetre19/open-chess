import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Caro-Kann Defense" (transcripts caro-kann__ebfzL_GwiIE,
// caro-kann__rmbU97iftC8), Remote Chess Academy "How to Beat the Caro-Kann" (traps__9E9eDY1jNOs),
// Rozman "How to Win at Chess" 1–2 (building-block openings), "Chess Openings for Beginners",
// and Ochess trap notes (Nd6#, Bf5 attack). All teaching text is original.

const START = after('')

// The universal Two Knights set-up. Black may take, push or pin; the answer is the same:
// develop both knights, put a pawn on d4 only when it is supported, and fight for e5.
const MAIN = 'e4 c6 Nf3 d5 Nc3 Bg4 Be2 e6 d4 Nf6 e5 Nfd7 Ng5 Bxe2 Nxe2 Be7'
const MAIN_NOTES = {
  0: l('Take the centre and open both bishops before the c6–d5 wall is complete.', 'Ocupa el centro y abre ambos alfiles antes de que el muro c6–d5 esté completo.'),
  2: l('Knight first: it supports e5 and keeps d4 flexible.', 'Primero el caballo: apoya e5 y mantiene d4 flexible.'),
  4: l('The second knight attacks d5 and is ready to recapture on e4.', 'El segundo caballo ataca d5 y está listo para recapturar en e4.'),
  6: l('Meet the pin without weakening: Be2 keeps h3 in reserve and lets the knight recapture.', 'Responde a la clavada sin debilitarte: Ae2 guarda h3 y permite recapturar con el caballo.'),
  8: l('Now the pawn joins: d4 supports e5 and challenges Black’s centre.', 'Ahora entra el peón: d4 apoya e5 y desafía el centro negro.'),
  10: l('Kick the f6 knight: the e5 pawn takes f6 and d6 away from Black.', 'Expulsa al caballo de f6: el peón de e5 le quita f6 y d6.'),
  12: l('The knight heads for e6/f7; Black must answer the bishop trade first.', 'El caballo apunta a e6/f7; las negras deben responder primero al cambio de alfiles.'),
  14: l('Recapture with the knight: the e-file stays closed and the knight can go to f4 or g3.', 'Recaptura con el caballo: la columna e sigue cerrada y el caballo puede ir a f4 o g3.'),
}
const MAIN_THEIR = {
  1: l('Black prepares …d5 with the c-pawn, so a pawn can recapture in the centre.', 'Las negras preparan …d5 con el peón c, para recapturar en el centro con un peón.'),
  3: l('Black claims the centre and invites you to trade or push — the Caro’s whole point.', 'Las negras ocupan el centro y te invitan a cambiar o empujar: el sentido de la Caro.'),
  5: l('Black pins the c3 knight and eyes …Bxf3, hoping to damage your pawns.', 'Las negras clavan el caballo de c3 y miran …Axf3, esperando dañar tus peones.'),
  7: l('Black builds the solid wall and keeps the c8 bishop behind it for now.', 'Las negras construyen el muro sólido y dejan por ahora el alfil de c8 detrás.'),
  9: l('Black develops and hits e4, trying to force you to defend or trade.', 'Las negras desarrollan y golpean e4, intentando obligarte a defender o cambiar.'),
  11: l('Black retreats the knight and prepares …c5 against your d4 pawn.', 'Las negras retiran el caballo y preparan …c5 contra tu peón de d4.'),
  13: l('Black trades the bishop to leave you with a knight on e2 and no bishop pair.', 'Las negras cambian el alfil para dejarte un caballo en e2 y sin pareja de alfiles.'),
  15: l('Black finishes development and prepares to castle; the e5 pawn is still a thorn.', 'Las negras terminan el desarrollo y preparan el enroque; el peón de e5 sigue siendo una espina.'),
}

const TAKE = 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nf6 Qe2 Nxe4 Qxe4 Nd7 Bc4 Nf6 Qe2 Bg4 Ne5 Be6'
const TAKE_NOTES = {
  0: l('Same first move: e4.', 'La misma primera jugada: e4.'),
  2: l('The knight supports e5 and the coming d4.', 'El caballo apoya e5 y el próximo d4.'),
  4: l('The knight offers the e4 pawn: if Black takes, it recaptures with tempo.', 'El caballo ofrece el peón de e4: si las negras toman, recaptura ganando tiempo.'),
  6: l('Recapture centrally: the knight on e4 hits c5, d6 and f6.', 'Recaptura en el centro: el caballo de e4 golpea c5, d6 y f6.'),
  8: l('The queen backs the knight on the e-file and sets up the Nd6 mate.', 'La dama apoya al caballo en la columna e y prepara el mate en d6.'),
  10: l('Recapture with the queen: the e-file opens and Black’s …Nd7 must watch Ne5.', 'Recaptura con la dama: se abre la columna e y el …Cd7 negro debe vigilar Ce5.'),
  12: l('The bishop takes the a2–g8 diagonal and eyes f7.', 'El alfil ocupa la diagonal a2–g8 y mira a f7.'),
  14: l('The queen steps back to e2, keeping the e-file and covering d3.', 'La dama vuelve a e2, mantiene la columna e y cubre d3.'),
  16: l('The knight lands on e5, hitting f7 and d7; Black must trade or retreat.', 'El caballo aterriza en e5 y golpea f7 y d7; las negras deben cambiar o retirarse.'),
}
const TAKE_THEIR = {
  1: l('Black prepares …d5 with the c-pawn.', 'Las negras preparan …d5 con el peón c.'),
  3: l('Black claims the centre and invites the trade.', 'Las negras ocupan el centro e invitan al cambio.'),
  5: l('Black takes the e4 pawn — the move the whole Caro is built on.', 'Las negras toman el peón de e4: la jugada sobre la que se construye toda la Caro.'),
  7: l('Black develops and attacks the e4 knight, hoping to trade it off.', 'Las negras desarrollan y atacan al caballo de e4, esperando cambiarlo.'),
  9: l('Black trades the knight to blunt your attack and open the e-file.', 'Las negras cambian el caballo para embotar tu ataque y abrir la columna e.'),
  11: l('Black develops and prepares …Nf6, but the e-file is dangerous.', 'Las negras desarrollan y preparan …Cf6, pero la columna e es peligrosa.'),
  13: l('Black challenges the e-file and eyes …Bg4.', 'Las negras desafían la columna e y miran …Ag4.'),
  15: l('Black pins the f3 knight and prepares …Be6.', 'Las negras clavan el caballo de f3 y preparan …Ae6.'),
  17: l('Black blocks the e-file and challenges the e5 knight.', 'Las negras bloquean la columna e y desafían al caballo de e5.'),
}

const D4 = 'e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 Qd6 Nexd4 e6'
const D4_NOTES = {
  0: l('e4: the start never changes.', 'e4: el inicio nunca cambia.'),
  2: l('Develop the knight and keep the centre flexible.', 'Desarrolla el caballo y mantén el centro flexible.'),
  4: l('The knight attacks d5; Black’s …d4 is the alternative.', 'El caballo ataca d5; la alternativa negra es …d4.'),
  6: l('Step aside and prepare to blockade d4 with c3.', 'Apártate y prepara bloquear d4 con c3.'),
  8: l('c3 hits the d4 pawn at once and opens the queen’s road to a4.', 'c3 golpea de inmediato el peón de d4 y abre a la dama el camino a a4.'),
  10: l('Recapture: the d4 pawn is now isolated and blockaded by the knight.', 'Recaptura: el peón de d4 queda aislado y bloqueado por el caballo.'),
  12: l('The queen pins the c6 knight and eyes e5, the square d4 cannot cover.', 'La dama clava al caballo de c6 y mira e5, la casilla que d4 no cubre.'),
  14: l('The knight takes d4: the pawn falls and the c6 knight is still pinned.', 'El caballo toma d4: cae el peón y el caballo de c6 sigue clavado.'),
}
const D4_THEIR = {
  1: l('Black prepares …d5 with the c-pawn.', 'Las negras preparan …d5 con el peón c.'),
  3: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  5: l('Black pushes past your knight, grabbing space and hitting c3.', 'Las negras empujan más allá de tu caballo, ganan espacio y golpean c3.'),
  7: l('Black supports d4 and prepares …Nc6 to pile up on the pawn.', 'Las negras apoyan d4 y preparan …Cc6 para acumular presión sobre el peón.'),
  9: l('Black defends d4 and develops, inviting you to take.', 'Las negras defienden d4 y desarrollan, invitándote a tomar.'),
  11: l('Black trades on d4, leaving the pawn isolated but active.', 'Las negras cambian en d4 y dejan el peón aislado pero activo.'),
  13: l('Black defends d4 with the queen and eyes b2.', 'Las negras defienden d4 con la dama y miran b2.'),
  15: l('Black opens the bishop and prepares to castle.', 'Las negras abren el alfil y preparan el enroque.'),
}

const BF5 = 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Ne5 Bh7 Qh5 g6'
const BF5_NOTES = {
  0: l('e4.', 'e4.'),
  2: l('Knight first, as always.', 'Primero el caballo, como siempre.'),
  4: l('The knight offers the e4 pawn.', 'El caballo ofrece el peón de e4.'),
  6: l('Recapture; the bishop on f5 is the target.', 'Recaptura; el alfil de f5 es el objetivo.'),
  8: l('The knight attacks the f5 bishop and clears e4.', 'El caballo ataca al alfil de f5 y despeja e4.'),
  10: l('Gain space and threaten h5, trapping the bishop.', 'Gana espacio y amenaza h5, atrapando al alfil.'),
  12: l('The knight takes e5 and hits f7; the bishop on h7 is nearly trapped.', 'El caballo ocupa e5 y golpea f7; el alfil de h7 está casi atrapado.'),
  14: l('The queen joins the attack on f7 and h7.', 'La dama se suma al ataque contra f7 y h7.'),
}
const BF5_THEIR = {
  1: l('Black prepares …d5 with the c-pawn.', 'Las negras preparan …d5 con el peón c.'),
  3: l('Black claims the centre.', 'Las negras ocupan el centro.'),
  5: l('Black takes the e4 pawn.', 'Las negras toman el peón de e4.'),
  7: l('Black develops the bishop outside the chain — the Caro’s pride.', 'Las negras sacan el alfil fuera de la cadena: el orgullo de la Caro.'),
  9: l('Black retreats and keeps the bishop on the h7–g6 diagonal.', 'Las negras retroceden y mantienen el alfil en la diagonal h7–g6.'),
  11: l('Black stops h5 and gives the bishop an escape square.', 'Las negras frenan h5 y dan al alfil una casilla de escape.'),
  13: l('Black tucks the bishop away, but it is now a target.', 'Las negras esconden el alfil, pero ahora es un objetivo.'),
  15: l('Black attacks the queen and weakens f7 and h6.', 'Las negras atacan a la dama y debilitan f7 y h6.'),
}

const MAIN_FEN = after(MAIN)
const D4_FEN = after(D4)
const BF5_FEN = after(BF5)
const D4_TRAP = after('e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 e5')
const CARO_MATE = after('e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6')
const CARO_NXF7 = after('e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Ne5 Bh7 Qh5 g6 Bc4 e6 Qe2 Bg7')
const PIN = after('e4 c6 Nf3 d5 Nc3 Bg4')

const BEAT_CARO_KANN_SETUP: Lesson = {
  id: 'beat-caro-kann-setup',
  category: 'systems',
  system: 'beat-caro-kann',
  level: 1,
  side: 'w',
  title: l('Beat the Caro: Two Knights from move one', 'Contra la Caro: Dos Caballos desde la primera jugada'),
  intro: l(
    'The Caro-Kann wants one thing: a pawn on d5, a pawn on c6, and a quiet game. You refuse with two knights, a pawn on d4 and a fight for e5. Play every line by hand, then from memory.',
    'La Caro-Kann quiere una cosa: un peón en d5, un peón en c6 y una partida tranquila. Tú te niegas con dos caballos, un peón en d4 y una lucha por e5. Juega cada línea con tus manos y luego de memoria.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: BF5_FEN,
      text: l(
        'Your target set-up: knights on f3 and c3, a pawn on e5, and h4–h5 against Black’s bishop. The c6–d5 wall is solid, so you attack the pieces around it, never the wall itself.',
        'Tu estructura objetivo: caballos en f3 y c3, un peón en e5 y h4–h5 contra el alfil negro. El muro c6–d5 es sólido, así que atacas las piezas que lo rodean, nunca el muro.',
      ),
      marks: marks('key', 'e5 d4'),
      arrows: arrows('route', 'c3e4 f3e5 h2h5'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Black pins at once. Follow the arrows and read what each side wants.', 'Las negras clavan de inmediato. Sigue las flechas y lee qué quiere cada bando.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('The same …Bg4 line from memory.', 'La misma línea con …Ag4, de memoria.') },
    {
      kind: 'quiz',
      fen: after('e4 c6 Nf3 d5 Nc3 Bg4'),
      text: l('Why does White meet …Bg4 with Be2 instead of h3?', '¿Por qué las blancas responden a …Ag4 con Ae2 en vez de h3?'),
      options: [
        l('Developing the bishop keeps h3 in reserve and lets the knight recapture without weakening the kingside', 'Desarrollar el alfil guarda h3 y permite recapturar con el caballo sin debilitar el flanco de rey'),
        l('h3 costs a tempo White needs for d4 — if Black is given one more move, …e6 makes the centre impregnable', 'h3 cuesta un tiempo que las blancas necesitan para d4: si las negras ganan una jugada más, …e6 hace el centro impenetrable'),
        l('The bishop belongs on e2 to cover d3, or a black knight lands there and forks the king and the queen', 'El alfil pertenece a e2 para cubrir d3, o un caballo negro aterriza ahí y horca al rey y a la dama'),
      ],
      answer: 0,
      why: l(
        'h3 costs a tempo and leaves a small weakness; Be2 develops and prepares Nxe2 if Black trades. The pin is answered by development, not by a pawn move.',
        'h3 cuesta un tiempo y deja una pequeña debilidad; Ae2 desarrolla y prepara Cxe2 si las negras cambian. A la clavada se responde con desarrollo, no con un peón.',
      ),
      arrows: arrows('route', 'f1e2'),
    },
    { kind: 'walk', fen: START, side: 'w', mode: 'guided', line: TAKE, notes: TAKE_NOTES, theirNotes: TAKE_THEIR, text: l('Black takes on e4. The queen comes out and the e-file becomes a weapon.', 'Las negras toman en e4. La dama sale y la columna e se vuelve un arma.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: TAKE, notes: TAKE_NOTES, theirNotes: TAKE_THEIR, text: l('The …dxe4 line from memory.', 'La línea con …dxe4, de memoria.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: D4, notes: D4_NOTES, theirNotes: D4_THEIR, text: l('Black pushes …d4. From memory: step aside, then hit the pawn with c3.', 'Las negras empujan …d4. De memoria: apártate y golpea el peón con c3.') },
    { kind: 'walk', fen: START, side: 'w', mode: 'recall', line: BF5, notes: BF5_NOTES, theirNotes: BF5_THEIR, text: l('Black plays …Bf5. From memory: chase the bishop and build the attack.', 'Las negras juegan …Af5. De memoria: persigue al alfil y construye el ataque.') },
    {
      kind: 'quiz',
      fen: MAIN_FEN,
      text: l('What is the one rule behind all four of these lines?', '¿Cuál es la única regla detrás de estas cuatro líneas?'),
      options: [
        l('Develop the knights first and only then put a pawn on d4 — the knights must be ready to recapture or occupy e5', 'Desarrolla primero los caballos y solo después pon un peón en d4: deben estar listos para recapturar u ocupar e5'),
        l('Push the e-pawn to e5 as fast as possible in every line — the space advantage matters more than the move order', 'Empuja el peón e a e5 lo antes posible en todas las líneas: la ventaja de espacio importa más que el orden de jugadas'),
        l('Keep the queen near the e-file in every variation, so the pin and the trade are both met by the same regrouping', 'Mantén la dama cerca de la columna e en todas las variantes, para responder igual a la clavada y al cambio'),
      ],
      answer: 0,
      why: l(
        'The Caro is a structure, not a trick. Knights first, d4 when supported, e5 when the f6 knight can be kicked: that order works against the take, the push and the pin.',
        'La Caro es una estructura, no un truco. Caballos primero, d4 cuando esté apoyado, e5 cuando se pueda expulsar al caballo de f6: ese orden funciona contra la toma, el empuje y la clavada.',
      ),
      marks: marks('key', 'e5 d4'),
    },
    {
      kind: 'puzzle',
      fen: CARO_MATE,
      text: l('Black has just blocked the e-file with …Ngf6. Punish it.', 'Las negras acaban de bloquear la columna e con …Cgf6. Castígalo.'),
      moves: uci(CARO_MATE, 'Nd6#'),
      why: l(
        'Nd6 is mate: the knight checks the king on e8, and every escape square is filled by Black’s own pieces. The e7 pawn is pinned by the queen on e2, so it cannot take.',
        'Cd6 es mate: el caballo da jaque al rey de e8 y todas las casillas de escape están ocupadas por piezas negras. El peón de e7 está clavado por la dama de e2, así que no puede tomar.',
      ),
      arrows: arrows('key', 'e4d6'),
      marks: marks('key', 'd6'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'You have played it four ways. Same first two moves every time; then Be2 against the pin, Qe2 against the trade, Ne2–c3 against …d4, and h4–Ne5 against …Bf5. Next: how to squeeze the position.',
        'Lo has jugado de cuatro maneras. Las dos primeras jugadas siempre iguales; luego Ae2 contra la clavada, De2 contra el cambio, Ce2–c3 contra …d4 y h4–Ce5 contra …Af5. Ahora: cómo exprimir la posición.',
      ),
      marks: marks('key', 'e5 d4'),
    },
  ],
}

const BEAT_CARO_KANN_1: Lesson = {
  id: 'beat-caro-kann-1',
  category: 'systems',
  system: 'beat-caro-kann',
  level: 2,
  side: 'w',
  title: l('Beat the Caro: squeeze the d4 pawn', 'Contra la Caro: exprime el peón de d4'),
  intro: l(
    'The Caro’s wall has two load-bearing points: the c6 pawn and the d4 square. Learn why …d4 turns a strong pawn into a target, and how the c6 knight becomes a liability.',
    'El muro de la Caro tiene dos puntos de apoyo: el peón de c6 y la casilla d4. Aprende por qué …d4 convierte un peón fuerte en un objetivo y cómo el caballo de c6 se vuelve una carga.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: D4_FEN,
      text: l(
        'When Black pushes …d4, the pawn leaves the c6 knight behind and lands on a square your c3 pawn and e2 knight can hit. A pawn that cannot be defended by pawns is a target, not a space gain.',
        'Cuando las negras empujan …d4, el peón deja atrás al caballo de c6 y cae en una casilla que tu peón de c3 y tu caballo de e2 pueden golpear. Un peón que no puede ser defendido por peones es un objetivo, no una ganancia de espacio.',
      ),
      marks: marks('weak', 'd4 c6'),
      arrows: arrows('threat', 'c3d4 e2d4'),
    },
    {
      kind: 'concept',
      fen: after(D4),
      text: l(
        'The blockade: Ne2, c3 and Nexd4. The knight on d4 cannot be kicked by …c5 or …e5 without opening lines for your pieces, and the c6 knight has no pawn to support it.',
        'El bloqueo: Ce2, c3 y Cexd4. Al caballo de d4 no se le puede expulsar con …c5 o …e5 sin abrir líneas para tus piezas, y el caballo de c6 no tiene peón que lo apoye.',
      ),
      marks: marks('key', 'd4'),
      arrows: arrows('plan', 'c3d4'),
    },
    {
      kind: 'quiz',
      fen: D4_FEN,
      text: l('Why is …d4 a strategic risk for Black?', '¿Por qué …d4 es un riesgo estratégico para las negras?'),
      options: [
        l('The pawn leaves the c6 knight behind and becomes a target for c3 and Ne2', 'El peón deja atrás al caballo de c6 y se vuelve un objetivo para c3 y Ce2'),
        l('It is barely a risk — a pawn that far advanced cramps White for good, and …c5 will defend it whenever it is needed', 'Apenas es un riesgo: un peón tan avanzado ahoga a las blancas y …c5 lo defenderá cuando haga falta'),
        l('The real cost is that it abandons control of e4, where a white knight will now sit for the rest of the game', 'El coste real es que abandona el control de e4, donde un caballo blanco se instalará el resto de la partida'),
      ],
      answer: 0,
      why: l(
        'Space is only good if the pawn can be supported. Here c3 and Ne2 attack d4 at once, and Black’s pieces are too far back to defend it comfortably.',
        'El espacio solo es bueno si el peón puede apoyarse. Aquí c3 y Ce2 atacan d4 de inmediato, y las piezas negras están demasiado atrás para defenderlo con comodidad.',
      ),
      marks: marks('weak', 'd4'),
    },
    {
      kind: 'puzzle',
      fen: D4_TRAP,
      text: l('Black defended d4 with …e5, but the c6 knight is pinned. Take the free pawn.', 'Las negras defendieron d4 con …e5, pero el caballo de c6 está clavado. Toma el peón gratis.'),
      moves: uci(D4_TRAP, 'Nxe5'),
      why: l(
        'The c6 knight cannot recapture: moving it exposes the king to Qa4+. Nxe5 wins a pawn, and the d4 pawn is still under attack from the knight on e2 and the c3 pawn.',
        'El caballo de c6 no puede recapturar: moverse expone al rey a Da4+. Cxe5 gana un peón, y el peón de d4 sigue atacado por el caballo de e2 y el peón de c3.',
      ),
      arrows: arrows('key', 'f3e5 a4c6'),
      marks: marks('key', 'e5'),
    },
    {
      kind: 'concept',
      fen: after('e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4'),
      text: l(
        'The c6 pawn is the base of the wall. Qa4 pins the knight that defends it, and Nb5 or Nxd4 removes the last support. Attack the base, not the wall.',
        'El peón de c6 es la base del muro. Da4 clava al caballo que lo defiende, y Cb5 o Cxd4 eliminan el último apoyo. Ataca la base, no el muro.',
      ),
      marks: marks('weak', 'c6 d4'),
      arrows: arrows('threat', 'a4c6 f3d4'),
    },
    {
      kind: 'quiz',
      fen: after('e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 Qd6'),
      text: l('Black’s queen now defends d4. What is White’s cleanest follow-up?', 'La dama negra ahora defiende d4. ¿Cuál es la continuación más limpia de las blancas?'),
      options: [
        l('Nexd4 — take the pawn the queen cannot really hold', 'Cexd4 — toma el peón que la dama no puede sostener de verdad'),
        l('d3 — shore up e4 first; the d4 pawn is stuck on its square and can be collected later', 'd3: refuerza primero e4; el peón de d4 está atascado en su casilla y se puede cobrar después'),
        l('Nf4 — head for d5 and e6, where the knight hurts Black far more than a pawn grab', 'Cf4: rumbo a d5 y e6, donde el caballo daña a las negras mucho más que comer un peón'),
      ],
      answer: 0,
      why: l(
        'Nexd4 wins the pawn and keeps the c6 knight pinned. If Black recaptures, the pin and the open c-file give you the initiative back with interest.',
        'Cexd4 gana el peón y mantiene clavado al caballo de c6. Si las negras recapturan, la clavada y la columna c abierta te devuelven la iniciativa con intereses.',
      ),
      arrows: arrows('key', 'e2d4'),
      marks: marks('key', 'd4'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: 'e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 Qd6 Nexd4 e6',
      notes: D4_NOTES,
      theirNotes: D4_THEIR,
      text: l('Build the …d4 position from memory and take the pawn.', 'Construye la posición con …d4 de memoria y toma el peón.'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Two targets, two tools: c3 plus Ne2 against the d4 pawn, Qa4 plus Nb5 against the c6 base. When Black keeps the wall intact, the same logic says: hit e5 and the bishop on h7.',
        'Dos objetivos, dos herramientas: c3 y Ce2 contra el peón de d4, Da4 y Cb5 contra la base de c6. Cuando las negras mantienen el muro intacto, la misma lógica dice: golpea e5 y el alfil de h7.',
      ),
      marks: marks('weak', 'd4 c6 h7'),
    },
  ],
}

const BEAT_CARO_KANN_2: Lesson = {
  id: 'beat-caro-kann-2',
  category: 'systems',
  system: 'beat-caro-kann',
  level: 3,
  side: 'w',
  title: l('Beat the Caro: mates and pins', 'Contra la Caro: mates y clavadas'),
  intro: l(
    'The Caro breeds two kinds of traps: Black’s pin-and-trade squeeze, and the mating nets White gets when the e-file opens. Learn to spot both, then turn them on Black.',
    'La Caro cría dos tipos de trampas: la presión negra con clavada y cambio, y las redes de mate que consiguen las blancas cuando se abre la columna e. Aprende a ver ambas y luego gíralas contra las negras.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: PIN,
      text: l(
        'Black’s system trap is the pin: …Bg4 forces you to choose between h3 (a weakness) and Be2 (a trade). If you drift, …Bxf3 and …dxe4 leave you with doubled pawns and no bishop pair. The antidote is Be2 and a quick Ne2 recapture.',
        'La trampa de sistema negra es la clavada: …Ag4 te obliga a elegir entre h3 (una debilidad) y Ae2 (un cambio). Si te descuidas, …Axf3 y …dxe4 te dejan peones doblados y sin pareja de alfiles. El antídoto es Ae2 y recapturar pronto con Ce2.',
      ),
      marks: marks('weak', 'f3 e4'),
      arrows: arrows('threat', 'g4f3 d5e4'),
    },
    {
      kind: 'quiz',
      fen: PIN,
      text: l('What is Black’s real threat after …Bg4?', '¿Cuál es la amenaza real negra tras …Ag4?'),
      options: [
        l('Trade on f3 and on e4, leaving you with doubled pawns and a passive structure', 'Cambiar en f3 y en e4, dejándote peones doblados y una estructura pasiva'),
        l('The bishop will drop back to e6 and then to f7, where it blocks your queen and stifles the whole attack', 'El alfil retrocederá a e6 y luego a f7, donde bloquea a tu dama y ahoga todo el ataque'),
        l('Black wants to drag your knight from f3 with …h6, so the e5 push loses its only real support', 'Las negras quieren expulsar a tu caballo de f3 con …h6, para que la ruptura e5 pierda su único apoyo real'),
      ],
      answer: 0,
      why: l(
        'The pin is not an immediate knockout. It is a structural squeeze: …Bxf3 and …dxe4. Be2 develops through it, and Nxe2 keeps your pawns healthy.',
        'La clavada no es un nocaut inmediato. Es una presión estructural: …Axf3 y …dxe4. Ae2 se desarrolla a través de ella, y Cxe2 mantiene sanos tus peones.',
      ),
      arrows: arrows('threat', 'g4f3 d5e4'),
    },
    {
      kind: 'quiz',
      fen: CARO_MATE,
      text: l('Black has just played …Ngf6 after Qe2. Why is that a losing move?', 'Las negras acaban de jugar …Cgf6 tras De2. ¿Por qué es una jugada perdedora?'),
      options: [
        l('It blocks the e-file with a piece that cannot defend d6, and Nd6 is mate', 'Bloquea la columna e con una pieza que no defiende d6, y Cd6 es mate'),
        l('It is losing because the knight can no longer go to d7, and without …Nd7 Black’s whole set-up collapses', 'Es perdedora porque el caballo ya no puede ir a d7, y sin …Cd7 todo el esquema negro se derrumba'),
        l('It loses because White now plays Nxf6+ and the recapture ruins the pawn shield in front of Black’s king', 'Pierde porque las blancas juegan Cxf6+ y la recaptura arruina el escudo de peones delante del rey negro'),
      ],
      answer: 0,
      why: l(
        'The e-file is a highway to the king. …Ngf6 fills e8’s escape squares and blocks the bishop, so the knight on e4 lands on d6 with mate. The e7 pawn is pinned and cannot take.',
        'La columna e es una autopista hacia el rey. …Cgf6 llena las casillas de escape de e8 y bloquea al alfil, así que el caballo de e4 aterriza en d6 con mate. El peón de e7 está clavado y no puede tomar.',
      ),
      marks: marks('key', 'd6 e8'),
    },
    {
      kind: 'puzzle',
      fen: CARO_MATE,
      text: l('Deliver the smothered mate.', 'Da el mate ahogado.'),
      moves: uci(CARO_MATE, 'Nd6#'),
      why: l(
        'Nd6#: the king is smothered by its own army. This is the Caro player’s worst nightmare and the reason 5.Qe2 is a real weapon, not a quiet move.',
        'Cd6#: el rey está ahogado por su propio ejército. Es la pesadilla del jugador de la Caro y la razón por la que 5.De2 es un arma real, no una jugada tranquila.',
      ),
      arrows: arrows('key', 'e4d6'),
      marks: marks('key', 'd6'),
    },
    {
      kind: 'walk',
      fen: START,
      side: 'w',
      mode: 'recall',
      line: BF5,
      notes: BF5_NOTES,
      theirNotes: BF5_THEIR,
      text: l('Rebuild the …Bf5 attack from memory — the position where Black’s bishop is the target.', 'Reconstruye el ataque contra …Af5 de memoria: la posición donde el alfil negro es el objetivo.'),
    },
    {
      kind: 'puzzle',
      fen: CARO_NXF7,
      text: l('Black finished development with …Bg7 and left f7 to the king. Break through.', 'Las negras terminaron el desarrollo con …Ag7 y dejaron f7 al rey. Rompe la defensa.'),
      moves: uci(CARO_NXF7, 'Nxf7 Kxf7 Qxe6+ Kf8 Qf7#'),
      why: l(
        'Nxf7! removes the king’s cover. After Kxf7, Qxe6+ is a double attack on the king and the h7 bishop, and Qf7# closes the net. The bishop on c4 has stared at f7 since move nine.',
        '¡Cxf7! elimina la cobertura del rey. Tras Rxf7, Dxe6+ es un ataque doble al rey y al alfil de h7, y Df7# cierra la red. El alfil de c4 miraba a f7 desde la jugada nueve.',
      ),
      arrows: arrows('key', 'e5f7 c4f7'),
      marks: marks('key', 'f7 e6'),
    },
    {
      kind: 'quiz',
      fen: CARO_NXF7,
      text: l('Why does …Bg7 lose by force?', '¿Por qué …Ag7 pierde por fuerza?'),
      options: [
        l('f7 is defended only by the king, and Ne5 plus Bc4 overload it', 'f7 solo lo defiende el rey, y Ce5 más Ac4 lo sobrecargan'),
        l('Because the bishop abandons the queenside, and White simply switches to a4 and c5 to win on that wing', 'Porque el alfil abandona el flanco de dama, y las blancas simplemente cambian a a4 y c5 para ganar en ese ala'),
        l('Because …Bg7 is illegal while the knight is pinned — Black must first defend f7 with the queen', 'Porque …Ag7 es ilegal mientras el caballo está clavado: las negras primero deben defender f7 con la dama'),
      ],
      answer: 0,
      why: l(
        'The f7 square has one defender, the king. Nxf7 drags it out, Qxe6+ hits the bishop on h7, and the queen arrives on f7 with mate. Development moves that ignore f7 are the Caro player’s fatal habit.',
        'La casilla f7 tiene un solo defensor, el rey. Cxf7 lo arrastra fuera, Dxe6+ golpea al alfil de h7 y la dama llega a f7 con mate. Las jugadas de desarrollo que ignoran f7 son el hábito fatal del jugador de la Caro.',
      ),
      marks: marks('weak', 'f7'),
    },
    {
      kind: 'concept',
      fen: MAIN_FEN,
      text: l(
        'Remember the triggers: a pinned c6 knight, a king on e8 behind its own pieces, a bishop buried on h7, and a queen on e2 facing the e-file. Two triggers together mean calculate — the mate is usually there.',
        'Recuerda los detonantes: un caballo de c6 clavado, un rey en e8 detrás de sus propias piezas, un alfil enterrado en h7 y una dama en e2 frente a la columna e. Dos detonantes juntos significan calcular: el mate suele estar ahí.',
      ),
      marks: marks('key', 'd6 f7 h7'),
      arrows: arrows('threat', 'e4d6 e5f7'),
    },
  ],
}

export const BEAT_CARO_KANN_INFO: SystemInfo = {
  id: 'beat-caro-kann',
  side: 'w',
  family: 'beat',
  counters: 'caro-kann',
  name: { en: 'Beat the Caro-Kann', es: 'Contra la Caro-Kann' },
  tagline: {
    en: 'Two knights, a space grab, and the e5 outpost — the Caro cannot breathe',
    es: 'Dos caballos, espacio y el puesto de e5: la Caro no respira',
  },
}

export const BEAT_CARO_KANN: Lesson[] = [BEAT_CARO_KANN_SETUP, BEAT_CARO_KANN_1, BEAT_CARO_KANN_2]
