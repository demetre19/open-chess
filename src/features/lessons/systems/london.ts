import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the London System" + "How to WIN with the London System",
// Remote Chess Academy "London System Every Single Line Explained", Georgiev "Fighting the London
// System" (what Black aims for), Sawyer "London 2.Bf4 Tactics". All teaching text is original.

const SETUP = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6')
const SETUP_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6')
const PYRAMID = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2')
const PYRAMID_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2')
const E5_FIGHT = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7')
const E5_FIGHT_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7')
const QB6 = after('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6')
const QB6_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6')
const L2_BIND = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Bd7 f4')
const L2_BIND_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Bd7 f4')
const L2_ATTACK = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 cxd4 exd4 Ne8 f4 f6')
const L2_ATTACK_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 cxd4 exd4 Ne8 f4 f6')
const L2_HFILE = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 c5 c3 Nc6 Nbd2')
const L2_HFILE_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 c5 c3 Nc6 Nbd2')
const L2_QB6_DEEP = after('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2')
const L2_QB6_DEEP_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2')
const L2_BF5 = after('d4 d5 Bf4 Bf5 c4 e6 Qb3 b6 Nc3 Nf6')
const L2_BF5_LAST = lastMoveOf('d4 d5 Bf4 Bf5 c4 e6 Qb3 b6 Nc3 Nf6')
const L2_BF5_TRAP = after('d4 d5 Bf4 Bf5 c4 dxc4 Nc3 b5')
const L2_BF5_TRAP_LAST = lastMoveOf('d4 d5 Bf4 Bf5 c4 dxc4 Nc3 b5')
const L2_G6 = after('d4 Nf6 Bf4 g6 Nc3 Bg7 e4 d6 Qd2 O-O O-O-O c5 Bh6')
const L2_G6_LAST = lastMoveOf('d4 Nf6 Bf4 g6 Nc3 Bg7 e4 d6 Qd2 O-O O-O-O c5 Bh6')
const L3_BAIT = after('d4 d5 Bf4 c5 e3 Nc6 Nc3 Qb6 Nf3')
const L3_BAIT_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 Nc3 Qb6 Nf3')
const L3_POISON = after('d4 d5 Bf4 c5 e3 Nc6 Nc3 Qb6 Nf3 Qxb2')
const L3_POISON_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 Nc3 Qb6 Nf3 Qxb2')
const L3_FORK = after('d4 d5 Bf4 c5 e3 Nc6 Nc3 Nf6 Nb5 e6')
const L3_FORK_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 Nc3 Nf6 Nb5 e6')
const L3_OVERLOAD = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Re8 Ne5 Nd7')
const L3_OVERLOAD_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Re8 Ne5 Nd7')
const L3_HFILE = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Nxe5 dxe5 Nd7')
const L3_HFILE_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Nxe5 dxe5 Nd7')


