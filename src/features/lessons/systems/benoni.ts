import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Chessable's Modern Benoni repertoire notes, Max Illingworth's
// Modern Benoni pawn-structure article, and current theory summaries of the ...b5 and e4-e5 fights.
// All teaching text is original.

export const BENONI_INFO: SystemInfo = {
  id: 'benoni',
  side: 'b',
  family: 'vs-d4',
  name: { en: 'Modern Benoni', es: 'Benoni Moderna' },
  tagline: { en: 'Give White the wedge, then break with …b5 and dark-square pressure', es: 'Cede la cuña, rompe con …b5 y presiona las casillas negras' },
}

const D6_WEDGE = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6')
const D6_WEDGE_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6')
const B5_HOOK = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Re8 Nd2 Rb8 a5')
const B5_HOOK_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Re8 Nd2 Rb8 a5')
const REROUTE_PROMPT = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Rb8 Nd2')
const REROUTE_PROMPT_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Rb8 Nd2')
const E4_OUTPOST_PROMPT = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O O-O Re8 Nd2 a6 a4 Nbd7 h3 Rb8 Nc4')
const E4_OUTPOST_PROMPT_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O O-O Re8 Nd2 a6 a4 Nbd7 h3 Rb8 Nc4')
const SEMI_CENTER = after('d4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 Nc3 O-O e3')
const SEMI_CENTER_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 Nc3 O-O e3')
const B5_TRAP = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Bd3 O-O O-O a6 h3')
const B5_TRAP_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Bd3 O-O O-O a6 h3')
const E5_GREED = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5')
const E5_GREED_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5')
const E5_COMBO = after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5 dxe5 Nxe5')
const E5_COMBO_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5 dxe5 Nxe5')
const SEMI_B4 = after('d4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 b4')
const SEMI_B4_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 b4')

