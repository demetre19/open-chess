import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Swapnil Dhopade, Playing the Petroff (Quality Chess, primary) for every
// repertoire choice — 3...Nxe4! vs 3.d4, 3...Bb4!? vs 3.Nc3, and the modern 5.Nc3 Nxc3 main
// line against 3.Nxe5. The Stafford Gambit is rejected as a weapon, exactly as the book does.
// Text is original.

export const PETROFF_INFO: SystemInfo = {
  id: 'petroff',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'The Petroff', es: 'La Petroff' },
  tagline: { en: 'Counterattack e4, question the knight first, win the endgame', es: 'Contraataca e4, interroga primero al caballo y gana el final' },
}

const START = after('')
const START_LAST = lastMoveOf('')

const MAIN_B = 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Bf4 O-O Qd2 Nd7 O-O-O Nc5'
const MAIN_B_NOTES = {
  1: l('Mirror the centre pawn. The Petroff begins in symmetry, but you are the one who chooses the fight.', 'Refleja el peón central. La Petroff empieza en simetría, pero eres tú quien elige la batalla.'),
  3: l('Counterattack e4 instead of defending e5. This knight move is the soul of the Petroff.', 'Contraataca e4 en vez de defender e5. Esta jugada de caballo es el alma de la Petroff.'),
  5: l('Question the knight first. …d6 must come before capturing e4 — the order is the whole opening.', 'Interroga primero al caballo. …d6 debe preceder a la captura de e4: el orden es toda la apertura.'),
  7: l('Now take e4. With the white knight back on f3, the capture is safe and level.', 'Ahora toma e4. Con el caballo blanco de vuelta en f3, la captura es segura.'),
  9: l('Trade instead of retreating. The doubled c-pawns are your long-term endgame asset.', 'Cambia en vez de retirarte. Los peones doblados en c son tu ventaja de final a largo plazo.'),
  11: l('Develop the bishop to e7 and prepare short castling. Solid here is strong, not passive.', 'Desarrolla el alfil a e7 y prepara el enroque corto. Ser sólido aquí es fuerza, no pasividad.'),
  13: l('Castle short. Whatever White prepares, your king belongs on g8 in this system.', 'Enroca corto. Lo que preparen las blancas, tu rey pertenece a g8 en este sistema.'),
  15: l('Reroute the queen knight through d7. Its next jump depends on where White puts the bishop.', 'Reencamina el caballo de dama por d7. Su próximo salto depende de dónde pongan el alfil.'),
  17: l('With the bishop on f4, …Nc5 is the correct route — active, central, and hitting at White’s camp.', 'Con el alfil en f4, …Cc5 es la ruta correcta: activo, central y molestando el campo blanco.'),
}
const MAIN_B_THEIR_NOTES = {
  0: l('White claims central space with the king pawn; you answer symmetrically before counterattacking.', 'Las blancas toman espacio central con el peón de rey; respondes en simetría antes de contraatacar.'),
  2: l('White develops and attacks e5, expecting a passive defence; your …Nf6 ignores the threat.', 'Las blancas desarrollan y atacan e5 esperando una defensa pasiva; tu …Cf6 ignora la amenaza.'),
  4: l('White grabs the e5 pawn — the critical test of the Petroff. Your …d6 must question the knight at once.', 'Las blancas toman el peón e5, la prueba crítica de la Petroff. Tu …d6 debe interrogar al caballo de inmediato.'),
  6: l('The knight retreats to f3 and the e-file tension clears; only now is …Nxe4 safe for you.', 'El caballo retrocede a f3 y la tensión de la columna e se despeja; solo ahora …Cxe4 es segura.'),
  8: l('White chooses the modern main line: trade the knight, develop fast and castle long.', 'Las blancas eligen la variante principal moderna: cambiar el caballo, desarrollar rápido y enrocar largo.'),
  10: l('White accepts doubled c-pawns in exchange for speed — quick bishops, Qd2 and long castling.', 'Las blancas aceptan peones doblados en c a cambio de velocidad: alfiles rápidos, Dd2 y enroque largo.'),
  12: l('The bishop comes to f4 eyeing c7 and supporting the long castle; your knight answers with the c5 route.', 'El alfil sale a f4 mirando c7 y apoyando el enroque largo; tu caballo responde con la ruta c5.'),
  14: l('White connects the rooks and prepares queenside castling, sometimes with Bh6 ideas.', 'Las blancas conectan torres y preparan el enroque largo, a veces con ideas de Ah6.'),
  16: l('White castles long and declares the opposite-side race; your counterplay will come on the queenside with …c5.', 'Las blancas enrocan largo y declaran la carrera de flancos opuestos; tu contrajuego vendrá en el flanco de dama con …c5.'),
}

