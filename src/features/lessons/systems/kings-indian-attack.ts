import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Fischer-Myagmarsuren, Sousse 1967; standard French KIA move orders;
// ChessDoctrine's KIA trap and move-order survey. All teaching text is original.

export const KINGS_INDIAN_ATTACK_INFO: SystemInfo = {
  id: 'kings-indian-attack',
  side: 'w',
  family: 'white-e4',
  name: { en: 'King\'s Indian Attack', es: 'Ataque Indio de Rey' },
  tagline: { en: 'Build the shell, choose e5 or d4, attack the king', es: 'Construye la coraza, elige e5 o d4 y ataca al rey' },
}

const KIA_MAIN = 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 g6 g3 Bg7 Bg2 O-O O-O'
const KIA_C5 = `${KIA_MAIN} c5 c3 Nc6 e5`
const KIA_DXE4_BRANCH = 'e4 e6 d3 d5 Nd2 dxe4 dxe4'
const KIA_DXE4 = `${KIA_DXE4_BRANCH} Nf6 Ngf3 Be7 g3 O-O Bg2 c5 O-O Nc6 c3`
const KIA_PIRC_BRANCH = 'e4 g6 d3 Bg7 Nd2 d6 Ngf3 Nf6 g3 O-O Bg2 c5'
const KIA_PIRC = 'e4 g6 d4 Bg7 Nc3 d6 Nf3 Nf6 g3 O-O Bg2 c5 O-O Nc6 d5'
const KIA_BRANCH_DXE4 = `${KIA_MAIN} dxe4 dxe4 c5 e5`
const KIA_BRANCH_DXE4_Q = `${KIA_MAIN} dxe4 dxe4 c5`
const KIA_ATTACK_PREFIX = `${KIA_C5} Nd7 Re1 b5 Nf1 b4`
const KIA_ATTACK = `${KIA_ATTACK_PREFIX} h4 a5 Bf4 a4 N1h2 Ba6`
const KIA_D4 = 'e4 g6 d3 Bg7 Nd2 d6 Ngf3 Nf6 g3 O-O Bg2 c5 O-O Nc6 c3 b5 d4'
const KIA_D4_QUESTION = 'e4 g6 d3 Bg7 Nd2 d6 Ngf3 Nf6 g3 O-O Bg2 c5 O-O Nc6 c3 b5'
const KIA_NH4F5_SETUP = 'e4 c6 d3 d5 Nd2 Nf6 Ngf3 Bg4 g3 Nbd7 Bg2 e5 O-O Bd6 h3 Bh5 Qe1 O-O'
const KIA_NH4F5 = `${KIA_NH4F5_SETUP} Nh4 Re8 Nf5`
const KIA_FORK = 'e4 c6 d3 d5 Nd2 Nf6 Ngf3 Bf5 g3 e6 Bg2 Bd6 O-O O-O Re1 dxe4 dxe4 Bg6'
const KIA_GREED = 'e4 e6 d3 d5 Nd2 b6 Ngf3 Bb7 g3 Nf6 Bg2 Be7 O-O dxe4 dxe4 Nxe4'
const KIA_FISCHER_BUILD = 'e4 e6 d3 d5 Nd2 Nf6 g3 c5 Bg2 Nc6 Ngf3 Be7 O-O O-O e5 Nd7 Re1 b5 Nf1 b4 h4 a5 Bf4 a4 a3 bxa3 bxa3 Na5 Ne3 Ba6 Bh3 d4 Nf1 Nb6 Ng5 Nd5 Bd2 Bxg5 Bxg5 Qd7 Qh5 Rfc8 Nd2 Nc3 Bf6 Qe8 Ne4 g6 Qg5 Nxe4 Rxe4 c4 h5'
const KIA_FISCHER = `${KIA_FISCHER_BUILD} cxd3 Rh4 Ra7 Bg2 dxc2 Qh6 Qf8`

const START = after('')
const START_LAST = lastMoveOf('')
const C5_STRIKE = after(KIA_C5)
const C5_STRIKE_LAST = lastMoveOf(KIA_C5)
const PIRC_QUESTION = after(KIA_PIRC_BRANCH)
const PIRC_QUESTION_LAST = lastMoveOf(KIA_PIRC_BRANCH)
const ATTACK_PUZZLE = after(KIA_ATTACK_PREFIX)
const ATTACK_PUZZLE_LAST = lastMoveOf(KIA_ATTACK_PREFIX)
const ATTACK_PICTURE = after(KIA_ATTACK)
const ATTACK_PICTURE_LAST = lastMoveOf(KIA_ATTACK)
const D4_BREAK = after(KIA_D4)
const D4_BREAK_LAST = lastMoveOf(KIA_D4)
const D4_QUESTION = after(KIA_D4_QUESTION)
const D4_QUESTION_LAST = lastMoveOf(KIA_D4_QUESTION)
const NH4F5_SETUP = after(KIA_NH4F5_SETUP)
const NH4F5_SETUP_LAST = lastMoveOf(KIA_NH4F5_SETUP)
const NH4F5_OUTPOST = after(KIA_NH4F5)
const NH4F5_OUTPOST_LAST = lastMoveOf(KIA_NH4F5)
const FORK_TRAP = after(KIA_FORK)
const FORK_TRAP_LAST = lastMoveOf(KIA_FORK)
const GREED_TRAP = after(KIA_GREED)
const GREED_TRAP_LAST = lastMoveOf(KIA_GREED)
const FISCHER_BUILD = after(KIA_FISCHER_BUILD)
const FISCHER_BUILD_LAST = lastMoveOf(KIA_FISCHER_BUILD)
const FISCHER_MATE = after(KIA_FISCHER)
const FISCHER_MATE_LAST = lastMoveOf(KIA_FISCHER)
const BRANCH_DXE4_Q = after(KIA_BRANCH_DXE4_Q)
const BRANCH_DXE4_Q_LAST = lastMoveOf(KIA_BRANCH_DXE4_Q)

