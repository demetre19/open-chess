import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Andrew Greet, Beating Unusual Chess Defences: 1 e4 (Everyman), Alekhine
// chapter (printed pp.195–261, Games 38–53): repertoire survey pp.195–196; main line Games 38–39
// (pp.195–201); Kengis 5...g6 Game 42 (pp.211–216); 5...Nd7?! Game 43 (pp.217–222); 4...Bg4
// Games 44–48 (pp.223–245); Emms 5...c6 Game 46 (pp.235–239); traps Games 48, 52 (pp.243–245,
// 256–259). All teaching text is original.

export const BEAT_ALEKHINE_INFO: SystemInfo = {
  id: 'beat-alekhine',
  side: 'w',
  family: 'beat',
  counters: 'alekhine',
  name: { en: 'Beating the Alekhine', es: 'Contra la Alekhine' },
  tagline: {
    en: 'Space first, no trades — the Nf3 retreat squeeze',
    es: 'Espacio primero, sin cambios: la presión con la retirada Cf3',
  },
}

const START = after('')
const START_LAST = lastMoveOf('')
const MAIN_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5 O-O Nd7 Nf3 e6 c4 N5f6 Nc3 Bd6'
const KENGIS_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1 O-O Bb3 Nd7 Nf3 N7f6 c4 Nc7'
const ND7_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nf3 e6 c4 N5f6 Nc3 c5 Be2 Be7 O-O O-O'
const BG4_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 cxd5 Bxf3 gxf3 Nc8 f4'
const EMMS_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 c6 c4 Nb6 Ng5 Bxe2 Qxe2 h6 Nf3 dxe5 dxe5 e6 O-O Qd7 Nc3 Qc7 Bf4'
const AT1_LINE = 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6 a4 a5 Nc3 dxe5 Nxe5 Nbd7 Bf4 c6 Bd3 Nf6 Nf3 g6 d5'
const MAIN = after(MAIN_LINE)
const MAIN_LAST = lastMoveOf(MAIN_LINE)
const BG4 = after(BG4_LINE)
const EMMS = after(EMMS_LINE)
const NF3_QUIZ = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5 O-O Nd7')
const NF3_QUIZ_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5 O-O Nd7')
const NXE5_QUIZ = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5')
const NXE5_QUIZ_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5')
const H3_QUIZ = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2')
const H3_QUIZ_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2')
const D5_PUZZLE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nf3 e6 c4 N5f6 Nc3 c5')
const D5_PUZZLE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nf3 e6 c4 N5f6 Nc3 c5')
const AT1_PUZZLE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6 a4 a5 Nc3 dxe5 Nxe5 Nbd7 Bf4 c6 Bd3 Nf6 Nf3 g6')
const AT1_PUZZLE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6 a4 a5 Nc3 dxe5 Nxe5 Nbd7 Bf4 c6 Bd3 Nf6 Nf3 g6')
const AT2_PUZZLE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5 Nxe5 Bxe2 Qxe2 Nd7')
const AT2_PUZZLE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5 Nxe5 Bxe2 Qxe2 Nd7')
const GXF3_PUZZLE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 cxd5 Bxf3')
const GXF3_PUZZLE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 cxd5 Bxf3')
const NXC4_PUZZLE = after('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O a3 d5 Bd3 c6 Rfe1 Nxc4')
const NXC4_PUZZLE_LAST = lastMoveOf('e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O a3 d5 Bd3 c6 Rfe1 Nxc4')

