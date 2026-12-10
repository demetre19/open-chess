import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Matthias Wahls and Karsten Müller, The Modern Scandinavian (structures,
// repertoire move orders and the Viking centre); Tim Sawyer's Scandinavian repertoire material
// for the queen traps and anti-greed tactics. Text is original.

export const SCANDINAVIAN_INFO: SystemInfo = {
  id: 'scandinavian',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'The Scandinavian', es: 'La Escandinava' },
  tagline: {
    en: 'Accept the central trade, develop fast — never grab greedily',
    es: 'Acepta el cambio central, desarrolla rápido y nunca captures con avaricia',
  },
}

const START = after('')
const START_LAST = lastMoveOf('')

const SC_MAIN = 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6'
const SC_MAIN_NOTES = {
  1: l('Challenge e4 immediately. You offer a central trade, not a pawn hunt: the point is fast, open development.', 'Desafía e4 de inmediato. Ofreces un cambio central, no una caza de peones: la clave es un desarrollo rápido y abierto.'),
  3: l('Recapture centrally. The queen comes out early, but only White’s next few tempi can tell whether that is a real problem.', 'Recaptura en el centro. La dama sale pronto, pero solo los próximos tiempos blancos dirán si eso es un problema real.'),
  5: l('Retreat to a5, not home. The queen leaves the centre, stays active, and no longer blocks your minor pieces.', 'Retira la dama a a5, no a casa. Sale del centro, sigue activa y ya no bloquea a tus piezas menores.'),
  7: l('Develop the knight and attack e4. The answer to White’s lead is more development, not fearful defence.', 'Desarrolla el caballo y ataca e4. La respuesta a la ventaja de desarrollo blanca es más desarrollo, no defensa temerosa.'),
  9: l('Play c6 before e6. It controls d5 and opens the a5–c7 diagonal, so the queen always has a retreat.', 'Juega c6 antes que e6. Controla d5 y abre la diagonal a5–c7, de modo que la dama siempre tenga retirada.'),
  11: l('Bring the bishop outside the pawn chain before playing …e6. Active pieces are the bargain you chose on move one.', 'Saca el alfil fuera de la cadena antes de …e6. Las piezas activas son el trato que elegiste en la primera jugada.'),
  13: l('Now close the structure with …e6. The king is closer to castling and your centre is compact.', 'Ahora cierra la estructura con …e6. El rey está más cerca del enroque y tu centro queda compacto.'),
}
const SC_MAIN_THEIR_NOTES = {
  0: l('White takes the centre and invites you to prove that …d5 is more than a pawn offer.', 'Las blancas toman el centro y te invitan a demostrar que …d5 es más que una oferta de peón.'),
  2: l('White accepts the trade and forces your queen to recapture before your knights are out.', 'Las blancas aceptan el cambio y obligan a tu dama a recapturar antes de que salgan tus caballos.'),
  4: l('White develops with tempo. Nc3 attacks the queen, the free move White gets for the opening bargain.', 'Las blancas desarrollan con tempo. Cc3 ataca a la dama: la jugada gratis que obtienen por el trueque inicial.'),
  6: l('White plants a pawn on d4 and tries to turn the extra development into permanent central space.', 'Las blancas plantan un peón en d4 e intentan convertir el desarrollo extra en espacio central permanente.'),
  8: l('White develops, guards d4 and prepares castling. Every natural move increases the pressure to be accurate.', 'Las blancas desarrollan, protegen d4 y preparan el enroque. Cada jugada natural exige más precisión de ti.'),
  10: l('White points the bishop at f7 and keeps options on both wings. Your bishop must leave before …e6.', 'Las blancas apuntan el alfil a f7 y conservan opciones en ambos flancos. Tu alfil debe salir antes de …e6.'),
  12: l('White connects the heavy pieces and prepares central or queenside play. Your setup is compact, not passive.', 'Las blancas conectan las piezas pesadas y preparan juego central o lateral. Tu estructura es compacta, no pasiva.'),
}

