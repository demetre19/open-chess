import type { L10n, Lesson, LessonStep } from './lessonData'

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
        kind: 'puzzle',
        fen: '8/8/8/4k3/8/8/8/4K2Q w - - 0 1',
        text: {
          es: 'La dama es un muro, no una máquina de jaques. No des jaque: ¡córtalo! Encuentra la jugada que encierra al rey — nunca cruzará la sexta fila. (Jugar Qe4+ o Qd5+ parece activo, pero el rey simplemente la captura.)',
          en: 'The queen is a wall, not a checking machine. Don\'t check — cut him off! Find the move that boxes the king in — he will never cross the sixth rank. (Checking with Qe4+ or Qd5+ looks active, but the king simply takes her.)',
        },
        // Qc6! — the unique fastest win (dtm-12); the adjacent checks literally lose the queen
        moves: ['h1c6', 'e5f4'],
      },
      {
        kind: 'puzzle',
        fen: '8/8/2Q5/8/5k2/8/8/4K3 w - - 0 1',
        text: {
          es: 'Ahora encoge la caja — otra vez sin jaque. La dama se acerca al centro y aprieta las paredes. Jaquear aquí (Qd6+) es más lento: el jaque solo empuja al rey, el muro lo atrapa.',
          en: 'Now shrink the box — again without checking. The queen glides toward the center and tightens the walls. Checking here (Qd6+) is slower: a check just pushes the king, a wall traps him.',
        },
        // Qd5! — Qc5 and Qe6 shrink just as fast, all three count
        moves: ['c6d5'],
        also: ['c6c5', 'c6e6'],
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
      },
      {
        kind: 'practice',
        fen: '8/8/8/4k3/8/8/8/4K2Q w - - 0 1',
        text: {
          es: 'Ahora tú solo: encierra, encoge, acerca el rey y da mate. Sin jaques innecesarios — cada jaque que no encoge la caja es tiempo perdido.',
          en: 'Now on your own: box him, shrink, bring the king and mate. No pointless checks — every check that doesn\'t shrink the box is wasted time.',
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
        kind: 'puzzle',
        fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
        text: {
          es: 'La torre es demasiado débil para encerrar al rey en silencio — pero su muro es un jaque. ¡Córtalo! Encierra al rey bajo la quinta fila: nunca la cruzará.',
          en: 'The rook is too weak to wall the king in quietly — but its wall is a check. Cut him off! Box the king below the fifth rank: he will never cross it.',
        },
        // Ra5+! — tb-fastest (dtm-26) and the founding idea: the cutting check
        moves: ['a1a5', 'e5e4'],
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
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/8/R7/3k4/8/3K4 w - - 0 1',
        text: {
          es: 'Ataca la torre — pero huir a lo largo del muro no cuesta nada. Deslízala al otro extremo: mismo muro, mismo corte, y ahora tres columnas de distancia. La torre nunca pelea cuerpo a cuerpo.',
          en: 'He attacks the rook — but running along the wall costs nothing. Slide it to the far side: same wall, same cut, and now three files of distance. The rook never fights at close range.',
        },
        // Rh4! — tb-fastest (dtm-20): slide along the cutting rank, keep the cut and the distance
        moves: ['a4h4'],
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
      },
      {
        kind: 'practice',
        fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
        text: {
          es: 'Ahora tú solo: córtalo con jaque, haz marchar al rey, desliza la torre por el muro y remata con la oposición.',
          en: 'Now on your own: cut him off with check, march the king, slide the rook along the wall, and finish with the opposition.',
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
        kind: 'practice',
        fen: '8/8/8/3k4/8/8/8/R3K2R w - - 0 1',
        text: { es: 'Da jaque mate con las dos torres.', en: 'Checkmate with the two rooks.' },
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
        kind: 'practice',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        text: { es: 'Corona el peón y gana la partida.', en: 'Promote the pawn and win the game.' },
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
        kind: 'puzzle',
        fen: '4k3/8/2K5/8/4P3/8/8/8 w - - 0 1',
        text: {
          es: 'Las casillas clave del peón de e4 son d6, e6 y f6: si tu rey llega a una de ellas, la partida está ganada. Llega ya.',
          en: 'The key squares of the e4 pawn are d6, e6 and f6: once your king stands on one, the game is won. Get there now.',
        },
        moves: ['c6d6'],
      },
      {
        kind: 'puzzle',
        fen: '8/4k3/8/8/4PK2/8/8/8 w - - 0 1',
        text: {
          es: 'Ponte enfrente del rey negro con una casilla en medio. Así le tocará mover a él y tendrá que dejarte pasar.',
          en: 'Stand in front of the black king with one square between you. Then it is Black who must move and let you through.',
        },
        moves: ['f4e5'],
      },
      {
        kind: 'puzzle',
        fen: '8/4k3/8/8/4K3/4P3/8/8 b - - 0 1',
        text: {
          es: 'Ahora defiendes con negras. Toma tú la oposición para que el rey blanco no pueda avanzar.',
          en: 'Now you defend with Black. Take the opposition yourself so the white king cannot advance.',
        },
        moves: ['e7e6'],
      },
      {
        kind: 'practice',
        fen: '4k3/8/8/8/8/8/4P3/4K3 b - - 0 1',
        text: {
          es: 'Defiende con negras: quédate delante del peón y recupera la oposición cada vez que el rey blanco se acerque. Aguanta 12 jugadas sin dejarle pasar.',
          en: 'Defend with Black: stay in front of the pawn and win the opposition back whenever the white king comes closer. Hold for 12 moves without letting it through.',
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
        kind: 'puzzle',
        fen: '8/8/8/8/P7/4k3/8/7K b - - 0 1',
        text: {
          es: 'Juegas con negras. El peón de a4 necesita cuatro jugadas para coronar, así que su cuadrado va de a4 a e8. Mete tu rey dentro.',
          en: 'You play Black. The a4 pawn needs four moves to queen, so its square runs from a4 to e8. Step inside it.',
        },
        moves: ['e3d4'],
        also: ['e3e4'],
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/5k2/P7/8/8/K7 w - - 0 1',
        text: {
          es: 'El rey negro está fuera del cuadrado. No pierdas ni un tiempo: avanza el peón y nadie lo alcanzará.',
          en: 'The black king is outside the square. Do not lose a single tempo: push the pawn and nothing will catch it.',
        },
        moves: ['a4a5'],
      },
      {
        kind: 'practice',
        fen: '8/8/8/8/2P5/5k2/8/K7 b - - 0 1',
        text: {
          es: 'Con negras: alcanza el peón con tu rey y captúralo.',
          en: 'As Black: catch the pawn with your king and take it.',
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
        kind: 'puzzle',
        fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        text: {
          es: 'Primero da un jaque con la torre para alejar al rey negro una columna más.',
          en: 'First check with the rook to push the black king one more file away.',
        },
        moves: ['c1d1'],
      },
      {
        kind: 'puzzle',
        fen: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1',
        text: {
          es: 'Sube la torre a la cuarta fila. Ese es el puente que protegerá a tu rey de los jaques.',
          en: 'Lift the rook to the fourth rank. That is the bridge that will shield your king from the checks.',
        },
        moves: ['d1d4'],
      },
      {
        kind: 'puzzle',
        fen: '1K6/1P2k3/8/8/3R4/8/8/r7 w - - 0 1',
        text: {
          es: 'Saca el rey de delante del peón. Cuando la torre negra te dé jaque, sigue bajando hacia tu torre.',
          en: 'Bring the king out from in front of the pawn. When the black rook checks, keep walking down towards your rook.',
        },
        moves: ['b8c7', 'a1c1', 'c7b6'],
      },
      {
        kind: 'practice',
        fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        text: {
          es: 'Ahora juega tú todo el plan contra el motor y corona el peón.',
          en: 'Now play the whole plan against the engine and promote the pawn.',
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
        kind: 'puzzle',
        fen: '4k3/R7/8/3KP3/8/8/8/1r6 b - - 0 1',
        text: {
          es: 'Juegas con negras. Lleva la torre a tu tercera fila (la sexta) para que el rey blanco no pueda avanzar.',
          en: 'You play Black. Put the rook on your third rank (the sixth) so the white king cannot advance.',
        },
        moves: ['b1b6'],
      },
      {
        kind: 'puzzle',
        fen: '4k3/R7/1r2P3/3K4/8/8/8/8 b - - 0 1',
        text: {
          es: 'El peón ha avanzado. Ahora lleva la torre a la primera fila: desde allí darás jaques por detrás y el rey blanco no tendrá refugio.',
          en: 'The pawn has advanced. Now take the rook to the first rank: from there you check from behind and the white king has no shelter.',
        },
        moves: ['b6b1'],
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
  two_rooks: {
    text: { en: 'Play the strongest ladder move: check or tighten the net without letting the king escape.', es: 'Haz la jugada más fuerte de la escalera: da jaque o aprieta la red sin dejar escapar al rey.' },
    why: { en: 'Ladder mate: one rook gives the check while the other controls the rank the king wants to use.', es: 'Mate de la escalera: una torre da el jaque mientras la otra controla la fila que el rey quiere usar.' },
  },
  promote_pawn: {
    text: { en: 'Find the move that keeps the winning pawn plan going.', es: 'Encuentra la jugada que continúa el plan ganador del peón.' },
    why: { en: 'Promotion technique: your king controls the road first, then the pawn advances to queen.', es: 'Técnica de coronación: primero tu rey controla el camino y después el peón avanza hasta coronar.' },
  },
  opposition: {
    text: { en: 'Find the king move that wins the opposition battle.', es: 'Encuentra la jugada de rey que gana la batalla de la oposición.' },
    why: { en: 'Opposition: the side that makes the other king step aside gains the key squares in front of the pawn.', es: 'Oposición: el bando que obliga al otro rey a apartarse gana las casillas clave delante del peón.' },
  },
  rule_square: {
    text: { en: 'Use the square rule: step inside it if you defend, or push the pawn if the enemy king is outside.', es: 'Usa la regla del cuadrado: entra en él si defiendes o avanza el peón si el rey rival está fuera.' },
    why: { en: 'Rule of the square: the king catches the pawn only if it can enter the square drawn from the pawn to promotion.', es: 'Regla del cuadrado: el rey alcanza al peón solo si puede entrar en el cuadrado que va del peón a la coronación.' },
  },
  lucena: {
    text: { en: 'Find the next move in the Lucena bridge-building plan.', es: 'Encuentra la siguiente jugada del plan del puente de Lucena.' },
    why: { en: 'Lucena: the rook reaches the fourth rank and later interposes so the king can escape the checks and the pawn can queen.', es: 'Lucena: la torre sube a la cuarta fila y luego se interpone para que el rey escape de los jaques y el peón corone.' },
  },
  philidor: {
    text: { en: 'Defend with Black: find the rook move that keeps the Philidor fortress working.', es: 'Defiende con negras: encuentra la jugada de torre que mantiene la fortaleza de Philidor.' },
    why: { en: 'Philidor defence: hold the third rank until the pawn advances, then drop behind it and check from the rear.', es: 'Defensa Philidor: mantén la tercera fila hasta que el peón avance y después colócate detrás para dar jaques.' },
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

const extraPractice = (fen: string, en: string, es: string, goal: 'win' | 'draw' | 'promote', hold?: number): LessonStep => ({
  kind: 'practice',
  fen,
  text: { en, es },
  goal,
  ...(hold ? { hold } : {}),
})

/** Extra hands-on repetitions. They are appended only after the original steps so existing indexes stay stable. */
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
  'kq-vs-k': [
    extraPractice('8/8/3k4/8/8/8/8/4K2Q w - - 0 1', 'One more rep from a new angle: build the box, shrink it without checking, bring your king, and mate.', 'Una repetición más desde otro ángulo: construye la caja, encógela sin dar jaque, acerca a tu rey y da mate.', 'win'),
  ],
  'kr-vs-k': [
    extraPractice('8/8/8/3k4/8/8/8/4K2R w - - 0 1', 'One more rep with the rook: cut the king off, march your own king, slide the rook away when attacked, and mate.', 'Una repetición más con la torre: corta al rey, haz marchar al tuyo, desliza la torre cuando la ataquen y da mate.', 'win'),
  ],
  'two-rooks': [
    // tablebase main line from the practice position: Ra5+ Kc6 Rh6+ Kb7 Rg5 Ka7 Rg7+ Ka8 Rh8#
    extraPuzzle('8/8/8/3k4/8/8/8/R3K2R w - - 0 1', COPY.two_rooks, ['a1a5'], ['h1h5']),
    extraPuzzle('8/8/2k5/R7/8/8/8/4K2R w - - 2 2', COPY.two_rooks, ['h1h6']),
    extraPuzzle('8/1k6/7R/R7/8/8/8/4K3 w - - 4 3', COPY.two_rooks, ['a5g5']),
    extraPuzzle('8/k7/7R/6R1/8/8/8/4K3 w - - 6 4', COPY.two_rooks, ['g5g7']),
    extraPuzzle('k7/6R1/7R/8/8/8/8/4K3 w - - 8 5', COPY.two_rooks, ['h6h8']),
  ],
  'promote-pawn': [
    // tablebase main line from K+e5 vs K: e6+, Kd7, e7, e8=Q
    extraPuzzle('8/5k2/3K4/4P3/8/8/8/8 w - - 2 2', COPY.promote_pawn, ['e5e6']),
    extraPuzzle('5k2/8/3KP3/8/8/8/8/8 w - - 1 3', COPY.promote_pawn, ['d6d7']),
    extraPuzzle('8/3K2k1/4P3/8/8/8/8/8 w - - 3 4', COPY.promote_pawn, ['e6e7']),
    extraPuzzle('8/3KP3/5k2/8/8/8/8/8 w - - 1 5', COPY.promote_pawn, ['e7e8q']),
    extraPractice('4k3/8/8/4K3/4P3/8/8/8 w - - 0 1', 'One more rep: use your king to clear the road, push the pawn, promote it, and win.', 'Una repetición más: usa tu rey para abrir el camino, empuja el peón, corónalo y gana.', 'win'),
  ],
  opposition: [
    // mirrored tablebase positions: Kc6 reaches a key square; Kd5 takes the opposition
    extraPuzzle('3k4/8/1K6/8/3P4/8/8/8 w - - 0 1', COPY.opposition, ['b6c6']),
    extraPuzzle('8/3k4/8/8/3PK3/8/8/8 w - - 0 1', COPY.opposition, ['e4d5']),
  ],
  'rule-of-the-square': [
    // mirrored tablebase positions: enter the square, then push when the king is outside
    extraPuzzle('8/8/8/8/7P/3k4/8/K7 b - - 0 1', COPY.rule_square, ['d3d4'], ['d3e4']),
    extraPuzzle('8/8/8/2k5/7P/8/8/7K w - - 0 1', COPY.rule_square, ['h4h5']),
    extraPractice('8/8/8/8/6P1/2k5/8/7K b - - 0 1', 'One more rep as Black: enter the square, catch the pawn, and hold the draw.', 'Una repetición más con negras: entra en el cuadrado, alcanza el peón y haz tablas.', 'draw'),
  ],
  lucena: [
    // canonical Lucena tablebase positions: lift the rook, then interpose it on e4
    extraPuzzle('4K3/1k2P3/8/8/8/8/5r2/2R5 w - - 0 1', COPY.lucena, ['c1c4']),
    extraPuzzle('8/1k2P3/8/4K3/2R5/8/8/4r3 w - - 0 1', COPY.lucena, ['c4e4']),
  ],
  philidor: [
    // horizontally mirrored Philidor positions, tablebase draws: hold rank six, then drop to rank one
    extraPuzzle('3k4/7R/8/3PK3/8/8/8/6r1 b - - 0 1', COPY.philidor, ['g1g6']),
    extraPuzzle('3k4/7R/3P2r1/4K3/8/8/8/8 b - - 0 1', COPY.philidor, ['g6g1']),
    extraPractice('4k3/R7/8/3KP3/8/8/8/1r6 b - - 0 1', 'Now defend the whole Philidor position against the engine: hold the rank, then switch to rear checks.', 'Ahora defiende toda la posición de Philidor contra el motor: mantén la fila y luego cambia a jaques por detrás.', 'draw', 12),
    extraPractice('3k4/7R/8/3PK3/8/8/8/6r1 b - - 0 1', 'Defend the mirrored Philidor position too: same fortress, new orientation.', 'Defiende también la posición de Philidor reflejada: la misma fortaleza con otra orientación.', 'draw', 12),
  ],
}

for (const lesson of CORE_LESSONS) lesson.steps.push(...(CORE_EXTRA_STEPS[lesson.id] ?? []))
