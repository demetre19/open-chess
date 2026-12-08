import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess “How to Play the Stonewall”, Rozman “How to Win at Chess”
// (pawn structures, outposts, good and bad bishops). All teaching text is original.

const SW_SETUP = after('d4 d5 e3 Nf6 Bd3 e6')
const SW_SETUP_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6')
const SW_WALL = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3')
const SW_WALL_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3')
const SW_BASE = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7')
const SW_BASE_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7')
const SW_C5 = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5')
const SW_C5_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5')
const SW_NE4 = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 Ne4')
const SW_NE4_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 Ne4')
const SW_R3 = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Rf3 f6 Rh3')
const SW_R3_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Rf3 f6 Rh3')
const SW_ROOK_MATE = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Rf3 f6 Rh3 fxe5')
const SW_ROOK_MATE_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Rf3 f6 Rh3 fxe5')
const SW_E4 = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Kh1 g6')
const SW_E4_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Kh1 g6')
const SW_KID = after('d4 Nf6 e3 g6 Bd3 Bg7 c3 O-O Nd2 d6 e4 Nbd7')
const SW_KID_LAST = lastMoveOf('d4 Nf6 e3 g6 Bd3 Bg7 c3 O-O Nd2 d6 e4 Nbd7')
const SW_GREEK_START = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Nf3 f6 Ng5 cxd4')
const SW_GREEK_START_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Nf3 f6 Ng5 cxd4')
const SW_GREEK_CONTINUE = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Nf3 f6 Ng5 cxd4 Bxh7+ Kh8')
const SW_GREEK_CONTINUE_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Nxe5 fxe5 Nd7 Nf3 f6 Ng5 cxd4 Bxh7+ Kh8')
const SW_NG6 = after('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Qh5 g6 Qh6 f6')
const SW_NG6_LAST = lastMoveOf('d4 d5 e3 Nf6 Bd3 e6 Nd2 Be7 f4 O-O Ngf3 c5 c3 Nc6 O-O Qc7 Ne5 Ne8 Qh5 g6 Qh6 f6')

const HOME = after('')
const HOME_LAST = lastMoveOf('')
const SW_SETUP_LINE = 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6 Nf3 Be7 O-O O-O Nbd2 Qc7'
const SW_TARGET = after(SW_SETUP_LINE)
const SW_TARGET_LAST = lastMoveOf(SW_SETUP_LINE)
const SW_KID_LINE = 'd4 Nf6 e3 g6 Bd3 Bg7 c3 O-O Nd2 d6 e4 Nbd7'
const SW_CLASSICAL_LINE = 'd4 d5 e3 Nf6 Bd3 e6 f4 Be7 Nf3 O-O O-O c5 c3 Nc6 Nbd2 Qc7'
const SW_BD6_LINE = 'd4 d5 e3 Nf6 Bd3 e6 f4 Bd6 Nf3 O-O O-O c5 c3 Nc6 Nbd2 Qc7'
const SW_B6_LINE = 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 b6 Nf3 Bb7 O-O Be7 Nbd2 O-O'
const SW_R3_WALK = SW_SETUP_LINE + ' Ne5 Bd7 Rf3'
const SW_NG6_WALK = SW_SETUP_LINE + ' Ne5 Ne8 Qh5 g6 Qh6 f6'
const SW_LIFT_ATTACK = after(SW_SETUP_LINE + ' Ne5 Ne8 Rf3 f6')
const SW_LIFT_ATTACK_LAST = lastMoveOf(SW_SETUP_LINE + ' Ne5 Ne8 Rf3 f6')
const SW_NG6_BREAK = after(SW_NG6_WALK + ' Nxg6 Rf7 Rf3 Bd8')
const SW_NG6_BREAK_LAST = lastMoveOf(SW_NG6_WALK + ' Nxg6 Rf7 Rf3 Bd8')

