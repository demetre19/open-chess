import type { Arrow, L10n, Lesson, LessonStep, Mark } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

// Sources studied: Susan Polgar & Paul Truong, Chess Tactics for Champions (the back-rank,
// castled-king and mixed mate-in-two/three chapters) and Bobby Fischer Teaches Chess (back-rank
// mates and the forcing-move habit). The books' diagrams are not in the extracted text, so the
// puzzles are real-game positions of the same patterns from the app's CC0 Lichess puzzle corpus
// (ids in comments) and well-known opening lines (Légal); the concept boards are teaching
// constructions. All teaching text is original.

/** A mate to find: `fen` after the opponent's move `before`, solved by `line` (SAN, both sides). */
const mate = (fen: string, before: [string, string] | null, line: string, text: L10n, why: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({
  kind: 'puzzle',
  fen,
  before,
  text,
  moves: uci(fen, line),
  why,
  arrows: ar,
  marks: mk,
})

/** The finished pattern on a clean board: what to look for. */
const pattern = (fen: string, text: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({ kind: 'concept', fen, text, arrows: ar, marks: mk })

export const CHECKMATE_PATTERNS: Lesson[] = [
  {
    id: 'checkmate-patterns-back-rank',
    category: 'checkmates',
    title: l('Back-rank mates', 'Mates del pasillo'),
    intro: l('A king behind three unmoved pawns has no air. One rook or queen landing on the back rank ends the game. Learn to see it for you — and against you.', 'Un rey detrás de tres peones sin mover no tiene aire. Una torre o una dama que llega a la última fila termina la partida. Aprende a verlo a tu favor y en tu contra.'),
    steps: [
      pattern(
        '4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1',
        l('The pattern: Black’s own pawns on f7, g7 and h7 are the bars of the cage. One rook on e8 checks along the rank and every flight square is already blocked. Look for it whenever the back rank has no defender left.', 'El patrón: los propios peones negros en f7, g7 y h7 son los barrotes de la jaula. Una torre en e8 da jaque por la fila y todas las casillas de huida ya están tapadas. Búscalo siempre que la última fila se quede sin defensor.'),
        arrows('key', 'e8g8'),
        marks('weak', 'f7 g7 h7'),
      ),
      pattern(
        '4R1k1/5pp1/7p/8/8/8/5PPP/6K1 b - - 0 1',
        l('The cure is luft: one pawn step such as …h6 gives the king a square. Now Re8+ is just a check — Kh7 and the attack is over. Before you attack, spend one tempo on your own luft; before you mate, count who guards their back rank.', 'La cura es el «luft»: un paso de peón como …h6 le da una casilla al rey. Ahora Re8+ es solo un jaque: Rh7 y se acabó el ataque. Antes de atacar, gasta un tiempo en tu propio luft; antes de dar mate, cuenta quién defiende su última fila.'),
        arrows('plan', 'g8h7'),
        marks('key', 'h7'),
      ),
      mate(
        '6k1/5ppp/1r6/p7/P1rN4/5P2/6PP/4RK2 w - - 2 36', // Lichess 2eoHI
        ['c5', 'c4'],
        'Re8#',
        l('White to move. Both black rooks went hunting on the queenside. Punish it in one move.', 'Juegan las blancas. Las dos torres negras se fueron de caza al flanco de dama. Castígalo en una jugada.'),
        l('Re8#. The rooks on b6 and c4 cannot get back to the 8th rank, and f7, g7, h7 take every flight square. A slow move like Ke2 would give Black time for …h6 or …Rb8 — when the back rank is empty, strike at once.', 'Te8#. Las torres de b6 y c4 no pueden volver a la octava fila, y f7, g7 y h7 quitan todas las casillas de huida. Una jugada lenta como Re2 daría tiempo a …h6 o …Tb8: cuando la última fila está vacía, golpea ya.'),
        arrows('key', 'e1e8'),
        marks('weak', 'f7 g7 h7'),
      ),
      mate(
        '1Q3q1k/1p4pp/p4r2/8/8/1P6/P3K3/5R2 w - - 4 46', // Lichess 1hRU2
        ['f7', 'f8'],
        'Qxf8+ Rxf8 Rxf8#',
        l('White to move: mate in 2. Which black piece is the only guard of the back rank?', 'Juegan las blancas: mate en 2. ¿Qué pieza negra es la única que defiende la última fila?'),
        l('Qxf8+! removes the guard. Rxf8 is forced, then Rxf8# because g7 and h7 block the king. Rxf6? fails to …Qxb8: Black’s queen was only hanging while your queen attacked it.', '¡Dxf8+! elimina al defensor. Txf8 es forzada y luego Txf8#, porque g7 y h7 encierran al rey. ¿Txf6? falla por …Dxb8: la dama negra solo estaba colgando mientras tu dama la atacaba.'),
        arrows('key', 'b8f8 f1f8'),
        marks('weak', 'g7 h7'),
      ),
      mate(
        'r1b1r1k1/ppp2ppp/8/3p4/8/2PP1Q2/PP2q1PP/R4RK1 w - - 0 15', // Lichess 0isYY
        ['e7', 'e2'],
        'Qxf7+ Kh8 Qf8+ Rxf8 Rxf8#',
        l('White to move: mate in 3. Your queen and rook already stand on the f-file.', 'Juegan las blancas: mate en 3. Tu dama y tu torre ya están en la columna f.'),
        l('Qxf7+ Kh8, then the decoy Qf8+! Rxf8 Rxf8#: the e8-rook is dragged to f8 and taken with mate while g7 and h7 seal the corner. Grabbing a pawn with Qxd5? lets Black play …Be6 and start checking with the queen on e2.', 'Dxf7+ Rh8 y luego el señuelo ¡Df8+! Txf8 Txf8#: la torre de e8 es arrastrada a f8 y capturada con mate mientras g7 y h7 sellan la esquina. Comer un peón con ¿Dxd5? permite …Ae6 y que la dama de e2 empiece a dar jaques.'),
        arrows('key', 'f3f7 f7f8 f1f8'),
        marks('weak', 'g7 h7'),
      ),
      mate(
        '6k1/1p3ppp/8/1qr1nQ2/8/4P3/P4P1P/K1R5 w - - 0 27', // Lichess 0rI1t
        ['c8', 'c5'],
        'Qc8+ Rxc8 Rxc8+ Qe8 Rxe8#',
        l('White to move: mate in 3. Black’s rook on c5 is the back rank’s only friend — and your own back rank is weak too.', 'Juegan las blancas: mate en 3. La torre negra de c5 es la única amiga de la última fila… y tu propia última fila también es débil.'),
        l('Qc8+! Rxc8 Rxc8+ Qe8 Rxe8#. The queen sacrifice pulls the rook to c8 where yours takes it with check, and the blocking queen falls too. Qxe5?? grabs a knight but walks into …Rxc1#: always check your own back rank first.', '¡Dc8+! Txc8 Txc8+ De8 Txe8#. El sacrificio de dama atrae la torre a c8, donde la tuya la captura con jaque, y la dama que tapa también cae. ¿¿Dxe5?? gana un caballo pero cae en …Txc1#: revisa siempre primero tu propia última fila.'),
        arrows('key', 'f5c8 c1c8 c8e8'),
        [...marks('weak', 'f7 g7 h7'), ...marks('key', 'c1')],
      ),
      mate(
        'R4bk1/6pp/8/6P1/7P/1PPB2q1/2P2r2/1K3R2 w - - 7 34', // Lichess 0Kdxm
        ['h2', 'f2'],
        'Bc4+ Kh8 Rxf8+ Rxf8 Rxf8#',
        l('White to move: mate in 3. Both rooks aim at f8, but the king still has g8 to hide on. Take that square away first.', 'Juegan las blancas: mate en 3. Las dos torres apuntan a f8, pero el rey aún puede esconderse en g8. Quítale primero esa casilla.'),
        l('Bc4+ Kh8 drives the king into the corner. Then Raxf8+! Rxf8 Rxf8#: Black’s f2-rook has to leave to recapture, which opens the f-file for your other rook. Rxf8+ at once? Kxf8 and the king walks out.', 'Ac4+ Rh8 lleva al rey a la esquina. Luego ¡Taxf8+! Txf8 Txf8#: la torre negra de f2 tiene que irse para recapturar y así abre la columna f a tu otra torre. ¿Txf8+ de inmediato? Rxf8 y el rey se escapa.'),
        arrows('key', 'd3c4 a8f8 f1f8'),
        marks('key', 'g8'),
      ),
      mate(
        '5rk1/pR3bpp/4p3/3pP3/2pP4/4q1PB/7P/5Q1K w - - 5 24', // Lichess 1WQe4
        ['a8', 'f8'],
        'Qxf7+ Rxf7 Rb8+ Rf8 Bxe6+ Kh8 Rxf8#',
        l('White to move: mate in 4. Black’s queen is on e3, so only checks will do. Start with the biggest sacrifice.', 'Juegan las blancas: mate en 4. La dama negra está en e3, así que solo valen los jaques. Empieza por el sacrificio más grande.'),
        l('Qxf7+! Rxf7 Rb8+ Rf8 Bxe6+ Kh8 Rxf8#. The sacrifice lures the rook to f7, Rb8+ forces it back into a pin on the 8th, and Bxe6+ sends the king to h8 so the pinned rook falls with mate. Rxf7? lets …Qe4+ start Black’s own checks.', '¡Dxf7+! Txf7 Tb8+ Tf8 Axe6+ Rh8 Txf8#. El sacrificio atrae la torre a f7, Tb8+ la obliga a volver clavada en la octava, y Axe6+ manda al rey a h8 para que la torre clavada caiga con mate. ¿Txf7? permite …De4+ y empiezan los jaques negros.'),
        arrows('key', 'f1f7 b7b8 h3e6 b8f8'),
        marks('key', 'f8'),
      ),
      {
        kind: 'quiz',
        fen: 'r5k1/5ppp/1q6/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
        text: l('Your king hides behind f2, g2, h2 and only one rook guards your back rank. Before you start your own attack, what is the strongest habit?', 'Tu rey se esconde tras f2, g2 y h2 y una sola torre defiende tu última fila. Antes de empezar tu ataque, ¿cuál es el mejor hábito?'),
        options: [
          l('Spend one tempo on a quiet luft move', 'Gastar un tiempo en una jugada de luft'),
          l('Double your rooks to guard the first rank', 'Doblar las torres para cuidar la primera fila'),
          l('Trade queens so no mate is possible', 'Cambiar damas para que no haya mate'),
        ],
        answer: 0,
        why: l('A luft move like h3 costs one tempo and kills every back-rank trick for the rest of the game, so your rooks are free to attack. Doubling rooks ties two pieces to defence, and a lone black rook on e1 can still mate after the queens are gone.', 'Una jugada de luft como h3 cuesta un tiempo y elimina todos los trucos del pasillo para el resto de la partida, así tus torres quedan libres para atacar. Doblar torres ata dos piezas a la defensa, y una torre negra sola en e1 aún puede dar mate sin damas.'),
        arrows: arrows('plan', 'h2h3'),
        marks: marks('weak', 'f2 g2 h2'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-anastasia',
    category: 'checkmates',
    title: l('Anastasia’s mate', 'Mate de Anastasia'),
    intro: l('A knight beside the king and a rook or queen on the edge file: the king is squeezed against the side of the board by its own g-pawn. The name comes from an old German novel; the pattern comes up in real games all the time.', 'Un caballo junto al rey y una torre o dama en la columna del borde: el rey queda aplastado contra el lateral por su propio peón g. El nombre viene de una vieja novela alemana; el patrón aparece en partidas reales todo el tiempo.'),
    steps: [
      pattern(
        '5r2/4N1pk/8/7R/8/8/6PP/6K1 b - - 0 1',
        l('The pattern: the knight on e7 covers g8 and g6, Black’s own pawn blocks g7, and the rook checks down the h-file. The recipe: knight check on e7, the king steps to the h-file, the rook or queen swings across.', 'El patrón: el caballo de e7 controla g8 y g6, el propio peón negro tapa g7 y la torre da jaque por la columna h. La receta: jaque de caballo en e7, el rey va a la columna h y la torre o la dama se cruza.'),
        [...arrows('key', 'h5h7'), ...arrows('plan', 'e7g8 e7g6')],
        marks('weak', 'g7'),
      ),
      mate(
        '8/Q4pkp/6p1/4r3/P7/8/1P2nPPK/5R2 b - - 0 30', // Lichess 3PimD
        ['h1', 'h2'],
        'Rh5#',
        l('Black to move. The knight on e2 already takes g1 and g3 from the white king. Finish it.', 'Juegan las negras. El caballo de e2 ya le quita g1 y g3 al rey blanco. Remata.'),
        l('…Rh5#. The rook checks down the h-file, the knight covers g1 and g3, and g2 is White’s own pawn. It is Anastasia’s mate seen from the other side of the board.', '…Th5#. La torre da jaque por la columna h, el caballo cubre g1 y g3, y g2 es el propio peón blanco. Es el mate de Anastasia visto desde el otro lado del tablero.'),
        [...arrows('key', 'e5h5'), ...arrows('plan', 'e2g1 e2g3')],
        marks('weak', 'g2'),
      ),
      mate(
        '6r1/pp6/3pN1pk/3Pp1b1/4P3/5R2/PPP5/1K6 w - - 3 29', // Lichess 3j9Sq
        ['g7', 'h6'],
        'Rh3+ Bh4 Rxh4#',
        l('White to move: mate in 2. Your knight on e6 already watches g5 and g7.', 'Juegan las blancas: mate en 2. Tu caballo de e6 ya vigila g5 y g7.'),
        l('Rh3+ Bh4 Rxh4#. The bishop can only block, and taking it leaves the king boxed: the knight covers g5 and g7, the h-file is yours and g6 is Black’s own pawn. Nxg5? swaps off the very knight that builds the net.', 'Th3+ Ah4 Txh4#. El alfil solo puede tapar, y al capturarlo el rey queda encerrado: el caballo cubre g5 y g7, la columna h es tuya y g6 es su propio peón. ¿Cxg5? cambia justo el caballo que teje la red.'),
        [...arrows('key', 'f3h3 h3h4'), ...arrows('plan', 'e6g5 e6g7')],
        marks('weak', 'g6'),
      ),
      mate(
        '3r1rk1/1b3pp1/2p5/1p3NP1/p3PR2/PB6/1qP5/4R1K1 w - - 0 25', // Lichess 1Mr4A
        ['a5', 'a4'],
        'Ne7+ Kh7 Rh4#',
        l('White to move: mate in 2. Find the knight check that pushes the king toward the h-file.', 'Juegan las blancas: mate en 2. Encuentra el jaque de caballo que empuja al rey hacia la columna h.'),
        l('Ne7+ Kh7 Rh4#. The knight on e7 covers g8 and g6, g7 is blocked by Black’s own pawn, and the rook swings over on the 4th rank. Nh6+? gxh6 opens the king’s shelter instead of caging it.', 'Ce7+ Rh7 Th4#. El caballo de e7 cubre g8 y g6, g7 está tapada por el propio peón negro y la torre se cruza por la cuarta fila. ¿Ch6+? gxh6 abre el refugio del rey en vez de encerrarlo.'),
        [...arrows('key', 'f5e7 f4h4'), ...arrows('plan', 'e7g8 e7g6')],
        marks('weak', 'g7'),
      ),
      mate(
        '5rk1/p4pp1/3p4/5N2/1p2PPb1/1B6/P4Q1K/q7 w - - 0 40', // Lichess 0xXpj
        ['h5', 'g4'],
        'Ne7+ Kh7 Qh4+ Bh5 Qxh5#',
        l('White to move: mate in 3. Knight check first, then bring the queen to the h-file.', 'Juegan las blancas: mate en 3. Primero jaque de caballo y después lleva la dama a la columna h.'),
        l('Ne7+ Kh7 Qh4+ Bh5 Qxh5#. Black’s only shield on the h-file is the bishop, and it simply falls. Bxf7+? Rxf7 throws away a bishop and lets the rook defend along the 7th rank.', 'Ce7+ Rh7 Dh4+ Ah5 Dxh5#. El único escudo negro en la columna h es el alfil, y simplemente cae. ¿Axf7+? Txf7 regala un alfil y permite que la torre defienda por la séptima fila.'),
        [...arrows('key', 'f5e7 f2h4 h4h5'), ...arrows('plan', 'e7g8 e7g6')],
        marks('weak', 'g7'),
      ),
      mate(
        'rn3rk1/p1pp1pp1/1p5p/4PNq1/3P4/8/PPPQ4/2KR4 w - - 1 22', // Lichess 0zMnE
        ['e7', 'g5'],
        'Qxg5 hxg5 Ne7+ Kh7 Rh1#',
        l('White to move: mate in 3. Black offers a queen trade. Accept it — the recapture opens a file for you.', 'Juegan las blancas: mate en 3. Las negras ofrecen cambiar damas. Acepta: la recaptura te abre una columna.'),
        l('Qxg5 hxg5 Ne7+ Kh7 Rh1#. Recapturing with …hxg5 removes the h-pawn, so your rook reaches the h-file while e7 guards g8 and g6 and g7 blocks. Ne7+ first? Qxe7, and the knight is simply lost.', 'Dxg5 hxg5 Ce7+ Rh7 Th1#. Al recapturar con …hxg5 desaparece el peón h, así tu torre llega a la columna h mientras e7 cubre g8 y g6 y g7 está tapada. ¿Primero Ce7+? Dxe7 y el caballo se pierde sin más.'),
        arrows('key', 'd2g5 f5e7 d1h1'),
        marks('weak', 'h6 g7'),
      ),
      mate(
        '2r2rk1/pb3ppp/1p6/4pN2/1PP5/P3pq2/1B1R4/1QR1K3 w - - 0 27', // Lichess 0Nn6D
        ['d4', 'e3'],
        'Ne7+ Kh8 Qxh7+ Kxh7 Rh2+ Qh5 Rxh5#',
        l('White to move: mate in 4. Black’s queen and e3-pawn are close to your king, so use checks only. Notice what a knight move does to the b1–h7 diagonal.', 'Juegan las blancas: mate en 4. La dama negra y el peón de e3 están cerca de tu rey, así que solo jaques. Fíjate en lo que una jugada de caballo hace con la diagonal b1–h7.'),
        l('Ne7+ Kh8 Qxh7+! Kxh7 Rh2+ Qh5 Rxh5#. The knight check also opens b1–h7, the queen sacrifice tears off the h-pawn, and the d2-rook slides along the 2nd rank to the h-file. Nxg7? lets …Qh1+ start a mate against you.', 'Ce7+ Rh8 ¡Dxh7+! Rxh7 Th2+ Dh5 Txh5#. El jaque de caballo también abre la b1–h7, el sacrificio de dama arranca el peón h y la torre de d2 se desliza por la segunda fila hasta la columna h. ¿Cxg7? permite …Dh1+ y el mate te lo dan a ti.'),
        [...arrows('key', 'f5e7 b1h7 d2h2'), ...arrows('plan', 'e7g8 e7g6')],
        marks('weak', 'g7'),
      ),
      {
        kind: 'quiz',
        fen: '5r2/4N1pk/8/7R/8/8/6PP/6K1 b - - 0 1',
        text: l('In Anastasia’s mate the rook gives the check. What exactly is the knight’s job?', 'En el mate de Anastasia la torre da el jaque. ¿Cuál es exactamente el trabajo del caballo?'),
        options: [
          l('Taking g8 and g6, the squares beside the file', 'Quitar g8 y g6, las casillas junto a la columna'),
          l('Guarding the rook so the king cannot take it', 'Proteger la torre para que el rey no la tome'),
          l('Pinning the g7-pawn so it cannot move', 'Clavar el peón de g7 para que no se mueva'),
        ],
        answer: 0,
        why: l('The rook checks from far away, so it needs no guard, and knights never pin. The knight on e7 takes g8 and g6, and the king’s own g7-pawn shuts the last door. Without the knight the king simply steps sideways.', 'La torre da jaque desde lejos, así que no necesita protección, y los caballos nunca clavan. El caballo de e7 quita g8 y g6, y el propio peón g7 cierra la última puerta. Sin el caballo, el rey simplemente se aparta.'),
        arrows: arrows('plan', 'e7g8 e7g6'),
        marks: marks('key', 'g8 g6'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-boden',
    category: 'checkmates',
    title: l('Boden’s mate: two bishops cross', 'Mate de Boden: dos alfiles en cruz'),
    intro: l('Two bishops on crossing diagonals can mate a king on their own, as long as the king’s own pieces block its last squares. The favourite target is a king castled long.', 'Dos alfiles en diagonales que se cruzan pueden dar mate ellos solos, siempre que las propias piezas del rey tapen sus últimas casillas. El blanco favorito es un rey enrocado largo.'),
    steps: [
      pattern(
        '2kr4/p2n4/B7/8/5B2/8/8/6K1 b - - 0 1',
        l('The pattern: the a6-bishop checks through b7, the f4-bishop covers c7 and b8, and Black’s own rook and knight on d8 and d7 block the rest. The two diagonals form an X right on the king. Look for it when the b-pawn has left b7.', 'El patrón: el alfil de a6 da jaque a través de b7, el de f4 cubre c7 y b8, y la torre y el caballo negros en d8 y d7 tapan el resto. Las dos diagonales forman una X justo sobre el rey. Búscalo cuando el peón b ya no está en b7.'),
        [...arrows('key', 'a6c8'), ...arrows('plan', 'f4b8')],
        marks('weak', 'd7 d8'),
      ),
      mate(
        'rk5r/p5pp/B1pppnb1/4B3/4P3/2N2P2/PP4PP/4K2R w K - 0 19', // Lichess 51Ey8
        ['c7', 'd6'],
        'Bxd6#',
        l('White to move. Your bishop on a6 already guards b7 and c8. Bring in the second bishop.', 'Juegan las blancas. Tu alfil de a6 ya cubre b7 y c8. Haz entrar al segundo alfil.'),
        l('Bxd6#. The bishops cross: d6 checks along c7–b8 while a6 covers b7 and c8, and a7 and a8 are Black’s own. Bxf6? only swaps a bishop for a knight after gxf6, and the king is off the hook.', 'Axd6#. Los alfiles se cruzan: d6 da jaque por c7–b8 mientras a6 cubre b7 y c8, y a7 y a8 son piezas negras. ¿Axf6? solo cambia un alfil por un caballo tras gxf6, y el rey se salva.'),
        [...arrows('key', 'e5d6'), ...arrows('plan', 'a6c8')],
        marks('weak', 'a7 a8'),
      ),
      mate(
        '3k3r/p3b3/2p4p/3p4/4pP2/1P1bP3/P2P1Q1P/2KR1BR1 b - - 1 26', // Lichess 126NU
        ['g2', 'f1'],
        'Ba3#',
        l('Black to move. White castled long, and your bishop on d3 already takes c2 and b1.', 'Juegan las negras. Las blancas enrocaron largo y tu alfil de d3 ya les quita c2 y b1.'),
        l('…Ba3#. The e7-bishop checks along a3–c1, the d3-bishop covers c2 and b1, and d1 and d2 are White’s own rook and pawn. …Bxf1? only trades off your strongest bishop.', '…Aa3#. El alfil de e7 da jaque por a3–c1, el de d3 cubre c2 y b1, y d1 y d2 son la propia torre y el peón blancos. ¿…Axf1? solo cambia tu mejor alfil.'),
        [...arrows('key', 'e7a3'), ...arrows('plan', 'd3b1')],
        marks('weak', 'd1 d2'),
      ),
      mate(
        '2kr1b2/p2n1p1p/4p3/1Bp2p2/3P1B2/5P2/PPP2P1P/2KR2r1 w - - 0 17', // Lichess 0zim0
        ['g8', 'g1'],
        'Ba6#',
        l('White to move. Black just took on g1 and threatens …Rxd1+. Don’t recapture — look at c8.', 'Juegan las blancas. Las negras acaban de capturar en g1 y amenazan …Txd1+. No recapturas: mira c8.'),
        l('Ba6#. a6 checks through b7, f4 covers c7 and b8, and the knight and rook on d7 and d8 wall the king in. Rxg1? lets Black play …Nb8 and cover everything; Bxd7+ only wins back a piece.', 'Aa6#. a6 da jaque por b7, f4 cubre c7 y b8, y el caballo y la torre de d7 y d8 emparedan al rey. ¿Txg1? permite …Cb8 y todo queda cubierto; Axd7+ solo recupera una pieza.'),
        [...arrows('key', 'b5a6 a6c8'), ...arrows('plan', 'f4b8')],
        marks('weak', 'd7 d8'),
      ),
      mate(
        '1rk4r/1n4pp/pB3p2/1n1Bp2b/1P2P3/P4P2/1RK3PP/2R5 w - - 1 32', // Lichess 0P5G8
        ['g4', 'h5'],
        'Be6#',
        l('White to move. Your bishop on b6 controls c7 and d8. Where does the other one check from?', 'Juegan las blancas. Tu alfil de b6 controla c7 y d8. ¿Desde dónde da jaque el otro?'),
        l('Be6#. One bishop checks along e6–c8, the other covers c7 and d8, and Black’s own rook and knight fill b8 and b7. A discovered check such as Kd3+ looks flashy, but …Kd7 walks out.', 'Ae6#. Un alfil da jaque por e6–c8, el otro cubre c7 y d8, y la torre y el caballo negros ocupan b8 y b7. Un jaque a la descubierta como Rd3+ parece vistoso, pero …Rd7 y el rey se va.'),
        [...arrows('key', 'd5e6 e6c8'), ...arrows('plan', 'b6d8')],
        marks('weak', 'b8 b7'),
      ),
      mate(
        '2kr4/pp1n1pp1/2p1pnp1/7q/3P1B2/2P2QP1/PP3P2/R3KB2 w Q - 5 16', // Lichess 0SSS6
        ['h2', 'h5'],
        'Qxc6+ bxc6 Ba6#',
        l('White to move: mate in 2. Black offers a queen trade on h5. You have something better: open the a6–c8 diagonal.', 'Juegan las blancas: mate en 2. Las negras ofrecen cambiar damas en h5. Tienes algo mejor: abrir la diagonal a6–c8.'),
        l('Qxc6+! bxc6 Ba6#. The sacrifice drags the b7-pawn away, a6 checks through b7, f4 covers b8 and c7, and d7 and d8 are Black’s own pieces — the same finish Boden himself played in 1853. Qxh5? gxh5 trades queens and the mate is gone.', '¡Dxc6+! bxc6 Aa6#. El sacrificio aparta el peón de b7, a6 da jaque por b7, f4 cubre b8 y c7, y d7 y d8 son piezas negras: el mismo final que jugó el propio Boden en 1853. ¿Dxh5? gxh5 cambia damas y el mate desaparece.'),
        [...arrows('key', 'f3c6 f1a6'), ...arrows('plan', 'f4b8')],
        marks('weak', 'd7 d8'),
      ),
      mate(
        'r3kb1r/ppqn1pp1/1np1p2p/6B1/3PN3/1Q3B1P/PP3PP1/2R2RK1 w kq - 0 17', // Lichess 0RKIF
        ['h7', 'h6'],
        'Qxe6+ fxe6 Bh5+ g6 Bxg6#',
        l('White to move: mate in 3. The king never castled, and e6 shields the light squares in front of it.', 'Juegan las blancas: mate en 3. El rey nunca enrocó, y e6 protege las casillas blancas delante de él.'),
        l('Qxe6+! fxe6 Bh5+ g6 Bxg6#. Taking with the f-pawn opens the h5–e8 diagonal; the g5-bishop covers e7 and d8, and d7 and f8 are Black’s own pieces. Two crossing bishops again, this time on the kingside. Nd6+? Bxd6 just loses the knight.', '¡Dxe6+! fxe6 Ah5+ g6 Axg6#. Capturar con el peón f abre la diagonal h5–e8; el alfil de g5 cubre e7 y d8, y d7 y f8 son piezas negras. Otra vez dos alfiles en cruz, ahora en el flanco de rey. ¿Cd6+? Axd6 solo pierde el caballo.'),
        [...arrows('key', 'b3e6 f3h5 h5g6'), ...arrows('plan', 'g5d8')],
        marks('weak', 'd7 f8'),
      ),
      {
        kind: 'quiz',
        fen: '2kr4/pp1n1pp1/2p1pnp1/7q/3P1B2/2P2QP1/PP3P2/R3KB2 w Q - 5 16',
        text: l('Why does Boden’s mate so often begin with a sacrifice on c6 or b7?', '¿Por qué el mate de Boden empieza tan a menudo con un sacrificio en c6 o b7?'),
        options: [
          l('It opens the diagonal for the checking bishop', 'Abre la diagonal para el alfil que da jaque'),
          l('It drags the king forward into the open board', 'Arrastra al rey hacia delante, al tablero abierto'),
          l('It frees a landing square for the second bishop', 'Libera una casilla de llegada para el segundo alfil'),
        ],
        answer: 0,
        why: l('The a6–c8 diagonal is normally shut by the b7-pawn or a piece on c6. Giving up the queen there tears it open; the king stays at home, the second bishop is already in place, and d7 and d8 do the rest.', 'La diagonal a6–c8 suele estar cerrada por el peón de b7 o por una pieza en c6. Entregar la dama allí la abre de golpe; el rey se queda en casa, el segundo alfil ya está colocado y d7 y d8 hacen el resto.'),
        arrows: arrows('key', 'f3c6 f1a6'),
        marks: marks('key', 'c6'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-epaulette',
    category: 'checkmates',
    title: l('Epaulette and swallow’s tail', 'Hombreras y cola de golondrina'),
    intro: l('Here the king is smothered by its own pieces standing beside or behind it. One queen in front is enough: two squares away with the side squares full, or right next to it with the back corners full.', 'Aquí el rey queda ahogado por sus propias piezas, a su lado o detrás. Basta una dama delante: a dos casillas con los costados llenos, o pegada al rey con las esquinas traseras ocupadas.'),
    steps: [
      pattern(
        '3rkr2/8/4Q3/8/8/8/8/4K3 b - - 0 1',
        l('Epaulette mate: the king sits between its own rooks on d8 and f8, like shoulder pads. A queen two squares in front, on e6, covers d7, e7 and f7. Nothing is left. Rooks that never left the back rank are the usual culprits.', 'Mate de las hombreras: el rey está entre sus propias torres de d8 y f8, como unas hombreras. Una dama dos casillas delante, en e6, cubre d7, e7 y f7. No queda nada. Las culpables suelen ser torres que nunca dejaron la última fila.'),
        [...arrows('key', 'e6e8'), ...arrows('plan', 'e6d7 e6f7')],
        marks('weak', 'd8 f8'),
      ),
      pattern(
        '3q1r2/4k3/4Q3/3P4/8/8/8/6K1 b - - 0 1',
        l('Swallow’s tail: now the queen stands right in front of the king, guarded by the d5-pawn, and the two squares diagonally behind the king, d8 and f8, are its own queen and rook. In both mates the king’s own pieces are the walls.', 'Cola de golondrina: ahora la dama está justo delante del rey, protegida por el peón de d5, y las dos casillas diagonales detrás del rey, d8 y f8, son su propia dama y su torre. En ambos mates, las paredes son las piezas del propio rey.'),
        [...arrows('key', 'e6e7'), ...arrows('plan', 'd5e6')],
        marks('weak', 'd8 f8'),
      ),
      mate(
        '6nB/pppk3p/5p2/8/2PP1b2/1Pq2N2/P3K2P/3Q1R2 b - - 5 27', // Lichess 1H8ON
        ['e1', 'e2'],
        'Qe3#',
        l('Black to move. The white king has wandered to e2, right in front of its own queen and rook.', 'Juegan las negras. El rey blanco se ha ido a e2, justo delante de su propia dama y su torre.'),
        l('…Qe3#. The queen lands in front of the king, guarded by the f4-bishop, and the squares behind it, d1 and f1, hold White’s own queen and rook — a swallow’s tail. …Qxf3+? Rxf3 simply gives the queen away.', '…De3#. La dama aterriza delante del rey, protegida por el alfil de f4, y las casillas de detrás, d1 y f1, las ocupan la dama y la torre blancas: cola de golondrina. ¿…Dxf3+? Txf3 regala la dama.'),
        [...arrows('key', 'c3e3'), ...arrows('plan', 'f4e3')],
        marks('weak', 'd1 f1'),
      ),
      mate(
        'r6r/ppp2pk1/2np3p/4p1q1/2B1P1b1/2NP1Q2/PPP2P2/R3K2R w KQ - 0 14', // Lichess 1Gzgx
        ['c8', 'g4'],
        'Qxf7#',
        l('White to move. Black’s king is on g7 with its own rook on h8 and pawn on h6.', 'Juegan las blancas. El rey negro está en g7, con su torre en h8 y su peón en h6.'),
        l('Qxf7#. The queen takes f7 right beside the king, the c4-bishop guards it, and h8 and h6 — the squares on the far side — are Black’s own rook and pawn. Qxg4? Qxg4 only trades queens.', 'Dxf7#. La dama toma f7 junto al rey, el alfil de c4 la protege, y h8 y h6, las casillas del otro lado, son la torre y el peón negros. ¿Dxg4? Dxg4 solo cambia damas.'),
        [...arrows('key', 'f3f7'), ...arrows('plan', 'c4f7')],
        marks('weak', 'h8 h6'),
      ),
      mate(
        '3r1r2/2p2kp1/3p1p1p/1Q3P2/2P5/6q1/PP6/5R1K w - - 1 31', // Lichess 0Pm9s
        ['e7', 'f7'],
        'Qd5+ Ke8 Qe6#',
        l('White to move: mate in 2. Black’s queen is next to your king, so check now. Look at the rooks on d8 and f8.', 'Juegan las blancas: mate en 2. La dama negra está junto a tu rey, así que da jaque ya. Mira las torres de d8 y f8.'),
        l('Qd5+ Ke8 Qe6#. The king is driven between its own rooks — the epaulettes — and the queen two squares in front, protected by f5, covers d7, e7 and f7. Qe8+? Rdxe8 just loses the queen.', 'Dd5+ Re8 De6#. El rey es empujado entre sus propias torres, las hombreras, y la dama a dos casillas, protegida por f5, cubre d7, e7 y f7. ¿De8+? Tdxe8 solo pierde la dama.'),
        [...arrows('key', 'b5d5 d5e6'), ...arrows('plan', 'f5e6')],
        marks('weak', 'd8 f8'),
      ),
      mate(
        'r2q1r2/4k1p1/2p1p1QR/1p1nPpb1/p7/P1P5/1P4PP/1B3RK1 w - - 1 26', // Lichess 0G4uq
        ['f7', 'e7'],
        'Qxe6#',
        l('White to move. The black king stepped to e7, just in front of its own queen and rook.', 'Juegan las blancas. El rey negro fue a e7, justo delante de su dama y su torre.'),
        l('Qxe6#. The queen lands in front of the king, backed by the h6-rook along the 6th rank, and d8 and f8 — the swallow’s tail — are Black’s own queen and rook. Qxg7+? Rf7 lets the king breathe; you keep only a small edge.', 'Dxe6#. La dama aterriza delante del rey, apoyada por la torre de h6 a lo largo de la sexta fila, y d8 y f8, la cola de golondrina, son la dama y la torre negras. ¿Dxg7+? Tf7 deja respirar al rey y solo conservas una pequeña ventaja.'),
        [...arrows('key', 'g6e6'), ...arrows('plan', 'h6e6')],
        marks('weak', 'd8 f8'),
      ),
      mate(
        '5rk1/1p2pp1p/6p1/3Pq3/p2NP3/P2Q1Rb1/B5P1/7K b - - 3 29', // Lichess 09MoZ
        ['d1', 'd3'],
        'Qh5+ Kg1 Qh2+ Kf1 Qh1+ Ke2 Qe1#',
        l('Black to move: mate in 4. Herd the king with queen checks toward its own queen and rook.', 'Juegan las negras: mate en 4. Arrea al rey con jaques de dama hacia su propia dama y su torre.'),
        l('…Qh5+ Kg1 Qh2+ Kf1 Qh1+ Ke2 Qe1#. Each check pushes the king one step closer; on e2 its own queen and rook fill d3 and f3, and the g3-bishop guards e1. …Qxd4? Qxd4 just trades queens.', '…Dh5+ Rg1 Dh2+ Rf1 Dh1+ Re2 De1#. Cada jaque acerca al rey un paso más; en e2 su propia dama y su torre llenan d3 y f3, y el alfil de g3 protege e1. ¿…Dxd4? Dxd4 solo cambia damas.'),
        [...arrows('route', 'e5h5 h5h2 h2h1 h1e1'), ...arrows('plan', 'g3e1')],
        marks('weak', 'd3 f3'),
      ),
      mate(
        '3krr2/Q5p1/2p1p3/3p2P1/5P2/1N6/1PPK4/7q w - - 1 40', // Lichess 1Lm76
        ['c7', 'd8'],
        'Qb8+ Kd7 Nc5+ Ke7 Qc7#',
        l('White to move: mate in 3. Your queen and knight can steer the king between its e8-rook and e6-pawn.', 'Juegan las blancas: mate en 3. Tu dama y tu caballo pueden guiar al rey entre su torre de e8 y su peón de e6.'),
        l('Qb8+ Kd7 Nc5+ Ke7 Qc7#. The rook on e8 and pawn on e6 are the epaulettes, turned on their side; the queen two squares away covers d6, d7, d8 and the 7th rank, g5 takes f6 and f8 is Black’s own rook. Qxg7? allows …Qg2+ and Black starts checking.', 'Db8+ Rd7 Cc5+ Re7 Dc7#. La torre de e8 y el peón de e6 son las hombreras, puestas de lado; la dama a dos casillas cubre d6, d7, d8 y la séptima, g5 quita f6 y f8 es la propia torre negra. ¿Dxg7? permite …Dg2+ y empiezan los jaques negros.'),
        [...arrows('key', 'a7b8 b3c5 b8c7'), ...arrows('plan', 'g5f6')],
        marks('weak', 'e8 e6'),
      ),
      {
        kind: 'quiz',
        fen: '3rkr2/8/4Q3/8/8/8/8/4K3 b - - 0 1',
        text: l('Epaulette and swallow’s tail look different. What do they have in common?', 'Las hombreras y la cola de golondrina parecen distintas. ¿Qué tienen en común?'),
        options: [
          l('The king’s own pieces block its escape squares', 'Las propias piezas del rey tapan sus huidas'),
          l('The queen is always protected by a rook', 'La dama siempre está protegida por una torre'),
          l('The king has already lost the right to castle', 'El rey ya ha perdido el derecho a enrocar'),
        ],
        answer: 0,
        why: l('In both, the walls are the king’s own pieces: rooks beside it, or queen and rook behind it. The queen in the epaulette needs no guard at all, and castling rights change nothing. So when a king is crowded by its own army, look for one queen check in front.', 'En ambos, las paredes son las piezas del propio rey: torres a su lado, o dama y torre detrás. En las hombreras la dama ni siquiera necesita protección, y el enroque no cambia nada. Cuando un rey está apretado por su propio ejército, busca un jaque de dama por delante.'),
        arrows: arrows('key', 'e6e8'),
        marks: marks('weak', 'd8 f8'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-damiano-greco',
    category: 'checkmates',
    title: l('Damiano’s and Greco’s mates', 'Mates de Damiano y de Greco'),
    intro: l('Two of the oldest mates, both on the h-file. Damiano: a pawn on g6 supports the queen on h7. Greco: a bishop covers g8 while the queen or rook checks down the h-file.', 'Dos de los mates más antiguos, ambos en la columna h. Damiano: un peón en g6 apoya a la dama en h7. Greco: un alfil cubre g8 mientras la dama o la torre da jaque por la columna h.'),
    steps: [
      pattern(
        '5rk1/5p1Q/6P1/8/8/8/8/6K1 b - - 0 1',
        l('Damiano’s mate: the queen on h7 checks, the g6-pawn protects it, and Black’s own rook and pawn on f8 and f7 block the way out. Watch for a pawn of yours that reaches g6 against a castled king: h7 becomes a landing square.', 'Mate de Damiano: la dama en h7 da jaque, el peón de g6 la protege, y la torre y el peón negros en f8 y f7 tapan la salida. Atento cuando uno de tus peones llega a g6 contra un rey enrocado: h7 se convierte en casilla de aterrizaje.'),
        [...arrows('key', 'h7g8'), ...arrows('plan', 'g6h7')],
        marks('weak', 'f8 f7'),
      ),
      pattern(
        '7k/6p1/8/7Q/2B5/8/8/6K1 b - - 0 1',
        l('Greco’s mate: the king on h8 is boxed by its own g7-pawn, the c4-bishop covers g8 from far away, and the queen checks down the open h-file. Often the h-file is opened by a sacrifice on g3 or h6 first.', 'Mate de Greco: el rey en h8 está encerrado por su propio peón de g7, el alfil de c4 cubre g8 desde lejos y la dama da jaque por la columna h abierta. A menudo la columna h se abre antes con un sacrificio en g3 o h6.'),
        [...arrows('key', 'h5h8'), ...arrows('plan', 'c4g8')],
        marks('weak', 'g7'),
      ),
      mate(
        'rnbq1rk1/2p2pp1/p5P1/1p1pb2Q/3P4/4B3/PPP2P1P/R3K2R w KQ - 0 15', // Lichess 1DBUk
        ['d6', 'e5'],
        'Qh7#',
        l('White to move. Your pawn on g6 is deep in Black’s camp.', 'Juegan las blancas. Tu peón de g6 está metido en el campo negro.'),
        l('Qh7#. The g6-pawn guards h7, and f8 and f7 are Black’s own rook and pawn: Damiano’s mate. Qxe5? grabs a bishop but …fxg6 removes the pawn that made the mate possible.', 'Dh7#. El peón de g6 protege h7, y f8 y f7 son la torre y el peón negros: mate de Damiano. ¿Dxe5? gana un alfil, pero …fxg6 elimina el peón que hacía posible el mate.'),
        [...arrows('key', 'h5h7'), ...arrows('plan', 'g6h7')],
        marks('weak', 'f8 f7'),
      ),
      mate(
        'r2q1r1k/1ppb2p1/p1n5/4P1p1/5p2/1B4NP/PP3PP1/R2QR1K1 w - - 0 20', // Lichess 0xnuZ
        ['h6', 'g5'],
        'Qh5#',
        l('White to move. Black just played …hxg5, and the h-file is open. Which piece already covers g8?', 'Juegan las blancas. Las negras acaban de jugar …hxg5 y la columna h está abierta. ¿Qué pieza ya cubre g8?'),
        l('Qh5#. The b3-bishop covers g8 along the a2–g8 diagonal, g7 is Black’s own pawn, and the queen checks down the h-file: Greco’s mate. Qxd7? Qxd7 just trades queens.', 'Dh5#. El alfil de b3 cubre g8 por la diagonal a2–g8, g7 es el propio peón negro y la dama da jaque por la columna h: mate de Greco. ¿Dxd7? Dxd7 solo cambia damas.'),
        [...arrows('key', 'd1h5'), ...arrows('plan', 'b3g8')],
        marks('weak', 'g7'),
      ),
      mate(
        '5rk1/p5q1/1p4P1/3p4/2pP3Q/2P5/PPr4P/5RK1 w - - 0 27', // Lichess 0m6qa
        ['e8', 'f8'],
        'Rxf8+ Qxf8 Qh7#',
        l('White to move: mate in 2. The g6-pawn is ready; first remove the rook that guards f8 and the back rank.', 'Juegan las blancas: mate en 2. El peón de g6 está listo; primero elimina la torre que guarda f8 y la última fila.'),
        l('Rxf8+ Qxf8 Qh7#. The queen must recapture and now blocks f8 herself; g6 guards h7 and f7, so the king is stuck. Qh7+? Qxh7 gxh7+ Kxh7 trades everything away.', 'Txf8+ Dxf8 Dh7#. La dama debe recapturar y ahora es ella quien tapa f8; g6 protege h7 y f7, así que el rey no puede moverse. ¿Dh7+? Dxh7 gxh7+ Rxh7 lo cambia todo.'),
        [...arrows('key', 'f1f8 h4h7'), ...arrows('plan', 'g6h7')],
        marks('weak', 'f8'),
      ),
      mate(
        'r4rk1/p4p1p/bppq4/2NPp1pn/2P1P3/BN2bP2/P3B1PP/R2Q1R1K b - - 0 19', // Lichess 1Cxb5
        ['a4', 'c5'],
        'Ng3+ hxg3 Qh6#',
        l('Black to move: mate in 2. The white king is on h1 and your bishop on e3 already covers g1. Open the h-file.', 'Juegan las negras: mate en 2. El rey blanco está en h1 y tu alfil de e3 ya cubre g1. Abre la columna h.'),
        l('…Ng3+! hxg3 Qh6#. The knight check forces the h-pawn to take, the queen swings along the 6th rank, g2 is White’s own pawn and e3 covers g1 — Greco’s idea with colours reversed. …Qxd5? exd5 just drops the queen.', '¡…Cg3+! hxg3 Dh6#. El jaque de caballo obliga al peón h a capturar, la dama se cruza por la sexta fila, g2 es el propio peón blanco y e3 cubre g1: la idea de Greco con los colores cambiados. ¿…Dxd5? exd5 solo pierde la dama.'),
        [...arrows('key', 'h5g3 d6h6'), ...arrows('plan', 'e3g1')],
        marks('weak', 'g2'),
      ),
      mate(
        'r4rk1/pp4p1/1np1p1P1/6PR/5p2/4qP2/PPQ5/R4K2 w - - 0 26', // Lichess 0Yiuu
        ['e5', 'e3'],
        'Rh8+ Kxh8 Qh2+ Kg8 Qh7#',
        l('White to move: mate in 3. The g6-pawn waits; the black king must be dragged to h8 and the h-file opened for your queen.', 'Juegan las blancas: mate en 3. El peón de g6 espera; hay que arrastrar al rey negro a h8 y abrir la columna h para tu dama.'),
        l('Rh8+! Kxh8 Qh2+ Kg8 Qh7#. The rook sacrifice clears the h-file, the queen checks from h2, and once the king returns to g8 it is the Damiano picture: g6 guards h7, f8 is Black’s own rook. Qxc6? bxc6 throws away the queen.', '¡Th8+! Rxh8 Dh2+ Rg8 Dh7#. El sacrificio de torre despeja la columna h, la dama da jaque desde h2 y, cuando el rey vuelve a g8, es la imagen de Damiano: g6 protege h7 y f8 es la torre negra. ¿Dxc6? bxc6 regala la dama.'),
        [...arrows('key', 'h5h8 c2h2 h2h7'), ...arrows('plan', 'g6h7')],
        marks('weak', 'f8'),
      ),
      mate(
        'r1b1k3/pp4qp/6p1/2pBNn2/3b4/8/PPPP2PP/RNBQ1R1K b q - 0 15', // Lichess 0lQbO
        ['f7', 'e5'],
        'Ng3+ hxg3 Qh6+ Qh5 Qxh5#',
        l('Black to move: mate in 3. The white king sits on h1 and your bishop on d4 covers g1.', 'Juegan las negras: mate en 3. El rey blanco está en h1 y tu alfil de d4 cubre g1.'),
        l('…Ng3+! hxg3 Qh6+ Qh5 Qxh5#. The knight is given up to open the h-file, White’s queen can only block, and after it falls the d4-bishop still covers g1 while g2 is White’s own pawn. …Qxe5? lets Re1 pin and win your queen.', '¡…Cg3+! hxg3 Dh6+ Dh5 Dxh5#. Se entrega el caballo para abrir la columna h, la dama blanca solo puede tapar y, cuando cae, el alfil de d4 sigue cubriendo g1 y g2 es el propio peón blanco. ¿…Dxe5? permite Te1, que clava y gana tu dama.'),
        [...arrows('key', 'f5g3 g7h6 h6h5'), ...arrows('plan', 'd4g1')],
        marks('weak', 'g2'),
      ),
      {
        kind: 'quiz',
        fen: '7k/6p1/8/7Q/2B5/8/8/6K1 b - - 0 1',
        text: l('In Greco’s mate the queen checks on the h-file. Why can’t the king step to g8?', 'En el mate de Greco la dama da jaque por la columna h. ¿Por qué el rey no puede ir a g8?'),
        options: [
          l('A bishop on the a2–g8 diagonal covers it', 'Un alfil en la diagonal a2–g8 la cubre'),
          l('The queen covers it along the eighth rank', 'La dama la cubre por la octava fila'),
          l('Its own g7-pawn shields it from the king', 'Su propio peón g7 se la tapa al rey'),
        ],
        answer: 0,
        why: l('The queen on h5 checks along the h-file only; it does not reach g8. The g7-pawn blocks g7, not g8. The far-away bishop on c4 is what seals g8 — so before the h-file opens, put a bishop on that diagonal.', 'La dama de h5 solo da jaque por la columna h; no llega a g8. El peón de g7 tapa g7, no g8. Lo que sella g8 es el alfil lejano de c4, así que antes de abrir la columna h, coloca un alfil en esa diagonal.'),
        arrows: arrows('plan', 'c4g8'),
        marks: marks('key', 'g8'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-hook',
    category: 'checkmates',
    title: l('The hook mate', 'Mate del gancho'),
    intro: l('Rook, knight and pawn hooked together in a chain: the pawn guards the knight, the knight guards the rook, the rook gives mate right beside the king.', 'Torre, caballo y peón enganchados en cadena: el peón protege al caballo, el caballo a la torre, y la torre da mate pegada al rey.'),
    steps: [
      pattern(
        '2R5/2kr4/1p1N4/4P3/8/8/8/6K1 b - - 0 1',
        l('The pattern: the rook on c8 checks, the d6-knight protects the rook, the e5-pawn protects the knight, and the king’s own pawn and rook block b6 and d7. Each link guards the next, so the king can take nothing.', 'El patrón: la torre de c8 da jaque, el caballo de d6 protege a la torre, el peón de e5 protege al caballo, y el propio peón y la torre del rey tapan b6 y d7. Cada eslabón protege al siguiente, así que el rey no puede capturar nada.'),
        [...arrows('key', 'c8c7'), ...arrows('plan', 'd6c8 e5d6')],
        marks('weak', 'b6 d7'),
      ),
      mate(
        '1r5r/pN2kppp/2nNp3/4P3/5R2/4P2P/6P1/2K2B1n w - - 8 27', // Lichess 1wkuz
        ['f2', 'h1'],
        'Rxf7#',
        l('White to move. Your knight on d6 sits next to the king, guarded by the e5-pawn.', 'Juegan las blancas. Tu caballo de d6 está junto al rey, protegido por el peón de e5.'),
        l('Rxf7#. The rook lands beside the king, the d6-knight guards it, e5 guards the knight, the b7-knight covers d8 and e6 is Black’s own pawn. Nc8+? Rhxc8 just gives a knight away.', 'Txf7#. La torre aterriza junto al rey, el caballo de d6 la protege, e5 protege al caballo, el caballo de b7 cubre d8 y e6 es el propio peón negro. ¿Cc8+? Thxc8 solo regala un caballo.'),
        [...arrows('key', 'f4f7'), ...arrows('plan', 'd6f7 e5d6')],
        marks('weak', 'e6'),
      ),
      mate(
        '3q1r2/6k1/p1r2Np1/1pp1P3/7R/1PP5/P2P2PP/1b5K w - - 0 35', // Lichess 4CSAV
        ['f7', 'g6'],
        'Rh7#',
        l('White to move. The f6-knight, backed by e5, is already touching h7.', 'Juegan las blancas. El caballo de f6, apoyado por e5, ya toca h7.'),
        l('Rh7#. The rook checks from h7, the f6-knight guards it and covers g8, e5 guards the knight, g6 and f8 are Black’s own. Nh5+? gxh5 opens the king instead of hooking it.', 'Th7#. La torre da jaque en h7, el caballo de f6 la protege y cubre g8, e5 protege al caballo, y g6 y f8 son piezas negras. ¿Ch5+? gxh5 abre al rey en vez de engancharlo.'),
        [...arrows('key', 'h4h7'), ...arrows('plan', 'f6h7 e5f6')],
        marks('weak', 'g6 f8'),
      ),
      mate(
        '6r1/R4p2/4pk1p/2ppN3/3n1PP1/4K3/8/8 w - - 2 44', // Lichess 11Gje
        ['e7', 'f6'],
        'Rxf7#',
        l('White to move. The black king has walked up to f6. Hook it.', 'Juegan las blancas. El rey negro ha subido a f6. Engánchalo.'),
        l('Rxf7#. The rook beside the king is guarded by the e5-knight, which is guarded by f4; f4 also takes g5, e5 covers g6, and e6 is Black’s own pawn. g5+? Kg7 lets the king slip back.', 'Txf7#. La torre junto al rey está protegida por el caballo de e5, protegido a su vez por f4; f4 también quita g5, e5 cubre g6 y e6 es el propio peón negro. ¿g5+? Rg7 y el rey se escapa hacia atrás.'),
        [...arrows('key', 'a7f7'), ...arrows('plan', 'e5f7 f4e5')],
        marks('weak', 'e6'),
      ),
      mate(
        '2r5/1p6/1p2R3/5kN1/7P/6PK/r7/8 w - - 5 40', // Lichess 0e6iY
        ['g6', 'f5'],
        'g4+ Kf4 Re4#',
        l('White to move: mate in 2. A quiet-looking pawn check first, then build the chain.', 'Juegan las blancas: mate en 2. Primero un jaque de peón de aspecto tranquilo y después forma la cadena.'),
        l('g4+ Kf4 Re4#. The rook on e4 is guarded by the g5-knight, the knight by h4; g4 takes f5, the knight covers f3, and the king on h3 guards g3 and g4. Rf6+? Kxf6 throws the rook away.', 'g4+ Rf4 Te4#. La torre de e4 está protegida por el caballo de g5 y el caballo por h4; g4 quita f5, el caballo cubre f3 y el rey de h3 protege g3 y g4. ¿Tf6+? Rxf6 regala la torre.'),
        [...arrows('key', 'g3g4 e6e4'), ...arrows('plan', 'g5e4 h4g5')],
        marks('key', 'f5 f3'),
      ),
      mate(
        '3k4/p2r2pp/1p1Np3/3nP3/7P/P4RP1/1P2K3/8 w - - 3 27', // Lichess 0dFgR
        ['e7', 'd8'],
        'Rf8+ Kc7 Rc8#',
        l('White to move: mate in 2. The knight on d6 already guards c8 and b7. Drive the king there.', 'Juegan las blancas: mate en 2. El caballo de d6 ya cubre c8 y b7. Lleva al rey allí.'),
        l('Rf8+ Kc7 Rc8#. Exactly the lesson’s picture: the rook on c8, guarded by d6, guarded by e5, with b6 and d7 blocked by Black’s own pawn and rook. Nf7+? Ke7 lets the king run to the centre.', 'Tf8+ Rc7 Tc8#. Exactamente la imagen de la lección: la torre en c8, protegida por d6, protegido por e5, con b6 y d7 tapadas por el peón y la torre negros. ¿Cf7+? Re7 deja al rey huir al centro.'),
        [...arrows('key', 'f3f8 f8c8'), ...arrows('plan', 'd6c8 e5d6')],
        marks('weak', 'b6 d7'),
      ),
      mate(
        '6k1/ppp3p1/1b2n1Np/4P1nP/8/6q1/P2Q4/5R1K w - - 0 31', // Lichess 1FzF4
        ['a3', 'g3'],
        'Qd8+ Nxd8 Rf8+ Kh7 Rh8#',
        l('White to move: mate in 3. Black threatens …Qh3#, so you need checks. Your g6-knight sits on h5’s shoulder.', 'Juegan las blancas: mate en 3. Las negras amenazan …Dh3#, así que necesitas jaques. Tu caballo de g6 se apoya en el peón de h5.'),
        l('Qd8+! Nxd8 Rf8+ Kh7 Rh8#. The queen sacrifice pulls the e6-knight away from f8, the rook checks, and on h8 it is guarded by the g6-knight, itself guarded by h5; g7 and h6 are Black’s own pawns. Qxg5?? allows …Qh3#.', '¡Dd8+! Cxd8 Tf8+ Rh7 Th8#. El sacrificio de dama aparta al caballo de e6 de f8, la torre da jaque y en h8 la protege el caballo de g6, protegido a su vez por h5; g7 y h6 son peones negros. ¿¿Dxg5?? permite …Dh3#.'),
        [...arrows('key', 'd2d8 f1f8 f8h8'), ...arrows('plan', 'g6h8 h5g6')],
        marks('weak', 'g7 h6'),
      ),
      {
        kind: 'quiz',
        fen: '2R5/2kr4/1p1N4/4P3/8/8/8/6K1 b - - 0 1',
        text: l('In the hook mate, why does the e5-pawn matter so much?', 'En el mate del gancho, ¿por qué importa tanto el peón de e5?'),
        options: [
          l('It protects the knight that protects the rook', 'Protege al caballo que protege a la torre'),
          l('It takes the c6 square away from the king', 'Le quita al rey la casilla c6'),
          l('It shields your own king from Black’s rook', 'Protege a tu propio rey de la torre negra'),
        ],
        answer: 0,
        why: l('Without e5, the king simply takes the d6-knight, and then the rook on c8 is unguarded too. The pawn is the anchor of the chain. The c6 square is covered by the rook down the c-file, not by the pawn.', 'Sin e5, el rey simplemente toma el caballo de d6, y entonces la torre de c8 también queda sin protección. El peón es el ancla de la cadena. La casilla c6 la cubre la torre por la columna c, no el peón.'),
        arrows: arrows('plan', 'e5d6 d6c8'),
        marks: marks('key', 'e5'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-lolli-morphy-pillsbury',
    category: 'checkmates',
    title: l('Lolli, Morphy and Pillsbury', 'Lolli, Morphy y Pillsbury'),
    intro: l('Three mates around the g-file. Lolli: a pawn on f6 lets the queen land on g7. Morphy and Pillsbury: rook and bishop share the g-file and the long diagonal — one checks, the other seals.', 'Tres mates alrededor de la columna g. Lolli: un peón en f6 permite a la dama aterrizar en g7. Morphy y Pillsbury: torre y alfil se reparten la columna g y la gran diagonal; uno da jaque, el otro cierra.'),
    steps: [
      pattern(
        '6k1/5pQp/5Pp1/8/8/8/8/6K1 b - - 0 1',
        l('Lolli’s mate: your pawn on f6 is a wedge in the king’s shelter. The queen lands on g7, protected by f6, and covers f8, h8, f7 and h7. Black’s g6-pawn has left g7 as a hole. A pawn on f6 against a castled king is a mating threat by itself.', 'Mate de Lolli: tu peón de f6 es una cuña en el refugio del rey. La dama aterriza en g7, protegida por f6, y cubre f8, h8, f7 y h7. El peón negro de g6 ha dejado g7 como un agujero. Un peón en f6 contra un rey enrocado ya es una amenaza de mate.'),
        [...arrows('key', 'g7g8'), ...arrows('plan', 'f6g7')],
        marks('weak', 'g6'),
      ),
      pattern(
        '7k/7p/5B2/8/8/8/8/6RK b - - 0 1',
        l('Morphy’s mate (left) and Pillsbury’s mate share one idea: the rook owns the g-file, the bishop owns the long a1–h8 diagonal, and the king’s own h7-pawn blocks the corner. In Morphy’s mate the bishop checks on h8 and the rook seals g8 and g7.', 'El mate de Morphy y el de Pillsbury comparten una idea: la torre domina la columna g, el alfil la gran diagonal a1–h8 y el propio peón h7 tapa la esquina. En el mate de Morphy el alfil da jaque en h8 y la torre sella g8 y g7.'),
        [...arrows('key', 'f6h8'), ...arrows('plan', 'g1g8')],
        marks('weak', 'h7'),
      ),
      pattern(
        '5rk1/5p1p/8/8/8/8/1B6/6RK b - - 0 1',
        l('Pillsbury’s mate swaps the jobs: the rook checks down the g-file and the b2-bishop seals h8 from far away. f8, f7 and h7 are Black’s own. Remember both: whenever rook and bishop aim at g7 and h8 together, one of them can usually mate.', 'El mate de Pillsbury intercambia los papeles: la torre da jaque por la columna g y el alfil de b2 sella h8 desde lejos. f8, f7 y h7 son piezas negras. Recuerda ambos: cuando torre y alfil apuntan juntos a g7 y h8, casi siempre uno de ellos puede dar mate.'),
        [...arrows('key', 'g1g8'), ...arrows('plan', 'b2h8')],
        marks('weak', 'f8 f7 h7'),
      ),
      mate(
        'r7/pb2kp1p/1p2pp2/2b5/2BN4/4P3/PP3P1P/3R1RK1 b - - 0 17', // Lichess 14key
        ['h1', 'g1'],
        'Rg8#',
        l('Black to move. The white king just took on g1. Your bishop on b7 already looks at h1.', 'Juegan las negras. El rey blanco acaba de capturar en g1. Tu alfil de b7 ya mira a h1.'),
        l('…Rg8#. Pillsbury’s mate: the rook checks down the open g-file, the b7-bishop seals h1 along the long diagonal, and f1, f2 and h2 are White’s own pieces. …Bxd4? only trades and the king gets time to escape.', '…Tg8#. Mate de Pillsbury: la torre da jaque por la columna g abierta, el alfil de b7 sella h1 por la gran diagonal, y f1, f2 y h2 son piezas blancas. ¿…Axd4? solo cambia y el rey gana tiempo para escapar.'),
        [...arrows('key', 'a8g8'), ...arrows('plan', 'b7h1')],
        marks('weak', 'f1 f2 h2'),
      ),
      mate(
        'r4rk1/2q2p1p/p3pp2/1p1p4/2nR4/P1B5/BPP2PPP/R5K1 w - - 0 21', // Lichess 0XnNA
        ['g7', 'f6'],
        'Rg4+ Kh8 Bxf6#',
        l('White to move: mate in 2. Rook on the g-file, bishop on the long diagonal — in which order?', 'Juegan las blancas: mate en 2. Torre a la columna g, alfil a la gran diagonal: ¿en qué orden?'),
        l('Rg4+ Kh8 Bxf6#. The rook check comes first and drives the king into the corner; then the bishop takes f6 with check, the rook seals g8 and g7, and h7 is Black’s own pawn — Morphy’s mate. Bxf6 first? Black simply defends with …Qd6 or …e5.', 'Tg4+ Rh8 Axf6#. Primero el jaque de torre, que lleva al rey a la esquina; luego el alfil toma f6 con jaque, la torre sella g8 y g7, y h7 es el propio peón negro: mate de Morphy. ¿Primero Axf6? Las negras se defienden sin más.'),
        [...arrows('key', 'd4g4 c3f6'), ...arrows('plan', 'f6h8')],
        marks('weak', 'h7'),
      ),
      mate(
        '7k/4pp2/5Pp1/p1q1r3/1p1r2p1/1P1BQ1P1/P1P2K2/8 w - - 0 36', // Lichess 0zKlq
        ['g8', 'h8'],
        'Qh6+ Kg8 Qg7#',
        l('White to move: mate in 2. Your f6-pawn is the wedge. Where must the king go first?', 'Juegan las blancas: mate en 2. Tu peón de f6 es la cuña. ¿Adónde debe ir primero el rey?'),
        l('Qh6+ Kg8 Qg7#. The check from h6 sends the king to g8, and the queen lands on g7 guarded by f6: Lolli’s mate. Bxg6?? looks attacking but allows …Rd2+ and Black mates you first.', 'Dh6+ Rg8 Dg7#. El jaque desde h6 manda al rey a g8 y la dama aterriza en g7 protegida por f6: mate de Lolli. ¿¿Axg6?? parece de ataque, pero permite …Td2+ y las negras dan mate primero.'),
        [...arrows('key', 'e3h6 h6g7'), ...arrows('plan', 'f6g7')],
        marks('weak', 'g6'),
      ),
      mate(
        'r4rk1/pp1qbp1p/2p5/8/P3p3/1P5P/1BPP3P/2K4R w - - 0 21', // Lichess 3S4a4
        ['h8', 'g8'],
        'Rg1+ Qg4 Rxg4+ Bg5 Rxg5#',
        l('White to move: mate in 3. Your bishop on b2 already guards h8. Use the g-file.', 'Juegan las blancas: mate en 3. Tu alfil de b2 ya protege h8. Usa la columna g.'),
        l('Rg1+ Qg4 Rxg4+ Bg5 Rxg5#. Black can only drop blockers on the g-file, and you take each one with check; b2 seals h8 and f8, f7, h7 are Black’s own. Pillsbury’s mate in its purest form.', 'Tg1+ Dg4 Txg4+ Ag5 Txg5#. Las negras solo pueden ir poniendo piezas en la columna g y tú tomas cada una con jaque; b2 sella h8, y f8, f7 y h7 son piezas negras. El mate de Pillsbury en estado puro.'),
        [...arrows('key', 'h1g1 g1g5'), ...arrows('plan', 'b2h8')],
        marks('weak', 'f8 f7 h7'),
      ),
      mate(
        '2r4k/7p/4q2r/1P4Q1/8/5pP1/P1P2P2/4RRK1 b - - 6 34', // Lichess 0yxIc
        ['c1', 'e1'],
        'Rh1+ Kxh1 Qh3+ Kg1 Qg2#',
        l('Black to move: mate in 3. Your f3-pawn is the wedge next to the white king. Clear the way for the queen.', 'Juegan las negras: mate en 3. Tu peón de f3 es la cuña junto al rey blanco. Despeja el camino a la dama.'),
        l('…Rh1+! Kxh1 Qh3+ Kg1 Qg2#. The rook sacrifice drags the king into the corner, the queen arrives with check, and g2 is guarded by f3: Lolli’s mate from Black’s side. …Qxe1? Rxe1 just swaps your queen for a rook.', '¡…Th1+! Rxh1 Dh3+ Rg1 Dg2#. El sacrificio de torre arrastra al rey a la esquina, la dama llega con jaque y g2 está protegida por f3: mate de Lolli desde el lado negro. ¿…Dxe1? Txe1 cambia tu dama por una torre.'),
        [...arrows('key', 'h6h1 e6h3 h3g2'), ...arrows('plan', 'f3g2')],
        marks('weak', 'g3'),
      ),
      mate(
        '5rk1/1p1q1ppp/p3p3/4B3/2rPp3/P1PR1Q1P/2P2PP1/6K1 w - - 0 20', // Lichess 1cvco
        ['d5', 'e4'],
        'Qf6 gxf6 Rg3+ Kh8 Bxf6#',
        l('White to move: mate in 3. The quiet first move threatens Qxg7#. If Black takes, the g-file opens for your rook.', 'Juegan las blancas: mate en 3. La primera jugada, tranquila, amenaza Dxg7#. Si las negras capturan, la columna g se abre para tu torre.'),
        l('Qf6!! gxf6 Rg3+ Kh8 Bxf6#. Taking the queen opens the g-file and puts a pawn on f6 for the bishop to capture with check; the rook seals g8 and h7 blocks the corner — Morphy’s mate. Bxg7? exf3 just loses the queen.', '¡¡Df6!! gxf6 Tg3+ Rh8 Axf6#. Tomar la dama abre la columna g y deja un peón en f6 que el alfil captura con jaque; la torre sella g8 y h7 tapa la esquina: mate de Morphy. ¿Axg7? exf3 solo pierde la dama.'),
        [...arrows('key', 'f3f6 d3g3 e5f6'), ...arrows('plan', 'f6h8')],
        marks('weak', 'h7'),
      ),
      {
        kind: 'quiz',
        fen: '5rk1/5p1p/8/8/8/8/1B6/6RK b - - 0 1',
        text: l('Morphy’s and Pillsbury’s mates use the same rook and bishop. What is the real difference?', 'Los mates de Morphy y de Pillsbury usan la misma torre y el mismo alfil. ¿Cuál es la diferencia real?'),
        options: [
          l('Which of the two pieces gives the check', 'Cuál de las dos piezas da el jaque'),
          l('Which side of the board the king is on', 'En qué lado del tablero está el rey'),
          l('Whether a queen supports the final check', 'Si una dama apoya el jaque final'),
        ],
        answer: 0,
        why: l('Same pieces, same lines, swapped jobs. In Morphy’s mate the bishop checks on the diagonal and the rook seals the g-file; in Pillsbury’s the rook checks on the g-file and the bishop seals h8. No queen is needed in either.', 'Mismas piezas, mismas líneas, papeles cambiados. En el mate de Morphy el alfil da jaque por la diagonal y la torre sella la columna g; en el de Pillsbury la torre da jaque por la columna g y el alfil sella h8. En ninguno hace falta la dama.'),
        arrows: [...arrows('key', 'g1g8'), ...arrows('plan', 'b2h8')],
        marks: marks('weak', 'h7'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-legal',
    category: 'checkmates',
    title: l('Légal’s mate', 'Mate de Légal'),
    intro: l('A pinned knight may still move. If the bishop leaves the king to grab your queen, Bxf7+ and a second knight jump mate in the centre.', 'Un caballo clavado puede moverse igualmente. Si el alfil abandona a su rey para comerse tu dama, Axf7+ y el salto del segundo caballo dan mate en el centro.'),
    steps: [
      pattern(
        'rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7',
        l('The finished net: the knight on d5 gives check and covers f8 and f6. The knight on e5 guards the bishop on f7 and covers d7; the bishop covers e6 and e8. Black’s own pieces shut the rest.', 'La red terminada: el caballo de d5 da jaque y cubre f8 y f6. El caballo de e5 protege al alfil de f7 y cubre d7; el alfil cubre e6 y e8. Las propias piezas negras cierran el resto.'),
        [...arrows('key', 'd5e7'), ...arrows('plan', 'e5f7 e5d7 d5f8 d5f6')],
        marks('key', 'f7'),
      ),
      mate(
        'r2qkbnr/1pp2ppp/p1np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 7', // Lichess 0tmdr
        ['g4', 'd1'],
        'Bxf7+ Ke7 Nd5#',
        l('White to move: mate in 2. Black has just taken your queen on d1. Do not take the bishop back.', 'Juegan las blancas: mate en 2. Las negras acaban de capturar tu dama en d1. No recaptures el alfil.'),
        l('Bxf7+ Ke7 Nd5#. The bishop is protected by the e5-knight, so the king cannot take it; then the second knight lands on d5 with the complete Légal net. Kxd1? recovers only a bishop for a queen and leaves Black with the only queen.', 'Axf7+ Re7 Cd5#. El alfil está protegido por el caballo de e5, así que el rey no puede capturarlo; luego el segundo caballo aterriza en d5 con la red completa de Légal. ¿Rxd1? solo recupera un alfil por una dama y deja a las negras con la única dama.'),
        [...arrows('key', 'c4f7 c3d5'), ...arrows('plan', 'e5f7 e5d7 d5f8')],
        marks('key', 'f7'),
      ),
      mate(
        'r2qkb1r/ppp2ppp/3p1n2/4N1B1/4P3/1BN5/PPP2PPP/R2bK2R w KQkq - 0 10', // Lichess 0M90o
        ['g4', 'd1'],
        'Bxf7+ Ke7 Nd5#',
        l('White to move: mate in 2. Same idea, with more pieces on the board. Find the checking piece first.', 'Juegan las blancas: mate en 2. La misma idea, con más piezas en el tablero. Encuentra primero la pieza que da jaque.'),
        l('Bxf7+ Ke7 Nd5#. The check must come from the bishop: it lands on f7 under the e5-knight’s protection. Nxf7? takes the same pawn but gives no check at all, so Black keeps the extra material and the net never forms.', 'Axf7+ Re7 Cd5#. El jaque tiene que venir del alfil: aterriza en f7 protegido por el caballo de e5. ¿Cxf7? toma el mismo peón pero no da ningún jaque, así que las negras conservan la ventaja material y la red no llega a formarse.'),
        [...arrows('key', 'b3f7 c3d5'), ...arrows('plan', 'e5f7 e5d7 d5f8')],
        marks('key', 'f7'),
      ),
      mate(
        'r1bBk2r/pppp1ppp/2n5/2b1p3/4n3/P2P2P1/1PP2P1P/RN1QKBNR b KQkq - 0 6', // Lichess 07KkQ
        ['g5', 'd8'],
        'Bxf2+ Ke2 Nd4#',
        l('Black to move: mate in 2. White has just taken your queen on d8, but the white king is still in the centre.', 'Juegan las negras: mate en 2. Las blancas acaban de capturar tu dama en d8, pero su rey sigue en el centro.'),
        l('Bxf2+ Ke2 Nd4# — Légal’s net with colours reversed. The f2-bishop is protected by the e4-knight, and the c6-knight lands on d4 with mate. Nxf2? attacks the queen but gives no check; White simply moves it and survives.', 'Axf2+ Re2 Cd4#: la red de Légal con los colores cambiados. El alfil de f2 está protegido por el caballo de e4, y el caballo de c6 aterriza en d4 con mate. ¿Cxf2? ataca a la dama pero no da jaque; las blancas simplemente la mueven y sobreviven.'),
        [...arrows('key', 'c5f2 c6d4'), ...arrows('plan', 'e4f2 e4d2 d4e2')],
        marks('key', 'f2'),
      ),
      mate(
        'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        null,
        'Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
        l('White to move: mate in 3 if Black grabs the queen. The bishop on g4 pins your f3-knight to the queen. Is the pin really absolute?', 'Juegan las blancas: mate en 3 si las negras toman la dama. El alfil de g4 clava tu caballo de f3 contra la dama. ¿De verdad la clavada es absoluta?'),
        l('Nxe5! breaks the pin because taking the queen loses to a forced mate. After the best defence …dxe5, Qxg4 simply wins the bishop; after …Bxd1, Bxf7+ Ke7 Nd5# is the mate you just learned. h3? lets …Bxf3 trade bishop for knight, and the moment passes.', '¡Cxe5! rompe la clavada porque capturar la dama pierde ante un mate forzado. Tras la mejor defensa …dxe5, Dxg4 simplemente gana el alfil; tras …Axd1, Axf7+ Re7 Cd5# es el mate que acabas de aprender. ¿h3? permite …Axf3, que cambia alfil por caballo, y el momento pasa.'),
        [...arrows('key', 'f3e5 d1g4'), ...arrows('threat', 'c4f7 c3d5')],
        marks('key', 'g4'),
      ),
      mate(
        'r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6',
        null,
        'Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
        l('White to move: mate in 3 if Black grabs the queen. The knight on c6 can recapture on e5 — play the sacrifice anyway.', 'Juegan las blancas: mate en 3 si las negras toman la dama. El caballo de c6 puede recapturar en e5: haz el sacrificio igualmente.'),
        l('Nxe5! Bxd1 Bxf7+ Ke7 Nd5#. The greedy bishop leaves the king for one move too many. If Black instead plays …Nxe5, Qxh5 wins the bishop and White keeps the better game. g4? only pushes the bishop back to g6 and spends the one moment when the queen can be offered.', '¡Cxe5! Axd1 Axf7+ Re7 Cd5#. El alfil avaricioso abandona a su rey durante una jugada de más. Si las negras juegan …Cxe5, Dxh5 gana el alfil y las blancas conservan la mejor partida. ¿g4? solo empuja al alfil a g6 y gasta el único momento en que la dama puede ofrecerse.'),
        [...arrows('key', 'f3e5 c4f7 c3d5'), ...arrows('plan', 'e5f7 e5d7 d5f8')],
        marks('key', 'f7'),
      ),
      {
        kind: 'quiz',
        fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        text: l('When can a pinned knight move anyway?', '¿Cuándo puede moverse un caballo clavado a pesar de todo?'),
        options: [
          l('When the move creates a bigger threat to their king', 'Cuando la jugada crea una amenaza mayor contra su rey'),
          l('When the knight is guarded by two of your pieces', 'Cuando el caballo está protegido por dos piezas tuyas'),
          l('When the enemy bishop is already very active', 'Cuando el alfil enemigo ya está muy activo'),
        ],
        answer: 0,
        why: l('A pin against the queen is only a material pin, not a rule. If the moving knight starts a forced mate, the bishop has no time to take the queen. That is the whole Légal trick.', 'Una clavada contra la dama es solo una clavada material, no una regla. Si el caballo que se mueve inicia un mate forzado, el alfil no tiene tiempo de capturar la dama. Ese es todo el truco de Légal.'),
        arrows: [...arrows('key', 'f3e5'), ...arrows('threat', 'c4f7 c3d5')],
        marks: marks('key', 'g4'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-queen-knight',
    category: 'checkmates',
    title: l('Queen-and-knight mates', 'Mates de dama y caballo'),
    intro: l('The queen lands right beside the king, and the knight keeps her safe there. One piece gives the check, the other locks the escape squares.', 'La dama aterriza justo al lado del rey y el caballo la mantiene a salvo allí. Una pieza da el jaque, la otra cierra las casillas de huida.'),
    steps: [
      pattern(
        '6k1/5pQp/8/5N2/8/8/8/6K1 b - - 0 1',
        l('The queen mates from g7 because the f5-knight protects her. She covers f8 and h8, while Black’s own pawns block f7 and h7. When a knight guards the queen’s landing square, the king cannot take her.', 'La dama da mate desde g7 porque el caballo de f5 la protege. Ella cubre f8 y h8, mientras los propios peones negros bloquean f7 y h7. Cuando un caballo protege la casilla de aterrizaje de la dama, el rey no puede capturarla.'),
        [...arrows('key', 'g7g8'), ...arrows('plan', 'f5g7')],
        marks('weak', 'f7 h7'),
      ),
      mate(
        'r1bq1rk1/p4ppn/2n4p/1pp1pP1N/3pP1Qb/P1PP4/BP4P1/RNB2RK1 w - - 0 15', // Lichess 15Z82
        ['g5', 'h4'],
        'Qxg7#',
        l('White to move. Your knight on h5 is already touching g7. Finish it in one move.', 'Juegan las blancas. Tu caballo de h5 ya toca g7. Remata en una jugada.'),
        l('Qxg7#. The h5-knight protects the queen, f8 is Black’s own rook, h7 is Black’s own knight, and h8 is covered along the diagonal. Qxh4? takes a bishop but loses your queen to …Qxh4.', 'Dxg7#. El caballo de h5 protege a la dama, f8 es la propia torre negra, h7 el propio caballo negro, y h8 queda cubierta por la diagonal. ¿Dxh4? gana un alfil pero pierde tu dama tras …Dxh4.'),
        [...arrows('key', 'g4g7'), ...arrows('plan', 'h5g7')],
        marks('weak', 'f8 h7'),
      ),
      mate(
        'rnbq1k1r/pp4pp/3bpp2/2ppN2Q/3P1P2/2P5/PP1N1PPP/R3KB1R w KQ - 2 10', // Lichess 2rL0m
        ['e8', 'f8'],
        'Qf7#',
        l('White to move. Your knight on e5 is already guarding f7. Land the queen there.', 'Juegan las blancas. Tu caballo de e5 ya protege f7. Lleva allí la dama.'),
        l('Qf7#. The queen checks from beside the king and the e5-knight guards her. Ng6+? is a tempting check and fork, but after …Kg8 the knight is only hunting the h8-rook: you traded mate for material.', 'Df7#. La dama da jaque desde el lado del rey y el caballo de e5 la protege. ¿Cg6+? es un jaque y una horquilla tentadores, pero tras …Rg8 el caballo solo caza la torre de h8: cambiaste mate por material.'),
        [...arrows('key', 'h5f7'), ...arrows('plan', 'e5f7')],
        marks('key', 'f7'),
      ),
      mate(
        'rn2k2r/pp2q1pp/2p5/5QB1/4n3/2P2p2/P1P2PPP/2KR1B1R b kq - 3 14', // Lichess 05Cbv
        ['d2', 'c1'],
        'Qa3+ Kb1 Nxc3+ Ka1 Qxa2#',
        l('Black to move: mate in 3. The white king just stepped to c1, on the same diagonal as your queen through b2.', 'Juegan las negras: mate en 3. El rey blanco acaba de ir a c1, en la misma diagonal que tu dama a través de b2.'),
        l('Qa3+ Kb1 Nxc3+ Ka1 Qxa2#. The knight captures c3 with check and then protects a2, so the queen can land beside the king. Nxc3? first is not even check: the knight attacks b1, not c1, and the king slips away.', 'Da3+ Rb1 Cxc3+ Ra1 Dxa2#. El caballo captura c3 con jaque y luego protege a2, así la dama puede aterrizar junto al rey. ¿Primero Cxc3? ni siquiera es jaque: el caballo ataca b1, no c1, y el rey se escapa.'),
        [...arrows('key', 'e7a3 e4c3 a3a2'), ...arrows('plan', 'c3a2')],
        marks('key', 'a2'),
      ),
      mate(
        '4kN1Q/4rp2/p2p4/1p1P4/2p5/2P5/1P1K4/1q5B w - - 0 38', // Lichess 0cyKC
        ['a2', 'b1'],
        'Ne6+ Kd7 Qd8#',
        l('White to move: mate in 2. Your queen and knight both stand on the back rank. Move the knight with effect.', 'Juegan las blancas: mate en 2. Tu dama y tu caballo están en la última fila. Mueve el caballo con efecto.'),
        l('Ne6+! opens the queen’s line along the eighth rank and controls d8. After Kd7, Qd8# lands beside the king under the knight’s protection. Be4? attacks the black queen, but …Qxb2+ and …Qa1+ give perpetual check.', '¡Ce6+! abre la línea de la dama por la octava fila y controla d8. Tras Rd7, Dd8# aterriza junto al rey protegida por el caballo. ¿Ae4? ataca a la dama negra, pero …Dxb2+ y …Da1+ dan jaque perpetuo.'),
        [...arrows('key', 'f8e6 h8d8'), ...arrows('plan', 'e6d8')],
        marks('key', 'd8'),
      ),
      mate(
        '4q3/p5pk/6Np/2pr1Q2/1n1p4/1P6/2P3PP/5RK1 w - - 8 34', // Lichess 0zZGH
        ['h8', 'h7'],
        'Nf8+ Kh8 Qh7#',
        l('White to move: mate in 2. The knight on g6 blocks your queen’s diagonal to h7. Move it so it still matters.', 'Juegan las blancas: mate en 2. El caballo de g6 bloquea la diagonal de tu dama hacia h7. Muévelo de forma que siga importando.'),
        l('Nf8+! is double check: the knight attacks h7 and the queen’s diagonal opens at the same time. After Kh8, Qh7# is protected by the knight. Ne5+? opens the same line but abandons h7, so …Kg8 escapes.', '¡Cf8+! es jaque doble: el caballo ataca h7 y la diagonal de la dama se abre al mismo tiempo. Tras Rh8, Dh7# queda protegida por el caballo. ¿Ce5+? abre la misma línea pero abandona h7, así que …Rg8 escapa.'),
        [...arrows('key', 'g6f8 f5h7'), ...arrows('plan', 'f8h7')],
        marks('weak', 'g7'),
      ),
      mate(
        'r5k1/pppn2p1/3qb2p/3pN3/3P4/2PB2PP/PPQ3K1/5R2 w - - 2 21', // Lichess 0KXc1
        ['f8', 'd6'],
        'Bh7+ Kh8 Ng6+ Kxh7 Nf8+ Kg8 Qh7#',
        l('White to move: mate in 4. Every white move can be check. Start with the bishop.', 'Juegan las blancas: mate en 4. Cada jugada blanca puede ser jaque. Empieza con el alfil.'),
        l('Bh7+! Kh8 Ng6+ Kxh7 Nf8+ Kg8 Qh7#. The bishop pulls the king sideways, the knight jumps clear, and f8 is the square that both checks and protects h7. Ng6? first is not check: …Nf6 covers h7 while your bishop still blocks c2–h7.', '¡Ah7+! Rh8 Cg6+ Rxh7 Cf8+ Rg8 Dh7#. El alfil empuja al rey hacia el costado, el caballo salta y se aparta, y f8 es la casilla que da jaque y protege h7 a la vez. ¿Cg6? primero no es jaque: …Cf6 cubre h7 mientras tu alfil aún bloquea c2–h7.'),
        [...arrows('key', 'd3h7 e5g6 g6f8 c2h7'), ...arrows('plan', 'f8h7')],
        marks('key', 'h7'),
      ),
      {
        kind: 'quiz',
        fen: '6k1/5pQp/8/5N2/8/8/8/6K1 b - - 0 1',
        text: l('Why can the queen stand directly beside the enemy king?', '¿Por qué puede la dama colocarse directamente al lado del rey enemigo?'),
        options: [
          l('The knight protects the queen and controls escapes', 'El caballo protege a la dama y controla las huidas'),
          l('The queen attacks in two directions at the same time', 'La dama ataca en dos direcciones al mismo tiempo'),
          l('The king cannot capture pieces while it is in check', 'El rey no puede capturar piezas mientras está en jaque'),
        ],
        answer: 0,
        why: l('A king may capture a checking piece if it is unprotected. Here that capture is illegal because the knight guards the queen; the knight also takes away squares the queen does not cover.', 'Un rey puede capturar una pieza que da jaque si no está protegida. Aquí esa captura es ilegal porque el caballo defiende a la dama; el caballo también quita casillas que la dama no cubre.'),
        arrows: arrows('plan', 'f5g7'),
        marks: marks('key', 'g7'),
      },
    ],
  },
  {
    id: 'checkmate-patterns-two-rooks-opera',
    category: 'checkmates',
    title: l('Two rooks and the opera mate', 'Dos torres y el mate de la ópera'),
    intro: l('Two rooks can drive the king to the edge, rank after rank. In the opera mate one rook gives the final check while a bishop protects it from afar.', 'Dos torres pueden empujar al rey hasta el borde, fila tras fila. En el mate de la ópera una torre da el jaque final mientras un alfil la protege desde lejos.'),
    steps: [
      pattern(
        'R6k/1R6/8/8/8/8/8/6K1 b - - 0 1',
        l('The ladder finish: the rook on a8 checks along the eighth rank while the rook on b7 owns the seventh. The rooks do not crowd the king; they cut off every square from far away.', 'El final de la escalera: la torre de a8 da jaque por la octava fila mientras la torre de b7 domina la séptima. Las torres no se agolpan junto al rey; cortan todas las casillas desde lejos.'),
        [...arrows('key', 'a8h8'), ...arrows('plan', 'b7h7')],
        marks('weak', 'g7 h7'),
      ),
      pattern(
        '3Rkb2/5p2/8/6B1/8/8/8/6K1 b - - 0 1',
        l('Opera mate: the rook on d8 checks next to the king and the bishop on g5 protects it through f6 and e7. Black’s own bishop and pawn close f8 and f7. One piece checks; the bishop is the bodyguard.', 'Mate de la ópera: la torre de d8 da jaque junto al rey y el alfil de g5 la protege a través de f6 y e7. El alfil y el peón negros cierran f8 y f7. Una pieza da jaque; el alfil es el guardaespaldas.'),
        [...arrows('key', 'd8e8'), ...arrows('plan', 'g5d8 g5e7')],
        marks('weak', 'f8 f7'),
      ),
      mate(
        '4Rr1k/p1R4p/8/P2r4/6p1/5P1b/1P5P/6K1 w - - 2 34', // Lichess 2cAVm
        ['f4', 'f8'],
        'Rxf8#',
        l('White to move. One black rook still sits on the back rank. Remove it.', 'Juegan las blancas. Una torre negra aún permanece en la última fila. Elíminala.'),
        l('Rxf8#. The checking rook removes the only defender while the c7-rook owns the seventh rank; h7 is Black’s own pawn. Rcc8? keeps both rooks but gives Black the first check with …Rd1+, and your king becomes the target.', 'Txf8#. La torre que da jaque elimina a la única defensora mientras la torre de c7 domina la séptima fila; h7 es el propio peón negro. ¿Tcc8? conserva las dos torres pero concede el primer jaque con …Td1+, y tu rey pasa a ser el objetivo.'),
        [...arrows('key', 'e8f8'), ...arrows('plan', 'c7h7')],
        marks('weak', 'g7 h7'),
      ),
      mate(
        'Q7/5ppk/5n1p/5P2/N1R5/6RP/r6r/5K2 b - - 2 45', // Lichess 0ckrm
        ['f3', 'g3'],
        'Ra1+ Rc1 Rxc1#',
        l('Black to move: mate in 2. Both rooks are on the second rank. Which one should check first?', 'Juegan las negras: mate en 2. Las dos torres están en la segunda fila. ¿Cuál debe dar jaque primero?'),
        l('Ra1+! keeps the h2-rook guarding the second rank. After the block Rc1, Rxc1# checks along the first rank while h2 seals e2, f2 and g2. Rh1+? uses the wrong rook and allows Qxh1.', '¡Ta1+! mantiene a la torre de h2 vigilando la segunda fila. Tras el bloqueo Tc1, Txc1# da jaque por la primera mientras h2 sella e2, f2 y g2. ¿Th1+? usa la torre equivocada y permite Dxh1.'),
        [...arrows('key', 'a2a1 a1c1'), ...arrows('plan', 'h2f2')],
        marks('key', 'e2 f2 g2'),
      ),
      mate(
        '4r1k1/5rpp/p4pq1/1pBb4/3P4/P1P2P2/2P3PP/1R2R1K1 w - - 0 25', // Lichess 36E0J
        ['c8', 'e8'],
        'Rxe8+ Rf8 Rxf8#',
        l('White to move: mate in 2. Black just took your queen on e8. Take the rook back with a mating idea.', 'Juegan las blancas: mate en 2. Las negras acaban de capturar tu dama en e8. Recupera la torre con idea de mate.'),
        l('Rxe8+! Rf8 Rxf8#. The first capture removes the back-rank defender; the second lands the rook on f8 protected by the c5-bishop through d6 and e7. Kh1? or another quiet move lets …Rxe1+ and the attack turns around.', '¡Txe8+! Tf8 Txf8#. La primera captura elimina a la defensora de la última fila; la segunda coloca la torre en f8 protegida por el alfil de c5 a través de d6 y e7. ¿Rh1? u otra jugada tranquila permite …Txe1+ y el ataque se invierte.'),
        [...arrows('key', 'e1e8 e8f8'), ...arrows('plan', 'c5f8')],
        marks('weak', 'g7 h7'),
      ),
      mate(
        'rn4k1/2p2p1p/p5pB/5b2/1bpP3P/1PqB4/P1P2PP1/1K1RR3 w - - 0 21', // Lichess 0b2JZ
        ['b5', 'c4'],
        'Re8+ Bf8 Rxf8#',
        l('White to move: mate in 2. Your own king is exposed, so the attack must end now.', 'Juegan las blancas: mate en 2. Tu propio rey está expuesto, así que el ataque debe terminar ya.'),
        l('Re8+! Bf8 Rxf8#. The black bishop can only interpose on f8, where the rook takes it under the h6-bishop’s protection along g7. Bxf5? grabs a piece but allows …Qxe1, and the rooks are dragged into defence.', '¡Te8+! Af8 Txf8#. El alfil negro solo puede interponerse en f8, donde la torre lo captura protegida por el alfil de h6 a través de g7. ¿Axf5? gana una pieza pero permite …Dxe1, y las torres quedan arrastradas a defender.'),
        [...arrows('key', 'e1e8 e8f8'), ...arrows('plan', 'h6f8')],
        marks('weak', 'f7 h7'),
      ),
      mate(
        '5nk1/2R5/p1p1p1pQ/3p1p1p/P2b4/3q2P1/5P2/1R4K1 w - - 0 36', // Lichess 0fvWn
        ['a3', 'd3'],
        'Qxf8+ Kxf8 Rb8#',
        l('White to move: mate in 2. Black’s queen is eating your pieces. Do not defend — force.', 'Juegan las blancas: mate en 2. La dama negra está comiéndose tus piezas. No defiendas: fuerza.'),
        l('Qxf8+! Kxf8 Rb8#. The queen removes the f8-knight and drags the king onto the back rank; then Rb8# checks while the c7-rook controls the seventh. Qf4? keeps the queen but loses the b1-rook to …Qxb1+.', '¡Dxf8+! Rxf8 Tb8#. La dama elimina al caballo de f8 y arrastra al rey a la última fila; entonces Tb8# da jaque mientras la torre de c7 controla la séptima. ¿Df4? conserva la dama pero pierde la torre de b1 tras …Dxb1+.'),
        [...arrows('key', 'h6f8 b1b8'), ...arrows('plan', 'c7h7')],
        marks('key', 'e7 f7 g7'),
      ),
      mate(
        '6k1/p2q1p1p/1p2nBpQ/8/3pR3/1P3PPK/r6P/8 w - - 2 31', // Lichess 0yQBd
        ['b7', 'd7'],
        'Qxh7+ Kxh7 Rh4+ Kg8 Rh8#',
        l('White to move: mate in 3. The h7-pawn is the hook. Sacrifice the queen to open the h-file.', 'Juegan las blancas: mate en 3. El peón de h7 es el gancho. Sacrifica la dama para abrir la columna h.'),
        l('Qxh7+! Kxh7 Rh4+ Kg8 Rh8#. The king is dragged onto the h-file, and the final rook on h8 is protected by the f6-bishop through g7. Rxe6? only wins a knight and is met by …Qxe6+.', '¡Dxh7+! Rxh7 Th4+ Rg8 Th8#. El rey es arrastrado a la columna h, y la torre final en h8 queda protegida por el alfil de f6 a través de g7. ¿Txe6? solo gana un caballo y recibe …Dxe6+.'),
        [...arrows('key', 'h6h7 e4h4 h4h8'), ...arrows('plan', 'f6h8')],
        marks('weak', 'f7'),
      ),
      {
        kind: 'quiz',
        fen: '3Rkb2/5p2/8/6B1/8/8/8/6K1 b - - 0 1',
        text: l('In the opera mate, why can the rook stand beside the king?', 'En el mate de la ópera, ¿por qué puede la torre situarse junto al rey?'),
        options: [
          l('A bishop protects the rook along a diagonal', 'Un alfil protege a la torre por una diagonal'),
          l('The rook is protected by the edge of the board', 'La torre está protegida por el borde del tablero'),
          l('The king may never capture a checking piece', 'El rey nunca puede capturar una pieza que da jaque'),
        ],
        answer: 0,
        why: l('The edge does not protect pieces, and a king can capture an unguarded checking piece. In the opera mate the bishop is the bodyguard: it protects the rook and covers the diagonal escape square.', 'El borde no protege piezas, y un rey puede capturar una pieza que da jaque si no tiene protección. En el mate de la ópera el alfil es el guardaespaldas: protege a la torre y cubre la casilla de huida en diagonal.'),
        arrows: [...arrows('key', 'd8e8'), ...arrows('plan', 'g5d8')],
        marks: marks('key', 'd8'),
      },
      {
        kind: 'practice',
        fen: '8/8/8/4k3/8/8/8/R3K2R w - - 0 1',
        text: l('Now play it. One rook checks, the other guards the rank you have just won, and the ladder climbs until the king reaches the edge.', 'Ahora juégalo. Una torre da jaque, la otra vigila la fila que acabas de ganar, y la escalera sube hasta que el rey llega al borde.'),
        goal: 'win',
      },
    ],
  },
  {
    id: 'checkmate-patterns-forcing-lines',
    category: 'checkmates',
    title: l('Mate in two and three: forcing lines', 'Mate en dos y tres: líneas forzadas'),
    intro: l('When every move is check, the defender never gets a turn. That is why a queen can be sacrificed for nothing in material — the king is already caught.', 'Cuando cada jugada es jaque, el defensor nunca obtiene un turno. Por eso una dama puede sacrificarse sin recibir material: el rey ya está atrapado.'),
    steps: [
      pattern(
        'r3rb1k/6pp/pq1p1p2/1p2pP2/7Q/1B3R2/PPP1p1PP/R6K w - - 0 24',
        l('Black is one move from promoting on e1, yet White wins because both moves are checks. Qxh7+! is not a gamble: Kxh7 is the only reply, and then the rook comes to h3. Checks choose the opponent’s moves.', 'Las negras están a una jugada de coronar en e1, pero las blancas ganan porque sus dos jugadas son jaque. ¡Dxh7+! no es una apuesta: Rxh7 es la única respuesta y luego la torre llega a h3. Los jaques eligen las jugadas del rival.'),
        arrows('key', 'h4h7 f3h3'),
        marks('key', 'h7 h3'),
      ),
      pattern(
        'r3rb2/6pk/pq1p1p2/1p2pP2/8/1B5R/PPP1p1PP/R6K b - - 1 25',
        l('The finished net: the rook checks up the h-file, the b3-bishop seals g8, the f5-pawn seals g6, and Black’s own g7-pawn blocks the last square. Count the guards, not the pieces you gave away.', 'La red terminada: la torre da jaque por la columna h, el alfil de b3 sella g8, el peón de f5 sella g6 y el propio peón g7 tapa la última casilla. Cuenta los guardias, no las piezas que entregaste.'),
        [...arrows('key', 'h3h7'), ...arrows('plan', 'b3g8 f5g6')],
        marks('weak', 'g7'),
      ),
      mate(
        '2R2nk1/5ppp/4p3/1p1pP1Q1/3q4/r6P/3N1PP1/6K1 w - - 0 25', // Lichess 0c15W
        ['b4', 'd4'],
        'Rxf8+ Kxf8 Qd8#',
        l('White to move: mate in 2. Black’s knight on f8 guards the back rank. Remove it with tempo.', 'Juegan las blancas: mate en 2. El caballo negro de f8 defiende la última fila. Eliminalo con tempo.'),
        l('Rxf8+! Kxf8 Qd8#. The rook sacrifice removes the knight and drags the king onto f8, exactly where the queen can check along the back rank. Nb3? attacks Black’s queen but is not check, so she simply moves.', '¡Txf8+! Rxf8 Dd8#. El sacrificio de torre elimina al caballo y arrastra al rey a f8, justo donde la dama puede dar jaque por la última fila. ¿Cb3? ataca a la dama negra pero no es jaque, así que ella simplemente se mueve.'),
        [...arrows('key', 'c8f8 g5d8'), ...arrows('plan', 'd8f8')],
        marks('weak', 'f7 g7'),
      ),
      mate(
        'Q3nk1r/p3ppbp/6p1/B4b2/8/8/q1r1NPPP/3RKB1R w K - 0 19', // Lichess 0X4ES
        ['e6', 'a2'],
        'Qxe8+ Kxe8 Rd8#',
        l('White to move: mate in 2. The black knight on e8 blocks both your queen and your rook.', 'Juegan las blancas: mate en 2. El caballo negro de e8 bloquea tanto a tu dama como a tu torre.'),
        l('Qxe8+! Kxe8 Rd8#. The queen removes the blocker and drags the king one square left; the rook then mates on d8 under the a5-bishop’s protection. Rd8? first is blocked by the knight and is not even check.', '¡Dxe8+! Rxe8 Td8#. La dama elimina al bloqueador y arrastra al rey una casilla a la izquierda; entonces la torre da mate en d8 protegida por el alfil de a5. ¿Primero Td8? lo bloquea el caballo y ni siquiera es jaque.'),
        [...arrows('key', 'a8e8 d1d8'), ...arrows('plan', 'a5d8')],
        marks('key', 'e8'),
      ),
      mate(
        '4q3/5r1p/ppp2Qpk/3pP1R1/7P/4P3/PP4P1/6K1 w - - 1 31', // Lichess 0zThi
        ['e7', 'f7'],
        'Rh5+ Kxh5 Qg5#',
        l('White to move: mate in 2. Your queen is attacked by the rook on f7, so the rook move must be check.', 'Juegan las blancas: mate en 2. Tu dama está atacada por la torre de f7, así que la jugada de torre debe ser jaque.'),
        l('Rh5+! Kxh5 Qg5#. The rook sacrifice drags the king one step down; the queen lands on g5 protected by the h4-pawn. Rg3? saves the rook but loses your queen to …Rxf6.', '¡Th5+! Rxh5 Dg5#. El sacrificio de torre arrastra al rey un paso hacia abajo; la dama aterriza en g5 protegida por el peón de h4. ¿Tg3? salva la torre pero pierde tu dama tras …Txf6.'),
        [...arrows('key', 'g5h5 f6g5'), ...arrows('plan', 'h4g5')],
        marks('key', 'g5'),
      ),
      mate(
        '1r1q1r1k/1bpn2pp/p2pB3/2p1bP2/8/2N3RQ/PPP3PP/R1B3K1 w - - 2 18', // Lichess 0cHnF
        ['f6', 'e5'],
        'Qxh7+ Kxh7 Rh3+ Qh4 Rxh4#',
        l('White to move: mate in 3. The h7-pawn is guarded only by the king. Sacrifice on it.', 'Juegan las blancas: mate en 3. El peón de h7 solo está defendido por el rey. Sacrifica ahí.'),
        l('Qxh7+! Kxh7 Rh3+ Qh4 Rxh4#. The queen sacrifice opens the h-file; even the queen’s block on h4 is taken with check while e6, f5 and c1 close g8, g6 and h6. Rg4? is too slow: …Bd4+ gives Black the first check.', '¡Dxh7+! Rxh7 Th3+ Dh4 Txh4#. El sacrificio de dama abre la columna h; incluso el bloqueo de dama en h4 se captura con jaque mientras e6, f5 y c1 cierran g8, g6 y h6. ¿Tg4? es demasiado lento: …Ad4+ concede a las negras el primer jaque.'),
        [...arrows('key', 'h3h7 g3h3 h3h4'), ...arrows('plan', 'e6g8 f5g6 c1h6')],
        marks('weak', 'g7'),
      ),
      mate(
        'r1b2rk1/1pp2ppp/p7/4q3/2B1N2n/5Q2/PPP3PP/2KR3R w - - 2 17', // Lichess 0ZTO6
        ['g6', 'h4'],
        'Qxf7+ Rxf7 Rd8+ Qe8 Rxe8#',
        l('White to move: mate in 3. Your bishop on c4 already guards f7. Sacrifice the queen there.', 'Juegan las blancas: mate en 3. Tu alfil de c4 ya protege f7. Sacrifica la dama ahí.'),
        l('Qxf7+! Rxf7 Rd8+ Qe8 Rxe8#. The rook is dragged off f8, the back rank opens, and every black reply is only a block. Nf6+? is also check, but …Qxf6 simply captures the knight.', '¡Dxf7+! Txf7 Td8+ De8 Txe8#. La torre es arrastrada fuera de f8, la última fila se abre y cada respuesta negra es solo un bloqueo. ¿Cf6+? también es jaque, pero …Dxf6 simplemente captura el caballo.'),
        [...arrows('key', 'f3f7 d1d8 d8e8'), ...arrows('plan', 'c4f7')],
        marks('key', 'f7 e8'),
      ),
      mate(
        'r2q3k/5P2/2n3Bp/3p2pP/pp1b2Q1/6B1/1PP5/6K1 w - - 0 40', // Lichess 00rw0
        ['g7', 'd4'],
        'Qxd4+ Nxd4 Be5+ Qf6 Bxf6#',
        l('White to move: mate in 3. You are in check from the bishop on d4. Answer check with check.', 'Juegan las blancas: mate en 3. Estás en jaque por el alfil de d4. Responde al jaque con jaque.'),
        l('Qxd4+! Nxd4 Be5+ Qf6 Bxf6#. The queen removes the checking bishop and checks along d4–h8; when the knight takes her, the bishop takes over the same diagonal. Kh2? answers the check but hands the move back, and Black’s attack continues.', '¡Dxd4+! Cxd4 Ae5+ Df6 Axf6#. La dama elimina al alfil que da jaque y da jaque por d4–h8; cuando el caballo la captura, el alfil toma el relevo en la misma diagonal. ¿Rh2? responde al jaque pero devuelve el turno, y el ataque negro continúa.'),
        [...arrows('key', 'g4d4 g3e5 e5f6'), ...arrows('plan', 'd4h8')],
        marks('key', 'f6'),
      ),
      {
        kind: 'quiz',
        fen: 'r3rb1k/6pp/pq1p1p2/1p2pP2/7Q/1B3R2/PPP1p1PP/R6K w - - 0 24',
        text: l('What is the superpower of a checking sequence?', '¿Cuál es el superpoder de una secuencia de jaques?'),
        options: [
          l('It forces replies, so you control the sequence', 'Obliga a las respuestas, así que controlas la secuencia'),
          l('It always wins material within a few moves', 'Siempre gana material en pocas jugadas'),
          l('It makes the enemy king move every time', 'Hace que el rey enemigo se mueva siempre'),
        ],
        answer: 0,
        why: l('Checks can be answered by moving, blocking or capturing — not always by moving the king. Their power is that the defender has no time for counterplay. Still, they only win when you have counted the final position.', 'Los jaques pueden responderse moviéndose, tapando o capturando; no siempre moviendo al rey. Su poder es que el defensor no tiene tiempo para el contrajuego. Aun así, solo ganan cuando has contado la posición final.'),
        arrows: arrows('key', 'h4h7 f3h3'),
        marks: marks('key', 'h7'),
      },
    ],
  },
]
