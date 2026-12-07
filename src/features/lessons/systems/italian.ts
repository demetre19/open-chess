import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: Remote Chess Academy's two Italian Game crash courses, Rozman
// "How to Win at Chess" (opening principles and gambit logic), and "Openings for Beginners"
// (the Giuoco Piano/Evans move order). All teaching text is original.

const BISHOP = after('e4 e5 Nf3 Nc6 Bc4')
const GIUOCO = after('e4 e5 Nf3 Nc6 Bc4 Bc5')
const CENTRAL = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O')
const TWO_KNIGHTS = after('e4 e5 Nf3 Nc6 Bc4 Nf6')
const EVANS = after('e4 e5 Nf3 Nc6 Bc4 Bc5 b4')
const PIANISSIMO = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O')
const PIN_BASE = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5')
const PINNED = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 O-O Bg5 d6 Nd5 h6')
const H6_PLAN = after('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 h6 O-O d6 Be3')
const D5_POSITION = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3')
const FRIED = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5')
const BLACKBURNE = after('e4 e5 Nf3 Nc6 Bc4 Nd4')
const TRAXLER = after('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5')
const ITTRAP = after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3')

export const ITALIAN_INFO: SystemInfo = {
  id: 'italian',
  side: 'w',
  family: 'white-e4',
  name: l('Italian Game', 'Italiana'),
  tagline: l('Point at f7, strike with d4 — and make development your weapon', 'Apunta a f7, golpea con d4 y convierte el desarrollo en tu arma'),
}

