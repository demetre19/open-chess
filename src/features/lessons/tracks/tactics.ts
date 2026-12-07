import type { Lesson } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

// Sources studied: Susan Polgar, Chess Tactics for Champions; Bobby Fischer Teaches Chess;
// GothamChess tactics and speedrun-guide transcripts. Puzzle positions are adapted from real-game
// fragments in the app's CC0 Lichess puzzle corpus; all teaching text is original.

const SCAN_CHECKS = '7Q/4k1p1/p7/4r3/8/3q1P2/1P3P1P/R4RK1 b - - 0 39'
const SCAN_ATTACK = 'r4rk1/ppp2ppp/2nbp3/6Bq/7N/2PP1P2/P1PQ2PP/R4RK1 w - - 1 15'
const DOUBLE_QUEEN = 'r1bqk1nr/pp3ppp/2nbp3/1Bp5/3pP3/3P1NN1/PPP2PPP/R1BQK2R b KQkq - 0 7'
const DOUBLE_ROOK = '2rr2k1/p6p/1p4p1/5p2/4pP2/PN2N1P1/1P5P/1K5R b - - 1 25'
const DEFLECT = '1r3r2/Q1qk3p/2pp1npb/2p2P2/8/2N5/PP3PPP/4RRK1 w - - 1 20'
const REMOVE_GUARD = '8/1rk2ppp/1p3q2/2p5/Q2n4/B6P/PPr2PP1/3R1RK1 w - - 0 27'
const OVERLOADED = '6k1/8/2q1b3/2n5/8/B7/5P2/4R1K1 w - - 0 1'
const DECOY_ROOK = '3r2k1/2R1qpp1/7p/8/5Q2/1PP5/5PPP/3r1RK1 b - - 0 26'
const DECOY_KING = '5r1k/p5pp/1p3qn1/2pBp3/2PpP1Q1/PP6/2K4R/8 w - - 2 31'
const INTERFERENCE = '4r1k1/2q2pp1/2p1b2p/r2pP3/3B4/b4N1P/5PP1/1R1QR1K1 w - - 0 24'
const CLEARANCE = '2rr3k/p3q1pp/b4p2/3Bp3/4Q2N/6P1/P1p1P2P/3R2K1 w - - 0 29'
const XRAY = 'r2r2k1/5pp1/2Q4p/pp6/4P3/PqP5/1P1R1PPP/3R2K1 b - - 0 25'
const ZWISCHENZUG = 'r2b2k1/5p1p/6p1/8/B7/8/P5PP/3R2K1 b - - 0 25'
const BACKRANK_PAWN = '3r2k1/6pp/p4n2/1p6/4B3/1N6/PPp2PPP/2R3K1 b - - 0 25'
const BACKRANK_QUEEN = 'rn3rk1/pp4pp/2p2q2/8/3PR3/2P5/P1P3PP/R1BQ2K1 b - - 0 17'
const NO_LUFT = 'r5k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1'
const LUFT = 'r5k1/5ppp/8/8/8/7P/5PP1/6K1 w - - 0 1'
const NET_ROOK = '1r4r1/2q2ppk/2pb1n2/1p2pN1p/4P3/4Q1RP/PP3PP1/R5K1 w - - 0 26'
const NET_CLEAR = 'r2q1rk1/pp2bpp1/2p1b2p/4P3/3PNn2/1P1Q3P/P4BP1/1BR2RK1 w - - 5 26'

