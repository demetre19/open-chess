import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Andrew Greet, "Beating Unusual Chess Defences: 1 e4" (Everyman),
// Scandinavian chapter (printed pp. 7-65, Games 1-12): the 2.exd5 3.Nf3!? repertoire,
// the long-castling main line (survey pp. 7-11, Games 1-3), the 2...Nf6 branch
// (Game 10, pp. 51-55), the short-castling scheme (Part 2, Games 8 notes, pp. 44-46),
// and traps S-T1 (p. 10), the Game 12 …g5 overextension punished by 11.Bg3! (pp. 62-63) and S-T3 (Game 11, p. 57).
// All teaching text is original.

export const BEAT_SCANDINAVIAN_INFO: SystemInfo = {
  id: 'beat-scandinavian',
  side: 'w',
  family: 'beat',
  counters: 'scandinavian',
  name: { en: 'Beating the Scandinavian', es: 'Vencer la Escandinava' },
  tagline: {
    en: '3.Nf3 quiet poison — space, then the d5 wedge',
    es: '3.Cf3, veneno tranquilo: espacio y luego la cuña d5',
  },
}
const START = after('')
const START_LAST = lastMoveOf('')
const MAIN_LINE =
  'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4 d5 Bxf3 Bxf3 Nd4 Nc3 Qc5 Be2 Nf6 O-O Rde8'
const B1_LINE = 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6 c4 Nb6 Nc3 Bg7 c5 Nd5 Bc4 Nxc3 bxc3 O-O O-O'
const B2_LINE =
  'e4 d5 exd5 Qxd5 Nf3 Nf6 d4 c6 Be2 Bg4 O-O e6 c4 Qd6 Nc3 Be7 Bce3 O-O Qd2 Bxf3 Bxf3 Nd5'
const B3_LINE = 'e4 d5 exd5 Qxd5 Nf3 e5 Nc3 Qe6 Bb5+'
const MAIN = after(MAIN_LINE)
const MAIN_LAST = lastMoveOf(MAIN_LINE)
const B1 = after(B1_LINE)
const B1_LAST = lastMoveOf(B1_LINE)
const B2 = after(B2_LINE)
const B2_LAST = lastMoveOf(B2_LINE)
const NF3_QUIZ_LINE = 'e4 d5 exd5 Qxd5 Nf3'
const NC3_QUIZ_LINE =
  'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4 d5 Bxf3 Bxf3 Nd4 Nc3'
const T1_PREFIX_LINE =
  'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4'
const T1_PREFIX = after(T1_PREFIX_LINE)
const T1_PREFIX_LAST = lastMoveOf(T1_PREFIX_LINE)
const T2_LINE =
  'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Nc6 c4 Nb6 Nc3 Be7 Bf4 g5 Bg3'
const T2_PREFIX_LINE =
  'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Nc6 c4 Nb6 Nc3 Be7 Bf4 g5'
const T2 = after(T2_LINE)
const T2_LAST = lastMoveOf(T2_LINE)
const T2_PREFIX = after(T2_PREFIX_LINE)
const T2_PREFIX_LAST = lastMoveOf(T2_PREFIX_LINE)
const T3_LINE = 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4 c4 Nb6 c5 Nd5 Qb3 b6 Ne5'
const T3_PREFIX_LINE = 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4 c4 Nb6 c5 Nd5 Qb3 b6'
const T3 = after(T3_LINE)
const T3_LAST = lastMoveOf(T3_LINE)
const T3_PREFIX = after(T3_PREFIX_LINE)
const T3_PREFIX_LAST = lastMoveOf(T3_PREFIX_LINE)

