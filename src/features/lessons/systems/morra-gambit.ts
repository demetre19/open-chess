import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: József Palkovi, Morra Gambit (Caissa), especially the chapters on the
// Chicago Defence, Siberian Variation, declined lines and Classical Mainline. All text is original.

export const MORRA_GAMBIT_INFO: SystemInfo = {
  id: 'morra-gambit',
  side: 'w',
  family: 'white-e4',
  name: { en: 'Morra Gambit', es: 'Gambito Morra' },
  tagline: {
    en: 'Give a pawn for open lines — then attack before Black catches up',
    es: 'Entrega un peón por columnas abiertas, y ataca antes de que las negras completen el desarrollo',
  },
}

const START = after('')
const START_LAST = lastMoveOf('')

const MG_MAIN = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 Be3'
const MG_MAIN_NOTES = {
  0: l('Take the centre and open the game. The Morra begins from a normal Open Sicilian frame.', 'Toma el centro y abre la partida. El Morra nace de una estructura normal de Siciliana abierta.'),
  2: l('Challenge c5 immediately. You offer Black a central exchange before the defence is organised.', 'Desafía c5 de inmediato. Ofreces a las negras un cambio central antes de que organicen la defensa.'),
  4: l('Offer the c-pawn. If it is taken, you gain a lead in development and the use of the open files.', 'Ofrece el peón c. Si lo toman, ganas ventaja de desarrollo y el uso de las columnas abiertas.'),
  6: l('Recapture with the knight, not the queen. One piece joins the fight and the queen stays flexible.', 'Recaptura con el caballo, no con la dama. Una pieza entra en juego y la dama sigue flexible.'),
  8: l('Develop naturally. The knight covers e5 and prepares castling instead of grabbing material back.', 'Desarrolla con naturalidad. El caballo controla e5 y prepara el enroque en vez de recuperar material.'),
  10: l('Point the bishop at f7. This diagonal is the Morra’s permanent source of tactics.', 'Apunta el alfil a f7. Esta diagonal es la fuente permanente de táctica del Morra.'),
  12: l('Castle before launching the attack. Your rook can now come to d1 without exposing the king.', 'Enroca antes de atacar. Tu torre puede llegar a d1 sin exponer al rey.'),
  14: l('Protect e4 and connect the rooks. Qe2 is useful, but only because Black cannot punish it here.', 'Protege e4 y conecta las torres. De2 es útil, pero solo porque las negras no pueden castigarla aquí.'),
  16: l('Put the rook opposite d6. Every Morra attack begins with pressure down the d-file.', 'Coloca la torre frente a d6. Todo ataque Morra empieza con presión en la columna d.'),
  18: l('Play Be3 without fearing the pin. Palkovi prefers active piece pressure to slow preparation.', 'Juega Ae3 sin temer la clavada. Palkovi prefiere presión activa de piezas a una preparación lenta.'),
}
const MG_MAIN_THEIR_NOTES = {
  1: l('Black chooses the Sicilian, fighting d4 sideways while keeping many defences available.', 'Las negras eligen la Siciliana, combatiendo d4 de lado mientras conservan muchas defensas.'),
  3: l('Black removes your d-pawn and invites the gambit. Now the choice is whether to accept.', 'Las negras eliminan tu peón d e invitan al gambito. Ahora deciden si aceptan.'),
  5: l('Black wins a pawn but spends another move on a flank capture while your pieces wake up.', 'Las negras ganan un peón, pero gastan otra jugada en una captura lateral mientras tus piezas despiertan.'),
  7: l('Black develops and covers e5. This is the soundest way to keep the extra pawn.', 'Las negras desarrollan y controlan e5. Es la forma más sana de conservar el peón extra.'),
  9: l('Black builds the first wall on d6. It is solid, but it becomes a fixed target on the d-file.', 'Las negras construyen la primera muralla en d6. Es sólida, pero se vuelve un objetivo fijo en la columna d.'),
  11: l('Black blocks your bishop with e6. The cost is a passive light-squared bishop.', 'Las negras bloquean tu alfil con e6. El coste es un alfil de casillas claras pasivo.'),
  13: l('Black develops with tempo against e4 and prepares castling.', 'Las negras desarrollan con tempo contra e4 y preparan el enroque.'),
  15: l('Black finishes the kingside wall. If the king reaches safety, the extra pawn starts to matter.', 'Las negras completan la muralla de rey. Si el rey llega seguro, el peón extra empieza a contar.'),
  17: l('Black must stop your e5 break. Playing …e5 succeeds, but leaves d6 backward and d5 soft.', 'Las negras deben frenar tu ruptura e5. Jugar …e5 lo logra, pero deja d6 retrasado y d5 blanda.'),
}