// the setup from move one — played by hand, guided first, then from memory, then against the
// replies that change it. Every line here is also what the London drill walks.
const MAIN = 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'
const MAIN_NOTES = {
  0: l('d4 claims the centre and opens the road for the dark-squared bishop.', 'd4 ocupa el centro y abre el camino al alfil de casillas negras.'),
  2: l('The bishop leaves now — before e3 shuts its door. This move order is the London.', 'El alfil sale ya, antes de que e3 le cierre la puerta. Este orden es el London.'),
  4: l('e3 backs up d4 and opens the light-squared bishop’s diagonal.', 'e3 sostiene d4 y abre la diagonal del alfil de casillas blancas.'),
  6: l('The knight guards d4 and eyes e5 — the square the whole system fights for.', 'El caballo protege d4 y mira a e5, la casilla por la que lucha todo el sistema.'),
  8: l('Black offers a bishop trade: slide back to g3. If Black takes, hxg3 opens your h-file.', 'Las negras ofrecen cambiar alfiles: retrocede a g3. Si cambian, hxg3 te abre la columna h.'),
  10: l('The second bishop aims at h7 — straight at the castled king.', 'El segundo alfil apunta a h7, directo al rey enrocado.'),
  12: l('c3 completes the pyramid c3–d4–e3: d4 can never be undermined.', 'c3 completa la pirámide c3–d4–e3: d4 ya no se puede socavar.'),
  14: l('The knight goes to d2, not c3 — c3 belongs to the pawn, and from d2 it backs e4 and f3.', 'El caballo va a d2, no a c3: c3 es del peón, y desde d2 apoya e4 y f3.'),
}
const G6 = 'd4 Nf6 Bf4 g6 Nc3 Bg7 e4 d6 Qd2 O-O O-O-O'
const G6_NOTES = {
  0: l('Same first move: d4.', 'La misma primera jugada: d4.'),
  2: l('Against …Nf6 the bishop still comes out first.', 'Contra …Cf6 el alfil sigue saliendo primero.'),
  4: l('Not automatic c3: no …d5 pawn needs support, so Nc3 fights for e4 and prepares the big centre.', 'No el automático c3: ningún peón …d5 necesita apoyo, así que Cc3 lucha por e4 y prepara el gran centro.'),
  6: l('Not e3 this time: …g6 means no …d5 fight for e4, so the centre is free — take it. e4+d4 cramps the fianchetto bishop, and e5 next can kick the f6 knight. The pyramid is for …d5 setups.', 'No e3 esta vez: …g6 significa que no habrá lucha de …d5 por e4, así que el centro está libre; tómalo. e4+d4 asfixia al alfil del fianchetto y e5 puede expulsar al caballo de f6. La pirámide es para estructuras con …d5.'),
  8: l('Not automatic Bd3: opposite-side castling is coming, so Qd2 connects queen and bishop for the Bh6 exchange.', 'No el automático Ad3: viene el enroque en flancos opuestos, así que Dd2 une dama y alfil para el cambio Ah6.'),
  10: l('Not the usual short castling: Black’s fianchetto invites a pawn race, so your king goes long and the h-pawn can sprint.', 'No el enroque corto habitual: el fianchetto negro invita a una carrera de peones, así que tu rey va largo y el peón h puede correr.'),
}
const C5 = 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3'
const C5_NOTES = {
  0: l('d4 — the start never changes.', 'd4: el inicio no cambia nunca.'),
  2: l('Bf4, even against an early …c5.', 'Af4, incluso contra un …c5 temprano.'),
  4: l('Do not take on c5 — e3 keeps d4 solid and develops.', 'No captures en c5: e3 mantiene d4 sólido y desarrolla.'),
  6: l('c3: the pyramid again, so …cxd4 never wins anything.', 'c3: otra vez la pirámide, así …cxd4 no gana nada.'),
  8: l('Not quiet Nf3: …Qb6 hits b2 now, so Qb3 covers it and challenges the queen before development continues.', 'No el tranquilo Cf3: …Db6 ataca b2 ahora, así que Db3 lo cubre y desafía a la dama antes de seguir desarrollando.'),
}
const BF5 = 'd4 d5 Bf4 Bf5 c4'
const BF5_NOTES = {
  0: l('d4.', 'd4.'),
  2: l('Bf4 — Black copies you with …Bf5.', 'Af4: las negras te copian con …Af5.'),
  4: l('Not automatic e3: the bishop left b7 loose, so c4 prepares Qb3 and confronts Black immediately.', 'No el automático e3: el alfil dejó suelto b7, así que c4 prepara Db3 y enfrenta a las negras enseguida.'),
}
const START = after('')
const START_LAST = lastMoveOf('')
const L1_E5_BREAK = after(`${MAIN} e5`)
const L1_E5_BREAK_LAST = lastMoveOf(`${MAIN} e5`)
const L2_BIND_WALK = `${MAIN} Qe7 Ne5 Bd7 f4`
const L2_BIND_NOTES = {
  ...MAIN_NOTES,
  16: l('The knight takes e5 before Black’s freeing …e5 break can appear.', 'El caballo toma e5 antes de que pueda aparecer la liberadora …e5 negra.'),
  18: l('f4 feeds the knight and keeps the bind even if Black trades pieces.', 'f4 alimenta al caballo y mantiene la presión aunque las negras cambien piezas.'),
}
const L2_BISHOP_SAVE = after(`${L2_BIND_WALK} a6`)
const L2_BISHOP_SAVE_LAST = lastMoveOf(`${L2_BIND_WALK} a6`)
const L2_A_FILE = after('d4 d5 Bf4 Bf5 c4 dxc4 Nc3 b5 e4 Bd7 a4 a6')
const L2_A_FILE_LAST = lastMoveOf('d4 d5 Bf4 Bf5 c4 dxc4 Nc3 b5 e4 Bd7 a4 a6')
const L3_OVERLOAD_WALK = `${MAIN} Re8 Ne5 Nd7`
const L3_OVERLOAD_NOTES = {
  ...MAIN_NOTES,
  16: l('The knight occupies e5 again. If …Nd7 blocks the queen, d6 becomes tactically vulnerable.', 'El caballo ocupa e5 otra vez. Si …Cd7 bloquea a la dama, d6 se vuelve tácticamente vulnerable.'),
}
const MAIN_THEIRS = {
  1: l('Black claims the centre and accepts a target on d5; Bf4 develops your bishop outside the coming chain.', 'Las negras toman el centro y aceptan un objetivo en d5; Af4 desarrolla tu alfil fuera de la futura cadena.'),
  3: l('Black develops toward e4 and prepares castling; it does not contest your bishop, so e3 quietly builds the pyramid.', 'Las negras desarrollan hacia e4 y preparan el enroque; no molestan a tu alfil, así que e3 construye la pirámide.'),
  5: l('Black shores up d5 and frees the f8-bishop; the cost is a locked c8-bishop, while Nf3 strengthens your grip on e5.', 'Las negras afirman d5 y liberan el alfil f8; el coste es un alfil c8 encerrado, mientras Cf3 refuerza tu control de e5.'),
  7: l('Black offers a bishop trade to remove your best attacker; it surrenders the h-file if taken, so Bg3 keeps the pressure.', 'Las negras ofrecen cambiar alfiles para eliminar tu mejor atacante; ceden la columna h si toman, así que Ag3 mantiene la presión.'),
  9: l('Black castles into safety before counterattacking; the king becomes a target too, and Bd3 immediately points at h7.', 'Las negras enrocan antes de contraatacar; el rey también se vuelve objetivo, y Ad3 apunta enseguida a h7.'),
  11: l('Black strikes your d4 base before you settle; it loosens their own centre, and c3 makes the pyramid indestructible.', 'Las negras golpean tu base d4 antes de que te instales; afloja su propio centro, y c3 hace indestructible la pirámide.'),
  13: l('Black increases pressure on d4 and eyes e5; it costs time for the freeing ...e5, while Nbd2 finishes your setup.', 'Las negras aumentan la presión sobre d4 y miran e5; pierden tiempo para la liberadora ...e5, mientras Cbd2 completa tu estructura.'),
}
const G6_THEIRS = {
  1: l('Black develops and prevents e4; it delays a central commitment, so Bf4 still claims the active bishop first.', 'Las negras desarrollan e impiden e4; retrasan el compromiso central, así que Af4 reclama primero el alfil activo.'),
  3: l('Black prepares a fianchetto and a flexible centre; it gives you time, so Nc3 switches to the big e4 centre.', 'Las negras preparan un fianchetto y un centro flexible; te regalan tiempo, así que Cc3 cambia al gran centro con e4.'),
  5: l('Black puts the bishop on the long diagonal and eyes d4; it costs another tempo, and e4 grabs the centre first.', 'Las negras colocan el alfil en la gran diagonal y miran d4; cuesta otro tiempo, y e4 toma primero el centro.'),
  7: l('Black supports ...e5 and keeps the centre compact; it leaves Black cramped, and Qd2 starts your attacking battery.', 'Las negras apoyan ...e5 y mantienen compacto el centro; quedan estrechas, y Dd2 inicia tu batería de ataque.'),
  9: l('Black castles behind the fianchetto before counterplay; the king becomes the target, and long castling starts your pawn race.', 'Las negras enrocan tras el fianchetto antes del contrajuego; el rey se vuelve objetivo, y el enroque largo inicia tu carrera de peones.'),
}
const C5_THEIRS = {
  1: MAIN_THEIRS[1],
  3: l('Black attacks d4 before your pyramid exists; it loosens the centre, so e3 simply reinforces instead of grabbing.', 'Las negras atacan d4 antes de que exista tu pirámide; aflojan el centro, así que e3 simplemente refuerza sin capturar.'),
  5: l('Black adds a second attacker to d4; it spends time before development is complete, and c3 makes your centre untouchable.', 'Las negras añaden un segundo atacante contra d4; gastan tiempo sin completar desarrollo, y c3 hace intocable tu centro.'),
  7: l('Black hits b2 and pressures d4; the queen leaves home early, so Qb3 covers everything and challenges her.', 'Las negras golpean b2 y presionan d4; la dama sale pronto, así que Db3 cubre todo y la desafía.'),
}
const BF5_THEIRS = {
  1: MAIN_THEIRS[1],
  3: l('Black copies your active bishop and eyes c2; it abandons b7, so c4 switches the attack to that loose pawn.', 'Las negras copian tu alfil activo y miran c2; abandonan b7, así que c4 cambia el ataque hacia ese peón suelto.'),
}
const L2_BIND_THEIRS = {
  ...MAIN_THEIRS,
  15: l('Black prepares ...e5 and lines the queen behind it; the slow plan lets Ne5 occupy the key square first.', 'Las negras preparan ...e5 y colocan la dama detrás; el plan lento permite que Ce5 ocupe primero la casilla clave.'),
  17: l('Black defends c6 and finishes development; the bishop stays passive, and f4 keeps your knight supplied.', 'Las negras defienden c6 y terminan el desarrollo; el alfil queda pasivo, y f4 mantiene alimentado tu caballo.'),
}
const L3_OVERLOAD_THEIRS = {
  ...MAIN_THEIRS,
  15: l('Black centralises the rook and prepares ...e5; it costs the f7 guard, so Ne5 tightens your bind before the break.', 'Las negras centralizan la torre y preparan ...e5; cuesta la defensa de f7, así que Ce5 aprieta tu presión antes de la ruptura.'),
  17: l('Black challenges the knight and blocks the queen’s protection of d6; that defensive contortion is exactly what your next tactic punishes.', 'Las negras desafían al caballo y bloquean la protección de d6 por la dama; esa contorsión defensiva es justo lo que castiga tu próxima táctica.'),
}
const L3_NH5_TRAP = after(`${MAIN} Re8 Ne5 Nh5`)
const L3_NH5_TRAP_LAST = lastMoveOf(`${MAIN} Re8 Ne5 Nh5`)

