import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: standard Grünfeld Exchange theory (Bc4/Ne2 classical and Nf3 lines), the
// 4.Bg5/5.Bg5 anti-Grünfeld systems, and the Russian System for White's move orders. Text is original.

export const GRUNFELD_INFO: SystemInfo = {
  id: 'grunfeld',
  side: 'b',
  family: 'vs-d4',
  name: { en: 'The Grünfeld Defence', es: 'La defensa Grünfeld' },
  tagline: { en: 'Give White the centre, then take it apart with …c5 and the g7 bishop', es: 'Cede el centro a las blancas y luego desmóntalo con …c5 y el alfil de g7' },
}

const RUSSIAN_QB3 = after('d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3')
const RUSSIAN_QB3_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3')
const PREMATURE_E5 = after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2')
const PREMATURE_E5_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2')
const E5_BREAK = after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O')
const E5_BREAK_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O')
const E5_PUSH = after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 e5')
const E5_PUSH_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 e5')
const CASTLE_FIRST = after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3')
const CASTLE_FIRST_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3')
const BG5_PIN = after('d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Nxe4 dxe4')
const BG5_PIN_LAST = lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Nxe4 dxe4')

const START = after('')
const START_LAST = lastMoveOf('')
const GR_MAIN = 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O'
const GR_MAIN_NOTES = {
  1: l('Develop the knight and wait. You invite c4 and Nc3 so that …d5 becomes a Grünfeld challenge, not just a pawn move.', 'Desarrolla el caballo y espera. Invitas a c4 y Cc3 para que …d5 sea un desafío Grünfeld, no solo un peón.'),
  3: l('Prepare the fianchetto before touching the centre. The g7 bishop is the soul of the whole defence.', 'Prepara el fianchetto antes de tocar el centro. El alfil de g7 es el alma de toda la defensa.'),
  5: l('Strike with …d5! This is the Grünfeld: you attack the centre White just built instead of mirroring it.', '¡Golpea con …d5! Esto es la Grünfeld: atacas el centro que las blancas acaban de construir en vez de copiarlo.'),
  7: l('Recapture with the knight. You happily let White build a big centre — it will be your target, not your fear.', 'Recaptura con el caballo. Dejas encantado que las blancas construyan un gran centro: será tu objetivo, no tu miedo.'),
  9: l('Trade the knight before it is kicked. …Nxc3 doubles White’s c-pawns and leaves the centre rigid and attackable.', 'Cambia el caballo antes de que lo expulsen. …Cxc3 dobla los peones c blancos y deja el centro rígido y atacable.'),
  11: l('The bishop lands on g7 and stares at d4 and c3. White has the centre; you have the pressure against it.', 'El alfil llega a g7 y mira a d4 y c3. Las blancas tienen el centro; tú tienes la presión contra él.'),
  13: l('Hit the centre at once with …c5. The Grünfeld never admires the enemy pawn mass — it attacks it.', 'Golpea el centro de inmediato con …c5. La Grünfeld nunca admira la masa de peones rival: la ataca.'),
  15: l('Add the knight to the attack on d4. Every piece you develop should question White’s centre.', 'Suma el caballo al ataque sobre d4. Cada pieza que desarrollas debe interrogar al centro blanco.'),
  17: l('Castle now — your king must be safe before the centre opens. Then …Bg4, …cxd4 and …Qa5 ideas keep pressing.', 'Enroca ahora: tu rey debe estar seguro antes de que el centro se abra. Luego …Ag4, …cxd4 y …Da5 siguen presionando.'),
}
const GR_MAIN_THEIR_NOTES = {
  0: l('White claims central space with the queen pawn, inviting a classical battle; your …Nf6 stays flexible.', 'Las blancas toman espacio central con el peón de dama e invitan a una batalla clásica; tu …Cf6 sigue flexible.'),
  2: l('White supports d5 ideas and grabs space, but commits the c-pawn early; your …g6 builds the fianchetto undisturbed.', 'Las blancas apoyan ideas de d5 y ganan espacio, pero comprometen pronto el peón c; tu …g6 construye el fianchetto tranquilo.'),
  4: l('White develops and defends d5, but blocks the c-pawn’s defender; your …d5! challenges everything at once.', 'Las blancas desarrollan y defienden d5, pero bloquean al defensor del peón c; tu …d5! lo desafía todo a la vez.'),
  6: l('White wins a tempo trading toward the centre, but helps your knight centralise; your …Nxd5 accepts the gift.', 'Las blancas ganan tiempo cambiando hacia el centro, pero ayudan a centralizar tu caballo; tu …Cxd5 acepta el regalo.'),
  8: l('White builds the ideal centre with e4 and kicks your knight, but the pawn mass is rigid; your …Nxc3 doubles the c-pawns.', 'Las blancas construyen el centro ideal con e4 y expulsan tu caballo, pero la masa de peones es rígida; tu …Cxc3 dobla los peones c.'),
  10: l('White recaptures toward the centre and keeps the big pawn chain, yet c3 and d4 become fixed targets; your …Bg7 aims at them.', 'Las blancas recapturan hacia el centro y conservan la gran cadena, pero c3 y d4 quedan como objetivos fijos; tu …Ag7 apunta a ellos.'),
  12: l('White develops the bishop actively and eyes f7, but does nothing to defend d4; your …c5 hits the base immediately.', 'Las blancas desarrollan el alfil activamente y miran f7, pero no defienden d4; tu …c5 golpea la base de inmediato.'),
  14: l('White develops the knight to e2 to hold d4, but it is passive there; your …Nc6 piles onto the target.', 'Las blancas desarrollan el caballo a e2 para sostener d4, pero allí es pasivo; tu …Cc6 carga sobre el objetivo.'),
  16: l('White finishes the classical setup and protects d4 again, but every piece is tied to defence; your castling completes the shell.', 'Las blancas completan la estructura clásica y protegen otra vez d4, pero cada pieza queda atada a la defensa; tu enroque completa la coraza.'),
}
const GR_BG5 = 'd4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Nxe4 dxe4 Qd2 c5 e3 Bg7'
const GR_BG5_NOTES = {
  1: l('Same first move. The Grünfeld answer does not depend on White’s fourth move.', 'La misma primera jugada. La respuesta Grünfeld no depende de la cuarta jugada blanca.'),
  3: l('Fianchetto preparation as usual. The shell is the same whatever White chooses.', 'Preparación del fianchetto como siempre. La coraza es la misma elija lo que elija el rival.'),
  5: l('Play …d5 anyway. Bg5 pins nothing yet — the challenge stands.', 'Juega …d5 igualmente. Ag5 aún no clava nada: el desafío se mantiene.'),
  7: l('Counter-attack the bishop with …Ne4!. The Grünfeld never defends passively — it asks questions back.', 'Contraataca el alfil con …Ce4!. La Grünfeld nunca defiende pasivamente: devuelve preguntas.'),
  9: l('Recapture with the pawn and keep a foothold in the centre. The doubled e-pawn is active, not weak.', 'Recaptura con el peón y mantén un punto de apoyo central. El peón e doblado es activo, no débil.'),
  11: l('Hit the centre with …c5 before White consolidates. The recipe survives every move order.', 'Golpea el centro con …c5 antes de que las blancas consoliden. La receta sobrevive a todo orden de jugadas.'),
  13: l('Finish the fianchetto. The bishop belongs on g7 even when it arrives late — now d4 is under fire.', 'Completa el fianchetto. El alfil pertenece a g7 aunque llegue tarde: ahora d4 está bajo fuego.'),
}
const GR_BG5_THEIR_NOTES = {
  0: l('White claims central space with the queen pawn; your …Nf6 stays flexible.', 'Las blancas toman espacio central con el peón de dama; tu …Cf6 sigue flexible.'),
  2: l('White grabs queenside space with c4; your …g6 builds the fianchetto undisturbed.', 'Las blancas ganan espacio lateral con c4; tu …g6 construye el fianchetto tranquilo.'),
  4: l('White develops and defends the centre; your …d5! challenges it anyway — that is the Grünfeld spirit.', 'Las blancas desarrollan y defienden el centro; tu …d5! lo desafía igualmente: ese es el espíritu Grünfeld.'),
  6: l('White tries the anti-Grünfeld Bg5, pinning nothing yet but avoiding the exchange; your …Ne4! counter-attacks.', 'Las blancas intentan el anti-Grünfeld Ag5, sin clavar nada aún pero evitando el cambio; tu …Ce4! contraataca.'),
  8: l('White accepts the trade and wins your knight’s tempi, but concedes the centre foothold; your …dxe4 recaptures with activity.', 'Las blancas aceptan el cambio y ganan los tiempos de tu caballo, pero ceden el punto central; tu …dxe4 recaptura con actividad.'),
  10: l('White defends d4 with the queen and prepares long castling, but lags in development; your …c5 strikes first.', 'Las blancas defienden d4 con la dama y preparan el enroque largo, pero van atrasadas; tu …c5 golpea primero.'),
  12: l('White supports the centre and opens the bishop, yet the king is still central; your …Bg7 completes the shell with pressure.', 'Las blancas apoyan el centro y abren el alfil, pero el rey sigue central; tu …Ag7 completa la coraza con presión.'),
}
const GR_NF3 = 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 Bb3'
const GR_NF3_NOTES = {
  1: l('Develop the knight first, as always in this defence.', 'Desarrolla primero el caballo, como siempre en esta defensa.'),
  3: l('The fianchetto preparation never changes. g6 comes before the central fight.', 'La preparación del fianchetto nunca cambia. g6 llega antes de la lucha central.'),
  5: l('Challenge with …d5. If White avoids e4, the fight is slower but the idea is identical.', 'Desafía con …d5. Si las blancas evitan e4, la lucha es más lenta pero la idea idéntica.'),
  7: l('Take the centre with the knight. From d5 it eyes c3, e3 and the whole queenside.', 'Toma el centro con el caballo. Desde d5 mira c3, e3 y todo el flanco de dama.'),
  9: l('Complete the fianchetto now. White chose a quiet setup, so the bishop comes with no rush but full effect.', 'Completa ahora el fianchetto. Las blancas eligieron una estructura tranquila, así que el alfil llega sin prisa pero con pleno efecto.'),
  11: l('Castle now. Your shell is complete and …c5 is coming next — the centre White avoided is now yours to hit.', 'Enroca ahora. Tu coraza está completa y viene …c5: el centro que las blancas evitaron ahora es tuyo para golpearlo.'),
  13: l('When Bc4 attacks the knight, retreat to b6 and counter-attack the bishop. A tempo spent by White is a tempo gained for you.', 'Cuando Ac4 ataca al caballo, retírate a b6 y contraataca al alfil. Un tiempo gastado por las blancas es un tiempo ganado para ti.'),
}
const GR_NF3_THEIR_NOTES = {
  0: l('White claims central space with the queen pawn; your …Nf6 stays flexible.', 'Las blancas toman espacio central con el peón de dama; tu …Cf6 sigue flexible.'),
  2: l('White grabs queenside space with c4; your …g6 builds the fianchetto undisturbed.', 'Las blancas ganan espacio lateral con c4; tu …g6 construye el fianchetto tranquilo.'),
  4: l('White develops and defends the centre; your …d5! challenges it anyway.', 'Las blancas desarrollan y defienden el centro; tu …d5! lo desafía igualmente.'),
  6: l('White trades toward the centre as in the main line, but then declines e4; your …Nxd5 centralises for free.', 'Las blancas cambian hacia el centro como en la línea principal, pero luego renuncian a e4; tu …Cxd5 centraliza gratis.'),
  8: l('White develops quietly and keeps the pieces flexible, but yields the central battle; your …Bg7 finishes the shell.', 'Las blancas desarrollan en silencio y mantienen las piezas flexibles, pero ceden la batalla central; tu …Ag7 completa la coraza.'),
  10: l('White supports the centre with e3 and opens the bishop’s road; your castling comes first.', 'Las blancas apoyan el centro con e3 y abren el camino al alfil; tu enroque viene primero.'),
  12: l('White develops with tempo and attacks your knight, but exposes the bishop to …Nb6; your retreat is a counter-punch.', 'Las blancas desarrollan con tiempo y atacan tu caballo, pero exponen el alfil a …Cb6; tu retirada es un contragolpe.'),
  14: l('White saves the bishop and keeps a compact position, but has spent two moves on it; you complete development first.', 'Las blancas salvan el alfil y mantienen posición compacta, pero gastaron dos tiempos en él; tú completas primero el desarrollo.'),
}