const START = after('')
const START_LAST = lastMoveOf('')
const BENONI_MAIN = 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Re8 Nd2 Rb8 a5 b5 axb6 Rxb6'
const BENONI_MAIN_NOTES = {
  1: l('Develop the knight and fight for e4 before revealing which central structure you want.', 'Desarrolla el caballo y lucha por e4 antes de revelar qué estructura central quieres.'),
  3: l('Offer the Benoni transaction. If White advances, your e-pawn will exchange itself for the c-pawn.', 'Ofrece el trato de la Benoni. Si las blancas avanzan, tu peón e se cambiará por el peón c.'),
  5: l('Challenge d4 before White can build a quiet centre behind it. This is the Benoni commitment.', 'Desafía d4 antes de que las blancas construyan un centro tranquilo detrás. Este es el compromiso Benoni.'),
  7: l('Take on d5. You accept less space, but the pawn mass a7-b7-c5 becomes your counterplay.', 'Toma en d5. Aceptas menos espacio, pero la masa a7-b7-c5 se convierte en tu contrajuego.'),
  9: l('Plant the little wedge on d6. It restrains e5 and keeps the position closed while you organise.', 'Planta la pequeña cuña en d6. Contiene e5 y mantiene la posición cerrada mientras te organizas.'),
  11: l('Prepare the fianchetto. The Benoni bishop belongs on the long diagonal, not behind passive defence.', 'Prepara el fianchetto. El alfil Benoni pertenece a la gran diagonal, no a una defensa pasiva.'),
  13: l('The bishop reaches g7. It guards the king now and will pressure the centre when the knights move.', 'El alfil llega a g7. Ahora protege al rey y presionará el centro cuando los caballos se muevan.'),
  15: l('Castle before touching the queenside. Benoni counterplay never excuses a loose king.', 'Enroca antes de tocar el flanco de dama. El contrajuego Benoni nunca excusa un rey expuesto.'),
  17: l('Play …a6 as a loaded spring. You are preparing …b5, not merely defending a square.', 'Juega …a6 como un resorte cargado. Preparas …b5, no solo defiendes una casilla.'),
  19: l('Develop the queen knight to d7. It supports e5 and keeps the queenside break alive.', 'Desarrolla el caballo de dama en d7. Apoya e5 y mantiene viva la ruptura del flanco de dama.'),
  21: l('Put the rook on e8. Even against e3, central files matter because White may later build e4-e5.', 'Coloca la torre en e8. Incluso contra e3, las columnas centrales importan porque las blancas pueden montar e4-e5.'),
  23: l('Move the rook behind the b-pawn. The break is prepared by pieces before it is played by pawns.', 'Coloca la torre detrás del peón b. La ruptura la preparan las piezas antes de que la jueguen los peones.'),
  25: l('Strike with …b5 now. White’s a5 pawn created an en-passant hook and the b-file will open.', 'Golpea con …b5 ahora. El peón a5 blanco creó un gancho al paso y la columna b se abrirá.'),
  27: l('Recapture with the rook. The pawn break has become piece activity on the open b-file.', 'Recaptura con la torre. La ruptura de peones se convirtió en actividad de piezas en la columna b abierta.'),
}
const BENONI_MAIN_THEIR_NOTES = {
  0: l('White takes the centre and invites a fixed target; your knight answer stays flexible.', 'Las blancas toman el centro e invitan a un objetivo fijo; tu respuesta de caballo sigue flexible.'),
  2: l('White gains queenside space and controls d5, but the c-pawn can become the very pawn you exchange away.', 'Las blancas ganan espacio lateral y controlan d5, pero el peón c puede ser justo el que tú cambies.'),
  4: l('White develops naturally and guards e5, but has not committed the central pawns yet.', 'Las blancas desarrollan con naturalidad y vigilan e5, pero aún no comprometen los peones centrales.'),
  6: l('White pushes the wedge to d5. It crimps your space, yet gives you a fixed chain to attack later.', 'Las blancas empujan la cuña a d5. Reduce tu espacio, pero te da una cadena fija que atacar después.'),
  8: l('White recaptures with the c-pawn. The wedge is strong, but the queenside no longer has a pawn shield.', 'Las blancas recapturan con el peón c. La cuña es fuerte, pero el flanco de dama ya no tiene escudo de peones.'),
  10: l('White develops and supports the centre, but puts a piece on the long diagonal your bishop wants.', 'Las blancas desarrollan y apoyan el centro, pero colocan una pieza en la gran diagonal que quiere tu alfil.'),
  12: l('White develops actively and watches d6, but leaves the queenside and chooses a target for your knights.', 'Las blancas desarrollan activamente y miran d6, pero dejan el flanco de dama y eligen un objetivo para tus caballos.'),
  14: l('White chooses a solid e3 shell. It is safe, but does not use the e4 square the Benoni often gives White.', 'Las blancas eligen una coraza sólida con e3. Es segura, pero no usa la casilla e4 que la Benoni suele conceder.'),
  16: l('White prepares castling and keeps the structure compact; your reply is still …a6, because the break matters more than haste.', 'Las blancas preparan el enroque y mantienen la estructura compacta; tu respuesta sigue siendo …a6, porque la ruptura importa más que la prisa.'),
  18: l('White restrains …b5 with a4. That is logical, but the pawn itself becomes a hook.', 'Las blancas contienen …b5 con a4. Es lógico, pero el propio peón se convierte en un gancho.'),
  20: l('White secures the king and connects the rooks, while the central question remains unanswered.', 'Las blancas ponen al rey a salvo y conectan torres, mientras la pregunta central sigue sin respuesta.'),
  22: l('White reroutes the knight toward c4 and e4, but spends time moving one piece twice.', 'Las blancas redirigen el caballo hacia c4 y e4, pero gastan tiempo moviendo dos veces la misma pieza.'),
  24: l('White pushes a5 to kill …b5 forever. In the Benoni, “forever” often means the break arrives with extra force.', 'Las blancas empujan a5 para matar …b5 para siempre. En la Benoni, “para siempre” suele significar que la ruptura llega con más fuerza.'),
  26: l('White takes en passant and removes the b-pawn, but surrenders the a-pawn and opens the file your rook wanted.', 'Las blancas toman al paso y eliminan el peón b, pero entregan el peón a y abren la columna que quería tu torre.'),
}
const BENONI_E4 = 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O O-O Re8 Nd2 a6 a4 Nbd7 h3 Rb8 Nc4 Ne5'
const BENONI_E4_NOTES = {
  1: l('Start with the flexible knight. The Benoni begins by fighting e4 without committing the centre.', 'Empieza con el caballo flexible. La Benoni comienza luchando por e4 sin comprometer el centro.'),
  3: l('Use …e6 to invite the wedge. You are ready to exchange it rather than suffocate behind it.', 'Usa …e6 para invitar la cuña. Estás listo para cambiarla en vez de ahogarte detrás de ella.'),
  5: l('Strike with …c5. The Benoni is a counterpunch, not a passive queue of developing moves.', 'Golpea con …c5. La Benoni es un contragolpe, no una fila pasiva de jugadas de desarrollo.'),
  7: l('Exchange on d5. The c-pawn disappears from White’s queenside and your majority starts to matter.', 'Cambia en d5. El peón c desaparece del flanco blanco y tu mayoría empieza a importar.'),
  9: l('Close the wedge with …d6. You keep e5 under control before White’s e-pawn arrives.', 'Cierra la cuña con …d6. Controlas e5 antes de que llegue el peón e blanco.'),
  11: l('Fianchetto anyway. The bishop is both the king’s shield and the future central pressure piece.', 'Fianchetta igualmente. El alfil es tanto el escudo del rey como la futura pieza de presión central.'),
  13: l('Complete the dark-square shell. White has e4 and d5; you have piece play around them.', 'Completa la coraza de casillas oscuras. Las blancas tienen e4 y d5; tú tienes juego de piezas alrededor.'),
  15: l('Castle before the centre gets sharp. In the e4 lines, timing is everything.', 'Enroca antes de que el centro se vuelva agudo. En las líneas con e4, la sincronización lo es todo.'),
  17: l('The rook belongs on e8 against e4. Pressure first, pawn storm second.', 'La torre pertenece a e8 contra e4. Primero presión, después avalancha de peones.'),
  19: l('Prepare …b5 with …a6. Even when White restrains it, the threat shapes White’s pieces.', 'Prepara …b5 con …a6. Aunque las blancas la contengan, la amenaza moldea sus piezas.'),
  21: l('Develop the knight to d7. It is heading for e5, the square your exchanged e-pawn vacated.', 'Desarrolla el caballo en d7. Se dirige a e5, la casilla que dejó libre tu peón e cambiado.'),
  23: l('Load the b-file. …Rb8 is not slow; it is the second half of the …a6 spring.', 'Carga la columna b. …Tb8 no es lenta; es la segunda mitad del resorte …a6.'),
  25: l('Jump to e5. The knight attacks c4 and turns White’s broad centre into a piece target.', 'Salta a e5. El caballo ataca c4 y convierte el amplio centro blanco en un objetivo de piezas.'),
}
const BENONI_E4_THEIR_NOTES = {
  0: l('White claims the centre and waits for your structure; the knight answer keeps every Benoni option open.', 'Las blancas reclaman el centro y esperan tu estructura; la respuesta del caballo mantiene abiertas todas las opciones Benoni.'),
  2: l('White takes queenside space with c4, but the c-pawn is exactly what your …e6 exchange can remove.', 'Las blancas toman espacio lateral con c4, pero el peón c es justo lo que tu cambio …e6 puede eliminar.'),
  4: l('White develops before committing. Your …c5 asks the central question immediately.', 'Las blancas desarrollan antes de comprometerse. Tu …c5 plantea de inmediato la pregunta central.'),
  6: l('White accepts the challenge and fixes the wedge. Space is permanent only if you never undermine it.', 'Las blancas aceptan el desafío y fijan la cuña. El espacio solo es permanente si nunca lo socavas.'),
  8: l('White recaptures and keeps the broad pawn on d5, but no longer has a c-pawn shielding the queenside.', 'Las blancas recapturan y conservan el amplio peón de d5, pero ya no tienen un peón c protegiendo el flanco.'),
  10: l('White builds the big e4-d5 centre. It is powerful, and also a pair of fixed targets.', 'Las blancas construyen el gran centro e4-d5. Es poderoso y también un par de objetivos fijos.'),
  12: l('White develops behind the centre and supports both pawns, but still needs time to coordinate.', 'Las blancas desarrollan detrás del centro y apoyan ambos peones, pero aún necesitan tiempo para coordinarse.'),
  14: l('White develops the king bishop without forcing anything. Your fianchetto shell remains intact.', 'Las blancas desarrollan el alfil de rey sin forzar nada. Tu coraza de fianchetto permanece intacta.'),
  16: l('White castles into the classical structure. Now the rook move …Re8 is the central answer.', 'Las blancas enrocan en la estructura clásica. Ahora …Te8 es la respuesta central.'),
  18: l('White reroutes the knight toward c4, trying to turn space into piece pressure.', 'Las blancas redirigen el caballo hacia c4, intentando convertir el espacio en presión de piezas.'),
  20: l('White restrains …b5 with a4. Your preparation still matters because it fixes White’s attention.', 'Las blancas contienen …b5 con a4. Tu preparación sigue importando porque fija la atención blanca.'),
  22: l('White spends h3 preventing pins and knight jumps, but does not advance the central plan.', 'Las blancas gastan h3 evitando clavadas y saltos de caballo, pero no avanzan el plan central.'),
  24: l('White occupies c4 and eyes d6. The knight is active, but it has stepped onto a square your knight attacks.', 'Las blancas ocupan c4 y miran d6. El caballo está activo, pero entró en una casilla que ataca tu caballo.'),
}
const BENONI_SEMI = 'd4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 Nc3 O-O e3 d5 Be2 Nc6 O-O a6 b3 Be7 cxd5 exd5 Bb2 Be6'
const BENONI_SEMI_NOTES = {
  1: l('Develop the knight first. Even when White sidesteps the Benoni, your opening does not need to panic.', 'Desarrolla primero el caballo. Aunque las blancas eviten la Benoni, tu apertura no necesita entrar en pánico.'),
  3: l('Keep the flexible …e6 structure. It can become a Benoni or an open centre, depending on White.', 'Mantén la estructura flexible de …e6. Puede convertirse en Benoni o en un centro abierto según las blancas.'),
  5: l('Challenge d4 with …c5. If White captures, the position changes character; your principles do not.', 'Desafía d4 con …c5. Si las blancas capturan, la posición cambia de carácter; tus principios no.'),
  7: l('Recapture with the bishop. Development with activity is the punishment for releasing the tension.', 'Recaptura con el alfil. Desarrollo con actividad es el castigo por soltar la tensión.'),
  9: l('Castle immediately. The centre may open now, so king safety becomes more important, not less.', 'Enroca de inmediato. El centro puede abrirse ahora, así que la seguridad del rey importa más, no menos.'),
  11: l('Use …d5. If White will not keep a wedge, take your share of the centre.', 'Usa …d5. Si las blancas no mantienen una cuña, toma tu parte del centro.'),
  13: l('Develop with pressure. The knight eyes d4 and e5 instead of sitting behind the pawns.', 'Desarrolla con presión. El caballo apunta a d4 y e5 en vez de quedarse detrás de los peones.'),
  15: l('Play …a6 as insurance. It stops Nb5 and keeps queenside expansion available.', 'Juega …a6 como seguro. Evita Cb5 y mantiene disponible la expansión lateral.'),
  17: l('Keep the bishop flexible on e7. You are not retreating passively; you are choosing the right diagonal.', 'Mantén flexible el alfil en e7. No retrocedes pasivamente; eliges la diagonal correcta.'),
  19: l('Recapture toward the centre. An isolated pawn is acceptable when your pieces are active.', 'Recaptura hacia el centro. Un peón aislado es aceptable cuando tus piezas están activas.'),
  21: l('Develop the last bishop with purpose. d5 is a strength only while your pieces protect and use it.', 'Desarrolla el último alfil con propósito. d5 es fuerte solo mientras tus piezas lo protejan y lo usen.'),
}
const BENONI_SEMI_THEIR_NOTES = {
  0: l('White takes the centre and waits for your reply; the knight keeps the opening flexible.', 'Las blancas toman el centro y esperan tu respuesta; el caballo mantiene flexible la apertura.'),
  2: l('White claims queenside space, but the c-pawn may become a target if the centre opens.', 'Las blancas reclaman espacio lateral, pero el peón c puede volverse objetivo si el centro se abre.'),
  4: l('White develops and watches e5, but still must decide what to do about …c5.', 'Las blancas desarrollan y vigilan e5, pero aún deben decidir qué hacer con …c5.'),
  6: l('White captures on c5 and releases the Benoni tension. That avoids the wedge, but gives you free development.', 'Las blancas capturan en c5 y sueltan la tensión Benoni. Evitan la cuña, pero te regalan desarrollo.'),
  8: l('White develops a piece and occupies a central outpost, but cannot recreate the d5 wedge.', 'Las blancas desarrollan una pieza y ocupan un puesto central, pero no pueden recrear la cuña d5.'),
  10: l('White chooses a calm e3 shell. Your answer is not passivity; it is …d5.', 'Las blancas eligen una coraza tranquila con e3. Tu respuesta no es pasividad; es …d5.'),
  12: l('White prepares castling and keeps the centre fluid, but concedes you time to develop with pressure.', 'Las blancas preparan el enroque y mantienen fluido el centro, pero te conceden tiempo para desarrollarte con presión.'),
  14: l('White castles before resolving the centre. You use the tempo for …a6 and queenside insurance.', 'Las blancas enrocan antes de resolver el centro. Usas el tiempo para …a6 y seguridad lateral.'),
  16: l('White fianchettoes the queen bishop and loosens the long diagonal; your bishop retreat keeps both sides flexible.', 'Las blancas fianchettan el alfil de dama y aflojan la gran diagonal; tu retirada de alfil mantiene ambas opciones flexibles.'),
  18: l('White finally exchanges on d5. The tension disappears and piece activity becomes the real battle.', 'Las blancas por fin cambian en d5. La tensión desaparece y la actividad de piezas se vuelve la verdadera batalla.'),
  20: l('White completes the queenside fianchetto and eyes e5, but your development is already harmonious.', 'Las blancas completan el fianchetto lateral y apuntan a e5, pero tu desarrollo ya es armonioso.'),
}