export const ITALIAN: Lesson[] = [
  {
    id: 'italian-1',
    category: 'systems',
    system: 'italian',
    level: 1,
    side: 'w',
    title: l('The Italian: bishop, centre, f7', 'La Italiana: alfil, centro y f7'),
    intro: l(
      'The Italian is simple to learn and rich to play: develop fast, point the bishop at f7, then hit the centre with c3 and d4 before Black is ready.',
      'La Italiana es sencilla de aprender y rica de jugar: desarrolla rápido, apunta el alfil a f7 y luego golpea el centro con c3 y d4 antes de que las negras estén listas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BISHOP,
        text: l(
          'Bc4 is the signature. The bishop looks straight at f7, the only pawn in Black’s camp defended by the king alone. You are not attacking yet — you are storing pressure.',
          'Ac4 es la firma. El alfil mira directamente a f7, el único peón del campo negro defendido solo por el rey. Todavía no atacas: estás acumulando presión.',
        ),
        arrows: arrows('key', 'c4f7'),
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: GIUOCO,
        text: l(
          'Black mirrors you with …Bc5. Now c3 is the Italian’s spine: it prepares d4, when your two centre pawns hit e5 and the bishop on c5 in one move.',
          'Las negras te copian con …Ac5. Ahora c3 es la espina dorsal de la Italiana: prepara d4, cuando tus dos peones centrales golpean e5 y al alfil de c5 en una jugada.',
        ),
        arrows: [...arrows('plan', 'c2c3 d2d4'), ...arrows('threat', 'd4e5')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'quiz',
        fen: GIUOCO,
        text: l('Why spend a move on c3 when it blocks your b1 knight?', '¿Por qué gastar una jugada en c3 si bloquea a tu caballo de b1?'),
        options: [
          l('The centre is worth more than one perfect square for a knight', 'El centro vale más que una casilla perfecta para un caballo'),
          l('It mainly stops Black from castling', 'Sobre todo impide que las negras enroquen'),
          l('It is only a trap with no positional purpose', 'Es solo una trampa sin propósito posicional'),
        ],
        answer: 0,
        why: l(
          'd4 wins space with tempo. The knight can develop through d2 or a3; a broad centre and rapid development matter much more than its first-choice square.',
          'd4 gana espacio con tiempo. El caballo puede desarrollarse por d2 o a3; un centro amplio y el desarrollo rápido importan mucho más que su casilla favorita.',
        ),
        arrows: arrows('plan', 'c2c3 d2d4'),
      },
      {
        kind: 'puzzle',
        fen: GIUOCO,
        text: l('White to move. Choose the quiet move that gives the Italian its spine.', 'Juegan las blancas. Elige la jugada tranquila que da espina dorsal a la Italiana.'),
        moves: uci(GIUOCO, 'c3'),
        why: l(
          'c3! You do not attack yet — you load the spring. Next d4 hits the centre, gains space, and forces Black to make decisions before finishing development.',
          '¡c3! Todavía no atacas: cargas el resorte. El próximo d4 golpea el centro, gana espacio y obliga a las negras a decidir antes de terminar el desarrollo.',
        ),
        arrows: [...arrows('key', 'c2c3'), ...arrows('plan', 'd2d4')],
      },
      {
        kind: 'concept',
        fen: CENTRAL,
        text: l(
          'This is the Italian fight. Black grabbed e4, but you castled and the e-file is open. Development and central breaks are your money — not the pawn you temporarily lost.',
          'Esta es la lucha de la Italiana. Las negras tomaron e4, pero tú enrocaste y la columna e está abierta. El desarrollo y las rupturas centrales son tu dinero, no el peón que perdiste temporalmente.',
        ),
        arrows: [...arrows('route', 'f1e1'), ...arrows('plan', 'd4d5')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: CENTRAL,
        text: l('Why did White castle instead of defending the knight on c3?', '¿Por qué enrocaron las blancas en vez de defender el caballo de c3?'),
        options: [
          l('To win time: the open e-file and lead in development are the real threat', 'Para ganar tiempo: la columna e abierta y la ventaja de desarrollo son la verdadera amenaza'),
          l('Because the knight was already impossible to save', 'Porque el caballo ya era imposible de salvar'),
          l('To prepare a queen trade as soon as possible', 'Para preparar un cambio de damas lo antes posible'),
        ],
        answer: 0,
        why: l(
          'The Italian is an initiative opening. Castling unpins the knight, activates the rook on e1, and asks Black whether greed was worth falling behind in development.',
          'La Italiana es una apertura de iniciativa. Enrocar desclava el caballo, activa la torre en e1 y pregunta a las negras si la avaricia valía quedarse atrás en desarrollo.',
        ),
        arrows: arrows('route', 'e1g1 f1e1'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
        text: l(
          'The Two Knights is Black’s counterpunch: …Nf6 attacks your e4 pawn instead of copying you. Now choose your mood — solid d3, or the sharper Ng5 that again points at f7.',
          'El Dos Caballos es el contragolpe negro: …Cf6 ataca tu peón e4 en vez de copiarte. Ahora elige tu estado de ánimo: el sólido d3 o el más afilado Cg5, que otra vez apunta a f7.',
        ),
        arrows: [...arrows('threat', 'f6e4'), ...arrows('plan', 'f3g5')],
        marks: marks('weak', 'f7'),
      },
      {
        kind: 'concept',
        fen: EVANS,
        text: l(
          'The Evans Gambit is the Italian with the volume up: b4 deflects the bishop so c3 and d4 arrive with even more speed. You are buying time and central control, not donating a pawn.',
          'El Gambito Evans es la Italiana a todo volumen: b4 desvía al alfil para que c3 y d4 lleguen con aún más velocidad. Compras tiempo y control central; no regalas un peón.',
        ),
        arrows: [...arrows('key', 'b2b4'), ...arrows('plan', 'c2c3 d2d4')],
        marks: marks('key', 'd4'),
      },
    ],
  },
  {
    id: 'italian-2',
    category: 'systems',
    system: 'italian',
    level: 2,
    side: 'w',
    title: l('Italian plans: pins and central breaks', 'Planes de la Italiana: clavadas y rupturas'),
    intro: l(
      'The quiet Italian is not passive. You build a flexible centre, pin pieces that cannot escape, and choose the exact moment when d5 changes the whole position.',
      'La Italiana tranquila no es pasiva. Construyes un centro flexible, clavas piezas que no pueden escapar y eliges el momento exacto en que d5 cambia toda la posición.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: PIANISSIMO,
        text: l(
          'In the Giuoco Pianissimo you keep tension with d3 instead of releasing everything with d4. Knights often travel b1-d2-f1-g3, closer to Black’s king while the centre stays elastic.',
          'En el Giuoco Pianissimo mantienes la tensión con d3 en vez de soltarlo todo con d4. Los caballos suelen viajar b1-d2-f1-g3, más cerca del rey negro mientras el centro sigue elástico.',
        ),
        arrows: arrows('route', 'b1d2 d2f1 f1g3'),
        marks: marks('key', 'd3 e4'),
      },
      {
        kind: 'concept',
        fen: PIN_BASE,
        text: l(
          'Bg5 pins the f6 knight to Black’s queen. The pin is not a decoration: Nd5 adds a second attacker, and Black must calculate every move around the knight that cannot move.',
          'Ag5 clava el caballo de f6 contra la dama negra. La clavada no es decoración: Cd5 añade un segundo atacante y las negras deben calcular cada jugada alrededor del caballo que no puede moverse.',
        ),
        arrows: [...arrows('key', 'g5f6'), ...arrows('plan', 'c3d5')],
        marks: marks('key', 'f6'),
      },
      {
        kind: 'puzzle',
        fen: PINNED,
        text: l('Black kicked the pinned pieces with …h6. Punish the pin before it disappears.', 'Las negras golpearon las piezas clavadas con …h6. Castiga la clavada antes de que desaparezca.'),
        moves: uci(PINNED, 'Nxf6+ gxf6 Bxh6'),
        why: l(
          'Nxf6+! tears the king open because the pinned knight had to be taken. After …gxf6, Bxh6 wins the pawn and leaves Black’s king naked on the dark squares.',
          '¡Cxf6+! abre al rey porque el caballo clavado debía ser capturado. Tras …gxf6, Axh6 gana el peón y deja al rey negro desnudo en las casillas oscuras.',
        ),
        arrows: [...arrows('key', 'd5f6'), ...arrows('threat', 'g5h6')],
        marks: marks('weak', 'g7 h6'),
      },
      {
        kind: 'quiz',
        fen: PIN_BASE,
        text: l('Why is a pin useful even when you cannot win material immediately?', '¿Por qué es útil una clavada aunque no puedas ganar material de inmediato?'),
        options: [
          l('It removes a defender and lets you choose when the position opens', 'Elimina un defensor y te deja elegir cuándo se abre la posición'),
          l('It forces the pinned piece to capture itself', 'Obliga a la pieza clavada a capturarse a sí misma'),
          l('It is useful only because it looks threatening', 'Sirve solo porque parece amenazante'),
        ],
        answer: 0,
        why: l(
          'A pinned piece is a frozen defender. You can pile up, improve every other piece, and release the tension only when the tactics favour you.',
          'Una pieza clavada es un defensor congelado. Puedes acumular presión, mejorar todas tus demás piezas y soltar la tensión solo cuando las tácticas te favorecen.',
        ),
        arrows: arrows('key', 'g5f6'),
      },
      {
        kind: 'concept',
        fen: H6_PLAN,
        text: l(
          'If …h6 keeps your bishop out of g5, switch plans. Be3 offers the bishop trade; if Black takes, fxe3 opens the f-file, and Qe1-g3 plus Nh4 becomes a direct kingside plan.',
          'Si …h6 mantiene tu alfil fuera de g5, cambia de plan. Ae3 ofrece el cambio de alfiles; si las negras toman, fxe3 abre la columna f, y De1-g3 más Ch4 se convierte en un plan directo contra el rey.',
        ),
        arrows: [...arrows('route', 'd1e1 e1g3'), ...arrows('route', 'f3h4')],
        marks: marks('key', 'f2 g7'),
      },
      {
        kind: 'quiz',
        fen: PIANISSIMO,
        text: l('Why do Italian players often tuck in the quiet move a3?', '¿Por qué los jugadores de la Italiana suelen incluir la tranquila a3?'),
        options: [
          l('It gives the c4 bishop an escape square on a2', 'Da al alfil de c4 una casilla de escape en a2'),
          l('It wins a pawn on b4', 'Gana un peón en b4'),
          l('It prevents Black from developing the c8 bishop', 'Impide que las negras desarrollen el alfil de c8'),
        ],
        answer: 0,
        why: l(
          'The light-squared bishop is the soul of the opening. a3 means …Na5 no longer trades it off; the bishop slips to a2 and keeps staring down the long diagonal.',
          'El alfil de casillas claras es el alma de la apertura. a3 hace que …Ca5 ya no lo cambie; el alfil se escabulle a a2 y sigue mirando por la gran diagonal.',
        ),
        arrows: arrows('plan', 'a2a3 c4a2'),
      },
      {
        kind: 'puzzle',
        fen: D5_POSITION,
        text: l('Do not recapture automatically. Black’s pieces are tangled — strike the centre now.', 'No recaptures automáticamente. Las piezas negras están enredadas: golpea ahora el centro.'),
        moves: uci(D5_POSITION, 'd5'),
        why: l(
          'd5! attacks the knight before Black can consolidate with …d5. The open e-file, loose minor pieces, and your space advantage all become part of one attack.',
          '¡d5! ataca el caballo antes de que las negras consoliden con …d5. La columna e abierta, las piezas menores sueltas y tu ventaja de espacio forman un solo ataque.',
        ),
        arrows: [...arrows('key', 'd4d5'), ...arrows('threat', 'd5c6')],
        marks: marks('key', 'd5'),
      },
    ],
  },
  {
    id: 'italian-3',
    category: 'systems',
    system: 'italian',
    level: 3,
    side: 'w',
    title: l('Italian traps: greed gets punished', 'Trampas de la Italiana: la avaricia se castiga'),
    intro: l(
      'The Italian breeds real tactics: the Fried Liver, the Traxler counterattack, the Blackburne Shilling, and Evans Gambit traps. Learn the ideas without becoming a trap-only player.',
      'La Italiana genera tácticas reales: el Hígado Frito, el contrataque Traxler, el Blackburne Shilling y las trampas del Evans. Aprende las ideas sin volverte un jugador que solo busca trampas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: FRIED,
        text: l(
          'After Ng5, Black’s natural …Nxd5 walks into the Fried Liver. Strong players usually choose …Na5 or …b5 instead; recapturing “naturally” is exactly what White hopes for.',
          'Tras Cg5, la natural …Cxd5 cae en el Hígado Frito. Los jugadores fuertes suelen elegir …Ca5 o …b5 en su lugar; recapturar “naturalmente” es exactamente lo que esperan las blancas.',
        ),
        arrows: [...arrows('threat', 'g5f7'), ...arrows('key', 'd1f3')],
        marks: marks('weak', 'f7 d5'),
      },
      {
        kind: 'puzzle',
        fen: FRIED,
        text: l('Black just recaptured on d5. Drag the king into the open before it can run.', 'Las negras acaban de recapturar en d5. Arrastra al rey a la intemperie antes de que pueda huir.'),
        moves: uci(FRIED, 'Nxf7 Kxf7 Qf3+'),
        why: l(
          'Nxf7! is a real sacrifice, not a cheap trick: the king must take, then Qf3+ attacks the exposed king and the d5 knight. Black survives only by walking into the centre.',
          '¡Cxf7! es un sacrificio real, no un truco barato: el rey debe tomar, luego Df3+ ataca al rey expuesto y al caballo de d5. Las negras solo sobreviven caminando hacia el centro.',
        ),
        arrows: [...arrows('key', 'g5f7'), ...arrows('threat', 'd1f3')],
        marks: marks('weak', 'e6 d5'),
      },
      {
        kind: 'quiz',
        fen: BLACKBURNE,
        text: l('The Blackburne Shilling Gambit: Black offers both the knight and the e5 pawn. What punishes it?', 'El gambito Blackburne Shilling: las negras ofrecen tanto el caballo como el peón e5. ¿Qué lo castiga?'),
        options: [
          l('Nxd4 — take the offered knight', 'Cxd4 — tomar el caballo ofrecido'),
          l('Nxe5 — grab the loose pawn', 'Cxe5 — comer el peón suelto'),
          l('O-O — castle and ignore everything', 'O-O — enrocar e ignorarlo todo'),
        ],
        answer: 0,
        why: l(
          'Nxd4! takes the piece Black actually offered. The trap is Nxe5? Qg5!, hitting the knight and g2; after the correct capture, Black has spent moves moving one knight instead of developing.',
          '¡Cxd4! toma la pieza que las negras realmente ofrecieron. La trampa es ¿Cxe5? Dg5!, golpeando el caballo y g2; tras la captura correcta, las negras han gastado tiempos moviendo un caballo en vez de desarrollar.',
        ),
        arrows: [...arrows('key', 'f3d4'), ...arrows('threat', 'd8g5')],
      },
      {
        kind: 'puzzle',
        fen: TRAXLER,
        text: l('The Traxler is coming: Black wants …Bxf2+ chaos. Choose the capture that keeps control.', 'Se acerca el Traxler: las negras quieren el caos de …Axf2+. Elige la captura que mantiene el control.'),
        moves: uci(TRAXLER, 'Bxf7+'),
        why: l(
          'Bxf7+! is the cleaner capture. The knight capture allows the famous …Bxf2+ firestorm; taking with the bishop checks first and keeps the king’s exposure under your control.',
          '¡Axf7+! es la captura más limpia. La captura del caballo permite la famosa tormenta …Axf2+; tomar con el alfil da jaque primero y mantiene bajo tu control la exposición del rey.',
        ),
        arrows: [...arrows('key', 'c4f7'), ...arrows('threat', 'c5f2')],
        marks: marks('weak', 'f7 f2'),
      },
      {
        kind: 'puzzle',
        fen: ITTRAP,
        text: l('Black greedily captured on c3 and your rook is attacked. Do not save it — punish the king.', 'Las negras capturaron avariciosamente en c3 y tu torre está atacada. No la salves: castiga al rey.'),
        moves: uci(ITTRAP, 'Ba3'),
        why: l(
          'Ba3! is the point of the whole trap. The bishop cuts off castling, Re1+ comes next, and Black’s king stays in the centre while your pieces flood in.',
          '¡Aa3! es la clave de toda la trampa. El alfil corta el enroque, Te1+ llega después, y el rey negro se queda en el centro mientras tus piezas entran en avalancha.',
        ),
        arrows: [...arrows('key', 'c1a3'), ...arrows('plan', 'f1e1')],
        marks: marks('weak', 'e8 c3'),
      },
      {
        kind: 'puzzle',
        fen: GIUOCO,
        text: l('Finish with the boldest Italian weapon. Offer a pawn to buy the centre and time.', 'Termina con el arma italiana más audaz. Ofrece un peón para comprar centro y tiempo.'),
        moves: uci(GIUOCO, 'b4'),
        why: l(
          'b4! is the Evans Gambit. If the bishop takes, c3 attacks it while building d4; Black is a pawn up but must solve development under fire.',
          '¡b4! es el Gambito Evans. Si el alfil toma, c3 lo ataca mientras construyes d4; las negras tienen un peón de más, pero deben resolver su desarrollo bajo fuego.',
        ),
        arrows: [...arrows('key', 'b2b4'), ...arrows('plan', 'c2c3 d2d4')],
        marks: marks('key', 'd4'),
      },
    ],
  },
]
