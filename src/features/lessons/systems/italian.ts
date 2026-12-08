import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Remote Chess Academy's two Italian Game crash courses, Rozman
// "How to Win at Chess" (opening principles and gambit logic), and "Openings for Beginners"
// (the Giuoco Piano/Evans move order). All teaching text is original.

const BISHOP = after('e4 e5 Nf3 Nc6 Bc4')
const BISHOP_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4')
const GIUOCO = after('e4 e5 Nf3 Nc6 Bc4 Bc5')
const GIUOCO_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5')
const CENTRAL = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O')
const CENTRAL_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O')
const TWO_KNIGHTS = after('e4 e5 Nf3 Nc6 Bc4 Nf6')
const TWO_KNIGHTS_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Nf6')
const EVANS = after('e4 e5 Nf3 Nc6 Bc4 Bc5 b4')
const EVANS_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 b4')
const PIANISSIMO = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O')
const PIANISSIMO_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O')
const PIN_BASE = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5')
const PIN_BASE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5')
const PINNED = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5 d6 Nd5 h6')
const PINNED_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5 d6 Nd5 h6')
const H6_PLAN = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 h6 O-O d6 Be3')
const H6_PLAN_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 h6 O-O d6 Be3')
const D5_POSITION = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3')
const D5_POSITION_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3')
const FRIED = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5')
const FRIED_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5')
const BLACKBURNE = after('e4 e5 Nf3 Nc6 Bc4 Nd4')
const BLACKBURNE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Nd4')
const TRAXLER = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5')
const TRAXLER_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5')
const ITTRAP = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3')
const ITTRAP_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3')
const INITIAL = after('')
const INITIAL_LAST = lastMoveOf('')
const SETUP_TARGET = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3')
const SETUP_TARGET_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3')
const RECAPTURE_CENTRE = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4')
const RECAPTURE_CENTRE_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4')
const PIN_QUESTION = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5 d6')
const PIN_QUESTION_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5 d6')
const EVANS_ACCEPTED = after('e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4')
const EVANS_ACCEPTED_LAST = lastMoveOf('e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4')