const MAIN_NOTES = {
  0: l('You claim the centre and invite 1...d5.', 'Reclamas el centro e invitas 1...d5.'),
  2: l('You trade on d5 and keep the structure simple, with no pawn centre to defend.', 'Cambias en d5 y mantienes la estructura simple, sin centro de peones que defender.'),
  4: l('You develop quietly with Nf3!?, Greet’s low-maintenance choice instead of Nc3. Your knight eyes e5 and d4 and can still reach c3 later.', 'Desarrollas en silencio con Cf3!?, la elección sencilla de Greet en vez de Cc3. Tu caballo mira e5 y d4 y aún puede llegar a c3 después.'),
  6: l('You develop Be2 toward castling and guard f3 in case …Bg4 comes.', 'Desarrollas Ae2 hacia el enroque y proteges f3 por si llega …Ag4.'),
  8: l('You build d4 now that the d-file is ready; d4 prepares Be3 and a later d5 wedge.', 'Construyes d4 ahora que la columna d está lista; d4 prepara Ae3 y una cuña d5 después.'),
  10: l('You develop Be3 and invite …e5, planning to meet the break with d5 and gain space.', 'Desarrollas Ae3 e invitas …e5, planeando responder a la ruptura con d5 y ganar espacio.'),
  12: l('You gain space with c4, hit the queen on a5, and support your coming d5 wedge.', 'Ganas espacio con c4, golpeas a la dama de a5 y apoyas tu cuña d5 venidera.'),
  14: l('You block the Qa5+ check with Bd2 and develop toward the queenside.', 'Bloqueas el jaque Qa5+ con Ad2 y desarrollas hacia el flanco de dama.'),
  16: l('You meet …e5 with the d5 wedge — space first, pawn-grabbing never. Your pawn cramps Nc6 and claims the centre.', 'Respondes a …e5 con la cuña d5: primero el espacio, nunca agarrar peones. Tu peón estorba a Cc6 y domina el centro.'),
  18: l('You recapture Bxf3 with the bishop and keep your queenside majority intact.', 'Recapturas Axf3 con el alfil y mantienes intacta tu mayoría del flanco de dama.'),
  20: l('You bring Nc3 now, your most promising square, and prepare a3 followed by b4 on the queenside.', 'Traes Cc3 ahora, tu casilla más prometedora, y preparas a3 seguido de b4 en el flanco de dama.'),
  22: l('You redeploy the f3-bishop to e2, supporting your queenside expansion.', 'Reubicas el alfil de f3 en e2, apoyando tu expansión por el flanco de dama.'),
  24: l('You castle short with the centre settled and your queenside plan ready.', 'Enrocas corto con el centro asentado y tu plan de dama listo.'),
}
const MAIN_THEIR = {
  1: l('…d5 challenges your e4 pawn at once.', '…d5 desafía tu peón de e4 de inmediato.'),
  3: l('…Qxd5 recaptures and brings the queen into the open before your tempo moves against her.', '…Dxd5 recaptura y trae a la dama al descubierto antes de tus jugadas con tempo contra ella.'),
  5: l('…Bg4 pins your Nf3 and asks how you will answer.', '…Ag4 clava tu Cf3 y pregunta cómo responderás.'),
  7: l('…Nc6 develops and covers d4 and e5 from the queenside.', '…Cc6 desarrolla y cubre d4 y e5 desde el flanco de dama.'),
  9: l('…O-O-O gets the king away from your centre and frees the d8 rook for the e-file later.', '…O-O-O aleja al rey de tu centro y libera la torre de d8 para la columna e después.'),
  11: l('…e5 is the central counterpunch you invited with Be3.', '…e5 es el contragolpe central que invitaste con Ae3.'),
  13: l('…Qa5+ checks along the diagonal and buys time before your centre rolls.', '…Da5+ da jaque por la diagonal y gana tiempo antes de que avance tu centro.'),
  15: l('…Bb4 develops with ideas against c3 and d2 after your block.', '…Ab4 desarrolla con ideas contra c3 y d2 tras tu bloqueo.'),
  17: l('…Bxf3 removes your knight from g4; you recapture with the bishop, not by opening the g-file.', '…Axf3 elimina a tu caballo desde g4; recapturas con el alfil, sin abrir la columna g.'),
  19: l('…Nd4 lands the knight in your centre and eyes c2, e2 and f3.', '…Cd4 planta el caballo en tu centro y mira c2, e2 y f3.'),
  21: l('…Qc5 keeps the pressure on c4; …Qa6 is the other popular retreat.', '…Dc5 mantiene la presión sobre c4; …Da6 es la otra retirada popular.'),
  23: l('…Nf6 develops flexibly and covers the d5 and e4 squares.', '…Cf6 desarrolla con flexibilidad y cubre d5 y e4.'),
  25: l('…Rde8 supports …e5 ideas from the rook that castled long.', '…Tde8 apoya las ideas de …e5 desde la torre que enrocó largo.'),
}
const B1_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: l('You develop Nf3 again; against 2...Nf6 you chase the knight recapture with c4 before your bishops commit.', 'Desarrollas Cf3 otra vez; contra 2...Cf6 persigues la recaptura del caballo con c4 antes de comprometer tus alfiles.'),
  6: l('You build d4 while the long diagonal is still open; your c4 thrust comes next.', 'Construyes d4 mientras la gran diagonal sigue abierta; tu empuje c4 llega después.'),
  8: l('You play c4! at once, chasing Nb6 before developing your kingside pieces.', 'Juegas c4! de inmediato, persiguiendo Cb6 antes de desarrollar tus piezas de rey.'),
  10: l('You add Nc3, supporting d5 and c4 and preparing the space-gaining c5.', 'Añades Cc3, apoyando d5 y c4 y preparando el avance c5 que gana espacio.'),
  12: l('You gain more queenside space with c5!; your pawn wedge cramps the Nb6 knight.', 'Ganas más espacio de dama con c5!; tu cuña de peón estorba al caballo de b6.'),
  14: l('You develop Bc4 to the active square instead of Be2, Greet’s preference; your bishop eyes f7 and d5.', 'Desarrollas Ac4 a la casilla activa en vez de Ae2, la preferencia de Greet; tu alfil mira f7 y d5.'),
  16: l('You recapture bxc3 and keep your queenside majority; your c5 and d4 pawns are your asset.', 'Recapturas bxc3 y mantienes tu mayoría de dama; tus peones c5 y d4 son tu ventaja.'),
  18: l('You castle short with the space game secured.', 'Enrocas corto con el juego de espacio asegurado.'),
}
const B1_THEIR = {
  1: MAIN_THEIR[1],
  3: l('…Nf6 recaptures on d5 next instead of bringing the queen out.', '…Cf6 recaptura en d5 después en vez de sacar a la dama.'),
  5: l('…Nxd5 grabs the pawn; your c4 chase starts at once.', '…Cxd5 agarra el peón; tu persecución c4 empieza ya.'),
  7: l('…g6 fianchettos and keeps the long diagonal open for your c4 tempo.', '…g6 fianchetta y mantiene abierta la gran diagonal para tu tempo con c4.'),
  9: l('Your c4 drives the knight to b6, passive but still covering d5.', 'Tu c4 lleva el caballo a b6, pasivo pero aún cubriendo d5.'),
  11: l('…Bg7 completes the fianchetto.', '…Bg7 completa el fianchetto.'),
  13: l('…Nd5 returns to the centre, but your c5 wedge has already gained space.', '…Cd5 vuelve al centro, pero tu cuña c5 ya ganó espacio.'),
  15: l('…Nxc3 exchanges knights and opens your b-file.', '…Cxc3 cambia los caballos y abre tu columna b.'),
  17: l('…O-O castles short; both kings are safe and you own the space.', '…O-O enroca corto; ambos reyes están seguros y el espacio es tuyo.'),
}
const B2_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: l('You again choose Nf3!?; here …Nf6 comes before …Bg4.', 'Eliges Cf3!? otra vez; aquí …Cf6 llega antes que …Ag4.'),
  6: l('You build d4 and prepare c4 against the solid …c6 try.', 'Construyes d4 y preparas c4 contra el intento sólido …c6.'),
  8: l('You develop Be2 toward short castling; your scheme is Be2, O-O, c4 — in that order.', 'Desarrollas Ae2 hacia el enroque corto; tu esquema es Ae2, O-O, c4, en ese orden.'),
  10: l('You castle short early; the …c6 structure gives you time.', 'Enrocas corto pronto; la estructura …c6 te da tiempo.'),
  12: l('You gain queenside space with c4 and prepare Nc3 and Be3.', 'Ganas espacio de dama con c4 y preparas Cc3 y Ae3.'),
  14: l('You bring Nc3 and prepare Bce3 next; the c6 pawn is fixed.', 'Traes Cc3 y preparas Ace3 después; el peón de c6 queda fijo.'),
  16: l('You develop Bce3 with the c1-bishop, completing your scheme; Qd2 follows.', 'Desarrollas Ace3 con el alfil de c1, completando tu esquema; sigue Dd2.'),
  18: l('You play Qd2 behind the bishop, connecting your rooks toward d1 and e1 as Greet’s scheme intends.', 'Juegas Dd2 detrás del alfil, conectando tus torres hacia d1 y e1 como pretende el esquema de Greet.'),
  20: l('You recapture Bxf3 with the e2-bishop and keep your other bishop on e3.', 'Recapturas Axf3 con el alfil de e2 y mantienes tu otro alfil en e3.'),
}
const B2_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: l('…Nf6 develops instead of …Bg4 and prepares …Bg4 next.', '…Cf6 desarrolla en vez de …Ag4 y prepara …Ag4 después.'),
  7: l('…c6 is the solidest try, supporting d5.', '…c6 es el intento más sólido, apoyando d5.'),
  9: MAIN_THEIR[5],
  11: l('…e6 solidly supports d5 and frees the Be7-castling idea.', '…e6 apoya d5 con solidez y libera la idea de enrocar con Ae7.'),
  13: l('…Qd6 keeps the queen active and eyes h2 and d4.', '…Dd6 mantiene activa a la dama y mira h2 y d4.'),
  15: l('…Be7 prepares short castling.', '…Ae7 prepara el enroque corto.'),
  17: l('…O-O castles kingside; your Be3/Qd2 scheme is complete first.', '…O-O enroca de rey; tu esquema Ae3/Dd2 se completa primero.'),
  19: l('…Bxf3 trades the g4-bishop for your knight; you recapture with Be2xf3.', '…Axf3 cambia el alfil de g4 por tu caballo; recapturas con Ae2xf3.'),
  21: l('…Nd5 occupies the centre and hits Nc3 and Be3, but your Rfd1 and a3 plan follows.', '…Cd5 ocupa el centro y golpea Cc3 y Ae3, pero sigue tu plan Tfd1 y a3.'),
}
const B3_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: MAIN_NOTES[4],
  6: l('You hit the queen with Nc3! before she retreats; …e5?! has spent a tempo.', 'Golpeas a la dama con Cc3! antes de que se retire; …e5?! gastó un tempo.'),
  8: l('You play Bb5+!? with check, spoiling the early sortie; your development flows naturally after that.', 'Juegas Ab5+!? con jaque, estropeando la salida temprana; tu desarrollo fluye con naturalidad después.'),
}
const B3_THEIR = {
  1: MAIN_THEIR[1],
  3: MAIN_THEIR[3],
  5: l('…e5?! is the early sortie; you punish it with Nc3!, hitting the queen.', '…e5?! es la salida temprana; la castigas con Cc3!, golpeando a la dama.'),
  7: l('…Qe6 retreats; your Bb5+ check follows at once.', '…De6 se retira; tu jaque Ab5+ sigue de inmediato.'),
}
const T3_NOTES = {
  0: MAIN_NOTES[0],
  2: MAIN_NOTES[2],
  4: B1_NOTES[4],
  6: B1_NOTES[6],
  8: B1_NOTES[8],
  10: B1_NOTES[12],
  12: l('You play Qb3, eyeing b7 and f7 and preparing Ne5 ideas against …Bg4.', 'Juegas Db3, mirando b7 y f7 y preparando Ce5 contra …Ag4.'),
  14: l('You punish …b6?? with Ne5! — your knight attacks Bg4 and threatens Qb5.', 'Castigas …b6?? con Ce5!: tu caballo ataca Ag4 y amenaza Db5.'),
}
const T3_THEIR = {
  1: MAIN_THEIR[1],
  3: B1_THEIR[3],
  5: B1_THEIR[5],
  7: MAIN_THEIR[5],
  9: B1_THEIR[9],
  11: B1_THEIR[13],
  13: l('…b6?? weakens a6 and c6 and drops the Ne5 punishment on you; Greet calls it losing a piece by force.', '…b6?? debilita a6 y c6 y te deja caer el castigo Ce5; Greet lo llama perder una pieza por fuerza.'),
}