const MG_CHICAGO = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Be7 Rd1 Ra7 Be3 Rd7 Na4'
const MG_CHICAGO_NOTES = {
  0: l('Open with e4 as usual. The move-order details begin only after Black accepts.', 'Abre con e4 como siempre. Los detalles de orden empiezan solo cuando las negras aceptan.'),
  2: l('Offer the open Sicilian exchange. You want the c-file and a fast lead in development.', 'Ofrece el cambio de la Siciliana abierta. Quieres la columna c y ventaja rápida de desarrollo.'),
  4: l('The gambit pawn is the price of time. Do not play it as a cheap trick; it is a positional investment.', 'El peón de gambito es el precio del tiempo. No es un truco barato; es una inversión posicional.'),
  6: l('Develop while recapturing. Your knight already eyes b5 and d5.', 'Desarrolla al recapturar. Tu caballo ya apunta a b5 y d5.'),
  8: l('Place the bishop on c4 before deciding where the other pieces belong.', 'Coloca el alfil en c4 antes de decidir dónde van las demás piezas.'),
  10: l('Develop the knight. Against the Chicago you must stay ready for e5, Na4 and Nb5.', 'Desarrolla el caballo. Contra el Chicago debes estar listo para e5, Ca4 y Cb5.'),
  12: l('Retreat to b3 with gain of time. Keep the bishop alive on the a2–g8 diagonal.', 'Retírate a b3 ganando tiempo. Mantén vivo al alfil en la diagonal a2–g8.'),
  14: l('Castle quickly. The Chicago leaves Black’s king in the centre, so speed matters more than routine.', 'Enroca rápido. El Chicago deja al rey negro en el centro, así que la velocidad importa más que la rutina.'),
  16: l('Centralise the queen but do not become passive. Qe2 supports e4 and clears d1 for the rook.', 'Centraliza la dama sin volverte pasivo. De2 protege e4 y libera d1 para la torre.'),
  18: l('Use the d-file before Black hides everything behind the rook lift.', 'Usa la columna d antes de que las negras escondan todo tras la maniobra de torre.'),
  20: l('Develop the last bishop with pressure. In the Chicago every tempo is part of the attack.', 'Desarrolla el último alfil con presión. En el Chicago cada tiempo forma parte del ataque.'),
  22: l('Na4 is the acid test. You attack b6 and c5, force a concession and refuse a stereotyped setup.', 'Ca4 es la prueba decisiva. Atacas b6 y c5, obligas a una concesión y rechazas la estructura estereotipada.'),
}
const MG_CHICAGO_THEIR_NOTES = {
  1: l('Black starts the Sicilian and waits to see whether your gambit appears.', 'Las negras inician la Siciliana y esperan ver si aparece tu gambito.'),
  3: l('Black exchanges your central pawn before deciding how to meet c3.', 'Las negras cambian tu peón central antes de decidir cómo responder a c3.'),
  5: l('Black accepts the pawn and chooses a flexible structure instead of immediate knight development.', 'Las negras aceptan el peón y eligen una estructura flexible en vez de desarrollar el caballo enseguida.'),
  7: l('Black first restricts your bishop with e6. This is the start of the Chicago move order.', 'Las negras primero restringen tu alfil con e6. Así empieza el orden del Chicago.'),
  9: l('Black prepares b5 and queenside expansion before touching the kingside.', 'Las negras preparan b5 y la expansión lateral antes de tocar el flanco de rey.'),
  11: l('Black drives at your bishop and weakens the queenside dark squares at the same time.', 'Las negras atacan a tu alfil y al mismo tiempo debilitan las casillas negras del flanco de dama.'),
  13: l('Black shields the centre with d6. That pawn is the point your rooks and knights must question.', 'Las negras protegen el centro con d6. Ese peón es el punto que tus torres y caballos deben interrogar.'),
  15: l('Black finally develops the queen knight, protecting d6 and preparing the rook manoeuvre.', 'Las negras por fin desarrollan el caballo de dama, protegen d6 y preparan la maniobra de torre.'),
  17: l('Black develops the bishop but often delays castling. That delay is your attacking signal.', 'Las negras desarrollan el alfil, pero suelen retrasar el enroque. Ese retraso es tu señal de ataque.'),
  19: l('The rook lift begins. …Ra7–d7 is the Chicago shield against pressure on d6.', 'Empieza la maniobra de torre. …Ta7–d7 es el escudo del Chicago contra la presión sobre d6.'),
  21: l('The rook covers d6, but it also blocks the c8 bishop and crowds Black’s queen.', 'La torre cubre d6, pero también bloquea al alfil de c8 y estorba a la dama negra.'),
}

const MG_DECLINED = 'e4 c5 d4 cxd4 c3 d6 cxd4 Nf6 Nc3 g6 Nf3 Bg7 Bc4 O-O Qe2'
const MG_DECLINED_NOTES = {
  0: l('Play e4 first. The Morra is an attacking choice inside your normal Sicilian repertoire.', 'Juega primero e4. El Morra es una elección de ataque dentro de tu repertorio normal contra la Siciliana.'),
  2: l('Challenge the c-pawn. Even when Black declines, you have forced a decision.', 'Desafía al peón c. Aunque las negras rechacen, ya les obligaste a decidir.'),
  4: l('Offer c3 anyway. A decline does not mean White must retreat.', 'Ofrece c3 igualmente. Rechazar el gambito no significa que las blancas deban retirarse.'),
  6: l('Take back the centre pawn. Against …d6 you accept a small, stable space edge.', 'Recupera el peón central. Contra …d6 aceptas una pequeña ventaja estable de espacio.'),
  8: l('Develop toward d5 and protect e4. Piece play matters more than chasing the pawn back.', 'Desarrolla hacia d5 y protege e4. El juego de piezas importa más que perseguir el peón.'),
  10: l('Complete kingside development before committing the queen.', 'Completa el desarrollo de rey antes de comprometer la dama.'),
  12: l('Use the active bishop anyway. Even without a sacrificed pawn, c4 eyes f7 and d5.', 'Usa igualmente el alfil activo. Aun sin peón sacrificado, c4 mira f7 y d5.'),
  14: l('Protect e4 before castling. If you castle carelessly, …Nxe4 can exploit the pin and fork ideas with …d5.', 'Protege e4 antes de enrocar. Si enrocas descuidado, …Cxe4 explota la clavada y las ideas de horquilla con …d5.'),
}
const MG_DECLINED_THEIR_NOTES = {
  1: l('Black plays the Sicilian but does not have to accept every pawn you offer.', 'Las negras juegan la Siciliana, pero no tienen que aceptar cada peón ofrecido.'),
  3: l('Black removes the d-pawn and waits. Your c3 offer now tests Black’s patience.', 'Las negras eliminan el peón d y esperan. Tu oferta c3 pone a prueba su paciencia.'),
  5: l('Black declines with …d6, keeping a compact centre and avoiding your open-file pressure.', 'Las negras rechazan con …d6, manteniendo un centro compacto y evitando tu presión de columnas.'),
  7: l('Black attacks e4 and develops. Your answer must defend without losing the initiative.', 'Las negras atacan e4 y desarrollan. Tu respuesta debe defender sin perder la iniciativa.'),
  9: l('Black chooses a kingside fianchetto, aiming for a solid Pirc-like shell.', 'Las negras eligen un fianchetto de rey, buscando una coraza sólida tipo Pirc.'),
  11: l('The bishop reaches the long diagonal and watches your centre.', 'El alfil llega a la gran diagonal y vigila tu centro.'),
  13: l('Black castles first. Your next task is to finish development without dropping e4.', 'Las negras enrocan primero. Tu siguiente tarea es completar el desarrollo sin perder e4.'),
}