const MAIN_NOTES = {
  0: l('e4 claims the centre and invites the Alekhine bait.', 'e4 ocupa el centro e invita al cebo de la Alekhine.'),
  2: l('e5 drives the knight away and grabs space.', 'e5 expulsa al caballo y gana espacio.'),
  4: l('d4 builds the big centre the knight was sold against.', 'd4 construye el centro grande contra el que se vendió el caballo.'),
  6: l('Nf3 develops to the active square and keeps e5 options open.', 'Cf3 desarrolla a la casilla activa y mantiene abiertas las opciones en e5.'),
  8: l('Nxe5 recaptures with the knight — keep the tension, do not trade into freedom for Black.', 'Cxe5 recaptura con el caballo: mantén la tensión, no cambies a libertad para las negras.'),
  10: l('Be2 keeps the bishop useful behind the centre and prepares castling.', 'Ae2 mantiene útil al alfil tras el centro y prepara el enroque.'),
  12: l('O-O puts your king safe before the squeeze begins.', 'O-O pone tu rey a salvo antes de que empiece la presión.'),
  14: l('Nf3 is the thematic retreat: you keep the squeeze instead of trading the e5 knight.', 'Cf3 es la retirada temática: mantienes la presión en vez de cambiar el caballo de e5.'),
  16: l('c4 gains space and harasses the d5 knight.', 'c4 gana espacio y hostiga al caballo de d5.'),
  18: l('Nc3 supports the centre and prepares e5–e6 pressure next.', 'Cc3 apoya el centro y prepara presión con e5–e6 después.'),
}
const MAIN_THEIR_NOTES = {
  1: l('…Nf6 provokes e5 and offers your own centre as bait.', '…Cf6 provoca e5 y ofrece tu centro como cebo.'),
  3: l('…Nd5 takes the bait square and hits d4 and f4.', '…Cd5 ocupa la casilla cebo y golpea d4 y f4.'),
  5: l('…d6 challenges e5 and prepares …dxe5.', '…d6 desafía e5 y prepara …dxe5.'),
  7: l('…dxe5 opens the d-file and clears resources for Black.', '…dxe5 abre la columna d y libera recursos para las negras.'),
  9: l('…c6 supports …Nb6/…d5 and keeps the centre closed for now.', '…c6 apoya …Cb6/…d5 y mantiene cerrado el centro por ahora.'),
  11: l('…Bf5 develops the bishop outside the pawn chain.', '…Af5 desarrolla el alfil fuera de la cadena de peones.'),
  13: l('…Nd7 attacks your e5 knight and eyes …Nxe5 trades.', '…Cd7 ataca tu caballo de e5 y apunta a cambios con …Cxe5.'),
  15: l('…e6 supports d5 and prepares freeing breaks.', '…e6 apoya d5 y prepara rupturas liberadoras.'),
  17: l('…N5f6 regroups the knight toward the centre.', '…C5f6 reagrupa el caballo hacia el centro.'),
  19: l('…Bd6 puts the bishop on the active diagonal toward h2.', '…Ad6 coloca el alfil en la diagonal activa hacia h2.'),
}
const KENGIS_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: l('Bc4 develops to the active square and eyes f7 — your space gains a target.', 'Ac4 desarrolla a la casilla activa y mira f7: tu espacio gana un objetivo.'),
  12: l('O-O: king safe, centre intact.', 'O-O: rey seguro y centro intacto.'),
  14: l('Re1 supports e5 and prepares the central clamp.', 'Te1 apoya e5 y prepara el candado central.'),
  16: l('Bb3 retreats from the exposed c4 square and keeps the bishop central.', 'Ab3 retrocede desde la casilla expuesta c4 y mantiene central al alfil.'),
  18: l('Nf3 refuses the freeing knight trades and keeps the space edge.', 'Cf3 rechaza los cambios liberadores de caballos y mantiene la ventaja de espacio.'),
  20: l('c4 gains queenside space and keeps the d5 knight passive.', 'c4 gana espacio en la dama y mantiene pasivo al caballo de d5.'),
}
const KENGIS_THEIR_NOTES = {
  1: MAIN_THEIR_NOTES[1],
  3: MAIN_THEIR_NOTES[3],
  5: MAIN_THEIR_NOTES[5],
  7: MAIN_THEIR_NOTES[7],
  9: l('…g6 prepares the fianchetto against your centre.', '…g6 prepara el fianchetto contra tu centro.'),
  11: l('…c6 supports d5 and prepares …b5 space.', '…c6 apoya d5 y prepara espacio con …b5.'),
  13: l('…Bg7 puts the bishop on the long diagonal.', '…Ag7 coloca el alfil en la gran diagonal.'),
  15: l('…O-O: Black castles before your centre rolls.', '…O-O: las negras enrocan antes de que avance tu centro.'),
  17: l('…Nd7 attacks e5 and eyes f6.', '…Cd7 ataca e5 y mira f6.'),
  19: l('…N7f6 regroups toward the kingside.', '…C7f6 reagrupa hacia el flanco de rey.'),
  21: l('…Nc7 retreats the d5 knight to a passive square.', '…Cc7 retrocede el caballo de d5 a una casilla pasiva.'),
}
const ND7_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: MAIN_NOTES[8],
  10: l('Nf3 is the simple, pragmatic answer — retreat and keep every advantage.', 'Cf3 es la respuesta simple y pragmática: retrocede y conserva toda la ventaja.'),
  12: l('c4 gains space and harasses the knight.', 'c4 gana espacio y hostiga al caballo.'),
  14: l('Nc3 supports the centre before Black breaks.', 'Cc3 apoya el centro antes de la ruptura negra.'),
  16: l('Be2 finishes development behind the centre.', 'Ae2 completa el desarrollo tras el centro.'),
  18: l('O-O puts your king safe with the edge intact.', 'O-O pone tu rey a salvo con la ventaja intacta.'),
}
const ND7_THEIR_NOTES = {
  1: MAIN_THEIR_NOTES[1],
  3: MAIN_THEIR_NOTES[3],
  5: MAIN_THEIR_NOTES[5],
  7: MAIN_THEIR_NOTES[7],
  9: l('…Nd7 attacks e5 at once and invites knight trades.', '…Cd7 ataca e5 al instante e invita a cambios de caballos.'),
  11: l('…e6 supports d5 and frees the bishop.', '…e6 apoya d5 y libera al alfil.'),
  13: l('…N5f6 regroups toward the centre.', '…C5f6 reagrupa hacia el centro.'),
  15: l('…c5 is the freeing break you have to meet calmly.', '…c5 es la ruptura liberadora que debes enfrentar con calma.'),
  17: l('…Be7 develops toward your centre.', '…Ae7 desarrolla hacia tu centro.'),
  19: l('…O-O: Black castles with the centre still yours.', '…O-O: las negras enrocan con el centro aún tuyo.'),
}
const BG4_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('Be2 breaks the pin calmly and connects your pieces.', 'Ae2 rompe la clavada con calma y conecta tus piezas.'),
  10: l('O-O puts your king safe before Black breaks in the centre.', 'O-O pone tu rey a salvo antes de la ruptura central negra.'),
  12: l('c4 gains space and attacks the d5 knight.', 'c4 gana espacio y ataca al caballo de d5.'),
  14: l('Nc3 supports the centre and prepares Be3.', 'Cc3 apoya el centro y prepara Ae3.'),
  16: l('Be3 takes the long diagonal and prepares f4.', 'Ae3 ocupa la gran diagonal y prepara f4.'),
  18: l('cxd5 accepts the central tension on your terms.', 'cxd5 acepta la tensión central en tus términos.'),
  20: l('gxf3 is the recapture that fixes Black’s structure: the g-file opens for you.', 'gxf3 es la recaptura que fija la estructura negra: la columna g se abre para ti.'),
  22: l('f4 fixes Black’s pawn and seals your kingside space.', 'f4 fija el peón negro y sella tu espacio en el flanco de rey.'),
}
const BG4_THEIR_NOTES = {
  1: MAIN_THEIR_NOTES[1],
  3: MAIN_THEIR_NOTES[3],
  5: MAIN_THEIR_NOTES[5],
  7: l('…Bg4 pins your knight and eyes the centre — Be2 answers it.', '…Ag4 clava tu caballo y mira el centro: Ae2 es la respuesta.'),
  9: l('…e6 supports d5 and prepares …Be7.', '…e6 apoya d5 y prepara …Ae7.'),
  11: l('…Be7 develops toward the centre.', '…Ae7 desarrolla hacia el centro.'),
  13: l('…Nb6 retreats the knight and eyes c4.', '…Cb6 retrocede el caballo y mira c4.'),
  15: l('…O-O: Black castles before the central break.', '…O-O: las negras enrocan antes de la ruptura central.'),
  17: l('…d5?! is the popular break — and a significant error here.', '…d5?! es la ruptura popular, y un error importante aquí.'),
  19: l('…Bxf3 trades the bishop before your pawn recapture.', '…Bxf3 cambia el alfil antes de tu recaptura con el peón.'),
  21: l('…Nc8 retreats the b6 knight to passivity.', '…Cc8 retrocede el caballo de b6 a la pasividad.'),
}
const EMMS_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('Be2 breaks the pin before Black’s break comes.', 'Ae2 rompe la clavada antes de la ruptura negra.'),
  10: l('c4 gains space at once — do not allow …dxe5 ideas first.', 'c4 gana espacio al instante: no permitas primero ideas con …dxe5.'),
  12: l('Ng5 hits f7 and forces Black to declare the bishop’s future.', 'Cg5 golpea f7 y obliga a las negras a declarar el futuro del alfil.'),
  14: l('Qxe2 recaptures with the queen and keeps every piece active.', 'Dxe2 recaptura con la dama y mantiene activas todas tus piezas.'),
  16: l('Nf3 returns with a tempo and keeps the space edge.', 'Cf3 regresa con tempo y mantiene la ventaja de espacio.'),
  18: l('dxe5 recaptures toward the centre and opens lines for your bishops.', 'dxe5 recaptura hacia el centro y abre líneas para tus alfiles.'),
  20: l('O-O finishes development with a queenside edge.', 'O-O completa el desarrollo con ventaja en la dama.'),
  22: l('Nc3 supports the centre and prepares Be3/f4 next.', 'Cc3 apoya el centro y prepara Ae3/f4 después.'),
  24: l('Bf4 puts the bishop on the active square toward Black’s king.', 'Af4 coloca el alfil en la casilla activa hacia el rey negro.'),
}
const EMMS_THEIR_NOTES = {
  1: MAIN_THEIR_NOTES[1],
  3: MAIN_THEIR_NOTES[3],
  5: MAIN_THEIR_NOTES[5],
  7: l('…Bg4 pins the knight — Be2 is the calm answer.', '…Ag4 clava el caballo: Ae2 es la respuesta tranquila.'),
  9: l('…c6 supports …Nb6 and the d5 break.', '…c6 apoya …Cb6 y la ruptura en d5.'),
  11: l('…Nb6 retreats and eyes your c4 pawn.', '…Cb6 retrocede y mira tu peón de c4.'),
  13: l('…Bxe2 accepts the trade your Ng5 forced.', '…Axe2 acepta el cambio que tu Cg5 forzó.'),
  15: l('…h6 chases the knight from g5.', '…h6 persigue al caballo de g5.'),
  17: l('…dxe5 frees Black’s centre for a moment.', '…dxe5 libera por un momento el centro negro.'),
  19: l('…e6 supports d5 and frees the bishop.', '…e6 apoya d5 y libera al alfil.'),
  21: l('…Qd7 regroups the queen to cover the centre.', '…Dd7 reagrupa la dama para cubrir el centro.'),
  23: l('…Qc7 supports …e6 and prepares queenside play.', '…Dc7 apoya …e6 y prepara juego en la dama.'),
}
const AT1_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: MAIN_NOTES[6],
  8: l('a4 gains queenside space and fixes the knight’s retreat.', 'a4 gana espacio en la dama y fija la retirada del caballo.'),
  10: l('Nc3 develops with tempo ideas against the centre.', 'Cc3 desarrolla con ideas de tempo contra el centro.'),
  12: l('Nxe5 keeps the knight central after …dxe5.', 'Cxe5 mantiene central al caballo tras …dxe5.'),
  14: l('Bf4 develops to the active square before Black frees up.', 'Af4 desarrolla a la casilla activa antes de que las negras se liberen.'),
  16: l('Bd3 eyes h7 and supports the coming d5 wedge.', 'Ad3 mira h7 y apoya la cuña d5 que viene.'),
  18: l('Nf3 refuses trades and keeps every attacking piece on the board.', 'Cf3 rechaza cambios y mantiene en pie todas tus piezas de ataque.'),
  20: l('d5!! is the wrecking ball: your pawn turns the …c6/…g6 shell into rubble.', '¡d5!! es la bola de demolición: tu peón convierte la coraza …c6/…g6 en escombros.'),
}
const AT1_THEIR_NOTES = {
  1: MAIN_THEIR_NOTES[1],
  3: MAIN_THEIR_NOTES[3],
  5: MAIN_THEIR_NOTES[5],
  7: l('…Nb6 retreats and eyes your a4 pawn.', '…Cb6 retrocede y mira tu peón de a4.'),
  9: l('…a5 stops a5 and fixes the queenside tension.', '…a5 detiene a5 y fija la tensión en la dama.'),
  11: l('…dxe5?! frees the centre a move too early.', '…dxe5?! libera el centro una jugada demasiado pronto.'),
  13: l('…N8d7 attacks your e5 knight.', '…C8d7 ataca tu caballo de e5.'),
  15: l('…c6 supports d5 and prepares …b5.', '…c6 apoya d5 y prepara …b5.'),
  17: l('…Nf6 regroups toward the centre.', '…Cf6 reagrupa hacia el centro.'),
  19: l('…g6?! weakens f6 and the dark squares around the king.', '…g6?! debilita f6 y las casillas oscuras junto al rey.'),
}