const SETUP_MAIN = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3'
const SETUP_MAIN_NOTES = {
  0: l('e4 claims the centre and opens lines for both bishops.', 'e4 ocupa el centro y abre líneas para ambos alfiles.'),
  2: l('Nf3 attacks e5 while developing the king’s knight.', 'Cf3 ataca e5 mientras desarrolla el caballo del rey.'),
  4: l('Bc4 points at f7, Black’s softest square.', 'Ac4 apunta a f7, la casilla más blanda de las negras.'),
  6: l('c3 prepares d4 without blocking your bishop.', 'c3 prepara d4 sin bloquear tu alfil.'),
  8: l('d4 strikes before Black finishes development.', 'd4 golpea antes de que las negras terminen el desarrollo.'),
  10: l('Recapture toward the centre and open the e-file.', 'Recaptura hacia el centro y abre la columna e.'),
  12: l('Nc3 invests a pawn in rapid development.', 'Cc3 invierte un peón en desarrollo rápido.'),
}
const SETUP_MAIN_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black mirrors your active bishop and eyes f2, but gives d4 a target; c3 prepares that central strike.', 'Las negras copian tu alfil activo y miran f2, pero dan un objetivo a d4; c3 prepara ese golpe central.'),
  7: l('Black develops and attacks e4, but leaves the centre tense; your d4 strike matters more than defending passively.', 'Las negras desarrollan y atacan e4, pero dejan el centro tenso; tu golpe d4 importa más que defender pasivamente.'),
  9: l('Black releases tension to avoid being squeezed, but opens the c3 pawn’s road; recapture toward the centre.', 'Las negras sueltan la tensión para no ser estranguladas, pero abren el camino del peón c3; recaptura hacia el centro.'),
  11: l('Black checks to disrupt development and pin the knight; Nc3 accepts the pin because castling breaks it.', 'Las negras dan jaque para alterar el desarrollo y clavar el caballo; Cc3 acepta la clavada porque enrocar la rompe.'),
}
const SETUP_TK = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2'
const SETUP_TK_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 is the Italian signature, aimed at f7.', 'Ac4 es la firma italiana, apuntando a f7.'),
  6: l('Against the Two Knights, Ng5 hits f7 first.', 'Contra el Dos Caballos, Cg5 golpea primero f7.'),
  8: l('exd5 opens lines before Black can castle.', 'exd5 abre líneas antes de que las negras enroquen.'),
  10: l('Bb5+ keeps the initiative with check.', 'Ab5+ mantiene la iniciativa con jaque.'),
  12: l('dxc6 tears open Black’s queenside.', 'dxc6 rompe el flanco de dama negro.'),
  14: l('Be2 keeps the bishop safe and completes development.', 'Ae2 mantiene seguro el alfil y completa el desarrollo.'),
}
const SETUP_TK_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black counterattacks e4 instead of copying, but leaves f7 tender; Ng5 exploits that before castling.', 'Las negras contraatacan e4 en vez de copiar, pero dejan tierno f7; Cg5 lo explota antes del enroque.'),
  7: l('Black blocks the bishop and frees pieces, sacrificing a pawn for speed; exd5 keeps lines opening.', 'Las negras bloquean al alfil y liberan piezas, sacrificando un peón por velocidad; exd5 sigue abriendo líneas.'),
  9: l('Black preserves the knight and attacks your bishop, but lands offside; Bb5+ uses the queenside confusion.', 'Las negras conservan el caballo y atacan tu alfil, pero quedan al margen; Ab5+ usa la confusión del flanco de dama.'),
  11: l('Black tries to trap your advanced pawn and keep material, but weakens d6; dxc6 tears the structure open.', 'Las negras intentan atrapar tu peón avanzado y conservar material, pero debilitan d6; dxc6 rompe la estructura.'),
  13: l('Black keeps pieces active at the cost of broken pawns; Be2 completes development before they untangle.', 'Las negras conservan piezas activas a costa de peones rotos; Ae2 completa el desarrollo antes de que se desenreden.'),
}
const SETUP_BE7 = 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 Nf6 Nc3 O-O O-O'
const SETUP_BE7_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 still points at f7.', 'Ac4 sigue apuntando a f7.'),
  6: l('Against quiet …Be7, strike the centre at once.', 'Contra el tranquilo …Ae7, golpea el centro de inmediato.'),
  8: l('Nxd4 centralizes the knight and keeps pressure.', 'Cxd4 centraliza el caballo y mantiene la presión.'),
  10: l('Nc3 develops and protects the advanced knight.', 'Cc3 desarrolla y protege el caballo avanzado.'),
  12: l('Castle: your king leaves the open centre.', 'Enroca: tu rey abandona el centro abierto.'),
}
const SETUP_BE7_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black chooses a solid bishop and avoids theory, but passes on counterplay; d4 claims the free centre.', 'Las negras eligen un alfil sólido y evitan teoría, pero renuncian al contrajuego; d4 toma el centro libre.'),
  7: l('Black exchanges before being overrun, yet cedes central influence; Nxd4 develops your knight with tempo.', 'Las negras cambian antes de ser arrolladas, pero ceden influencia central; Cxd4 desarrolla tu caballo con tiempo.'),
  9: l('Black finally attacks e4 and develops, but remains cramped; Nc3 protects everything without slowing down.', 'Las negras por fin atacan e4 y desarrollan, pero siguen apretadas; Cc3 lo protege todo sin frenarse.'),
  11: l('Black secures the king before counterattacking, but concedes you the first move; castle too and keep pressure.', 'Las negras aseguran al rey antes de contraatacar, pero te conceden la iniciativa; enroca también y mantén presión.'),
}
const SETUP_D6 = 'e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O'
const SETUP_D6_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 still points at f7.', 'Ac4 sigue apuntando a f7.'),
  6: l('Passive …d6 allows an immediate central strike.', 'El pasivo …d6 permite un golpe central inmediato.'),
  8: l('Nxd4 centralizes the knight with tempo.', 'Cxd4 centraliza el caballo con tiempo.'),
  10: l('Nc3 develops and reinforces the centre.', 'Cc3 desarrolla y refuerza el centro.'),
  12: l('Castle before opening more lines.', 'Enroca antes de abrir más líneas.'),
}
const SETUP_D6_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black reinforces e5 and stays solid, but locks the dark bishop behind pawns; d4 exploits the passivity.', 'Las negras refuerzan e5 y se mantienen sólidas, pero encierran al alfil de casillas oscuras; d4 explota la pasividad.'),
  7: l('Black exchanges before being overrun, yet cedes central influence; Nxd4 develops your knight with tempo.', 'Las negras cambian antes de ser arrolladas, pero ceden influencia central; Cxd4 desarrolla tu caballo con tiempo.'),
  9: l('Black finally attacks e4 and develops, but remains cramped; Nc3 protects everything without slowing down.', 'Las negras por fin atacan e4 y desarrollan, pero siguen apretadas; Cc3 lo protege todo sin frenarse.'),
  11: l('Black finishes development modestly, but accepts less space; castle before opening even more lines.', 'Las negras terminan modestamente el desarrollo, pero aceptan menos espacio; enroca antes de abrir más líneas.'),
}
const SETUP_G6 = 'e4 e5 Nf3 Nc6 Bc4 g6 c3 Bg7 d4 exd4 cxd4 d6 Nc3'
const SETUP_G6_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 still points at f7.', 'Ac4 sigue apuntando a f7.'),
  6: l('Against …g6, prepare a broad centre with c3.', 'Contra …g6, prepara un centro amplio con c3.'),
  8: l('d4 occupies the middle before Black is organised.', 'd4 ocupa el centro antes de que las negras se organicen.'),
  10: l('Recapture toward the centre.', 'Recaptura hacia el centro.'),
  12: l('Nc3 develops and defends your broad centre.', 'Cc3 desarrolla y defiende tu centro amplio.'),
}
const SETUP_G6_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black prepares a fianchetto and long diagonal, but spends time away from the centre; c3 readies d4.', 'Las negras preparan un fianchetto y la gran diagonal, pero gastan tiempo fuera del centro; c3 prepara d4.'),
  7: l('Black develops the bishop toward the long diagonal, yet stays passive; d4 takes the middle.', 'Las negras desarrollan el alfil hacia la gran diagonal, pero siguen pasivas; d4 toma el centro.'),
  9: l('Black releases tension to avoid being squeezed, but opens the c3 pawn’s road; recapture toward the centre.', 'Las negras sueltan la tensión para no ser estranguladas, pero abren el camino del peón c3; recaptura hacia el centro.'),
  11: l('Black consolidates e5 and finishes development, but remains cramped; Nc3 protects your broad centre.', 'Las negras consolidan e5 y terminan el desarrollo, pero siguen apretadas; Cc3 protege tu centro amplio.'),
}
const CENTRAL_WALK = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O'
const CENTRAL_WALK_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 points at f7.', 'Ac4 apunta a f7.'),
  6: l('c3 loads the central break.', 'c3 carga la ruptura central.'),
  8: l('d4 strikes before Black is ready.', 'd4 golpea antes de que las negras estén listas.'),
  10: l('Recapture toward the centre.', 'Recaptura hacia el centro.'),
  12: l('Nc3 develops with the threat of central pressure.', 'Cc3 desarrolla con amenaza de presión central.'),
  14: l('Castle and let the open e-file work.', 'Enroca y deja trabajar a la columna e abierta.'),
}
const CENTRAL_THEIR_NOTES = {
  ...SETUP_MAIN_THEIR_NOTES,
  13: l('Black grabs a pawn and centralises the knight, but falls behind in development; castle and open the e-file.', 'Las negras toman un peón y centralizan el caballo, pero se atrasan en desarrollo; enroca y abre la columna e.'),
}
const D5_THEIR_NOTES = {
  ...CENTRAL_THEIR_NOTES,
  15: l('Black removes the attacking knight and wins material, but tangles pieces; d5 hits before they coordinate.', 'Las negras eliminan el caballo atacante y ganan material, pero enredan piezas; d5 golpea antes de que se coordinen.'),
}
const FRIED_THEIR_NOTES = {
  1: l('Black claims centre space and opens the bishops; e5 becomes a target, and your Nf3 attacks it immediately.', 'Las negras toman espacio central y abren los alfiles; e5 queda como objetivo, y tu Cf3 lo ataca de inmediato.'),
  3: l('Black defends e5 and develops, but blocks the c-pawn; Bc4 keeps pointing your bishop at f7.', 'Las negras defienden e5 y desarrollan, pero bloquean el peón c; Ac4 sigue apuntando tu alfil a f7.'),
  5: l('Black counterattacks e4 instead of copying, but leaves f7 tender; Ng5 exploits that before castling.', 'Las negras contraatacan e4 en vez de copiar, pero dejan tierno f7; Cg5 lo explota antes del enroque.'),
  7: l('Black blocks the bishop and frees pieces, sacrificing a pawn for speed; exd5 keeps lines opening.', 'Las negras bloquean al alfil y liberan piezas, sacrificando un peón por velocidad; exd5 sigue abriendo líneas.'),
  9: l('Black recovers material with the knight, but walks onto the f7 firing line; Nxf7 drags the king outward.', 'Las negras recuperan material con el caballo, pero entran en la línea de fuego de f7; Cxf7 arrastra al rey fuera.'),
}
const D5_WALK = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3'
const FRIED_WALK = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5'
const FRIED_WALK_NOTES = {
  0: l('e4 claims the centre immediately.', 'e4 ocupa el centro de inmediato.'),
  2: l('Nf3 develops while attacking e5.', 'Cf3 desarrolla mientras ataca e5.'),
  4: l('Bc4 points at f7.', 'Ac4 apunta a f7.'),
  6: l('Ng5 attacks f7 before Black can castle.', 'Cg5 ataca f7 antes de que las negras enroquen.'),
  8: l('exd5 opens the centre for the attack.', 'exd5 abre el centro para el ataque.'),
}

