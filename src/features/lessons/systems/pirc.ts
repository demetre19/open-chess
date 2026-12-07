import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: Jouni Yrjölä & Jussi Tella, An Explosive Chess Opening Repertoire
// for Black (Pirc chapters, including the Austrian Attack with ...c5 and the 1.d4 d6 2.c4 e5 idea).
// All teaching text is original.

export const PIRC_INFO: SystemInfo = {
  id: 'pirc',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Pirc Defence', es: 'Defensa Pirc' },
  tagline: { en: 'Give White the centre — then burn it down', es: 'Cede el centro a las blancas y luego incéndialo' },
}

const PIRC_SETUP = after('e4 d6 d4 Nf6 Nc3 g6')
const AUSTRIAN = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3')
const AUSTRIAN_B5 = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 d5 O-O Bc4')
const AUSTRIAN_LINE = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6')
const AUSTRIAN_H3 = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3')
const H3_BREAK = after('e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3 d5 e5 Ne4 Nxe4 dxe4 Ng5')
const AUSTRIAN_TRAP = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+ Bd7 e5 Ng4 e6 fxe6 Ng5')
const OVERPUSH = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3 Bxf3 Qxf3 O-O e5')
const ENDGAME_TRICK = after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5')
const BH6_TRAP = after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bh6')