const MG_ALAPIN = 'e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nc3 Qd8 Nf3'
const MG_ALAPIN_NOTES = {
  0: l('Start with e4. Black’s central counter does not refute the gambit.', 'Empieza con e4. El contragolpe central negro no refuta el gambito.'),
  2: l('Strike c5 first. Black cannot ignore the tension forever.', 'Golpea primero c5. Las negras no pueden ignorar la tensión eternamente.'),
  4: l('Offer the pawn again. …d5 is a principled answer, not a reason to panic.', 'Ofrece otra vez el peón. …d5 es una respuesta de principios, no un motivo de pánico.'),
  6: l('Exchange on d5. You transpose into a favourable Alapin structure rather than defending a pawn.', 'Cambia en d5. Transpones a una estructura Alapin favorable en vez de defender un peón.'),
  8: l('Recapture on d4. Black’s early queen is exposed while you keep the central pawn.', 'Recaptura en d4. La dama negra quedó expuesta mientras conservas el peón central.'),
  10: l('Attack the queen while developing. This tempo is why the transposition favours White.', 'Ataca la dama mientras desarrollas. Este tiempo explica por qué la transposición favorece a las blancas.'),
  12: l('Continue developing. You have the centre and easy piece play.', 'Sigue desarrollando. Tienes el centro y un juego de piezas fácil.'),
}
const MG_ALAPIN_THEIR_NOTES = {
  1: l('Black starts the Sicilian and keeps the central counter in reserve.', 'Las negras inician la Siciliana y guardan el contragolpe central.'),
  3: l('Black captures on d4 before striking with …d5.', 'Las negras capturan en d4 antes de golpear con …d5.'),
  5: l('Black challenges your centre immediately. Accept the transposition instead of clinging to the gambit pawn.', 'Las negras desafían tu centro de inmediato. Acepta la transposición en vez de aferrarte al peón de gambito.'),
  7: l('Black recaptures centrally, but the queen has entered the board early.', 'Las negras recapturan en el centro, pero la dama entró demasiado pronto.'),
  9: l('Black develops toward d4, yet must now spend time rescuing the queen.', 'Las negras desarrollan hacia d4, pero ahora deben gastar tiempo en salvar la dama.'),
  11: l('The queen retreats and Black loses another tempo. Your development advantage is real.', 'La dama retrocede y las negras pierden otro tiempo. Tu ventaja de desarrollo es real.'),
}

const MG_SIBERIAN = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Nf6 O-O Qc7 Nb5 Qb8 e5 a6 Nd6+ Bxd6 exd6'
const MG_SIBERIAN_NOTES = {
  0: l('Begin with e4. Against the Siberian, accurate move orders matter more than habit.', 'Empieza con e4. Contra el Siberiano, el orden exacto importa más que la costumbre.'),
  2: l('Attack the Sicilian pawn immediately.', 'Ataca de inmediato el peón siciliano.'),
  4: l('Offer the Morra pawn and ask Black to pay for it in development time.', 'Ofrece el peón Morra y exige a las negras pagarlo en tiempo de desarrollo.'),
  6: l('Recapture with the knight and prepare the standard attacking setup.', 'Recaptura con el caballo y prepara la estructura estándar de ataque.'),
  8: l('Develop the knight before committing the queen.', 'Desarrolla el caballo antes de comprometer la dama.'),
  10: l('Occupy the dangerous diagonal. The bishop makes f7 the tactical centre of the game.', 'Ocupa la diagonal peligrosa. El alfil convierte f7 en el centro táctico de la partida.'),
  12: l('Castle, but do not follow automatically with Qe2. Black’s next move is a trap warning.', 'Enroca, pero no sigas automáticamente con De2. La próxima jugada negra es una advertencia de trampa.'),
  14: l('Play Nb5! first. Chase the queen, prevent …Ng4 ideas and prepare e5 under your terms.', '¡Juega primero Cb5! Persigue a la dama, impide ideas de …Cg4 y prepara e5 bajo tus términos.'),
  16: l('Break with e5 while Black’s king is still in the centre.', 'Rompe con e5 mientras el rey negro sigue en el centro.'),
  18: l('Jump into d6 with check. Even when the knight is captured, Black loses the dark-squared defender.', 'Salta a d6 con jaque. Aunque capturen al caballo, las negras pierden al defensor de casillas negras.'),
  20: l('Recapture on d6. The advanced pawn cramps Black and keeps your compensation concrete.', 'Recaptura en d6. El peón avanzado asfixia a las negras y mantiene concreta tu compensación.'),
}
const MG_SIBERIAN_THEIR_NOTES = {
  1: l('Black chooses the Sicilian and accepts a fight over the centre.', 'Las negras eligen la Siciliana y aceptan la lucha por el centro.'),
  3: l('Black removes your central pawn, giving you the chance to offer the Morra.', 'Las negras eliminan tu peón central, dándote la oportunidad de ofrecer el Morra.'),
  5: l('Black takes the pawn and trusts the defensive wall.', 'Las negras toman el peón y confían en la muralla defensiva.'),
  7: l('Black develops and covers key central squares.', 'Las negras desarrollan y controlan casillas centrales clave.'),
  9: l('Black blunts your bishop while preparing a quick …Nf6 and …Qc7 setup.', 'Las negras frenan tu alfil mientras preparan una rápida estructura con …Cf6 y …Dc7.'),
  11: l('Black develops actively, but the knight also invites your e5 break.', 'Las negras desarrollan activamente, pero el caballo también invita a tu ruptura e5.'),
  13: l('This is the Siberian move. Black wants …Ng4 and, after careless defence, the …Nd4 tactic.', 'Esta es la jugada del Siberiano. Las negras quieren …Cg4 y, tras una defensa descuidada, la táctica …Cd4.'),
  15: l('The queen must retreat. Black’s tactical trap has cost time when met accurately.', 'La dama debe retroceder. La trampa táctica negra cuesta tiempo cuando se responde con precisión.'),
  17: l('Only …a6 seriously challenges your knight. Black is already making concessions.', 'Solo …a6 desafía seriamente a tu caballo. Las negras ya hacen concesiones.'),
  19: l('Black removes the intruder, but the dark bishop disappears and your pawn enters its place.', 'Las negras eliminan al intruso, pero el alfil de casillas negras desaparece y tu peón ocupa su lugar.'),
}