const BEAT_SCANDINAVIAN_SETUP: Lesson = {
  id: 'beat-scandinavian-setup',
  category: 'systems',
  system: 'beat-scandinavian',
  level: 1,
  side: 'w',
  title: l('Meet the Scandinavian with Nf3', 'Enfrenta la Escandinava con Cf3'),
  intro: l(
    'You trade on d5, then develop quietly with 3.Nf3!? instead of the traditional 3.Nc3. Follow Greet’s long-castling main line: Be2, d4, Be3, c4, Bd2, the d5 wedge, Nc3 — quiet poison, then space.',
    'Cambias en d5 y desarrollas en silencio con 3.Cf3!? en vez del tradicional 3.Cc3. Sigue la línea principal de Greet con enroque largo: Ae2, d4, Ae3, c4, Ad2, la cuña d5, Cc3: veneno tranquilo y luego espacio.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: MAIN,
      before: MAIN_LAST,
      text: l(
        'This is your model position: you have the d5 wedge, castled short, and Nc3 is in. Next you expand with a3 and b4 on the queenside. Now build it move by move.',
        'Esta es tu posición modelo: tienes la cuña d5, enrocaste corto y Cc3 ya está en juego. Después te expandes con a3 y b4 por la dama. Ahora constrúyela jugada a jugada.',
      ),
      arrows: [...arrows('plan', 'a2a3 b2b4'), ...arrows('key', 'd5d6')],
      marks: [...marks('key', 'd5'), ...marks('key', 'c3')],
    },
    {
      kind: 'concept',
      fen: after(NF3_QUIZ_LINE),
      before: lastMoveOf(NF3_QUIZ_LINE),
      text: l(
        'Why Nf3 and not Nc3? With Nc3 your knight challenges the queen at once and play turns sharp (deviation …Qa5 lines); with Nf3 you develop quietly, eyes e5 and d4, keep the c3 square for later, and make Black spend time proving …Bg4 ideas. Greet calls 3.Nf3 a low-maintenance option against the sharp 3.Nc3 main lines.',
        '¿Por qué Cf3 y no Cc3? Con Cc3 tu caballo desafía a la dama de inmediato y el juego se vuelve agudo (las líneas …Da5); con Cf3 desarrollas en silencio, miras e5 y d4, guardas c3 para después y obligas a las negras a gastar tiempo probando las ideas …Ag4. Greet llama a 3.Cf3 una opción sencilla frente a las líneas agudas de 3.Cc3.',
      ),
      arrows: [...arrows('plan', 'g1f3'), ...arrows('route', 'b1c3')],
      marks: marks('key', 'f3'),
    },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Play the long-castling main line. Follow the reasons: Be3 invites …e5, Bd2 blocks the check, d5 wedges, Nc3 expands.', 'Juega la línea principal con enroque largo. Sigue las razones: Ae3 invita …e5, Ad2 bloquea el jaque, d5 fija la cuña y Cc3 expande.') },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Now from memory. Same quiet poison, same d5 wedge.', 'Ahora de memoria. El mismo veneno tranquilo, la misma cuña d5.') },
    {
      kind: 'quiz',
      fen: after(NC3_QUIZ_LINE),
      before: lastMoveOf(NC3_QUIZ_LINE),
      text: l('You have just played 11.Nc3. What is your plan?', 'Acabas de jugar 11.Cc3. ¿Cuál es tu plan?'),
      options: [
        l('a3 followed by b4, expanding on the queenside once you are ready', 'a3 seguido de b4, expandiéndote por la dama cuando estés listo'),
        l('h4–h5 at once, racing a pawn storm against the long-castled king', 'h4–h5 de inmediato, corriendo una avalancha contra el rey enroque largo'),
        l('Grab the centre pawn with a knight excursion before …Qc5 settles', 'Agarra el peón central con una excursión de caballo antes de que …Dc5 se asiente'),
      ],
      answer: 0,
      why: l(
        'Nc3 first, then a3 and b4: your most promising set-up. Rushing a3 before Nc3 lets …Bxd2+ and …f5 counterplay arrive on time (Greet, Game 3), so develop the knight first and expand after.',
        'Primero Cc3 y luego a3 y b4: tu estructura más prometedora. Apresurar a3 antes de Cc3 deja llegar a tiempo el contrajuego …Axd2+ y …f5 (Greet, partida 3), así que desarrolla el caballo primero y expándete después.',
      ),
      arrows: [...arrows('plan', 'a2a3 b2b4'), ...arrows('route', 'b1c3')],
      marks: marks('key', 'c3'),
    },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: B3_LINE, notes: B3_NOTES, theirNotes: B3_THEIR, text: l('If your opponent tries the early sortie 3...e5?!, punish it: Nc3! hits the queen before she retreats.', 'Si tu rival prueba la salida temprana 3...e5?!, castígala: Cc3! golpea a la dama antes de que se retire.') },
    { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: B3_LINE, notes: B3_NOTES, theirNotes: B3_THEIR, text: l('The early …e5?! sortie from memory: Nc3!, then Bb5+.', 'La salida temprana …e5?!, de memoria: Cc3! y luego Ab5+.') },
    {
      kind: 'concept',
      fen: MAIN,
      before: MAIN_LAST,
      text: l(
        'Your route map in one line: exd5, Nf3, Be2 and d4, long castling for your opponent, Be3 inviting …e5, c4 and Bd2, the d5 wedge, then Nc3 and queenside expansion. Quiet first, space second.',
        'Tu mapa de ruta en una línea: exd5, Cf3, Ae2 y d4, enroque largo de tu rival, Ae3 invitando …e5, c4 y Ad2, la cuña d5 y luego Cc3 con expansión de dama. Primero lo tranquilo, después el espacio.',
      ),
      marks: [...marks('key', 'd5'), ...marks('key', 'f3')],
    },
  ],
}