const ITALIAN_SETUP: Lesson = {
  id: 'italian-setup',
  category: 'systems',
  system: 'italian',
  level: 1,
  side: 'w',
  title: l('Build the Italian from move one', 'Construye la Italiana desde la primera jugada'),
  intro: l(
    'You will play the Italian setup yourself from the first move: guided once, then from memory, then against the main defences Black actually chooses.',
    'Jugarás tú la estructura italiana desde la primera jugada: primero guiado, luego de memoria y después contra las defensas que las negras realmente eligen.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SETUP_TARGET,
          before: SETUP_TARGET_LAST,
      text: l(
        'This is the attacking Italian: bishop on c4, knight on f3, then c3 and d4. Build it with your own hands first — theory only sticks after that.',
        'Esta es la Italiana de ataque: alfil en c4, caballo en f3, luego c3 y d4. Primero constrúyela con tus propias manos; solo así se fija la teoría.',
      ),
      arrows: [...arrows('key', 'c4f7'), ...arrows('plan', 'c2c3 d2d4')],
      marks: marks('key', 'd4 f7'),
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_MAIN, notes: SETUP_MAIN_NOTES, theirNotes: SETUP_MAIN_THEIR_NOTES, text: l('Play the main Italian setup against …Bc5. Follow every arrow and read the reason.', 'Juega la estructura principal contra …Ac5. Sigue cada flecha y lee la razón.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_MAIN, notes: SETUP_MAIN_NOTES, theirNotes: SETUP_MAIN_THEIR_NOTES, text: l('Now rebuild the same …Bc5 line from memory.', 'Ahora reconstruye de memoria la misma línea de …Ac5.') },
    {
      kind: 'quiz',
      fen: after('e4 e5'),
          before: lastMoveOf('e4 e5'),
      text: l('Why does the Italian start with Nf3 before the bishop comes to c4?', '¿Por qué la Italiana empieza con Cf3 antes de llevar el alfil a c4?'),
      options: [
        l('It develops, attacks e5, and asks Black to declare a defence', 'Desarrolla, ataca e5 y obliga a las negras a declarar una defensa'),
        l('It prepares Ng5 at once, hitting f7 before Black can develop', 'Prepara Ng5 de inmediato, atacando f7 antes de que las negras se desarrollen'),
        l('It mainly stops ...Qh4 and keeps White’s kingside safe early on', 'Sobre todo impide ...Dh4 y mantiene seguro el flanco de rey blanco al principio'),
      ],
      answer: 0,
      why: l(
        'Nf3 is the move every Italian wants anyway. It attacks e5, develops a piece, and Black’s answer tells you whether you face …Bc5, the Two Knights, or a sideline.',
        'Cf3 es una jugada que toda Italiana quiere de todos modos. Ataca e5, desarrolla una pieza, y la respuesta negra revela si verás …Ac5, el Dos Caballos o una línea secundaria.',
      ),
      arrows: [...arrows('key', 'g1f3'), ...arrows('threat', 'f3e5')],
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_TK, notes: SETUP_TK_NOTES, theirNotes: SETUP_TK_THEIR_NOTES, text: l('Black chooses the Two Knights with …Nf6. Follow the guided moves through the sharp main line.', 'Las negras eligen el Dos Caballos con …Cf6. Sigue las jugadas guiadas por la línea principal aguda.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_TK, notes: SETUP_TK_NOTES, theirNotes: SETUP_TK_THEIR_NOTES, text: l('Repeat the Two Knights line from memory.', 'Repite de memoria la línea del Dos Caballos.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_BE7, notes: SETUP_BE7_NOTES, theirNotes: SETUP_BE7_THEIR_NOTES, text: l('Black defends quietly with …Be7. From memory, strike the centre cleanly.', 'Las negras defienden tranquilamente con …Ae7. De memoria, golpea el centro con limpieza.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_D6, notes: SETUP_D6_NOTES, theirNotes: SETUP_D6_THEIR_NOTES, text: l('Black chooses passive …d6. From memory, use the extra freedom in the centre.', 'Las negras eligen el pasivo …d6. De memoria, usa la libertad extra en el centro.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_G6, notes: SETUP_G6_NOTES, theirNotes: SETUP_G6_THEIR_NOTES, text: l('Black fianchettoes with …g6. From memory, build the broad centre.', 'Las negras fianchettan con …g6. De memoria, construye el centro amplio.') },
    {
      kind: 'concept',
      fen: SETUP_TARGET,
          before: SETUP_TARGET_LAST,
      text: l(
        'You have played the Italian against five replies. The first three moves stay fixed; then c3–d4 against …Bc5, Ng5 against …Nf6, and direct central play against quiet sidelines.',
        'Has jugado la Italiana contra cinco respuestas. Las tres primeras jugadas no cambian; luego c3–d4 contra …Ac5, Cg5 contra …Cf6 y juego central directo contra líneas tranquilas.',
      ),
      arrows: [...arrows('key', 'c4f7'), ...arrows('plan', 'c2c3 d2d4')],
      marks: marks('key', 'd4 f7'),
    },
  ],
}


export const ITALIAN_INFO: SystemInfo = {
  id: 'italian',
  side: 'w',
  family: 'white-e4',
  name: l('Italian Game', 'Italiana'),
  tagline: l('Point at f7, strike with d4 — and make development your weapon', 'Apunta a f7, golpea con d4 y convierte el desarrollo en tu arma'),
}

export const ITALIAN: Lesson[] = [
  ITALIAN_SETUP,
  {
    id: 'italian-1',
    category: 'systems',
    system: 'italian',
    level: 2,
    side: 'w',
    title: l('The Italian: bishop, centre, f7', 'La Italiana: alfil, centro y f7'),
    intro: l(
      'The Italian is simple to learn and rich to play: develop fast, point the bishop at f7, then hit the centre with c3 and d4 before Black is ready.',
      'La Italiana es sencilla de aprender y rica de jugar: desarrolla rápido, apunta el alfil a f7 y luego golpea el centro con c3 y d4 antes de que las negras estén listas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BISHOP,
          before: BISHOP_LAST,
        text: l(
          'Bc4 is the signature. The bishop looks straight at f7, the only pawn in Black’s camp defended by the king alone. You are not attacking yet — you are storing pressure.',
          'Ac4 es la firma. El alfil mira directamente a f7, el único peón del campo negro defendido solo por el rey. Todavía no atacas: estás acumulando presión.',
        ),
        arrows: arrows('key', 'c4f7'),
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: GIUOCO,
          before: GIUOCO_LAST,
        text: l(
          'Black mirrors you with …Bc5. Now c3 is the Italian’s spine: it prepares d4, when your two centre pawns hit e5 and the bishop on c5 in one move.',
          'Las negras te copian con …Ac5. Ahora c3 es la espina dorsal de la Italiana: prepara d4, cuando tus dos peones centrales golpean e5 y al alfil de c5 en una jugada.',
        ),
        arrows: [...arrows('plan', 'c2c3 d2d4'), ...arrows('threat', 'd4e5')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'quiz',
        fen: GIUOCO,
          before: GIUOCO_LAST,
        text: l('Why spend a move on c3 when it blocks your b1 knight?', '¿Por qué gastar una jugada en c3 si bloquea a tu caballo de b1?'),
        options: [
          l('The centre is worth more than one perfect square for a knight', 'El centro vale más que una casilla perfecta para un caballo'),
          l('It mainly prepares Qb3 to hit f7 before Black can castle short', 'Sobre todo prepara Db3 para atacar f7 antes de que las negras enroquen corto'),
          l('It gives the c4 bishop a safe retreat on c2 if it is attacked', 'Da al alfil de c4 una retirada segura a c2 si es atacado'),
        ],
        answer: 0,
        why: l(
          'd4 wins space with tempo. The knight can develop through d2 or a3; a broad centre and rapid development matter much more than its first-choice square.',
          'd4 gana espacio con tiempo. El caballo puede desarrollarse por d2 o a3; un centro amplio y el desarrollo rápido importan mucho más que su casilla favorita.',
        ),
        arrows: arrows('plan', 'c2c3 d2d4'),
      },
      {
        kind: 'puzzle',
        fen: GIUOCO,
          before: GIUOCO_LAST,
        text: l('White to move. Choose the quiet move that gives the Italian its spine.', 'Juegan las blancas. Elige la jugada tranquila que da espina dorsal a la Italiana.'),
        moves: uci(GIUOCO, 'c3'),
        why: l(
          'c3! You do not attack yet — you load the spring. Next d4 hits the centre, gains space, and forces Black to make decisions before finishing development.',
          '¡c3! Todavía no atacas: cargas el resorte. El próximo d4 golpea el centro, gana espacio y obliga a las negras a decidir antes de terminar el desarrollo.',
        ),
        arrows: [...arrows('key', 'c2c3'), ...arrows('plan', 'd2d4')],
      },
      {
        kind: 'concept',
        fen: CENTRAL,
          before: CENTRAL_LAST,
        text: l(
          'This is the Italian fight. Black grabbed e4, but you castled and the e-file is open. Development and central breaks are your money — not the pawn you temporarily lost.',
          'Esta es la lucha de la Italiana. Las negras tomaron e4, pero tú enrocaste y la columna e está abierta. El desarrollo y las rupturas centrales son tu dinero, no el peón que perdiste temporalmente.',
        ),
        arrows: [...arrows('route', 'f1e1'), ...arrows('plan', 'd4d5')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: CENTRAL,
          before: CENTRAL_LAST,
        text: l('Why did White castle instead of defending the knight on c3?', '¿Por qué enrocaron las blancas en vez de defender el caballo de c3?'),
        options: [
          l('To win time: the open e-file and lead in development are the real threat', 'Para ganar tiempo: la columna e abierta y la ventaja de desarrollo son la verdadera amenaza'),
          l('Because the c3 knight was never in danger, so no defence was needed', 'Porque el caballo de c3 nunca estuvo en peligro, así que no hacía falta defenderlo'),
          l('Mainly for king safety, before Black can open the centre with ...d5', 'Sobre todo por la seguridad del rey, antes de que las negras abran el centro con ...d5'),
        ],
        answer: 0,
        why: l(
          'The Italian is an initiative opening. Castling unpins the knight, activates the rook on e1, and asks Black whether greed was worth falling behind in development.',
          'La Italiana es una apertura de iniciativa. Enrocar desclava el caballo, activa la torre en e1 y pregunta a las negras si la avaricia valía quedarse atrás en desarrollo.',
        ),
        arrows: arrows('route', 'e1g1 f1e1'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
          before: TWO_KNIGHTS_LAST,
        text: l(
          'The Two Knights is Black’s counterpunch: …Nf6 attacks your e4 pawn instead of copying you. Now choose your mood — solid d3, or the sharper Ng5 that again points at f7.',
          'El Dos Caballos es el contragolpe negro: …Cf6 ataca tu peón e4 en vez de copiarte. Ahora elige tu estado de ánimo: el sólido d3 o el más afilado Cg5, que otra vez apunta a f7.',
        ),
        arrows: [...arrows('threat', 'f6e4'), ...arrows('plan', 'f3g5')],
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: EVANS,
          before: EVANS_LAST,
        text: l(
          'The Evans Gambit is the Italian with the volume up: b4 deflects the bishop so c3 and d4 arrive with even more speed. You are buying time and central control, not donating a pawn.',
          'El Gambito Evans es la Italiana a todo volumen: b4 desvía al alfil para que c3 y d4 lleguen con aún más velocidad. Compras tiempo y control central; no regalas un peón.',
        ),
        arrows: [...arrows('key', 'b2b4'), ...arrows('plan', 'c2c3 d2d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: CENTRAL_WALK,
        notes: CENTRAL_WALK_NOTES,
        theirNotes: CENTRAL_THEIR_NOTES,
        text: l('Rebuild the central Italian from move one, right into the open-e-file position.', 'Reconstruye la Italiana central desde la primera jugada hasta la posición de la columna e abierta.'),
      },
      {
        kind: 'puzzle',
        fen: RECAPTURE_CENTRE,
          before: RECAPTURE_CENTRE_LAST,
        text: l('Black has exchanged on d4. Choose the recapture that keeps the Italian centre alive.', 'Las negras han cambiado en d4. Elige la recaptura que mantiene vivo el centro italiano.'),
        moves: uci(RECAPTURE_CENTRE, 'cxd4'),
        why: l(
          'cxd4! restores the broad centre and opens the c-file for pressure. Recapturing toward the middle is the whole point of playing c3 first.',
          '¡cxd4! restaura el centro amplio y abre la columna c para presionar. Recapturar hacia el centro es la razón misma de jugar antes c3.',
        ),
        arrows: [...arrows('key', 'c3d4'), ...arrows('plan', 'e4e5')],
        marks: marks('key', 'd4'),
      },
    ],
  },
  {
    id: 'italian-2',
    category: 'systems',
    system: 'italian',
    level: 3,
    side: 'w',
    title: l('Italian plans: pins and central breaks', 'Planes de la Italiana: clavadas y rupturas'),
    intro: l(
      'The quiet Italian is not passive. You build a flexible centre, pin pieces that cannot escape, and choose the exact moment when d5 changes the whole position.',
      'La Italiana tranquila no es pasiva. Construyes un centro flexible, clavas piezas que no pueden escapar y eliges el momento exacto en que d5 cambia toda la posición.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PIANISSIMO,
          before: PIANISSIMO_LAST,
        text: l(
          'In the Giuoco Pianissimo you keep tension with d3 instead of releasing everything with d4. Knights often travel b1-d2-f1-g3, closer to Black’s king while the centre stays elastic.',
          'En el Giuoco Pianissimo mantienes la tensión con d3 en vez de soltarlo todo con d4. Los caballos suelen viajar b1-d2-f1-g3, más cerca del rey negro mientras el centro sigue elástico.',
        ),
        arrows: arrows('route', 'b1d2 d2f1 f1g3'),
        marks: marks('key', 'd3 e4'),
      },
      {
        kind: 'concept',
        fen: PIN_BASE,
          before: PIN_BASE_LAST,
        text: l(
          'Bg5 pins the f6 knight to Black’s queen. The pin is not a decoration: Nd5 adds a second attacker, and Black must calculate every move around the knight that cannot move.',
          'Ag5 clava el caballo de f6 contra la dama negra. La clavada no es decoración: Cd5 añade un segundo atacante y las negras deben calcular cada jugada alrededor del caballo que no puede moverse.',
        ),
        arrows: [...arrows('key', 'g5f6'), ...arrows('plan', 'c3d5')],
        marks: marks('key', 'f6'),
      },
      {
        kind: 'puzzle',
        fen: PINNED,
          before: PINNED_LAST,
        text: l('Black kicked the pinned pieces with …h6. Punish the pin before it disappears.', 'Las negras golpearon las piezas clavadas con …h6. Castiga la clavada antes de que desaparezca.'),
        moves: uci(PINNED, 'Nxf6+ gxf6 Bxh6'),
        why: l(
          'Nxf6+! tears the king open because the pinned knight had to be taken. After …gxf6, Bxh6 wins the pawn and leaves Black’s king naked on the dark squares.',
          '¡Cxf6+! abre al rey porque el caballo clavado debía ser capturado. Tras …gxf6, Axh6 gana el peón y deja al rey negro desnudo en las casillas oscuras.',
        ),
        arrows: [...arrows('key', 'd5f6'), ...arrows('threat', 'g5h6')],
        marks: marks('weak', 'g7 h6'),
      },
      {
        kind: 'quiz',
        fen: PIN_BASE,
          before: PIN_BASE_LAST,
        text: l('Why is a pin useful even when you cannot win material immediately?', '¿Por qué es útil una clavada aunque no puedas ganar material de inmediato?'),
        options: [
          l('It removes a defender and lets you choose when the position opens', 'Elimina un defensor y te deja elegir cuándo se abre la posición'),
          l('It forces Black to break the pin at once with ...h6 and ...g5', 'Obliga a las negras a romper la clavada de inmediato con ...h6 y ...g5'),
          l('It guarantees the pinned knight will fall once enough attackers pile up', 'Garantiza que el caballo clavado caerá en cuanto se acumulen suficientes atacantes'),
        ],
        answer: 0,
        why: l(
          'A pinned piece is a frozen defender. You can pile up, improve every other piece, and release the tension only when the tactics favour you.',
          'Una pieza clavada es un defensor congelado. Puedes acumular presión, mejorar todas tus demás piezas y soltar la tensión solo cuando las tácticas te favorecen.',
        ),
        arrows: arrows('key', 'g5f6'),
      },
      {
        kind: 'concept',
        fen: H6_PLAN,
          before: H6_PLAN_LAST,
        text: l(
          'If …h6 keeps your bishop out of g5, switch plans. Be3 offers the bishop trade; if Black takes, fxe3 opens the f-file, and Qe1-g3 plus Nh4 becomes a direct kingside plan.',
          'Si …h6 mantiene tu alfil fuera de g5, cambia de plan. Ae3 ofrece el cambio de alfiles; si las negras toman, fxe3 abre la columna f, y De1-g3 más Ch4 se convierte en un plan directo contra el rey.',
        ),
        arrows: [...arrows('route', 'd1e1 e1g3'), ...arrows('route', 'f3h4')],
        marks: marks('key', 'f2 g7'),
      },
      {
        kind: 'quiz',
        fen: PIANISSIMO,
          before: PIANISSIMO_LAST,
        text: l('Why do Italian players often tuck in the quiet move a3?', '¿Por qué los jugadores de la Italiana suelen incluir la tranquila a3?'),
        options: [
          l('It gives the c4 bishop an escape square on a2', 'Da al alfil de c4 una casilla de escape en a2'),
          l('It wins a pawn on b4', 'Gana un peón en b4'),
          l('It prevents Black from developing the c8 bishop', 'Impide que las negras desarrollen el alfil de c8'),
        ],
        answer: 0,
        why: l(
          'The light-squared bishop is the soul of the opening. a3 means …Na5 no longer trades it off; the bishop slips to a2 and keeps staring down the long diagonal.',
          'El alfil de casillas claras es el alma de la apertura. a3 hace que …Ca5 ya no lo cambie; el alfil se escabulle a a2 y sigue mirando por la gran diagonal.',
        ),
        arrows: arrows('plan', 'a2a3 c4a2'),
      },
      {
        kind: 'puzzle',
        fen: D5_POSITION,
          before: D5_POSITION_LAST,
        text: l('Do not recapture automatically. Black’s pieces are tangled — strike the centre now.', 'No recaptures automáticamente. Las piezas negras están enredadas: golpea ahora el centro.'),
        moves: uci(D5_POSITION, 'd5'),
        why: l(
          'd5! attacks the knight before Black can consolidate with …d5. The open e-file, loose minor pieces, and your space advantage all become part of one attack.',
          '¡d5! ataca el caballo antes de que las negras consoliden con …d5. La columna e abierta, las piezas menores sueltas y tu ventaja de espacio forman un solo ataque.',
        ),
        arrows: [...arrows('key', 'd4d5'), ...arrows('threat', 'd5c6')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: D5_WALK,
        notes: CENTRAL_WALK_NOTES,
        text: l('Play from move one into the tangled central position where d5 becomes the key break.', 'Juega desde la primera jugada hasta la enredada posición central donde d5 es la ruptura clave.'),
        theirNotes: D5_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: PIN_QUESTION,
          before: PIN_QUESTION_LAST,
        text: l('The pin is in place and Black has played …d6. Add a second attacker to the pinned knight.', 'La clavada está lista y las negras jugaron …d6. Añade un segundo atacante al caballo clavado.'),
        moves: uci(PIN_QUESTION, 'Nd5'),
        why: l(
          'Nd5! exploits the pin immediately: the f6 knight cannot move without losing the queen, so your knight lands in the centre with tempo.',
          '¡Cd5! explota la clavada de inmediato: el caballo f6 no puede moverse sin perder la dama, así que tu caballo entra al centro con tiempo.',
        ),
        arrows: [...arrows('key', 'c3d5'), ...arrows('threat', 'd5f6')],
        marks: marks('key', 'd5 f6'),
      },
    ],
  },
  {
    id: 'italian-3',
    category: 'systems',
    system: 'italian',
    level: 4,
    side: 'w',
    title: l('Italian traps: greed gets punished', 'Trampas de la Italiana: la avaricia se castiga'),
    intro: l(
      'The Italian breeds real tactics: the Fried Liver, the Traxler counterattack, the Blackburne Shilling, and Evans Gambit traps. Learn the ideas without becoming a trap-only player.',
      'La Italiana genera tácticas reales: el Hígado Frito, el contrataque Traxler, el Blackburne Shilling y las trampas del Evans. Aprende las ideas sin volverte un jugador que solo busca trampas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FRIED,
          before: FRIED_LAST,
        text: l(
          'After Ng5, Black’s natural …Nxd5 walks into the Fried Liver. Strong players usually choose …Na5 or …b5 instead; recapturing “naturally” is exactly what White hopes for.',
          'Tras Cg5, la natural …Cxd5 cae en el Hígado Frito. Los jugadores fuertes suelen elegir …Ca5 o …b5 en su lugar; recapturar “naturalmente” es exactamente lo que esperan las blancas.',
        ),
        arrows: [...arrows('threat', 'g5f7'), ...arrows('key', 'd1f3')],
        marks: marks('weak', 'f7 d5'),
      },
      {
        kind: 'puzzle',
        fen: FRIED,
          before: FRIED_LAST,
        text: l('Black just recaptured on d5. Drag the king into the open before it can run.', 'Las negras acaban de recapturar en d5. Arrastra al rey a la intemperie antes de que pueda huir.'),
        moves: uci(FRIED, 'Nxf7 Kxf7 Qf3+'),
        why: l(
          'Nxf7! is a real sacrifice, not a cheap trick: the king must take, then Qf3+ attacks the exposed king and the d5 knight. Black survives only by walking into the centre.',
          '¡Cxf7! es un sacrificio real, no un truco barato: el rey debe tomar, luego Df3+ ataca al rey expuesto y al caballo de d5. Las negras solo sobreviven caminando hacia el centro.',
        ),
        arrows: [...arrows('key', 'g5f7'), ...arrows('threat', 'd1f3')],
        marks: marks('weak', 'e6 d5'),
      },
      {
        kind: 'quiz',
        fen: BLACKBURNE,
          before: BLACKBURNE_LAST,
        text: l('The Blackburne Shilling Gambit: Black offers both the knight and the e5 pawn. What punishes it?', 'El gambito Blackburne Shilling: las negras ofrecen tanto el caballo como el peón e5. ¿Qué lo castiga?'),
        options: [
          l('Nxd4 — take the offered knight', 'Cxd4 — tomar el caballo ofrecido'),
          l('Nxe5 — grab the loose pawn', 'Cxe5 — comer el peón suelto'),
          l('O-O — castle and ignore everything', 'O-O — enrocar e ignorarlo todo'),
        ],
        answer: 0,
        why: l(
          'Nxd4! takes the piece Black actually offered. The trap is Nxe5? Qg5!, hitting the knight and g2; after the correct capture, Black has spent moves moving one knight instead of developing.',
          '¡Cxd4! toma la pieza que las negras realmente ofrecieron. La trampa es ¿Cxe5? Dg5!, golpeando el caballo y g2; tras la captura correcta, las negras han gastado tiempos moviendo un caballo en vez de desarrollar.',
        ),
        arrows: [...arrows('key', 'f3d4'), ...arrows('threat', 'd8g5')],
      },
      {
        kind: 'puzzle',
        fen: TRAXLER,
          before: TRAXLER_LAST,
        text: l('The Traxler is coming: Black wants …Bxf2+ chaos. Choose the capture that keeps control.', 'Se acerca el Traxler: las negras quieren el caos de …Axf2+. Elige la captura que mantiene el control.'),
        moves: uci(TRAXLER, 'Bxf7+'),
        why: l(
          'Bxf7+! is the cleaner capture. The knight capture allows the famous …Bxf2+ firestorm; taking with the bishop checks first and keeps the king’s exposure under your control.',
          '¡Axf7+! es la captura más limpia. La captura del caballo permite la famosa tormenta …Axf2+; tomar con el alfil da jaque primero y mantiene bajo tu control la exposición del rey.',
        ),
        arrows: [...arrows('key', 'c4f7'), ...arrows('threat', 'c5f2')],
        marks: marks('weak', 'f7 f2'),
      },
      {
        kind: 'puzzle',
        fen: ITTRAP,
          before: ITTRAP_LAST,
        text: l('Black greedily captured on c3 and your rook is attacked. Do not save it — punish the king.', 'Las negras capturaron avariciosamente en c3 y tu torre está atacada. No la salves: castiga al rey.'),
        moves: uci(ITTRAP, 'Ba3'),
        why: l(
          'Ba3! is the point of the whole trap. The bishop cuts off castling, Re1+ comes next, and Black’s king stays in the centre while your pieces flood in.',
          '¡Aa3! es la clave de toda la trampa. El alfil corta el enroque, Te1+ llega después, y el rey negro se queda en el centro mientras tus piezas entran en avalancha.',
        ),
        arrows: [...arrows('key', 'c1a3'), ...arrows('plan', 'f1e1')],
        marks: marks('weak', 'e8 c3'),
      },
      {
        kind: 'puzzle',
        fen: GIUOCO,
          before: GIUOCO_LAST,
        text: l('Finish with the boldest Italian weapon. Offer a pawn to buy the centre and time.', 'Termina con el arma italiana más audaz. Ofrece un peón para comprar centro y tiempo.'),
        moves: uci(GIUOCO, 'b4'),
        why: l(
          'b4! is the Evans Gambit. If the bishop takes, c3 attacks it while building d4; Black is a pawn up but must solve development under fire.',
          '¡b4! es el Gambito Evans. Si el alfil toma, c3 lo ataca mientras construyes d4; las negras tienen un peón de más, pero deben resolver su desarrollo bajo fuego.',
        ),
        arrows: [...arrows('key', 'b2b4'), ...arrows('plan', 'c2c3 d2d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: FRIED_WALK,
        notes: FRIED_WALK_NOTES,
        text: l('Rebuild the Two Knights path from move one until Black walks into the Fried Liver position.', 'Reconstruye el camino del Dos Caballos desde la primera jugada hasta que las negras caen en el Hígado Frito.'),
        theirNotes: FRIED_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: EVANS_ACCEPTED,
          before: EVANS_ACCEPTED_LAST,
        text: l('Black accepted the Evans pawn. Turn the deflected bishop into speed and centre control.', 'Las negras aceptaron el peón Evans. Convierte el alfil desviado en velocidad y control central.'),
        moves: uci(EVANS_ACCEPTED, 'c3 Ba5 d4'),
        why: l(
          'c3! attacks the bishop while preparing d4. After the retreat, d4 occupies the centre and Black must defend instead of enjoying the extra pawn.',
          '¡c3! ataca al alfil mientras prepara d4. Tras la retirada, d4 ocupa el centro y las negras deben defenderse en vez de disfrutar el peón extra.',
        ),
        arrows: [...arrows('key', 'c2c3'), ...arrows('plan', 'd2d4')],
        marks: marks('key', 'd4'),
      },
    ],
  },
]