export const PIRC: Lesson[] = [
  {
    id: 'pirc-1',
    category: 'systems',
    system: 'pirc',
    level: 1,
    side: 'b',
    title: l('The Pirc dare', 'El desafío de la Pirc'),
    intro: l(
      'The Pirc lets White build a broad centre, then attacks it with piece pressure, …c5 or …e5, and queenside counterplay. Space is only strength if it survives.',
      'La Pirc permite a las blancas construir un centro amplio y luego lo ataca con presión de piezas, …c5 o …e5 y contrajuego en el flanco de dama. El espacio solo es fuerza si sobrevive.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 d6'),
        text: l(
          '…d6 looks modest, but it is a flexible first move. You do not occupy the centre yet; you watch which pawn structure White commits to before choosing your counterattack.',
          '…d6 parece modesta, pero es una primera jugada flexible. Aún no ocupas el centro; observas qué estructura de peones eligen las blancas antes de escoger tu contraataque.',
        ),
        arrows: arrows('key', 'd7d6'),
        marks: [marks('key', 'e5')[0], marks('key', 'c5')[0]],
      },
      {
        kind: 'concept',
        fen: PIRC_SETUP,
        text: l(
          '…Nf6 attacks e4 and usually forces Nc3. That is a small victory: the knight blocks White’s c-pawn, so the most suffocating King’s Indian structures are off the board. Then …g6 completes the dark-square net.',
          '…Cf6 ataca e4 y normalmente fuerza Cc3. Es una pequeña victoria: el caballo bloquea el peón c blanco, así que las estructuras más sofocantes de la India de Rey desaparecen. Luego …g6 completa la red de casillas negras.',
        ),
        arrows: [...arrows('threat', 'f6e4'), ...arrows('route', 'f8g7')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4'),
        text: l('Why does this repertoire choose 2…Nf6 before …g6?', '¿Por qué este repertorio elige 2…Cf6 antes de …g6?'),
        options: [
          l('It attacks e4 and lures Nc3, blocking White’s c-pawn', 'Ataca e4 y provoca Cc3, bloqueando el peón c blanco'),
          l('It prepares to castle next move', 'Prepara enrocar en la siguiente jugada'),
          l('It wins the e4 pawn immediately', 'Gana el peón de e4 de inmediato'),
        ],
        answer: 0,
        why: l(
          'The move order matters. After …Nf6 White must defend e4, and Nc3 blocks c2-c4. A quick …g6 without …Nf6 can allow c4, when White chooses a completely different space advantage.',
          'El orden importa. Tras …Cf6 las blancas deben defender e4, y Cc3 bloquea c2-c4. Un …g6 rápido sin …Cf6 puede permitir c4, cuando las blancas eligen una ventaja de espacio completamente distinta.',
        ),
        arrows: arrows('key', 'g8f6'),
      },
      {
        kind: 'concept',
        fen: AUSTRIAN,
        text: l(
          'This is the Austrian Attack: White’s most dangerous answer. pawns on e4, d4 and f4 want e4-e5, a kingside avalanche and a cramp. You must hit the chain now, not after castling.',
          'Este es el Ataque Austriaco: la respuesta más peligrosa de las blancas. Los peones e4, d4 y f4 quieren e4-e5, una avalancha en el flanco de rey y ahogarte. Debes golpear la cadena ahora, no después de enrocar.',
        ),
        arrows: [...arrows('threat', 'e4e5 f4f5'), ...arrows('plan', 'c7c5')],
        marks: [marks('key', 'd4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5'),
        text: l(
          'Yrjölä and Tella choose 5…c5. It attacks the base of the Austrian centre while White’s king is still central. The line is narrow, forcing and easier to control than the main …O-O jungle.',
          'Yrjölä y Tella eligen 5…c5. Ataca la base del centro austriaco mientras el rey blanco sigue en el centro. La línea es estrecha, forzada y más controlable que la selva principal de …O-O.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4 g7d4')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_B5,
        text: l('White put the bishop on c4 as if Black had no punch left. Detonate the centre.', 'Las blancas pusieron el alfil en c4 como si a las negras no les quedara golpe. Detona el centro.'),
        moves: uci(AUSTRIAN_B5, 'b5 Bxb5 Nxe4 Nxe4 Qa5+ Nc3 Bxc3+ bxc3 Qxb5'),
        why: l(
          '…b5! is the Austrian trick. …Nxe4 destroys the central pawn, …Qa5+ attacks b5 with check, and …Bxc3+ followed by …Qxb5 completes the liquidation. Material is level, but White’s broad centre is gone.',
          '¡…b5! es el truco austriaco. …Cxe4 destruye el peón central, …Da5+ ataca b5 con jaque, y …Axc3+ seguido de …Dxb5 completa la liquidación. El material queda igualado, pero el amplio centro blanco ha desaparecido.',
        ),
        arrows: [...arrows('key', 'b7b5 f6e4 d8a5'), ...arrows('threat', 'a5b5')],
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5'),
        text: l(
          'Against quiet classical play, …Bg4 and …Nc6 pressure d4; then …e5 is the central counter. You are never trying to hold the centre forever — you are choosing the moment to break it.',
          'Contra el juego clásico tranquilo, …Ag4 y …Cc6 presionan d4; luego …e5 es el contragolpe central. Nunca intentas aguantar el centro eternamente: eliges el momento de romperlo.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('threat', 'g4f3 c6d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5'),
        text: l(
          'When White plays Be3 and Qd2, the c8 bishop can wait. …c6 and …b5 prepare …b4, hitting the knight on c3, and start queenside counterplay before White’s Bh6 exchange plan even begins.',
          'Cuando las blancas juegan Ae3 y Dd2, el alfil de c8 puede esperar. …c6 y …b5 preparan …b4, golpeando al caballo de c3, e inician el contrajuego antes de que empiece el plan de cambio con Ah6.',
        ),
        arrows: [...arrows('plan', 'c7c6 b7b5 b5b4'), ...arrows('threat', 'h6h7')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: PIRC_SETUP,
        text: l('What is the Pirc’s central bargain?', '¿Cuál es el trato central de la Pirc?'),
        options: [
          l('Black gives White space temporarily, then attacks the centre as a target', 'Las negras ceden espacio temporalmente y luego atacan el centro como objetivo'),
          l('Black is simply passive and hopes to survive', 'Las negras son simplemente pasivas y esperan sobrevivir'),
          l('Black always wins the e4 pawn by force', 'Las negras siempre ganan el peón e4 por fuerza'),
        ],
        answer: 0,
        why: l(
          'The Pirc is a counterpunching opening. If White keeps the broad centre healthy, White is better; your whole job is to make that centre move, loosen and become a target before it crushes you.',
          'La Pirc es una apertura de contragolpe. Si las blancas mantienen sano su centro amplio, son mejores; tu trabajo es obligarlo a moverse, aflojarlo y convertirlo en objetivo antes de que te aplaste.',
        ),
        marks: [marks('key', 'd4')[0], marks('key', 'e4')[0]],
      },
    ],
  },
  {
    id: 'pirc-2',
    category: 'systems',
    system: 'pirc',
    level: 2,
    side: 'b',
    title: l('Counterplay blueprints', 'Planos de contrajuego'),
    intro: l(
      'Learn the three engines of the Pirc: the …c5 Austrian counterstrike, the flexible …e5 break, and the …c6/…b5 queenside expansion.',
      'Aprende los tres motores de la Pirc: el contragolpe …c5 contra la Austriaca, la ruptura flexible …e5 y la expansión …c6/…b5 en el flanco de dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: AUSTRIAN_LINE,
        text: l(
          'After dxc5, do not panic about the pawn. …Qa5 attacks and recovers it, then …Bg4 and …Nc6 pile onto d4. Black’s pieces become active while White still has the big centre to defend.',
          'Tras dxc5, no entres en pánico por el peón. …Da5 lo ataca y lo recupera; luego …Ag4 y …Cc6 cargan contra d4. Las piezas negras se activan mientras las blancas aún deben defender su gran centro.',
        ),
        arrows: [...arrows('route', 'd8a5 a5c5'), ...arrows('threat', 'g4f3 c6d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_H3,
        text: l('White asks your bishop a question. Give the answer that keeps the dark squares alive.', 'Las blancas hacen una pregunta a tu alfil. Da la respuesta que mantiene vivas las casillas negras.'),
        moves: uci(AUSTRIAN_H3, 'Bxf3 Rxf3 O-O'),
        why: l(
          '…Bxf3! is not giving up the “good” bishop for nothing. It removes a defender of d4 and e5 before g4 traps it, then Black castles with pressure intact. The Pirc is about control, not piece worship.',
          '¡…Axf3! no regala el “buen” alfil sin motivo. Elimina un defensor de d4 y e5 antes de que g4 lo encierre, y luego las negras enrocan con presión intacta. La Pirc trata de control, no de adorar piezas.',
        ),
        arrows: [...arrows('key', 'g4f3'), ...arrows('plan', 'e8g8')],
        marks: [marks('key', 'd4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: AUSTRIAN_H3,
        text: l('Why can Black happily trade the bishop on f3 here?', '¿Por qué pueden las negras cambiar felizmente el alfil en f3 aquí?'),
        options: [
          l('The knight was a key defender of the centre, and the bishop had no good retreat', 'El caballo era un defensor clave del centro y el alfil no tenía buena retirada'),
          l('Bishops are always worse than knights', 'Los alfiles siempre son peores que los caballos'),
          l('It prevents White from ever castling', 'Impide que las blancas enroquen alguna vez'),
        ],
        answer: 0,
        why: l(
          'The bishop is not bad, but it is vulnerable to g4 and less important than the knight holding White’s centre together. Trade the piece White needs, not the piece you are emotionally attached to.',
          'El alfil no es malo, pero es vulnerable a g4 y menos importante que el caballo que sostiene el centro blanco. Cambia la pieza que las blancas necesitan, no la pieza a la que te encariñas.',
        ),
        arrows: arrows('key', 'g4f3'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 e5 Nfd7'),
        text: l(
          'If White lunges e5, the knight steps back without shame. The advanced pawn becomes a hook: …c5 attacks d4, and …dxe5 or …f6 can make the whole Austrian chain disappear.',
          'Si las blancas se lanzan con e5, el caballo retrocede sin vergüenza. El peón avanzado se convierte en gancho: …c5 ataca d4, y …dxe5 o …f6 puede hacer desaparecer toda la cadena austriaca.',
        ),
        arrows: [...arrows('route', 'f6d7'), ...arrows('plan', 'c5d4 d6e5 f7f6')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: H3_BREAK,
        text: l('White chased the knight and advanced everything. Find the counterpunch that keeps Black alive.', 'Las blancas expulsaron al caballo y avanzaron todo. Encuentra el contragolpe que mantiene vivas a las negras.'),
        moves: uci(H3_BREAK, 'c5'),
        why: l(
          '…c5! attacks d4 before White consolidates e5. Passive moves leave the e4 pawn and White’s space untouched; this strike turns White’s centre into the battlefield instead.',
          '¡…c5! ataca d4 antes de que las blancas consoliden e5. Las jugadas pasivas dejan intactos el peón e4 y el espacio blanco; este golpe convierte el centro blanco en el campo de batalla.',
        ),
        arrows: [...arrows('key', 'c6c5'), ...arrows('threat', 'c5d4')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bd3 Bg4'),
        text: l(
          'The …c6/…b5 plan is not random flank pushing. It threatens …b4, challenging the c3 knight, gains room for …Nbd7 and …Qc7, and asks White whether the centre or the queenside is the real target.',
          'El plan …c6/…b5 no es un avance lateral al azar. Amenaza …b4, desafiando al caballo de c3, da espacio para …Cbd7 y …Dc7, y pregunta si el verdadero objetivo es el centro o el flanco de dama.',
        ),
        arrows: [...arrows('plan', 'b5b4 b8d7 d8c7'), ...arrows('route', 'c8g4')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2'),
        text: l('Why is …b5 timely in this position?', '¿Por qué es oportuna …b5 en esta posición?'),
        options: [
          l('It threatens …b4, driving away the defender of e4 before White is coordinated', 'Amenaza …b4, expulsando al defensor de e4 antes de que las blancas estén coordinadas'),
          l('It is mate in four', 'Es mate en cuatro'),
          l('It is good because flank pawns never create weaknesses', 'Es buena porque los peones de flanco nunca crean debilidades'),
        ],
        answer: 0,
        why: l(
          '…b5 threatens b4, driving the c3 knight away from e4’s defence. The move works because Black remains flexible: the king is uncommitted and the dark-squared bishop can still choose its post.',
          '…b5 amenaza b4, alejando al caballo de c3 de la defensa de e4. Funciona porque las negras siguen flexibles: el rey no está comprometido y el alfil de casillas negras aún puede elegir su puesto.',
        ),
        arrows: arrows('plan', 'b7b5 b5b4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5 d5 Ne7'),
        text: l(
          'When White closes with d5, the game changes shape. Now …c6, …f5 or queenside …b5 counterplay matter more than the pawn itself. A closed centre gives you time to regroup.',
          'Cuando las blancas cierran con d5, la partida cambia de forma. Ahora importan más …c6, …f5 o el contrajuego con …b5 que el peón mismo. Un centro cerrado te da tiempo para reagruparte.',
        ),
        arrows: [...arrows('route', 'c6e7'), ...arrows('plan', 'c7c6 f7f5 b7b5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d6 c4 e5'),
        text: l(
          'The same 1…d6 brain works after 1.d4. If White claims the centre with c4 and d4, …e5 is the direct question. You may transpose to independent English-type play instead of passive defence.',
          'El mismo cerebro de 1…d6 funciona tras 1.d4. Si las blancas reclaman el centro con c4 y d4, …e5 es la pregunta directa. Puedes transponer a juego independiente tipo Inglesa en vez de una defensa pasiva.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('threat', 'e5d4')],
        marks: marks('key', 'd4'),
      },
    ],
  },
  {
    id: 'pirc-3',
    category: 'systems',
    system: 'pirc',
    level: 3,
    side: 'b',
    title: l('Burn the big center', 'Incendia el gran centro'),
    intro: l(
      'Pirc tactics punish greed and overextension. Learn to retreat in time, strike the base, and grab the material White leaves behind.',
      'Las tácticas de la Pirc castigan la codicia y la sobreextensión. Aprende a retirarte a tiempo, golpear la base y capturar el material que las blancas dejan atrás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5 Nfd7 Nf3 c5'),
        text: l(
          'The Austrian centre looks terrifying, but every advanced pawn is also a hook. Once Black lands …c5, White must calculate every capture; “more space” has become “more targets.”',
          'El centro austriaco parece aterrador, pero cada peón avanzado también es un gancho. Cuando las negras logran …c5, las blancas deben calcular cada captura; “más espacio” se convirtió en “más objetivos”.',
        ),
        arrows: [...arrows('threat', 'c5d4 d6e5'), ...arrows('route', 'f6d7')],
        marks: [marks('weak', 'd4')[0], marks('weak', 'e5')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5'),
        text: l('White pushes before development. Save the knight, then hit the pawn chain immediately.', 'Las blancas avanzan antes de desarrollar. Salva el caballo y golpea la cadena de inmediato.'),
        moves: uci(after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5'), 'Nfd7 Nf3 c5'),
        why: l(
          '…Nfd7! is a retreat with a purpose. …c5! follows at once because the e5 pawn is only strong while d4 is protected. Never let White’s avalanche become permanent.',
          '¡…Cfd7! es una retirada con propósito. ¡…c5! llega de inmediato porque el peón e5 solo es fuerte mientras d4 esté protegido. Nunca permitas que la avalancha blanca se vuelva permanente.',
        ),
        arrows: [...arrows('route', 'f6d7'), ...arrows('plan', 'c7c5')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_TRAP,
        text: l('White’s pieces are swarming, but the bishop on b5 is loose. Start a forcing sequence.', 'Las piezas blancas pululan, pero el alfil de b5 está suelto. Inicia una secuencia forzada.'),
        moves: uci(AUSTRIAN_TRAP, 'Bxb5 Nxb5 Qa5+ c3 Qxb5'),
        why: l(
          '…Bxb5! lures the knight onto b5, where …Qa5+ attacks it with check. After c3, …Qxb5 collects the piece. Black still must respect White’s knights, but the first point is material.',
          '¡…Axb5! atrae al caballo a b5, donde …Da5+ lo ataca con jaque. Tras c3, …Dxb5 cobra la pieza. Las negras aún deben respetar los caballos blancos, pero el primer punto es material.',
        ),
        arrows: [...arrows('key', 'd7b5 d8a5 a5b5'), ...arrows('threat', 'g4e5')],
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: OVERPUSH,
        text: l('White has just pushed e5 one move too late. Remove the chain and collect what falls.', 'Las blancas acaban de avanzar e5 una jugada demasiado tarde. Elimina la cadena y cobra lo que cae.'),
        moves: uci(OVERPUSH, 'dxe5 fxe5 Qxe5'),
        why: l(
          '…dxe5! first removes the advanced pawn. After fxe5, the queen picks up the loose pawn on e5. White pushed the centre without enough defenders — the Austrian avalanche evaporates.',
          '¡…dxe5! primero elimina el peón avanzado. Tras fxe5, la dama recoge el peón suelto de e5. Las blancas empujaron el centro sin suficientes defensores: la avalancha austriaca se evapora.',
        ),
        arrows: [...arrows('key', 'd6e5 a5e5'), ...arrows('threat', 'e5e4')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
        text: l(
          'Sometimes the …e5 break liquidates everything. Do not measure the position by pawn structure alone: Black’s rook, bishop and knight activity can fully compensate a slightly loose formation.',
          'A veces la ruptura …e5 lo liquida todo. No midas la posición solo por la estructura: la actividad de torre, alfil y caballo negros puede compensar por completo una formación algo suelta.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('plan', 'd8d2 g7b2')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: ENDGAME_TRICK,
        text: l('White just grabbed on e5 in the queenless middlegame. Use the pinwheel capture.', 'Las blancas acaban de capturar en e5 en el medio juego sin damas. Usa la captura giratoria.'),
        moves: uci(ENDGAME_TRICK, 'Nxe4 Nxe4 Bxe5'),
        why: l(
          '…Nxe4! takes the centre pawn. If White recaptures the knight, …Bxe5 wins the knight on e5. The sequence trades knight for knight but leaves Black a clean pawn ahead.',
          '¡…Cxe4! toma el peón central. Si las blancas recapturan el caballo, …Axe5 gana el caballo de e5. La secuencia cambia caballo por caballo pero deja a las negras con un peón limpio de más.',
        ),
        arrows: [...arrows('key', 'f6e4 g7e5'), ...arrows('threat', 'e5d6')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: BH6_TRAP,
        text: l('White rushed Bh6 before securing the c3 knight. Drive it away, then take what it guarded.', 'Las blancas apuraron Ah6 antes de asegurar el caballo de c3. Expúlsalo y toma lo que defendía.'),
        moves: uci(BH6_TRAP, 'b4 Nd1 Nxe4'),
        why: l(
          '…b4! hits the only defender of e4. After Nd1, …Nxe4 wins the pawn because the knight that guarded it has been driven away. The queenside push was tactical, not merely positional.',
          '¡…b4! golpea al único defensor de e4. Tras Cd1, …Cxe4 gana el peón porque el caballo que lo defendía fue expulsado. El avance de flanco de dama era táctico, no solo posicional.',
        ),
        arrows: [...arrows('key', 'b5b4 f6e4'), ...arrows('route', 'c3d1')],
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
        text: l('White can now exchange queens. Why is Black not automatically worse?', 'Las blancas ahora pueden cambiar damas. ¿Por qué las negras no están automáticamente peor?'),
        options: [
          l('A rook can recapture, and Black’s active pieces matter more than the loosened structure', 'Una torre puede recapturar, y las piezas activas negras importan más que la estructura suelta'),
          l('Black is already checkmating White', 'Las negras ya están dando mate a las blancas'),
          l('Queen trades always favour the second player', 'Los cambios de damas siempre favorecen a las negras'),
        ],
        answer: 0,
        why: l(
          'After Qxd8, Black can recapture with a rook and keep playing actively. The real danger is not the queen exchange itself but grabbing material lazily — as the …Nxe4/…Bxe5 trick shows.',
          'Tras Dxd8, las negras pueden recapturar con una torre y seguir jugando activamente. El verdadero peligro no es el cambio de damas, sino capturar material con pereza, como muestra el truco …Cxe4/…Axe5.',
        ),
        arrows: arrows('key', 'f8d8'),
      },
    ],
  },
]
