import type { L10n, Lesson, LessonStep } from './lessonData'
import { arrows, marks } from './systems/build'

/** The first lessons: basics, checkmates, tactics and endgames, each a short run of hands-on steps. */
export const CORE_LESSONS: Lesson[] = [
  {
    id: 'hanging-pieces',
    category: 'basics',
    title: { es: 'Captura piezas indefensas', en: 'Capture undefended pieces' },
    intro: {
      es: 'Antes de cada jugada, mira qué piezas del rival no están defendidas. Capturarlas gratis es la forma más sencilla de ganar.',
      en: 'Before every move, look for enemy pieces that are not defended. Taking them for free is the simplest way to win.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1',
        text: { es: 'La dama negra está en tu columna y nadie la defiende. Captúrala.', en: 'The black queen sits on your file and nothing defends it. Take it.' },
        moves: ['d1d5'],
      },
      {
        kind: 'puzzle',
        fen: '4k3/8/8/2r5/8/1N6/8/4K3 w - - 0 1',
        text: { es: 'Tu caballo puede llegar a una torre indefensa.', en: 'Your knight can reach an undefended rook.' },
        moves: ['b3c5'],
      },
    ],
  },
  {
    id: 'mate-in-one',
    category: 'checkmates',
    title: { es: 'Mates en una jugada', en: 'Mate in one' },
    intro: {
      es: 'Jaque mate: el rey está atacado y no tiene ninguna forma de escapar, tapar el jaque o capturar a la pieza que lo ataca.',
      en: 'Checkmate: the king is attacked and cannot escape, block the check or capture the attacker.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
        text: { es: 'El rey negro está encerrado por sus propios peones. Es el mate del pasillo.', en: 'The black king is boxed in by its own pawns. This is the back rank mate.' },
        moves: ['a1a8'],
      },
      {
        kind: 'puzzle',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
        text: { es: 'El punto f7 solo lo defiende el rey. Dama y alfil atacan juntos.', en: 'Only the king defends f7. Queen and bishop attack it together.' },
        moves: ['h5f7'],
      },
    ],
  },
  {
    id: 'smothered-mate',
    category: 'checkmates',
    title: { es: 'Mate de la coz', en: 'Smothered mate' },
    intro: {
      es: 'Cuando el rey está rodeado por sus propias piezas, un caballo puede darle mate él solo.',
      en: 'When the king is surrounded by its own pieces, a lone knight can deliver mate.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1',
        text: { es: 'El rey no tiene casillas libres. Busca el salto de caballo.', en: 'The king has no free squares. Find the knight jump.' },
        moves: ['g5f7'],
      },
    ],
  },
  {
    id: 'arabian-mate',
    category: 'checkmates',
    title: { es: 'Mate árabe', en: 'Arabian mate' },
    intro: {
      es: 'Torre y caballo trabajan juntos: el caballo protege a la torre y cubre la huida del rey en la esquina.',
      en: 'Rook and knight work together: the knight protects the rook and covers the king’s escape in the corner.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1',
        text: { es: 'Lleva la torre junto al rey. El caballo la protege.', en: 'Bring the rook next to the king. The knight protects it.' },
        moves: ['a7h7'],
      },
    ],
  },
  {
    id: 'forks',
    category: 'tactics',
    title: { es: 'Ataque doble', en: 'Forks' },
    intro: {
      es: 'Una pieza que ataca a dos a la vez obliga al rival a salvar solo una. El caballo es el rey de los ataques dobles.',
      en: 'A piece attacking two targets at once lets the opponent save only one. The knight is the king of forks.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
        text: { es: 'Da jaque atacando también a la torre.', en: 'Give check while also attacking the rook.' },
        moves: ['b5c7', 'e8d7', 'c7a8'],
      },
      {
        kind: 'puzzle',
        fen: '2q3k1/8/8/3N4/8/8/8/6K1 w - - 0 1',
        text: { es: 'Otro salto de caballo con jaque gana la dama.', en: 'Another knight check wins the queen.' },
        moves: ['d5e7', 'g8h8', 'e7c8'],
      },
    ],
  },
  {
    id: 'pin',
    category: 'tactics',
    title: { es: 'Clavada', en: 'Pin' },
    intro: {
      es: 'Una pieza clavada no puede salir de su línea sin dejar expuesta a otra más valiosa que está detrás. Si detrás está el rey, salir de la línea ni siquiera es legal.',
      en: 'A pinned piece cannot leave its line without exposing a more valuable piece behind it. If the king is behind it, leaving the line is not even legal.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '4k3/5ppp/8/4q3/8/N7/5PPP/R4K2 w - - 0 1',
        text: { es: 'Pon la torre en la columna del rey: la dama queda clavada y tu rey defiende la torre.', en: 'Put your rook on the king’s file: the queen is pinned and your king guards the rook.' },
        moves: ['a1e1', 'e5e1', 'f1e1'],
      },
      {
        kind: 'puzzle',
        fen: '6k1/6pp/8/3q4/8/1P6/5PPP/5BK1 w - - 0 1',
        text: { es: 'Clava la dama en la diagonal del rey. El peón de b3 defiende a tu alfil.', en: 'Pin the queen on the king’s diagonal. The b3 pawn guards your bishop.' },
        moves: ['f1c4', 'd5c4', 'b3c4'],
      },
      {
        kind: 'puzzle',
        fen: '4k3/1p3ppp/2n5/1B6/3P4/8/5PPP/6K1 w - - 0 1',
        text: { es: 'El caballo está clavado y no puede moverse. Atácalo con un peón y luego captúralo.', en: 'The knight is pinned and cannot move. Attack it with a pawn, then take it.' },
        moves: ['d4d5', 'e8d7', 'd5c6'],
      },
    ],
  },
  {
    id: 'skewer',
    category: 'tactics',
    title: { es: 'Enfilada', en: 'Skewer' },
    intro: {
      es: 'Ataca a una pieza valiosa que, al apartarse, deja expuesta a otra detrás en la misma línea.',
      en: 'Attack a valuable piece so that, when it moves away, another piece behind it on the same line is exposed.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: '4q3/8/8/8/4k3/8/8/R5K1 w - - 0 1',
        text: { es: 'Da jaque en la columna del rey y la dama quedará detrás.', en: 'Check on the king’s file and the queen will be left behind it.' },
        moves: ['a1e1', 'e4d5', 'e1e8'],
      },
    ],
  },
  {
    id: 'discovered-attack',
    category: 'tactics',
    title: { es: 'Ataque a la descubierta', en: 'Discovered attack' },
    intro: {
      es: 'Al mover una pieza, liberas la línea de otra que estaba detrás. Si la pieza que mueves también ataca, el rival no puede atender a las dos amenazas.',
      en: 'Moving one piece opens the line of another behind it. If the moving piece also attacks, the opponent cannot meet both threats.',
    },
    steps: [
      {
        kind: 'puzzle',
        fen: 'q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1',
        text: { es: 'Mueve el alfil para descubrir el jaque de la torre y gana la dama.', en: 'Move the bishop to uncover the rook check and win the queen.' },
        moves: ['e4a8'],
      },
    ],
  },
  // endgames: every lesson teaches its method on the board (concept steps) before the learner
  // executes it (puzzles, each with its why), and only then plays it out against the engine
  {
    id: 'kq-vs-k',
    category: 'endgames',
    drill: 'kqk',
    title: { es: 'Rey y dama contra rey', en: 'King and queen vs king' },
    intro: {
      es: 'El método de la caja: la dama levanta un muro, lo encoge sin dar jaque, tu rey se acerca solo cuando la caja es pequeña — y cuidado con el ahogado en la esquina. Primero lo aprendes paso a paso, luego lo ejecutas contra el motor.',
      en: 'The box method: the queen builds a wall, shrinks it without checking, your king approaches only when the box is small — and beware stalemate in the corner. First you learn it step by step, then you execute it against the engine.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '8/8/2Q5/4k3/8/8/8/4K3 b - - 1 1',
        before: ['h1', 'c6'],
        text: {
          es: 'La caja azul: Qc6 encierra a su rey tras la columna c y la sexta fila. Sin jaques: cada jugada tranquila de la dama encoge la caja azul.',
          en: 'The blue box: Qc6 fences his king behind the c-file and sixth rank. No checks — each quiet queen move makes the blue box smaller.',
        },
        arrows: arrows('plan', 'c6c1 c6h6'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: '7k/8/6Q1/8/8/8/8/K7 b - - 0 1',
        text: {
          es: 'La trampa: su rey no tiene ninguna jugada, pero no está en jaque — ahogado, tablas. Cerca de la esquina, déjale siempre una casilla.',
          en: 'The trap: his king has no legal move, yet it is not in check — stalemate, a draw. Near the corner, always leave him one square.',
        },
        marks: marks('weak', 'h8'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/4k3/8/8/8/4K2Q w - - 0 1',
        text: {
          es: 'La dama es un muro, no una máquina de jaques. No des jaque: ¡córtalo! Encuentra la jugada que encierra al rey — nunca cruzará la sexta fila. (Jugar Qe4+ o Qd5+ parece activo, pero el rey simplemente la captura.)',
          en: 'The queen is a wall, not a checking machine. Don\'t check — cut him off! Find the move that boxes the king in — he will never cross the sixth rank. (Checking with Qe4+ or Qd5+ looks active, but the king simply takes her.)',
        },
        // Qc6! — the unique fastest win (dtm-12); the adjacent checks literally lose the queen
        moves: ['h1c6', 'e5f4'],
        why: {
          es: 'Qc6 corta la columna c y la sexta fila sin tocar al rey: ya está en la caja. Los jaques Qe4+ o Qd5+ ponen la dama a su lado y la captura.',
          en: 'Qc6 cuts off the c-file and the sixth rank without touching the king: he is boxed. Checks like Qe4+ or Qd5+ put the queen next to him — he takes her.',
        },
        arrows: arrows('plan', 'c6c1 c6h6'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/2Q5/8/5k2/8/8/4K3 w - - 0 1',
        text: {
          es: 'Ahora encoge la caja azul — otra vez sin jaque. La dama se acerca al centro y aprieta las paredes. Jaquear aquí (Qd6+) es más lento: el jaque solo empuja al rey, el muro lo atrapa.',
          en: 'Now shrink the blue box — again without checking. The queen glides toward the center and tightens the walls. Checking here (Qd6+) is slower: a check just pushes the king, a wall traps him.',
        },
        // Qd5! — Qc5 and Qe6 shrink just as fast, all three count
        moves: ['c6d5'],
        also: ['c6c5', 'c6e6'],
        why: {
          es: 'Cada paso tranquilo de la dama quita filas y columnas a la caja, y él no puede salir. Un jaque solo lo manda a otra casilla; el muro lo mantiene dentro.',
          en: 'Each quiet queen step takes ranks and files away from the box, and he cannot get out. A check only sends him somewhere new; the wall keeps him in.',
        },
        arrows: arrows('route', 'c6d5'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/3Q4/8/4k3/8/4K3 w - - 0 1',
        text: {
          es: 'La caja ya es pequeña y la dama no puede encogerla más sola. Turno de tu rey: camina hacia la lucha, dos pasos seguidos. La dama sola no puede dar mate — necesita a su rey.',
          en: 'The box is small now and the queen cannot shrink it alone anymore. Your king\'s turn: walk toward the fight, two steps in a row. The queen cannot mate by herself — she needs her king.',
        },
        // Kf1! then Kf2! — both strictly fastest; the king march begins
        moves: ['e1f1', 'e3f4', 'f1f2', 'f4g4'],
        why: {
          es: 'La dama sola nunca da mate: hace falta tu rey vigilando las casillas junto al suyo. La caja se sostiene sola, así que cada paso del rey es progreso.',
          en: 'The queen alone can never mate: your king must guard the squares next to his. The box holds by itself, so every king step is progress.',
        },
        arrows: arrows('route', 'e1f2'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/3Q4/6k1/8/5K2/8 w - - 0 1',
        text: {
          es: 'La dama baila a distancia de caballo del rey enemigo: cerca para apretar, lejos para no ser capturada ni ahogar. Encoge la caja una vez más.',
          en: 'The queen dances a knight\'s move away from the enemy king: close enough to squeeze, far enough never to be taken or to stalemate. Shrink the box once more.',
        },
        // Qe5! — strictly fastest (dtm-4); every queen check here throws the win
        moves: ['d5e5', 'g4h4'],
        why: {
          es: 'Qe5 toma la quinta fila y la casilla f4: solo le queda la columna h. A salto de caballo, la dama no puede ser capturada y él aún tiene casillas.',
          en: 'Qe5 takes the fifth rank and the f4 square: only the h-file is left to him. A knight\'s jump away, the queen cannot be taken and he still has squares.',
        },
        arrows: arrows('plan', 'e5h5 e5f4'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/4Q3/7k/8/5K2/8 w - - 0 1',
        text: {
          es: '¡Cuidado! El rey está casi en la esquina. Qf5 parece natural — pero lo deja sin casillas y sin jaque: ahogado, tablas. En vez de eso, acerca tu rey. La dama espera a distancia hasta que llegue tu rey.',
          en: 'Careful! The king is almost cornered. Qf5 looks natural — but it leaves him with no squares and no check: stalemate, a draw. Instead, bring your king up. The queen waits at distance until your king arrives.',
        },
        // Kf3! — the only winning idea; Qf5?? is the classic stalemate
        moves: ['f2f3', 'h4h3'],
        why: {
          es: 'Qf5 dejaría a su rey sin jugadas y sin jaque: ahogado, tablas. Kf3 trae al último ayudante; la dama da mate en la siguiente.',
          en: 'Qf5 would leave his king with no move and no check: stalemate, a draw. Kf3 brings the last helper instead; the queen mates next move.',
        },
        arrows: arrows('route', 'f2f3'),
        marks: marks('weak', 'f5'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/4Q3/8/5K1k/8/8 w - - 0 1',
        text: {
          es: 'El rey enemigo está en el borde y tu rey lo tiene enfrente. Remata.',
          en: 'The enemy king is on the edge and your king faces him. Finish it.',
        },
        // Qg3# — any mate counts on the final move
        moves: ['e5g3'],
        why: {
          es: 'Qg3 da jaque y cubre h2 y h4; tu rey en f3 protege la dama y vigila g2 y g4. No tiene salida: mate.',
          en: 'Qg3 checks and covers h2 and h4; your king on f3 protects the queen and guards g2 and g4. No way out: mate.',
        },
        arrows: arrows('key', 'e5g3'),
      },
      {
        kind: 'practice',
        fen: '8/8/8/4k3/8/8/8/4K2Q w - - 0 1',
        text: {
          es: 'Ahora tú solo, en orden: Qc6 para encerrarlo, encoge la caja azul sin jaques, acerca tu rey cuando la caja sea pequeña y da mate. Déjale siempre una casilla hasta el mate.',
          en: 'Now on your own, in order: Qc6 to box him, shrink the blue box without checks, bring your king once the box is small, then mate. Always leave him a square until the mate.',
        },
        goal: 'win',
      },
      {
        kind: 'practice',
        fen: '8/8/3k4/8/8/8/8/4K2Q w - - 0 1',
        text: {
          es: 'Una repetición más desde otro ángulo: primero el muro (la dama corta filas y columnas sin dar jaque), luego encoge la caja azul, acerca tu rey y da mate sin ahogar.',
          en: 'One more rep from a new angle: first the wall (the queen cuts ranks and files without checking), then shrink the blue box, bring your king, and mate without stalemating.',
        },
        goal: 'win',
      },
    ],
  },
  {
    id: 'kr-vs-k',
    category: 'endgames',
    drill: 'krk',
    title: { es: 'Rey y torre contra rey', en: 'King and rook vs king' },
    intro: {
      es: 'La torre no puede encerrar al rey en silencio como la dama — pero no le hace falta: su muro viene con jaque. Córtalo, haz marchar a tu rey desde la primera jugada, desliza la torre por el muro cuando la ataquen, y remata con la oposición. Primero paso a paso, luego contra el motor.',
      en: 'The rook cannot wall the king in quietly like the queen — but it does not need to: its wall comes with check. Cut him off, march your king from move one, slide the rook along the wall when it is attacked, and finish with the opposition. First step by step, then against the engine.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '8/8/8/R3k3/8/8/8/4K3 b - - 1 1',
        before: ['a1', 'a5'],
        text: {
          es: 'Ra5+ levanta un muro en la quinta fila: su rey queda debajo. La torre sola no puede encogerlo — tu rey tiene que subir.',
          en: 'Ra5+ builds a wall on the fifth rank: his king stays below it. The rook cannot shrink it alone — your king must march up.',
        },
        arrows: [...arrows('plan', 'a5h5'), ...arrows('route', 'e1e3')],
      },
      {
        kind: 'concept',
        fen: 'R2k4/8/3K4/8/8/8/8/8 b - - 0 1',
        text: {
          es: 'El remate: reyes frente a frente, el suyo en el borde. La torre da jaque por ese borde y todas las salidas están cubiertas: mate.',
          en: 'The finish: kings face to face, his on the edge. The rook checks along that edge and every escape is covered: mate.',
        },
        arrows: arrows('key', 'a8d8'),
        marks: marks('key', 'd6'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
        text: {
          es: 'La torre es demasiado débil para encerrar al rey en silencio — pero su muro es un jaque. ¡Córtalo! Encierra al rey bajo la quinta fila: nunca la cruzará.',
          en: 'The rook is too weak to wall the king in quietly — but its wall is a check. Cut him off! Box the king below the fifth rank: he will never cross it.',
        },
        // Ra5+! — tb-fastest (dtm-26) and the founding idea: the cutting check
        moves: ['a1a5', 'e5e4'],
        why: {
          es: 'Ra5+ traza un muro en la quinta fila que su rey nunca cruzará. La torre no puede encerrar en silencio como la dama, así que el corte llega con jaque.',
          en: 'Ra5+ draws a wall on the fifth rank that his king will never cross. A rook cannot box quietly like the queen, so the cut comes with check.',
        },
        arrows: arrows('plan', 'a5h5'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/R7/4k3/8/8/4K3 w - - 0 1',
        text: {
          es: 'La torre sola no puede dar mate — ni siquiera puede encoger su propio muro. Tu rey empieza a caminar YA, directo a la lucha. Cada paso del rey es una jugada ganada.',
          en: 'The rook alone can never mate — it cannot even shrink its own wall. Your king starts walking NOW, straight at the fight. Every king step is a move gained.',
        },
        // Kd1! — tb-fastest (dtm-24); the march begins immediately. Ke2 is just as fast in the tablebase,
        // and Kd2 is the engine's practical alternative, so both king walks count.
        moves: ['e1d1'],
        also: ['e1e2', 'e1d2'],
        why: {
          es: 'La torre mantiene el muro desde lejos y nadie la toca. Solo tu rey puede empujar al suyo hacia atrás, así que se pone en marcha enseguida.',
          en: 'The rook holds the wall from far away and nothing can touch it. Only your king can push his back, so it sets off at once.',
        },
        arrows: arrows('route', 'e1d1'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/R7/8/4k3/8/3K4 w - - 0 1',
        text: {
          es: 'Él se alejó del muro — así que el muro lo sigue. La torre baja una fila y la caja se encoge: ahora está confinado bajo la cuarta fila. (Viene a por la torre — bien, mira lo que pasa después.)',
          en: 'He stepped away from the wall — so the wall steps after him. The rook drops a rank and the box shrinks: he is now confined below the fourth rank. (He is coming for the rook — good, watch what happens next.)',
        },
        // Ra4! — the unique fastest (dtm-22): the wall follows the king down. Stockfish prefers the
        // checking Ra3 at fixed depth; it still wins, so it counts as a practical alternative.
        moves: ['a5a4'],
        also: ['a5a3'],
        why: {
          es: 'Su rey bajó a e3 y dejó libre la cuarta fila. Ra4 baja el muro detrás de él: una fila menos para vivir, y no puede volver a subir.',
          en: 'His king stepped down to e3 and left the fourth rank. Ra4 lowers the wall behind him: one rank less to live in, and he cannot climb back.',
        },
        arrows: arrows('plan', 'a4h4'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/R7/3k4/8/3K4 w - - 0 1',
        text: {
          es: 'Va a por la torre — pero huir a lo largo del muro no cuesta nada. Deslízala al otro extremo: mismo muro, mismo corte, y ahora lejos de su rey. La torre nunca pelea cuerpo a cuerpo.',
          en: 'He heads for the rook — but running along the wall costs nothing. Slide it to the far side: same wall, same cut, now far from his king. The rook never fights at close range.',
        },
        // Rh4! — tb-fastest (dtm-20): slide along the cutting rank, keep the cut and the distance
        moves: ['a4h4'],
        why: {
          es: 'Rh4 se queda en la misma fila, así que el muro sigue en pie, pero su rey ya no puede alcanzarla. Defender la torre con tu rey te costaría tiempo.',
          en: 'Rh4 stays on the same rank, so the wall still stands, but his king can no longer reach it. Defending the rook with your king would waste time.',
        },
        arrows: arrows('route', 'a4h4'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/7R/8/2k2K2/8 w - - 0 1',
        text: {
          es: 'Tu rey cruzó todo el tablero (esa marcha es la parte aburrida — pero es la que gana). Ahora el final: él está pegado al borde y tu rey lo encara. Baja la torre una fila más — la caja se vuelve jaula.',
          en: 'Your king has crossed the whole board (that march is the boring part — but it is what wins). Now the endgame: he is pressed to the edge and your king faces him. Drop the rook one more rank — the box becomes a cage.',
        },
        // Rh3! — tb-fastest (dtm-14): the box shrinks to two ranks; the king approaches are just as fast
        moves: ['h4h3'],
        also: ['f2e2', 'f2e3'],
        why: {
          es: 'Rh3 baja el muro otra vez: ya solo tiene las dos primeras filas. Tu rey está lo bastante cerca para ayudar en cada paso siguiente.',
          en: 'Rh3 lowers the wall again: he now has only the first two ranks. Your king is close enough to help with every next step.',
        },
        arrows: arrows('plan', 'h3a3'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/8/4R3/3K4/k7 w - - 0 1',
        text: {
          es: 'Mira — la jugada final ni siquiera es jaque. La torre se planta delante y todos los escapes ya están cubiertos: solo le queda el borde. Después tu rey se pone cara a cara — oposición — y el suyo debe retroceder al rincón. Dos jugadas.',
          en: 'Watch — the finishing move is not even a check. The rook plants itself in front of him and every escape is already covered: only the edge is left. Then your king steps face-to-face — opposition — and his king must retreat into the corner. Two moves.',
        },
        // Rb3! then Kc2! — the quiet wall, then the opposition; both tb-fastest
        moves: ['e3b3', 'a1a2', 'd2c2', 'a2a1'],
        why: {
          es: 'Rb3 cierra la columna b: su rey solo puede ir de a1 a a2 y vuelta. Tu rey toma c2, y él tiene que volver a la esquina para recibir el mate.',
          en: 'Rb3 shuts the b-file: his king can only shuffle between a1 and a2. Your king takes c2, and he has to step back into the corner for the mate.',
        },
        arrows: arrows('plan', 'b3b1'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/8/1R6/2K5/k7 w - - 0 1',
        text: {
          es: 'Está en el rincón y tu rey vigila todas las salidas. Remata.',
          en: 'He is in the corner hole and your king guards every escape. Finish it.',
        },
        // Ra3# — the mate along the file
        moves: ['b3a3'],
        why: {
          es: 'Ra3 da jaque por la columna a; tu rey en c2 cubre b1 y b2. No le queda ninguna casilla: mate.',
          en: 'Ra3 checks along the a-file; your king on c2 covers b1 and b2. No square is left: mate.',
        },
        arrows: arrows('key', 'b3a3'),
      },
      {
        kind: 'practice',
        fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
        text: {
          es: 'Ahora tú solo, en orden: Ra5+ para cortarlo, marcha con tu rey, baja el muro cuando él se aleje, desliza la torre si la atacan y remata con los reyes frente a frente.',
          en: 'Now on your own, in order: Ra5+ to cut him off, march your king, lower the wall when he steps away, slide the rook if attacked, and mate with the kings face to face.',
        },
        goal: 'win',
      },
      {
        kind: 'practice',
        fen: '8/8/8/3k4/8/8/8/4K2R w - - 0 1',
        text: {
          es: 'Una repetición más con la torre: corta al rey con jaque, haz marchar al tuyo, desliza la torre lejos cuando la ataquen y da mate con la oposición.',
          en: 'One more rep with the rook: cut the king off with check, march your own king, slide the rook away when attacked, and mate with the opposition.',
        },
        goal: 'win',
      },
    ],
  },
  {
    id: 'two-rooks',
    category: 'endgames',
    title: { es: 'Mate de la escalera', en: 'Ladder mate' },
    intro: {
      es: 'Dos torres se turnan para dar jaque y cortar al rey, como subiendo una escalera hasta el borde.',
      en: 'Two rooks take turns checking and cutting off the king, like climbing a ladder to the edge.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '8/8/8/3k4/8/8/8/R3K2R w - - 0 1',
        text: {
          es: 'La escalera: una torre vigila una fila y la otra da jaque en la siguiente. Turnándose, suben peldaño a peldaño hasta el borde.',
          en: 'The ladder: one rook guards a rank, the other checks on the next. Taking turns, they climb rung by rung to the edge.',
        },
        arrows: arrows('plan', 'a1a5 h1h6'),
      },
      // tablebase main line from the practice position: Ra5+ Kc6 Rh6+ Kb7 Rg5 Ka7 Rg7+ Ka8 Rh8#
      {
        kind: 'puzzle',
        fen: '8/8/8/3k4/8/8/8/R3K2R w - - 0 1',
        text: { es: 'Empieza la escalera: da el primer jaque por una fila.', en: 'Start the ladder: give the first check along a rank.' },
        moves: ['a1a5'],
        also: ['h1h5'],
        why: {
          es: 'Ra5+ obliga al rey a dejar la quinta fila. Ahora las torres se turnan: una vigila la fila conquistada y la otra da jaque en la siguiente.',
          en: 'Ra5+ forces the king off the fifth rank. Now the rooks take turns: one guards the rank already won, the other checks on the next.',
        },
        arrows: arrows('key', 'a1a5'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/2k5/R7/8/8/8/4K2R w - - 2 2',
        text: { es: 'La torre de a5 vigila la quinta fila. Sube un peldaño con la otra.', en: 'The a5 rook guards the fifth rank. Climb one rung with the other.' },
        moves: ['h1h6'],
        why: {
          es: 'Como Ra5 cierra la quinta fila, Rh6+ da jaque en la sexta y el rey tiene que subir otra vez. Un peldaño más.',
          en: 'With Ra5 shutting the fifth rank, Rh6+ checks on the sixth and the king has to climb again. One rung higher.',
        },
        arrows: arrows('key', 'h1h6'),
      },
      {
        kind: 'puzzle',
        fen: '8/1k6/7R/R7/8/8/8/4K3 w - - 4 3',
        text: {
          es: 'Ra7+ parece el siguiente peldaño, pero su rey está al lado. Prepara el jaque de forma segura.',
          en: 'Ra7+ looks like the next rung, but his king is right there. Prepare the check safely.',
        },
        moves: ['a5g5'],
        why: {
          es: 'Ra7+ dejaría la torre junto a su rey y la capturaría. Llévala al otro extremo (g5): desde lejos dará el jaque sin peligro.',
          en: 'Ra7+ would put the rook next to his king and he would take it. Swing it to the far side (g5): from there it checks safely.',
        },
        arrows: arrows('route', 'a5g5'),
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'puzzle',
        fen: '8/k7/7R/6R1/8/8/8/4K3 w - - 6 4',
        text: { es: 'Las dos torres están lejos de su rey. Sube el último peldaño antes del borde.', en: 'Both rooks are far from his king. Climb the last rung before the edge.' },
        moves: ['g5g7'],
        why: {
          es: 'Rh6 vigila la sexta fila y Rg7+ da jaque en la séptima: solo le queda la octava.',
          en: 'Rh6 guards the sixth rank and Rg7+ checks on the seventh: only the eighth rank is left.',
        },
        arrows: arrows('key', 'g5g7'),
      },
      {
        kind: 'puzzle',
        fen: 'k7/6R1/7R/8/8/8/8/4K3 w - - 8 5',
        text: { es: 'El rey está en el borde. Remata.', en: 'The king is on the edge. Finish it.' },
        moves: ['h6h8'],
        why: {
          es: 'Rg7 cierra la séptima fila y Rh8 da jaque en la octava: el rey está en el borde sin salida. Mate.',
          en: 'Rg7 shuts the seventh rank and Rh8 checks on the eighth: the king is on the edge with no way out. Mate.',
        },
        arrows: arrows('key', 'h6h8'),
      },
      {
        kind: 'practice',
        fen: '8/8/8/3k4/8/8/8/R3K2R w - - 0 1',
        text: {
          es: 'Ahora tú solo: una torre vigila una fila, la otra da jaque en la siguiente, peldaño a peldaño. Si su rey se acerca a una torre, llévala al otro extremo antes de seguir.',
          en: 'Now on your own: one rook guards a rank, the other checks on the next, rung by rung. If his king comes near a rook, swing it to the far side before climbing on.',
        },
        goal: 'win',
      },
    ],
  },
  {
    id: 'promote-pawn',
    category: 'endgames',
    title: { es: 'Corona el peón', en: 'Promote the pawn' },
    intro: {
      es: 'Con tu rey en la sexta fila delante del peón, la victoria está asegurada. Gana la oposición y escolta al peón hasta coronar.',
      en: 'With your king on the sixth rank in front of the pawn, the win is guaranteed. Take the opposition and escort the pawn to promotion.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        text: {
          es: 'Tu rey en la sexta, delante de su peón: esto siempre gana. El rey abre el camino; el peón solo lo sigue.',
          en: 'Your king on the sixth, in front of its pawn: this always wins. The king clears the road; the pawn only follows.',
        },
        arrows: [...arrows('route', 'e6d6'), ...arrows('plan', 'e5e8')],
        marks: marks('key', 'd7 e7 f7'),
      },
      {
        kind: 'concept',
        fen: '4k3/4P3/4K3/8/8/8/8/8 b - - 0 1',
        text: {
          es: 'La trampa: peón en e7, tu rey detrás y juegan negras — ahogado, tablas. Guía al peón con tu rey a su lado, en d7 o f7.',
          en: 'The trap: pawn on e7, your king behind it, Black to move — stalemate, a draw. Guide the pawn with your king beside it, on d7 or f7.',
        },
        marks: [...marks('weak', 'e8'), ...marks('key', 'd7 f7')],
      },
      {
        kind: 'puzzle',
        fen: '4k3/8/8/3KP3/8/8/8/8 w - - 0 1',
        text: {
          es: 'Rey primero, peón después. Pon tu rey en la sexta fila delante del peón.',
          en: 'King first, pawn later. Put your king on the sixth rank in front of the pawn.',
        },
        moves: ['d5d6'],
        also: ['d5e6'],
        why: {
          es: 'Kd6 (o Ke6) planta tu rey en la sexta delante del peón: eso siempre gana. Empujar e6 primero deja que Ke7 bloquee el peón, y solo son tablas.',
          en: 'Kd6 (or Ke6) plants your king on the sixth in front of the pawn: that always wins. Pushing e6 first lets ...Ke7 block the pawn — only a draw.',
        },
        arrows: arrows('route', 'd5d6'),
        marks: marks('weak', 'e7'),
      },
      {
        kind: 'puzzle',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        text: {
          es: 'Tu rey tapa a su propio peón. Apártate sin salir de la sexta fila.',
          en: 'Your king is blocking its own pawn. Step aside without leaving the sixth rank.',
        },
        moves: ['e6d6'],
        also: ['e6f6'],
        why: {
          es: 'Kd6 (o Kf6) libera la casilla e6 y sigue vigilando d7 y e7: el peón podrá avanzar protegido. Bajar a la quinta fila regala la oposición y las tablas.',
          en: 'Kd6 (or Kf6) frees e6 and still guards d7 and e7: the pawn can now advance under protection. Dropping to the fifth rank hands Black the opposition and a draw.',
        },
        arrows: arrows('route', 'e6d6'),
      },
      {
        kind: 'puzzle',
        fen: '3k4/8/3K4/4P3/8/8/8/8 w - - 0 1',
        text: {
          es: 'Su rey te bloquea de frente y tiene que moverse. Ahora sí: empuja el peón y llévalo hasta e7 con tu rey al lado.',
          en: 'His king faces yours and must give way. Now push: walk the pawn up to e7 with your king beside it.',
        },
        moves: ['e5e6', 'd8e8', 'e6e7', 'e8f7', 'd6d7'],
        why: {
          es: 'El peón sube sin dar jaque y tu rey cubre e7; luego Kd7 controla e8 y el peón corona. Un peón que llega a séptima con jaque permitiría Ke8 y el ahogado.',
          en: 'The pawn climbs without check while your king guards e7; then Kd7 controls e8 and the pawn queens. A pawn reaching the seventh with check would allow ...Ke8 and stalemate.',
        },
        arrows: [...arrows('plan', 'e5e7'), ...arrows('route', 'd6d7')],
        marks: marks('key', 'e8'),
      },
      {
        kind: 'practice',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        text: {
          es: 'Ahora contra el motor: apártate a d6 o f6, empuja el peón solo cuando tu rey cubra la casilla siguiente y llévalo a séptima sin jaque. Corona.',
          en: 'Now against the engine: step aside to d6 or f6, push only when your king covers the next square, and bring the pawn to the seventh without check. Promote.',
        },
        goal: 'win',
      },
      {
        kind: 'practice',
        fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
        text: {
          es: 'Una repetición más: primero el rey a la sexta (d6, e6 o f6) delante del peón, luego aparta al rey negro con la oposición y deja que el peón te siga.',
          en: 'One more rep: first your king to the sixth (d6, e6 or f6) in front of the pawn, then shoulder the black king aside with the opposition and let the pawn follow.',
        },
        goal: 'win',
      },
    ],
  },
  // positions and answers below were checked against the Lichess 7-piece tablebase: each
  // expected move keeps the result and is the only one that does, the fastest win, or the
  // one the step's text asks for (`also` lists the other answers that are just as good)
  {
    id: 'opposition',
    category: 'endgames',
    title: { es: 'La oposición', en: 'The opposition' },
    intro: {
      es: 'Cuando los dos reyes se miran de frente con una casilla en medio, el que no tiene que mover tiene la oposición: el otro debe apartarse y cederle el paso. Quien ataca busca las casillas clave delante de su peón; quien defiende se pone enfrente.',
      en: 'When the two kings face each other with one square between them, the side that does not have to move has the opposition: the other must step aside and let it through. The attacker heads for the key squares in front of the pawn; the defender stands in the way.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '4k3/8/8/8/4P3/8/8/4K3 w - - 0 1',
        text: {
          es: 'Casillas clave: si tu rey llega a d6, e6 o f6, este peón corona haga lo que haga el negro. Corre con el rey, no con el peón.',
          en: 'Key squares: once your king reaches d6, e6 or f6, this pawn queens whatever Black does. Race your king there — not the pawn.',
        },
        marks: marks('key', 'd6 e6 f6'),
      },
      {
        kind: 'concept',
        fen: '8/8/4k3/8/4K3/4P3/8/8 w - - 0 1',
        text: {
          es: 'Oposición: reyes frente a frente con una casilla en medio. Quien debe mover cede el paso. Aquí mueven blancas, así que el negro cierra la puerta.',
          en: 'Opposition: kings face to face, one square between. Whoever must move gives way. Here White moves, so Black keeps the door shut.',
        },
        marks: [...marks('weak', 'e5'), ...marks('key', 'd5 f5')],
      },
      {
        kind: 'puzzle',
        fen: '4k3/8/2K5/8/4P3/8/8/8 w - - 0 1',
        text: {
          es: 'Las casillas clave del peón de e4 son d6, e6 y f6: si tu rey llega a una de ellas, la partida está ganada. Llega ya.',
          en: 'The key squares of the e4 pawn are d6, e6 and f6: once your king stands on one, the game is won. Get there now.',
        },
        moves: ['c6d6'],
        why: {
          es: 'Desde una casilla clave tu rey escolta al peón hasta coronar, haga lo que haga el negro. Rey primero, peón después.',
          en: 'From a key square your king escorts the pawn home, whatever Black does. King first, pawn later.',
        },
        marks: marks('key', 'd6 e6 f6'),
      },
      {
        kind: 'puzzle',
        fen: '3k4/8/1K6/8/3P4/8/8/8 w - - 0 1',
        text: { es: 'Las casillas clave del peón de d4 son c6, d6 y e6. Pisa una.', en: 'The key squares of the d4 pawn are c6, d6 and e6. Step onto one.' },
        moves: ['b6c6'],
        why: {
          es: 'Kc6 pisa una casilla clave del peón de d4: a partir de aquí la victoria está asegurada.',
          en: 'Kc6 stands on a key square of the d4 pawn: from here the win is guaranteed.',
        },
        marks: marks('key', 'c6 d6 e6'),
      },
      {
        kind: 'puzzle',
        fen: '8/4k3/8/8/4PK2/8/8/8 w - - 0 1',
        text: {
          es: 'Ponte enfrente del rey negro con una casilla en medio. Así le tocará mover a él y tendrá que dejarte pasar.',
          en: 'Stand in front of the black king with one square between you. Then it is Black who must move and let you through.',
        },
        moves: ['f4e5'],
        why: {
          es: 'Ke5 encara a su rey con e6 en medio: tienes la oposición. El negro debe apartarse y tu rey entra en una casilla clave.',
          en: 'Ke5 faces his king with e6 between: you have the opposition. Black must step aside and your king walks onto a key square.',
        },
        marks: marks('weak', 'e6'),
      },
      {
        kind: 'puzzle',
        fen: '8/3k4/8/8/3PK3/8/8/8 w - - 0 1',
        text: { es: 'Toma la oposición contra el rey de d7.', en: 'Take the opposition against the king on d7.' },
        moves: ['e4d5'],
        why: {
          es: 'Kd5 encara a su rey con d6 en medio: le toca mover y tiene que ceder c6 o e6, dos casillas clave.',
          en: 'Kd5 faces his king with d6 between: he must move and give up c6 or e6, two key squares.',
        },
        marks: marks('weak', 'd6'),
      },
      {
        kind: 'puzzle',
        fen: '8/4k3/8/8/4K3/4P3/8/8 b - - 0 1',
        text: {
          es: 'Ahora defiendes con negras. Toma tú la oposición para que el rey blanco no pueda avanzar.',
          en: 'Now you defend with Black. Take the opposition yourself so the white king cannot advance.',
        },
        moves: ['e7e6'],
        why: {
          es: 'Ke6 toma la oposición: el blanco debe mover y no puede avanzar. Retroceder dejaría a su rey llegar a d5, e5 o f5, las casillas clave, y el peón coronaría.',
          en: 'Ke6 takes the opposition: White must move and cannot advance. Retreating would let his king reach d5, e5 or f5 — the key squares — and the pawn would queen.',
        },
        marks: marks('key', 'd5 e5 f5'),
      },
      {
        kind: 'practice',
        fen: '4k3/8/8/8/8/8/4P3/4K3 b - - 0 1',
        text: {
          es: 'Defiende con negras: mantén tu rey delante del peón. Cuando el rey blanco avance, ponte enfrente con una casilla en medio para que tenga que apartarse. Aguanta 12 jugadas.',
          en: 'Defend with Black: keep your king in front of the pawn. When the white king advances, face it with one square between so it must step aside. Hold for 12 moves.',
        },
        goal: 'draw',
        hold: 12,
      },
    ],
  },
  {
    id: 'rule-of-the-square',
    category: 'endgames',
    title: { es: 'La regla del cuadrado', en: 'The rule of the square' },
    intro: {
      es: '¿Llega tu rey a tiempo de parar un peón solo? Dibuja un cuadrado con un lado desde el peón hasta su casilla de coronación. Si tu rey puede entrar en ese cuadrado en su turno, alcanza al peón; si no puede, el peón corona.',
      en: 'Can your king catch a lone pawn in time? Picture a square whose side runs from the pawn to its promotion square. If your king can step into that square on its move, it catches the pawn; if not, the pawn queens.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '8/8/8/6k1/1P6/8/8/7K b - - 0 1',
        text: {
          es: 'El cuadrado del peón va de b4 a f8. Se vuelve verde si tu rey puede entrar en su turno —Kf5—: peón alcanzado. Ámbar: el peón corona.',
          en: 'The pawn\'s square runs b4 to f8. It turns green when your king can step in on its move — Kf5: caught. Amber: the pawn queens.',
        },
        arrows: arrows('route', 'g5f5'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/P7/4k3/8/7K b - - 0 1',
        text: {
          es: 'Juegas con negras. El peón de a4 necesita cuatro jugadas para coronar, así que su cuadrado va de a4 a e8. Está verde: puedes entrar. Mete tu rey dentro.',
          en: 'You play Black. The a4 pawn needs four moves to queen, so its square runs from a4 to e8. It is green: you can get in. Step inside it.',
        },
        moves: ['e3d4'],
        also: ['e3e4'],
        why: {
          es: 'Kd4 (o Ke4) entra en el cuadrado a4–e4–e8–a8 y llegas a tiempo. Kf4 se queda fuera: tras a5 el cuadrado se encoge y el peón corona.',
          en: 'Kd4 (or Ke4) enters the a4–e4–e8–a8 square, so you arrive in time. Kf4 stays outside: after a5 the square shrinks and the pawn queens.',
        },
        arrows: arrows('route', 'e3d4'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/7P/3k4/8/K7 b - - 0 1',
        text: { es: 'Con negras otra vez: el cuadrado verde del peón de h4 va de d4 a h8. Entra.', en: 'Black again: the h4 pawn\'s green square runs from d4 to h8. Step in.' },
        moves: ['d3d4'],
        also: ['d3e4'],
        why: {
          es: 'Kd4 (o Ke4) entra en el cuadrado h4–d4–d8–h8, así que tu rey llega a h8 a tiempo.',
          en: 'Kd4 (or Ke4) steps into the h4–d4–d8–h8 square, so your king reaches h8 in time.',
        },
        arrows: arrows('route', 'd3d4'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/5k2/P7/8/8/K7 w - - 0 1',
        text: {
          es: 'El cuadrado está ámbar: el rey negro no llega. No pierdas ni un tiempo: avanza el peón y nadie lo alcanzará.',
          en: 'The square is amber: the black king cannot get in. Do not lose a single tempo: push the pawn and nothing will catch it.',
        },
        moves: ['a4a5'],
        why: {
          es: 'El cuadrado de a4 llega solo a la columna e y su rey está en f5: fuera. Cada avance encoge el cuadrado. Una jugada de rey le daría el tiempo para entrar.',
          en: 'The a4 square reaches only the e-file and his king is on f5: outside. Each push shrinks the square. A king move would give him the tempo to step in.',
        },
        arrows: arrows('plan', 'a4a8'),
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/2k5/7P/8/8/7K w - - 0 1',
        text: { es: 'Ahora con blancas: ¿verde o ámbar? Si su rey no llega, no pierdas tiempo.', en: 'Now as White: green or amber? If his king cannot get in, do not waste a tempo.' },
        moves: ['h4h5'],
        why: {
          es: 'Su rey en c5 está fuera del cuadrado h4–d4–d8–h8. h5 lo encoge a e5–h8 y ya no puede entrar.',
          en: 'His king on c5 is outside the h4–d4–d8–h8 square. h5 shrinks it to e5–h8 and he can no longer get in.',
        },
        arrows: arrows('plan', 'h4h8'),
      },
      {
        kind: 'practice',
        fen: '8/8/8/8/2P5/5k2/8/K7 b - - 0 1',
        text: {
          es: 'Con negras: el cuadrado del peón de c4 va de c4 a g8. Entra ya con Ke4 o Kf4 —el cuadrado se vuelve verde—, sigue al peón en diagonal y captúralo.',
          en: 'As Black: the c4 pawn\'s square runs from c4 to g8. Step in now with Ke4 or Kf4 — the square turns green — then chase the pawn diagonally and take it.',
        },
        goal: 'draw',
      },
      {
        kind: 'practice',
        fen: '8/8/8/8/6P1/2k5/8/7K b - - 0 1',
        text: {
          es: 'Una repetición más con negras: el cuadrado del peón de g4 va de c4 a g8. Entra con Kd4 para que se vuelva verde, persigue al peón y haz tablas.',
          en: 'One more rep as Black: the g4 pawn\'s square runs from c4 to g8. Step in with Kd4 so it turns green, chase the pawn, and hold the draw.',
        },
        goal: 'draw',
      },
    ],
  },
  {
    id: 'lucena',
    category: 'endgames',
    title: { es: 'La posición de Lucena', en: 'The Lucena position' },
    intro: {
      es: 'Torre y peón contra torre, con tu peón en séptima y tu rey delante de él: se gana construyendo un puente. Aleja al rey rival con un jaque, sube tu torre a la cuarta fila y saca tu rey; cuando la torre rival dé jaques, tu torre se interpondrá.',
      en: 'Rook and pawn against rook, with your pawn on the seventh and your king in front of it: you win by building a bridge. Push the enemy king away with a check, lift your rook to the fourth rank and bring your king out; when the enemy rook starts checking, your rook steps in between.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        text: {
          es: 'Tu rey está atascado delante del peón. El plan: aleja su rey una columna con jaque, sube tu torre a la cuarta fila y sal con el rey.',
          en: 'Your king is stuck in front of its pawn. The plan: check his king one file away, lift your rook to the fourth rank, then walk out.',
        },
        arrows: [...arrows('route', 'c1d1 d1d4'), ...arrows('plan', 'b8c7')],
      },
      {
        kind: 'concept',
        fen: '8/1P2k3/1K6/8/3R4/8/8/1r6 w - - 0 1',
        text: {
          es: 'El puente: cuando su torre da jaque desde atrás, Rb4 se interpone. Se acaban los jaques y el peón corona.',
          en: 'The bridge: when his rook checks from behind, Rb4 steps in between. The checks stop, and the pawn queens.',
        },
        arrows: arrows('key', 'd4b4'),
        marks: marks('key', 'b4'),
      },
      {
        kind: 'puzzle',
        fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        text: {
          es: 'Primero da un jaque con la torre para alejar al rey negro una columna más.',
          en: 'First check with the rook to push the black king one more file away.',
        },
        moves: ['c1d1'],
        why: {
          es: 'Rd1+ aleja a su rey de c7 y c8. Con la columna d cortada, tu rey podrá salir por c7 sin que el suyo se lo impida.',
          en: 'Rd1+ drives his king away from c7 and c8. With the d-file cut, your king can later step out to c7 without his king in the way.',
        },
        arrows: arrows('plan', 'd1d8'),
      },
      {
        kind: 'puzzle',
        fen: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1',
        text: {
          es: 'Sube la torre a la cuarta fila. Ese es el puente que protegerá a tu rey de los jaques.',
          en: 'Lift the rook to the fourth rank. That is the bridge that will shield your king from the checks.',
        },
        moves: ['d1d4'],
        why: {
          es: 'Rd4 prepara el puente: cuando tu rey salga y lleguen los jaques, esta torre podrá interponerse en b4. Si sales antes, los jaques no terminan nunca.',
          en: 'Rd4 prepares the bridge: once your king walks out and the checks begin, this rook can block on b4. Walk out first and the checks never end.',
        },
        arrows: arrows('route', 'd1d4'),
      },
      {
        kind: 'puzzle',
        fen: '1K6/1P2k3/8/8/3R4/8/8/r7 w - - 0 1',
        text: {
          es: 'Saca el rey de delante del peón. Cuando la torre negra te dé jaque, sigue bajando hacia tu torre.',
          en: 'Bring the king out from in front of the pawn. When the black rook checks, keep walking down towards your rook.',
        },
        moves: ['b8c7', 'a1c1', 'c7b6'],
        why: {
          es: 'Tu rey baja hacia su torre. Tras Rb1+, Rb4 se interpone —el puente— y el peón corona.',
          en: 'Your king walks down toward its rook. After ...Rb1+, Rb4 blocks — the bridge — and the pawn queens.',
        },
        arrows: arrows('key', 'd4b4'),
      },
      {
        kind: 'puzzle',
        fen: '4K3/1k2P3/8/8/8/8/5r2/2R5 w - - 0 1',
        text: { es: 'Su rey ya está cortado. Construye el puente.', en: 'His king is already cut off. Build the bridge.' },
        moves: ['c1c4'],
        why: {
          es: 'Rc4 sube la torre a la cuarta fila: cuando tu rey salga y lleguen los jaques por la columna e, se interpondrá en e4.',
          en: 'Rc4 lifts the rook to the fourth rank: once your king walks out and the checks come down the e-file, it blocks on e4.',
        },
        arrows: arrows('route', 'c1c4'),
      },
      {
        kind: 'puzzle',
        fen: '8/1k2P3/8/4K3/2R5/8/8/4r3 w - - 0 1',
        text: { es: 'Te dan jaque por la columna e. Cierra el puente.', en: 'You are in check down the e-file. Complete the bridge.' },
        moves: ['c4e4'],
        why: {
          es: 'Re4 se interpone en el jaque: ese es el puente. Ya no hay más jaques y e8 llega enseguida.',
          en: 'Re4 blocks the check: that is the bridge. No more checks, and e8 follows.',
        },
        arrows: arrows('key', 'c4e4'),
      },
      {
        kind: 'practice',
        fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        text: {
          es: 'Ahora todo el plan contra el motor, en orden: jaque para alejar su rey, torre a la cuarta fila, saca tu rey hacia tu torre e interpón la torre ante los jaques. Corona.',
          en: 'Now the whole plan against the engine, in order: check his king away, rook to the fourth rank, walk your king toward your rook, and block the checks with the rook. Promote.',
        },
        goal: 'promote',
      },
    ],
  },
  {
    id: 'philidor',
    category: 'endgames',
    title: { es: 'La defensa de Philidor', en: 'The Philidor defence' },
    intro: {
      es: 'Con torre contra torre y peón, la defensa de Philidor hace tablas. Mientras el peón no haya llegado a tu tercera fila, tu torre se queda en ella y no deja pasar al rey. Cuando el peón avanza, el rey rival ya no tiene dónde esconderse: tu torre se va al fondo y da jaques por detrás.',
      en: 'With rook against rook and pawn, the Philidor defence holds the draw. While the pawn has not reached your third rank, your rook stays on it and keeps the king out. Once the pawn advances, the enemy king has nowhere left to hide: your rook drops to the back and checks from behind.',
    },
    steps: [
      {
        kind: 'concept',
        fen: '4k3/R7/1r6/3KP3/8/8/8/8 w - - 1 2',
        before: ['b1', 'b6'],
        text: {
          es: 'Tu torre en la sexta fila impide que el rey blanco pise d6 o e6. Mantén esa fila y espera.',
          en: 'Your rook on the sixth rank keeps the white king off d6 and e6. Hold that rank and wait.',
        },
        arrows: arrows('plan', 'b6h6'),
        marks: marks('key', 'd6 e6'),
      },
      {
        kind: 'concept',
        fen: '4k3/R7/1r2P3/3K4/8/8/8/8 b - - 0 1',
        text: {
          es: 'Cuando el peón pisa la sexta, su rey ya no tiene refugio delante. Baja la torre a la primera fila y da jaques por detrás.',
          en: 'Once the pawn steps onto the sixth, his king has no shelter in front. Drop the rook to the first rank and check from behind.',
        },
        arrows: [...arrows('plan', 'b6b1'), ...arrows('threat', 'b1d1')],
      },
      {
        kind: 'puzzle',
        fen: '4k3/R7/8/3KP3/8/8/8/1r6 b - - 0 1',
        text: {
          es: 'Juegas con negras. Lleva la torre a tu tercera fila (la sexta) para que el rey blanco no pueda avanzar.',
          en: 'You play Black. Put the rook on your third rank (the sixth) so the white king cannot advance.',
        },
        moves: ['b1b6'],
        why: {
          es: 'Rb6 vigila la sexta fila: el rey blanco no puede pisar d6 ni e6. Si tu torre se queda pasiva en la octava, el rey llega a la sexta y la defensa suele hundirse.',
          en: 'Rb6 guards the sixth rank: the white king cannot step onto d6 or e6. Leave your rook passive on the eighth and the king reaches the sixth — that defence usually collapses.',
        },
        arrows: arrows('plan', 'b6h6'),
      },
      {
        kind: 'puzzle',
        fen: '3k4/7R/8/3PK3/8/8/8/6r1 b - - 0 1',
        text: { es: 'La misma posición, reflejada. Cierra la sexta fila.', en: 'The same position, mirrored. Shut the sixth rank.' },
        moves: ['g1g6'],
        why: {
          es: 'Rg6 vigila la sexta fila: el rey blanco no puede pisar d6 ni e6 y no avanza.',
          en: 'Rg6 guards the sixth rank: the white king cannot step onto d6 or e6 and gets no further.',
        },
        arrows: arrows('plan', 'g6a6'),
      },
      {
        kind: 'puzzle',
        fen: '4k3/R7/1r2P3/3K4/8/8/8/8 b - - 0 1',
        text: {
          es: 'El peón ha avanzado. Ahora lleva la torre a la primera fila: desde allí darás jaques por detrás y el rey blanco no tendrá refugio.',
          en: 'The pawn has advanced. Now take the rook to the first rank: from there you check from behind and the white king has no shelter.',
        },
        moves: ['b6b1'],
        why: {
          es: 'Con el peón en e6, el rey blanco no tiene casilla delante para esconderse. Desde la primera fila tu torre da jaque tras jaque desde lejos.',
          en: 'With the pawn on e6, the white king has no square in front to hide from checks. From the first rank your rook checks again and again from far away.',
        },
        arrows: arrows('plan', 'b6b1'),
      },
      {
        kind: 'puzzle',
        fen: '3k4/7R/3P2r1/4K3/8/8/8/8 b - - 0 1',
        text: { es: 'Reflejada otra vez: el peón ya pisó la sexta. Cambia de fase.', en: 'Mirrored again: the pawn has stepped onto the sixth. Switch phase.' },
        moves: ['g6g1'],
        why: {
          es: 'El peón en d6 le quita el refugio al rey blanco. Rg1 va al fondo para dar jaques por detrás hasta el final.',
          en: 'The pawn on d6 takes away the white king\'s shelter. Rg1 drops to the back to check from behind until the end.',
        },
        arrows: arrows('plan', 'g6g1'),
      },
      {
        kind: 'practice',
        fen: '4k3/R7/8/3KP3/8/8/8/1r6 b - - 0 1',
        text: {
          es: 'Ahora contra el motor, en dos fases: torre a la sexta fila y espera allí; cuando el peón la pise, baja la torre a la primera y da jaques por detrás.',
          en: 'Now against the engine, in two phases: rook to the sixth rank and wait there; once the pawn steps onto it, drop the rook to the first rank and check from behind.',
        },
        goal: 'draw',
        hold: 12,
      },
      {
        kind: 'practice',
        fen: '3k4/7R/8/3PK3/8/8/8/6r1 b - - 0 1',
        text: {
          es: 'La posición reflejada: el mismo plan. Torre a la sexta fila y, cuando el peón avance, jaques por detrás desde la primera.',
          en: 'The mirrored position: the same plan. Rook to the sixth rank, and once the pawn advances, checks from behind from the first rank.',
        },
        goal: 'draw',
        hold: 12,
      },
    ],
  },
]

/** Reusable coach lines for the appended repetitions: the position changes, the pattern stays fixed. */
const COPY: Record<string, { text: L10n; why: L10n }> = {
  hanging_pieces: {
    text: { en: 'Scan the board before anything else: one enemy piece is undefended. Take it.', es: 'Antes que nada, recorre el tablero: una pieza rival está indefensa. Captúrala.' },
    why: { en: 'Hanging piece: nothing defends the target, so capturing it wins material — sometimes with mate.', es: 'Pieza colgada: nada defiende el objetivo, así que capturarlo gana material — a veces con mate.' },
  },
  mate_in_one: {
    text: { en: 'You have mate in one. Check every checking move and finish the game.', es: 'Tienes mate en una. Revisa todos los jaques y termina la partida.' },
    why: { en: 'Mate in one: the checking move leaves no escape, no block and no capture.', es: 'Mate en una: el jaque no deja ni huida, ni bloqueo, ni captura.' },
  },
  smothered_mate: {
    text: { en: 'The enemy king is boxed in by his own pieces. Find the knight jump that mates him.', es: 'El rey rival está encerrado por sus propias piezas. Encuentra el salto de caballo que le da mate.' },
    why: { en: 'Smothered mate: the knight checks a king whose own pieces block every escape.', es: 'Mate de la coz: el caballo da jaque a un rey cuyas propias piezas bloquean todas las salidas.' },
  },
  arabian_mate: {
    text: { en: 'Rook and knight are working together. Find the rook move that mates the cornered king.', es: 'Torre y caballo trabajan juntos. Encuentra la jugada de torre que da mate al rey acorralado.' },
    why: { en: 'Arabian mate: the knight protects the rook and covers the king’s escape squares.', es: 'Mate árabe: el caballo protege a la torre y cubre las casillas de huida del rey.' },
  },
  forks: {
    text: { en: 'Play the knight fork: give check while attacking a second piece, then win it.', es: 'Juega el ataque doble de caballo: da jaque atacando también otra pieza y luego gánala.' },
    why: { en: 'Fork: one move attacks two targets; the king must move, so the other piece falls.', es: 'Ataque doble: una jugada ataca dos objetivos; el rey debe moverse y la otra pieza cae.' },
  },
  pin: {
    text: { en: 'Use the pin: attack along the line so the defender cannot move, then win the pinned piece.', es: 'Usa la clavada: ataca por la línea para que el defensor no pueda moverse y luego gana la pieza clavada.' },
    why: { en: 'Pin: the piece cannot leave the line without exposing the king or a more valuable piece.', es: 'Clavada: la pieza no puede salir de la línea sin exponer al rey o a una pieza más valiosa.' },
  },
  skewer: {
    text: { en: 'Give the skewer check: when the king steps aside, take the piece behind him.', es: 'Da el jaque de la enfilada: cuando el rey se aparte, captura la pieza que queda detrás.' },
    why: { en: 'Skewer: the valuable piece in front must move, exposing the piece behind it on the same line.', es: 'Enfilada: la pieza valiosa de delante debe moverse y deja expuesta la pieza que está detrás en la misma línea.' },
  },
  discovered_attack: {
    text: { en: 'Move the front piece with maximum effect and uncover the attack behind it.', es: 'Mueve la pieza de delante con el máximo efecto y descubre el ataque que hay detrás.' },
    why: { en: 'Discovered attack: moving the front piece opens a line, so the opponent cannot answer both threats.', es: 'Ataque a la descubierta: mover la pieza de delante abre una línea y el rival no puede atender las dos amenazas.' },
  },
}

const extraPuzzle = (fen: string, copy: { text: L10n; why: L10n }, moves: string[], also?: string[]): LessonStep => ({
  kind: 'puzzle',
  fen,
  text: { en: copy.text.en, es: copy.text.es },
  moves,
  why: { en: copy.why.en, es: copy.why.es },
  arrows: [{ uci: moves[0].slice(0, 4), tone: 'key' }],
  ...(also ? { also } : {}),
})

/** Extra hands-on repetitions for the basics, checkmates and tactics, appended after the original steps. */
const CORE_EXTRA_STEPS: Record<string, LessonStep[]> = {
  'hanging-pieces': [
    // lichess 0UbPw, rating 600: Qxf1#
    extraPuzzle('6k1/8/4p1p1/Q2p1p1p/2qP1P2/6P1/7P/2r1BR1K b - - 0 39', COPY.hanging_pieces, ['c4f1']),
    // lichess 1TrRJ, rating 600: Qxe8#
    extraPuzzle('4r1k1/r2Q1ppp/2p2q2/3p4/5P2/8/P5PP/5R1K w - - 0 28', COPY.hanging_pieces, ['d7e8']),
    // lichess 3B66I, rating 600: Qxf8#
    extraPuzzle('5r1k/pR2Q1pp/2p2p2/6q1/2B5/7P/P7/7K w - - 2 33', COPY.hanging_pieces, ['e7f8']),
    // lichess 1oB71, rating 601: Qxf8#
    extraPuzzle('r1b2r1k/1p1p2p1/3Qp2p/p7/7q/2NB1P2/PPP3P1/2KR4 w - - 0 18', COPY.hanging_pieces, ['d6f8']),
  ],
  'mate-in-one': [
    // lichess 02qfr, rating 600: Rf1#
    extraPuzzle('8/4Rpk1/Rp1p1rp1/2p3r1/P1P5/3P4/2P4P/7K b - - 2 29', COPY.mate_in_one, ['f6f1']),
    // lichess 0B5BS, rating 600: Qh2#
    extraPuzzle('2kr2r1/p1p2pp1/2pb1n2/4q1Bp/4P3/2N2Q1P/PPP2PP1/3R1RK1 b - - 5 14', COPY.mate_in_one, ['e5h2']),
    // lichess 0ZCiJ, rating 600: Qxf2#
    extraPuzzle('2k5/1b3pp1/pq1p1n2/4p3/1p2P2b/3P4/BPP1KRP1/R1BQ4 b - - 0 26', COPY.mate_in_one, ['b6f2']),
    // lichess 24Xyu, rating 600: Qxh7#
    extraPuzzle('r4r1k/pppq1p1p/1b1p2p1/7Q/4PB2/Pb1P3R/1PP3PP/5R1K w - - 0 19', COPY.mate_in_one, ['h5h7']),
  ],
  'smothered-mate': [
    // lichess 3qy1B, rating 610: Nxf7#
    extraPuzzle('r1bqr1nk/1np2pbp/pp1p2p1/3Pp1N1/PPP1P3/2N1B2P/2Q1BPP1/R4RK1 w - - 3 15', COPY.smothered_mate, ['g5f7']),
    // lichess 3u4dR, rating 616: Nf2#
    extraPuzzle('r4rk1/p2bppbp/2pp2p1/4P3/2B2P2/2P4n/PP1N2PP/R1BQ2RK b - - 0 16', COPY.smothered_mate, ['h3f2']),
    // lichess 4432c, rating 618: Nhf2#
    extraPuzzle('r1b3k1/pp3p1p/6p1/4N3/6n1/2N4n/PPB3PP/R2Q2RK b - - 0 22', COPY.smothered_mate, ['h3f2']),
    // lichess 3min5, rating 623: Nf2#
    extraPuzzle('5rk1/1p1bb1pp/p3p3/P2pN3/1P4n1/2BB4/6PP/R5RK b - - 3 28', COPY.smothered_mate, ['g4f2']),
    // lichess 3tHQU, rating 625: Nhf7#
    extraPuzzle('1r1q2rk/4n1pp/2nN3N/b7/8/8/PP3PPP/R1BR2K1 w - - 0 22', COPY.smothered_mate, ['h6f7']),
  ],
  'arabian-mate': [
    // lichess 2iYNw, rating 602: Rh7#
    extraPuzzle('5r1k/4R3/2p2N1p/p3P3/p7/3P3P/2P3PK/q7 w - - 0 34', COPY.arabian_mate, ['e7h7']),
    // lichess 3ngLS, rating 606: Rxg8#
    extraPuzzle('6rk/8/5N2/p1p3R1/8/P3p3/1PK2P2/7r w - - 0 52', COPY.arabian_mate, ['g5g8']),
    // lichess 43Uyg, rating 612: Rxg1#
    extraPuzzle('7k/4qp1p/4bp1B/7Q/3RB1r1/5n2/PPP2P1P/6RK b - - 0 31', COPY.arabian_mate, ['g4g1']),
    // lichess 1hPIt, rating 616: Rxh7#
    extraPuzzle('3r3k/5p1p/1p3Np1/p1p2bP1/8/8/3r3R/6NK w - - 1 38', COPY.arabian_mate, ['h2h7']),
    // lichess 0Q6gU, rating 623: Rxh7#
    extraPuzzle('3r1r1k/p2p3p/1p2nNp1/4P3/6P1/2R5/PP5R/5K2 w - - 0 28', COPY.arabian_mate, ['h2h7']),
  ],
  forks: [
    // lichess 21Iz4, rating 601: Nf5+ Kf6 Nxd4
    extraPuzzle('8/5pkp/2p5/3b4/3r4/3PN2P/6P1/6RK w - - 2 40', COPY.forks, ['e3f5', 'g7f6', 'f5d4']),
    // lichess 3Fbp4, rating 601: Nf2+ Kg1 Nxd1
    extraPuzzle('2k5/1pp5/4p2p/4Pp2/2P1p1p1/N2n4/6PP/3Q3K b - - 0 37', COPY.forks, ['d3f2', 'h1g1', 'f2d1']),
    // lichess 0X6FG, rating 604: Nf4+ Kf3 Nxd5
    extraPuzzle('3n4/1p6/4nkp1/p2R4/6P1/7P/PP3PK1/8 b - - 1 27', COPY.forks, ['e6f4', 'g2f3', 'f4d5']),
    // lichess 1ITnp, rating 604: Ne2+ Kf1 Nxc1
    extraPuzzle('5k2/5pp1/1p2p2p/3p4/3P4/2n1P2P/5PP1/2R3K1 b - - 1 27', COPY.forks, ['c3e2', 'g1f1', 'e2c1']),
  ],
  pin: [
    // lichess 3yDPh, rating 610: Rc8 Kf8 Rxd8+
    extraPuzzle('3r2k1/p2P1p1p/1p6/3n1p2/3P1p2/P5P1/1P3P1P/2R3K1 w - - 0 30', COPY.pin, ['c1c8', 'g8f8', 'c8d8']),
    // lichess 3Zsdz, rating 630: Bc5 Kf1 Bxd4
    extraPuzzle('7r/4bkpp/p1B2p2/8/3R4/6P1/PP4PP/6K1 b - - 0 31', COPY.pin, ['e7c5', 'g1f1', 'c5d4']),
    // lichess 1qNV3, rating 641: Rxf4 Qxf4 Qxf4+
    extraPuzzle('8/5k1p/6p1/p1p2q2/3p1r2/1P1P4/P4RPP/5Q1K w - - 1 38', COPY.pin, ['f2f4', 'f5f4', 'f1f4']),
  ],
  skewer: [
    // lichess 2UN0W, rating 600: Rh7+ Kd6 Rxb7
    extraPuzzle('8/1r2k3/1p5R/p7/P2K4/1P6/8/8 w - - 6 63', COPY.skewer, ['h6h7', 'e7d6', 'h7b7']),
    // lichess 2EDu1, rating 601: Rg8+ Ke7 Rxa8
    extraPuzzle('r2k4/6Rp/3p4/8/p7/8/3K1PPP/8 w - - 0 29', COPY.skewer, ['g7g8', 'd8e7', 'g8a8']),
    // lichess 3QKeF, rating 605: Rxc1+ Kf2 Rxh1
    extraPuzzle('2r3k1/p4ppp/1p2p3/5P1n/1B1PP3/P7/1P4PP/2R1K2R b K - 0 23', COPY.skewer, ['c8c1', 'e1f2', 'c1h1']),
    // lichess 0jlPV, rating 606: Rh1+ Kg2 Rxa1
    extraPuzzle('1k6/2p5/1p1p1p2/p7/P2Np2r/2P1P3/5P2/R4K2 b - - 0 34', COPY.skewer, ['h4h1', 'f1g2', 'h1a1']),
    // lichess 18M36, rating 607: Ra1+ Kd2 Rxf1
    extraPuzzle('6k1/1p3p1p/3N2b1/4p1p1/2P3P1/8/rPP4P/2K2R2 b - - 1 27', COPY.skewer, ['a2a1', 'c1d2', 'a1f1']),
  ],
  'discovered-attack': [
    // lichess 2PhmU, rating 603: Bxf7+ Kxf7 Rxd8
    extraPuzzle('3r2k1/ppn2p1p/6p1/3B4/2P5/8/P4PPP/3R2K1 w - - 1 31', COPY.discovered_attack, ['d5f7', 'g8f7', 'd1d8']),
    // lichess 22aK7, rating 612: Nf3+ gxf3 Rxe1+
    extraPuzzle('4r3/1p6/p1k3p1/2P1n3/PP1R4/3b3P/6P1/4R1K1 b - - 2 38', COPY.discovered_attack, ['e5f3', 'g2f3', 'e8e1']),
    // lichess 3zgWh, rating 618: Bxh7+ Kxh7 Rxd8
    extraPuzzle('3r2k1/ppr2ppp/4b3/8/8/P1PB3P/2KR2P1/R7 w - - 1 23', COPY.discovered_attack, ['d3h7', 'g8h7', 'd2d8']),
    // lichess 2lKdb, rating 622: Rxe1+ Rxe1 Qxf4
    extraPuzzle('1r4k1/p2b1p1p/2pq2p1/3pr3/5Q2/1P1B3P/P1P2PP1/R3R1K1 b - - 3 23', COPY.discovered_attack, ['e5e1', 'a1e1', 'd6f4']),
    // lichess 3dCfD, rating 624: Bxf7+ Kxf7 Rxd8
    extraPuzzle('3r4/p4pb1/1p4kp/2pBp1p1/2P1P3/5KP1/PP1R1P1P/8 w - - 1 26', COPY.discovered_attack, ['d5f7', 'g6f7', 'd2d8']),
  ],
}

for (const lesson of CORE_LESSONS) lesson.steps.push(...(CORE_EXTRA_STEPS[lesson.id] ?? []))