const SW_MAIN_NOTES = {
  0: l('d4 takes the centre first — the wall needs a central brick to lean on.', 'd4 toma primero el centro: el muro necesita un ladrillo central como apoyo.'),
  2: l('e3 reinforces d4 and opens the bishop that will point at Black’s king.', 'e3 refuerza d4 y abre al alfil que apuntará al rey negro.'),
  4: l('Bd3 comes before the wall: the bishop already stares at h7.', 'Ad3 viene antes del muro: el alfil ya mira a h7.'),
  6: l('f4 is the wall. It controls e5, the square your knight wants to own.', 'f4 es el muro. Controla e5, la casilla que tu caballo quiere dominar.'),
  8: l('c3 keeps d4 standing when Black attacks it with …c5.', 'c3 mantiene d4 en pie cuando las negras lo atacan con …c5.'),
  10: l('The king’s knight develops behind the wall and adds another guard to e5.', 'El caballo de rey se desarrolla tras el muro y añade otra defensa a e5.'),
  12: l('Castle before attacking: the rook may later lift along the third rank.', 'Enroca antes de atacar: la torre puede subir luego por la tercera fila.'),
  14: l('The other knight chooses d2 because c3 belongs to the pawn. From d2 it guards e4.', 'El otro caballo elige d2 porque c3 es del peón. Desde d2 protege e4.'),
}
const SW_DELAYED_NOTES = {
  0: SW_MAIN_NOTES[0],
  2: SW_MAIN_NOTES[2],
  4: SW_MAIN_NOTES[4],
  6: SW_MAIN_NOTES[6],
  8: l('Not automatic c3: d4 is not attacked yet, so Nf3 develops first; c3 appears exactly when …c5 arrives.', 'No el automático c3: d4 aún no está atacado, así que Cf3 desarrolla primero; c3 aparece justo cuando llega …c5.'),
  10: l('With d4 still unchallenged, castle now; c3 is saved for the moment …c5 actually attacks your base.', 'Con d4 todavía sin desafiar, enroca ahora; c3 se guarda para el momento en que …c5 ataque tu base.'),
  12: SW_MAIN_NOTES[8],
  14: SW_MAIN_NOTES[14],
}
const SW_KID_NOTES = {
  0: SW_MAIN_NOTES[0],
  2: SW_MAIN_NOTES[2],
  4: SW_MAIN_NOTES[4],
  6: l('Not f4 here: without …d5 the wall has no target, so c3 supports d4 and prepares the e4 space grab.', 'Aquí no f4: sin …d5 el muro no tiene objetivo, así que c3 apoya d4 y prepara la conquista de espacio e4.'),
  8: l('The knight still comes to d2, keeping e4 and c4 covered.', 'El caballo sigue yendo a d2, cubriendo e4 y c4.'),
  10: l('Without a black pawn on d5, forget f4: e4 is the correct space grab.', 'Sin peón negro en d5, olvida f4: e4 es la conquista correcta de espacio.'),
}
const SW_R3_NOTES = {
  ...SW_MAIN_NOTES,
  16: l('Plant the knight on e5. It is the first attacking station the wall was built for.', 'Planta el caballo en e5. Es la primera estación de ataque para la que se construyó el muro.'),
  18: l('The rook climbs to f3 because the f-pawn vacated the square. h3 is next.', 'La torre sube a f3 porque el peón f despejó la casilla. h3 es lo siguiente.'),
}
const SW_NG6_NOTES = {
  ...SW_MAIN_NOTES,
  16: SW_R3_NOTES[16],
  18: l('The queen joins the attack before the rook. Black must already worry about h7.', 'La dama se une al ataque antes que la torre. Las negras ya deben preocuparse por h7.'),
  20: l('Step into h6: the queen pins down g6 and waits for the tactical trigger.', 'Entra en h6: la dama inmoviliza g6 y espera el detonante táctico.'),
}
const SW_MAIN_THEIRS = {
  1: l('Black claims the centre first; it commits the d-pawn early, and e3 quietly reinforces your own central brick.', 'Las negras toman primero el centro; comprometen pronto el peón d, y e3 refuerza en silencio tu propio ladrillo central.'),
  3: l('Black develops and fights for e4; it does not yet challenge d4, so Bd3 takes aim at the kingside.', 'Las negras desarrollan y luchan por e4; aún no desafían d4, así que Ad3 apunta al flanco de rey.'),
  5: l('Black supports d5 and frees the f8-bishop; the c8-bishop becomes locked in, while f4 grabs control of e5.', 'Las negras apoyan d5 y liberan el alfil f8; el alfil c8 queda encerrado, mientras f4 conquista el control de e5.'),
  7: l('Black attacks your d4 base before you finish the wall; it creates central tension, and c3 keeps the bricks locked together.', 'Las negras atacan tu base d4 antes de que completes el muro; crean tensión central, y c3 mantiene unidos los ladrillos.'),
  9: l('Black increases pressure on d4 and eyes e5; it spends another tempo, while Nf3 defends and completes development.', 'Las negras aumentan la presión sobre d4 y miran e5; gastan otro tiempo, mientras Cf3 defiende y completa el desarrollo.'),
  11: l('Black develops defensively and prepares castling; it chooses passivity over immediate counterplay, so you castle with the wall intact.', 'Las negras desarrollan defensivamente y preparan el enroque; eligen pasividad en vez de contrajuego inmediato, así que enrocas con el muro intacto.'),
  13: l('Black secures the king before counterattacking; it also gives your bishop a clear target, and Nbd2 covers e4.', 'Las negras ponen seguro al rey antes de contraatacar; también dan un objetivo claro a tu alfil, y Cbd2 cubre e4.'),
  15: l('Black reinforces c5 and watches f4 from c7; the queen commits early, while Ne5 next claims the wall’s reward.', 'Las negras refuerzan c5 y vigilan f4 desde c7; la dama se compromete pronto, mientras Ce5 reclamará la recompensa del muro.'),
}
const SW_KID_THEIRS = {
  1: l('Black develops flexibly and delays ...d5; it concedes central space, so e3 prepares your own central build.', 'Las negras desarrollan con flexibilidad y retrasan ...d5; ceden espacio central, así que e3 prepara tu propia construcción.'),
  3: l('Black chooses a fianchetto instead of ...d5; it concedes central space, so Bd3 still develops with attacking intent.', 'Las negras eligen fianchetto en vez de ...d5; ceden espacio central, así que Ad3 sigue desarrollándose con intención atacante.'),
  5: l('Black pressures the centre from the long diagonal; it delays direct confrontation, and c3 prepares a flexible expansion.', 'Las negras presionan el centro desde la gran diagonal; retrasan el choque directo, y c3 prepara una expansión flexible.'),
  7: l('Black castles before committing the centre; it reveals little, so Nd2 keeps every central option protected.', 'Las negras enrocan antes de comprometer el centro; revelan poco, así que Cd2 protege todas las opciones centrales.'),
  9: l('Black supports ...e5 without blocking the bishop; it stays cramped, and e4 takes the free central space.', 'Las negras apoyan ...e5 sin bloquear al alfil; siguen estrechas, y e4 toma el espacio central libre.'),
  11: l('Black finishes development and supports ...e5; it remains passive, while your broad centre already dictates the game.', 'Las negras completan el desarrollo y apoyan ...e5; siguen pasivas, mientras tu amplio centro ya dicta la partida.'),
}
const SW_CLASSICAL_THEIRS = {
  1: SW_MAIN_THEIRS[1],
  3: SW_MAIN_THEIRS[3],
  5: SW_MAIN_THEIRS[5],
  7: l('Black develops first and keeps ...c5 in reserve; it gives you a tempo, so Nf3 continues the normal wall.', 'Las negras desarrollan primero y guardan ...c5 en reserva; te regalan un tiempo, así que Cf3 continúa el muro normal.'),
  9: l('Black castles before opening central tension; the king is safe but fixed as a target, and castling yourself keeps the build smooth.', 'Las negras enrocan antes de abrir la tensión central; el rey está seguro pero fijo como objetivo, y enrocar tú mantiene fluida la construcción.'),
  11: l('Black finally attacks d4 after castling; the delayed tension costs time, and c3 keeps your centre intact.', 'Las negras por fin atacan d4 tras enrocar; la tensión retrasada cuesta tiempo, y c3 mantiene intacto tu centro.'),
  13: l('Black reinforces the central attack; it leaves the kingside passive, while Nbd2 protects e4 and finishes the setup.', 'Las negras refuerzan el ataque central; dejan pasivo el flanco de rey, mientras Cbd2 protege e4 y termina la estructura.'),
  15: SW_MAIN_THEIRS[15],
}
const SW_BD6_THEIRS = {
  ...SW_CLASSICAL_THEIRS,
  7: l('Black chooses the active bishop and eyes your wall; it exposes the bishop to central tension, so Nf3 simply continues development.', 'Las negras eligen el alfil activo y miran tu muro; exponen el alfil a la tensión central, así que Cf3 simplemente sigue desarrollando.'),
}
const SW_B6_THEIRS = {
  1: SW_MAIN_THEIRS[1],
  3: SW_MAIN_THEIRS[3],
  5: SW_MAIN_THEIRS[5],
  7: SW_MAIN_THEIRS[7],
  9: l('Black prepares ...Bb7 to pressure e4 and the long diagonal; it slows the attack on d4, so Nf3 develops calmly.', 'Las negras preparan ...Ab7 para presionar e4 y la gran diagonal; ralentizan el ataque a d4, así que Cf3 desarrolla con calma.'),
  11: l('Black points the bishop at e4 and the centre; it is slow, and castling keeps your build untouched.', 'Las negras apuntan el alfil a e4 y al centro; es lento, y el enroque mantiene intacta tu construcción.'),
  13: l('Black finishes the defensive bishop while the centre stays tense; it is passive, and Nbd2 completes your piece coordination.', 'Las negras completan el alfil defensivo con el centro en tensión; es pasivo, y Cbd2 termina la coordinación de tus piezas.'),
  15: l('Black finally secures the king; the counterplay arrived late, while your completed wall is ready for Ne5.', 'Las negras por fin ponen seguro al rey; el contrajuego llegó tarde, mientras tu muro completo está listo para Ce5.'),
}
const SW_R3_THEIRS = {
  ...SW_MAIN_THEIRS,
  17: l('Black defends c6 and finishes development; the bishop stays passive, and Rf3 begins the rook lift your wall prepared.', 'Las negras defienden c6 y terminan el desarrollo; el alfil queda pasivo, y Tf3 inicia la subida de torre preparada por tu muro.'),
}
const SW_NG6_THEIRS = {
  ...SW_MAIN_THEIRS,
  17: l('Black retreats the knight to defend g7 and challenge e5; it abandons f6, so Qh5 exploits the missing defender.', 'Las negras retiran el caballo para defender g7 y desafiar e5; abandonan f6, así que Dh5 explota al defensor ausente.'),
  19: l('Black pushes the queen back and shields h7; it weakens the dark squares, so Qh6 fixes that weakness.', 'Las negras expulsan a la dama y protegen h7; debilitan las casillas negras, así que Dh6 fija esa debilidad.'),
  21: l('Black attacks your knight and opens an escape square; it exposes e6 and g6, exactly what your next tactic punishes.', 'Las negras atacan tu caballo y abren una casilla de escape; exponen e6 y g6, justo lo que castiga tu próxima táctica.'),
}