const SC_NF3 = 'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 Nf6 Nc3 Qa5 O-O e6'
const SC_NF3_NOTES = {
  1: l('Challenge e4 immediately. You accept the central trade because it gives your pieces open lines.', 'Desafía e4 de inmediato. Aceptas el cambio central porque da líneas abiertas a tus piezas.'),
  3: l('Recapture with the queen. The exposure is temporary if every next move develops or creates pressure.', 'Recaptura con la dama. La exposición es temporal si cada jugada siguiente desarrolla o crea presión.'),
  5: l('Pin the knight at once. Because White chose Nf3 instead of Nc3, your bishop can become a weapon before it is shut in.', 'Clava el caballo de inmediato. Como las blancas eligieron Cf3 en vez de Cc3, tu alfil puede ser un arma antes de quedar encerrado.'),
  7: l('Develop toward d4. The knight pressures the centre and keeps the queen connected to the fight.', 'Desarrolla hacia d4. El caballo presiona el centro y mantiene a la dama conectada con la lucha.'),
  9: l('Attack e4 while finishing kingside development. You are still not spending moves guarding pawns.', 'Ataca e4 mientras completas el desarrollo del flanco de rey. Todavía no gastas jugadas defendiendo peones.'),
  11: l('When Nc3 finally attacks the queen, use the same retreat. a5 is active, centralised enough, and difficult to hit again.', 'Cuando Cc3 por fin ataca a la dama, usa la misma retirada. a5 es activa, suficientemente central y difícil de volver a atacar.'),
  13: l('Solidify with …e6 only after both bishops have room. Development first, structure second.', 'Consolida con …e6 solo después de que ambos alfiles tengan aire. Primero desarrollo, después estructura.'),
}
const SC_NF3_THEIR_NOTES = {
  0: l('White takes the centre and waits for your Scandinavian challenge.', 'Las blancas toman el centro y esperan tu desafío escandinavo.'),
  2: l('White accepts the trade, expecting the queen recapture to cost you time.', 'Las blancas aceptan el cambio esperando que la recaptura de dama te cueste tiempo.'),
  4: l('White develops without attacking the queen. That is quieter than Nc3, but it gives you the g4 pin.', 'Las blancas desarrollan sin atacar a la dama. Es más tranquilo que Cc3, pero te permite la clavada de g4.'),
  6: l('White unpins and prepares to castle. Your active pieces must keep asking questions.', 'Las blancas se desclavan y preparan el enroque. Tus piezas activas deben seguir preguntando.'),
  8: l('White claims the centre a move later than usual. You answer with development rather than panic.', 'Las blancas reclaman el centro una jugada más tarde de lo normal. Respondes con desarrollo, no con pánico.'),
  10: l('White finally wins the queen tempo. Now the free development lead is real and must be met exactly.', 'Las blancas por fin ganan un tiempo contra la dama. Ahora su ventaja de desarrollo es real y exige precisión.'),
  12: l('White puts the king safe and connects the rooks. Your reply is compact development, not greed.', 'Las blancas ponen al rey a salvo y conectan torres. Tu respuesta es desarrollo compacto, no avaricia.'),
}

const SC_D4_NC3 = 'e4 d5 exd5 Qxd5 d4 e5 Nc3 Bb4 Bd2 Qa5 Nf3 Nc6 Be2 Nge7 O-O O-O'
const SC_D4_NC3_NOTES = {
  1: l('Challenge e4 immediately. The Scandinavian does not wait for White to choose the whole shape of the game.', 'Desafía e4 de inmediato. La Escandinava no espera a que las blancas decidan toda la forma de la partida.'),
  3: l('Recapture centrally. Your queen is a target, but also a piece already in the game.', 'Recaptura en el centro. Tu dama es un objetivo, pero también una pieza que ya está en juego.'),
  5: l('Strike back with …e5 instead of retreating passively. This is the repertoire gambit: activity before material.', 'Contraataca con …e5 en vez de retirarte pasivamente. Este es el gambito del repertorio: actividad antes que material.'),
  7: l('Pin the knight with …Bb4. It cannot take your queen because that would expose the white king on e1.', 'Clava el caballo con …Ab4. No puede capturar tu dama porque expondría al rey blanco de e1.'),
  9: l('Only now retreat to a5. White broke the pin with Bd2, so the queen chooses the same safe active square.', 'Solo ahora retira la dama a a5. Las blancas rompieron la clavada con Ad2, así que la dama elige la misma casilla segura y activa.'),
  11: l('Develop toward the centre. …Nc6 attacks d4 and keeps the central tension alive.', 'Desarrolla hacia el centro. …Cc6 ataca d4 y mantiene viva la tensión central.'),
  13: l('Choose the quiet knight route. …Nge7 develops without blocking the bishop and brings castling closer.', 'Elige la ruta tranquila del caballo. …Cge7 desarrolla sin bloquear al alfil y acerca el enroque.'),
  15: l('Castle before releasing the centre. Your gambit has become a compact, fully developed position.', 'Enroca antes de soltar el centro. Tu gambito se ha convertido en una posición compacta y completamente desarrollada.'),
}
const SC_D4_NC3_THEIR_NOTES = {
  0: l('White takes the centre. Your answer must be immediate.', 'Las blancas toman el centro. Tu respuesta debe ser inmediata.'),
  2: l('White trades on d5 and expects the queen to become a target.', 'Las blancas cambian en d5 y esperan que la dama se vuelva objetivo.'),
  4: l('White grabs central space before developing the queen knight. The gambit answer is …e5.', 'Las blancas ganan espacio central antes de desarrollar el caballo de dama. La respuesta de gambito es …e5.'),
  6: l('White attacks the queen with Nc3, but lands exactly on the diagonal your bishop can pin.', 'Las blancas atacan a la dama con Cc3, pero caen justo en la diagonal que tu alfil puede clavar.'),
  8: l('White breaks the pin and renews the threat to your queen. Now she must leave.', 'Las blancas rompen la clavada y renuevan la amenaza sobre tu dama. Ahora debe irse.'),
  10: l('White develops and attacks e5. Your central pawn is part of the fight, not a relic to defend forever.', 'Las blancas desarrollan y atacan e5. Tu peón central forma parte de la lucha, no una reliquia que defender eternamente.'),
  12: l('White prepares short castling. Both sides are racing to finish development before the centre opens.', 'Las blancas preparan el enroque corto. Ambos bandos corren por terminar el desarrollo antes de que se abra el centro.'),
  14: l('White castles and keeps central tension. Your king must join the safety race immediately.', 'Las blancas enrocan y mantienen la tensión central. Tu rey debe unirse de inmediato a la carrera por la seguridad.'),
}