const MAIN_A = 'e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2 c5 c4 d4 Bd3 Nc6 O-O Be7'
const MAIN_A_NOTES = {
  1: l('Mirror the centre pawn and wait to see White’s third move.', 'Refleja el peón central y espera la tercera jugada blanca.'),
  3: l('Counterattack e4. Against 3.d4 you still play the Petroff, not a passive defence.', 'Contraataca e4. Contra 3.d4 sigues jugando la Petroff, no una defensa pasiva.'),
  5: l('Strike the knight into e4 before White’s centre consolidates. Dhopade’s choice — never the passive …exd4.', 'Salta a e4 antes de que el centro blanco se consolide. La elección de Dhopade, nunca el pasivo …exd4.'),
  7: l('Anchor the knight with …d5. If White captures en passant you develop with tempo.', 'Ancla el caballo con …d5. Si las blancas capturan al paso, desarrollas con tiempo.'),
  9: l('Trade the challenging knight rather than retreating. Your structure stays healthy and compact.', 'Cambia el caballo que te desafía en vez de retirarte. Tu estructura queda sana y compacta.'),
  11: l('Hit the white pawn chain with …c5! before White consolidates. This is the key move of the whole line.', 'Golpea la cadena blanca con …c5! antes de que se consoliden. Es la jugada clave de toda la línea.'),
  13: l('Push past with …d4 when White squeezes with c4. You gain space on your own terms.', 'Avanza con …d4 cuando las blancas aprietan con c4. Ganas espacio en tus propios términos.'),
  15: l('Develop the knight with central pressure. The e5 pawn is a permanent target now.', 'Desarrolla el caballo con presión central. El peón e5 ya es un objetivo permanente.'),
  17: l('Finish development. Your plans include …Bg4 or …Be6, …Qd7 and sometimes even castling long.', 'Completa el desarrollo. Tus planes incluyen …Ag4 o …Ae6, …Dd7 y a veces incluso el enroque largo.'),
}
const MAIN_A_THEIR_NOTES = {
  0: l('White claims central space with the king pawn; you answer symmetrically before counterattacking.', 'Las blancas toman espacio central con el peón de rey; respondes en simetría antes de contraatacar.'),
  2: l('White develops and attacks e5, expecting a passive defence; your …Nf6 ignores the threat.', 'Las blancas desarrollan y atacan e5 esperando una defensa pasiva; tu …Cf6 ignora la amenaza.'),
  4: l('White strikes the centre directly instead of taking on e5; the looseness allows your …Nxe4.', 'Las blancas golpean el centro directamente en vez de tomar e5; esa soltura permite tu …Cxe4.'),
  6: l('White closes the centre and keeps a space edge; your …d5 anchors the knight on e4.', 'Las blancas cierran el centro y conservan ventaja de espacio; tu …d5 ancla el caballo en e4.'),
  8: l('The knight challenges your e4 outpost without weakening anything; trading it off is the clean answer.', 'El caballo desafía tu puesto en e4 sin debilitar nada; cambiarlo es la respuesta limpia.'),
  10: l('White recaptures with the queen and keeps both bishops, but has no time to consolidate against …c5!.', 'Las blancas retoman con la dama y conservan los alfiles, pero no tienen tiempo de consolidarse contra …c5!.'),
  12: l('White squeezes with c4 and grabs space; your …d4 push takes the structure on your terms.', 'Las blancas aprietan con c4 y toman espacio; tu avance …d4 fija la estructura en tus términos.'),
  14: l('The bishop develops actively, eyeing h7 and covering e4; you simply build around it.', 'El alfil se desarrolla activo, mirando h7 y cubriendo e4; tú simplemente construyes alrededor.'),
  16: l('White castles short and finishes the shell; your …Be7 completes a solid, target-rich position.', 'Las blancas enrocan corto y completan la coraza; tu …Ae7 completa una posición sólida con objetivos.'),
}

const BRANCH_A2 = 'e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Bxd2 Be7 Bd3 c5 c3 Nc6'
const BRANCH_A2_NOTES = {
  1: l('Mirror the centre pawn.', 'Refleja el peón central.'),
  3: l('Counterattack e4 with the knight.', 'Contraataca e4 con el caballo.'),
  5: l('Strike into e4 before the centre consolidates.', 'Salta a e4 antes de que el centro se consolide.'),
  7: l('Anchor the knight with …d5.', 'Ancla el caballo con …d5.'),
  9: l('Trade the challenging knight instead of retreating.', 'Cambia el caballo que te desafía en vez de retirarte.'),
  11: l('Develop quietly. The bishop recapture is passive — you can afford the calmest development.', 'Desarrolla con calma. La recaptura de alfil es pasiva: puedes permitirte el desarrollo más tranquilo.'),
  13: l('Hit the centre with …c5 anyway. The break is the theme of every 3.d4 line, with or without the queen on d2.', 'Golpea el centro con …c5 igualmente. La ruptura es el tema de todas las líneas de 3.d4, con dama en d2 o sin ella.'),
  15: l('Develop toward the centre. The e5 pawn and the d4 square are your permanent targets.', 'Desarrolla hacia el centro. El peón e5 y la casilla d4 son tus objetivos permanentes.'),
}
const BRANCH_A2_THEIR_NOTES = {
  0: l('White claims central space with the king pawn.', 'Las blancas toman espacio central con el peón de rey.'),
  2: l('White develops and attacks e5.', 'Las blancas desarrollan y atacan e5.'),
  4: l('White strikes the centre directly with d4.', 'Las blancas golpean el centro directamente con d4.'),
  6: l('White closes the centre and keeps a space edge.', 'Las blancas cierran el centro y conservan ventaja de espacio.'),
  8: l('The knight challenges your e4 outpost.', 'El caballo desafía tu puesto en e4.'),
  10: l('White recaptures with the bishop — quieter than Qxd2 but far less testing.', 'Las blancas retoman con el alfil: más tranquilo que Dxd2 pero mucho menos exigente.'),
  12: l('The bishop aims at your kingside; hit back in the centre before White castles.', 'El alfil apunta a tu flanco de rey; contraataca en el centro antes de que enroquen.'),
  14: l('White reinforces d4 with c3; keep developing with central pressure.', 'Las blancas refuerzan d4 con c3; sigue desarrollando con presión central.'),
}