export const BEAT_SCANDINAVIAN: Lesson[] = [
  BEAT_SCANDINAVIAN_SETUP,
  {
    id: 'beat-scandinavian-plans',
    category: 'systems',
    system: 'beat-scandinavian',
    level: 2,
    side: 'w',
    title: l('Queenside space: a3, b4 and the d5 wedge', 'Espacio de dama: a3, b4 y la cuña d5'),
    intro: l(
      'Your plans are queenside: a3 and b4 against …Qc5 or …Qa6, the d5 wedge against …e5, and the twin space schemes against 2...Nf6 and short castling. Learn the expansion, not just the moves.',
      'Tus planes son de dama: a3 y b4 contra …Dc5 o …Da6, la cuña d5 contra …e5 y los dos esquemas de espacio contra 2...Cf6 y el enroque corto. Aprende la expansión, no solo las jugadas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAIN,
        before: MAIN_LAST,
        text: l(
          'Your wedge is already in: pawn on d5, cramping Nc6 and claiming the centre. Play a3 and b4 next; against …Qa6 (the most popular retreat) the same queenside expansion works, only slower.',
          'Tu cuña ya está puesta: peón en d5, estorbando a Cc6 y dominando el centro. Juega a3 y b4 después; contra …Da6 (la retirada más popular) la misma expansión de dama funciona, solo que más lenta.',
        ),
        arrows: [...arrows('plan', 'a2a3 b2b4'), ...arrows('key', 'd5d6')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'c5')],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: MAIN_LINE, notes: MAIN_NOTES, theirNotes: MAIN_THEIR, text: l('Rebuild the main line from move one, ending on the Nc3 queenside set-up.', 'Reconstruye la línea principal desde la primera jugada, terminando en la estructura Cc3 de dama.') },
      {
        kind: 'concept',
        fen: B1,
        before: B1_LAST,
        text: l(
          'Against 2...Nf6 your space game is c4, c5 and Bc4: chase the knight before completing development, wedge with c5, then develop Bc4 to the active square instead of Be2. Both kings castle short and you own the territory.',
          'Contra 2...Cf6 tu juego de espacio es c4, c5 y Ac4: persigue al caballo antes de completar el desarrollo, fija la cuña c5 y desarrolla Ac4 a la casilla activa en vez de Ae2. Ambos reyes enrocan corto y el territorio es tuyo.',
        ),
        arrows: [...arrows('plan', 'c4c5'), ...arrows('route', 'f1c4')],
        marks: [...marks('key', 'c5'), ...marks('key', 'c4')],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: B1_LINE, notes: B1_NOTES, theirNotes: B1_THEIR, text: l('Play the 2...Nf6 branch: c4! chases the knight, c5! wedges, Bc4 develops actively.', 'Juega la rama 2...Cf6: c4! persigue al caballo, c5! fija la cuña y Ac4 desarrolla activamente.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: B1_LINE, notes: B1_NOTES, theirNotes: B1_THEIR, text: l('The 2...Nf6 branch from memory: c4, c5, Bc4.', 'La rama 2...Cf6 de memoria: c4, c5, Ac4.') },
      {
        kind: 'concept',
        fen: B2,
        before: B2_LAST,
        text: l(
          'Against short castling your typical scheme is complete: Be2, O-O, c4, Nc3, Be3, Qd2. Next comes Rfd1 (rook to d1, e1 kept) and a3, pressing on …c6 while …Nd5 shuffling equalises nothing.',
          'Contra el enroque corto tu esquema típico está completo: Ae2, O-O, c4, Cc3, Ae3, Dd2. Después viene Tfd1 (torre a d1, e1 guardada) y a3, presionando …c6 mientras …Cd5 no iguala nada.',
        ),
        arrows: [...arrows('plan', 'f1d1 a2a3'), ...arrows('key', 'e3d5')],
        marks: [...marks('key', 'e3'), ...marks('weak', 'c6')],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: B2_LINE, notes: B2_NOTES, theirNotes: B2_THEIR, text: l('Play the short-castling scheme: Be2, O-O, c4, Nc3, Bce3, Qd2.', 'Juega el esquema de enroque corto: Ae2, O-O, c4, Cc3, Ace3, Dd2.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: B2_LINE, notes: B2_NOTES, theirNotes: B2_THEIR, text: l('The short-castling scheme from memory: Be3 and Qd2 in, Rfd1 next.', 'El esquema de enroque corto de memoria: Ae3 y Dd2 dentro, Tfd1 después.') },
      {
        kind: 'quiz',
        fen: T1_PREFIX,
        before: T1_PREFIX_LAST,
        text: l('Your opponent has just played …e5. How do you meet the break?', 'Tu rival acaba de jugar …e5. ¿Cómo respondes a la ruptura?'),
        options: [
          l('d5 — wedge the centre and gain space', 'd5: fija la cuña en el centro y gana espacio'),
          l('Nxe5 — grab the pawn before it walks away', 'Cxe5: agarra el peón antes de que escape'),
          l('Nxc6 — trade the knight and settle for calm', 'Cxc6: cambia el caballo y busca calma'),
      ],
        answer: 0,
        why: l(
          'd5 every time. The wedge takes space and cramps Nc6, and your c4 pawn supports it. Nxe5?? is the blunder you will study in the traps lesson: …Bxe2, Nxc6, …Re8+! wins you by force.',
          'd5 siempre. La cuña gana espacio y estorba a Cc6, y tu peón c4 la apoya. Cxe5?? es el error que estudiarás en las trampas: …Axe2, Cxc6, …Te8+! te gana por fuerza.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('threat', 'f3e5')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'e5')],
      },
    ],
  },
  {
    id: 'beat-scandinavian-traps',
    category: 'systems',
    system: 'beat-scandinavian',
    level: 3,
    side: 'w',
    title: l('Scandinavian traps: never grab, always wedge', 'Trampas escandinavas: nunca agarres, siempre la cuña'),
    intro: l(
      'Three baits decide these games: grabbing e5 loses by force, an overextended …g5 walks into Topalov’s Bg3!, and …b6?? drops Ne5 on the g4-bishop. Learn the wedge replies and your own greed warning.',
      'Tres cebos deciden estas partidas: agarrar e5 pierde por fuerza, un …g5 sobreextendido cae ante Ag3! de Topalov y …b6?? deja Ce5 sobre el alfil de g4. Aprende las respuestas con cuña y la advertencia contra tu propia codicia.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: T1_PREFIX,
        before: T1_PREFIX_LAST,
        text: l(
          'Meet …e5 with d5, never with a grab. Your wedge cramps Nc6 and keeps the centre yours; your own greed is the trap to avoid here.',
          'Responde a …e5 con d5, nunca agarrando. Tu cuña estorba a Cc6 y mantiene el centro tuyo; tu propia codicia es la trampa a evitar aquí.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('threat', 'f3e5')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'e5')],
      },
      {
        kind: 'puzzle',
        fen: T1_PREFIX,
        before: T1_PREFIX_LAST,
        text: l('Black has just played …Bb4. Find the move that wedges the centre — and dodge the grab.', 'Las negras acaban de jugar …Ab4. Encuentra la jugada que fija la cuña en el centro, y evita agarrar.'),
        moves: uci(T1_PREFIX, 'd5'),
        why: l(
          'd5! gains space and cramps Nc6. The tempting 9.Nxe5?? loses by force to …Bxe2, 10.Nxc6 …Re8+! (the rook from d8, after …O-O-O): Greet’s fatal-loss line. Your wedge first, always.',
          '¡d5! gana espacio y estorba a Cc6. La tentadora 9.Cxe5?? pierde por fuerza ante …Axe2, 10.Cxc6 …Te8+! (la torre de d8, tras …O-O-O): la línea de pérdida fatal de Greet. Primero tu cuña, siempre.',
        ),
        arrows: [...arrows('plan', 'd4d5'), ...arrows('threat', 'e8e5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: T2,
        before: T2_LAST,
        text: l(
          'Your bishop has slipped to g3 and the …g5 pawn is already overextended. Topalov’s point: …g4 meets Ne5!, and grabbing the d4 pawn with …Qxd4 allows c5! with a powerful initiative for the pawn.',
          'Tu alfil se escapó a g3 y el peón …g5 ya está sobreextendido. La idea de Topalov: …g4 recibe Ce5! y agarrar el peón d4 con …Dxd4 permite c5! con una iniciativa potente por el peón.',
        ),
        arrows: [...arrows('plan', 'f3e5'), ...arrows('threat', 'g5g4')],
        marks: [...marks('key', 'g3'), ...marks('weak', 'g5')],
      },
      {
        kind: 'quiz',
        fen: T2_PREFIX,
        before: T2_PREFIX_LAST,
        text: l('Black has just overextended with …g5?. How do you punish it?', 'Las negras acaban de sobreextender con …g5?. ¿Cómo lo castigas?'),
        options: [
          l('Bg3! — slip away and sacrifice a pawn for the initiative', '¡Ag3!: escápate y sacrifica un peón por la iniciativa'),
          l('Bxc7 — grab the pawn before the bishop is trapped', 'Axc7: agarra el peón antes de que el alfil quede atrapado'),
          l('Bd2 — retreat and keep everything solid', 'Ad2: retrocede y mantén todo sólido'),
        ],
        answer: 0,
        why: l(
          'Bg3! is Topalov’s judgement (Game 12): …g4 12.Ne5! and after …Qxd4, 13.c5!? throws another pawn into the fire with a huge initiative. Bxc7?? loses the bishop to …Qxc7.',
          '¡Ag3! es el juicio de Topalov (partida 12): …g4 12.Ce5! y tras …Dxd4, 13.c5!? echa otro peón al fuego con una iniciativa enorme. Axc7?? pierde el alfil ante …Dxc7.',
        ),
        arrows: arrows('plan', 'f4g3'),
        marks: marks('key', 'g3'),
      },
      {
        kind: 'puzzle',
        fen: T2_PREFIX,
        before: T2_PREFIX_LAST,
        text: l('Black has just played …g5. Find the bishop move that punishes the overextension.', 'Las negras acaban de jugar …g5. Encuentra la jugada de alfil que castiga la sobreextensión.'),
        moves: uci(T2_PREFIX, 'Bg3'),
        why: l(
          'Bg3! slips out and offers a pawn for a powerful initiative: …g4 12.Ne5! frees your pieces, and …Qxd4 meets 13.c5!? (Greet’s main-game line, Topalov–Kamsky 2006). …g5? was too ambitious — your bishop was never trapped.',
          '¡Ag3! se escapa y ofrece un peón por una iniciativa potente: …g4 12.Ce5! libera tus piezas y …Dxd4 recibe 13.c5!? (la línea principal de Greet, Topalov–Kamsky 2006). …g5? fue demasiado ambicioso: tu alfil nunca estuvo atrapado.',
        ),
        arrows: arrows('plan', 'f4g3'),
        marks: marks('key', 'g3'),
      },
      {
        kind: 'concept',
        fen: T3,
        before: T3_LAST,
        text: l(
          'Your knight has landed on e5, attacking Bg4 and threatening Qb5. The …b6 pawn weakened a6 and c6 for nothing — …Ne5! wins a piece by force in Greet’s Game 11.',
          'Tu caballo aterrizó en e5, atacando Ag4 y amenazando Db5. El peón …b6 debilitó a6 y c6 para nada: ¡Ce5! gana una pieza por fuerza en la partida 11 de Greet.',
        ),
        arrows: [...arrows('plan', 'f3e5'), ...arrows('threat', 'e5g4 b3b5')],
        marks: [...marks('key', 'e5'), ...marks('weak', 'g4')],
      },
      {
        kind: 'quiz',
        fen: T3_PREFIX,
        before: T3_PREFIX_LAST,
        text: l('Black has just weakened the queenside with …b6??. Which piece punishes it?', 'Las negras acaban de debilitar la dama con …b6??. ¿Qué pieza lo castiga?'),
        options: [
          l('Ne5 (knight) — attacks Bg4 and threatens Qb5', 'Ce5 (caballo): ataca Ag4 y amenaza Db5'),
          l('Qe5 (queen) — centralises with the same idea', 'De5 (dama): centraliza con la misma idea'),
          l('Qxb6 — grab the weak pawn at once', 'Dxb6: agarra el peón débil de inmediato'),
        ],
        answer: 0,
        why: l(
          'Ne5! from the knight — your queen on b3 cannot reach e5 (your c4 pawn blocks the diagonal). The knight hits Bg4 and threatens Qb5, and because …b6 loosened a6/c6, Black loses a piece by force.',
          '¡Ce5! con el caballo: tu dama de b3 no puede llegar a e5 (tu peón c4 bloquea la diagonal). El caballo golpea Ag4 y amenaza Db5, y como …b6 aflojó a6/c6, las negras pierden una pieza por fuerza.',
        ),
        arrows: [...arrows('plan', 'f3e5'), ...arrows('threat', 'e5g4')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: T3_PREFIX,
        before: T3_PREFIX_LAST,
        text: l('Black has just played …b6. Find the knight move that wins a piece by force.', 'Las negras acaban de jugar …b6. Encuentra la jugada de caballo que gana una pieza por fuerza.'),
        moves: uci(T3_PREFIX, 'Ne5'),
        why: l(
          'Ne5! attacks Bg4 and threatens Qb5 against the loosened queenside. Retreating the bishop drops material; ignoring the threat loses it with the queen raid. …b6?? was the mistake — your knight collects.',
          '¡Ce5! ataca Ag4 y amenaza Db5 contra el flanco de dama aflojado. Retirar el alfil pierde material; ignorar la amenaza lo pierde con la incursión de dama. …b6?? fue el error: tu caballo cobra.',
        ),
        arrows: [...arrows('plan', 'f3e5'), ...arrows('threat', 'e5g4 b3b5')],
        marks: [...marks('key', 'e5'), ...marks('weak', 'g4')],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: B1_LINE, notes: B1_NOTES, theirNotes: B1_THEIR, text: l('Replay the 2...Nf6 branch from memory: c4! chases the knight, c5! wedges, Bc4 develops actively.', 'Repite de memoria la rama 2...Cf6: c4! persigue al caballo, c5! fija la cuña y Ac4 desarrolla activamente.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: T3_LINE, notes: T3_NOTES, theirNotes: T3_THEIR, text: l('Replay the …Bg4 line from memory, ending with Ne5! against …b6.', 'Repite de memoria la línea …Ag4, terminando con Ce5! contra …b6.') },
      {
        kind: 'concept',
        fen: T3,
        before: T3_LAST,
        text: l(
          'Three baits, three answers: against …e5 play d5 (never Nxe5??), against …g5? play Bg3! at once, against …b6?? play Ne5!. Your wedge and your knight punish every overextension — quietly.',
          'Tres cebos, tres respuestas: contra …e5 juega d5 (nunca Cxe5??), contra …g5? juega Ag3! de inmediato y contra …b6?? juega Ce5!. Tu cuña y tu caballo castigan cada sobreextensión, en silencio.',
        ),
        marks: [...marks('key', 'd5'), ...marks('key', 'g3'), ...marks('key', 'e5')],
      },
    ],
  },
]