const BENONI_SETUP: Lesson = {
  id: 'benoni-setup',
  category: 'systems',
  system: 'benoni',
  level: 1,
  side: 'b',
  title: l('Build the Modern Benoni from move one', 'Construye la Benoni Moderna desde la primera jugada'),
  intro: l(
    'Do not memorise a wall of Benoni theory. Build the wedge structure by hand, then repeat it against White’s central and tension-releasing move orders.',
    'No memorices un muro de teoría Benoni. Construye la estructura de cuña con tus manos y repítela contra los órdenes centrales y liberadores de tensión de las blancas.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(BENONI_MAIN),
      before: lastMoveOf(BENONI_MAIN),
      text: l(
        'This is the Benoni identity: White owns the d5 wedge, Black owns the counterpunch. The shell is …d6, …g6, …Bg7 and castling; the plan is …a6, …Rb8 and …b5.',
        'Esta es la identidad Benoni: las blancas poseen la cuña de d5 y las negras poseen el contragolpe. La coraza es …d6, …g6, …Ag7 y enroque; el plan es …a6, …Tb8 y …b5.',
      ),
      arrows: [...arrows('plan', 'b7b5 a7a6'), ...arrows('key', 'g7b2')],
      marks: [marks('key', 'd5')[0], marks('key', 'd6')[0], marks('key', 'b5')[0]],
    },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'b', mode: 'guided', line: BENONI_MAIN, notes: BENONI_MAIN_NOTES, theirNotes: BENONI_MAIN_THEIR_NOTES, text: l('Play the full Benoni setup against the solid Bf4-e3 structure — follow the arrows and the reasons.', 'Juega toda la estructura Benoni contra la sólida formación Af4-e3: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'b', mode: 'recall', line: BENONI_MAIN, notes: BENONI_MAIN_NOTES, theirNotes: BENONI_MAIN_THEIR_NOTES, text: l('Now rebuild it from memory. Same wedge, same break, no arrows.', 'Ahora reconstrúyela de memoria. Misma cuña, misma ruptura, sin flechas.') },
    {
      kind: 'quiz',
      fen: D6_WEDGE,
      before: D6_WEDGE_LAST,
      text: l('Why does Black voluntarily accept White’s pawn wedge on d5?', '¿Por qué aceptan las negras voluntariamente la cuña blanca en d5?'),
      options: [
        l('Because Black exchanges White’s c-pawn and receives queenside counterplay', 'Porque las negras cambian el peón c blanco y reciben contrajuego en el flanco de dama'),
        l('Because the d6 pawn attacks the d5 pawn immediately', 'Porque el peón d6 ataca de inmediato el peón d5'),
        l('Because Black intends to copy White with a symmetrical centre', 'Porque las negras pretenden copiar a las blancas con un centro simétrico'),
      ],
      answer: 0,
      why: l(
        'The Benoni is a bargain. White receives central space; Black removes the c-pawn, keeps a queenside majority and uses the g7 bishop plus …b5 to attack the fixed structure.',
        'La Benoni es un trato. Las blancas reciben espacio central; las negras eliminan el peón c, conservan mayoría lateral y usan el alfil de g7 más …b5 para atacar la estructura fija.',
      ),
      arrows: [...arrows('key', 'c5d4'), ...arrows('plan', 'b7b5')],
      marks: [marks('key', 'd5')[0], marks('key', 'c5')[0]],
    },
    {
      kind: 'quiz',
      fen: B5_HOOK,
      before: B5_HOOK_LAST,
      text: l('White has just played a5 to prevent …b5 forever. Why is …b5 still correct?', 'Las blancas acaban de jugar a5 para impedir …b5 para siempre. ¿Por qué sigue siendo correcta …b5?'),
      options: [
        l('The a5 pawn is an en-passant hook, so the break opens the b-file for the rook', 'El peón a5 es un gancho al paso, así que la ruptura abre la columna b para la torre'),
        l('The b5 square is undefended, so the pawn cannot be captured', 'La casilla b5 está indefensa, así que el peón no puede ser capturado'),
        l('Black is already winning and can sacrifice pawns without a plan', 'Las negras ya están ganando y pueden sacrificar peones sin plan'),
      ],
      answer: 0,
      why: l(
        'Pawns that restrain breaks can become hooks. After axb6, …Rxb6 gives Black the open file and active piece the entire …a6/…Rb8 preparation was built for.',
        'Los peones que contienen rupturas pueden volverse ganchos. Tras axb6, …Txb6 da a las negras la columna abierta y la pieza activa para la que se preparó …a6/…Tb8.',
      ),
      arrows: [...arrows('plan', 'b7b5'), ...arrows('route', 'b8b6')],
      marks: [marks('weak', 'a5')[0], marks('key', 'b6')[0]],
    },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'b', mode: 'guided', line: BENONI_E4, notes: BENONI_E4_NOTES, theirNotes: BENONI_E4_THEIR_NOTES, text: l('White builds the broad e4 centre. Follow the arrows — pressure it before attacking with pawns.', 'Las blancas construyen el amplio centro con e4. Sigue las flechas: presiónalo antes de atacar con peones.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'b', mode: 'recall', line: BENONI_E4, notes: BENONI_E4_NOTES, theirNotes: BENONI_E4_THEIR_NOTES, text: l('Recall the e4 move order from the first move through the …Ne5 jump.', 'Recuerda el orden con e4 desde la primera jugada hasta el salto …Ce5.') },
    { kind: 'walk', fen: START,
      before: START_LAST, side: 'b', mode: 'recall', line: BENONI_SEMI, notes: BENONI_SEMI_NOTES, theirNotes: BENONI_SEMI_THEIR_NOTES, text: l('White releases the tension with dxc5. Recall how Black changes character without changing principles.', 'Las blancas sueltan la tensión con dxc5. Recuerda cómo las negras cambian de carácter sin cambiar de principios.') },
    {
      kind: 'concept',
      fen: after(BENONI_MAIN),
      before: lastMoveOf(BENONI_MAIN),
      text: l(
        'Three White choices, one Black discipline: if White keeps the wedge, undermine it; if White broadens it, pressure it; if White releases it, occupy the centre. The Benoni is a reaction system with teeth.',
        'Tres elecciones blancas, una disciplina negra: si mantienen la cuña, socávala; si la amplían, presiónala; si la sueltan, ocupa el centro. La Benoni es un sistema de reacción con dientes.',
      ),
      marks: [marks('key', 'g7')[0], marks('key', 'b6')[0], marks('key', 'd5')[0]],
      arrows: arrows('plan', 'b7b5 c5c4 f6e4'),
    },
  ],
}

export const BENONI: Lesson[] = [
  BENONI_SETUP,
  {
    id: 'benoni-plans',
    category: 'systems',
    system: 'benoni',
    level: 2,
    side: 'b',
    title: l('Benoni counterplay: breaks before beauty', 'Contrajuego Benoni: rupturas antes que belleza'),
    intro: l(
      'The Benoni does not equalise by sitting still. Learn how the …b5 lever, the knight reroutes and the fianchetto bishop turn White’s space into targets.',
      'La Benoni no iguala quedándose quieta. Aprende cómo la palanca …b5, las rutas de caballo y el alfil fianchettado convierten el espacio blanco en objetivos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: D6_WEDGE,
        before: D6_WEDGE_LAST,
        text: l(
          'The pawn structure is a bargain, not a defect. White’s d5 wedge limits you, but it is fixed; your a7, b7 and c5 pawns are the majority that will ask the questions.',
          'La estructura de peones es un trato, no un defecto. La cuña d5 te limita, pero está fija; tus peones a7, b7 y c5 son la mayoría que hará las preguntas.',
        ),
        arrows: [...arrows('key', 'd5d6'), ...arrows('plan', 'a7a6 b7b5')],
        marks: [marks('key', 'd5')[0], marks('key', 'c5')[0], marks('key', 'b5')[0]],
      },
      {
        kind: 'puzzle',
        fen: REROUTE_PROMPT,
        before: REROUTE_PROMPT_LAST,
        text: l('The f6 knight blocks your bishop and does little for …b5. Reroute it, then bring it to the square that supports the break.', 'El caballo de f6 bloquea a tu alfil y hace poco por …b5. Reubícalo y llévalo a la casilla que apoya la ruptura.'),
        moves: uci(REROUTE_PROMPT, 'Ne8 h3 Nc7'),
        why: l(
          '…Ne8-c7 is a classic Benoni manoeuvre. The long diagonal opens for the g7 bishop, while the knight supports …b5 and keeps an eye on d5.',
          '…Ce8-c7 es una maniobra clásica Benoni. La gran diagonal se abre para el alfil de g7, mientras el caballo apoya …b5 y vigila d5.',
        ),
        arrows: [...arrows('route', 'f6e8 e8c7'), ...arrows('key', 'g7b2')],
        marks: [marks('key', 'c7')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Rb8 Nd2 Ne8 h3 Nc7'),
        before: lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Rb8 Nd2 Ne8 h3 Nc7'),
        text: l(
          'Now the fianchetto is awake. The bishop sees c3 and d4, the knight supports b5, and the rook is already behind the pawn. This is how passive-looking moves become pressure.',
          'Ahora el fianchetto está despierto. El alfil ve c3 y d4, el caballo apoya b5 y la torre ya está detrás del peón. Así es como jugadas que parecen pasivas se vuelven presión.',
        ),
        arrows: [...arrows('key', 'g7c3'), ...arrows('plan', 'b7b5 c5c4')],
        marks: [marks('weak', 'c3')[0], marks('key', 'b5')[0]],
      },
      {
        kind: 'puzzle',
        fen: B5_HOOK,
        before: B5_HOOK_LAST,
        text: l('White pushed a5 and thinks the queenside is closed. Break it open and activate the rook.', 'Las blancas empujaron a5 y creen cerrado el flanco de dama. Ábrelo y activa la torre.'),
        moves: uci(B5_HOOK, 'b5 axb6 Rxb6'),
        why: l(
          '…b5! uses the en-passant hook. Black trades the b-pawn for White’s a-pawn, but the rook lands on b6 with open-file pressure and the queenside majority remains.',
          '¡…b5! usa el gancho al paso. Las negras cambian el peón b por el peón a blanco, pero la torre llega a b6 con presión de columna abierta y la mayoría lateral sigue viva.',
        ),
        arrows: [...arrows('plan', 'b7b5'), ...arrows('route', 'b8b6')],
        marks: [marks('weak', 'a5')[0], marks('key', 'b6')[0]],
      },
      {
        kind: 'concept',
        fen: after(BENONI_MAIN),
        before: lastMoveOf(BENONI_MAIN),
        text: l(
          'The break is not the end of the plan; it is the door opening. Rooks come to b6 and b8, …c4 can follow, and every white queenside piece must watch the opened file.',
          'La ruptura no es el final del plan; es la puerta que se abre. Las torres llegan a b6 y b8, puede seguir …c4 y cada pieza blanca del flanco debe vigilar la columna abierta.',
        ),
        arrows: [...arrows('route', 'b8b6 a8b8'), ...arrows('plan', 'c5c4')],
        marks: [marks('key', 'b6')[0], marks('weak', 'b2')[0]],
      },
      {
        kind: 'puzzle',
        fen: E4_OUTPOST_PROMPT,
        before: E4_OUTPOST_PROMPT_LAST,
        text: l('White’s knight just stepped to c4. Use the central square your exchanged e-pawn vacated.', 'El caballo blanco acaba de entrar en c4. Usa la casilla central que dejó libre tu peón e cambiado.'),
        moves: uci(E4_OUTPOST_PROMPT, 'Ne5'),
        why: l(
          '…Ne5! attacks the c4 knight and plants a piece inside White’s broad centre. The Benoni fights space with piece pressure before pawn contact.',
          '¡…Ce5! ataca al caballo de c4 y planta una pieza dentro del amplio centro blanco. La Benoni combate el espacio con presión de piezas antes del contacto de peones.',
        ),
        arrows: [...arrows('route', 'd7e5'), ...arrows('threat', 'e5c4')],
        marks: [marks('key', 'e5')[0], marks('weak', 'c4')[0]],
      },
      {
        kind: 'concept',
        fen: after(BENONI_E4),
        before: lastMoveOf(BENONI_E4),
        text: l(
          'Against e4, the whole army has jobs: Re8 backs the e5 jump and waits for the file to open, a6 and Rb8 keep …b5 alive. Do not let the big centre hypnotise you.',
          'Contra e4, todo el ejército tiene tareas: Te8 respalda el salto a e5 y espera a que la columna se abra, y a6 más Tb8 mantienen viva …b5. No dejes que el gran centro te hipnotice.',
        ),
        arrows: [...arrows('key', 'e8e5'), ...arrows('plan', 'b7b5')],
        marks: [marks('weak', 'e4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'puzzle',
        fen: SEMI_CENTER,
        before: SEMI_CENTER_LAST,
        text: l('White released the Benoni tension with dxc5. Stop playing for a wedge that no longer exists and claim the centre.', 'Las blancas soltaron la tensión Benoni con dxc5. Deja de jugar por una cuña que ya no existe y toma el centro.'),
        moves: uci(SEMI_CENTER, 'd5'),
        why: l(
          '…d5! is the correct change of character. When White gives up the d5 wedge, Black uses the free development and central space instead of clinging to …d6 structures.',
          '¡…d5! es el cambio correcto de carácter. Cuando las blancas abandonan la cuña d5, las negras usan el desarrollo gratis y el espacio central en vez de aferrarse a estructuras con …d6.',
        ),
        arrows: arrows('key', 'd7d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: after(BENONI_SEMI),
        before: lastMoveOf(BENONI_SEMI),
        text: l(
          'In the Semi-Benoni the plans flip: active pieces, quick castling and a central pawn replace the slow …b5 lever. The system is not one pawn structure; it is one attitude.',
          'En la Semi-Benoni los planes se invierten: piezas activas, enroque rápido y un peón central sustituyen a la lenta palanca …b5. El sistema no es una estructura; es una actitud.',
        ),
        arrows: [...arrows('key', 'c6d4 f6e4'), ...arrows('plan', 'f8e8')],
        marks: [marks('key', 'd5')[0], marks('weak', 'd4')[0]],
      },
    ],
  },
  {
    id: 'benoni-traps',
    category: 'systems',
    system: 'benoni',
    level: 3,
    side: 'b',
    title: l('Punish Benoni greed and autopilot', 'Castiga la codicia y el piloto automático'),
    intro: l(
      'Benoni positions punish routine moves. These tactics show what happens when White grabs the wrong pawn, kicks the wrong bishop or pushes e5 before the centre is ready.',
      'Las posiciones Benoni castigan las jugadas rutinarias. Estas tácticas muestran qué ocurre cuando las blancas toman el peón equivocado, expulsan el alfil equivocado o empujan e5 antes de preparar el centro.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: B5_TRAP,
        before: B5_TRAP_LAST,
        text: l(
          '…a6 is not only preparation; it is a hidden defender. When the bishop on d3 can “see” b5, White must remember that the a6 pawn is already guarding the break.',
          '…a6 no solo es preparación; es un defensor oculto. Cuando el alfil de d3 puede “ver” b5, las blancas deben recordar que el peón a6 ya protege la ruptura.',
        ),
        arrows: [...arrows('key', 'a6b5'), ...arrows('plan', 'b7b5')],
        marks: [marks('key', 'a6')[0], marks('key', 'b5')[0]],
      },
      {
        kind: 'puzzle',
        fen: B5_TRAP,
        before: B5_TRAP_LAST,
        text: l('Start the queenside storm. If White greedily takes the pawn with the bishop, collect the piece.', 'Inicia la avalancha lateral. Si las blancas toman codiciosamente el peón con el alfil, cobra la pieza.'),
        moves: uci(B5_TRAP, 'b5 Bxb5 axb5'),
        why: l(
          '…b5! is the Benoni lever. Bxb5 loses the bishop to …axb5 because the a6 pawn was the hidden defender; without the capture, Black simply gains queenside space.',
          '¡…b5! es la palanca Benoni. Axb5 pierde el alfil tras …axb5 porque el peón a6 era el defensor oculto; sin la captura, las negras simplemente ganan espacio lateral.',
        ),
        arrows: [...arrows('plan', 'b7b5'), ...arrows('key', 'a6b5')],
        marks: [marks('weak', 'd3')[0], marks('key', 'b5')[0]],
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Bd3 O-O O-O a6 h3 b5 Bxb5 axb5'),
        before: lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Bd3 O-O O-O a6 h3 b5 Bxb5 axb5'),
        text: l(
          'The tactical detail serves the strategic plan. Black has won a piece for a pawn, but even when White refuses the bait, …b5-b4 and …c4 are the follow-up waves.',
          'El detalle táctico sirve al plan estratégico. Las negras ganaron pieza por peón, pero incluso si las blancas rechazan el cebo, …b5-b4 y …c4 son las siguientes oleadas.',
        ),
        arrows: arrows('plan', 'b5b4 c5c4'),
        marks: [marks('key', 'b5')[0], marks('weak', 'c3')[0]],
      },
      {
        kind: 'concept',
        fen: E5_GREED,
        before: E5_GREED_LAST,
        text: l(
          'White’s e5 push looks like the natural Benoni breakthrough. Before development and castling, it is often just a pawn offering: d6 can capture it, and the central chain starts to fall.',
          'El avance e5 parece la ruptura natural contra la Benoni. Antes del desarrollo y del enroque, suele ser solo una ofrenda de peón: d6 puede capturarlo y la cadena central empieza a caer.',
        ),
        arrows: [...arrows('threat', 'e5d6 e5f6'), ...arrows('key', 'd6e5')],
        marks: [marks('weak', 'e5')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'puzzle',
        fen: E5_COMBO,
        before: E5_COMBO_LAST,
        text: l('White recaptured on e5 greedily. Strike the rest of the centre and liquidate into the better position.', 'Las blancas recapturaron codiciosamente en e5. Golpea el resto del centro y liquida hacia la posición mejor.'),
        moves: uci(E5_COMBO, 'Nxd5 Qxd5 Qxd5 Nxd5 Bxe5'),
        why: l(
          '…Nxd5! removes the second central pawn. If White wins the knight with the queen, the queen trade follows and …Bxe5 collects the stranded knight: the broad centre has become empty squares.',
          '¡…Cxd5! elimina el segundo peón central. Si las blancas ganan el caballo con la dama, sigue el cambio de damas y …Axe5 cobra al caballo abandonado: el amplio centro se convirtió en casillas vacías.',
        ),
        arrows: [...arrows('key', 'f6d5 g7e5'), ...arrows('threat', 'd8d5')],
        marks: [marks('weak', 'e5')[0], marks('key', 'd5')[0]],
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5 dxe5 Nxe5 Nxd5 Qxd5 Qxd5 Nxd5 Bxe5'),
        before: lastMoveOf('d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5 dxe5 Nxe5 Nxd5 Qxd5 Qxd5 Nxd5 Bxe5'),
        text: l(
          'The queens are gone, but the lesson is dynamic rather than material: Black is castled, the bishop is active on e5, and White must spend moves catching up. Premature central punches rebound.',
          'Las damas se fueron, pero la lección es dinámica más que material: las negras están enrocadas, el alfil está activo en e5 y las blancas deben gastar tiempos en ponerse al día. Los golpes centrales prematuros rebotan.',
        ),
        arrows: [...arrows('key', 'e5c3 e5d4'), ...arrows('route', 'b8c6')],
        marks: [marks('key', 'e5')[0], marks('weak', 'd5')[0]],
      },
      {
        kind: 'puzzle',
        fen: SEMI_B4,
        before: SEMI_B4_LAST,
        text: l('White tried to kick the Semi-Benoni bishop with b4 before developing. Show why the pawn is not really attacking anything.', 'Las blancas intentaron expulsar al alfil Semi-Benoni con b4 antes de desarrollar. Muestra por qué el peón realmente no ataca nada.'),
        moves: uci(SEMI_B4, 'Bxb4 Nbd2 O-O'),
        why: l(
          '…Bxb4! simply takes the overextended pawn. White can chase the bishop later, but a pawn is a pawn; Black castles and the premature queenside lunge has only created weaknesses.',
          '¡…Axb4! simplemente toma el peón sobreextendido. Las blancas pueden perseguir después al alfil, pero un peón es un peón; las negras enrocan y la avalancha prematura solo creó debilidades.',
        ),
        arrows: [...arrows('key', 'c5b4'), ...arrows('plan', 'e8g8')],
        marks: [marks('weak', 'b4')[0], marks('weak', 'c3')[0]],
      },
    ],
  },
]