const BRANCH_B2 = 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6'
const BRANCH_B2_NOTES = {
  1: l('Mirror the centre pawn.', 'Refleja el peón central.'),
  3: l('Counterattack e4 with the knight.', 'Contraataca e4 con el caballo.'),
  5: l('Question the e5 knight first — always before taking on e4.', 'Interroga primero al caballo de e5, siempre antes de tomar en e4.'),
  7: l('Now the capture is safe. Take e4.', 'Ahora la captura es segura. Toma e4.'),
  9: l('Meet White’s classical centre with your own anchor. …d5 supports the knight and claims your share.', 'Responde al centro clásico blanco con tu propio ancla. …d5 apoya al caballo y reclama tu parte.'),
  11: l('Develop the bishop actively. It eyes the kingside while your knight stays planted on e4.', 'Desarrolla el alfil activamente. Mira el flanco de rey mientras tu caballo sigue plantado en e4.'),
  13: l('Castle into the tabiya. Both sides know this position — the plans decide it.', 'Enroca hacia el tabiya. Ambos bandos conocen esta posición: los planes la deciden.'),
  15: l('Support d5 with …c6. Solid, flexible, and ready for …Na6 or …Bf5 depending on White.', 'Apoya d5 con …c6. Sólido, flexible y listo para …Ca6 o …Af5 según jueguen las blancas.'),
}
const BRANCH_B2_THEIR_NOTES = {
  0: l('White claims central space with the king pawn.', 'Las blancas toman espacio central con el peón de rey.'),
  2: l('White develops and attacks e5.', 'Las blancas desarrollan y atacan e5.'),
  4: l('White grabs the e5 pawn — the critical test.', 'Las blancas toman el peón e5: la prueba crítica.'),
  6: l('The knight retreats and the e-file clears.', 'El caballo retrocede y la columna e se despeja.'),
  8: l('White chooses the classical main line, building a full centre instead of trading knights.', 'Las blancas eligen la variante principal clásica, construyendo un centro completo en vez de cambiar caballos.'),
  10: l('The bishop develops actively and eyes your e4 knight.', 'El alfil se desarrolla activo y mira a tu caballo de e4.'),
  12: l('White secures the king before pressing with c4.', 'Las blancas aseguran al rey antes de presionar con c4.'),
  14: l('White questions your centre with c4; …c6 is the solid answer holding everything together.', 'Las blancas cuestionan tu centro con c4; …c6 es la respuesta sólida que lo mantiene todo unido.'),
}

const BRANCH_C = 'e4 e5 Nf3 Nf6 Nc3 Bb4 Nxe5 O-O Be2 Re8 Nd3 Bxc3 dxc3 Nxe4 O-O d6'
const BRANCH_C_NOTES = {
  1: l('Mirror the centre pawn.', 'Refleja el peón central.'),
  3: l('Counterattack e4 with the knight.', 'Contraataca e4 con el caballo.'),
  5: l('Stay a Petroff player: …Bb4!? pins, prepares fast castling and avoids the Four Knights entirely.', 'Sigue siendo petroffista: …Ab4!? clava, prepara un enroque rápido y evita por completo los Cuatro Caballos.'),
  7: l('Castle at once. The e5 pawn is a loan — you will collect it back in a few moves.', 'Enroca de inmediato. El peón de e5 es un préstamo: lo recuperarás en pocas jugadas.'),
  9: l('Put the rook on the e-file. The knight on e5 is pinned to the king’s file and must retreat.', 'Coloca la torre en la columna e. El caballo de e5 está clavado contra la columna del rey y debe retroceder.'),
  11: l('Give up the bishop pair to regain the pawn. White’s queenside structure pays the price.', 'Entrega la pareja de alfiles para recuperar el peón. La estructura blanca del flanco de dama paga el precio.'),
  13: l('Collect the e4 pawn. Material is level and your structure is the healthier one.', 'Cobra el peón de e4. El material está igualado y tu estructura es la más sana.'),
  15: l('Post the d-pawn on a dark square to complement your remaining bishop. The b8 knight will come to d7.', 'Coloca el peón d en casilla negra para complementar a tu alfil. El caballo de b8 vendrá a d7.'),
}
const BRANCH_C_THEIR_NOTES = {
  0: l('White claims central space with the king pawn.', 'Las blancas toman espacio central con el peón de rey.'),
  2: l('White develops and attacks e5.', 'Las blancas desarrollan y atacan e5.'),
  4: l('White invites the Four Knights; your …Bb4 declines the invitation.', 'Las blancas invitan a los Cuatro Caballos; tu …Ab4 rechaza la invitación.'),
  6: l('White grabs the e5 pawn but cannot hold it — your pieces are already pointing at e-file.', 'Las blancas toman el peón e5 pero no pueden conservarlo: tus piezas ya apuntan a la columna e.'),
  8: l('The bishop defends and prepares castling while the knight is attacked.', 'El alfil defiende y prepara el enroque mientras el caballo está atacado.'),
  10: l('The knight drops back to d3, still eyeing your bishop; you trade on your own terms.', 'El caballo retrocede a d3, aún mirando a tu alfil; tú cambias en tus propios términos.'),
  12: l('White accepts doubled c-pawns and keeps the two bishops as compensation.', 'Las blancas aceptan peones doblados en c y conservan los dos alfiles como compensación.'),
  14: l('White castles and counts on the bishop pair; your better structure and clear squares are your answer.', 'Las blancas enrocan y confían en la pareja de alfiles; tu mejor estructura y casillas claras son tu respuesta.'),
}

const BC4 = 'e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3 f6 O-O Nc6'
const BC4_NOTES = {
  1: l('Mirror the centre pawn.', 'Refleja el peón central.'),
  3: l('Counterattack e4 with the knight.', 'Contraataca e4 con el caballo.'),
  5: l('Punish the premature bishop at once. …Nxe4! takes the centre pawn while it is there for the taking.', 'Castiga de inmediato el alfil prematuro. ¡…Cxe4! toma el peón central mientras está disponible.'),
  7: l('Accept the gambit. White buys development speed — you buy structure and material.', 'Acepta el gambito. Las blancas compran velocidad de desarrollo; tú compras estructura y material.'),
  9: l('The key move: …f6! covers e5 and kills every Ng5 idea before it is born. Never develop before securing this.', 'La jugada clave: ¡…f6! cubre e5 y mata toda idea de Cg5 antes de que nazca. Nunca desarrolles antes de asegurar esto.'),
  11: l('Only now develop. With f7 bulletproof, Black is simply better — extra central pawn, no weaknesses.', 'Solo ahora desarrolla. Con f7 blindado, las negras están simplemente mejor: peón central de más, sin debilidades.'),
}
const BC4_THEIR_NOTES = {
  0: l('White claims central space with the king pawn.', 'Las blancas toman espacio central con el peón de rey.'),
  2: l('White develops and attacks e5.', 'Las blancas desarrollan y atacan e5.'),
  4: l('The Italian-style bishop is a mistake against the Petroff — the centre pawn is the price.', 'El alfil al estilo italiano es un error contra la Petroff: el peón central es el precio.'),
  6: l('White offers the knight as a gambit, buying open lines and attacking chances against f7.', 'Las blancas ofrecen el caballo en gambito, comprando columnas abiertas y opciones contra f7.'),
  8: l('White recaptures and opens the d-file. The entire point is Ng5, hitting f7 before you consolidate.', 'Las blancas retoman y abren la columna d. Todo el punto es Cg5, golpeando f7 antes de que te consolides.'),
  10: l('White castles and lines up Re1 and Nh4-f4 ideas, but you are already consolidating.', 'Las blancas enrocan y preparan ideas de Te1 y Ch4-f4, pero tú ya te estás consolidando.'),
}