const BEAT_ALEKHINE_SETUP: Lesson = {
  id: 'beat-alekhine-setup',
  category: 'systems',
  system: 'beat-alekhine',
  level: 1,
  side: 'w',
  title: l('Take space first against the Alekhine', 'Gana espacio primero contra la Alekhine'),
  intro: l(
    'The Alekhine sells you a pawn-shaped bait. Your answer is 2.e5, 3.d4 and 4.Nf3: take the space, keep the tension, and never trade your way into giving Black the freeing exchanges it wants.',
    'La Alekhine te vende un cebo con forma de peón. Tu respuesta es 2.e5, 3.d4 y 4.Cf3: toma el espacio, mantén la tensión y nunca regales con cambios las rupturas liberadoras que busca las negras.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      before: MAIN_LAST,
      text: l(
        'This is your squeeze: big centre, knight driven back, and the thematic 8.Nf3! retreat. You kept every pawn, refused the freeing trades, and Black’s extra tempo bought nothing. Now build it yourself.',
        'Esta es tu presión: centro grande, caballo expulsado y la retirada temática 8.Cf3!. Conservaste cada peón, rechazaste los cambios liberadores y el tempo extra negro no compró nada. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('plan', 'e5f3 c2c4'), ...arrows('key', 'd4d5 e5e6')],
      marks: [marks('key', 'e5')[0], marks('key', 'd4')[0], marks('weak', 'd5')[0]],
    },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR_NOTES, text: l('Play the main line: 2.e5, 3.d4, 4.Nf3, then 5.Nxe5. Follow the arrows and read why each move is played.', 'Juega la línea principal: 2.e5, 3.d4, 4.Cf3 y luego 5.Cxe5. Sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR_NOTES, text: l('Now from memory. Same squeeze, no arrows — finish on 8.Nf3 and the c4 clamp.', 'Ahora de memoria. La misma presión, sin flechas: termina en 8.Cf3 y el candado c4.') },
    {
      kind: 'quiz',
      fen: NF3_QUIZ,
      before: NF3_QUIZ_LAST,
      text: l('Black has just played …Nd7, attacking your e5 knight. Why is 8.Nf3! the thematic move?', 'Las negras acaban de jugar …Cd7, atacando tu caballo de e5. ¿Por qué 8.Cf3! es la jugada temática?'),
      options: [
        l('It trades the knight on d7 and opens the centre for your bishops', 'Cambia el caballo en d7 y abre el centro para tus alfiles'),
        l('It keeps the squeeze: no freeing exchange, and c4/Nc3 follow with the space edge intact', 'Mantiene la presión: sin cambio liberador, y siguen c4/Cc3 con la ventaja de espacio intacta'),
        l('It wins the d7 knight next move, since Black cannot defend it after …e6', 'Gana el caballo de d7 en la siguiente jugada, porque las negras no pueden defenderlo tras …e6'),
      ],
      answer: 1,
      why: l(
        '8.Nf3! just retreats. You refuse the trades that would free Black’s cramped pieces, keep the e5/d4 space wedge, and follow with c4 and Nc3. The knight on e5 was strong because it stayed — retreat it and the squeeze remains.',
        '¡8.Cf3! solo retrocede. Rechazas los cambios que liberarían a las piezas negras apretadas, conservas la cuña de espacio e5/d4 y sigues con c4 y Cc3. El caballo de e5 era fuerte porque se quedaba: retirarlo y la presión permanece.',
      ),
      arrows: [...arrows('route', 'e5f3'), ...arrows('plan', 'c2c4')],
      marks: marks('key', 'f3'),
    },
    {
      kind: 'quiz',
      fen: NXE5_QUIZ,
      before: NXE5_QUIZ_LAST,
      text: l('After …dxe5, why do you recapture with 5.Nxe5 instead of 5.dxe5?', 'Tras …dxe5, ¿por qué recapturas con 5.Cxe5 en vez de 5.dxe5?'),
      options: [
        l('Nxe5 keeps the knight active on e5 and preserves the d4 tension against Black’s centre', 'Cxe5 mantiene activo al caballo en e5 y conserva la tensión de d4 contra el centro negro'),
        l('It wins the e5 pawn for good, because Black cannot recapture anything back', 'Gana el peón de e5 para siempre, porque las negras no pueden recapturar nada'),
        l('It prepares O-O-O and a mating attack before Black can castle short', 'Prepara O-O-O y un ataque de mate antes de que las negras enroquen corto'),
      ],
      answer: 0,
      why: l(
        '5.Nxe5 keeps the knight on the strong e5 square and leaves your d4 pawn pressing the centre. 5.dxe5 releases that tension and lets Black develop freely with …Nd7 and …c5. Keep the pawn tension — space first, trades never.',
        '5.Cxe5 mantiene al caballo en la fuerte casilla e5 y deja tu peón de d4 presionando el centro. 5.dxe5 suelta esa tensión y deja a las negras desarrollar libremente con …Cd7 y …c5. Mantén la tensión de peones: espacio primero, cambios nunca.',
      ),
      arrows: [...arrows('key', 'f3e5'), ...arrows('plan', 'd4d5')],
      marks: [marks('key', 'e5')[0], marks('key', 'd4')[0]],
    },
    {
      kind: 'concept',
      fen: MAIN,
      before: MAIN_LAST,
      text: l(
        'Your recipe against every Alekhine branch: 2.e5, 3.d4, 4.Nf3, meet …dxe5 with Nxe5, castle, and retreat Nf3 instead of trading. The knight that “lost” e5 often wins the game from f3.',
        'Tu receta contra toda rama de la Alekhine: 2.e5, 3.d4, 4.Cf3, responde a …dxe5 con Cxe5, enroca y retrocede Cf3 en vez de cambiar. El caballo que “perdió” e5 suele ganar la partida desde f3.',
      ),
      marks: [marks('key', 'f3')[0], marks('key', 'c4')[0]],
      arrows: arrows('plan', 'e5f3 c2c4 b1c3'),
    },
  ],
}

export const BEAT_ALEKHINE: Lesson[] = [
  BEAT_ALEKHINE_SETUP,
  {
    id: 'beat-alekhine-plans',
    category: 'systems',
    system: 'beat-alekhine',
    level: 2,
    side: 'w',
    title: l('Alekhine branches: Kengis, Nd7, Bg4 and Emms', 'Ramas de la Alekhine: Kengis, Cd7, Ag4 y Emms'),
    intro: l(
      'Black tries four escapes from your squeeze: …g6 against the centre, …Nd7 provoking trades, …Bg4 pinning, and the Emms …c6 system. Your answer is the same every time — space, no trades, and the right central break.',
      'Las negras prueban cuatro escapes de tu presión: …g6 contra el centro, …Cd7 provocando cambios, …Ag4 clavando y el sistema Emms con …c6. Tu respuesta es siempre la misma: espacio, sin cambios y la ruptura central correcta.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BG4,
        before: lastMoveOf(BG4_LINE),
        text: l(
          'Four branches, one method. Against …g6 you play Bc4 and Bb3; against …Nd7 you simply retreat Nf3; against …Bg4 you break with Be2 and meet …d5 with cxd5; against Emms you strike with c4 and Ng5. Learn the first move of each reply and the branch is yours.',
          'Cuatro ramas, un método. Contra …g6 juegas Ac4 y Ab3; contra …Cd7 simplemente retrocedes Cf3; contra …Ag4 rompes con Ae2 y respondes a …d5 con cxd5; contra Emms golpeas con c4 y Cg5. Aprende la primera jugada de cada respuesta y la rama es tuya.',
        ),
        arrows: [...arrows('plan', 'c2c4 d4d5'), ...arrows('route', 'f3g5')],
        marks: [marks('key', 'd5')[0], marks('key', 'c4')[0]],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: KENGIS_LINE, notes: KENGIS_NOTES, theirNotes: KENGIS_THEIR_NOTES, text: l('Black goes for the Kengis …g6. Follow the arrows: Bc4, castle, Re1, then Bb3 and the c4 clamp.', 'Las negras van por la …g6 de Kengis. Sigue las flechas: Ac4, enroque, Te1 y luego Ab3 y el candado c4.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: ND7_LINE, notes: ND7_NOTES, theirNotes: ND7_THEIR_NOTES, text: l('Black provokes with 5…Nd7?!. From memory: retreat 6.Nf3! and keep every advantage.', 'Las negras provocan con 5…Cd7?!. De memoria: retrocede 6.Cf3! y conserva toda la ventaja.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: BG4_LINE, notes: BG4_NOTES, theirNotes: BG4_THEIR_NOTES, text: l('Black pins with 4…Bg4. From memory: Be2, castle, c4, Be3 — and meet …d5 with cxd5.', 'Las negras clavan con 4…Ag4. De memoria: Ae2, enroque, c4, Ae3, y responde a …d5 con cxd5.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: EMMS_LINE, notes: EMMS_NOTES, theirNotes: EMMS_THEIR_NOTES, text: l('The Emms system with 5…c6. From memory: c4 at once, then 7.Ng5! hitting f7.', 'El sistema Emms con 5…c6. De memoria: c4 al instante y luego 7.Cg5! golpeando f7.') },
      {
        kind: 'quiz',
        fen: H3_QUIZ,
        before: H3_QUIZ_LAST,
        text: l('Black has just pinned with …Bg4. Why is the automatic h3 the wrong first reaction?', 'Las negras acaban de clavar con …Ag4. ¿Por qué h3 automático es la reacción incorrecta?'),
        options: [
          l('h3 wins the bishop at once, since g4 has no retreat square', 'h3 gana el alfil al instante, porque g4 no tiene casilla de retirada'),
          l('Keep the pawn on h2: later h3, supported by Qh3 ideas, kicks the bishop when it matters — h3 now only spends a tempo', 'Mantén el peón en h2: más tarde h3, apoyado por ideas con Dh3, expulsa al alfil cuando importa; h3 ahora solo gasta un tempo'),
          l('h3 prevents …Bxf3 forever, so the pin can never become a trade', 'h3 impide …Bxf3 para siempre, así que la clavada nunca puede volverse un cambio'),
        ],
        answer: 1,
        why: l(
          'Breaking the pin with Be2 develops a piece. Automatic h3 spends the h-pawn too early: keep it on h2 and you can play h3 later — backed by Qh3 ideas against a castled king — when kicking the bishop actually gains something.',
          'Romper la clavada con Ae2 desarrolla una pieza. h3 automático gasta el peón h demasiado pronto: déjalo en h2 y podrás jugar h3 después, apoyado por ideas con Dh3 contra un rey enrocado, cuando expulsar al alfil realmente gane algo.',
        ),
        arrows: [...arrows('route', 'f1e2'), ...arrows('threat', 'h2h3 d1h3')],
        marks: marks('weak', 'g4'),
      },
      {
        kind: 'puzzle',
        fen: D5_PUZZLE,
        before: D5_PUZZLE_LAST,
        text: l('Black has just broken with …c5 in the …Nd7 branch. Find the central wedge that keeps the squeeze.', 'Las negras acaban de romper con …c5 en la rama …Cd7. Encuentra la cuña central que mantiene la presión.'),
        moves: uci(D5_PUZZLE, 'd5'),
        why: l(
          'd5! wedges into the break and fixes the centre: your pawn sits on d5, Black’s …c5 break is spent, and your knights come to d4/e4 next. You accepted the tension on your terms — exactly what the …Nd7 branch tries to avoid.',
          '¡d5! se clava en la ruptura y fija el centro: tu peón queda en d5, la ruptura …c5 negra se gastó y tus caballos irán a d4/e4 después. Aceptaste la tensión en tus términos: justo lo que la rama …Cd7 intenta evitar.',
        ),
        arrows: arrows('plan', 'd4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: EMMS,
        before: lastMoveOf(EMMS_LINE),
        text: l(
          'Notice the pattern across all four branches: you never rush the freeing trade Black offers. Bc4–Bb3, Nf3, cxd5 and Ng5 are all refusals — and each refusal leaves Black’s pieces more passive than yours.',
          'Observa el patrón en las cuatro ramas: nunca te apuras con el cambio liberador que ofrecen las negras. Ac4–Ab3, Cf3, cxd5 y Cg5 son rechazos, y cada rechazo deja a las piezas negras más pasivas que las tuyas.',
        ),
        marks: [marks('key', 'c4')[0], marks('key', 'd5')[0]],
        arrows: arrows('plan', 'f3g5 d4d5'),
      },
    ],
  },
  {
    id: 'beat-alekhine-traps',
    category: 'systems',
    system: 'beat-alekhine',
    level: 3,
    side: 'w',
    title: l('Alekhine traps: the d5 wedge and the Nf7 strike', 'Trampas Alekhine: la cuña d5 y el golpe en f7'),
    intro: l(
      'The Alekhine player’s favourite baits are the early …dxe5, the …c6/…g6 shell, and pawn grabs on c4. Every bait has a written refutation — learn the punishing move and the trap becomes yours.',
      'Los cebos favoritos del jugador de la Alekhine son el …dxe5 temprano, la coraza …c6/…g6 y las capturas de peón en c4. Cada cebo tiene una refutación escrita: aprende la jugada de castigo y la trampa será tuya.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(AT1_LINE),
        before: lastMoveOf(AT1_LINE),
        text: l(
          'Black’s …dxe5?!, …c6 and …g6?! look like a solid shell — until 11.d5!! turns your pawn into a wrecking ball. The king that walked into …g6 meets the wedge head-on.',
          'El …dxe5?!, …c6 y …g6?! negros parecen una coraza sólida… hasta que 11.d5!! convierte tu peón en una bola de demolición. El rey que entró en …g6 recibe la cuña de frente.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('threat', 'd5c6')],
        marks: [marks('key', 'd5')[0], marks('weak', 'g6')[0]],
      },
      {
        kind: 'puzzle',
        fen: AT1_PUZZLE,
        before: AT1_PUZZLE_LAST,
        text: l('Black has just weakened the kingside with …g6?!. Find the move that demolishes the shell.', 'Las negras acaban de debilitar el flanco de rey con …g6?!. Encuentra la jugada que demuele la coraza.'),
        moves: uci(AT1_PUZZLE, 'd5'),
        why: l(
          '11.d5!! — this lowly pawn morphs into a wrecking ball. …cxd5 opens every line against the exposed king, and greedy …Qxd4-type grabs fail to O-O-O tempos. The …c6/…g6 shell was never a shelter.',
          '¡11.d5!!: este humilde peón se convierte en una bola de demolición. …cxd5 abre todas las líneas contra el rey expuesto, y las capturas codiciosas tipo …Qxd4 fallan ante tempos con O-O-O. La coraza …c6/…g6 nunca fue un refugio.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('threat', 'd5e6')],
        marks: [marks('key', 'd5')[0], marks('weak', 'f6')[0]],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: AT1_LINE, notes: AT1_NOTES, theirNotes: AT1_THEIR_NOTES, text: l('Play the whole …Nb6 trap again, from a4 to the d5 wrecking ball. From memory.', 'Juega otra vez toda la trampa con …Cb6, desde a4 hasta la bola de demolición d5. De memoria.') },
      {
        kind: 'puzzle',
        fen: AT2_PUZZLE,
        before: AT2_PUZZLE_LAST,
        text: l('Black broke early with …dxe5?! in the …Bg4 line. Find the strike on f7.', 'Las negras rompieron pronto con …dxe5?! en la línea …Ag4. Encuentra el golpe en f7.'),
        moves: uci(AT2_PUZZLE, 'Nxf7'),
        why: l(
          '8.Nxf7! — after …Kxf7 your king hunt wins by force: the e-file and the open centre leave the black king with nowhere to hide. This early-break version of the sacrifice is the one that wins on the spot.',
          '¡8.Cxf7!: tras …Kxf7 tu caza del rey gana por la fuerza: la columna e y el centro abierto dejan al rey negro sin dónde esconderse. Esta versión del sacrificio con ruptura temprana es la que gana al instante.',
        ),
        arrows: [...arrows('threat', 'e5f7'), ...arrows('key', 'e1e5')],
        marks: [marks('weak', 'f7')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: GXF3_PUZZLE,
        before: GXF3_PUZZLE_LAST,
        text: l('Black has just traded …Bxf3 after …d5?!. Why is gxf3 the correct recapture?', 'Las negras acaban de cambiar …Bxf3 tras …d5?!. ¿Por qué gxf3 es la recaptura correcta?'),
        options: [
          l('Bxf3 keeps the bishop pair and closes the g-file for good', 'Bxf3 conserva la pareja de alfiles y cierra la columna g para siempre'),
          l('gxf3 opens the g-file toward Black’s king, keeps both bishops, and forces the …Nc8 retreat', 'gxf3 abre la columna g hacia el rey negro, conserva ambos alfiles y fuerza la retirada …Cc8'),
          l('gxf3 wins the d5 pawn next move, since Black cannot defend it', 'gxf3 gana el peón de d5 en la siguiente jugada, porque las negras no pueden defenderlo'),
        ],
        answer: 1,
        why: l(
          'gxf3! is the point of the whole trap: the pawn recapture opens the g-file, your bishops stay alive, and the b6 knight must retreat to c8 into passivity. Bxf3 looks natural and lets Black breathe — never recapture with the bishop here.',
          '¡gxf3! es el punto de toda la trampa: la recaptura con el peón abre la columna g, tus alfiles siguen vivos y el caballo de b6 debe retirarse a c8, pasivo. Bxf3 parece natural y deja respirar a las negras: nunca recaptures con el alfil aquí.',
        ),
        arrows: [...arrows('plan', 'g2f3'), ...arrows('threat', 'g3g7')],
        marks: marks('key', 'f3'),
      },
      {
        kind: 'puzzle',
        fen: GXF3_PUZZLE,
        before: GXF3_PUZZLE_LAST,
        text: l('Punish …d5?! the gxf3 way: pawn, not bishop.', 'Castiga …d5?! a la manera de gxf3: con el peón, no con el alfil.'),
        moves: uci(GXF3_PUZZLE, 'gxf3'),
        why: l(
          'gxf3! opens the g-file and fixes Black’s structure: …Nc8 is passive, and f4 seals the kingside. The popular …d5?! break became a significant error because Black traded the wrong piece first.',
          '¡gxf3! abre la columna g y fija la estructura negra: …Cc8 es pasivo, y f4 sella el flanco de rey. La popular ruptura …d5?! se volvió un error importante porque las negras cambiaron primero la pieza equivocada.',
        ),
        arrows: [...arrows('plan', 'g2f3 f2f4'), ...arrows('key', 'g1g7')],
        marks: marks('key', 'g3'),
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: BG4_LINE, notes: BG4_NOTES, theirNotes: BG4_THEIR_NOTES, text: l('Replay the …Bg4 line to the gxf3 trap, finishing with …Nc8 and f4. From memory.', 'Vuelve a jugar la línea …Ag4 hasta la trampa gxf3, terminando con …Cc8 y f4. De memoria.') },
      {
        kind: 'puzzle',
        fen: NXC4_PUZZLE,
        before: NXC4_PUZZLE_LAST,
        text: l('Black just grabbed your c4 pawn with …Nxc4. Refute the grab and win the pawn back.', 'Las negras acaban de agarrar tu peón de c4 con …Cxc4. Refuta la captura y gana el peón de vuelta.'),
        moves: uci(NXC4_PUZZLE, 'Bxc4 dxc4 Qa4'),
        why: l(
          'Bxc4 dxc4 Qa4 just wins a pawn: the queen attacks the c4 pawn along the fourth rank, and Black has no defender ready. Pawn grabs on c4 are bait — take, take, and collect.',
          'Bxc4 dxc4 Da4 simplemente gana un peón: la dama ataca el peón de c4 por la cuarta fila y las negras no tienen defensor listo. Las capturas en c4 son cebo: toma, toma y cobra.',
        ),
        arrows: [...arrows('key', 'd1a4'), ...arrows('plan', 'e2c4')],
        marks: [marks('weak', 'c4')[0], marks('key', 'a4')[0]],
      },
      {
        kind: 'concept',
        fen: BG4,
        before: lastMoveOf(BG4_LINE),
        text: l(
          'Three baits, three written answers: d5!! against the …c6/…g6 shell, Nxf7 against the early …dxe5, gxf3 against …d5?!, and Qa4 against every …Nxc4 grab. The Alekhine wants you greedy — be exact instead.',
          'Tres cebos, tres respuestas escritas: d5!! contra la coraza …c6/…g6, Cxf7 contra el …dxe5 temprano, gxf3 contra …d5?! y Da4 contra toda captura …Cxc4. La Alekhine te quiere codicioso: sé exacto en cambio.',
        ),
        marks: [marks('key', 'd5')[0], marks('key', 'f3')[0], marks('key', 'a4')[0]],
        arrows: arrows('plan', 'd4d5 g2f3 d1a4'),
      },
    ],
  },
]