export const TACTICS_LESSONS: Lesson[] = [
  {
    id: 'tactics-scan',
    category: 'tactics',
    title: l('Scan checks, captures, threats', 'Revisa jaques, capturas y amenazas'),
    intro: l(
      'Tactics are found, not invented. Use the same scan every move: checks first, captures second, threats third. Forcing moves make calculation small enough to finish.',
      'Las tácticas se encuentran, no se inventan. Usa el mismo repaso en cada jugada: primero jaques, después capturas y luego amenazas. Las jugadas forzadas hacen el cálculo lo bastante pequeño para terminarlo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SCAN_CHECKS,
        text: l(
          'Start with the moves your opponent cannot ignore. Checks come first because the king must answer. Captures come next because material changes immediately. Only then look at attacks that create a threat.',
          'Empieza por las jugadas que tu rival no puede ignorar. Los jaques van primero porque el rey debe responder. Las capturas van después porque el material cambia de inmediato. Solo entonces busca ataques que creen una amenaza.',
        ),
        arrows: [...arrows('route', 'e5g5'), ...arrows('threat', 'd3f3')],
        marks: marks('weak', 'h1'),
      },
      {
        kind: 'quiz',
        fen: SCAN_CHECKS,
        text: l('Why scan checks before everything else?', '¿Por qué revisar los jaques antes que todo lo demás?'),
        options: [
          l('They are always the prettiest moves', 'Siempre son las jugadas más bonitas'),
          l('They force a reply, so the calculation tree stays tiny', 'Obligan a responder, así que el árbol de cálculo queda pequeño'),
          l('They never lose material', 'Nunca pierden material'),
        ],
        answer: 1,
        why: l(
          'A check can be bad, but it is never quiet. Your opponent must answer it, so you can calculate concrete replies instead of guessing among dozens of normal moves.',
          'Un jaque puede ser malo, pero nunca es tranquilo. Tu rival debe responderlo, así que puedes calcular respuestas concretas en vez de adivinar entre docenas de jugadas normales.',
        ),
        arrows: arrows('threat', 'e5g5'),
      },
      {
        kind: 'puzzle',
        fen: SCAN_CHECKS,
        text: l('Black to move. Use checks all the way down and do not give White a quiet move.', 'Juegan las negras. Usa jaques hasta el final y no des a las blancas una jugada tranquila.'),
        moves: uci(SCAN_CHECKS, 'Rg5+ Kh1 Qxf3#'),
        why: l(
          'Rg5+ sends the king to h1, then Qxf3 is mate. The point of scanning checks is not one check; it is checking whether the next check still exists.',
          'Tg5+ envía al rey a h1 y después Dxf3 es mate. El sentido de revisar jaques no es dar uno; es comprobar si todavía existe el siguiente jaque.',
        ),
        arrows: [...arrows('route', 'e5g5'), ...arrows('key', 'd3f3')],
        marks: marks('weak', 'h1'),
      },
      {
        kind: 'concept',
        fen: SCAN_ATTACK,
        text: l(
          'No winning check or capture? Move to tier three: create a threat. Attack something valuable and poorly defended. Here the humble pawn g2 can attack Black’s queen.',
          '¿No hay jaque ni captura ganadora? Pasa al tercer nivel: crea una amenaza. Ataca algo valioso y mal defendido. Aquí el humilde peón de g2 puede atacar la dama negra.',
        ),
        arrows: arrows('plan', 'g2g4'),
        marks: marks('weak', 'h5 g5'),
      },
      {
        kind: 'quiz',
        fen: SCAN_ATTACK,
        text: l('Which move uses the third tier correctly?', '¿Qué jugada usa bien el tercer nivel?'),
        options: [
          l('g4 — attack the queen', 'g4 — atacar la dama'),
          l('Rad1 — centralize a rook', 'Rad1 — centralizar una torre'),
          l('h3 — take a quiet pawn move', 'h3 — hacer una jugada tranquila de peón'),
        ],
        answer: 0,
        why: l(
          'g4! attacks the queen with a pawn. She has no good retreat; taking the bishop on g5 only lets your queen recapture her. The quiet moves are useful in general, but they win nothing here.',
          '¡g4! ataca la dama con un peón. No tiene buena retirada; tomar el alfil de g5 solo permite a tu dama capturarla. Las jugadas tranquilas son útiles en general, pero aquí no ganan nada.',
        ),
        arrows: arrows('key', 'g2g4'),
      },
      {
        kind: 'puzzle',
        fen: SCAN_ATTACK,
        text: l('White to move. Trap the queen by using the cheapest attacker on the board.', 'Juegan las blancas. Atrapa la dama usando la atacante más barata del tablero.'),
        moves: uci(SCAN_ATTACK, 'g4 Qxg5 Qxg5'),
        why: l(
          'g4 attacks the queen and closes her escape. If she takes the bishop, your queen takes her. Checks and captures did not win at once, so the forcing attack did the job.',
          'g4 ataca la dama y cierra su escape. Si toma el alfil, tu dama la captura. Los jaques y las capturas no ganaban de inmediato, así que el ataque forzoso hizo el trabajo.',
        ),
        arrows: [...arrows('key', 'g2g4'), ...arrows('threat', 'h5g5 d2g5')],
      },
    ],
  },
  {
    id: 'tactics-double-attacks',
    category: 'tactics',
    title: l('Double attacks beyond forks', 'Ataques dobles más allá de horquillas'),
    intro: l(
      'A fork is only one kind of double attack. Queens, rooks, bishops and even pawns can create two problems at once — especially when enemy pieces are loose.',
      'La horquilla es solo una clase de ataque doble. Damas, torres, alfiles e incluso peones pueden crear dos problemas a la vez, sobre todo cuando las piezas rivales están sueltas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DOUBLE_QUEEN,
        text: l(
          'A double attack means one move creates two real threats. The knight fork is famous, but the queen is the great geometry piece: she can check on one line and hit a loose piece on another.',
          'Un ataque doble significa que una jugada crea dos amenazas reales. La horquilla de caballo es famosa, pero la dama es la gran pieza geométrica: puede dar jaque en una línea y golpear una pieza suelta en otra.',
        ),
        arrows: arrows('route', 'd8a5'),
        marks: marks('weak', 'b5 e1'),
      },
      {
        kind: 'quiz',
        fen: DOUBLE_QUEEN,
        text: l('Why are loose pieces the first place to look for double attacks?', '¿Por qué las piezas sueltas son el primer lugar para buscar ataques dobles?'),
        options: [
          l('They move faster than defended pieces', 'Se mueven más rápido que las piezas defendidas'),
          l('The opponent cannot save two undefended targets with one move', 'El rival no puede salvar dos objetivos indefensos con una sola jugada'),
          l('They are always worth more points', 'Siempre valen más puntos'),
        ],
        answer: 1,
        why: l(
          'A double attack wins because one defender cannot cover two independent problems. Undefended pieces make the second threat real instead of merely optical.',
          'Un ataque doble gana porque un defensor no puede cubrir dos problemas independientes. Las piezas indefensas hacen que la segunda amenaza sea real y no solo visual.',
        ),
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: DOUBLE_QUEEN,
        text: l('Black to move. Use the queen to attack White’s king and the loose bishop at the same time.', 'Juegan las negras. Usa la dama para atacar al rey blanco y al alfil suelto al mismo tiempo.'),
        moves: uci(DOUBLE_QUEEN, 'Qa5+ Nd2 Qxb5'),
        why: l(
          'Qa5+ checks along one diagonal while attacking b5 along the fifth rank. White must answer the check, so the bishop is collected next.',
          'Da5+ da jaque por una diagonal mientras ataca b5 por la quinta fila. Las blancas deben responder al jaque, así que el alfil se captura después.',
        ),
        arrows: [...arrows('key', 'd8a5'), ...arrows('threat', 'a5e1 a5b5')],
      },
      {
        kind: 'concept',
        fen: DOUBLE_ROOK,
        text: l(
          'Rooks fork on ranks and files. Black’s rook can land on d3 and look sideways at both white knights. One piece attacks two; only one can be saved.',
          'Las torres dan horquillas por filas y columnas. La torre negra puede llegar a d3 y mirar hacia ambos caballos blancos. Una pieza ataca a dos; solo una puede salvarse.',
        ),
        arrows: [...arrows('route', 'd8d3'), ...arrows('threat', 'd3b3 d3e3')],
        marks: marks('weak', 'b3 e3'),
      },
      {
        kind: 'quiz',
        fen: DOUBLE_ROOK,
        text: l('What makes Rd3 a real double attack rather than just a centralizing move?', '¿Qué convierte a Td3 en un verdadero ataque doble y no solo en una centralización?'),
        options: [
          l('It attacks two loose pieces at once', 'Ataca dos piezas sueltas a la vez'),
          l('It moves the rook closer to White', 'Acerca la torre a las blancas'),
          l('It prepares a future pawn break', 'Prepara una futura ruptura de peones'),
        ],
        answer: 0,
        why: l(
          'The tactic is concrete: both knights are attacked immediately. White can answer only one side of the problem, so material is won by force.',
          'La táctica es concreta: ambos caballos quedan atacados de inmediato. Las blancas solo pueden responder a una parte del problema, así que se gana material por fuerza.',
        ),
        arrows: arrows('threat', 'd3b3 d3e3'),
      },
      {
        kind: 'puzzle',
        fen: DOUBLE_ROOK,
        text: l('Black to move. Put the rook where it attacks both knights, then collect one.', 'Juegan las negras. Coloca la torre donde ataque a ambos caballos y luego cobra uno.'),
        moves: uci(DOUBLE_ROOK, 'Rd3 Re1 Rxb3'),
        why: l(
          'Rd3 hits b3 and e3 together. Re1 rescues one knight, but the other is still loose. Double attacks are about arithmetic: two threats, one move, one answer.',
          'Td3 golpea b3 y e3 a la vez. Te1 salva un caballo, pero el otro sigue suelto. Los ataques dobles son aritmética: dos amenazas, una jugada, una respuesta.',
        ),
        arrows: [...arrows('key', 'd8d3'), ...arrows('threat', 'd3b3 d3e3')],
      },
    ],
  },
  {
    id: 'tactics-defenders',
    category: 'tactics',
    title: l('Break the overloaded defender', 'Rompe al defensor sobrecargado'),
    intro: l(
      'Many tactics are won before the final capture. Find the piece that stops your idea, then deflect it, remove it, or give it more jobs than it can handle.',
      'Muchas tácticas se ganan antes de la captura final. Encuentra la pieza que detiene tu idea; luego desvíala, elimínala o dale más tareas de las que puede cumplir.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DEFLECT,
        text: l(
          'Black’s queen on c7 is protected by the king on d7. The direct capture fails — unless the king is dragged away first. A deflection attacks the defender, not the target.',
          'La dama negra de c7 está protegida por el rey de d7. La captura directa falla, a menos que antes arrastres al rey lejos. Una desviación ataca al defensor, no al objetivo.',
        ),
        arrows: [...arrows('threat', 'e1e7'), ...arrows('route', 'd7e7')],
        marks: marks('weak', 'c7'),
      },
      {
        kind: 'quiz',
        fen: DEFLECT,
        text: l('Why play Re7+ before taking the queen?', '¿Por qué jugar Te7+ antes de tomar la dama?'),
        options: [
          l('The king is pulled away from the queen’s defence', 'El rey es alejado de la defensa de la dama'),
          l('The rook wants a more active square', 'La torre quiere una casilla más activa'),
          l('Checks are mandatory in every combination', 'Los jaques son obligatorios en toda combinación'),
        ],
        answer: 0,
        why: l(
          'The rook is bait with a purpose. If the king captures it, the king no longer guards c7, and the queen falls. That is deflection: move the guard away from its duty.',
          'La torre es un cebo con propósito. Si el rey la captura, ya no defiende c7 y la dama cae. Eso es desviación: apartar al guardia de su tarea.',
        ),
        arrows: arrows('key', 'e1e7'),
      },
      {
        kind: 'puzzle',
        fen: DEFLECT,
        text: l('White to move. Deflect the king, then take what he used to defend.', 'Juegan las blancas. Desvía al rey y luego toma lo que defendía.'),
        moves: uci(DEFLECT, 'Re7+ Kxe7 Qxc7+'),
        why: l(
          'Re7+ forces the king away from c7. After Kxe7, Qxc7+ wins Black’s queen because her bodyguard changed squares.',
          'Te7+ obliga al rey a alejarse de c7. Tras Rxe7, Dxc7+ gana la dama negra porque su guardaespaldas cambió de casilla.',
        ),
        arrows: [...arrows('key', 'e1e7'), ...arrows('threat', 'a7c7')],
      },
      {
        kind: 'concept',
        fen: OVERLOADED,
        text: l(
          'One guard, two jobs. White’s bishop attacks c5 and the rook attacks e6. Black’s queen covers both. After Bxc5 Qxc5, the queen has been dragged off e6 — Rxe6 is the point.',
          'Un guardia, dos tareas. El alfil blanco ataca c5 y la torre ataca e6. La dama negra cubre ambos. Tras Axc5 Dxc5, la dama ha sido arrastrada fuera de e6: Txe6 es la clave.',
        ),
        arrows: [...arrows('threat', 'a3c5 e1e6'), ...arrows('route', 'c6c5 c6e6')],
        marks: marks('weak', 'c5 e6'),
      },
      {
        kind: 'quiz',
        fen: REMOVE_GUARD,
        text: l('Why capture the knight on d4 before touching the rook on c2?', '¿Por qué capturar el caballo de d4 antes de tocar la torre de c2?'),
        options: [
          l('The knight guards c2, so removing it makes the rook winnable', 'El caballo defiende c2, así que eliminarlo deja la torre alcanzable'),
          l('Knights must always be captured before rooks', 'Los caballos siempre deben capturarse antes que las torres'),
          l('It wins a tempo because the knight is farther advanced', 'Gana tiempo porque el caballo está más avanzado'),
        ],
        answer: 0,
        why: l(
          'The knight is the guard. Rxd4 removes it with tempo; when Black recaptures, c2 is no longer protected and White’s queen collects the rook.',
          'El caballo es el guardia. Txd4 lo elimina con tempo; cuando las negras recapturan, c2 ya no está protegida y la dama blanca cobra la torre.',
        ),
        arrows: arrows('route', 'd4c2'),
        marks: marks('weak', 'c2'),
      },
      {
        kind: 'puzzle',
        fen: REMOVE_GUARD,
        text: l('White to move. Remove the defender first, then take the rook it was guarding.', 'Juegan las blancas. Elimina primero al defensor y luego toma la torre que protegía.'),
        moves: uci(REMOVE_GUARD, 'Rxd4 Qxd4 Qxc2'),
        why: l(
          'Rxd4 eliminates the knight that covered c2. Black’s queen recaptures, but then Qxc2 wins the rook. Count defenders before you grab.',
          'Txd4 elimina el caballo que cubría c2. La dama negra recaptura, pero entonces Dxc2 gana la torre. Cuenta a los defensores antes de tomar.',
        ),
        arrows: [...arrows('key', 'd1d4'), ...arrows('threat', 'a4c2')],
      },
    ],
  },
  {
    id: 'tactics-decoys',
    category: 'tactics',
    title: l('Decoys: invite the king in', 'Señuelos: invita al rey a entrar'),
    intro: l(
      'A decoy, or attraction tactic, lures an enemy piece onto a square where your next idea becomes possible. The bait is often a sacrifice.',
      'Un señuelo, o táctica de atracción, invita a una pieza enemiga a una casilla donde tu siguiente idea se vuelve posible. El cebo suele ser un sacrificio.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DECOY_ROOK,
        text: l(
          'The decoy asks a poisoned question: “Will you take me?” Black can put a rook on f1 because if White’s king takes it, the king steps onto the first rank — exactly where the second rook wants him.',
          'El señuelo plantea una pregunta envenenada: «¿me comerás?». Las negras pueden poner una torre en f1 porque si el rey blanco la toma, entra en la primera fila, justo donde la segunda torre lo quiere.',
        ),
        arrows: [...arrows('route', 'd1f1'), ...arrows('threat', 'd8d1')],
        marks: marks('key', 'f1'),
      },
      {
        kind: 'quiz',
        fen: DECOY_ROOK,
        text: l('Why offer the rook on f1?', '¿Por qué ofrecer la torre en f1?'),
        options: [
          l('To pull the king into the other rook’s line', 'Para atraer al rey a la línea de la otra torre'),
          l('To trade rooks and simplify', 'Para cambiar torres y simplificar'),
          l('To hide the queen behind the king', 'Para esconder la dama detrás del rey'),
        ],
        answer: 0,
        why: l(
          'The sacrifice changes the king’s square. Once he stands on f1, the back-rank geometry is fatal and Rd1 is mate.',
          'El sacrificio cambia la casilla del rey. Cuando está en f1, la geometría de la última fila es fatal y Td1 es mate.',
        ),
        arrows: arrows('key', 'g1f1'),
      },
      {
        kind: 'puzzle',
        fen: DECOY_ROOK,
        text: l('Black to move. Sacrifice one rook to pull the king into the other rook’s path.', 'Juegan las negras. Sacrifica una torre para atraer al rey al camino de la otra.'),
        moves: uci(DECOY_ROOK, 'Rxf1+ Kxf1 Rd1#'),
        why: l(
          'Rxf1+ is not a random sacrifice. Kxf1 is forced into the fatal line, and Rd1 mates because the king has no way back.',
          'Txf1+ no es un sacrificio al azar. Rxf1 queda forzado a entrar en la línea fatal y Td1 da mate porque el rey no puede volver.',
        ),
        arrows: [...arrows('key', 'd1f1'), ...arrows('threat', 'd8d1')],
      },
      {
        kind: 'concept',
        fen: DECOY_KING,
        text: l(
          'Kings can be attracted too. The rook on h2 can offer itself on h7. If the king accepts, he walks onto the exact square where the queen’s final diagonal closes around him.',
          'También se puede atraer al rey. La torre de h2 puede ofrecerse en h7. Si el rey acepta, camina a la casilla exacta donde la diagonal final de la dama se cierra sobre él.',
        ),
        arrows: [...arrows('route', 'h2h7'), ...arrows('route', 'h8h7'), ...arrows('threat', 'g4h5')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'quiz',
        fen: DECOY_KING,
        text: l('What makes Rxh7+ a decoy instead of a random sacrifice?', '¿Qué convierte a Txh7+ en un señuelo y no en un sacrificio al azar?'),
        options: [
          l('Taking it puts the king on the square Qh5 needs', 'Tomarla coloca al rey en la casilla que Dh5 necesita'),
          l('It always wins a rook back immediately', 'Siempre recupera una torre de inmediato'),
          l('It blocks the h-file forever', 'Bloquea la columna h para siempre'),
        ],
        answer: 0,
        why: l(
          'The sacrifice has a map: h7 is where the king must stand for Qh5 to mate. If taking the bait creates the target, the bait is a decoy.',
          'El sacrificio tiene un mapa: h7 es donde el rey debe estar para que Dh5 dé mate. Si aceptar el cebo crea el objetivo, el cebo es un señuelo.',
        ),
        arrows: arrows('key', 'h2h7'),
      },
      {
        kind: 'puzzle',
        fen: DECOY_KING,
        text: l('White to move. Lure the black king onto h7, then finish the mating pattern.', 'Juegan las blancas. Atrae al rey negro a h7 y luego completa el patrón de mate.'),
        moves: uci(DECOY_KING, 'Rxh7+ Kxh7 Qh5#'),
        why: l(
          'Rxh7+ pulls the king forward. After Kxh7, Qh5 is mate because the king has been decoyed away from his shelter.',
          'Txh7+ atrae al rey hacia adelante. Tras Rxh7, Dh5 es mate porque el rey ha sido atraído fuera de su refugio.',
        ),
        arrows: [...arrows('key', 'h2h7'), ...arrows('threat', 'g4h5')],
      },
    ],
  },
  {
    id: 'tactics-lines',
    category: 'tactics',
    title: l('Interference and clearance', 'Interferencia y despeje'),
    intro: l(
      'Lines win games. Interference cuts a defender’s line; clearance vacates a square or line for your own piece. Both are small moves with violent consequences.',
      'Las líneas ganan partidas. La interferencia corta la línea de un defensor; el despeje libera una casilla o línea para tu propia pieza. Ambas son jugadas pequeñas con consecuencias violentas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: INTERFERENCE,
        text: l(
          'Black’s queen guards the rook on a5 through the diagonal c7–b6–a5. Put something on b6 and the line is cut. That is interference: step between defender and target.',
          'La dama negra defiende la torre de a5 por la diagonal c7-b6-a5. Coloca algo en b6 y la línea queda cortada. Eso es interferencia: interponerse entre el defensor y su objetivo.',
        ),
        arrows: [...arrows('route', 'c7b6 b6a5'), ...arrows('key', 'd4b6')],
        marks: marks('key', 'b6'),
      },
      {
        kind: 'quiz',
        fen: INTERFERENCE,
        text: l('Why can Black not simply win the bishop after it lands on b6?', '¿Por qué las negras no pueden ganar simplemente el alfil cuando llega a b6?'),
        options: [
          l('White’s rook on the b-file protects it, so the capture costs too much', 'La torre blanca de la columna b lo protege, así que capturarlo cuesta demasiado'),
          l('Bishops can never be captured on dark squares', 'Los alfiles nunca pueden capturarse en casillas oscuras'),
          l('The queen is pinned to the king', 'La dama está clavada con el rey'),
        ],
        answer: 0,
        why: l(
          'The interference is supported. Qxb6 would lose the queen after Rxb6, so Black must accept that the rook on a5 has lost its defender.',
          'La interferencia está apoyada. Dxb6 perdería la dama tras Txb6, así que las negras deben aceptar que la torre de a5 ha perdido a su defensor.',
        ),
        arrows: arrows('route', 'b1b6'),
      },
      {
        kind: 'puzzle',
        fen: INTERFERENCE,
        text: l('White to move. Cut the queen’s defence of the rook, then collect the rook.', 'Juegan las blancas. Corta la defensa de la dama sobre la torre y luego cobra la torre.'),
        moves: uci(INTERFERENCE, 'Bb6 Qc8 Bxa5'),
        why: l(
          'Bb6 blocks the diagonal and is protected by the rook on b1. The queen must retreat, so Bxa5 wins the rook she used to guard.',
          'Ab6 bloquea la diagonal y está protegido por la torre de b1. La dama debe retirarse, así que Axa5 gana la torre que antes defendía.',
        ),
        arrows: [...arrows('key', 'd4b6'), ...arrows('threat', 'b6a5')],
      },
      {
        kind: 'concept',
        fen: CLEARANCE,
        text: l(
          'Clearance is the opposite kind of line play: your own piece steps out with tempo. The knight on h4 occupies the square White’s queen wants. It jumps to g6 with check, clearing h4.',
          'El despeje es la clase opuesta de juego de líneas: tu propia pieza se aparta con tempo. El caballo de h4 ocupa la casilla que quiere la dama blanca. Salta a g6 con jaque y libera h4.',
        ),
        arrows: [...arrows('route', 'h4g6'), ...arrows('key', 'e4h4')],
        marks: marks('key', 'h4'),
      },
      {
        kind: 'quiz',
        fen: CLEARANCE,
        text: l('Why is clearance stronger than simply retreating the knight?', '¿Por qué el despeje es más fuerte que simplemente retirar el caballo?'),
        options: [
          l('The moving piece gives check while the queen’s path opens', 'La pieza que se mueve da jaque mientras se abre el camino de la dama'),
          l('It always wins the piece that moves away', 'Siempre gana la pieza que se aparta'),
          l('It prevents the king from castling', 'Impide que el rey se enroque'),
        ],
        answer: 0,
        why: l(
          'Clearance works when the vacating move is forcing. Ng6+ both opens the queen’s route to h4 and drags the defensive pawn away from h7.',
          'El despeje funciona cuando la jugada que libera es forzosa. Cg6+ abre la ruta de la dama a h4 y además arrastra al peón defensor lejos de h7.',
        ),
        arrows: arrows('key', 'h4g6'),
      },
      {
        kind: 'puzzle',
        fen: CLEARANCE,
        text: l('White to move. Vacate h4 with a forcing move, then use the square for mate.', 'Juegan las blancas. Libera h4 con una jugada forzosa y luego usa esa casilla para dar mate.'),
        moves: uci(CLEARANCE, 'Ng6+ hxg6 Qh4#'),
        why: l(
          'Ng6+ clears h4 with check and pulls the h-pawn away. Qh4 then mates on the square the knight kindly vacated.',
          'Cg6+ libera h4 con jaque y aparta al peón h. Después Dh4 da mate en la casilla que el caballo amablemente despejó.',
        ),
        arrows: [...arrows('key', 'h4g6'), ...arrows('threat', 'e4h4')],
      },
    ],
  },
  {
    id: 'tactics-xray-zwischenzug',
    category: 'tactics',
    title: l('X-rays and in-between moves', 'Rayos X y jugadas intermedias'),
    intro: l(
      'Some attacks see through a piece; some moves refuse the obvious recapture. X-rays and zwischenzugs reward players who look one layer deeper.',
      'Algunos ataques ven a través de una pieza; algunas jugadas rechazan la recaptura obvia. Los rayos X y los zwischenzug premian a quien mira una capa más profunda.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: XRAY,
        text: l(
          'An x-ray is pressure through a piece. Black’s rook on d8 is already looking down the file toward d1. The white pieces in between are not a wall; they are a doorway waiting to open.',
          'Un rayo X es presión a través de una pieza. La torre negra de d8 ya mira por la columna hacia d1. Las piezas blancas intermedias no son un muro; son una puerta esperando abrirse.',
        ),
        arrows: [...arrows('route', 'd8d1'), ...arrows('threat', 'b3d1')],
        marks: marks('key', 'd1'),
      },
      {
        kind: 'quiz',
        fen: XRAY,
        text: l('Why can Black afford to put the queen on d1?', '¿Por qué pueden permitirse las negras poner la dama en d1?'),
        options: [
          l('The rook behind reloads the attack when White captures', 'La torre detrás recarga el ataque cuando las blancas capturan'),
          l('Queens cannot be captured on the back rank', 'Las damas no pueden capturarse en la última fila'),
          l('White’s king is already checkmated', 'El rey blanco ya está en mate'),
        ],
        answer: 0,
        why: l(
          'The queen is only the first battering ram. When White captures her, the rook’s x-ray becomes real and Rxd1 is mate.',
          'La dama es solo el primer ariete. Cuando las blancas la capturan, el rayo X de la torre se vuelve real y Txd1 es mate.',
        ),
        arrows: arrows('key', 'd8d1'),
      },
      {
        kind: 'puzzle',
        fen: XRAY,
        text: l('Black to move. Use the queen as a battering ram; the rook behind is the real x-ray.', 'Juegan las negras. Usa la dama como ariete; la torre detrás es el verdadero rayo X.'),
        moves: uci(XRAY, 'Qxd1+ Rxd1 Rxd1#'),
        why: l(
          'Qxd1+ forces the white rook to capture. Then Rxd1 mates because Black’s second rook was x-raying the square all along.',
          'Dxd1+ obliga a la torre blanca a capturar. Después Txd1 da mate porque la segunda torre negra hacía rayo X sobre la casilla todo el tiempo.',
        ),
        arrows: [...arrows('key', 'b3d1'), ...arrows('threat', 'd8d1')],
      },
      {
        kind: 'concept',
        fen: ZWISCHENZUG,
        text: l(
          'A zwischenzug is an in-between move. Rxa4 looks obvious, but then Rxd8 wins Black’s bishop. First Black inserts Bb6+, moving the bishop with check — then the capture is safe.',
          'Un zwischenzug es una jugada intermedia. Txa4 parece obvia, pero entonces Txd8 gana el alfil negro. Primero las negras insertan Ab6+, moviendo el alfil con jaque; después la captura es segura.',
        ),
        arrows: [...arrows('threat', 'd1d8'), ...arrows('key', 'd8b6'), ...arrows('route', 'a8a4')],
        marks: marks('weak', 'd8'),
      },
      {
        kind: 'quiz',
        fen: ZWISCHENZUG,
        text: l('Why is Rxa4 immediately a mistake?', '¿Por qué Txa4 inmediata es un error?'),
        options: [
          l('Rxd8 wins the loose bishop before Black can save it', 'Txd8 gana el alfil suelto antes de que las negras puedan salvarlo'),
          l('The rook is not allowed to capture backward', 'La torre no puede capturar hacia atrás'),
          l('It leaves Black without any pawn moves', 'Deja a las negras sin jugadas de peón'),
        ],
        answer: 0,
        why: l(
          'The obvious capture ignores a loose bishop behind the scenes. Bb6+ rescues it with tempo first; only then does Black collect on a4.',
          'La captura obvia ignora un alfil suelto entre bastidores. Ab6+ lo rescata primero con tempo; solo entonces las negras cobran en a4.',
        ),
        arrows: arrows('threat', 'd1d8'),
      },
      {
        kind: 'puzzle',
        fen: ZWISCHENZUG,
        text: l('Black to move. Before grabbing the bishop, insert the saving check.', 'Juegan las negras. Antes de capturar el alfil, inserta el jaque que salva.'),
        moves: uci(ZWISCHENZUG, 'Bb6+ Kh1 Rxa4'),
        why: l(
          'Bb6+ moves Black’s loose bishop with check. After Kh1, Rxa4 is safe because White no longer has Rxd8. Never recapture on autopilot.',
          'Ab6+ mueve el alfil suelto negro con jaque. Tras Rh1, Txa4 es segura porque las blancas ya no tienen Txd8. Nunca recaptures en piloto automático.',
        ),
        arrows: [...arrows('key', 'd8b6'), ...arrows('threat', 'a8a4')],
      },
    ],
  },
  {
    id: 'tactics-backrank',
    category: 'tactics',
    title: l('Back-rank weakness and luft', 'Debilidad de última fila y luft'),
    intro: l(
      'The back rank is a prison when three pawns lock the king in. Learn to exploit that prison — and to make luft, a small escape square, before it becomes your own problem.',
      'La última fila es una prisión cuando tres peones encierran al rey. Aprende a explotar esa prisión y a hacer luft, una pequeña casilla de escape, antes de que sea tu propio problema.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NO_LUFT,
        text: l(
          'The king behind f2, g2 and h2 looks safe, but those pawns also lock the doors. If a rook lands on the back rank with check, there may be no flight square at all.',
          'El rey detrás de f2, g2 y h2 parece seguro, pero esos peones también cierran las puertas. Si una torre entra en la última fila con jaque, puede no quedar ninguna casilla de huida.',
        ),
        arrows: arrows('threat', 'a8a1'),
        marks: marks('weak', 'f2 g2 h2'),
      },
      {
        kind: 'quiz',
        fen: LUFT,
        text: l('Why does the pawn move h3 matter so much here?', '¿Por qué importa tanto aquí la jugada de peón h3?'),
        options: [
          l('It gives the king h2 as a flight square before the back rank becomes critical', 'Da al rey h2 como casilla de huida antes de que la última fila sea crítica'),
          l('It attacks the rook on a8', 'Ataca a la torre de a8'),
          l('It prepares a kingside pawn storm', 'Prepara una avalancha de peones en el flanco de rey'),
        ],
        answer: 0,
        why: l(
          'Luft means air. One pawn step is slow-looking but tactical: after a back-rank check, the king can step to h2 instead of being mated in his own cage.',
          'Luft significa aire. Un paso de peón parece lento, pero es táctico: tras un jaque en la última fila, el rey puede pasar a h2 en vez de ser mate en su propia jaula.',
        ),
        arrows: arrows('route', 'g1h2'),
        marks: marks('key', 'h2'),
      },
      {
        kind: 'puzzle',
        fen: BACKRANK_PAWN,
        text: l('Black to move. The white back rank is overloaded. Break it open and promote with mate.', 'Juegan las negras. La última fila blanca está sobrecargada. Rómpela y corona con mate.'),
        moves: uci(BACKRANK_PAWN, 'Rd1+ Rxd1 cxd1=Q#'),
        why: l(
          'Rd1+ forces the white rook to leave c1 and capture. Then the c-pawn recaptures on d1, promotes with check, and White’s boxed-in king is mated.',
          'Td1+ obliga a la torre blanca a dejar c1 y capturar. Entonces el peón c recaptura en d1, corona con jaque y el rey blanco encerrado queda mate.',
        ),
        arrows: [...arrows('key', 'd8d1'), ...arrows('threat', 'c2d1')],
        marks: marks('weak', 'g1'),
      },
      {
        kind: 'concept',
        fen: LUFT,
        text: l(
          'Fischer’s defensive questions are practical: can the king escape, can a piece capture the back-rank attacker, and can another piece interpose usefully? If all three answers are no, it is mate.',
          'Las preguntas defensivas de Fischer son prácticas: ¿puede escapar el rey, puede una pieza capturar al atacante de la última fila y puede otra interponerse útilmente? Si las tres respuestas son no, es mate.',
        ),
        arrows: arrows('route', 'g1h2'),
        marks: marks('key', 'h2'),
      },
      {
        kind: 'quiz',
        fen: BACKRANK_QUEEN,
        text: l('Why does Black sacrifice the queen on f1 in this back-rank combination?', '¿Por qué las negras sacrifican la dama en f1 en esta combinación de última fila?'),
        options: [
          l('To strip away the last defender so the rook can mate', 'Para eliminar al último defensor y permitir el mate de la torre'),
          l('To trade queens into a drawn endgame', 'Para cambiar damas y entrar en un final tablas'),
          l('To win the h-pawn next', 'Para ganar el peón h después'),
        ],
        answer: 0,
        why: l(
          'The queen is the crowbar. Each check removes or drags away a back-rank defender until the black rook lands on f1 with mate.',
          'La dama es la palanca. Cada jaque elimina o arrastra a un defensor de la última fila hasta que la torre negra entra en f1 con mate.',
        ),
        arrows: arrows('key', 'f2f1'),
      },
      {
        kind: 'puzzle',
        fen: BACKRANK_QUEEN,
        text: l('Black to move. Use checks to peel away White’s back-rank defenders until the rook can enter.', 'Juegan las negras. Usa jaques para arrancar los defensores blancos hasta que la torre pueda entrar.'),
        moves: uci(BACKRANK_QUEEN, 'Qf2+ Kh1 Qf1+ Qxf1 Rxf1#'),
        why: l(
          'Qf2+ drives the king into the corner, Qf1+ drags White’s queen away, and Rxf1 is mate. The pattern is systematic: remove every useful interposition.',
          'Df2+ lleva al rey a la esquina, Df1+ arrastra a la dama blanca y Txf1 es mate. El patrón es sistemático: elimina toda interposición útil.',
        ),
        arrows: [...arrows('route', 'f6f2 f2f1'), ...arrows('key', 'f8f1')],
        marks: marks('weak', 'h1'),
      },
    ],
  },
  {
    id: 'tactics-mating-net',
    category: 'tactics',
    title: l('Mating nets and combinations', 'Redes de mate y combinaciones'),
    intro: l(
      'A mating net is not one flashy check. It is a cage: cover the exits first, then use forcing moves to close it. Combinations chain small tactical ideas into one finish.',
      'Una red de mate no es un solo jaque vistoso. Es una jaula: cubre primero las salidas y luego usa jugadas forzadas para cerrarla. Las combinaciones encadenan pequeñas ideas tácticas en un final.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NET_ROOK,
        text: l(
          'Before sacrificing, count the king’s exits. White’s knight, queen and rook already cover key squares around h7. A net works only when every escape has an owner.',
          'Antes de sacrificar, cuenta las salidas del rey. El caballo, la dama y la torre blancos ya cubren casillas clave alrededor de h7. Una red funciona solo cuando cada escape tiene dueño.',
        ),
        arrows: [...arrows('route', 'f5g7 f5h6'), ...arrows('threat', 'g3g7')],
        marks: marks('key', 'g7 h6'),
      },
      {
        kind: 'quiz',
        fen: NET_ROOK,
        text: l('Why examine flight squares before sacrificing?', '¿Por qué examinar las casillas de huida antes de sacrificar?'),
        options: [
          l('The sacrifice works only if every escape is covered or forced shut', 'El sacrificio solo funciona si cada escape está cubierto o se cierra por fuerza'),
          l('It makes the combination look prettier', 'Hace que la combinación parezca más bonita'),
          l('Flight squares never matter after a check', 'Las casillas de huida nunca importan tras un jaque'),
        ],
        answer: 0,
        why: l(
          'One uncovered exit refutes the whole attack. Calculate the checks and the king’s answers; if every line ends inside the net, the sacrifice is sound.',
          'Una sola salida descubierta refuta todo el ataque. Calcula los jaques y las respuestas del rey; si todas acaban dentro de la red, el sacrificio es correcto.',
        ),
        marks: marks('key', 'g8 h7'),
      },
      {
        kind: 'puzzle',
        fen: NET_ROOK,
        text: l('White to move. Tear the cover from h7, keep checking, and close the net.', 'Juegan las blancas. Rompe la cubierta de h7, sigue dando jaques y cierra la red.'),
        moves: uci(NET_ROOK, 'Rxg7+ Rxg7 Qh6+ Kg8 Qxg7#'),
        why: l(
          'Rxg7+ removes the defensive cover. After the forced recapture, Qh6+ controls the exits and Qxg7 completes a net built by queen, knight and rook.',
          'Txg7+ elimina la cobertura defensiva. Tras la recaptura forzada, Dh6+ controla las salidas y Dxg7 completa una red construida por dama, caballo y torre.',
        ),
        arrows: [...arrows('key', 'g3g7'), ...arrows('threat', 'e3h6 h6g7')],
      },
      {
        kind: 'concept',
        fen: NET_CLEAR,
        text: l(
          'Combinations chain motifs. White’s queen wants h7, but the knight on e4 blocks her diagonal. Nf6+ is clearance, a sacrifice and a removal of the defender in one move.',
          'Las combinaciones encadenan motivos. La dama blanca quiere h7, pero el caballo de e4 bloquea su diagonal. Cf6+ es despeje, sacrificio y eliminación del defensor en una jugada.',
        ),
        arrows: [...arrows('route', 'e4f6'), ...arrows('route', 'g7f6'), ...arrows('key', 'd3h7')],
        marks: marks('key', 'h7'),
      },
      {
        kind: 'quiz',
        fen: NET_CLEAR,
        text: l('Why start with Nf6+ instead of playing Qh7 at once?', '¿Por qué empezar con Cf6+ en vez de jugar Dh7 de inmediato?'),
        options: [
          l('The knight is blocking the queen and Black’s knight guards the mating square', 'El caballo bloquea a la dama y el caballo negro defiende la casilla de mate'),
          l('Knights must move before queens in every attack', 'Los caballos deben mover antes que las damas en todo ataque'),
          l('It wins a pawn before the attack begins', 'Gana un peón antes de iniciar el ataque'),
        ],
        answer: 0,
        why: l(
          'The first move fixes two problems at once: it clears the queen’s line and removes the defender. That is what makes it a combination, not a one-motif trick.',
          'La primera jugada corrige dos problemas a la vez: despeja la línea de la dama y elimina al defensor. Por eso es una combinación y no un truco de un solo motivo.',
        ),
        arrows: arrows('key', 'e4f6'),
      },
      {
        kind: 'puzzle',
        fen: NET_CLEAR,
        text: l('White to move. Clear the queen’s diagonal with a forcing sacrifice, then mate.', 'Juegan las blancas. Despeja la diagonal de la dama con un sacrificio forzoso y luego da mate.'),
        moves: uci(NET_CLEAR, 'Nf6+ gxf6 Qh7#'),
        why: l(
          'Nf6+ vacates e4 with check and removes the knight guarding h7. When gxf6 opens the king’s shelter, Qh7 is mate.',
          'Cf6+ libera e4 con jaque y elimina al caballo que defendía h7. Cuando gxf6 abre la cobertura del rey, Dh7 es mate.',
        ),
        arrows: [...arrows('key', 'e4f6'), ...arrows('threat', 'd3h7')],
      },
    ],
  },
]