const PREMATURE = 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6'
const PREMATURE_FEN = after(PREMATURE)
const PREMATURE_LAST = lastMoveOf(PREMATURE)
const ORDER_QUIZ = after('e4 e5 Nf3 Nf6 Nxe5')
const ORDER_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nf6 Nxe5')
const NXC3_QUIZ = after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3')
const NXC3_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3')
const QE2_QUIZ = after('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2')
const QE2_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2')
const F6_QUIZ = after('e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3')
const F6_QUIZ_LAST = lastMoveOf('e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3')

const PETROFF_SETUP: Lesson = {
  id: 'petroff-setup',
  category: 'systems',
  system: 'petroff',
  level: 1,
  side: 'b',
  title: l('Build the Petroff from move one', 'Construye la Petroff desde la primera jugada'),
  intro: l(
    'The Petroff does not defend e5 — it counterattacks e4. Build the repertoire by hand: the modern main line, the 3.d4 strike and the …Bb4 answer to 3.Nc3, in the exact move orders Dhopade trusts.',
    'La Petroff no defiende e5: contraataca e4. Construye el repertorio con tus manos: la variante principal moderna, el golpe contra 3.d4 y la respuesta …Ab4 a 3.Cc3, en los órdenes exactos en los que confía Dhopade.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(MAIN_B),
      before: lastMoveOf(MAIN_B),
      text: l(
        'This is the Petroff shell against the modern main line: knights traded off, bishop on e7, king safe on g8, and your knight rerouted to c5. White has speed and the bishop pair — you have the healthier structure and the endgame. Now build it yourself.',
        'Esta es la coraza Petroff contra la variante principal moderna: caballos cambiados, alfil en e7, rey seguro en g8 y tu caballo reencaminado a c5. Las blancas tienen velocidad y la pareja de alfiles; tú tienes la estructura más sana y el final. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('plan', 'b8d7 d7c5'), ...arrows('route', 'f8e7')],
      marks: [marks('key', 'e4')[0], marks('key', 'c5')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: MAIN_B, notes: MAIN_B_NOTES, theirNotes: MAIN_B_THEIR_NOTES, text: l('Play the modern main line against 3.Nxe5 — follow the arrows and the reasons, move order first.', 'Juega la variante principal moderna contra 3.Cxe5: sigue las flechas y las razones, el orden primero.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: MAIN_B, notes: MAIN_B_NOTES, theirNotes: MAIN_B_THEIR_NOTES, text: l('Now from memory. Same moves, same timing, no arrows.', 'Ahora de memoria. Mismas jugadas, misma sincronización, sin flechas.') },
    {
      kind: 'quiz',
      fen: ORDER_QUIZ,
          before: ORDER_QUIZ_LAST,
      text: l('White just took on e5. Why must 3…d6 come before any capture on e4?', 'Las blancas acaban de tomar en e5. ¿Por qué …d6 debe preceder a cualquier captura en e4?'),
      options: [
        l('The knight must be questioned first — grabbing e4 at once runs into Qe2 with a deadly discovered check', 'Hay que interrogar al caballo primero: tomar e4 de inmediato choca con De2 y un descubierto mortal'),
        l('…d6 prepares …Be7, completing development before any pawn can be taken', '…d6 prepara …Ae7, completando el desarrollo antes de cualquier captura'),
        l('…d6 wins a tempo because the knight has no good retreat squares at all', '…d6 gana un tiempo porque el caballo no tiene ninguna casilla buena de retirada'),
      ],
      answer: 0,
      why: l(
        'The premature capture is the oldest Petroff disaster: 3…Nxe4?? 4.Qe2! attacks the knight, and careless defence walks into Nc6+, a discovered check that wins the black queen. Question the knight first, then take — …d6, Nf3, …Nxe4, always in that order.',
        'La captura prematura es el desastre más antiguo de la Petroff: 3…Cxe4?? 4.De2! ataca al caballo, y una defensa descuidada cae en Cc6+, un descubierto que gana la dama negra. Interroga primero al caballo y luego toma: …d6, Cf3, …Cxe4, siempre en ese orden.',
      ),
      arrows: [...arrows('threat', 'e5c6 e2e8'), ...arrows('key', 'd7d6')],
      marks: [marks('weak', 'e5')[0], marks('key', 'd6')[0]],
    },
    {
      kind: 'quiz',
      fen: NXC3_QUIZ,
          before: NXC3_QUIZ_LAST,
      text: l('White offers the knight trade with 5.Nc3. Why does Dhopade take with …Nxc3 instead of retreating?', 'Las blancas ofrecen el cambio con 5.Cc3. ¿Por qué toma Dhopade con …Cxc3 en vez de retirarse?'),
      options: [
        l('The trade wins a piece because the c3 knight is pinned against the white king', 'El cambio gana una pieza porque el caballo de c3 está clavado contra el rey blanco'),
        l('Retreating wastes time; trading doubles White’s c-pawns and gives Black the healthier structure for every endgame', 'Retirarse pierde tiempo; el cambio dobla los peones c de las blancas y da a las negras la estructura más sana para todo final'),
        l('It prepares an immediate …d5 break, seizing the centre before White can castle', 'Prepara una ruptura inmediata …d5, tomando el centro antes de que las blancas enroquen'),
      ],
      answer: 1,
      why: l(
        'The modern main line is a deal: White gets fast development and long castling, Black gets the doubled c-pawns as a permanent endgame asset. Fighting to keep the knight with …Nf6 or …Nc5 only helps White’s speed tell.',
        'La variante principal moderna es un trato: las blancas obtienen desarrollo rápido y enroque largo; las negras obtienen los peones c doblados como ventaja permanente de final. Luchar por conservar el caballo con …Cf6 o …Cc5 solo ayuda a que la velocidad blanca mande.',
      ),
      arrows: [...arrows('key', 'e4c3'), ...arrows('plan', 'd2c3')],
      marks: marks('weak', 'c3'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: MAIN_A, notes: MAIN_A_NOTES, theirNotes: MAIN_A_THEIR_NOTES, text: l('White strikes the centre with 3.d4. Follow the arrows — Dhopade strikes back with …Nxe4!.', 'Las blancas golpean el centro con 3.d4. Sigue las flechas: Dhopade responde con …Cxe4!.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: MAIN_A, notes: MAIN_A_NOTES, theirNotes: MAIN_A_THEIR_NOTES, text: l('The 3.d4 main line from memory: …Nxe4, …d5, trade the knights, and the …c5! hit.', 'La variante principal de 3.d4 de memoria: …Cxe4, …d5, cambio de caballos y el golpe …c5!.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: BRANCH_A2, notes: BRANCH_A2_NOTES, theirNotes: BRANCH_A2_THEIR_NOTES, text: l('White recaptures with the bishop instead. From memory: same …c5 break, calmer development.', 'Las blancas retoman con el alfil. De memoria: misma ruptura …c5, desarrollo más tranquilo.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: BRANCH_B2, notes: BRANCH_B2_NOTES, theirNotes: BRANCH_B2_THEIR_NOTES, text: l('White chooses the classical 5.d4. From memory: build the tabiya with …d5, …Bd6, castling and …c6.', 'Las blancas eligen el clásico 5.d4. De memoria: construye el tabiya con …d5, …Ad6, enroque y …c6.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: BRANCH_C, notes: BRANCH_C_NOTES, theirNotes: BRANCH_C_THEIR_NOTES, text: l('White invites the Four Knights with 3.Nc3. From memory: stay a Petroff player with …Bb4!?.', 'Las blancas invitan a los Cuatro Caballos con 3.Cc3. De memoria: sigue siendo petroffista con …Ab4!.') },
    {
      kind: 'concept',
      fen: after(MAIN_B),
          before: lastMoveOf(MAIN_B),
      text: l(
        'You have rebuilt the Petroff five ways. The constant is the move order: …Nf6 counterattacks, …d6 questions the knight first, …Nxe4 only then. Against 3.d4 you strike with …Nxe4! anyway; against 3.Nc3 you stay yourself with …Bb4!?.',
        'Has reconstruido la Petroff de cinco maneras. La constante es el orden: …Cf6 contraataca, …d6 interroga primero al caballo, …Cxe4 solo después. Contra 3.d4 golpeas igualmente con …Cxe4!; contra 3.Cc3 sigues siendo tú con …Ab4!?.',
      ),
      marks: [marks('key', 'e4')[0], marks('key', 'd6')[0], marks('key', 'c5')[0]],
      arrows: arrows('plan', 'g8f6 d7d6 f6e4'),
    },
  ],
}

export const PETROFF: Lesson[] = [
  PETROFF_SETUP,
  {
    id: 'petroff-plans',
    category: 'systems',
    system: 'petroff',
    level: 2,
    side: 'b',
    title: l('Counterplay in the Petroff structures', 'Contrajuego en las estructuras Petroff'),
    intro: l(
      'The Petroff is a counterpuncher’s opening. Learn where the knight belongs against each white setup, how the queenside offensive works, and which pawn breaks turn solid into superior.',
      'La Petroff es una apertura de contragolpe. Aprende dónde pertenece el caballo contra cada estructura blanca, cómo funciona la ofensiva de flanco de dama y qué rupturas convierten lo sólido en superior.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5'),
        text: l(
          'The counterplay diagram of the modern main line. …c5 takes the d4 square and queenside space, then …Qa5, …Rb8 and …b5 build the offensive against White’s king. White’s bishop pair looks pretty — your structure plays the longer game.',
          'El diagrama de contrajuego de la variante principal moderna. …c5 toma la casilla d4 y espacio en el flanco de dama; luego …Da5, …Tb8 y …b5 construyen la ofensiva contra el rey blanco. La pareja de alfiles luce bonita: tu estructura juega el partido largo.',
        ),
        arrows: [...arrows('plan', 'd8a5 a8b8 b7b5'), ...arrows('key', 'c7c5')],
        marks: [marks('key', 'd4')[0], marks('key', 'c5')[0]],
      },
      {
        kind: 'concept',
        fen: after(MAIN_B),
          before: lastMoveOf(MAIN_B),
        text: l(
          'The knight route depends on White’s bishop. Against Bf4 the knight jumps to c5, active and central. Against Be3 it returns to f6 instead, supporting …c5 and staying flexible. Same system, different jumps — read the bishop.',
          'La ruta del caballo depende del alfil blanco. Contra Af4 el caballo salta a c5, activo y central. Contra Ae3 vuelve a f6, apoyando …c5 y manteniendo flexibilidad. Mismo sistema, saltos distintos: lee el alfil.',
        ),
        arrows: [...arrows('route', 'b8d7 d7c5'), ...arrows('plan', 'c7c5')],
        marks: [marks('key', 'c5')[0], marks('key', 'f4')[0]],
      },
      {
        kind: 'quiz',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5'),
        text: l('White castled long. What is Black’s main counterplay plan in this structure?', 'Las blancas enrocaron largo. ¿Cuál es el plan principal de contrajuego de las negras en esta estructura?'),
        options: [
          l('A kingside pawn storm with …f5 and …g5, attacking the white king directly', 'Una avalancha de rey con …f5 y …g5, atacando directamente al rey blanco'),
          l('Queenside expansion with …Qa5, …Rb8 and …b5 — the white king lives there', 'Expansión de flanco de dama con …Da5, …Tb8 y …b5: el rey blanco vive ahí'),
          l('An immediate …d5 break, blowing open the centre before White develops', 'Una ruptura inmediata …d5, abriendo el centro antes de que las blancas desarrollen'),
        ],
        answer: 1,
        why: l(
          'Opposite-side castling means attacking where the enemy king lives. …c5 already controls d4; the queen slides to a5, the rook backs the b-pawn, and …b5-b4 arrives fast. The same idea punishes loose moves like Bxb5 with …Be6 and …Bxa2 ideas.',
          'El enroque en flancos opuestos significa atacar donde vive el rey enemigo. …c5 ya controla d4; la dama llega a a5, la torre apoya al peón b y …b5-b4 llega rápido. La misma idea castiga jugadas codiciosas como Axb5 con …Ae6 e ideas de …Axa2.',
        ),
        arrows: [...arrows('plan', 'd8a5 b7b5 a8b8'), ...arrows('threat', 'c8e6')],
        marks: [marks('key', 'b5')[0], marks('weak', 'a2')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5 Kb1'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5 Kb1'),
        text: l(
          'Kb1 looks like a useful waiting move, but it is the signal: …b5! hits immediately. If White takes the pawn, …Be6 threatens …Bxa2+ and the rook lift …Rb8 keeps the attack rolling. Development speed beats material here.',
          'Cb1 parece una jugada útil de espera, pero es la señal: ¡…b5! golpea de inmediato. Si las blancas toman el peón, …Ae6 amenaza …Axa2+ y la torre entra por …Tb8 manteniendo el ataque. La velocidad de desarrollo vence al material aquí.',
        ),
        arrows: [...arrows('plan', 'b7b5'), ...arrows('threat', 'c8e6 e6a2')],
        marks: [marks('key', 'b5')[0], marks('weak', 'a2')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5 Kb1'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5 Kb1'),
        text: l('Start the queenside offensive, then bring the rook behind the pawn.', 'Inicia la ofensiva de flanco de dama y luego lleva la torre detrás del peón.'),
        moves: uci(after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O Nf6 Bd3 c5 Kb1'), 'b5 Rhe1 Rb8'),
        why: l(
          '…b5! is the Dhopade strike — the exact answer to Kb1. After …Rb8 the b-file is a highway, …b4 is coming, and White must already think about defence instead of the planned kingside attack.',
          '¡…b5! es el golpe de Dhopade: la respuesta exacta a Cb1. Tras …Tb8 la columna b es una autopista, viene …b4, y las blancas ya deben pensar en defenderse en vez de su ataque planeado.',
        ),
        arrows: [...arrows('plan', 'b5b4 b8b2'), ...arrows('key', 'a8b8')],
        marks: [marks('key', 'b5')[0], marks('weak', 'b2')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2 c5'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2 c5'),
        text: l(
          'Against 3.d4 the …c5! hit defines Black’s play. If White squeezes with c4 you push …d4 and take space; then …h6, …Be6 or …Bg4, …Qd7 and sometimes even castling long with …g5 — the Petroff can attack too.',
          'Contra 3.d4 el golpe …c5! define el juego negro. Si las blancas aprietan con c4, avanzas …d4 y tomas espacio; luego …h6, …Ae6 o …Ag4, …Dd7 y a veces incluso el enroque largo con …g5: la Petroff también ataca.',
        ),
        arrows: [...arrows('key', 'c7c5'), ...arrows('plan', 'c5d4 c8g4 d8d7')],
        marks: [marks('key', 'c5')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 O-O Be7'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 dxe5 Nc5 O-O Be7'),
        text: l(
          'When White keeps the bishop with Bd3 and closes with dxe5, the knight lands on c5 with tempo. Stay solid, trade it for the d3 bishop when offered — then the timely …f6 break opens the position exactly when your pieces are ready.',
          'Cuando las blancas conservan el alfil con Ad3 y cierran con dxe5, el caballo llega a c5 con tempo. Mantente sólido, cámbialo por el alfil de d3 cuando se ofrezca; entonces la ruptura …f6, a tiempo, abre la posición justo cuando tus piezas están listas.',
        ),
        arrows: [...arrows('route', 'e4c5'), ...arrows('plan', 'f7f6')],
        marks: [marks('key', 'c5')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6 Qc2'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6 Qc2'),
        text: l('White pressures your e4 knight with Qc2. Dhopade plays 9…Na6!, ignoring it. Why is the pawn sacrifice sound?', 'Las blancas presionan tu caballo de e4 con Dc2. Dhopade juega 9…Ca6!, ignorándola. ¿Por qué es sano el sacrificio de peón?'),
        options: [
          l('The a6 knight will capture on c4, so White can never actually take on e4', 'El caballo de a6 capturará en c4, así que las blancas nunca pueden tomar realmente en e4'),
          l('Rapid development beats the pawn: after Bxe4 dxe4 Qxe4, Black hits back with …Re8 and …Nb4, regaining the pawn with the initiative', 'El desarrollo rápido vale más que el peón: tras Axe4 dxe4 Dxe4, las negras responden con …Te8 y …Cb4, recuperando el peón con la iniciativa'),
          l('The knight is actually immune because capturing it loses the c4 pawn', 'El caballo es en realidad inmune porque capturarlo pierde el peón c4'),
        ],
        answer: 1,
        why: l(
          'White’s queen ends up exposed on the e-file: …Re8 gains a tempo, …Nb4 hits it again, and Black’s active pieces more than compensate the pawn. Memorize the idea — greedy acceptance is exactly what the Petroff punishes.',
          'La dama blanca queda expuesta en la columna e: …Te8 gana un tiempo, …Cb4 la golpea otra vez, y las piezas activas negras compensan con creces el peón. Memoriza la idea: la aceptación codiciosa es exactamente lo que la Petroff castiga.',
        ),
        arrows: [...arrows('key', 'b8a6'), ...arrows('threat', 'a6b4 f8e8')],
        marks: [marks('key', 'e4')[0], marks('key', 'b4')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7'),
        text: l(
          'The Cochrane Gambit: White gives a knight for two pawns and your king’s walk. Take it seriously but not fearfully — meet both 5.d4 and 5.Nc3 with …c5!, preventing the dream centre of pawns on d4, e4 and f4. The material tells later.',
          'El gambito Cochrane: las blancas dan un caballo por dos peones y el paseo de tu rey. Tómalo en serio pero sin miedo: responde tanto a 5.d4 como a 5.Cc3 con …c5!, impidiendo el centro soñado de peones en d4, e4 y f4. El material pesará después.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'e4e5 d2d4')],
        marks: [marks('key', 'c5')[0], marks('weak', 'f7')[0]],
      },
    ],
  },
  {
    id: 'petroff-traps',
    category: 'systems',
    system: 'petroff',
    level: 3,
    side: 'b',
    title: l('Petroff traps and punishments', 'Trampas y castigos de la Petroff'),
    intro: l(
      'The Petroff punishes greed and bad move orders — on both sides. Learn why the premature capture loses, how to smash the 3.Bc4 gambit, and the discovered check you must never walk into.',
      'La Petroff castiga la codicia y los malos órdenes, en ambos bandos. Aprende por qué la captura prematura pierde, cómo destrozar el gambito 3.Ac4 y el descubierto en el que nunca debes caer.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ORDER_QUIZ,
          before: ORDER_QUIZ_LAST,
        text: l(
          'The oldest Petroff warning. If you grab e4 before questioning the knight — 3…Nxe4?? — White plays 4.Qe2!, attacking your knight while the e-file is a loaded gun. The careless retreat …Nf6?? loses the queen to a discovered check. Never learn this the hard way.',
          'La advertencia más antigua de la Petroff. Si tomas e4 antes de interrogar al caballo — 3…Cxe4?? — las blancas juegan 4.De2!, atacando tu caballo mientras la columna e es un arma cargada. La retirada descuidada …Cf6?? pierde la dama por un descubierto. Nunca lo aprendas por las malas.',
        ),
        arrows: [...arrows('threat', 'd1e2'), ...arrows('key', 'd7d6')],
        marks: [marks('key', 'd6')[0], marks('weak', 'e4')[0]],
      },
      {
        kind: 'quiz',
        fen: QE2_QUIZ,
          before: QE2_QUIZ_LAST,
        text: l('Black grabbed e4 too early and White played Qe2. What happens after the careless 4…Nf6??', 'Las negras tomaron e4 demasiado pronto y las blancas jugaron De2. ¿Qué ocurre tras la descuidada 4…Cf6??'),
        options: [
          l('White wins a pawn after Qxe4, but Black keeps a playable position', 'Las blancas ganan un peón tras Dxe4, pero las negras conservan una posición jugable'),
          l('Nothing — the knight is simply back and the position is level again', 'Nada: el caballo simplemente volvió y la posición está igualada'),
          l('Nc6+ — a discovered check from the white queen while the knight attacks d8: the black queen is lost', 'Cc6+: un descubierto de la dama blanca mientras el caballo ataca d8: la dama negra está perdida'),
        ],
        answer: 2,
        why: l(
          'Once both knights leave the e-file, the white queen on e2 sees the black king on e8 — check. The knight landing on c6 simultaneously attacks the queen on d8, and no blockade saves her. This is why …d6 always comes first.',
          'Cuando ambos caballos dejan la columna e, la dama blanca en e2 ve al rey negro en e8: jaque. El caballo que aterriza en c6 ataca a la vez la dama en d8, y ningún bloqueo la salva. Por eso …d6 siempre va primero.',
        ),
        arrows: [...arrows('threat', 'e5c6 e2e8'), ...arrows('key', 'c6d8')],
        marks: [marks('weak', 'd8')[0], marks('key', 'c6')[0]],
      },
      {
        kind: 'puzzle',
        fen: PREMATURE_FEN,
          before: PREMATURE_LAST,
        text: l('Play the punishment yourself, so you never walk into it. Black just retreated …Nf6?? — strike.', 'Ejecuta tú mismo el castigo, para no caer jamás en él. Las negras acaban de retirarse con …Cf6??: golpea.'),
        moves: uci(PREMATURE_FEN, 'Nc6+ Be7 Nxd8'),
        why: l(
          'Nc6+! is a discovered check — the white queen fires down the e-file while the knight attacks the queen on d8. Blocking with …Be7 changes nothing: the knight takes the queen, and even the king’s recapture leaves White a piece for a queen ahead. Remember the mechanism; fear it as Black.',
          '¡Cc6+! es un descubierto: la dama blanca dispara por la columna e mientras el caballo ataca a la dama en d8. Bloquear con …Ae7 no cambia nada: el caballo se come la dama, y ni siquiera la recaptura del rey salva el desastre. Recuerda el mecanismo; teme esto como negras.',
        ),
        arrows: [...arrows('key', 'e5c6'), ...arrows('threat', 'c6d8')],
        marks: [marks('weak', 'd8')[0], marks('key', 'c6')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 Bc4 Nxe4'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Bc4 Nxe4'),
        text: l(
          'When White copies the Italian with 3.Bc4?!, thank them and take the centre pawn. The gambit 4.Nc3 Nxc3 5.dxc3 is the only challenging try — and Dhopade’s answer is one precise key move.',
          'Cuando las blancas copian la italiana con 3.Ac4?!, da las gracias y toma el peón central. El gambito 4.Cc3 Cxc3 5.dxc3 es el único intento exigente, y la respuesta de Dhopade es una única jugada clave precisa.',
        ),
        arrows: [...arrows('key', 'f6e4'), ...arrows('threat', 'f3g5')],
        marks: [marks('key', 'e4')[0], marks('weak', 'f7')[0]],
      },
      {
        kind: 'quiz',
        fen: F6_QUIZ,
          before: F6_QUIZ_LAST,
        text: l('White has opened the d-file and aims at f7. Why must 5…f6! come before any developing move?', 'Las blancas abrieron la columna d y apuntan a f7. ¿Por qué …f6! debe preceder a cualquier desarrollo?'),
        options: [
          l('Because …f6 attacks the e4 square and prepares a later …d5 break in the centre', 'Porque …f6 ataca la casilla e4 y prepara una ruptura posterior …d5 en el centro'),
          l('Because 5…d6?? or 5…Nc6?? allow Ng5 with a disaster on f7 — …f6 covers e5 and kills the idea at birth', 'Porque 5…d6?? o 5…Cc6?? permiten Cg5 con un desastre en f7: …f6 cubre e5 y mata la idea al nacer'),
          l('Because the f-pawn must vacate f7 for the king, which castles by hand later', 'Porque el peón f debe liberar f7 para el rey, que enrocará a mano después'),
        ],
        answer: 1,
        why: l(
          'The whole gambit is aimed at f7. Developing first walks straight into Ng5, when the f7 point collapses. …f6! keeps the e5 pawn defended, closes the knight’s route to g5, and only then does Black develop — simply a pawn up.',
          'Todo el gambito apunta a f7. Desarrollar primero cae directo en Cg5, cuando el punto f7 colapsa. ¡…f6! mantiene defendido el peón e5, cierra la ruta del caballo a g5, y solo entonces las negras desarrollan: simplemente un peón arriba.',
        ),
        arrows: [...arrows('key', 'f7f6'), ...arrows('threat', 'f3g5 g5f7')],
        marks: [marks('weak', 'f7')[0], marks('key', 'f6')[0]],
      },
      {
        kind: 'puzzle',
        fen: F6_QUIZ,
          before: F6_QUIZ_LAST,
        text: l('Play the exact punishment: secure f7 first, then develop.', 'Ejecuta el castigo exacto: asegura f7 primero y luego desarrolla.'),
        moves: uci(F6_QUIZ, 'f6 O-O Nc6'),
        why: l(
          '…f6! is the key move of the whole line. With e5 covered and Ng5 impossible, …Nc6 develops safely — Black keeps the extra central pawn and a clear advantage in every variation.',
          '¡…f6! es la jugada clave de toda la línea. Con e5 cubierta y Cg5 imposible, …Cc6 desarrolla con seguridad: las negras conservan el peón central de más y ventaja clara en todas las variantes.',
        ),
        arrows: [...arrows('key', 'f7f6'), ...arrows('route', 'b8c6')],
        marks: [marks('key', 'f6')[0], marks('key', 'e5')[0]],
      },
      { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: BC4, notes: BC4_NOTES, theirNotes: BC4_THEIR_NOTES, text: l('The full punishment from memory: take the pawn, accept the gambit, and play the key …f6! before developing.', 'El castigo completo de memoria: toma el peón, acepta el gambito y juega la clave …f6! antes de desarrollar.') },
      {
        kind: 'puzzle',
        fen: after('e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5 d6 Nxf7'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5 d6 Nxf7'),
        text: l('White grabbed on f7 with the knight — greedy and premature. Refute it at once.', 'Las blancas tomaron en f7 con el caballo: codicioso y prematuro. Refútalo de inmediato.'),
        moves: uci(after('e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5 d6 Nxf7'), 'Qe7 Qe2 Qxf7'),
        why: l(
          '…Qe7! is check and an attack on the knight at the same time — the open e-file is the point. White must answer the check, and then the knight on f7 simply falls. Greed on f7 loses on the spot.',
          '¡…De7! es jaque y ataque al caballo al mismo tiempo: la columna e abierta es la clave. Las blancas deben responder al jaque y entonces el caballo de f7 simplemente cae. La codicia en f7 pierde al instante.',
        ),
        arrows: [...arrows('key', 'd8e7'), ...arrows('threat', 'e7f7 e7e1')],
        marks: [marks('weak', 'f7')[0], marks('key', 'e7')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bd3'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bd3'),
        text: l('The bishop attacks your e4 knight and blocks its own d-pawn. Answer with Dhopade’s bold strike.', 'El alfil ataca tu caballo de e4 y bloquea su propio peón d. Responde con el golpe audaz de Dhopade.'),
        moves: uci(after('e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bd3'), 'd5 O-O Be7'),
        why: l(
          '…d5! boldly keeps the knight on e4 — the pawn defends it. White’s plan of c3, Bc2 and d4 takes far too long, and after …Be7 you are the one dictating play. Dhopade prefers this strike where others only retreat.',
          '¡…d5! mantiene audazmente al caballo en e4: el peón lo defiende. El plan blanco de c3, Ac2 y d4 tarda demasiado, y tras …Ae7 eres tú quien dirige el juego. Dhopade prefiere este golpe donde otros solo retroceden.',
        ),
        arrows: [...arrows('key', 'd7d5'), ...arrows('route', 'f8e7')],
        marks: [marks('key', 'd5')[0], marks('key', 'e4')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 e5 Nf3 Nf6 Nxe5 Nc6'),
          before: lastMoveOf('e4 e5 Nf3 Nf6 Nxe5 Nc6'),
        text: l(
          'You may know this as the Stafford Gambit — a trappy internet weapon. It is objectively unsound, and Dhopade’s repertoire never touches it: White refutes it with accurate, quiet moves. The sound Petroff answer here is always 3…d6. Traps are for your opponents to fall into, not for you to depend on.',
          'Quizá conozcas esto como el gambito Stafford, un arma tramposa de internet. Es objetivamente insaludable y el repertorio de Dhopade jamás lo toca: las blancas lo refutan con jugadas precisas y tranquilas. La respuesta sana de la Petroff aquí es siempre 3…d6. Las trampas son para que caigan tus rivales, no para depender de ellas.',
        ),
        arrows: [...arrows('key', 'd7d6'), ...arrows('threat', 'c6e5')],
        marks: [marks('key', 'd6')[0], marks('weak', 'c6')[0]],
      },
    ],
  },
]