const MG_H3 = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 h3 O-O'
const CLASSICAL_END = after(MG_MAIN)
const CLASSICAL_END_LAST = lastMoveOf(MG_MAIN)
const H3_BRANCH = after(MG_H3)
const H3_BRANCH_LAST = lastMoveOf(MG_H3)
const E5_TIMING = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6')
const E5_TIMING_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6')
const PREMATURE_E5 = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 e5 e6')
const PREMATURE_E5_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 e5 e6')
const EARLY_NF6 = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6')
const EARLY_NF6_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6')
const QUEEN_CORNER = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 a6 Bc4 b5')
const QUEEN_CORNER_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 a6 Bc4 b5')
const SIBERIAN_CHOICE = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Nf6 O-O Qc7')
const SIBERIAN_CHOICE_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Nf6 O-O Qc7')
const CHICAGO_TEST = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Be7 Rd1 Ra7 Be3 Rd7')
const CHICAGO_TEST_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Be7 Rd1 Ra7 Be3 Rd7')
const CLASSICAL_BG4 = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 Be3 Bg4')
const CLASSICAL_BG4_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 Be3 Bg4')
const DECLINED_TRICK = after('e4 c5 d4 cxd4 c3 d6 cxd4 Nf6 Nc3 g6 Nf3 Bg7 Bc4 O-O O-O Nxe4 Nxe4 d5')
const DECLINED_TRICK_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 d6 cxd4 Nf6 Nc3 g6 Nf3 Bg7 Bc4 O-O O-O Nxe4 Nxe4 d5')
const CHICAGO_NB5 = after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Ra7 Be3 Rd7 Rac1 Bb7')
const CHICAGO_NB5_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Ra7 Be3 Rd7 Rac1 Bb7')
const ALAPIN_TEMPO = after('e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6')
const ALAPIN_TEMPO_LAST = lastMoveOf('e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6')