const SC_D4_TAKE = 'e4 d5 exd5 Qxd5 d4 e5 dxe5 Qxd1+ Kxd1 Nc6 Bf4 Nge7 Nc3 Ng6 Bg3 Be6'
const SC_D4_TAKE_NOTES = {
  1: l('Challenge e4 immediately. The centre is your first battlefield.', 'Desafía e4 de inmediato. El centro es tu primer campo de batalla.'),
  3: l('Recapture with the queen. You are ready to trade her if White accepts the gambit pawn.', 'Recaptura con la dama. Estás dispuesto a cambiarla si las blancas aceptan el peón de gambito.'),
  5: l('Offer the e-pawn. White can take it, but then the position opens before the white king is safe.', 'Ofrece el peón e. Las blancas pueden tomarlo, pero entonces la posición se abre antes de que su rey esté seguro.'),
  7: l('Trade queens with check. The point is not greed: White’s king must capture and loses castling rights.', 'Cambia damas con jaque. La clave no es la avaricia: el rey blanco debe capturar y pierde el derecho al enroque.'),
  9: l('Develop with a threat. …Nc6 attacks the e5 pawn and continues the lead in mobilisation.', 'Desarrolla con amenaza. …Cc6 ataca el peón de e5 y continúa la ventaja de movilización.'),
  11: l('Bring the second knight out. It heads toward g6 or f5, adding more pressure to e5.', 'Saca el segundo caballo. Se dirige a g6 o f5, añadiendo más presión sobre e5.'),
  13: l('Jump to g6. The knight hits e5 and asks the f4 bishop where it belongs.', 'Salta a g6. El caballo golpea e5 y pregunta al alfil de f4 dónde pertenece.'),
  15: l('Develop the bishop actively. You are still a pawn down, but every piece is playing.', 'Desarrolla el alfil activamente. Sigues con un peón menos, pero todas tus piezas juegan.'),
}
const SC_D4_TAKE_THEIR_NOTES = {
  0: l('White takes the centre and waits for your challenge.', 'Las blancas toman el centro y esperan tu desafío.'),
  2: l('White accepts the central trade and expects the queen to become a target.', 'Las blancas aceptan el cambio central y esperan que la dama se vuelva objetivo.'),
  4: l('White grabs d4 before preparing development. The gambit reply must be instant.', 'Las blancas ocupan d4 antes de preparar el desarrollo. La respuesta de gambito debe ser instantánea.'),
  6: l('White accepts the pawn. In return, the queens come off and the white king is dragged into the open.', 'Las blancas aceptan el peón. A cambio, las damas desaparecen y el rey blanco queda arrastrado al centro.'),
  8: l('White captures the queen with the king. The extra pawn now costs castling rights and coordination.', 'Las blancas capturan la dama con el rey. El peón extra cuesta ahora el enroque y la coordinación.'),
  10: l('White develops while defending e5. Your lead is in pieces, not material.', 'Las blancas desarrollan defendiendo e5. Tu ventaja está en las piezas, no en el material.'),
  12: l('White brings the queen knight out and stabilises the extra pawn. You must keep developing with threats.', 'Las blancas sacan el caballo de dama y estabilizan el peón extra. Debes seguir desarrollando con amenazas.'),
  14: l('White preserves the bishop and protects e5 again. The position is exactly the gambit bargain: pawn against activity.', 'Las blancas conservan el alfil y protegen otra vez e5. La posición es exactamente el trueque del gambito: peón contra actividad.'),
}

const SC_QA5_QUIZ = after('e4 d5 exd5 Qxd5 Nc3')
const SC_QA5_QUIZ_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3')
const SC_C6_QUIZ = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3')
const SC_C6_QUIZ_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3')

const SC_MAIN_FEN = after(SC_MAIN)
const SC_MAIN_LAST = lastMoveOf(SC_MAIN)
const SC_D4_TAKE_FEN = after(SC_D4_TAKE)
const SC_D4_TAKE_LAST = lastMoveOf(SC_D4_TAKE)

