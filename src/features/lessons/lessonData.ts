import { SYSTEM_LESSONS } from './systems'
import { TRACK_LESSONS } from './tracks'

export type L10n = { es: string; en: string }

/**
 * Visual teaching marks drawn on the board. Arrow tones map to chessground brushes: a plan
 * (green), a threat or a weakness being hit (red), a piece's route (blue), the key idea (yellow).
 * Arrows need not be legal moves — a pawn's march or a knight's three-move journey are routes.
 */
export interface Arrow {
  uci: string
  tone: 'plan' | 'threat' | 'route' | 'key'
}
/** A lit square: a key square the side fights for, or a weakness it aims at (or must cover). */
export interface Mark {
  square: string
  tone: 'key' | 'weak'
}

export type LessonStep =
  | {
      kind: 'puzzle'
      fen: string
      text: L10n
      /** UCI: solver move, scripted reply, solver move… (any mate counts on the last move) */
      moves: string[]
      /** other last moves that are just as good (endgames often have several), accepted too */
      also?: string[]
      /** the reason behind the move, shown once it is found — the point is never just the move */
      why?: L10n
      /** drawn once the move is found, to show the idea it serves */
      arrows?: Arrow[]
      marks?: Mark[]
    }
  | {
      kind: 'practice'
      fen: string
      text: L10n
      /** promote: done once the pawn queens where it cannot simply be taken back */
      goal: 'win' | 'draw' | 'promote'
      /** engine strength for the defending side */
      elo?: number
      /** draw goal: done after this many of the learner's moves if the engine sees no win any more */
      hold?: number
    }
  | {
      /** a position that explains one idea, drawn on the board: read it, then continue */
      kind: 'concept'
      fen: string
      text: L10n
      arrows?: Arrow[]
      marks?: Mark[]
    }
  | {
      /** a question about the WHY, answered by tapping one option; the reason is shown either way */
      kind: 'quiz'
      fen: string
      text: L10n
      options: L10n[]
      /** index into options */
      answer: number
      why: L10n
      arrows?: Arrow[]
      marks?: Mark[]
    }
  | {
      /**
       * Play a line by hand from its start — the system's setup from move one. The learner plays
       * every move of `side`, the other side answers by itself. Guided shows each move first
       * (arrow + reason); recall asks for it from memory. Misses go to the lesson's fix round.
       */
      kind: 'walk'
      /** the line's start position (usually the initial position: after('')) */
      fen: string
      text: L10n
      /** the whole line in SAN from fen, both sides' moves */
      line: string
      side: 'w' | 'b'
      mode: 'guided' | 'recall'
      /** why each of the learner's moves is played, keyed by its ply index in the line */
      notes?: Record<number, L10n>
    }

export interface Lesson {
  id: string
  category: 'basics' | 'checkmates' | 'tactics' | 'strategy' | 'endgames' | 'systems'
  title: L10n
  intro: L10n
  steps: LessonStep[]
  /** endgame pattern this lesson teaches — the completion screen hands off to its drill for spaced repetition */
  drill?: string
  /** systems: the opening system this lesson belongs to, and its level on that system's path */
  system?: string
  level?: number
  /** the side the board is shown from for concept and quiz steps — the side the system is played by */
  side?: 'w' | 'b'
}

const CORE_LESSONS: Lesson[] = [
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
        // Kd1! — tb-fastest (dtm-24); the march begins immediately, not when the box is small
        moves: ['e1d1', 'e4e3'],
      },
      {
        kind: 'puzzle',
        fen: '8/8/8/R7/8/4k3/8/3K4 w - - 0 1',
        text: {
          es: 'Él se alejó del muro — así que el muro lo sigue. La torre baja una fila y la caja se encoge: ahora está confinado bajo la cuarta fila. (Viene a por la torre — bien, mira lo que pasa después.)',
          en: 'He stepped away from the wall — so the wall steps after him. The rook drops a rank and the box shrinks: he is now confined below the fourth rank. (He is coming for the rook — good, watch what happens next.)',
        },
        // Ra4! — the unique fastest (dtm-22): the wall follows the king down
        moves: ['a5a4', 'e3d3'],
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
        // Rh3! — tb-fastest (dtm-14): the box shrinks to two ranks
        moves: ['h4h3'],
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

export const LESSONS: Lesson[] = [...CORE_LESSONS, ...TRACK_LESSONS, ...SYSTEM_LESSONS]

/** the flat categories listed lesson by lesson; systems get their own section, a path of levels per system */
export const CATEGORIES: Lesson['category'][] = ['basics', 'checkmates', 'tactics', 'strategy', 'endgames']