const MORRA_GAMBIT_SETUP: Lesson = {
  id: 'morra-gambit-setup',
  category: 'systems',
  system: 'morra-gambit',
  level: 1,
  side: 'w',
  title: l('Build the Morra from move one', 'Construye el Morra desde la primera jugada'),
  intro: l(
    'Do not memorise a pawn sacrifice — learn the whole machine. Play the accepted, Chicago, declined and Siberian move orders by hand.',
    'No memorices un sacrificio de peón: aprende toda la máquina. Juega con tus manos los órdenes aceptados, del Chicago, de rechazo y del Siberiano.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: CLASSICAL_END,
      before: CLASSICAL_END_LAST,
      text: l(
        'This is the Morra machine: knight c3, knight f3, bishop c4, castled king, queen e2, rook d1 and bishop e3. Black’s …e5 stopped e4-e5, but paid with weak d6 and d5 squares. Now build it yourself.',
        'Esta es la máquina del Morra: caballo c3, caballo f3, alfil c4, rey enrocado, dama e2, torre d1 y alfil e3. …e5 frenó e4-e5, pero pagó con las debilidades de d6 y d5. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('route', 'b1c3 g1f3 f1c4 c1e3'), ...arrows('plan', 'a1d1 d1d6')],
      marks: [marks('key', 'd6')[0], marks('key', 'd5')[0], marks('key', 'f7')[0]],
    },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'guided', line: MG_MAIN, notes: MG_MAIN_NOTES, theirNotes: MG_MAIN_THEIR_NOTES, text: l('Play the Classical accepted line — follow the arrows and the reasons.', 'Juega la línea clásica aceptada: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'recall', line: MG_MAIN, notes: MG_MAIN_NOTES, theirNotes: MG_MAIN_THEIR_NOTES, text: l('Now the Classical line from memory. No arrows.', 'Ahora la línea clásica de memoria. Sin flechas.') },
    {
      kind: 'quiz',
      fen: after('e4 c5 d4 cxd4'),
      before: lastMoveOf('e4 c5 d4 cxd4'),
      text: l('Why does White play 3.c3 instead of simply recapturing on d4?', '¿Por qué juegan las blancas 3.c3 en vez de recapturar simplemente en d4?'),
      options: [
        l('To buy development time and open lines with a pawn Black does not have to accept', 'Para comprar tiempo de desarrollo y abrir líneas con un peón que las negras no tienen que aceptar'),
        l('To win the c5 pawn back immediately with a queen fork on a4', 'Para recuperar enseguida el peón c5 con una horquilla de dama en a4'),
        l('To avoid every open position and reach a slow endgame', 'Para evitar toda posición abierta y llegar a un final lento'),
      ],
      answer: 0,
      why: l(
        'The Morra is an investment, not a blunder. If Black accepts, White recaptures with a piece and attacks down the c- and d-files before the extra pawn can be consolidated.',
        'El Morra es una inversión, no un error. Si las negras aceptan, las blancas recapturan con pieza y atacan por las columnas c y d antes de que el peón extra se consolide.',
      ),
      arrows: [...arrows('plan', 'c2c3 b1c3'), ...arrows('route', 'f1c4')],
      marks: marks('key', 'd4'),
    },
    {
      kind: 'quiz',
      fen: after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5'),
      before: lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5'),
      text: l('Black has just played the necessary …e5. Why does Palkovi prefer 10.Be3 to automatic preparation such as 10.h3?', 'Las negras acaban de jugar la necesaria …e5. ¿Por qué prefiere Palkovi 10.Ae3 a una preparación automática como 10.h3?'),
      options: [
        l('Be3 develops actively and keeps pressure; h3 often gives Black time to consolidate', 'Ae3 desarrolla activamente y mantiene presión; h3 suele dar tiempo a las negras para consolidarse'),
        l('Be3 wins the e5 pawn at once by pin along the d-file', 'Ae3 gana enseguida el peón e5 mediante una clavada en la columna d'),
        l('Be3 prepares an immediate bishop sacrifice on b6', 'Ae3 prepara un sacrificio inmediato de alfil en b6'),
      ],
      answer: 0,
      why: l(
        'The pin after …Bg4 is not a disaster. White can use h3, g4 and Nh4 later. Playing h3 first is safer-looking but slower, and Black often equalises after castling.',
        'La clavada tras …Ag4 no es un desastre. Las blancas pueden usar h3, g4 y Ch4 después. Jugar primero h3 parece más seguro, pero es lento y las negras suelen igualar tras enrocar.',
      ),
      arrows: [...arrows('route', 'c1e3'), ...arrows('threat', 'e3g5 f3h4')],
      marks: [marks('key', 'e3')[0], marks('key', 'd6')[0]],
    },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'guided', line: MG_CHICAGO, notes: MG_CHICAGO_NOTES, theirNotes: MG_CHICAGO_THEIR_NOTES, text: l('Black chooses the Chicago shell with …a6, …b5 and …Ra7–d7. Follow the arrows to the acid test.', 'Las negras eligen la coraza Chicago con …a6, …b5 y …Ta7–d7. Sigue las flechas hasta la prueba decisiva.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'recall', line: MG_CHICAGO, notes: MG_CHICAGO_NOTES, theirNotes: MG_CHICAGO_THEIR_NOTES, text: l('The Chicago from memory. Do not drift when the rook reaches d7.', 'El Chicago de memoria. No divagues cuando la torre llegue a d7.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'recall', line: MG_DECLINED, notes: MG_DECLINED_NOTES, theirNotes: MG_DECLINED_THEIR_NOTES, text: l('Black declines with …d6. From memory: take the centre and protect e4 before castling.', 'Las negras rechazan con …d6. De memoria: toma el centro y protege e4 antes de enrocar.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'recall', line: MG_ALAPIN, notes: MG_ALAPIN_NOTES, theirNotes: MG_ALAPIN_THEIR_NOTES, text: l('Black counterstrikes with …d5. From memory: transpose and gain time on the queen.', 'Las negras contragolpean con …d5. De memoria: transpon y gana tiempo sobre la dama.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'w', mode: 'recall', line: MG_SIBERIAN, notes: MG_SIBERIAN_NOTES, theirNotes: MG_SIBERIAN_THEIR_NOTES, text: l('The Siberian appears. From memory: answer …Qc7 with Nb5 before anything else.', 'Aparece el Siberiano. De memoria: responde a …Dc7 con Cb5 antes que cualquier otra cosa.') },
    {
      kind: 'concept',
      fen: CLASSICAL_END,
      before: CLASSICAL_END_LAST,
      text: l(
        'You have rebuilt the gambit in five directions. Accepted play uses Nc3, Nf3, Bc4, castling, Qe2 and Rd1; the Chicago demands Na4; the Siberian demands Nb5; declines become central pressure, not disappointment.',
        'Reconstruiste el gambito en cinco direcciones. El juego aceptado usa Cc3, Cf3, Ac4, enroque, De2 y Td1; el Chicago exige Ca4; el Siberiano exige Cb5; los rechazos se vuelven presión central, no decepción.',
      ),
      arrows: [...arrows('key', 'c3b5 c3a4'), ...arrows('plan', 'e4e5')],
      marks: [marks('key', 'b5')[0], marks('key', 'a4')[0], marks('key', 'd6')[0]],
    },
  ],
}

export const MORRA_GAMBIT: Lesson[] = [
  MORRA_GAMBIT_SETUP,
  {
    id: 'morra-gambit-plans',
    category: 'systems',
    system: 'morra-gambit',
    level: 2,
    side: 'w',
    title: l('Turn development into pressure', 'Convierte el desarrollo en presión'),
    intro: l(
      'The pawn is only the entrance fee. Your real plans are the d-file, timely e5 breaks, pressure on d6 and move-order-specific knight jumps.',
      'El peón es solo la entrada. Tus verdaderos planes son la columna d, rupturas e5 oportunas, presión sobre d6 y saltos de caballo según el orden de jugadas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CLASSICAL_END,
        before: CLASSICAL_END_LAST,
        text: l(
          'In the Classical structure Black has stopped e5 with …e5. Switch plans: pile up on d6, eye the d5 hole, bring the other rook to c1 and use a3–b4 when the c6 knight needs chasing.',
          'En la estructura clásica las negras frenaron e5 con …e5. Cambia de plan: acumula presión sobre d6, mira el hueco d5, lleva la otra torre a c1 y usa a3–b4 cuando haya que expulsar al caballo de c6.',
        ),
        arrows: [...arrows('plan', 'a1c1 a2a3 b2b4'), ...arrows('key', 'd1d6 f3d4')],
        marks: [marks('key', 'd6')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'quiz',
        fen: E5_TIMING,
        before: E5_TIMING_LAST,
        text: l('Black has prepared with …a6 but has not played …Nf6. Why is immediate e5 premature?', 'Las negras se prepararon con …a6, pero no jugaron …Cf6. ¿Por qué es prematura la e5 inmediata?'),
        options: [
          l('It attacks no knight yet, and …e6! blocks the pawn while Black keeps a healthy centre', 'Todavía no ataca a ningún caballo, y …e6! bloquea el peón mientras las negras conservan un centro sano'),
          l('It leaves the c4 bishop trapped behind its own pawn chain', 'Deja al alfil de c4 atrapado tras su propia cadena de peones'),
          l('It allows …b5, winning the bishop immediately', 'Permite …b5, ganando el alfil de inmediato'),
        ],
        answer: 0,
        why: l(
          'The e5 break is strongest when it gains time against a knight on f6. Without that target, …e6! simply closes the pawn in and Black can complete development with the extra pawn intact.',
          'La ruptura e5 es más fuerte cuando gana tiempo contra un caballo en f6. Sin ese objetivo, …e6! simplemente encierra al peón y las negras completan el desarrollo conservando el peón extra.',
        ),
        arrows: [...arrows('threat', 'e4e5 e7e6'), ...arrows('plan', 'e1g1')],
        marks: [marks('key', 'e5')[0], marks('key', 'f6')[0]],
      },
      {
        kind: 'concept',
        fen: PREMATURE_E5,
        before: PREMATURE_E5_LAST,
        text: l(
          'This is the warning position after premature e5 and …e6!. White’s pawn has space but no target, no support and no attack. Palkovi’s lesson is timing: play e5 once Black has committed …Nf6, or choose another developing plan.',
          'Esta es la posición de advertencia tras la prematura e5 y …e6!. El peón blanco tiene espacio, pero no objetivo, apoyo ni ataque. La lección de Palkovi es la sincronización: espera …Cf6 o elige otro plan de desarrollo.',
        ),
        arrows: arrows('key', 'e7e6'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: CLASSICAL_BG4,
        before: CLASSICAL_BG4_LAST,
        text: l('Black pins the knight after your active Be3. Use Palkovi’s direct antidote.', 'Las negras clavan al caballo tras tu activa Ae3. Usa el antídoto directo de Palkovi.'),
        moves: uci(CLASSICAL_BG4, 'h3 Bh5 g4 Bg6 Nh4'),
        why: l(
          'h3 asks the question, g4 gains space, and Nh4 exploits the bishop’s exposed position. White is not passive: the pin becomes a kingside attacking asset.',
          'h3 pregunta, g4 gana espacio y Ch4 explota la posición expuesta del alfil. Las blancas no son pasivas: la clavada se convierte en un recurso de ataque en el flanco de rey.',
        ),
        arrows: [...arrows('plan', 'h2h3 g2g4 f3h4'), ...arrows('threat', 'h4g6')],
        marks: marks('key', 'g6'),
      },
      {
        kind: 'concept',
        fen: CHICAGO_TEST,
        before: CHICAGO_TEST_LAST,
        text: l(
          'The Chicago rook has reached d7. Passive Qe2–Rd1 pressure is now blunted, so White must open the queenside or the centre. Na4 is Palkovi’s acid test: it attacks b6 and c5 while Black’s king is still home.',
          'La torre del Chicago llegó a d7. La presión pasiva De2–Td1 queda neutralizada, así que las blancas deben abrir el flanco de dama o el centro. Ca4 es la prueba decisiva de Palkovi: ataca b6 y c5 con el rey negro aún en casa.',
        ),
        arrows: [...arrows('route', 'c3a4'), ...arrows('threat', 'a4b6 a4c5')],
        marks: [marks('weak', 'b5')[0], marks('key', 'd7')[0]],
      },
      {
        kind: 'puzzle',
        fen: CHICAGO_TEST,
        before: CHICAGO_TEST_LAST,
        text: l('Start the acid test. If Black grabs the knight, use the a4–e8 diagonal immediately.', 'Inicia la prueba decisiva. Si las negras capturan el caballo, usa enseguida la diagonal a4–e8.'),
        moves: uci(CHICAGO_TEST, 'Na4 bxa4 Bxa4'),
        why: l(
          'Na4! forces a decision. After bxa4, Bxa4 points at the uncastled king and the b5 pawn structure has disappeared. The follow-up is Rac1 and e5, exploiting the rook on d7.',
          '¡Ca4! obliga a decidir. Tras bxa4, Axa4 apunta al rey no enrocado y la estructura del peón b5 desapareció. La continuación es Tac1 y e5, explotando la torre en d7.',
        ),
        arrows: [...arrows('key', 'b3a4'), ...arrows('threat', 'a4e8 a1c1 e4e5')],
        marks: [marks('key', 'a4')[0], marks('weak', 'e8')[0]],
      },
      {
        kind: 'concept',
        fen: DECLINED_TRICK,
        before: DECLINED_TRICK_LAST,
        text: l(
          'This is why the declined line uses Qe2 before castling. Careless castling allowed …Nxe4; after the recapture, …d5 forks bishop and knight. Protect the centre first, then castle.',
          'Por esto la línea de rechazo usa De2 antes de enrocar. El enroque descuidado permitió …Cxe4; tras la recaptura, …d5 hace horquilla a alfil y caballo. Protege primero el centro y luego enroca.',
        ),
        arrows: [...arrows('threat', 'd6d5 d5c4 d5e4'), ...arrows('key', 'd1e2')],
        marks: [marks('weak', 'e4')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'quiz',
        fen: ALAPIN_TEMPO,
        before: ALAPIN_TEMPO_LAST,
        text: l('Black declined with …d5 and then developed …Nc6. Why is Nc3 the right continuation?', 'Las negras rechazaron con …d5 y luego desarrollaron …Cc6. ¿Por qué Cc3 es la continuación correcta?'),
        options: [
          l('It develops while attacking the exposed queen, turning the transposition into a tempo gain', 'Desarrolla atacando la dama expuesta, convirtiendo la transposición en ganancia de tiempo'),
          l('It prepares Nb5 and an immediate check on d6', 'Prepara Cb5 y un jaque inmediato en d6'),
          l('It guards b2 so the queen can capture on a7', 'Defiende b2 para que la dama capture en a7'),
        ],
        answer: 0,
        why: l(
          'The pawn structure resembles an Alapin, but Black’s queen is already out. Nc3 forces another queen move and makes the transposition favourable.',
          'La estructura de peones recuerda a una Alapin, pero la dama negra ya salió. Cc3 obliga a otra jugada de dama y hace favorable la transposición.',
        ),
        arrows: arrows('route', 'b1c3'),
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'concept',
        fen: H3_BRANCH,
        before: H3_BRANCH_LAST,
        text: l(
          'Compare the slower 10.h3 branch: Black castles and often finds counterplay with …Be6, …Qe8–g6 or a timely pawn return. It is playable, but Palkovi’s active Be3 keeps asking questions first.',
          'Compara la rama más lenta 10.h3: las negras enrocan y suelen hallar contrajuego con …Ae6, …De8–g6 o una devolución oportuna del peón. Es jugable, pero la activa Ae3 de Palkovi sigue preguntando primero.',
        ),
        arrows: [...arrows('key', 'h2h3'), ...arrows('plan', 'c8e6 d8e8 e8g6')],
        marks: [marks('key', 'e5')[0], marks('key', 'g6')[0]],
      },
    ],
  },
  {
    id: 'morra-gambit-traps',
    category: 'systems',
    system: 'morra-gambit',
    level: 3,
    side: 'w',
    title: l('Punish Morra greed and autopilot', 'Castiga la codicia y el piloto automático'),
    intro: l(
      'The Morra’s traps are not cheap tricks: they are the tactical proof behind development, open diagonals and exact timing. Learn both how to spring them and how not to fall into Black’s.',
      'Las trampas del Morra no son trucos baratos: son la prueba táctica del desarrollo, las diagonales abiertas y la sincronización exacta. Aprende a armarlas y a no caer en las de las negras.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: QUEEN_CORNER,
        before: QUEEN_CORNER_LAST,
        text: l(
          'Black’s …b5 looks like a free tempo on the bishop, but the king still stands on e8 and f7 is soft. Palkovi’s queen-corner trap begins with a bishop sacrifice that drags the king outward.',
          'La …b5 negra parece un tiempo gratis sobre el alfil, pero el rey sigue en e8 y f7 está tierno. La trampa de la dama en la esquina de Palkovi empieza con un sacrificio de alfil que arrastra al rey hacia fuera.',
        ),
        arrows: [...arrows('threat', 'c4f7 d1d5'), ...arrows('key', 'd5a8')],
        marks: [marks('weak', 'f7')[0], marks('key', 'a8')[0]],
      },
      {
        kind: 'puzzle',
        fen: QUEEN_CORNER,
        before: QUEEN_CORNER_LAST,
        text: l('Spring the full queen-corner trap. Do not panic when the queen is surrounded on a8.', 'Arma toda la trampa de la dama en la esquina. No entres en pánico cuando la dama parezca rodeada en a8.'),
        moves: uci(QUEEN_CORNER, 'Bxf7+ Kxf7 Qd5+ e6 Qxa8 Nc6 Nf3 Qc7 Bf4 d6 Rd1 Bb7 Qxf8+ Kxf8 Bxd6+'),
        why: l(
          'Bxf7+ exposes the king, Qd5+ centralises with check and Qxa8 invades the corner. The queen is not trapped: after …Bb7, Qxf8+ sacrifices the queen to drag the king farther forward, and Bxd6+ keeps the attack decisive.',
          'Axf7+ expone al rey, Dd5+ centraliza con jaque y Dxa8 invade la esquina. La dama no está atrapada: tras …Ab7, Dxf8+ sacrifica a la dama para arrastrar al rey aún más adelante, y Axd6+ mantiene decisivo el ataque.',
        ),
        arrows: [...arrows('key', 'c4f7 d5a8 a8f8'), ...arrows('threat', 'f4d6')],
        marks: [marks('weak', 'f7')[0], marks('key', 'a8')[0], marks('key', 'd6')[0]],
      },
      {
        kind: 'quiz',
        fen: SIBERIAN_CHOICE,
        before: SIBERIAN_CHOICE_LAST,
        text: l('Black has played …Qc7, the Siberian trap signal. What must White play before the routine queen move?', 'Las negras jugaron …Dc7, la señal de la trampa Siberiana. ¿Qué deben jugar las blancas antes de la rutinaria jugada de dama?'),
        options: [
          l('Nb5 — chase the queen and stop …Ng4 before it starts', 'Cb5 — perseguir la dama y frenar …Cg4 antes de que empiece'),
          l('Qe2 — continue the universal setup without worrying', 'De2 — continuar la estructura universal sin preocuparse'),
          l('h3 — prevent …Ng4 even at the cost of a slow tempo', 'h3 — evitar …Cg4 aunque cueste un tiempo lento'),
        ],
        answer: 0,
        why: l(
          'Autopilot Qe2 allows …Ng4!, when …Nd4 can attack the queen and unleash mate threats on h2. Nb5! hits the queen first, forces …Qb8 and prepares e5 while Black is uncastled.',
          'La automática De2 permite …Cg4!, cuando …Cd4 puede atacar a la dama y liberar amenazas de mate en h2. ¡Cb5! golpea primero a la dama, obliga …Db8 y prepara e5 con las negras sin enrocar.',
        ),
        arrows: [...arrows('key', 'c3b5'), ...arrows('threat', 'f6g4 c6d4 c7h2')],
        marks: [marks('key', 'b5')[0], marks('weak', 'h2')[0]],
      },
      {
        kind: 'puzzle',
        fen: SIBERIAN_CHOICE,
        before: SIBERIAN_CHOICE_LAST,
        text: l('Refute the Siberian move order. Chase the queen, break in the centre and accept the dark-square bargain.', 'Refuta el orden del Siberiano. Persigue a la dama, rompe en el centro y acepta el trueque de casillas negras.'),
        moves: uci(SIBERIAN_CHOICE, 'Nb5 Qb8 e5 a6 Nd6+ Bxd6 exd6'),
        why: l(
          'Nb5! changes the story before …Ng4 appears. After e5, Black must spend …a6 on the knight; Nd6+ exchanges itself for the dark bishop and your pawn remains embedded on d6.',
          '¡Cb5! cambia la historia antes de que aparezca …Cg4. Tras e5, las negras deben gastar …a6 en el caballo; Cd6+ se cambia por el alfil de casillas negras y tu peón queda incrustado en d6.',
        ),
        arrows: [...arrows('key', 'c3b5 b5d6 e5d6'), ...arrows('plan', 'e4e5')],
        marks: [marks('key', 'd6')[0], marks('weak', 'e8')[0]],
      },
      {
        kind: 'puzzle',
        fen: EARLY_NF6,
        before: EARLY_NF6_LAST,
        text: l('Black played …Nf6 before preparing with …a6 or …e6. Punish the move-order mistake.', 'Las negras jugaron …Cf6 antes de prepararse con …a6 o …e6. Castiga el error de orden.'),
        moves: uci(EARLY_NF6, 'e5 Nxe5 Nxe5 dxe5 Bxf7+ Kxf7 Qxd8'),
        why: l(
          'e5! arrives with tempo because the knight is already on f6. If Black greedily grabs further material, Bxf7+ drags the king forward and Qxd8 harvests the queen — the compensation becomes decisive.',
          '¡e5! llega con tempo porque el caballo ya está en f6. Si las negras capturan codiciosamente más material, Axf7+ arrastra al rey hacia delante y Dxd8 cosecha la dama: la compensación se vuelve decisiva.',
        ),
        arrows: [...arrows('key', 'e4e5 c4f7 d1d8'), ...arrows('threat', 'f7e8')],
        marks: [marks('weak', 'f7')[0], marks('key', 'd8')[0]],
      },
      {
        kind: 'quiz',
        fen: after('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 e5'),
        before: lastMoveOf('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 e5'),
        text: l('White has just fallen for premature e5. Which black reply refutes the timing?', 'Las blancas acaban de caer en la e5 prematura. ¿Qué respuesta negra refuta la sincronización?'),
        options: [
          l('e6 — block the pawn and leave it without targets or support', 'e6 — bloquear el peón y dejarlo sin objetivos ni apoyo'),
          l('dxe5 — grab the pawn before White can protect it', 'dxe5 — capturar el peón antes de que las blancas lo protejan'),
          l('b5 — attack the bishop while ignoring the centre', 'b5 — atacar el alfil ignorando el centro'),
        ],
        answer: 0,
        why: l(
          'Because no black knight stands on f6, e5 wins no tempo. …e6! blocks it in place, after which Black can develop and pressure the advanced pawn. This is the reverse warning every Morra player must remember.',
          'Como ningún caballo negro está en f6, e5 no gana tiempo. …e6! lo bloquea en su casilla, después de lo cual las negras desarrollan y presionan el peón avanzado. Esta es la advertencia inversa que todo jugador de Morra debe recordar.',
        ),
        arrows: arrows('key', 'e7e6'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: CHICAGO_NB5,
        before: CHICAGO_NB5_LAST,
        text: l(
          'The rook-first Chicago order can be hit the other way too. With Black underdeveloped and the a6–b5 chain loose, Nb5 is a sacrifice that tears open the a4–e8 diagonal.',
          'El orden Chicago con la torre primero también puede castigarse del otro modo. Con las negras subdesarrolladas y la cadena a6–b5 floja, Cb5 es un sacrificio que rasga la diagonal a4–e8.',
        ),
        arrows: [...arrows('key', 'c3b5'), ...arrows('threat', 'a6b5 e2b5 b5e8')],
        marks: [marks('weak', 'b5')[0], marks('weak', 'e8')[0]],
      },
      {
        kind: 'puzzle',
        fen: CHICAGO_NB5,
        before: CHICAGO_NB5_LAST,
        text: l('Use the Chicago pinball sacrifice. Open the diagonal before Black can castle.', 'Usa el sacrificio pinball del Chicago. Abre la diagonal antes de que las negras enroquen.'),
        moves: uci(CHICAGO_NB5, 'Nb5 axb5 Qxb5'),
        why: l(
          'Nb5! invites axb5, after which Qxb5 lands with crushing pressure along the diagonal toward e8. Material matters less than Black’s frozen development and central king.',
          '¡Cb5! invita axb5, tras lo cual Dxb5 entra con presión aplastante por la diagonal hacia e8. El material importa menos que el desarrollo congelado y el rey central negros.',
        ),
        arrows: [...arrows('key', 'c3b5 e2b5'), ...arrows('threat', 'b5e8 b5b7')],
        marks: [marks('key', 'b5')[0], marks('weak', 'e8')[0]],
      },
    ],
  },
]