const SCANDINAVIAN_SETUP: Lesson = {
  id: 'scandinavian-setup',
  category: 'systems',
  system: 'scandinavian',
  level: 1,
  side: 'b',
  title: l('Build the Scandinavian from move one', 'Construye la Escandinava desde la primera jugada'),
  intro: l(
    'Do not memorise a queen move — understand the bargain. Trade the centre pawn, accept White’s free tempo, and answer it with fast development, a safe queen and tactical resistance.',
    'No memorices una jugada de dama: entiende el trueque. Cambia el peón central, acepta el tiempo gratis blanco y respóndelo con desarrollo rápido, dama segura y resistencia táctica.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SC_MAIN_FEN,
      before: SC_MAIN_LAST,
      text: l(
        'This is the standard Scandinavian centre: queen safe on a5, knight on f6, c6 controlling d5, bishop outside on f5 and …e6 closing the shell. White has space, but Black has a clean development plan. Build it yourself.',
        'Este es el centro escandinavo estándar: dama segura en a5, caballo en f6, c6 controlando d5, alfil fuera en f5 y …e6 cerrando la coraza. Las blancas tienen espacio, pero las negras tienen un plan limpio de desarrollo. Constrúyelo tú.',
      ),
      arrows: [...arrows('plan', 'c6c5 f8e7 e8g8'), ...arrows('route', 'd8a5')],
      marks: marks('key', 'a5 c6 f5 d4'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: SC_MAIN, notes: SC_MAIN_NOTES, theirNotes: SC_MAIN_THEIR_NOTES, text: l('Play the main …Qa5 Scandinavian against White’s natural centre — follow the arrows and the reasons.', 'Juega la Escandinava principal con …Da5 contra el centro natural blanco: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: SC_MAIN, notes: SC_MAIN_NOTES, theirNotes: SC_MAIN_THEIR_NOTES, text: l('Now from memory. Same queen retreat, same development order, no arrows.', 'Ahora de memoria. Misma retirada de dama, mismo orden de desarrollo, sin flechas.') },
    {
      kind: 'quiz',
      fen: SC_QA5_QUIZ,
      before: SC_QA5_QUIZ_LAST,
      text: l('White has developed Nc3 with tempo. Why is …Qa5 the repertoire retreat?', 'Las blancas han desarrollado Cc3 ganando tiempo. ¿Por qué …Da5 es la retirada del repertorio?'),
      options: [
        l('It leaves the centre without blocking development, and the queen is hard to attack again', 'Sale del centro sin bloquear el desarrollo, y la dama es difícil de atacar otra vez'),
        l('It attacks the a2 pawn immediately, forcing White to defend the queenside', 'Ataca el peón de a2 de inmediato, obligando a las blancas a defender el flanco de dama'),
        l('It prepares to hide the queen forever behind the c6 pawn', 'Prepara esconder la dama para siempre detrás del peón c6'),
      ],
      answer: 0,
      why: l(
        '…Qa5 is active safety. The queen is no longer in the centre, does not block the bishops, and can later use c7 or b6. White won the tempo with Nc3, but cannot keep hitting the queen for free.',
        '…Da5 es seguridad activa. La dama ya no está en el centro, no bloquea a los alfiles y luego puede usar c7 o b6. Las blancas ganaron un tiempo con Cc3, pero no pueden seguir golpeándola gratis.',
      ),
      arrows: [...arrows('route', 'd5a5'), ...arrows('plan', 'a5c7 a5b6')],
      marks: marks('key', 'a5 c7 b6'),
    },
    {
      kind: 'quiz',
      fen: SC_C6_QUIZ,
      before: SC_C6_QUIZ_LAST,
      text: l('Why does the standard setup use …c6 before …e6?', '¿Por qué la estructura estándar usa …c6 antes de …e6?'),
      options: [
        l('It prepares …Qxb2 while keeping the queen defended', 'Prepara …Dxb2 manteniendo protegida a la dama'),
        l('It controls d5 and opens c7 as a queen retreat, while keeping the c8 bishop free', 'Controla d5 y abre c7 como retirada de dama, manteniendo libre al alfil de c8'),
        l('It prevents Bb5 and makes castling queenside automatic', 'Impide Ab5 y hace automático el enroque largo'),
      ],
      answer: 1,
      why: l(
        '…c6 is a move of restraint. It strengthens the centre and gives the queen a future, but it does not grab anything. The bishop still comes to f5 or g4 before …e6 closes it in.',
        '…c6 es una jugada de contención. Refuerza el centro y da futuro a la dama, pero no captura nada. El alfil aún sale a f5 o g4 antes de que …e6 lo encierre.',
      ),
      arrows: [...arrows('plan', 'c7c6 c8f5'), ...arrows('route', 'a5c7')],
      marks: marks('key', 'c6 d5 c7'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: SC_NF3, notes: SC_NF3_NOTES, theirNotes: SC_NF3_THEIR_NOTES, text: l('White chooses the quiet 3.Nf3 order. Follow the arrows and use the …Bg4 development branch.', 'Las blancas eligen el tranquilo orden 3.Cf3. Sigue las flechas y usa la rama de desarrollo …Ag4.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: SC_NF3, notes: SC_NF3_NOTES, theirNotes: SC_NF3_THEIR_NOTES, text: l('The 3.Nf3 branch from memory: pin, develop, retreat only when attacked.', 'La rama 3.Cf3 de memoria: clava, desarrolla y retira la dama solo cuando la ataquen.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: SC_D4_NC3, notes: SC_D4_NC3_NOTES, theirNotes: SC_D4_NC3_THEIR_NOTES, text: l('White grabs d4 immediately. From memory: offer …e5, pin with …Bb4, then finish development.', 'Las blancas ocupan d4 de inmediato. De memoria: ofrece …e5, clava con …Ab4 y completa el desarrollo.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: SC_D4_TAKE, notes: SC_D4_TAKE_NOTES, theirNotes: SC_D4_TAKE_THEIR_NOTES, text: l('White accepts the …e5 gambit. From memory: trade queens, develop with threats, attack e5.', 'Las blancas aceptan el gambito …e5. De memoria: cambia damas, desarrolla con amenazas y ataca e5.') },
    {
      kind: 'concept',
      fen: SC_MAIN_FEN,
      before: SC_MAIN_LAST,
      text: l(
        'You have built the same answer three ways. Against Nc3 the queen goes to a5; against Nf3 the bishop uses g4; against early d4 the …e5 gambit fights back. The constant is disciplined development, never pawn greed.',
        'Construiste la misma respuesta de tres maneras. Contra Cc3 la dama va a a5; contra Cf3 el alfil usa g4; contra un d4 temprano el gambito …e5 contraataca. La constante es desarrollo disciplinado, nunca avaricia por peones.',
      ),
      marks: marks('key', 'a5 c6 f5'),
      arrows: arrows('plan', 'c8g4 e7e5 c6c5'),
    },
  ],
}

const SC_VIKING_NC6 = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Nc6 Nf3 Bg4 O-O e6')
const SC_VIKING_NC6_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Nc6 Nf3 Bg4 O-O e6')
const SC_VIKING_CHOICE = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4')
const SC_VIKING_CHOICE_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4')
const SC_VIKING_BG4 = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6')
const SC_VIKING_BG4_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6')
const SC_D4_PIN = after('e4 d5 exd5 Qxd5 d4 e5 Nc3')
const SC_D4_PIN_LAST = lastMoveOf('e4 d5 exd5 Qxd5 d4 e5 Nc3')
const SC_D4_ACCEPTED = after('e4 d5 exd5 Qxd5 d4 e5 dxe5')
const SC_D4_ACCEPTED_LAST = lastMoveOf('e4 d5 exd5 Qxd5 d4 e5 dxe5')
const SC_GREEDY_CHOICE = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2')
const SC_GREEDY_CHOICE_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2')

const SCANDINAVIAN_PLANS: Lesson = {
  id: 'scandinavian-plans',
  category: 'systems',
  system: 'scandinavian',
  level: 2,
  side: 'b',
  title: l('Turn the pawn trade into piece activity', 'Convierte el cambio de peón en actividad de piezas'),
  intro: l(
    'White usually gets the first free developing move. Your answer is not to defend everything: it is active pieces, a safe queen, the …e5 counter-gambit when offered, and sometimes the direct Viking centre.',
    'Las blancas suelen obtener la primera jugada gratis de desarrollo. Tu respuesta no es defenderlo todo: son piezas activas, dama segura, el contragambito …e5 cuando se ofrece y a veces el directo centro vikingo.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SC_MAIN_FEN,
      before: SC_MAIN_LAST,
      text: l(
        'The solid centre is a launching pad, not a hiding place. Finish with …Be7, …O-O and …Nbd7, then choose …c5 or a bishop exchange on f3. The queen on a5 joins pressure rather than grabbing pawns.',
        'El centro sólido es una plataforma de lanzamiento, no un escondite. Termina con …Ae7, …O-O y …Cbd7; después elige …c5 o un cambio de alfil en f3. La dama de a5 se une a la presión en vez de capturar peones.',
      ),
      arrows: [...arrows('plan', 'f8e7 e8g8 b8d7 c6c5'), ...arrows('key', 'a5d5')],
      marks: marks('key', 'a5 c5 d4'),
    },
    {
      kind: 'concept',
      fen: SC_VIKING_NC6,
      before: SC_VIKING_NC6_LAST,
      text: l(
        'The Viking centre is the aggressive alternative: …Nc6, …Bg4 and often …O-O-O. Instead of the c6 shell, Black uses direct piece pressure against d4 and the pinned knight.',
        'El centro vikingo es la alternativa agresiva: …Cc6, …Ag4 y a menudo …O-O-O. En vez de la coraza con c6, las negras usan presión directa de piezas contra d4 y el caballo clavado.',
      ),
      arrows: [...arrows('plan', 'e8c8 f8b4'), ...arrows('threat', 'c6d4 g4f3')],
      marks: marks('key', 'c6 g4 d4'),
    },
    {
      kind: 'quiz',
      fen: SC_VIKING_CHOICE,
      before: SC_VIKING_CHOICE_LAST,
      text: l('White has chosen 5.Bc4. Why are …Nc6 and …Bg4 playable instead of automatic …c6?', 'Las blancas eligieron 5.Ac4. ¿Por qué …Cc6 y …Ag4 son jugables en vez del automático …c6?'),
      options: [
        l('Because the queen is already safe, so Black can spend the move on immediate piece pressure', 'Porque la dama ya está segura, así que las negras pueden gastar la jugada en presión inmediata de piezas'),
        l('Because c6 is illegal once the bishop reaches c4', 'Porque c6 es ilegal cuando el alfil llega a c4'),
        l('Because Black must win the b2 pawn before White can castle', 'Porque las negras deben ganar el peón de b2 antes de que las blancas enroquen'),
      ],
      answer: 0,
      why: l(
        'The c6 shell is solid, but it is not compulsory. The Viking idea uses the safe queen as a platform for rapid piece play: knight to c6, bishop to g4, often queenside castling. It is active, not greedy.',
        'La coraza con c6 es sólida, pero no obligatoria. La idea vikinga usa la dama segura como plataforma para juego rápido de piezas: caballo a c6, alfil a g4 y a menudo enroque largo. Es activa, no avara.',
      ),
      arrows: [...arrows('plan', 'b8c6 c8g4'), ...arrows('threat', 'c6d4')],
      marks: marks('key', 'c6 g4 d4'),
    },
    {
      kind: 'concept',
      fen: SC_VIKING_BG4,
      before: SC_VIKING_BG4_LAST,
      text: l(
        'The queen can also become active with …Qb6. That is pressure with a purpose: it eyes d4 and b2 while the bishop and knight are already developed. The pawn itself is not the plan.',
        'La dama también puede activarse con …Db6. Eso es presión con propósito: mira d4 y b2 mientras el alfil y el caballo ya están desarrollados. El peón mismo no es el plan.',
      ),
      arrows: [...arrows('route', 'a5b6'), ...arrows('threat', 'b6d4 f6d5')],
      marks: marks('key', 'b6 d4'),
    },
    {
      kind: 'puzzle',
      fen: SC_D4_PIN,
      before: SC_D4_PIN_LAST,
      text: l('White has attacked your queen with Nc3. Use the pin that makes the attack meaningless, then retreat only when forced.', 'Las blancas atacaron tu dama con Cc3. Usa la clavada que vuelve inútil el ataque y retírate solo cuando te obliguen.'),
      moves: uci(SC_D4_PIN, 'Bb4 Bd2 Qa5'),
      why: l(
        '…Bb4! pins the knight to the king, so Nxd5 is illegal. Only after Bd2 breaks the pin does the queen step to a5. This is how the Scandinavian answers free tempi: with tactics, not panic.',
        '¡…Ab4! clava el caballo contra el rey, así que Cxd5 es ilegal. Solo después de que Ad2 rompe la clavada la dama va a a5. Así responde la Escandinava a los tiempos gratis: con táctica, no con pánico.',
      ),
      arrows: [...arrows('key', 'f8b4 b4e1'), ...arrows('route', 'd5a5')],
      marks: marks('weak', 'c3 e1'),
    },
    {
      kind: 'puzzle',
      fen: SC_D4_ACCEPTED,
      before: SC_D4_ACCEPTED_LAST,
      text: l('White has accepted the …e5 gambit. Trade queens on your terms, then attack the extra pawn while developing.', 'Las blancas aceptaron el gambito …e5. Cambia damas en tus términos y luego ataca el peón extra mientras desarrollas.'),
      moves: uci(SC_D4_ACCEPTED, 'Qxd1+ Kxd1 Nc6'),
      why: l(
        '…Qxd1+! forces the king to recapture and surrender castling rights. …Nc6 then attacks e5 while developing. The pawn was a price for open lines and coordination.',
        '¡…Dxd1+! obliga al rey a recapturar y renunciar al enroque. …Cc6 ataca entonces e5 desarrollando. El peón fue el precio por líneas abiertas y coordinación.',
      ),
      arrows: [...arrows('key', 'd5d1 b8c6'), ...arrows('threat', 'c6e5')],
      marks: marks('weak', 'd1 e5'),
    },
    {
      kind: 'concept',
      fen: SC_D4_TAKE_FEN,
      before: SC_D4_TAKE_LAST,
      text: l(
        'This is the gambit bargain after the queen trade: White has an extra pawn on e5, but the king is stuck in the centre and Black’s knights already attack the pawn. Development is the compensation.',
        'Este es el trueque del gambito tras el cambio de damas: las blancas tienen un peón extra en e5, pero su rey queda en el centro y los caballos negros ya atacan al peón. El desarrollo es la compensación.',
      ),
      arrows: [...arrows('threat', 'c6e5 g6e5'), ...arrows('route', 'c8e6')],
      marks: [marks('weak', 'e5')[0], marks('weak', 'd1')[0]],
    },
    {
      kind: 'quiz',
      fen: SC_GREEDY_CHOICE,
      before: SC_GREEDY_CHOICE_LAST,
      text: l('The c2 pawn is visible behind White’s centre. What is the correct Scandinavian priority?', 'El peón de c2 es visible detrás del centro blanco. ¿Cuál es la prioridad correcta en la Escandinava?'),
      options: [
        l('Take it at once, because the bishop cannot be attacked there', 'Tomarlo de inmediato, porque el alfil no puede ser atacado ahí'),
        l('Finish development first; the pawn is a trap and the centre matters more', 'Terminar primero el desarrollo; el peón es una trampa y el centro importa más'),
        l('Retreat the queen to d8 so the bishop can keep the pawn', 'Retirar la dama a d8 para que el alfil conserve el peón'),
      ],
      answer: 1,
      why: l(
        'The Scandinavian accepts a material trade at the start, then plays for piece health. …Bxc2 looks free, but it spends a developing piece on a pawn while White breaks with d5. Castle and finish development first.',
        'La Escandinava acepta un cambio material al inicio y luego juega por la salud de las piezas. …Axc2 parece gratis, pero gasta una pieza de desarrollo en un peón mientras las blancas rompen con d5. Enroca y completa primero el desarrollo.',
      ),
      arrows: [...arrows('plan', 'f8e7 e8g8'), ...arrows('threat', 'f5c2')],
      marks: [marks('weak', 'c2')[0], marks('key', 'd4')[0]],
    },
  ],
}

const SC_PIN_PRE = after('e4 d5 exd5 Qxd5 Nc3 Qc6 Nf3 Bg4')
const SC_PIN_PRE_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qc6 Nf3 Bg4')
const SC_NA4_CHOICE = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 O-O Qb6 a3')
const SC_NA4_CHOICE_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 O-O Qb6 a3')
const SC_NA4_TAKEN = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 O-O Qb6 a3 Qxb2')
const SC_NA4_TAKEN_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 O-O Qb6 a3 Qxb2')
const SC_B2_OFFER = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4')
const SC_B2_OFFER_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4')
const SC_B2_TAKEN = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4 Qxb2')
const SC_B2_TAKEN_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4 Qxb2')
const SC_B2_NET = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4 Qxb2 Bb3 Qa3 Nb5')
const SC_B2_NET_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4 Bg4 f3 Bf5 Ne2 e6 Bd2 Qb6 g4 Bg6 Nf4 Qxb2 Bb3 Qa3 Nb5')
const SC_GREEDY_TAKEN = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bxc2')
const SC_GREEDY_TAKEN_LAST = lastMoveOf('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bxc2')

const SCANDINAVIAN_TRAPS: Lesson = {
  id: 'scandinavian-traps',
  category: 'systems',
  system: 'scandinavian',
  level: 3,
  side: 'b',
  title: l('Scandinavian traps and anti-greed tactics', 'Trampas escandinavas y táctica contra la avaricia'),
  intro: l(
    'The Scandinavian is not a pawn-grabbing opening. Learn the queen pin you must avoid, the poisoned b2 pawn you must not eat, and the central punishment waiting for a careless bishop grab.',
    'La Escandinava no es una apertura para robar peones. Aprende la clavada de dama que debes evitar, el peón envenenado de b2 que no debes comer y el castigo central que espera a una captura descuidada del alfil.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SC_PIN_PRE,
      before: SC_PIN_PRE_LAST,
      text: l(
        '…Qc6 looks like a natural central retreat, but it places the queen exactly on the b5–e8 diagonal. The bishop on g4 does not rescue her: White can simply recapture on f3 and keep the pin.',
        '…Dc6 parece una retirada central natural, pero coloca a la dama exactamente en la diagonal b5–e8. El alfil de g4 no la rescata: las blancas pueden recapturar en f3 y mantener la clavada.',
      ),
      arrows: [...arrows('key', 'f1b5 c6e8'), ...arrows('threat', 'g4f3 d1f3')],
      marks: marks('weak', 'c6 e8'),
    },
    {
      kind: 'puzzle',
      fen: SC_PIN_PRE,
      before: SC_PIN_PRE_LAST,
      text: l('Black chose …Qc6 instead of the disciplined …Qa5. Play the pinning move White is dreaming of.', 'Las negras eligieron …Dc6 en vez de la disciplinada …Da5. Juega la clavada que sueñan las blancas.'),
      moves: uci(SC_PIN_PRE, 'Bb5'),
      why: l(
        'Bb5! pins the queen to the king. …Bxf3 fails to Qxf3, and …Qxb5 fails to Nxb5. This is why the repertoire queen goes to the edge at a5, not onto a central pin line.',
        '¡Ab5! clava la dama contra el rey. …Axf3 falla por Dxf3, y …Dxb5 falla por Cxb5. Por eso la dama del repertorio va al borde en a5, no a una diagonal central de clavada.',
      ),
      arrows: [...arrows('key', 'f1b5'), ...arrows('threat', 'c3b5 d1f3')],
      marks: marks('weak', 'c6 e8'),
    },
    {
      kind: 'quiz',
      fen: SC_QA5_QUIZ,
      before: SC_QA5_QUIZ_LAST,
      text: l('What is the hidden positional reason …Qa5 is safer than …Qc6?', '¿Cuál es la razón posicional oculta de que …Da5 sea más segura que …Dc6?'),
      options: [
        l('a5 keeps the queen off the b5–e8 diagonal and away from the central traffic', 'a5 mantiene a la dama fuera de la diagonal b5–e8 y lejos del tráfico central'),
        l('a5 attacks the a2 pawn, so White never has time for Bb5', 'a5 ataca el peón de a2, así que las blancas nunca tienen tiempo para Ab5'),
        l('a5 lets the queen capture on b2 without needing development', 'a5 permite a la dama capturar en b2 sin necesidad de desarrollo'),
      ],
      answer: 0,
      why: l(
        'Safety is geometric. On c6 the queen sits in front of the king on the long diagonal; on a5 she is active but outside the central pin lines. That is why the edge is not passivity.',
        'La seguridad es geometría. En c6 la dama queda delante del rey en la diagonal larga; en a5 está activa pero fuera de las diagonales centrales de clavada. Por eso el borde no es pasividad.',
      ),
      arrows: [...arrows('route', 'd5a5'), ...arrows('threat', 'f1b5')],
      marks: marks('key', 'a5'),
    },
    {
      kind: 'concept',
      fen: SC_NA4_CHOICE,
      before: SC_NA4_CHOICE_LAST,
      text: l(
        'White’s a3 is not only a defensive move: it is bait. If the queen leaves b6 for b2, Na4 attacks her while the a-pawn, rook, bishop and queen cover the escape squares.',
        'El a3 blanco no es solo defensa: es un cebo. Si la dama sale de b6 a b2, Ca4 la ataca mientras el peón a, la torre, el alfil y la dama cubren las salidas.',
      ),
      arrows: [...arrows('threat', 'b6b2 c3a4'), ...arrows('key', 'a1b1 c4b3')],
      marks: [marks('weak', 'b2')[0], marks('key', 'a3')[0]],
    },
    {
      kind: 'puzzle',
      fen: SC_NA4_TAKEN,
      before: SC_NA4_TAKEN_LAST,
      text: l('Black has eaten the poisoned b2 pawn. Trap the queen with the knight jump.', 'Las negras comieron el peón envenenado de b2. Atrapa a la dama con el salto de caballo.'),
      moves: uci(SC_NA4_TAKEN, 'Na4'),
      why: l(
        'Na4! attacks the queen. Every apparent exit is covered: a3 and a2 by the rook, b1 by the rook, c1 and c2 by White’s queen, b3 and b5 by the bishop, b4 by the a-pawn, d4 by the knight. Greed loses the queen.',
        '¡Ca4! ataca a la dama. Todas las salidas aparentes están cubiertas: a3 y a2 por la torre, b1 por la torre, c1 y c2 por la dama blanca, b3 y b5 por el alfil, b4 por el peón a y d4 por el caballo. La avaricia pierde la dama.',
      ),
      arrows: [...arrows('key', 'c3a4'), ...arrows('threat', 'a1b1 c4b3 a3b4')],
      marks: [marks('weak', 'b2')[0], marks('key', 'a4')[0]],
    },
    {
      kind: 'quiz',
      fen: SC_B2_OFFER,
      before: SC_B2_OFFER_LAST,
      text: l('In the active …Bg4 line, Black’s queen can still grab b2. Why is it wrong here?', 'En la línea activa con …Ag4, la dama negra aún puede tomar b2. ¿Por qué es incorrecto aquí?'),
      options: [
        l('Bb3 cuts the queen’s road back, and Nb5 then attacks her while also eyeing c7', 'Ab3 corta el camino de regreso de la dama, y Cb5 luego la ataca mientras mira c7'),
        l('The b2 pawn is protected directly by the white queen', 'El peón de b2 está protegido directamente por la dama blanca'),
        l('Black is already checkmated after Qxb2', 'Las negras ya reciben mate tras Dxb2'),
      ],
      answer: 0,
      why: l(
        'The queen hunt is a network, not one capture. Bb3 blocks the b-file retreat; if the queen steps to a3, Nb5 attacks her and c7 at once. Active pressure does not mean eating every pawn.',
        'La caza de dama es una red, no una sola captura. Ab3 bloquea la retirada por la columna b; si la dama va a a3, Cb5 la ataca a ella y a c7 a la vez. La presión activa no significa comer todos los peones.',
      ),
      arrows: [...arrows('threat', 'b6b2 c4b3 c3b5'), ...arrows('key', 'b5c7')],
      marks: [marks('weak', 'b2')[0], marks('key', 'b3 b5')[0]],
    },
    {
      kind: 'puzzle',
      fen: SC_B2_TAKEN,
      before: SC_B2_TAKEN_LAST,
      text: l('Black grabbed b2 in the …Bg4 line. Spring the queen-hunt net exactly.', 'Las negras tomaron b2 en la línea …Ag4. Dispara exactamente la red contra la dama.'),
      moves: uci(SC_B2_TAKEN, 'Bb3 Qa3 Nb5'),
      why: l(
        'Bb3! blocks the b-file. When the queen steps to a3, Nb5 attacks her and points at c7. Even if she escapes by retreating, White has turned one greedy pawn into tempi, targets and a huge initiative.',
        '¡Ab3! bloquea la columna b. Cuando la dama va a a3, Cb5 la ataca y apunta a c7. Aunque escape retirándose, las blancas convirtieron un peón avaricioso en tiempos, objetivos y enorme iniciativa.',
      ),
      arrows: [...arrows('key', 'c4b3 c3b5'), ...arrows('threat', 'b5c7 b5a3')],
      marks: [marks('weak', 'a3')[0], marks('key', 'c7')[0]],
    },
    {
      kind: 'concept',
      fen: SC_B2_NET,
      before: SC_B2_NET_LAST,
      text: l(
        'Compare this queen with the queen on a5 in the main line. Activity means pressure with retreat squares and development behind it. A queen alone on a3 is not activity — it is a target.',
        'Compara esta dama con la dama de a5 en la línea principal. Actividad significa presión con retiradas y desarrollo detrás. Una dama sola en a3 no es actividad: es un objetivo.',
      ),
      arrows: [...arrows('threat', 'b5a3 b5c7'), ...arrows('route', 'a3e7')],
      marks: [marks('weak', 'a3')[0], marks('key', 'c7')[0]],
    },
    {
      kind: 'concept',
      fen: SC_GREEDY_CHOICE,
      before: SC_GREEDY_CHOICE_LAST,
      text: l(
        'The same anti-greed rule applies to the bishop. …Bxc2 wins a pawn but moves an already developed piece again while White still owns the centre. The punishment is immediate.',
        'La misma regla contra la avaricia se aplica al alfil. …Axc2 gana un peón, pero mueve otra vez una pieza ya desarrollada mientras las blancas aún dominan el centro. El castigo es inmediato.',
      ),
      arrows: [...arrows('threat', 'f5c2 d4d5'), ...arrows('plan', 'f8e7 e8g8')],
      marks: [marks('weak', 'c2')[0], marks('key', 'd4')[0]],
    },
    {
      kind: 'puzzle',
      fen: SC_GREEDY_TAKEN,
      before: SC_GREEDY_TAKEN_LAST,
      text: l('Black grabbed c2 with the bishop. Punish the greed through the centre before the pieces resettle.', 'Las negras tomaron c2 con el alfil. Castiga la avaricia por el centro antes de que las piezas se reorganicen.'),
      moves: uci(SC_GREEDY_TAKEN, 'd5 cxd5 Nxd5 Qd8 Rc1'),
      why: l(
        'd5! opens the centre while the bishop is off duty. After …cxd5, Nxd5 drives the queen home because Nc7+ is coming, and Rc1 turns the “won” pawn into a target. Development and central breaks beat greed.',
        '¡d5! abre el centro mientras el alfil está fuera de servicio. Tras …cxd5, Cxd5 envía a la dama a casa porque viene Cc7+, y Tc1 convierte el peón “ganado” en objetivo. El desarrollo y las rupturas centrales vencen a la avaricia.',
      ),
      arrows: [...arrows('key', 'd4d5 c3d5 a1c1'), ...arrows('threat', 'd5c7 c1c2')],
      marks: [marks('weak', 'c2')[0], marks('key', 'd5 c7')[0]],
    },
  ],
}

export const SCANDINAVIAN: Lesson[] = [SCANDINAVIAN_SETUP, SCANDINAVIAN_PLANS, SCANDINAVIAN_TRAPS]