const KIA_MAIN_NOTES = {
  0: l('e4 claims the centre, but the KIA does not hurry to defend it conventionally. You are inviting Black to build a target.', 'e4 ocupa el centro, pero el Ataque Indio de Rey no se apura a defenderlo de forma convencional. Invitas a las negras a construir un objetivo.'),
  2: l('d3 supports e4 without blocking your pieces. The centre stays flexible: e5 and d4 are both still possible.', 'd3 apoya e4 sin bloquear tus piezas. El centro sigue flexible: e5 y d4 siguen siendo posibles.'),
  4: l('Nd2 protects e4 and keeps the knight ready for the later f1-h2-g4 attacking route.', 'Cd2 protege e4 y mantiene al caballo listo para la futura ruta de ataque f1-h2-g4.'),
  6: l('Ngf3 develops the other knight and reinforces both e5 and d4 before committing the centre.', 'Cgf3 desarrolla el otro caballo y refuerza tanto e5 como d4 antes de comprometer el centro.'),
  8: l('g3 begins the shell. The bishop will guard your king from g2 instead of fighting for a flashy square now.', 'g3 inicia la coraza. El alfil protegerá a tu rey desde g2 en vez de buscar ahora una casilla vistosa.'),
  10: l('Bg2 completes the fianchetto. The bishop is a defender first and a central spy second.', 'Ag2 completa el fianchetto. El alfil es primero defensor y segundo espía central.'),
  12: l('Castle before choosing the central strike. The KIA attack starts only when your own king is safe.', 'Enroca antes de elegir la ruptura central. El ataque del Indio de Rey solo empieza cuando tu propio rey está seguro.'),
}
const KIA_MAIN_THEIR_NOTES = {
  1: l('Black chooses the French shell and prepares ...d5, but accepts a slightly passive light-squared bishop.', 'Las negras eligen la coraza francesa y preparan ...d5, pero aceptan un alfil de casillas claras algo pasivo.'),
  3: l('Black claims the centre and attacks e4; it is exactly the fixed target your flexible setup wanted.', 'Las negras toman el centro y atacan e4; es exactamente el objetivo fijo que tu estructura flexible quería.'),
  5: l('Black develops and renews pressure on e4, but the knight will become a tempo target when e5 lands.', 'Las negras desarrollan y renuevan la presión sobre e4, pero el caballo se volverá objetivo de tiempo cuando caiga e5.'),
  7: l('Black switches to a kingside fianchetto, keeping the position compact but spending another pawn move.', 'Las negras cambian a un fianchetto de rey, mantienen la posición compacta pero gastan otra jugada de peón.'),
  9: l('Black completes the long diagonal and watches the centre; your bishop on g2 mirrors that defensive shell.', 'Las negras completan la gran diagonal y vigilan el centro; tu alfil de g2 refleja esa coraza defensiva.'),
  11: l('Black secures the king before counterplay. Now the question is how they will strike your centre.', 'Las negras aseguran al rey antes del contrajuego. Ahora la pregunta es cómo golpearán tu centro.'),
}
const KIA_C5_NOTES = {
  ...KIA_MAIN_NOTES,
  14: l('c3 keeps the tension and prepares d4. Do not release the centre just because Black challenged it.', 'c3 mantiene la tensión y prepara d4. No sueltes el centro solo porque las negras lo desafiaron.'),
  16: l('e5 is the strike once the knight has committed to c6: you gain space with tempo and freeze the kingside target.', 'e5 es la ruptura cuando el caballo ya llegó a c6: ganas espacio con tiempo y congelas el objetivo del flanco de rey.'),
}
const KIA_C5_THEIR_NOTES = {
  ...KIA_MAIN_THEIR_NOTES,
  13: l('Black attacks your centre with ...c5, the standard counterpunch. Passive defence would hand over the initiative.', 'Las negras atacan tu centro con ...c5, el contragolpe estándar. Defender pasivamente entregaría la iniciativa.'),
  15: l('Black develops and pressures your centre again, but commits the knight early; that gives e5 its tempo.', 'Las negras desarrollan y presionan otra vez tu centro, pero comprometen pronto el caballo; eso da a e5 su tiempo.'),
}
const KIA_DXE4_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('d3 supports e4 without closing the position.', 'd3 apoya e4 sin cerrar la posición.'),
  4: l('Nd2 protects e4 and stands in front of the queens, so an exchange on e4 does not force a queen trade.', 'Cd2 protege e4 y se interpone entre las damas, así que un cambio en e4 no obliga al cambio de damas.'),
  6: l('dxe4 recaptures toward the centre. Black released the tension, so keep developing and choose the next strike later.', 'dxe4 recaptura hacia el centro. Las negras soltaron la tensión, así que sigue desarrollando y elige la siguiente ruptura después.'),
  8: l('Ngf3 develops and protects the central pawn again. The shell does not disappear because the d-pawn moved.', 'Cgf3 desarrolla y protege otra vez el peón central. La coraza no desaparece porque el peón d se haya movido.'),
  10: l('g3 keeps the same plan. Flexibility is the point: you are not married to one central pawn structure.', 'g3 mantiene el mismo plan. La flexibilidad es la clave: no estás casado con una sola estructura central.'),
  12: l('Bg2 completes the fianchetto and watches the central dark squares.', 'Ag2 completa el fianchetto y vigila las casillas negras centrales.'),
  14: l('Castle first. With the centre simplified, king safety and piece activity matter even more.', 'Enroca primero. Con el centro simplificado, la seguridad del rey y la actividad importan aún más.'),
  16: l('c3 keeps Black’s knights out of d4 and b4 while preserving a later e5 or Re1 plan.', 'c3 mantiene a los caballos negros fuera de d4 y b4 mientras conserva un plan posterior de e5 o Te1.'),
}
const KIA_DXE4_THEIR_NOTES = {
  1: l('Black chooses the French structure and prepares the central challenge.', 'Las negras eligen la estructura francesa y preparan el desafío central.'),
  3: l('Black claims d5 and attacks e4, inviting you into a fixed centre.', 'Las negras toman d5 y atacan e4, invitándote a un centro fijo.'),
  5: l('Black exchanges on e4 to remove the e5 clamp before it exists; recapture calmly and keep the shell.', 'Las negras cambian en e4 para eliminar la pinza de e5 antes de que exista; recaptura con calma y conserva la coraza.'),
  7: l('Black develops and attacks the pawn again, but has surrendered the central space advantage.', 'Las negras desarrollan y atacan otra vez el peón, pero han entregado la ventaja de espacio central.'),
  9: l('Black develops the bishop quietly and prepares castling, accepting a less active central position.', 'Las negras desarrollan el alfil con calma y preparan el enroque, aceptando una posición central menos activa.'),
  11: l('Black castles before queenside counterplay. Your development advantage is small but real.', 'Las negras enrocan antes del contrajuego lateral. Tu ventaja de desarrollo es pequeña pero real.'),
  13: l('Black starts queenside space with ...c5 and controls d4, so c3 is the disciplined answer.', 'Las negras inician espacio lateral con ...c5 y controlan d4, así que c3 es la respuesta disciplinada.'),
  15: l('Black develops toward the centre. Your next choice is patience: Re1, Qe2 and only then a pawn break.', 'Las negras desarrollan hacia el centro. Tu siguiente elección es paciencia: Te1, De2 y solo después una ruptura de peones.'),
}
const KIA_PIRC_NOTES = {
  0: l('e4 claims the centre first.', 'e4 ocupa primero el centro.'),
  2: l('d4 claims the centre at once against the Pirc fianchetto. Against ...g6 the direct grab is sound because Nc3 will defend the pawn.', 'd4 ocupa el centro de inmediato contra el fianchetto Pirc. Contra ...g6 la toma directa es sólida porque Cc3 defenderá el peón.'),
  4: l('Nc3 defends d4 and keeps the flexible knight route to e2 or the kingside open.', 'Cc3 defiende d4 y conserva la ruta flexible del caballo a e2 o al flanco de rey.'),
  6: l('Nf3 develops and reinforces the centre. ...d6 still guards e5, so the strike will come from d5 instead.', 'Cf3 desarrolla y refuerza el centro. ...d6 sigue vigilando e5, así que la ruptura vendrá de d5.'),
  8: l('g3 mirrors Black’s kingside shell. You are building pieces, not reacting to shadows.', 'g3 refleja la coraza negra. Estás construyendo piezas, no reaccionando a sombras.'),
  10: l('Bg2 completes the fianchetto. The long-diagonal staring match is normal in this branch.', 'Ag2 completa el fianchetto. El duelo de miradas en la gran diagonal es normal en esta rama.'),
  12: l('Castle before touching the centre. The Pirc move order does not change that rule.', 'Enroca antes de tocar el centro. El orden Pirc no cambia esa regla.'),
  14: l('d5 is the central strike before Black coordinates: after ...cxd5 the open lines suit your bishops and knights, and ...e5 never gets played.', 'd5 es la ruptura central antes de que las negras se coordinen: tras ...cxd5 las líneas abiertas favorecen a tus alfiles y caballos, y ...e5 nunca se juega.'),
}
const KIA_PIRC_THEIR_NOTES = {
  1: l('Black chooses the Pirc shell at once, conceding the centre for counterplay.', 'Las negras eligen la coraza Pirc de inmediato, concediendo el centro por contrajuego.'),
  3: l('Black completes the fianchetto quickly and eyes your centre.', 'Las negras completan rápido el fianchetto y miran tu centro.'),
  5: l('Black supports a later ...e5 and keeps e5 under control, making your favourite advance harder.', 'Las negras apoyan un futuro ...e5 y controlan e5, dificultando tu avance favorito.'),
  7: l('Black develops and prevents immediate central expansion; continue the shell rather than forcing matters.', 'Las negras desarrollan e impiden la expansión central inmediata; continúa la coraza en vez de forzar.'),
  9: l('Black castles before choosing a central break. Your king should reach safety too.', 'Las negras enrocan antes de elegir una ruptura central. Tu rey también debe llegar a salvo.'),
  11: l('Black attacks the centre from the flank and prepares queenside play; meet the break calmly and finish castling first.', 'Las negras atacan el centro desde el flanco y preparan juego lateral; responde a la ruptura con calma y termina primero el enroque.'),
  13: l('Black develops and increases pressure on d4. The answer is not e5 into the wall, but the d5 break before the pressure tells.', 'Las negras desarrollan y aumentan la presión sobre d4. La respuesta no es e5 contra el muro, sino la ruptura d5 antes de que la presión pese.'),
}
const KIA_BRANCH_DXE4_NOTES = {
  ...KIA_MAIN_NOTES,
  14: l('dxe4 recaptures toward the centre after Black releases the tension. The shell survives: knights, bishop and castle are already in place.', 'dxe4 recaptura hacia el centro después de que las negras sueltan la tensión. La coraza sobrevive: caballos, alfil y enroque ya están colocados.'),
  16: l('e5 is the punch once Black\'s d-pawn has released the tension: it gains space with tempo on the f6 knight and fixes the kingside target.', 'e5 es el golpe cuando el peón d negro ya soltó la tensión: gana espacio con tiempo sobre el caballo de f6 y fija el objetivo del flanco de rey.'),
}
const KIA_BRANCH_DXE4_THEIR_NOTES = {
  ...KIA_MAIN_THEIR_NOTES,
  13: l('Black waits for the completed shell, then exchanges on e4 to simplify before your wedge forms. Recapture calmly; the release costs Black the central tension.', 'Las negras esperan a que completes la coraza y luego cambian en e4 para simplificar antes de que se forme tu cuña. Recaptura con calma; la cesión cuesta a las negras la tensión central.'),
  15: l('With the centre simplified, Black strikes with ...c5 from the flank and eyes d4. But e5 punishes the release with tempo.', 'Con el centro simplificado, las negras golpean con ...c5 desde el flanco y miran d4. Pero e5 castiga la cesión con tiempo.'),
}
const KIA_C5_QUIZ = C5_STRIKE
const KIA_C5_QUIZ_LAST = C5_STRIKE_LAST