const LONDON_SETUP: Lesson = {
  id: 'london-setup',
  category: 'systems',
  system: 'london',
  level: 1,
  side: 'w',
  title: l('Build the London from move one', 'Construye el London desde la primera jugada'),
  intro: l(
    'Before any plan, the setup has to live in your hands. You will play it yourself from the very first move: first following the arrows, then from memory, then against the replies that change it.',
    'Antes de cualquier plan, la estructura tiene que estar en tus manos. La jugarás tú desde la primera jugada: primero siguiendo las flechas, luego de memoria y después contra las respuestas que la cambian.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'),
          before: lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'),
      text: l(
        'This is where you are going: the pyramid c3–d4–e3, both bishops out, knights on f3 and d2. Eight moves. Now build it yourself.',
        'Aquí es adonde vas: la pirámide c3–d4–e3, los dos alfiles fuera, caballos en f3 y d2. Ocho jugadas. Ahora constrúyela tú.',
      ),
      marks: marks('key', 'c3 d4 e3'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIRS, text: l('Play the whole setup — follow the arrows and read why each move is played.', 'Juega toda la estructura: sigue las flechas y lee por qué se juega cada jugada.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: MAIN, notes: MAIN_NOTES, theirNotes: MAIN_THEIRS, text: l('Now from memory. Same setup, no arrows.', 'Ahora de memoria. La misma estructura, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 d5'),
          before: lastMoveOf('d4 d5'),
      text: l('Why does Bf4 come before e3 in the London?', '¿Por qué Af4 va antes que e3 en el London?'),
      options: [
        l('After e3 the bishop would be locked behind its own pawns', 'Después de e3 el alfil quedaría encerrado tras sus propios peones'),
        l('Playing e3 first would let Black pin a knight on f3 with …Bg4', 'Jugar e3 primero permitiría a las negras clavar un caballo en f3 con …Ag4'),
        l('Bf4 first keeps a quick c4 transposition to the Queen’s Gambit open', 'Af4 primero mantiene abierta una rápida transposición con c4 al Gambito de Dama'),
      ],
      answer: 0,
      why: l(
        'e3 closes the c1–h6 diagonal. Get the bishop out first and it stays active for the whole game; play e3 first and you have a passive Colle.',
        'e3 cierra la diagonal c1–h6. Saca primero el alfil y estará activo toda la partida; juega antes e3 y tendrás un Colle pasivo.',
      ),
      arrows: arrows('route', 'c1f4'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'guided', line: G6, notes: G6_NOTES, theirNotes: G6_THEIRS, text: l('Black plays …g6 instead. Follow the arrows: the London turns aggressive.', 'Las negras juegan …g6. Sigue las flechas: el London se vuelve agresivo.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: G6, notes: G6_NOTES, theirNotes: G6_THEIRS, text: l('The …g6 line from memory.', 'La línea con …g6 de memoria.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: C5, notes: C5_NOTES, theirNotes: C5_THEIRS, text: l('Black hits early with …c5 and …Qb6. From memory — keep the pyramid.', 'Las negras golpean pronto con …c5 y …Db6. De memoria: mantén la pirámide.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'w', mode: 'recall', line: BF5, notes: BF5_NOTES, theirNotes: BF5_THEIRS, text: l('Black copies with …Bf5. From memory — punish the loose b7.', 'Las negras copian con …Af5. De memoria: castiga el b7 suelto.') },
    {
      kind: 'concept',
      fen: after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'),
          before: lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'),
      text: l(
        'You have built it four ways. Same first two moves every time; then the pyramid against quiet play, Nc3–e4 against …g6, Qb3 against …Qb6, c4 against …Bf5. Next: the plans.',
        'La construiste de cuatro maneras. Las dos primeras jugadas siempre iguales; luego la pirámide contra el juego tranquilo, Cc3–e4 contra …g6, Db3 contra …Db6 y c4 contra …Af5. Siguiente: los planes.',
      ),
      marks: marks('key', 'c3 d4 e3'),
    },
  ],
}

export const LONDON: Lesson[] = [
  LONDON_SETUP,
  {
    id: 'london-1',
    category: 'systems',
    system: 'london',
    level: 2,
    side: 'w',
    title: l('The London: the setup and its point', 'El London: la estructura y su sentido'),
    intro: l(
      'The London is a system, not a memorised line: the same setup against almost anything Black plays. Learn the setup, the one square it fights for, and the one weak spot it must guard.',
      'El London es un sistema, no una línea memorizada: la misma estructura contra casi todo lo que jueguen las negras. Aprende la estructura, la casilla por la que lucha y el único punto débil que debe vigilar.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4'),
          before: lastMoveOf('d4 d5 Bf4'),
        text: l(
          'd4, then the bishop to f4 at once. The order is the point: the bishop leaves BEFORE e3 shuts its door. Play e3 first and this bishop is buried behind its own pawns for the whole game.',
          'd4 y enseguida el alfil a f4. El orden es la clave: el alfil sale ANTES de que e3 le cierre la puerta. Si juegas e3 primero, este alfil queda enterrado detrás de sus propios peones toda la partida.',
        ),
        arrows: [...arrows('route', 'c1f4'), ...arrows('plan', 'e2e3')],
      },
      {
        kind: 'concept',
        fen: PYRAMID,
          before: PYRAMID_LAST,
        text: l(
          'The finished setup. Pawns on c3, d4 and e3 form a pyramid nothing can crack. Knights on f3 and d2, the bishops on g3 and d3 aiming at Black’s king. You reach this against almost any defence — you learn plans, not lines.',
          'La estructura terminada. Los peones de c3, d4 y e3 forman una pirámide que nada puede romper. Caballos en f3 y d2, alfiles en g3 y d3 apuntando al rey negro. Llegas a esto contra casi cualquier defensa: aprendes planes, no líneas.',
        ),
        marks: marks('key', 'c3 d4 e3'),
        arrows: arrows('key', 'd3h7 g3c7'),
      },
      {
        kind: 'quiz',
        fen: SETUP,
          before: SETUP_LAST,
        text: l(
          'Black offers a bishop trade with …Bd6, and the London player answers Bg3 — slide back one square. Why there?',
          'Las negras ofrecen cambiar alfiles con …Ad6 y el jugador del London responde Ag3, retrocediendo una casilla. ¿Por qué ahí?',
        ),
        options: [
          l('Retreating avoids the trade entirely, since Black will never capture on g3', 'Retirarse evita el cambio por completo, ya que las negras nunca capturarán en g3'),
          l('If Black takes, hxg3 opens the h-file and the pawns stay healthy', 'Si las negras cambian, hxg3 abre la columna h y los peones siguen sanos'),
          l('Bg3 prepares Bh4 next, pinning the f6 knight against Black’s queen', 'Ag3 prepara Ah4 a continuación, clavando el caballo de f6 contra la dama negra'),
        ],
        answer: 1,
        why: l(
          'Bg3! If Black takes, hxg3 opens the h-file for your rook and your pawns stay healthy. Taking on d6 yourself only brings Black’s queen to the centre — exactly where it helps push …e5.',
          '¡Ag3! Si las negras cambian, hxg3 abre la columna h para tu torre y tus peones siguen sanos. Cambiar tú en d6 solo trae la dama negra al centro, justo donde ayuda a empujar …e5.',
        ),
        arrows: [...arrows('key', 'f4g3'), ...arrows('plan', 'h1h5')],
      },
      {
        kind: 'concept',
        fen: E5_FIGHT,
          before: E5_FIGHT_LAST,
        text: l(
          'Black’s whole plan against the London is one move: …e5. The moment that pawn lands safely, Black is equal. So e5 is the million-dollar square — whoever owns it owns the middlegame.',
          'Todo el plan negro contra el London es una jugada: …e5. En cuanto ese peón llega seguro, las negras igualan. Por eso e5 es la casilla del millón: quien la domina, domina el medio juego.',
        ),
        marks: marks('key', 'e5'),
        arrows: arrows('threat', 'e6e5'),
      },
      {
        kind: 'puzzle',
        fen: E5_FIGHT,
          before: E5_FIGHT_LAST,
        text: l('Black’s queen now backs up …e5. Claim the million-dollar square first.', 'La dama negra ya apoya …e5. Ocupa tú primero la casilla del millón.'),
        moves: uci(E5_FIGHT, 'Ne5'),
        why: l(
          'The knight takes e5 before the pawn can. d4 and the bishop on g3 defend it, and f4 next turns it into a rock: Black can no longer play …e5 without losing material.',
          'El caballo ocupa e5 antes que el peón. d4 y el alfil de g3 lo defienden, y f4 lo convierte en una roca: las negras ya no pueden jugar …e5 sin perder material.',
        ),
        arrows: arrows('plan', 'f2f4'),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'quiz',
        fen: PYRAMID,
          before: PYRAMID_LAST,
        text: l('What makes the London so popular from beginner to grandmaster?', '¿Qué hace al London tan popular, de principiante a gran maestro?'),
        options: [
          l('It refutes Black’s main defences and guarantees White a clear opening edge', 'Refuta las defensas principales de las negras y garantiza a las blancas una clara ventaja de apertura'),
          l('One setup against almost everything — plans instead of memorised theory', 'Una estructura contra casi todo: planes en vez de teoría memorizada'),
          l('Its sharp gambit lines punish any Black player who hasn’t memorised them', 'Sus agudas líneas de gambito castigan a cualquier jugador negro que no las haya memorizado'),
        ],
        answer: 1,
        why: l(
          'You build the same pyramid and the same bishops against nearly every defence, so you play middlegames you already understand. The price: it does not fight for an opening edge — you must create play yourself, or it really does become boring.',
          'Construyes la misma pirámide y los mismos alfiles contra casi toda defensa, así que juegas medios juegos que ya entiendes. El precio: no lucha por ventaja de apertura; tienes que crear el juego tú, o de verdad se vuelve aburrido.',
        ),
      },
      {
        kind: 'concept',
        fen: QB6,
          before: QB6_LAST,
        text: l(
          'The London’s soft spot. The bishop left c1, so the b2 pawn has lost its defender — and Black’s queen on b6 hits b2 while piling up on d4. Every London player meets this; few know the clean answer.',
          'El punto débil del London. El alfil dejó c1, así que el peón de b2 perdió a su defensor, y la dama negra en b6 ataca b2 mientras presiona d4. Todo jugador del London se encuentra esto; pocos conocen la respuesta limpia.',
        ),
        marks: marks('weak', 'b2'),
        arrows: arrows('threat', 'b6b2 b6d4'),
      },
      {
        kind: 'quiz',
        fen: QB6,
          before: QB6_LAST,
        text: l('Black attacks b2. What is the clean answer?', 'Las negras atacan b2. ¿Cuál es la respuesta limpia?'),
        options: [
          l('Qb3 — offer the queen trade', 'Db3 — ofrecer el cambio de damas'),
          l('dxc5 — release the strong centre', 'dxc5 — soltar el centro fuerte'),
          l('Nf3 — ignore it and keep developing', 'Cf3 — ignorarlo y seguir desarrollando'),
        ],
        answer: 0,
        why: l(
          'Qb3! It covers b2 and asks the queen a question at once. If Black trades, axb3 hands your rook the half-open a-file. Taking on c5 releases your strong centre and still leaves b2 to its fate; simply developing with Nf3 drops the pawn too.',
          '¡Db3! Cubre b2 y le hace una pregunta a la dama de inmediato. Si las negras cambian, axb3 regala a tu torre la columna a semiabierta. Tomar en c5 suelta tu centro fuerte y además abandona b2 a su suerte; desarrollar sin más con Cf3 también regala el peón.',
        ),
        arrows: arrows('key', 'd1b3'),
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'w',
        mode: 'recall',
        line: MAIN,
        notes: MAIN_NOTES,
        theirNotes: MAIN_THEIRS,
        text: l('Build the pyramid again from move one. This time the target is the finished London setup.', 'Construye otra vez la pirámide desde la primera jugada. Esta vez el objetivo es la estructura London terminada.'),
      },
      {
        kind: 'puzzle',
        fen: L1_E5_BREAK,
          before: L1_E5_BREAK_LAST,
        text: l('Black just tried …e5 before preparing it. Use the square you control and collect the loose piece.', 'Las negras acaban de intentar …e5 sin prepararlo. Usa la casilla que controlas y recoge la pieza suelta.'),
        moves: uci(L1_E5_BREAK, 'dxe5 Bxe5 Nxe5 Ncxe5 Bxe5'),
        why: l(
          'dxe5! starts the sequence because e5 is mined. When the knight recaptures, Bxe5 is waiting: the London bishop on g3 was guarding the square all along.',
          '¡dxe5! inicia la secuencia porque e5 está minada. Cuando el caballo recaptura, Axe5 estaba esperando: el alfil londinense de g3 defendía esa casilla todo el tiempo.',
        ),
        arrows: arrows('key', 'd4e5 f3e5 g3e5'),
        marks: marks('key', 'e5'),
      },
    ],
  },
  {
    id: 'london-2',
    category: 'systems',
    system: 'london',
    level: 3,
    side: 'w',
    title: l('London plans: squeeze then strike', 'Planes del London: ahoga y golpea'),
    intro: l(
      'The setup is only the launch pad. Now learn the real middlegame: freeze Black with Ne5 and f4, swing pieces at the king, and change plans when Black shows c5, …Bf5 or …g6.',
      'La estructura solo es la plataforma. Ahora aprende el medio juego real: congela a las negras con Ce5 y f4, lleva piezas contra el rey y cambia de plan cuando aparezcan c5, …Af5 o …g6.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: L2_BIND,
          before: L2_BIND_LAST,
        text: l(
          'Ne5 plus f4 is a bind, not just a pretty knight. The knight cannot be chased by a pawn, f4 feeds it, and Black’s freeing …e5 break is almost impossible. Black is squeezed before the attack even starts.',
          'Ce5 más f4 es una camisa de fuerza, no solo un caballo bonito. Ningún peón puede expulsarlo, f4 lo alimenta y la liberadora …e5 negra es casi imposible. Las negras están ahogadas antes incluso del ataque.',
        ),
        marks: marks('key', 'e5'),
        arrows: arrows('key', 'f4e5 d4e5'),
      },
      {
        kind: 'quiz',
        fen: L2_BIND,
          before: L2_BIND_LAST,
        text: l('Why is f4 the move that turns Ne5 into a real bind?', '¿Por qué f4 convierte Ce5 en una camisa de fuerza real?'),
        options: [
          l('It frees f3 so the queen can swing to h3 for a kingside attack', 'Libera f3 para que la dama pueda pasar a h3 en un ataque al flanco de rey'),
          l('It gives the knight a second pawn defender and keeps …e5 shut', 'Da al caballo un segundo peón defensor y mantiene …e5 cerrado'),
          l('It lets the f-pawn advance to f5 and break open Black’s e6 pawn chain', 'Permite que el peón f avance a f5 y rompa la cadena de peones negra en e6'),
        ],
        answer: 1,
        why: l(
          'The knight is the cork and f4 is the second hand holding it. If Black trades the knight away, a pawn often recaptures and the bind remains. Meanwhile …e5, Black’s main freeing break, stays impossible.',
          'El caballo es el corcho y f4 la segunda mano que lo sostiene. Si las negras lo cambian, un peón suele recapturar y la presión continúa. Mientras tanto, …e5, su ruptura liberadora, sigue imposible.',
        ),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: L2_BIND,
          before: L2_BIND_LAST,
        text: l(
          'The attacking triangle: queen to f3 or h5, rook up to f3 and across to h3, bishop already staring at h7. You do not need every piece — two or three arrivals can overload the thin h7 defence.',
          'El triángulo de ataque: dama a f3 u h5, torre sube a f3 y cruza a h3, alfil ya apuntando a h7. No necesitas todas las piezas: dos o tres llegadas bastan para sobrecargar la frágil defensa de h7.',
        ),
        arrows: [...arrows('route', 'd1f3 f1f3 f3h3'), ...arrows('threat', 'd3h7')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'puzzle',
        fen: L2_ATTACK,
          before: L2_ATTACK_LAST,
        text: l('Black’s knight has deserted f6. Find the classical sacrifice.', 'El caballo negro abandonó f6. Encuentra el sacrificio clásico.'),
        moves: uci(L2_ATTACK, 'Bxh7+ Kxh7 Qh5+ Kg8 Ng6'),
        why: l(
          'Bxh7+! drags the king out. The queen checks from h5 and the knight lands on g6, hitting Black’s queen and sealing the net. The pattern works because the defender on f6 disappeared.',
          '¡Axh7+! saca al rey. La dama da jaque desde h5 y el caballo aterriza en g6, atacando a la dama negra y cerrando la red. El patrón funciona porque el defensor de f6 desapareció.',
        ),
        arrows: arrows('threat', 'd3h7 d1h5 e5g6'),
        marks: marks('key', 'h7'),
      },
      {
        kind: 'concept',
        fen: L2_HFILE,
          before: L2_HFILE_LAST,
        text: l(
          'When Black takes on g3, hxg3 is not damage — it is a weapon. Your rook already owns the h-file. Delay castling when useful: Rh5, Qh5 and a bishop on d3 can converge before Black’s king gets help.',
          'Cuando las negras toman en g3, hxg3 no es un daño: es un arma. Tu torre ya domina la columna h. Retrasa el enroque si sirve: Th5, Dh5 y un alfil en d3 pueden converger antes de que llegue ayuda al rey.',
        ),
        arrows: [...arrows('route', 'h1h5 d1h5'), ...arrows('threat', 'd3h7')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'puzzle',
        fen: L2_BF5_TRAP,
          before: L2_BF5_TRAP_LAST,
        text: l('Black grabbed c4 and tried to keep it with b5. Punish the loose queenside.', 'Las negras tomaron c4 y trataron de conservarlo con b5. Castiga el flanco de dama suelto.'),
        moves: uci(L2_BF5_TRAP, 'e4 Bd7 a4'),
        why: l(
          'e4! hits the exposed bishop and grabs the centre before Black settles. After the bishop retreats, a4 saws at b5: the “extra” c4 pawn becomes a weakness Black must spend moves defending.',
          '¡e4! golpea al alfil expuesto y conquista el centro antes de que las negras se acomoden. Cuando el alfil retrocede, a4 sierra b5: el peón “extra” de c4 se vuelve una debilidad que cuesta tiempos defender.',
        ),
        arrows: [...arrows('key', 'e2e4 a2a4'), ...arrows('threat', 'e4f5 a4b5')],
        marks: marks('weak', 'b5 c4'),
      },
      {
        kind: 'concept',
        fen: L2_QB6_DEEP,
          before: L2_QB6_DEEP_LAST,
        text: l(
          'The deep answer to …Qb6 is calm. Qb3 covers b2; if Black pushes c4, slide to c2 instead of trading. Black’s pawn chain is overextended, and the e4 break now hits the centre with power.',
          'La respuesta profunda a …Db6 es la calma. Db3 cubre b2; si las negras empujan c4, retira a c2 en vez de cambiar. Su cadena está extendida y ahora la ruptura e4 golpea el centro con fuerza.',
        ),
        marks: marks('weak', 'c4 d5'),
        arrows: arrows('plan', 'e3e4'),
      },
      {
        kind: 'quiz',
        fen: L2_BF5,
          before: L2_BF5_LAST,
        text: l('Black develops the bishop early with …Bf5. Why switch to c4 and Qb3?', 'Las negras desarrollan pronto el alfil con …Af5. ¿Por qué cambiar a c4 y Db3?'),
        options: [
          l('Because the f5 bishop now eyes c2, so c4 is needed to cut its diagonal', 'Porque el alfil de f5 apunta ahora a c2, así que c4 es necesario para cortar su diagonal'),
          l('Because the bishop abandoned b7, so White mirrors Black’s own …Qb6 idea', 'Porque el alfil abandonó b7, así que las blancas copian la idea de …Db6'),
          l('Because …Bf5 lets White simply win the d5 pawn with an early cxd5', 'Porque …Af5 permite a las blancas ganar sin más el peón de d5 con un temprano cxd5'),
        ],
        answer: 1,
        why: l(
          'The bishop on f5 no longer guards the queenside. c4 opens the queen’s road to b3, where it hits b7 and pressures d5. You punish the move’s drawback instead of autopiloting the pyramid.',
          'El alfil en f5 ya no protege el flanco de dama. c4 abre el camino de la dama a b3, desde donde golpea b7 y presiona d5. Castigas el defecto de la jugada en vez de seguir con la pirámide en piloto automático.',
        ),
        arrows: arrows('key', 'c2c4 d1b3'),
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'concept',
        fen: L2_G6,
          before: L2_G6_LAST,
        text: l(
          'Against …g6, do not build a sleepy pyramid. Nc3, e4, Qd2, Bh6 and long castling turn it into a race. Then h4-h5 tries to rip the fianchetto open before Black’s queenside play lands.',
          'Contra …g6 no construyas una pirámide dormida. Cc3, e4, Dd2, Ah6 y enroque largo lo convierten en una carrera. Luego h4-h5 intenta romper el fianchetto antes de que llegue el contrajuego de dama.',
        ),
        arrows: [...arrows('route', 'c1h6'), ...arrows('plan', 'h2h4 h4h5')],
        marks: marks('key', 'h6 g7'),
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'w',
        mode: 'recall',
        line: L2_BIND_WALK,
        notes: L2_BIND_NOTES,
        theirNotes: L2_BIND_THEIRS,
        text: l('From memory, build the pyramid and then freeze Black with Ne5 and f4.', 'De memoria, construye la pirámide y luego congela a las negras con Ce5 y f4.'),
      },
      {
        kind: 'puzzle',
        fen: L2_BISHOP_SAVE,
          before: L2_BISHOP_SAVE_LAST,
        text: l('Black is ready to hunt your bishop with …Nh5. Keep the bind without losing the London piece.', 'Las negras están listas para cazar tu alfil con …Ch5. Mantén la presión sin perder la pieza londinense.'),
        moves: uci(L2_BISHOP_SAVE, 'Bh4'),
        why: l(
          'Bh4! steps away before …Nh5 hits. The knight on e5 is still fed by f4 and d2, while your best attacking bishop survives for the kingside battle.',
          '¡Ah4! se retira antes de que llegue …Ch5. El caballo de e5 sigue alimentado por f4 y d2, mientras tu mejor alfil de ataque sobrevive para la batalla del rey.',
        ),
        arrows: arrows('route', 'g3h4'),
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: L2_A_FILE,
          before: L2_A_FILE_LAST,
        text: l('Black used …a6 to keep the extra queenside pawn. Cut at b5, open the file, and collect the rook.', 'Las negras usaron …a6 para conservar el peón extra. Corta en b5, abre la columna y recoge la torre.'),
        moves: uci(L2_A_FILE, 'axb5 axb5 Rxa8'),
        why: l(
          'axb5! forces the recapture, and the a-file opens straight onto the undeveloped rook. Rxa8 wins it because Black’s pieces cannot recapture on a8.',
          '¡axb5! fuerza la recaptura y la columna a se abre directo hacia la torre sin desarrollar. Txa8 la gana porque las piezas negras no pueden recapturar en a8.',
        ),
        arrows: arrows('key', 'a4b5 a1a8'),
        marks: [marks('weak', 'b5')[0], marks('key', 'a8')[0]],
      },
    ],
  },
  {
    id: 'london-3',
    category: 'systems',
    system: 'london',
    level: 4,
    side: 'w',
    title: l('London traps and tactical venom', 'Trampas y veneno táctico del London'),
    intro: l(
      'London tactics are not random cheap shots. They appear when Black grabs b2, blocks the queen’s defence, or lets the f6 knight vanish. Learn the triggers and the punishments.',
      'Las tácticas del London no son golpes de suerte. Aparecen cuando las negras toman b2, bloquean la defensa de su dama o dejan desaparecer al caballo de f6. Aprende los detonantes y los castigos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: L3_BAIT,
          before: L3_BAIT_LAST,
        text: l(
          'Nc3 looks careless because b2 is hanging. It is actually bait: after …Qxb2 the queen stands far from home, short of squares, while your knight can jump into the queenside with tempo.',
          'Cc3 parece descuidado porque b2 queda en prise. En realidad es un cebo: tras …Dxb2 la dama queda lejos de casa, con pocas casillas, mientras tu caballo puede saltar al flanco de dama ganando tiempo.',
        ),
        arrows: [...arrows('threat', 'b6b2'), ...arrows('route', 'c3d5 c3b5')],
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'puzzle',
        fen: L3_POISON,
          before: L3_POISON_LAST,
        text: l('Black ate the poisoned b2 pawn. Start the queen hunt.', 'Las negras comieron el peón envenenado de b2. Comienza la caza de la dama.'),
        moves: uci(L3_POISON, 'Nd5 Bf5 Rb1 Qxa2 Nc7+ Kd8 Nxa8'),
        why: l(
          'Nd5! attacks c7 before Black can organise. Rb1 keeps chasing the queen, and when it grabs a2 the knight fork on c7 wins the rook. The two pawns cost Black a rook and a wrecked position.',
          '¡Cd5! ataca c7 antes de que las negras se organicen. Tb1 sigue persiguiendo a la dama, y cuando toma a2 la horquilla de caballo en c7 gana la torre. Los dos peones le cuestan una torre y una posición destrozada.',
        ),
        arrows: arrows('key', 'c3d5 a1b1 d5c7'),
        marks: marks('key', 'c7 a8'),
      },
      {
        kind: 'quiz',
        fen: L3_POISON,
          before: L3_POISON_LAST,
        text: l('Why is …Qxb2 so dangerous for Black here?', '¿Por qué …Dxb2 es tan peligrosa para las negras aquí?'),
        options: [
          l('The queen wins a pawn but loses time, squares, and the c7 point', 'La dama gana un peón pero pierde tiempo, casillas y el punto c7'),
          l('White plays Rb1 and the queen on b2 is trapped at once, simply lost', 'Las blancas juegan Tb1 y la dama en b2 queda atrapada al instante, perdida sin más'),
          l('The danger is Bb5, pinning the c6 knight and winning it outright', 'El peligro es Ab5, clavando el caballo de c6 y ganándolo directamente'),
        ],
        answer: 0,
        why: l(
          'Material matters only if the queen comes home. Here every capture costs another tempo while Nd5, Rb1 and Nc7+ attack with gain of time. The trap is about development and squares, not magic.',
          'El material importa solo si la dama vuelve a casa. Aquí cada captura cuesta otro tiempo mientras Cd5, Tb1 y Cc7+ atacan ganando tiempos. La trampa trata de desarrollo y casillas, no de magia.',
        ),
        marks: marks('weak', 'c7 b2'),
      },
      {
        kind: 'puzzle',
        fen: L3_FORK,
          before: L3_FORK_LAST,
        text: l('Black ignored the knight’s jump to b5. Collect the queenside loot.', 'Las negras ignoraron el salto del caballo a b5. Recoge el botín del flanco de dama.'),
        moves: uci(L3_FORK, 'Nc7+ Kd7 Nxa8'),
        why: l(
          'Nc7+ forks king and rook. Black must move the king, then Nxa8 wins the exchange. This is why …c5 players must respect a London knight on c3 when b5 becomes available.',
          'Cc7+ da horquilla a rey y torre. Las negras deben mover el rey y luego Cxa8 gana la calidad. Por eso quien juega …c5 debe respetar al caballo londinense en c3 cuando b5 queda disponible.',
        ),
        arrows: arrows('key', 'b5c7 c7a8'),
        marks: marks('key', 'c7 a8'),
      },
      {
        kind: 'puzzle',
        fen: L3_OVERLOAD,
          before: L3_OVERLOAD_LAST,
        text: l('Black’s knight retreat blocks the queen’s view of d6. Exploit the overload.', 'La retirada del caballo negro bloquea la vista de la dama hacia d6. Aprovecha la sobrecarga.'),
        moves: uci(L3_OVERLOAD, 'Nxc6 bxc6 Bxd6'),
        why: l(
          'Nxc6! removes one minor piece. If the b-pawn recaptures, Bxd6 removes a second because the knight on d7 now blocks Black’s queen. One tactical sequence turns the e5 outpost into a piece.',
          '¡Cxc6! elimina una pieza menor. Si el peón b recaptura, Axd6 elimina una segunda porque el caballo de d7 ahora bloquea a la dama negra. Una secuencia táctica convierte el puesto de e5 en pieza.',
        ),
        arrows: arrows('key', 'e5c6 g3d6'),
        marks: marks('weak', 'd6 c6'),
      },
      {
        kind: 'puzzle',
        fen: L3_HFILE,
          before: L3_HFILE_LAST,
        text: l('The h-file is open and the f6 defender is gone. Sacrifice, then find the quiet sting.', 'La columna h está abierta y el defensor de f6 se fue. Sacrifica y halla el aguijón silencioso.'),
        moves: uci(L3_HFILE, 'Bxh7+ Kh8 Bb1 Qh4 Rxh4'),
        why: l(
          'Bxh7+ forces the king into the corner. The retreat Bb1! is the point: Qh5 is mate, so Black’s queen blocks on h4 — and your open-file rook simply eats it.',
          'Axh7+ obliga al rey a la esquina. La retirada ¡Ab1! es la clave: Dh5 es mate, así que la dama negra se interpone en h4, y tu torre de la columna abierta simplemente la devora.',
        ),
        arrows: arrows('key', 'd3h7 h7b1 h1h4'),
        marks: marks('key', 'h7 h4'),
      },
      {
        kind: 'concept',
        fen: L3_OVERLOAD,
          before: L3_OVERLOAD_LAST,
        text: l(
          'Remember the triggers, not just the moves: loose c7, a queen far from home, a blocked defender, and no knight on f6. When two triggers appear together, calculate first — then let the tactics collect the reward.',
          'Recuerda los detonantes, no solo las jugadas: c7 suelto, dama lejos de casa, defensor bloqueado y ningún caballo en f6. Cuando aparecen dos a la vez, calcula primero; luego la táctica recoge la recompensa.',
        ),
        marks: marks('key', 'c7 f6 h7'),
        arrows: arrows('threat', 'e5c6 d3h7'),
      },
      {
        kind: 'walk',
        fen: START,
          before: START_LAST,
        side: 'w',
        mode: 'recall',
        line: L3_OVERLOAD_WALK,
        notes: L3_OVERLOAD_NOTES,
        theirNotes: L3_OVERLOAD_THEIRS,
        text: l('Build the setup from memory and steer into the overload position with Ne5.', 'Construye la estructura de memoria y dirige la partida hacia la sobrecarga con Ce5.'),
      },
      {
        kind: 'puzzle',
        fen: L3_NH5_TRAP,
          before: L3_NH5_TRAP_LAST,
        text: l('Black’s knight left f6 to hunt your bishop. Punish the missing defender.', 'El caballo negro dejó f6 para cazar tu alfil. Castiga al defensor ausente.'),
        moves: uci(L3_NH5_TRAP, 'Bxh7+ Kxh7 Qxh5+ Kg8 Nxf7'),
        why: l(
          'Bxh7+! works because f6 is empty. The queen captures the hunting knight with check, and Nxf7 attacks both queen and rook. Greed on h5 destroyed Black’s kingside.',
          '¡Axh7+! funciona porque f6 quedó vacía. La dama captura al caballo cazador con jaque y Cxf7 ataca dama y torre. La codicia en h5 destruyó el rey negro.',
        ),
        arrows: arrows('key', 'd3h7 d1h5 e5f7'),
        marks: [marks('key', 'h7')[0], marks('weak', 'f7')[0]],
      },
    ],
  },
]

export const LONDON_INFO: SystemInfo = {
  id: 'london',
  side: 'w',
  family: 'white-d4',
  name: { en: 'London System', es: 'Sistema Londres' },
  tagline: { en: 'One rock-solid setup against everything — and the fight for e5', es: 'Una estructura sólida contra todo, y la lucha por e5' },
}