const STONEWALL_SETUP: Lesson = {
  id: 'stonewall-setup',
  category: 'systems',
  system: 'stonewall',
  level: 1,
  side: 'w',
  title: l('Build the Stonewall from move one', 'Construye el Stonewall desde la primera jugada'),
  intro: l(
    'The wall only becomes yours when your hands can build it. Play it from move one: first guided, then from memory, then against the defensive move orders that change the timing.',
    'El muro solo es tuyo cuando tus manos saben construirlo. Juégalo desde la primera jugada: primero guiado, luego de memoria y después contra los órdenes defensivos que cambian el ritmo.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SW_TARGET,
          before: SW_TARGET_LAST,
      text: l(
        'This is the target: pawns on c3, d4, e3 and f4, knights on d2 and f3, bishop on d3, king safe. Eight white moves. Now build it yourself.',
        'Este es el objetivo: peones en c3, d4, e3 y f4, caballos en d2 y f3, alfil en d3 y rey seguro. Ocho jugadas blancas. Ahora constrúyelo tú.',
      ),
      marks: marks('key', 'c3 d4 e3 f4 e5'),
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: SW_SETUP_LINE, notes: SW_MAIN_NOTES, theirNotes: SW_MAIN_THEIRS, text: l('Play the whole wall — follow the arrows and read why every move matters.', 'Juega todo el muro: sigue las flechas y lee por qué importa cada jugada.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: SW_SETUP_LINE, notes: SW_MAIN_NOTES, theirNotes: SW_MAIN_THEIRS, text: l('Now from memory. Same wall, no arrows.', 'Ahora de memoria. El mismo muro, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 d5 e3 Nf6 Bd3 e6'),
          before: lastMoveOf('d4 d5 e3 Nf6 Bd3 e6'),
      text: l('Why does f4 come before Nf3 in this setup?', '¿Por qué f4 va antes que Cf3 en esta estructura?'),
      options: [
        l('A knight on f3 would stand in the pawn’s path to f4', 'Un caballo en f3 estaría en el camino del peón hacia f4'),
        l('f4 checkmates the black king immediately', 'f4 da mate inmediato al rey negro'),
        l('The knight must always develop before every pawn move', 'El caballo debe desarrollarse siempre antes de cualquier peón'),
      ],
      answer: 0,
      why: l(
        'A pawn moving two squares passes through f3. Once the knight sits there, f2–f4 is impossible, so the wall must be built before the knight develops.',
        'Un peón que avanza dos casillas pasa por f3. Cuando el caballo está ahí, f2-f4 es imposible, así que el muro debe construirse antes de desarrollarlo.',
      ),
      arrows: [...arrows('key', 'f2f4'), ...arrows('route', 'g1f3')],
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: SW_KID_LINE, notes: SW_KID_NOTES, theirNotes: SW_KID_THEIRS, text: l('Black chooses …g6 and no …d5. Follow the arrows: the Stonewall becomes a central space grab.', 'Las negras eligen …g6 y no …d5. Sigue las flechas: el Stonewall se convierte en conquista central.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: SW_KID_LINE, notes: SW_KID_NOTES, theirNotes: SW_KID_THEIRS, text: l('The …g6 move order from memory.', 'El orden con …g6 de memoria.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: SW_CLASSICAL_LINE, notes: SW_DELAYED_NOTES, theirNotes: SW_CLASSICAL_THEIRS, text: l('Black develops …Be7 before …c5. From memory — same wall, different timing.', 'Las negras desarrollan …Ae7 antes de …c5. De memoria: mismo muro, otro ritmo.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: SW_BD6_LINE, notes: SW_DELAYED_NOTES, theirNotes: SW_BD6_THEIRS, text: l('Black uses the more active …Bd6. From memory — keep the same priorities.', 'Las negras usan la más activa …Ad6. De memoria: mantén las mismas prioridades.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: SW_B6_LINE, notes: SW_MAIN_NOTES, theirNotes: SW_B6_THEIRS, text: l('Black fianchettoes with …b6 after …c5. From memory — the wall does not change.', 'Las negras fianchettan con …b6 tras …c5. De memoria: el muro no cambia.') },
    {
      kind: 'concept',
      fen: SW_TARGET,
          before: SW_TARGET_LAST,
      text: l(
        'You have built it five ways. Against …d5 the wall is f4–e3–d4–c3; against …g6 without …d5, switch to e4. Next you learn what the wall is for.',
        'Lo construiste de cinco maneras. Contra …d5 el muro es f4-e3-d4-c3; contra …g6 sin …d5, cambia a e4. Ahora aprenderás para qué sirve el muro.',
      ),
      marks: marks('key', 'c3 d4 e3 f4 e5'),
    },
  ],
}

export const STONEWALL: Lesson[] = [
  STONEWALL_SETUP,
  {
    id: 'stonewall-1',
    category: 'systems',
    system: 'stonewall',
    level: 2,
    side: 'w',
    title: l('The Stonewall: build the wall', 'El Stonewall: construye el muro'),
    intro: l(
      'The Stonewall is a dark-square wall: d4, e3, f4 and later c3. It is simple to learn, but every move has a job — especially the quiet knight on d2.',
      'El Stonewall es un muro de casillas negras: d4, e3, f4 y luego c3. Es fácil de aprender, pero cada jugada tiene un trabajo, especialmente el tranquilo caballo de d2.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SW_SETUP,
          before: SW_SETUP_LAST,
        text: l(
          'd4 and e3 look modest. Then Bd3 points at the king before f4 locks the wall. Yes, e3 cages the c1 bishop for now; that is the price you pay for a centre Black cannot simply kick away.',
          'd4 y e3 parecen modestos. Luego Ad3 apunta al rey antes de que f4 cierre el muro. Sí, e3 encierra por ahora al alfil de c1; ese es el precio por un centro que las negras no pueden expulsar fácilmente.',
        ),
        arrows: [...arrows('key', 'd2d4 e2e3 f2f4'), ...arrows('route', 'f1d3')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: SW_WALL,
          before: SW_WALL_LAST,
        text: l(
          'The wall is complete on dark squares: c3, d4, e3 and f4. Those pawns control e5, so your knight dreams of living there. The wall is strong because it attacks squares, not because it is pretty.',
          'El muro queda completo en casillas negras: c3, d4, e3 y f4. Esos peones controlan e5, así que tu caballo sueña con vivir ahí. El muro es fuerte porque ataca casillas, no porque sea bonito.',
        ),
        marks: marks('key', 'c3 d4 e3 f4 e5'),
      },
      {
        kind: 'quiz',
        fen: SW_WALL,
          before: SW_WALL_LAST,
        text: l('Why does the queen’s knight go to d2 before the wall is finished?', '¿Por qué el caballo de dama va a d2 antes de terminar el muro?'),
        options: [
          l('It leaves c3 free for the pawn, which is its main job here', 'Deja c3 libre para el peón, que es su función principal aquí'),
          l('It guards e4, so Black cannot plant a knight there for free', 'Protege e4, para que las negras no planten allí un caballo gratis'),
          l('It supports an immediate e3-e4 push to open the centre', 'Apoya un avance inmediato e3-e4 para abrir el centro'),
        ],
        answer: 1,
        why: l(
          'e4 is the hole in your wall. Nd2 covers it before Black uses it; without that guard, …Ne4 can become a permanent counterweight. The quiet move protects the whole system’s balance.',
          'e4 es el agujero del muro. Cd2 lo cubre antes de que las negras lo usen; sin esa guardia, …Ce4 puede ser un contrapeso permanente. La jugada tranquila protege el equilibrio de todo el sistema.',
        ),
        marks: marks('key', 'e4 d2'),
      },
      {
        kind: 'concept',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l(
          'The dream position. Knights sit on d2 and f3, the bishop on d3 sees h7, and White has castled. Next comes Ne5, then the rook and queen swing toward Black’s king.',
          'La posición soñada. Los caballos están en d2 y f3, el alfil de d3 ve h7 y las blancas ya enrocaron. Después viene Ce5, y luego torre y dama se balancean hacia el rey negro.',
        ),
        arrows: [...arrows('plan', 'f3e5 f1f3 d1h5'), ...arrows('threat', 'd3h7')],
        marks: marks('key', 'e5 h7'),
      },
      {
        kind: 'concept',
        fen: SW_C5,
          before: SW_C5_LAST,
        text: l(
          'When Black hits the wall with c5, answer c3 — do not panic and do not grab without a reason. The point is to keep d4 standing. If the capture comes later, recapture with the e-pawn when you can.',
          'Cuando las negras golpean el muro con c5, responde c3: no entres en pánico ni captures sin razón. La idea es mantener d4 en pie. Si luego cambian, recaptura con el peón e cuando puedas.',
        ),
        arrows: arrows('key', 'c2c3'),
        marks: marks('key', 'd4 c3'),
      },
      {
        kind: 'puzzle',
        fen: SW_NE4,
          before: SW_NE4_LAST,
        text: l('Black jumped into e4 too early. Show why your wall was guarded.', 'Las negras saltaron a e4 demasiado pronto. Muestra por qué tu muro estaba vigilado.'),
        moves: uci(SW_NE4, 'Nxe4 dxe4 Bxe4'),
        why: l(
          'Nxe4! starts the correct sequence. After …dxe4, Bxe4 wins the pawn back and White keeps a clean extra central pawn. The d2 knight was not passive — it was watching the system’s front door.',
          '¡Cxe4! inicia la secuencia correcta. Tras …dxe4, Axe4 recupera el peón y las blancas conservan un peón central extra limpio. El caballo de d2 no era pasivo: vigilaba la puerta principal del sistema.',
        ),
        arrows: arrows('key', 'd2e4 d3e4'),
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l('What is the Stonewall’s biggest positional cost?', '¿Cuál es el mayor coste posicional del Stonewall?'),
        options: [
          l('The f4 pawn weakens the g1-a7 diagonal for the king', 'El peón de f4 debilita la diagonal g1-a7 del rey'),
          l('The c1 bishop is bad and e4 is a lasting hole', 'El alfil de c1 es malo y e4 es un agujero duradero'),
          l('The d3 bishop is cut off by the pawns on d4 and e3', 'El alfil de d3 queda bloqueado por los peones de d4 y e3'),
        ],
        answer: 1,
        why: l(
          'The wall sits on dark squares, so the light-squared bishop starts with little scope and e4 has no pawn guard. You accept both defects because e5, the king attack and the solid centre compensate.',
          'El muro ocupa casillas negras, así que el alfil de casillas claras empieza con poco alcance y e4 no tiene peón que lo guarde. Aceptas ambos defectos porque e5, el ataque al rey y el centro sólido compensan.',
        ),
        marks: marks('weak', 'e4 c1'),
      },
      {
        kind: 'concept',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l(
          'Black’s counterplay is logical: hit d4 with c5, occupy e4, trade your good d3 bishop, or lock you with …f5. The antidote is patience: guard e4, keep d4, and improve slowly before sacrificing.',
          'El contrajuego negro es lógico: golpear d4 con c5, ocupar e4, cambiar tu buen alfil de d3 o cerrarte con …f5. El antídoto es paciencia: guarda e4, conserva d4 y mejora despacio antes de sacrificar.',
        ),
        arrows: arrows('threat', 'c5d4 f6e4 f7f5'),
        marks: marks('key', 'd4 e4'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: SW_SETUP_LINE,
        notes: SW_MAIN_NOTES,
        theirNotes: SW_MAIN_THEIRS,
        text: l('Get there yourself: build the dream Stonewall position from move one, without help.', 'Llega tú mismo: construye la posición soñada del Stonewall desde la primera jugada, sin ayuda.'),
      },
      {
        kind: 'puzzle',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l('The wall is complete. Occupy the square it was built to control.', 'El muro está completo. Ocupa la casilla que fue construido para controlar.'),
        moves: uci(SW_BASE, 'Ne5'),
        why: l(
          'Ne5! is the point of the whole structure. Your pawns guard the square, the knight cannot be chased by a pawn, and the attack starts revolving around h7.',
          '¡Ce5! es la idea de toda la estructura. Tus peones defienden la casilla, ningún peón puede expulsar al caballo y el ataque empieza a girar alrededor de h7.',
        ),
        arrows: arrows('key', 'f3e5'),
        marks: marks('key', 'e5 h7'),
      },
    ],
  },
  {
    id: 'stonewall-2',
    category: 'systems',
    system: 'stonewall',
    level: 3,
    side: 'w',
    title: l('Stonewall plans: lift and break', 'Planes del Stonewall: sube y rompe'),
    intro: l(
      'Once the wall stands, the game becomes a timing exercise. Lift the rook, plant the knight, choose the right pawn capture, and know when the shocking e4 break beats slow attacking.',
      'Cuando el muro está en pie, la partida es un ejercicio de sincronización. Sube la torre, planta el caballo, elige la captura correcta y aprende cuándo la ruptura e4 supera al ataque lento.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l(
          'The first attacking station is Ne5. It attacks f7, c6 and g6, but its real value is space: Black’s pieces must twist around it. Do not fear a trade — the recapture often changes the wall in your favour.',
          'La primera estación de ataque es Ce5. Ataca f7, c6 y g6, pero su verdadero valor es el espacio: las piezas negras deben retorcerse alrededor. No temas el cambio; la recaptura suele transformar el muro a tu favor.',
        ),
        arrows: arrows('key', 'f3e5'),
        marks: marks('key', 'e5 c6 f7 g6'),
      },
      {
        kind: 'quiz',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l('Why can a capture on e5 actually help White’s attack?', '¿Por qué una captura en e5 puede ayudar al ataque blanco?'),
        options: [
          l('The f-pawn recaptures, drives away f6 defenders and keeps a wedge on e5', 'El peón f recaptura, expulsa a los defensores de f6 y deja una cuña en e5'),
          l('Recapturing with the d-pawn gives White a free d4 square for a knight', 'Recapturar con el peón d deja a las blancas la casilla d4 libre para un caballo'),
          l('It trades off Black’s best minor piece and simplifies toward an endgame', 'Cambia la mejor pieza menor negra y simplifica hacia un final'),
        ],
        answer: 0,
        why: l(
          'After fxe5 the pawn is no longer back on f4: it is a wedge inside Black’s half of the board. If Black’s knight must leave f6, h7 loses its best guard and the queen-and-bishop attack becomes real.',
          'Tras fxe5 el peón ya no está atrás en f4: es una cuña dentro del campo negro. Si el caballo negro debe abandonar f6, h7 pierde a su mejor guardia y el ataque de dama y alfil se vuelve real.',
        ),
        marks: marks('key', 'e5 f6 h7'),
      },
      {
        kind: 'concept',
        fen: SW_R3,
          before: SW_R3_LAST,
        text: l(
          'The rook lift is the Stonewall’s signature move. Because the f-pawn advanced, the rook can climb Rf3 and slide to h3. Suddenly h7 is hit by rook, bishop and soon the queen.',
          'La subida de torre es la firma del Stonewall. Como el peón f avanzó, la torre puede subir a f3 y deslizarse a h3. De pronto h7 es atacado por torre, alfil y pronto la dama.',
        ),
        arrows: [...arrows('route', 'f1f3 f3h3'), ...arrows('threat', 'h3h7 d3h7')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'puzzle',
        fen: SW_E4,
          before: SW_E4_LAST,
        text: l('Black weakened the king with …g6. Break the wall open at the perfect moment.', 'Las negras debilitaron al rey con …g6. Rompe el centro en el momento perfecto.'),
        moves: uci(SW_E4, 'e4'),
        why: l(
          'e4! is the hidden second plan. When Black spends time patching the king, the centre is under-defended. Opening it activates the quiet pieces behind the wall before Black can reorganise.',
          '¡e4! es el segundo plan oculto. Cuando las negras gastan tiempo remendando al rey, el centro queda mal defendido. Abrirlo activa las piezas tranquilas detrás del muro antes de que se organicen.',
        ),
        arrows: arrows('key', 'e3e4'),
        marks: marks('key', 'd5 e6'),
      },
      {
        kind: 'puzzle',
        fen: SW_C5,
          before: SW_C5_LAST,
        text: l('Black just challenged d4 with …c5. Give the wall its missing brick.', 'Las negras acaban de desafiar d4 con …c5. Pon al muro el ladrillo que falta.'),
        moves: uci(SW_C5, 'c3'),
        why: l(
          'c3! reinforces d4 instead of releasing the tension. The Stonewall only works while its central brick stands; after that, you can develop calmly and choose the right recapture later.',
          '¡c3! refuerza d4 en vez de soltar la tensión. El Stonewall solo funciona mientras su ladrillo central siga en pie; después puedes desarrollarte con calma y elegir la recaptura correcta más tarde.',
        ),
        arrows: arrows('key', 'c2c3'),
        marks: marks('key', 'd4 c3'),
      },
      {
        kind: 'quiz',
        fen: SW_C5,
          before: SW_C5_LAST,
        text: l('Why is c3 usually better than grabbing on c5?', '¿Por qué c3 suele ser mejor que capturar en c5?'),
        options: [
          l('Taking gives Black free development and removes White’s central control', 'Capturar regala desarrollo a las negras y elimina el control central blanco'),
          l('dxc5 is bad mainly because White cannot hold the extra pawn afterwards', 'dxc5 es malo sobre todo porque las blancas no pueden conservar luego el peón de más'),
          l('c3 prepares b2-b4 so White can switch play to the queenside instead', 'c3 prepara b2-b4 para que las blancas trasladen el juego al flanco de dama'),
        ],
        answer: 0,
        why: l(
          'Your d4 pawn is the heart of the wall. Trading it without need lets Black recapture with a developing piece and opens the game while your attacking pieces are still at home.',
          'Tu peón d4 es el corazón del muro. Cambiarlo sin necesidad permite a las negras recapturar desarrollando una pieza y abre la partida cuando tus piezas de ataque aún están en casa.',
        ),
        marks: marks('key', 'd4 c5'),
      },
      {
        kind: 'concept',
        fen: SW_KID,
          before: SW_KID_LAST,
        text: l(
          'If Black never puts a pawn on d5, the wall has nothing to lean on. Change gears: c3 supports the centre, then e4 and e5 claim space. The system is a structure, not a religion.',
          'Si las negras nunca ponen un peón en d5, el muro no tiene apoyo. Cambia de marcha: c3 sostiene el centro, luego e4 y e5 reclaman espacio. El sistema es una estructura, no una religión.',
        ),
        arrows: arrows('plan', 'e4e5'),
        marks: marks('key', 'd4 e4 e5'),
      },
      {
        kind: 'quiz',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l('What should you do before launching a Stonewall sacrifice?', '¿Qué debes hacer antes de lanzar un sacrificio Stonewall?'),
        options: [
          l('Check that h7 is truly short of defenders and your queen or rook can join', 'Comprobar que h7 realmente tiene pocos defensores y que tu dama o torre pueden unirse'),
          l('Bring the c1 bishop out first so every white piece is fully developed', 'Sacar primero el alfil de c1 para que todas las piezas blancas estén desarrolladas'),
          l('Count material: only sacrifice if you can regain the piece within two moves', 'Contar material: sacrificar solo si puedes recuperar la pieza en dos jugadas'),
        ],
        answer: 0,
        why: l(
          'The Stonewall attack works when defenders disappear, usually the knight on f6, and when your heavy pieces can actually reach the h-file. A sacrifice without those facts is only donated material.',
          'El ataque Stonewall funciona cuando los defensores desaparecen, normalmente el caballo de f6, y cuando tus piezas pesadas pueden llegar de verdad a la columna h. Sin esos hechos, el sacrificio solo regala material.',
        ),
        arrows: arrows('threat', 'd3h7 f1f3'),
        marks: marks('key', 'f6 h7'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: SW_R3_WALK,
        notes: SW_R3_NOTES,
        theirNotes: SW_R3_THEIRS,
        text: l('Get there yourself: build the wall, plant the knight and lift the rook from the starting position.', 'Llega tú mismo: construye el muro, planta el caballo y sube la torre desde la posición inicial.'),
      },
      {
        kind: 'puzzle',
        fen: SW_LIFT_ATTACK,
          before: SW_LIFT_ATTACK_LAST,
        text: l('The rook lift has dragged Black’s knight away. Finish the attacking calculation.', 'La subida de torre alejó al caballo negro. Termina el cálculo de ataque.'),
        moves: uci(SW_LIFT_ATTACK, 'Bxh7+ Kxh7 Rh3+ Kg8 Ng6'),
        why: l(
          'Bxh7+! opens the king because the rook can swing across with check. Rh3+ forces it back, and Ng6 attacks the queen while the mate net tightens.',
          '¡Axh7+! abre al rey porque la torre puede cruzar con jaque. Th3+ lo obliga a volver y Cg6 ataca a la dama mientras la red de mate se cierra.',
        ),
        arrows: arrows('key', 'd3h7 f3h3 e5g6'),
        marks: marks('key', 'h7 h3 g6'),
      },
    ],
  },
  {
    id: 'stonewall-3',
    category: 'systems',
    system: 'stonewall',
    level: 4,
    side: 'w',
    title: l('Stonewall traps and king hunts', 'Trampas y cazas del rey del Stonewall'),
    intro: l(
      'Stonewall tactics punish one mistake again and again: Black removes the f6 defender while your bishop, knight, queen or rook are all looking at h7. Learn the finishes.',
      'Las tácticas del Stonewall castigan una vez tras otra el mismo error: las negras retiran al defensor de f6 mientras alfil, caballo, dama o torre miran h7. Aprende los finales.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SW_GREEK_START,
          before: SW_GREEK_START_LAST,
        text: l(
          'The alarm bells: White’s knight sits on g5, the bishop sees h7, Black’s f-pawn has moved and the f6 knight is gone. The king looks castled, but its wall is full of cracks.',
          'Las alarmas suenan: el caballo blanco está en g5, el alfil ve h7, el peón f negro se movió y el caballo de f6 desapareció. El rey parece enrocado, pero su muro está lleno de grietas.',
        ),
        arrows: [...arrows('threat', 'd3h7 g5h7'), ...arrows('key', 'd1h5')],
        marks: marks('weak', 'h7 g6 f6'),
      },
      {
        kind: 'puzzle',
        fen: SW_GREEK_START,
          before: SW_GREEK_START_LAST,
        text: l('Open the king. Start the Greek-gift mechanism.', 'Abre al rey. Inicia el mecanismo del regalo griego.'),
        moves: uci(SW_GREEK_START, 'Bxh7+ Kh8'),
        why: l(
          'Bxh7+! removes the last pawn in front of the king. Black cannot capture it because the knight on g5 guards h7, so the king must retreat into the corner — exactly where the finish wants it.',
          '¡Axh7+! elimina el último peón delante del rey. Las negras no pueden capturarlo porque el caballo de g5 defiende h7, así que el rey debe retroceder a la esquina, justo donde lo quiere el final.',
        ),
        arrows: arrows('key', 'd3h7 g5h7'),
        marks: marks('key', 'h7 h8'),
      },
      {
        kind: 'puzzle',
        fen: SW_GREEK_CONTINUE,
          before: SW_GREEK_CONTINUE_LAST,
        text: l('Finish the calculation. Black tries to buy time with the d-pawn.', 'Termina el cálculo. Las negras intentan ganar tiempo con el peón d.'),
        moves: uci(SW_GREEK_CONTINUE, 'Qh5 d3 Bg6+ Kg8 Qh7'),
        why: l(
          'Qh5! ignores the distraction because mate is faster. Bg6+ drags the king back and Qh7 ends it: the queen is protected by the knight on g5.',
          '¡Dh5! ignora la distracción porque el mate es más rápido. Ag6+ arrastra al rey de vuelta y Dh7 termina: la dama está protegida por el caballo de g5.',
        ),
        arrows: arrows('key', 'd1h5 h7g6 h5h7'),
        marks: marks('key', 'h7 g6'),
      },
      {
        kind: 'puzzle',
        fen: SW_ROOK_MATE,
          before: SW_ROOK_MATE_LAST,
        text: l('Your rook is already on h3 and Black grabbed the e5 pawn. Punish the empty h-file.', 'Tu torre ya está en h3 y las negras tomaron el peón e5. Castiga la columna h vacía.'),
        moves: uci(SW_ROOK_MATE, 'Bxh7+ Kh8 Bg6+ Kg8 Qh5 Bg5 Qh7'),
        why: l(
          'The bishop does not need to live. Bxh7+ and Bg6+ clear the queen’s road while the rook waits on h3. When the bishop blocks on g5, Qh7 is still mate because the whole h-file is yours.',
          'El alfil no necesita sobrevivir. Axh7+ y Ag6+ limpian el camino de la dama mientras la torre espera en h3. Cuando el alfil se interpone en g5, Dh7 sigue siendo mate porque toda la columna h es tuya.',
        ),
        arrows: arrows('key', 'd3h7 h7g6 d1h5 h5h7'),
        marks: marks('key', 'h7 h3'),
      },
      {
        kind: 'puzzle',
        fen: SW_NG6,
          before: SW_NG6_LAST,
        text: l('Black tried to wall the queen out with …g6 and …f6. Rip the wall down.', 'Las negras intentaron cerrar a la dama con …g6 y …f6. Derriba ese muro.'),
        moves: uci(SW_NG6, 'Nxg6 Rf7 Rf3'),
        why: l(
          'Nxg6! tears open the dark squares around the king. Black prefers Rf7 to taking the knight, but now Rf3 adds the heavyweight. The attack continues because every piece was already aiming there.',
          '¡Cxg6! rompe las casillas negras alrededor del rey. Las negras prefieren Tf7 a capturar el caballo, pero ahora Tf3 añade la pieza pesada. El ataque continúa porque todas las piezas ya apuntaban allí.',
        ),
        arrows: arrows('key', 'e5g6 f1f3 f3h3'),
        marks: marks('weak', 'g6 h7 f6'),
      },
      {
        kind: 'quiz',
        fen: SW_NG6,
          before: SW_NG6_LAST,
        text: l('What do the winning Stonewall tactics have in common?', '¿Qué tienen en común las tácticas ganadoras del Stonewall?'),
        options: [
          l('The f6 defender disappears and several white pieces already aim at the king', 'El defensor de f6 desaparece y varias piezas blancas ya apuntan al rey'),
          l('Black has already played ...g6, so the dark squares are automatically lost', 'Las negras ya jugaron ...g6, así que las casillas oscuras están perdidas automáticamente'),
          l('White first trades the bad c1 bishop, then the attack runs almost by itself', 'Las blancas cambian primero el alfil malo de c1 y luego el ataque marcha casi solo'),
        ],
        answer: 0,
        why: l(
          'The pattern is coordination plus absence of defence. If the knight still guards h7 from f6, or …f5 can block the bishop, slow down. If those defenders vanish, calculate the sacrifice.',
          'El patrón es coordinación más ausencia de defensa. Si el caballo aún guarda h7 desde f6, o …f5 puede bloquear al alfil, reduce la velocidad. Si esos defensores desaparecen, calcula el sacrificio.',
        ),
        marks: marks('key', 'f6 h7 g6'),
      },
      {
        kind: 'concept',
        fen: SW_BASE,
          before: SW_BASE_LAST,
        text: l(
          'Do not fall in love with the sacrifice. If Black keeps the knight on f6, controls h7, or blocks the bishop, improve the worst piece first — often the c1 bishop — and wait for the trigger.',
          'No te enamores del sacrificio. Si las negras mantienen el caballo en f6, controlan h7 o bloquean al alfil, mejora primero la peor pieza, normalmente el alfil de c1, y espera el detonante.',
        ),
        arrows: arrows('route', 'c1d2 d2e1 e1h4'),
        marks: marks('weak', 'c1'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: SW_NG6_WALK,
        notes: SW_NG6_NOTES,
        theirNotes: SW_NG6_THEIRS,
        text: l('Get there yourself: reach the queen-and-knight attacking position that makes Nxg6 possible.', 'Llega tú mismo: alcanza la posición de ataque con dama y caballo que hace posible Cxg6.'),
      },
      {
        kind: 'puzzle',
        fen: SW_NG6_BREAK,
          before: SW_NG6_BREAK_LAST,
        text: l('Black’s rook is tied to f7 and the bishop retreated. Rip the centre open.', 'La torre negra quedó atada a f7 y el alfil retrocedió. Rompe el centro.'),
        moves: uci(SW_NG6_BREAK, 'f5'),
        why: l(
          'f5! attacks the e6 defender while the queen and knight suffocate the king. When the centre opens, Black’s uncoordinated pieces cannot cover both wings.',
          '¡f5! ataca al defensor de e6 mientras dama y caballo ahogan al rey. Cuando el centro se abre, las piezas descoordinadas no pueden cubrir ambos flancos.',
        ),
        arrows: arrows('key', 'f4f5'),
        marks: marks('weak', 'e6 g6 h7'),
      },
    ],
  },
]

export const STONEWALL_INFO: SystemInfo = {
  id: 'stonewall',
  side: 'w',
  family: 'white-d4',
  name: { en: 'Stonewall Attack', es: 'Ataque Stonewall' },
  tagline: { en: 'Build a dark-square wall, plant the knight, and lift the rook', es: 'Construye un muro de casillas negras, planta el caballo y sube la torre' },
}