const GRUNFELD_SETUP: Lesson = {
  id: 'grunfeld-setup',
  category: 'systems',
  system: 'grunfeld',
  level: 1,
  side: 'b',
  title: l('Build the Grünfeld from move one', 'Construye la Grünfeld desde la primera jugada'),
  intro: l(
    'Do not just recognise the Grünfeld — play it. Hand White the centre with …d5 and …Nxc3, then tear it down with …c5, the g7 bishop and piece pressure. Build it by hand against every move order.',
    'No reconozcas solo la Grünfeld: juégala. Entrega el centro con …d5 y …Cxc3 y luego derríbalo con …c5, el alfil de g7 y la presión de piezas. Constrúyela a mano contra cada orden de jugadas.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(GR_MAIN),
          before: lastMoveOf(GR_MAIN),
      text: l(
        'This is the Grünfeld shell: White owns a proud centre on d4, c3 and e4 — and every pawn in it is a target. The g7 bishop, the c5 pawn and the c6 knight all press d4. Now build it yourself.',
        'Esta es la coraza Grünfeld: las blancas poseen un orgulloso centro en d4, c3 y e4, y cada peón es un objetivo. El alfil de g7, el peón c5 y el caballo de c6 presionan d4. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('threat', 'g7d4 c5d4 c6d4'), ...arrows('route', 'f8g7')],
      marks: [marks('key', 'd4')[0], marks('key', 'g7')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: GR_MAIN, notes: GR_MAIN_NOTES, theirNotes: GR_MAIN_THEIR_NOTES, text: l('Play the whole Exchange Grünfeld against the classical setup — follow the arrows and the reasons.', 'Juega toda la Grünfeld de cambio contra la estructura clásica: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: GR_MAIN, notes: GR_MAIN_NOTES, theirNotes: GR_MAIN_THEIR_NOTES, text: l('Now from memory. Same shell, same timing, no arrows.', 'Ahora de memoria. Misma coraza, misma sincronización, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7'),
      text: l('You just gave White a huge centre for free. Why is that not losing?', 'Acabas de regalar a las blancas un centro enorme. ¿Por qué no eso no es perder?'),
      options: [
        l('Because the centre is rigid and fixed — a target for …c5, the g7 bishop and piece pressure', 'Porque el centro es rígido y fijo: un objetivo para …c5, el alfil de g7 y la presión de piezas'),
        l('Because White’s queen can no longer defend the kingside, so a direct attack decides', 'Porque la dama blanca ya no puede defender su rey, así que un ataque directo decide'),
        l('Because the doubled c-pawns are simply lost within the next few moves', 'Porque los peones c doblados se pierden simplemente en las próximas jugadas'),
      ],
      answer: 0,
      why: l(
        'The Grünfeld is a bet: a pawn centre that cannot advance or be defended is not strength but a target. Your whole army — …c5, …Nc6, …Bg4, …Qa5 — exists to attack d4 and c3 until the centre cracks.',
        'La Grünfeld es una apuesta: un centro de peones que no puede avanzar ni defenderse no es fuerza sino un objetivo. Todo tu ejército — …c5, …Cc6, …Ag4, …Da5 — existe para atacar d4 y c3 hasta que el centro se rompa.',
      ),
      arrows: [...arrows('threat', 'g7d4'), ...arrows('plan', 'c7c5 b8c6')],
      marks: [marks('key', 'd4')[0], marks('weak', 'c3')[0]],
    },
    {
      kind: 'quiz',
      fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5'),
      text: l('White is about to kick your knight with e4. Why do you answer e4 with …Nxc3 instead of retreating?', 'Las blancas van a expulsar tu caballo con e4. ¿Por qué respondes a e4 con …Cxc3 en vez de retirarte?'),
      options: [
        l('Retreating loses the piece to e5, since the knight has no squares at all', 'Retirarse pierde la pieza ante e5, ya que el caballo no tiene casillas'),
        l('Trading doubles White’s c-pawns and glues the centre in place as a fixed target', 'Cambiar dobla los peones c blancos y fija el centro como objetivo inmóvil'),
        l('The knight was needed on c3 to prepare a quick …Qa5 check', 'El caballo se necesitaba en c3 para preparar un rápido jaque …Da5'),
      ],
      answer: 1,
      why: l(
        '…Nxc3! is the point of the whole opening. After bxc3 White cannot easily dissolve the centre or advance c3-c4, so the proud pawns sit still — and everything you develop attacks them. A knight retreat like …Nb6 leaves White a flexible, healthy centre.',
        '¡…Cxc3! es la clave de toda la apertura. Tras bxc3 las blancas no pueden disolver el centro ni avanzar c3-c4 con facilidad, así que los orgullosos peones quedan quietos, y todo lo que desarrollas los ataca. Una retirada como …Cb6 deja un centro flexible y sano.',
      ),
      arrows: [...arrows('key', 'd5c3'), ...arrows('threat', 'b2c3')],
      marks: marks('key', 'c3'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: GR_BG5, notes: GR_BG5_NOTES, theirNotes: GR_BG5_THEIR_NOTES, text: l('White avoids the exchange with an early Bg5. Follow the arrows — counter-attack with …Ne4 and …c5.', 'Las blancas evitan el cambio con un Ag5 temprano. Sigue las flechas: contraataca con …Ce4 y …c5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: GR_BG5, notes: GR_BG5_NOTES, theirNotes: GR_BG5_THEIR_NOTES, text: l('The Bg5 anti-Grünfeld from memory. …Ne4 first, then …c5 and the fianchetto.', 'El anti-Grünfeld Ag5 de memoria. Primero …Ce4, luego …c5 y el fianchetto.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: GR_NF3, notes: GR_NF3_NOTES, theirNotes: GR_NF3_THEIR_NOTES, text: l('White stays quiet with Nf3 and Bc4. From memory: fianchetto, then answer the attack on your knight with …Nb6.', 'Las blancas juegan tranquilo con Cf3 y Ac4. De memoria: fianchetto y luego responde al ataque sobre tu caballo con …Cb6.') },
    {
      kind: 'concept',
      fen: after(GR_MAIN),
          before: lastMoveOf(GR_MAIN),
      text: l(
        'You have built the same defence three ways. The setup is …Nf6, …g6, …d5, the capture on c3 or the …Nb6 counter, the fianchetto, castling — and always …c5 before White consolidates. The centre is a gift you intend to break.',
        'Has construido la misma defensa de tres maneras. La estructura es …Cf6, …g6, …d5, la captura en c3 o el contragolpe …Cb6, el fianchetto, el enroque, y siempre …c5 antes de que las blancas consoliden. El centro es un regalo que piensas romper.',
      ),
      marks: [marks('key', 'g7')[0], marks('key', 'c5')[0], marks('key', 'd4')[0]],
      arrows: arrows('plan', 'c5d4 f6g4 d8a5'),
    },
  ],
}

export const GRUNFELD: Lesson[] = [
  GRUNFELD_SETUP,
  {
    id: 'grunfeld-plans',
    category: 'systems',
    system: 'grunfeld',
    level: 2,
    side: 'b',
    title: l('Tear down the centre', 'Derriba el centro'),
    intro: l(
      'White has the centre you gave them. Now collect the bet: attack d4 with …c5 and …Nc6, pin with …Bg4, and meet every central push with a counter-punch.',
      'Las blancas tienen el centro que les regalaste. Ahora cobra la apuesta: ataca d4 con …c5 y …Cc6, clava con …Ag4 y responde a cada avance central con un contragolpe.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5'),
        text: l(
          '…c5 is the first hammer blow. It attacks d4 before White castles and forces a decision: push d5 and lose flexibility, defend passively, or trade and open the long diagonal for your bishop.',
          '…c5 es el primer martillazo. Ataca d4 antes del enroque blanco y fuerza una decisión: avanzar d5 perdiendo flexibilidad, defender pasivamente o cambiar y abrir la gran diagonal de tu alfil.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4 g7c3')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O'),
        text: l(
          'The pressure is layered: the c5 pawn, the c6 knight and the g7 bishop all hit d4, while …Qa5 or …Qc7 will hit c3. White’s pieces defend pawns; yours attack them. That is the whole middlegame plan.',
          'La presión es por capas: el peón c5, el caballo de c6 y el alfil de g7 golpean d4, mientras …Da5 o …Dc7 golpeará c3. Las piezas blancas defienden peones; las tuyas los atacan. Ese es todo el plan de medio juego.',
        ),
        arrows: [...arrows('threat', 'c6d4 g7d4 c5d4'), ...arrows('plan', 'd8a5 c8g4')],
        marks: [marks('key', 'd4')[0], marks('weak', 'c3')[0]],
      },
      {
        kind: 'quiz',
        fen: E5_PUSH,
          before: E5_PUSH_LAST,
        text: l('White just pushed e4-e5, gaining space and kicking nothing yet. How does a Grünfeld player answer?', 'Las blancas acaban de avanzar e4-e5, ganando espacio sin expulsar nada aún. ¿Cómo responde un jugador de Grünfeld?'),
        options: [
          l('Keep attacking the base — the e5 pawn changed nothing about the plan against d4', 'Seguir atacando la base: el peón e5 no cambió nada del plan contra d4'),
          l('Retreat everything and defend the kingside against the coming attack', 'Retirarlo todo y defender el rey contra el ataque que viene'),
          l('Trade the g7 bishop for the c3 knight before it jumps to d5', 'Cambiar el alfil de g7 por el caballo de c3 antes de que salte a d5'),
        ],
        answer: 0,
        why: l(
          'Space without a target to kick is not an attack. The d4 pawn is still backward and fixed, so …cxd4, …Bg4, …Qa5 and …f6 breaks all keep questioning the centre. Panic retreats hand White the initiative for free.',
          'Espacio sin un objetivo que expulsar no es un ataque. El peón d4 sigue atrasado y fijo, así que …cxd4, …Ag4, …Da5 y la ruptura …f6 siguen interrogando al centro. Las retiradas por pánico regalan la iniciativa.',
        ),
        arrows: [...arrows('plan', 'c5d4 f7f6'), ...arrows('key', 'c6d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: CASTLE_FIRST,
          before: CASTLE_FIRST_LAST,
        text: l('Finish the shell in the right order: secure the king, then pin the defender of d4.', 'Completa la coraza en el orden correcto: asegura el rey y luego clava al defensor de d4.'),
        moves: uci(CASTLE_FIRST, 'O-O O-O Bg4'),
        why: l(
          'Castling first matters: the centre can open at any moment, and your king must not be in it. Then …Bg4 pins the e2 knight — one less defender of d4 — and the pressure on the centre becomes real.',
          'Enrocar primero importa: el centro puede abrirse en cualquier momento y tu rey no debe estar dentro. Luego …Ag4 clava al caballo de e2 — un defensor menos de d4 — y la presión central se vuelve real.',
        ),
        arrows: [...arrows('key', 'c8g4'), ...arrows('threat', 'g4e2')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: RUSSIAN_QB3,
          before: RUSSIAN_QB3_LAST,
        text: l(
          'The Russian System idea: White’s queen attacks d5 and b7 before you even finish the fianchetto. Passive defence like …e6 would strangle your own bishop. The Grünfeld answer is active: give the pawn back on your terms.',
          'La idea del sistema ruso: la dama blanca ataca d5 y b7 antes de que termines el fianchetto. La defensa pasiva como …e6 estrangularía a tu propio alfil. La respuesta Grünfeld es activa: devuelve el peón en tus términos.',
        ),
        arrows: [...arrows('threat', 'b3d5 b3b7'), ...arrows('plan', 'd5c4')],
        marks: [marks('weak', 'd5')[0], marks('weak', 'b7')[0]],
      },
      {
        kind: 'puzzle',
        fen: RUSSIAN_QB3,
          before: RUSSIAN_QB3_LAST,
        text: l('Meet the Russian queen sortie actively: release the pawn, then castle into the pressure.', 'Responde a la salida de dama rusa activamente: suelta el peón y luego enroca dentro de la presión.'),
        moves: uci(RUSSIAN_QB3, 'dxc4 Qxc4 O-O'),
        why: l(
          '…dxc4! looks like surrender but is the book answer: White’s queen recaptures offside, and after …O-O you hit back with …b6, …Bb7 or …c5 with full development. Grabbing or defending passively is what the Russian System hopes for.',
          '¡…dxc4! parece rendición pero es la respuesta de manual: la dama blanca recaptura fuera de juego y tras …O-O contraatacas con …b6, …Ab7 o …c5 con pleno desarrollo. Defender pasivamente es lo que el sistema ruso espera.',
        ),
        arrows: [...arrows('key', 'd5c4'), ...arrows('plan', 'e8g8')],
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 Bb3'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 Bb3'),
        text: l(
          'When White skips e4, your plan adapts, not dies: …c5 still hits d4, …Nc6 and …Bg4 develop with pressure, and sometimes …e5 even grabs the centre White declined. The fianchetto pressure is permanent.',
          'Cuando las blancas omiten e4, tu plan se adapta, no muere: …c5 sigue golpeando d4, …Cc6 y …Ag4 desarrollan con presión, y a veces incluso …e5 toma el centro que las blancas rechazaron. La presión del fianchetto es permanente.',
        ),
        arrows: [...arrows('plan', 'c7c5 b6c4'), ...arrows('threat', 'g7b2')],
        marks: marks('key', 'g7'),
      },
    ],
  },
  {
    id: 'grunfeld-traps',
    category: 'systems',
    system: 'grunfeld',
    level: 3,
    side: 'b',
    title: l('Timing tricks and greedy pawns', 'Trucos de sincronización y peones codiciosos'),
    intro: l(
      'The Grünfeld punishes both ways: mistimed breaks lose your pawns, and greedy grabs by White lose their centre. Learn which side of the timing you are on.',
      'La Grünfeld castiga en ambos sentidos: las rupturas a destiempo pierden tus peones, y las capturas codiciosas blancas pierden su centro. Aprende de qué lado de la sincronización estás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PREMATURE_E5,
          before: PREMATURE_E5_LAST,
        text: l(
          'The dream move is …e5 — one pawn hitting the whole centre. But dreams need support: here nothing defends e5 yet, so the break must wait for …Nc6 or …c5 pressure first. Timing is the entire opening.',
          'La jugada soñada es …e5: un peón golpeando todo el centro. Pero los sueños necesitan apoyo: aquí nada defiende aún e5, así que la ruptura espera a la presión de …Cc6 o …c5 primero. La sincronización es toda la apertura.',
        ),
        arrows: [...arrows('plan', 'e7e5'), ...arrows('key', 'b8c6')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'quiz',
        fen: PREMATURE_E5,
          before: PREMATURE_E5_LAST,
        text: l('What happens if Black plays the premature …e5 right now?', '¿Qué pasa si las negras juegan la prematura …e5 ahora mismo?'),
        options: [
          l('White pushes d5 with tempo and the centre becomes a rolling pawn mass', 'Las blancas avanzan d5 con tiempo y el centro se vuelve una masa rodante'),
          l('dxe5 simply wins the pawn — nothing in Black’s camp defends e5 yet', 'dxe5 simplemente gana el peón: nada en el campo negro defiende aún e5'),
          l('The move works perfectly, since e5 is always the Grünfeld break', 'La jugada funciona perfectamente, ya que e5 es siempre la ruptura Grünfeld'),
        ],
        answer: 1,
        why: l(
          'A pawn break is only as strong as its defenders. Here …e5?? drops the pawn to dxe5 with no recapture. Play …c5 and …Nc6 first — once the knight defends e5, the break becomes a real weapon instead of a donation.',
          'Una ruptura de peones solo es tan fuerte como sus defensores. Aquí …e5?? entrega el peón a dxe5 sin recaptura. Juega primero …c5 y …Cc6: cuando el caballo defiende e5, la ruptura se vuelve un arma real en vez de un regalo.',
        ),
        arrows: [...arrows('threat', 'd4e5')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: E5_BREAK,
          before: E5_BREAK_LAST,
        text: l('Now the knight on c6 defends e5 and your king is safe. Strike the centre, then keep the pieces active.', 'Ahora el caballo de c6 defiende e5 y tu rey está seguro. Golpea el centro y mantén las piezas activas.'),
        moves: uci(E5_BREAK, 'e5 d5 Ne7'),
        why: l(
          '…e5! works now because the c6 knight guards it. White’s d5 push looks scary but only kicks the knight to e7 — from where it can reroute to f5 or support …cxd4. The rigid centre keeps being a target, not a strength.',
          '¡…e5! funciona ahora porque el caballo de c6 la defiende. El avance d5 parece temible pero solo expulsa al caballo a e7, desde donde puede ir a f5 o apoyar …cxd4. El centro rígido sigue siendo un objetivo, no una fortaleza.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('route', 'c6e7 e7f5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: BG5_PIN,
          before: BG5_PIN_LAST,
        text: l(
          'In the Bg5 lines the tables turn: White took your knight on e4, but the …dxe4 recapture wedges a pawn into their camp and …c5 is already aimed at d4. Greedily holding the centre with f4 would weaken e3 and the king — White must untangle, not grab.',
          'En las líneas de Ag5 la situación se invierte: las blancas tomaron tu caballo de e4, pero la recaptura …dxe4 clava un peón en su campo y …c5 ya apunta a d4. Conservar codiciosamente el centro con f4 debilitaría e3 y al rey: las blancas deben desenredarse, no acaparar.',
        ),
        arrows: [...arrows('key', 'e4e3'), ...arrows('plan', 'c7c5')],
        marks: [marks('key', 'e4')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'quiz',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O'),
        text: l('The d4 pawn is attacked three times and defended twice. Why does Black usually keep the tension with …Bg4 or …Qa5 instead of grabbing with …cxd4 and piece captures?', 'El peón d4 está atacado tres veces y defendido dos. ¿Por qué las negras suelen mantener la tensión con …Ag4 o …Da5 en vez de capturar con …cxd4 y las piezas?'),
        options: [
          l('Capturing frees White’s pieces and the recaptures centralise the queen — pressure is worth more than one pawn', 'Capturar libera las piezas blancas y las recapturas centralizan la dama: la presión vale más que un peón'),
          l('The d4 pawn is poisoned: taking it loses the queen to a discovered attack', 'El peón d4 está envenenado: tomarlo pierde la dama por un ataque a la descubierta'),
          l('Black cannot capture because the c5 pawn is pinned to the king', 'Las negras no pueden capturar porque el peón c5 está clavado contra el rey'),
        ],
        answer: 0,
        why: l(
          'The Grünfeld player is a creditor, not a thief. Every capture on d4 lets White recapture toward the centre with tempo, untangling the pieces. Sustained pressure — …Bg4, …Qa5, …Rfd8 — keeps White tied down until the centre collapses on its own.',
          'El jugador de Grünfeld es un acreedor, no un ladrón. Cada captura en d4 permite a las blancas recapturar hacia el centro con tiempo, desenredando las piezas. La presión sostenida — …Ag4, …Da5, …Tfd8 — mantiene atadas a las blancas hasta que el centro colapsa solo.',
        ),
        arrows: [...arrows('plan', 'c8g4 d8a5'), ...arrows('threat', 'c6d4 g7d4 c5d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 O-O'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 O-O'),
        text: l('White declined e4 and castled quietly. Seize the space they abandoned, then develop with pressure.', 'Las blancas renunciaron a e4 y enrocaron en silencio. Toma el espacio que abandonaron y desarrolla con presión.'),
        moves: uci(after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3 Bg7 e3 O-O Bc4 Nb6 O-O'), 'c5 Bd3 Nc6'),
        why: l(
          '…c5! works here too: without the e4 pawn, d4 is the only central pride White has, and it is attacked at once. After Bd3, …Nc6 completes development hitting d4 again — the quiet line has become the same pressure game.',
          '¡…c5! también funciona aquí: sin el peón e4, d4 es el único orgullo central blanco y es atacado de inmediato. Tras Ad3, …Cc6 completa el desarrollo golpeando otra vez d4: la línea tranquila se volvió el mismo juego de presión.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4 c6d4 g7d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O'),
          before: lastMoveOf('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O'),
        text: l(
          'The mature Grünfeld position: every black piece will join the siege — …Qa5 or …Qc7 hits c3, …Bg4 removes a defender, …Rfd8 adds a fourth attacker to d4. White’s extra space is a loan, and the interest is due.',
          'La posición Grünfeld madura: cada pieza negra se unirá al asedio — …Da5 o …Dc7 golpea c3, …Ag4 elimina un defensor, …Tfd8 añade un cuarto atacante a d4. El espacio extra blanco es un préstamo, y los intereses vencen.',
        ),
        arrows: [...arrows('plan', 'd8a5 c8g4 f8d8'), ...arrows('threat', 'a5c3')],
        marks: [marks('key', 'd4')[0], marks('weak', 'c3')[0]],
      },
    ],
  },
]
