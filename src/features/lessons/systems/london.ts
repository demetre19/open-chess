import type { Lesson } from '../lessonData'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the London System" + "How to WIN with the London System",
// Remote Chess Academy "London System Every Single Line Explained", Georgiev "Fighting the London
// System" (what Black aims for), Sawyer "London 2.Bf4 Tactics". All teaching text is original.

const SETUP = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6')
const PYRAMID = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2')
const E5_FIGHT = after('d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7')
const QB6 = after('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6')

export const LONDON: Lesson[] = [
  {
    id: 'london-1',
    category: 'systems',
    system: 'london',
    level: 1,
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
        text: l(
          'd4, then the bishop to f4 at once. The order is the point: the bishop leaves BEFORE e3 shuts its door. Play e3 first and this bishop is buried behind its own pawns for the whole game.',
          'd4 y enseguida el alfil a f4. El orden es la clave: el alfil sale ANTES de que e3 le cierre la puerta. Si juegas e3 primero, este alfil queda enterrado detrás de sus propios peones toda la partida.',
        ),
        arrows: [...arrows('route', 'c1f4'), ...arrows('plan', 'e2e3')],
      },
      {
        kind: 'concept',
        fen: PYRAMID,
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
        text: l(
          'Black offers a bishop trade with …Bd6, and the London player answers Bg3 — slide back one square. Why there?',
          'Las negras ofrecen cambiar alfiles con …Ad6 y el jugador del London responde Ag3, retrocediendo una casilla. ¿Por qué ahí?',
        ),
        options: [
          l('Bg3 attacks Black’s queen', 'Ag3 ataca a la dama negra'),
          l('If Black takes, hxg3 opens the h-file and the pawns stay healthy', 'Si las negras cambian, hxg3 abre la columna h y los peones siguen sanos'),
          l('It prepares to castle queenside', 'Prepara el enroque largo'),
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
        text: l('What makes the London so popular from beginner to grandmaster?', '¿Qué hace al London tan popular, de principiante a gran maestro?'),
        options: [
          l('It wins material by force in the opening', 'Gana material por fuerza en la apertura'),
          l('One setup against almost everything — plans instead of memorised theory', 'Una estructura contra casi todo: planes en vez de teoría memorizada'),
          l('It always forces an early queen trade', 'Siempre fuerza un cambio de damas temprano'),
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
        text: l('Black attacks b2. What is the clean answer?', 'Las negras atacan b2. ¿Cuál es la respuesta limpia?'),
        options: [
          l('Qb3 — offer the queen trade', 'Db3 — ofrecer el cambio de damas'),
          l('Qd2 — guard d4 instead', 'Dd2 — defender d4 en su lugar'),
          l('Nf3 — ignore it and keep developing', 'Cf3 — ignorarlo y seguir desarrollando'),
        ],
        answer: 0,
        why: l(
          'Qb3! It covers b2 and asks the queen a question at once. If Black trades, axb3 hands your rook the half-open a-file. Qd2 guards d4 but leaves b2 hanging, and simply developing with Nf3 drops the b2 pawn too.',
          '¡Db3! Cubre b2 y le hace una pregunta a la dama de inmediato. Si las negras cambian, axb3 regala a tu torre la columna a semiabierta. Dd2 defiende d4 pero deja b2 colgando, y desarrollar sin más con Cf3 también regala el peón de b2.',
        ),
        arrows: arrows('key', 'd1b3'),
      },
    ],
  },
]