const KINGS_INDIAN_ATTACK_SETUP: Lesson = {
  id: 'kings-indian-attack-setup',
  category: 'systems',
  system: 'kings-indian-attack',
  level: 1,
  side: 'w',
  title: l('Build the King\'s Indian Attack', 'Construye el Ataque Indio de Rey'),
  intro: l(
    'Do not memorise one tunnel of moves. Build the flexible KIA shell by hand, then repeat it when Black strikes with ...c5, exchanges on e4, or chooses a Pirc move order.',
    'No memorices un solo túnel de jugadas. Construye la coraza flexible del Ataque Indio con tus manos y repítela cuando las negras golpeen con ...c5, cambien en e4 o elijan un orden Pirc.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(KIA_MAIN),
          before: lastMoveOf(KIA_MAIN),
      text: l(
        'This is the KIA shell against a French setup: pawn chain d3-e4, knights on d2 and f3, bishop on g2, king castled. From here White chooses e5 against the French centre or c3-d4 when Black controls e5. Now build it yourself.',
        'Esta es la coraza del Ataque Indio contra una estructura francesa: cadena d3-e4, caballos en d2 y f3, alfil en g2 y rey enrocado. Desde aquí las blancas eligen e5 contra el centro francés o c3-d4 cuando las negras controlan e5. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('plan', 'e4e5 d3d4'), ...arrows('route', 'd2f1 f3h4')],
      marks: [marks('key', 'e5')[0], marks('key', 'd4')[0], marks('key', 'g2')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: KIA_MAIN, notes: KIA_MAIN_NOTES, theirNotes: KIA_MAIN_THEIR_NOTES, text: l('Play the whole KIA shell against the French move order — follow the arrows and the reasons.', 'Juega toda la coraza del Ataque Indio contra el orden francés: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: KIA_MAIN, notes: KIA_MAIN_NOTES, theirNotes: KIA_MAIN_THEIR_NOTES, text: l('Now from memory. Same shell, same patience, no arrows.', 'Ahora de memoria. Misma coraza, misma paciencia, sin flechas.') },
    {
      kind: 'quiz',
      fen: KIA_C5_QUIZ,
          before: KIA_C5_QUIZ_LAST,
      text: l('Black has played ...c5 and ...Nc6. Why is e5 the correct central strike now?', 'Las negras jugaron ...c5 y ...Cc6. ¿Por qué e5 es la ruptura central correcta ahora?'),
      options: [
        l('It gains space with tempo on the f6 knight and fixes the kingside target', 'Gana espacio con tiempo sobre el caballo de f6 y fija el objetivo del flanco de rey'),
        l('It wins a pawn immediately because Black can never capture on e5', 'Gana un peón de inmediato porque las negras nunca pueden capturar en e5'),
        l('It prevents ...d4 forever, so Black has no central counterplay at all', 'Impide ...d4 para siempre, así que las negras no tienen contrajuego central'),
      ],
      answer: 0,
      why: l(
        'e5 is not a random space grab. It arrives while the knight is still on f6, forces a retreat, and closes the centre so the kingside build-up can begin without central counterplay.',
        'e5 no es un avance espacial al azar. Llega mientras el caballo sigue en f6, obliga a retroceder y cierra el centro para que el ataque de rey comience sin contrajuego central.',
      ),
      arrows: [...arrows('key', 'e4e5'), ...arrows('threat', 'e5f6')],
      marks: [marks('key', 'e5')[0], marks('weak', 'f6')[0]],
    },
    {
      kind: 'quiz',
      fen: PIRC_QUESTION,
          before: PIRC_QUESTION_LAST,
      text: l('In the Pirc move order Black has ...d6 and ...c5. Why do you keep the shell instead of forcing e5?', 'En el orden Pirc las negras tienen ...d6 y ...c5. ¿Por qué mantienes la coraza en vez de forzar e5?'),
      options: [
        l('Because Black controls e5; first finish development, then use c3 and d4 as the flexible strike', 'Porque las negras controlan e5; primero completa el desarrollo y luego usa c3 y d4 como ruptura flexible'),
        l('Because e5 is illegal in every Pirc structure, no matter where the pieces stand or how Black developed', 'Porque e5 es ilegal en toda estructura Pirc, sin importar dónde estén las piezas ni cómo se desarrolló las negras'),
        l('Because the KIA must never attack the centre once Black fianchettoes', 'Porque el Ataque Indio nunca debe atacar el centro cuando las negras fianchettan'),
      ],
      answer: 0,
      why: l(
        'The KIA is a decision tree, not a chant. Against ...e6 and ...d5 you often punch e5; against a ...d6 Pirc shell the flexible lever becomes c3 followed by d4.',
        'El Ataque Indio es un árbol de decisiones, no un cántico. Contra ...e6 y ...d5 sueles golpear con e5; contra una coraza Pirc con ...d6 la palanca flexible pasa a ser c3 seguido de d4.',
      ),
      arrows: arrows('plan', 'c2c3 d3d4'),
      marks: [marks('key', 'd4')[0], marks('key', 'e5')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: KIA_C5, notes: KIA_C5_NOTES, theirNotes: KIA_C5_THEIR_NOTES, text: l('Black uses the ...c5 counterpunch. Follow the guided line through c3 and the e5 strike.', 'Las negras usan el contragolpe ...c5. Sigue la línea guiada hasta c3 y la ruptura e5.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: KIA_C5, notes: KIA_C5_NOTES, theirNotes: KIA_C5_THEIR_NOTES, text: l('Repeat the ...c5 branch from memory: shell first, c3, then e5 when the knight commits.', 'Repite de memoria la rama ...c5: primero la coraza, c3 y luego e5 cuando el caballo se compromete.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: KIA_DXE4, notes: KIA_DXE4_NOTES, theirNotes: KIA_DXE4_THEIR_NOTES, text: l('Black releases the centre with ...dxe4. From memory: recapture, keep the shell, and stay flexible.', 'Las negras sueltan el centro con ...dxe4. De memoria: recaptura, conserva la coraza y mantén flexibilidad.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: KIA_PIRC, notes: KIA_PIRC_NOTES, theirNotes: KIA_PIRC_THEIR_NOTES, text: l('Black chooses the Pirc move order. From memory: claim the centre with d4, build the shell, then break with d5.', 'Las negras eligen el orden Pirc. De memoria: ocupa el centro con d4, construye la coraza y rompe con d5.') },
    {
      kind: 'concept',
      fen: after(KIA_MAIN),
          before: lastMoveOf(KIA_MAIN),
      text: l(
        'You have rebuilt the same shell through three different stories. The constant is d3, Nd2, Ngf3, g3, Bg2 and castling. The decision comes next: e5 when it gains tempo, c3-d4 when Black controls e5.',
        'Has reconstruido la misma coraza en tres historias distintas. La constante es d3, Cd2, Cgf3, g3, Ag2 y enroque. La decisión viene después: e5 cuando gana tiempo, c3-d4 cuando las negras controlan e5.',
      ),
      marks: [marks('key', 'd3')[0], marks('key', 'e4')[0], marks('key', 'g2')[0]],
      arrows: arrows('plan', 'e4e5 c2c3 d3d4'),
    },
  ],
}

export const KINGS_INDIAN_ATTACK: Lesson[] = [
  KINGS_INDIAN_ATTACK_SETUP,
  {
    id: 'kings-indian-attack-1',
    category: 'systems',
    system: 'kings-indian-attack',
    level: 2,
    side: 'w',
    title: l('Choose the KIA strike', 'Elige la ruptura del Ataque Indio'),
    intro: l(
      'The shell is only the beginning. Learn when to close with e5, when to hit with d4, and how the knights and h-pawn build the kingside attack behind the wedge.',
      'La coraza solo es el principio. Aprende cuándo cerrar con e5, cuándo golpear con d4 y cómo los caballos y el peón h construyen el ataque detrás de la cuña.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: C5_STRIKE,
          before: C5_STRIKE_LAST,
        text: l(
          'Against the French centre, e5 is the natural punch. It attacks the f6 knight, fixes Black’s central pawns, and tells you which side of the board you own: the kingside.',
          'Contra el centro francés, e5 es el golpe natural. Ataca al caballo de f6, fija los peones centrales negros y te dice qué lado del tablero posees: el flanco de rey.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('threat', 'e5f6')],
        marks: marks('key', 'e5 f6'),
      },
      {
        kind: 'concept',
        fen: ATTACK_PICTURE,
          before: ATTACK_PICTURE_LAST,
        text: l(
          'Once the wedge is fixed, the pieces move in a rehearsed pattern: Re1 clears f1, Nd2-f1-h2-g4 joins the attack, Bf4 points at the king, and the h-pawn softens the shelter.',
          'Cuando la cuña está fija, las piezas se mueven en un patrón ensayado: Te1 libera f1, Cd2-f1-h2-g4 se une al ataque, Af4 apunta al rey y el peón h ablanda la protección.',
        ),
        arrows: [...arrows('route', 'd2f1 f1h2 h2g4'), ...arrows('plan', 'h4h5')],
        marks: [marks('key', 'e5')[0], marks('key', 'g4')[0], marks('weak', 'g6')[0]],
      },
      {
        kind: 'quiz',
        fen: C5_STRIKE,
          before: C5_STRIKE_LAST,
        text: l('Why close the centre with e5 before throwing the h-pawn?', '¿Por qué cerrar el centro con e5 antes de lanzar el peón h?'),
        options: [
          l('A fixed centre stops Black’s central counterplay and gives the flank attack time', 'Un centro fijo detiene el contrajuego central negro y da tiempo al ataque de flanco'),
          l('The h-pawn cannot legally move at all while the e-pawn is still sitting on e4', 'El peón h no puede moverse legalmente en absoluto mientras el peón e siga sentado en e4'),
          l('e5 permanently traps both black knights on the queenside', 'e5 atrapa permanentemente a los dos caballos negros en el flanco de dama'),
        ],
        answer: 0,
        why: l(
          'Flank attacks need a stable centre. If the centre is open, ...d4, ...dxe4 or central piece trades interrupt the attack; after e5, Black must race on the queenside instead.',
          'Los ataques de flanco necesitan un centro estable. Si el centro está abierto, ...d4, ...dxe4 o los cambios centrales interrumpen el ataque; tras e5, las negras deben correr en el flanco de dama.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('plan', 'h2h4')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: ATTACK_PUZZLE,
          before: ATTACK_PUZZLE_LAST,
        text: l('The centre is fixed and Black is racing on the queenside. Start the attacking machine.', 'El centro está fijo y las negras corren en el flanco de dama. Arranca la máquina de ataque.'),
        moves: uci(ATTACK_PUZZLE, 'Bf4 a5 h4 a4'),
        why: l(
          'Bf4! develops with aim at the kingside, and after ...a5 the hook h4 starts against the castled king. You do not need to stop every queenside step; your attack must arrive first.',
          '¡Af4! desarrolla apuntando al flanco de rey y, tras ...a5, el gancho h4 inicia contra el rey enrocado. No necesitas frenar cada paso lateral; tu ataque debe llegar primero.',
        ),
        arrows: [...arrows('plan', 'h4h5'), ...arrows('route', 'c1f4')],
        marks: [marks('weak', 'g6')[0], marks('key', 'f4')[0]],
      },
      {
        kind: 'concept',
        fen: D4_BREAK,
          before: D4_BREAK_LAST,
        text: l(
          'In the Pirc structure ...d6 already guards e5, so the flexible strike is d4. When Black spends a move expanding with ...b5, hit the centre before the queenside roller connects.',
          'En la estructura Pirc ...d6 ya vigila e5, así que la ruptura flexible es d4. Cuando las negras gastan una jugada expandiéndose con ...b5, golpea el centro antes de que la avalancha lateral se conecte.',
        ),
        arrows: [...arrows('key', 'd3d4'), ...arrows('plan', 'c3d4')],
        marks: [marks('key', 'd4')[0], marks('key', 'c3')[0]],
      },
      {
        kind: 'quiz',
        fen: D4_QUESTION,
          before: D4_QUESTION_LAST,
        text: l('Black has just expanded with ...b5. Why is d4 the KIA move here?', 'Las negras acaban de expandirse con ...b5. ¿Por qué d4 es la jugada del Ataque Indio aquí?'),
        options: [
          l('It uses the prepared c3 support to challenge the centre before Black coordinates', 'Usa el apoyo preparado de c3 para desafiar el centro antes de que las negras se coordinen'),
          l('It wins the c5 pawn immediately on the spot because Black cannot recapture on d4', 'Gana el peón c5 inmediatamente en el acto porque las negras no pueden recapturar en d4'),
          l('It prevents ...e5 forever, leaving Black without any central break', 'Impide ...e5 para siempre, dejando a las negras sin ninguna ruptura central'),
        ],
        answer: 0,
        why: l(
          'The shell prepared c3 exactly for moments like this. d4 contests the centre while Black is investing time in queenside space; after an exchange there, cxd4 can keep a broad, healthy centre.',
          'La coraza preparó c3 exactamente para momentos así. d4 disputa el centro mientras las negras invierten tiempo en espacio lateral; tras un cambio ahí, cxd4 puede conservar un centro amplio y sano.',
        ),
        arrows: [...arrows('key', 'd3d4'), ...arrows('threat', 'd4c5 d4e5')],
        marks: [marks('key', 'd4')[0], marks('weak', 'c5')[0]],
      },
      {
        kind: 'concept',
        fen: NH4F5_OUTPOST,
          before: NH4F5_OUTPOST_LAST,
        text: l(
          'The other attacking route is direct: Nf3-h4-f5. It is strongest when Black has committed ...e5 or cannot easily drive the knight away. One knight on f5 changes every tactical calculation around the king.',
          'La otra ruta de ataque es directa: Cf3-h4-f5. Es más fuerte cuando las negras han comprometido ...e5 o no pueden expulsar fácilmente al caballo. Un caballo en f5 cambia todos los cálculos alrededor del rey.',
        ),
        arrows: [...arrows('route', 'f3h4 h4f5'), ...arrows('threat', 'f5g7 f5h6')],
        marks: [marks('key', 'f5')[0], marks('weak', 'h6')[0]],
      },
      {
        kind: 'puzzle',
        fen: NH4F5_SETUP,
          before: NH4F5_SETUP_LAST,
        text: l('Black has castled and the centre is stable. Improve the knight with the direct attacking route.', 'Las negras enrocaron y el centro está estable. Mejora el caballo con la ruta directa de ataque.'),
        moves: uci(NH4F5_SETUP, 'Nh4 Re8 Nf5'),
        why: l(
          'Nh4 and Nf5 reposition the knight beside Black’s king. From f5 it eyes g7, h6 and e7, and even when it can be captured the defender must calculate every sacrifice carefully.',
          'Ch4 y Cf5 recolocan el caballo junto al rey negro. Desde f5 apunta a g7, h6 y e7, y aunque pueda ser capturado el defensor debe calcular cada sacrificio con cuidado.',
        ),
        arrows: [...arrows('route', 'f3h4 h4f5'), ...arrows('threat', 'f5g7 f5h6')],
        marks: marks('key', 'f5'),
      },
    ],
  },
  {
    id: 'kings-indian-attack-2',
    category: 'systems',
    system: 'kings-indian-attack',
    level: 3,
    side: 'w',
    title: l('KIA traps: the wedge bites back', 'Trampas del Ataque Indio: la cuña contraataca'),
    intro: l(
      'The KIA punishes players who grab central pawns or sleep through the wedge. Learn the e5 fork, the poisoned e4 pawn, and the attacking finish Fischer made famous.',
      'El Ataque Indio castiga a quienes toman peones centrales o ignoran la cuña. Aprende la horquilla de e5, el peón envenenado de e4 y el final de ataque que Fischer hizo famoso.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FORK_TRAP,
          before: FORK_TRAP_LAST,
        text: l(
          'Black has just retreated the bishop to g6 after exchanging on e4. The pieces look safe, but the bishop on d6 and knight on f6 stand exactly on the two squares a pawn on e5 attacks.',
          'Las negras acaban de retirar el alfil a g6 tras cambiar en e4. Las piezas parecen seguras, pero el alfil de d6 y el caballo de f6 están exactamente en las dos casillas que ataca un peón en e5.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('threat', 'e5d6 e5f6')],
        marks: [marks('weak', 'd6')[0], marks('weak', 'f6')[0]],
      },
      {
        kind: 'quiz',
        fen: FORK_TRAP,
          before: FORK_TRAP_LAST,
        text: l('Why is Black’s calm ...Bg6 actually a move-order mistake?', '¿Por qué la tranquila ...Ag6 negra es en realidad un error de orden?'),
        options: [
          l('It leaves bishop and knight on the two squares forked by e5', 'Deja alfil y caballo en las dos casillas horquilladas por e5'),
          l('It blocks the g-pawn, so Black can never castle kingside', 'Bloquea el peón g, así que las negras nunca pueden enrocar corto'),
          l('It gives White a free queen trade on d8 before development', 'Regala a las blancas un cambio de damas en d8 antes del desarrollo'),
        ],
        answer: 0,
        why: l(
          'The KIA centre may look sleepy, but e4-e5 can become a double attack in one move. Black had to respect the wedge before casually preserving the bishop.',
          'El centro del Ataque Indio puede parecer dormido, pero e4-e5 puede convertirse en una doble amenaza en una jugada. Las negras tenían que respetar la cuña antes de conservar el alfil con calma.',
        ),
        arrows: arrows('threat', 'e5d6 e5f6'),
        marks: marks('weak', 'd6 f6'),
      },
      {
        kind: 'puzzle',
        fen: FORK_TRAP,
          before: FORK_TRAP_LAST,
        text: l('Use the sleepy centre as a weapon. Fork the two minor pieces.', 'Usa el centro dormido como arma. Horquilla las dos piezas menores.'),
        moves: uci(FORK_TRAP, 'e5'),
        why: l(
          'e5! attacks d6 and f6 at the same time. Black can save only one piece, so the quiet KIA shell suddenly wins material.',
          '¡e5! ataca d6 y f6 al mismo tiempo. Las negras solo pueden salvar una pieza, así que la tranquila coraza del Ataque Indio gana material de repente.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('threat', 'e5d6 e5f6')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: GREED_TRAP,
          before: GREED_TRAP_LAST,
        text: l('Black just grabbed the e4 pawn with the knight. Refute the greed before the position simplifies.', 'Las negras acaban de tomar el peón e4 con el caballo. Refuta la codicia antes de que la posición se simplifique.'),
        moves: uci(GREED_TRAP, 'Ne5 Nd6 Bxb7 Nxb7 Qf3 Nd6 Qxa8'),
        why: l(
          'Ne5! creates threats before the knight can retreat. After the bishops come off on b7, Qf3 hits f7 and the loose knight; Black’s defence abandons the a8 rook. The e4 pawn was poisoned.',
          '¡Ce5! crea amenazas antes de que el caballo pueda retirarse. Tras el cambio en b7, Df3 golpea f7 y el caballo suelto; la defensa negra abandona la torre de a8. El peón e4 estaba envenenado.',
        ),
        arrows: [...arrows('key', 'f3e5'), ...arrows('threat', 'f3f7 f3b7 f3a8')],
        marks: [marks('weak', 'f7')[0], marks('weak', 'a8')[0]],
      },
      {
        kind: 'concept',
        fen: FISCHER_BUILD,
          before: FISCHER_BUILD_LAST,
        text: l(
          'Fischer’s model attack: the e5 wedge survived every attempt to remove it, the bishop reached f6, the queen came to g5, and the h-pawn is one step from opening the king. Black’s queenside pawn looks scary, but it is late.',
          'El ataque modelo de Fischer: la cuña de e5 sobrevivió a cada intento de eliminarla, el alfil llegó a f6, la dama entró en g5 y el peón h está a un paso de abrir al rey. El peón negro de dama asusta, pero llega tarde.',
        ),
        arrows: [...arrows('key', 'f6g7'), ...arrows('plan', 'h5h6 g5h6')],
        marks: [marks('key', 'e5')[0], marks('weak', 'h7')[0], marks('weak', 'g7')[0]],
      },
      {
        kind: 'puzzle',
        fen: FISCHER_MATE,
          before: FISCHER_MATE_LAST,
        text: l('Black stopped the immediate mate on g7, but the king’s shelter is overloaded. Finish like Fischer.', 'Las negras frenaron el mate inmediato en g7, pero la protección del rey está sobrecargada. Termina como Fischer.'),
        moves: uci(FISCHER_MATE, 'Qxh7+ Kxh7 hxg6+ Kg8 Rh8#'),
        why: l(
          'Qxh7+! drags the king into the open. After hxg6+ the rook joins with decisive effect, and Rh8 is mate. The sacrifice works because every KIA piece was already aiming at the king.',
          '¡Dxh7+! arrastra al rey a la intemperie. Tras hxg6+ la torre se une con efecto decisivo y Th8 es mate. El sacrificio funciona porque cada pieza del Ataque Indio ya apuntaba al rey.',
        ),
        arrows: [...arrows('key', 'h6h7'), ...arrows('threat', 'h5g6 h4h8')],
        marks: marks('weak', 'h7 g8'),
      },
    ],
  },
  {
    id: 'kings-indian-attack-branches',
    category: 'systems',
    system: 'kings-indian-attack',
    level: 4,
    side: 'w',
    title: l('One shell, three branches', 'Una coraza, tres ramas'),
    intro: l(
      'You already know the shell. Now learn to read Black\'s last move: the ...c5 strike, the late ...dxe4 release after the shell, and the Pirc move order that arrives at the same setup by another road.',
      'Ya conoces la coraza. Ahora aprende a leer la última jugada negra: el golpe ...c5, la cesión tardía ...dxe4 tras la coraza y el orden Pirc que llega a la misma estructura por otro camino.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(KIA_MAIN),
        before: lastMoveOf(KIA_MAIN),
        text: l(
          'One shell, three Black stories. From this position Black can strike with ...c5, release with ...dxe4 now that the shell is complete, or have answered a Pirc move order with d4 and the same g3 shell. Recognise the branch first; the answer comes second.',
          'Una coraza, tres historias negras. Desde esta posición las negras pueden golpear con ...c5, soltar con ...dxe4 ahora que la coraza está completa o haber respondido a un orden Pirc con d4 y la misma coraza g3. Reconoce primero la rama; la respuesta viene después.',
        ),
        arrows: [...arrows('plan', 'e4e5 c2c3 d3d4'), ...arrows('route', 'd2f1 f3h4')],
        marks: [marks('key', 'e5')[0], marks('key', 'd4')[0], marks('key', 'g2')[0]],
      },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: KIA_C5, notes: KIA_C5_NOTES, theirNotes: KIA_C5_THEIR_NOTES, text: l('Black uses the ...c5 counterpunch. Follow the guided line through c3 and the e5 strike.', 'Las negras usan el contragolpe ...c5. Sigue la línea guiada hasta c3 y la ruptura e5.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: KIA_C5, notes: KIA_C5_NOTES, theirNotes: KIA_C5_THEIR_NOTES, text: l('Repeat the ...c5 branch from memory: shell first, c3, then e5 when the knight commits.', 'Repite de memoria la rama ...c5: primero la coraza, c3 y luego e5 cuando el caballo se compromete.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: KIA_BRANCH_DXE4, notes: KIA_BRANCH_DXE4_NOTES, theirNotes: KIA_BRANCH_DXE4_THEIR_NOTES, text: l('Black waits until your shell is complete, then releases with ...dxe4. Follow the guided branch: recapture toward the centre, then punch e5.', 'Las negras esperan a que tu coraza esté completa y luego sueltan con ...dxe4. Sigue la rama guiada: recaptura hacia el centro y luego golpea e5.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: KIA_BRANCH_DXE4, notes: KIA_BRANCH_DXE4_NOTES, theirNotes: KIA_BRANCH_DXE4_THEIR_NOTES, text: l('Repeat the late ...dxe4 branch from memory: recapture dxe4, keep the shell, and strike e5 after ...c5.', 'Repite de memoria la rama tardía ...dxe4: recaptura dxe4, conserva la coraza y golpea e5 tras ...c5.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'guided', line: KIA_PIRC, notes: KIA_PIRC_NOTES, theirNotes: KIA_PIRC_THEIR_NOTES, text: l('Black chooses the Pirc move order. Follow the guided branch: claim the centre with d4, build the shell, then break with d5.', 'Las negras eligen el orden Pirc. Sigue la rama guiada: ocupa el centro con d4, construye la coraza y rompe con d5.') },
      { kind: 'walk', fen: START, before: START_LAST, side: 'w', mode: 'recall', line: KIA_PIRC, notes: KIA_PIRC_NOTES, theirNotes: KIA_PIRC_THEIR_NOTES, text: l('Black chooses the Pirc move order. From memory: claim the centre with d4, build the shell, then break with d5.', 'Las negras eligen el orden Pirc. De memoria: ocupa el centro con d4, construye la coraza y rompe con d5.') },
      {
        kind: 'quiz',
        fen: BRANCH_DXE4_Q,
        before: BRANCH_DXE4_Q_LAST,
        text: l('Black waited for the shell, then released with ...dxe4 and struck with ...c5. Why is e5 the strike now?', 'Las negras esperaron a la coraza, soltaron con ...dxe4 y golpearon con ...c5. ¿Por qué e5 es ahora la ruptura?'),
        options: [
          l('e5 gains space with tempo on the f6 knight now that the d-pawn has gone', 'e5 gana espacio con tiempo sobre el caballo de f6 ahora que el peón d desapareció'),
          l('c3 must come first, because e5 loses the e-pawn to a recapture at once', 'c3 debe ir primero, porque e5 pierde el peón e ante una recaptura inmediata'),
          l('The dxe4 recapture was wrong, so trade queens now to punish the release', 'La recaptura dxe4 fue un error, así que cambia damas ahora para castigar la cesión'),
        ],
        answer: 0,
        why: l(
          'With Black\'s d-pawn gone from d5, e5 no longer runs into a prepared clamp: it simply gains space with tempo on the f6 knight. c3-d4 remains a slower alternative, but the wedge is ready now.',
          'Sin el peón d negro en d5, e5 ya no choca contra una pinza preparada: simplemente gana espacio con tiempo sobre el caballo de f6. c3-d4 sigue siendo una alternativa más lenta, pero la cuña está lista ahora.',
        ),
        arrows: arrows('key', 'e4e5'),
        marks: [marks('key', 'e5')[0], marks('weak', 'f6')[0]],
      },
      {
        kind: 'concept',
        fen: after(KIA_BRANCH_DXE4),
        before: lastMoveOf(KIA_BRANCH_DXE4),
        text: l(
          'Three branches, one reflex. Finish the shell first, then read Black\'s last central move: ...c5 invites c3-e5, the late ...dxe4 asks for a calm recapture and the e5 punch, and the Pirc order points to d4 and the d5 break. The shell never changes; only the answer does.',
          'Tres ramas, un reflejo. Termina primero la coraza y luego lee la última jugada central negra: ...c5 invita a c3-e5, el tardío ...dxe4 pide una recaptura tranquila y el golpe e5, y el orden Pirc apunta a d4 y la ruptura d5. La coraza nunca cambia; solo cambia la respuesta.',
        ),
        marks: [marks('key', 'e5')[0], marks('key', 'g2')[0], marks('weak', 'f6')[0]],
        arrows: arrows('plan', 'c3d4 e4e5'),
      },
    ],
  },
]
