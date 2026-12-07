import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Slav Defense in 10 minutes" (transcript
// slav__cs54KXnGc-0), Levy Rozman "How to Win at Chess" volumes 1–2, and
// "Chess Openings for Beginners". All teaching text is original.

const SLAV_START = after('d4 d5 c4 c6')
const SLAV_MAIN = after('d4 d5 c4 c6 Nf3 Nf6 Nc3')
const SLAV_QUIET = after('d4 d5 c4 c6 Nf3 Nf6 e3')
const SLAV_QUIET_BF5 = after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5')
const SLAV_QB3 = after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3')
const SLAV_EXCHANGE = after('d4 d5 c4 c6 cxd5 cxd5')
const SLAV_OPEN = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4')
const GELLER = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4')
const A4_REPLY = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4')
const A4_MODEL = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4')
const B4_POSITION = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4')
const EXCHANGE_QB3 = after('d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3')
const NB1_POSITION = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1')
const GREEDY_BXC4 = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1 Ba6 Bxc4')
const CENTRAL_COMBO = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4')

export const SLAV_INFO: SystemInfo = {
  id: 'slav',
  side: 'b',
  family: 'vs-d4',
  name: { en: 'Slav Defence', es: 'Defensa Eslava' },
  tagline: {
    en: 'Hold d5, free the bishop — then counterpunch',
    es: 'Sostén d5, libera el alfil y contraataca',
  },
}

export const SLAV: Lesson[] = [
  {
    id: 'slav-1',
    category: 'systems',
    system: 'slav',
    level: 1,
    side: 'b',
    title: l('Slav: hold the centre', 'Eslava: sostén el centro'),
    intro: l(
      'The Slav is the Caro-Kann’s sister against 1.d4: …c6 supports …d5 without locking in the light bishop. Learn the setup, its freedom, and its one loose pawn.',
      'La Eslava es la hermana de la Caro-Kann contra 1.d4: …c6 sostiene …d5 sin encerrar al alfil claro. Aprende la estructura, su libertad y su único peón flojo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SLAV_START,
        text: l(
          'White’s c4 attacks your d5 pawn. …c6 answers with a bodyguard: if cxd5 comes, you recapture with a pawn and keep a central strongpoint instead of drifting backwards.',
          'El c4 blanco ataca tu peón de d5. …c6 responde con un guardaespaldas: si viene cxd5, recapturas con un peón y conservas un punto fuerte central en vez de retroceder.',
        ),
        arrows: [...arrows('threat', 'c4d5'), ...arrows('key', 'c6d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: SLAV_START,
        text: l('Why is …c6 usually the Slav player’s choice rather than …e6?', '¿Por qué …c6 suele ser la elección de la Eslava en lugar de …e6?'),
        options: [
          l('It defends d5 while keeping the c8 bishop outside the pawn chain', 'Defiende d5 manteniendo al alfil de c8 fuera de la cadena'),
          l('It attacks the c4 pawn immediately', 'Ataca el peón de c4 de inmediato'),
          l('It prevents White from developing knights', 'Impide que las blancas desarrollen caballos'),
        ],
        answer: 0,
        why: l(
          '…c6 and …e6 both defend d5, but …e6 walls in the light-squared bishop. The Slav’s whole luxury is to develop that bishop actively first. The cost: …c6 uses the b8 knight’s natural square and does not develop a piece.',
          '…c6 y …e6 defienden d5, pero …e6 encierra al alfil de casillas claras. Todo el lujo de la Eslava es desarrollar primero ese alfil con actividad. El coste: …c6 ocupa la casilla natural del caballo de b8 y no desarrolla una pieza.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'e7e6')],
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'concept',
        fen: SLAV_MAIN,
        text: l(
          'The main crossroads. Black can hold with …e6, take with …dxc4, prepare …b5 with …a6, or fianchetto with …g6. This path focuses on the two most system-like ideas: active bishop and well-timed capture.',
          'La encrucijada principal. Las negras pueden sostener con …e6, capturar con …dxc4, preparar …b5 con …a6 o fianchettar con …g6. Esta ruta se centra en las dos ideas más sistemáticas: alfil activo y captura en el momento justo.',
        ),
        arrows: arrows('plan', 'd5c4 e7e6 a7a6'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: SLAV_QUIET_BF5,
        text: l(
          'When White chooses quiet e3, use the free move for …Bf5. After that the bishop lives outside your chain, so …e6 becomes solid development instead of a life sentence.',
          'Cuando las blancas eligen la tranquila e3, usa la jugada libre para …Af5. Después el alfil vive fuera de tu cadena, así que …e6 se convierte en desarrollo sólido y no en una condena perpetua.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'e7e6')],
        marks: marks('key', 'f5'),
      },
      {
        kind: 'puzzle',
        fen: SLAV_QUIET,
        text: l('White has just played the quiet e3. Take the bishop outside before you close the chain.', 'Las blancas acaban de jugar la tranquila e3. Saca el alfil antes de cerrar la cadena.'),
        moves: uci(SLAV_QUIET, 'Bf5'),
        why: l(
          '…Bf5! is the Slav move in its purest form. Because …e6 has not been played, the bishop reaches an active post; only then do you lock the structure with …e6.',
          '¡…Af5! es la jugada eslava en estado puro. Como …e6 aún no se ha jugado, el alfil llega a un puesto activo; solo después cierras la estructura con …e6.',
        ),
        arrows: arrows('key', 'c8f5'),
        marks: marks('key', 'f5'),
      },
      {
        kind: 'concept',
        fen: SLAV_QB3,
        text: l(
          'The bishop’s freedom has a price: it no longer guards b7. White’s queen on b3 hits that pawn while c4 presses d5. This is the Slav player’s alarm bell, not a reason to panic.',
          'La libertad del alfil tiene un precio: ya no defiende b7. La dama blanca en b3 golpea ese peón mientras c4 presiona d5. Esta es la alarma del jugador de la Eslava, no un motivo de pánico.',
        ),
        arrows: [...arrows('threat', 'b3b7'), ...arrows('key', 'c4d5')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'quiz',
        fen: SLAV_QB3,
        text: l('White asks a double question with Qb3. What is the cleanest answer?', 'Las blancas plantean una doble pregunta con Db3. ¿Cuál es la respuesta más limpia?'),
        options: [
          l('Qb6 — meet the queen and defend b7', 'Qb6 — enfrentar a la dama y defender b7'),
          l('Nbd7 — develop while leaving b7 loose', 'Nbd7 — desarrollar dejando b7 flojo'),
          l('e6 — close the position and ignore the queen', 'e6 — cerrar la posición e ignorar a la dama'),
        ],
        answer: 0,
        why: l(
          '…Qb6! defends b7, contests White’s queen and keeps the central tension. Passive developing moves can lose b7 or concede the initiative. Sometimes the best defence is to challenge the attacker head-on.',
          '¡…Db6! defiende b7, enfrenta a la dama blanca y mantiene la tensión central. Las jugadas pasivas de desarrollo pueden perder b7 o ceder la iniciativa. A veces la mejor defensa es desafiar de frente al atacante.',
        ),
        arrows: arrows('key', 'd8b6'),
        marks: marks('key', 'b6'),
      },
      {
        kind: 'concept',
        fen: SLAV_EXCHANGE,
        text: l(
          'If White exchanges early, do not call it boring and fall asleep. The symmetry hides a race: active knights, bishops outside the chains, and pressure on b2 and b7 decide who gets the initiative.',
          'Si las blancas cambian pronto, no lo llames aburrido ni te duermas. La simetría esconde una carrera: caballos activos, alfiles fuera de las cadenas y presión sobre b2 y b7 deciden quién toma la iniciativa.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('threat', 'd8b6')],
        marks: marks('weak', 'b2 b7'),
      },
    ],
  },
  {
    id: 'slav-2',
    category: 'systems',
    system: 'slav',
    level: 2,
    side: 'b',
    title: l('Slav pawn-break plans', 'Planes de ruptura Eslava'),
    intro: l(
      'The Open Slav is not greed: …dxc4 is a timed release of tension. Learn when …b5 is a real resource, why a4 is White’s answer, and how to develop without losing the thread.',
      'La Eslava Abierta no es avaricia: …dxc4 es una liberación medida de la tensión. Aprende cuándo …b5 es un recurso real, por qué a4 es la respuesta blanca y cómo desarrollarte sin perder el hilo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SLAV_OPEN,
        text: l(
          '…dxc4 does not “win a pawn” yet. It releases the central tension, makes White spend time recovering the pawn, and gives Black a queenside majority to use after development catches up.',
          '…dxc4 todavía no “gana un peón”. Libera la tensión central, obliga a las blancas a gastar tiempo recuperándolo y da a las negras una mayoría de dama para usar cuando terminen el desarrollo.',
        ),
        arrows: arrows('key', 'd5c4'),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        fen: GELLER,
        text: l(
          'The Geller thrust e4 is White’s dream: a broad centre plus easy recovery of the c4 pawn. The antidote is immediate queenside resistance — Black must not admire White’s centre for even one move.',
          'El avance Geller e4 es el sueño blanco: centro amplio y recuperación fácil del peón de c4. El antídoto es resistencia inmediata en el ala de dama: las negras no deben admirar ese centro ni una jugada.',
        ),
        arrows: [...arrows('threat', 'e4e5'), ...arrows('plan', 'b7b5')],
        marks: marks('key', 'b5 c4'),
      },
      {
        kind: 'puzzle',
        fen: GELLER,
        text: l('White has just seized the centre with e4. Use the c4 pawn as a battering ram’s shield.', 'Las blancas acaban de tomar el centro con e4. Usa el peón de c4 como escudo de tu ariete.'),
        moves: uci(GELLER, 'b5'),
        why: l(
          '…b5! supports c4 and forces White to calculate every advance. e5 can be met by …Nd5, when Black’s queenside mass and central knight compensate for White’s space.',
          '¡…b5! sostiene c4 y obliga a las blancas a calcular cada avance. e5 puede responderse con …Cd5, cuando la masa de dama negra y el caballo central compensan el espacio blanco.',
        ),
        arrows: [...arrows('key', 'b7b5'), ...arrows('route', 'f6d5')],
        marks: marks('key', 'c4 d5'),
      },
      {
        kind: 'quiz',
        fen: A4_REPLY,
        text: l('White answers …dxc4 with a4. What is the move designed to stop?', 'Las blancas responden a …dxc4 con a4. ¿Qué intenta impedir esa jugada?'),
        options: [
          l('…b5, the pawn move that would protect c4', '…b5, el avance que protegería c4'),
          l('…Bf5, because the bishop no longer has a path', '…Af5, porque el alfil ya no tiene camino'),
          l('Castling, by controlling the eighth rank', 'El enroque, controlando la octava fila'),
        ],
        answer: 0,
        why: l(
          'a4 controls b5 and prepares to challenge it. Black can still develop normally, but should usually treat c4 as temporary: forcing White to spend time is already a success.',
          'a4 controla b5 y prepara atacarlo. Las negras aún pueden desarrollarse normalmente, pero normalmente deben tratar c4 como temporal: obligar a las blancas a gastar tiempo ya es un éxito.',
        ),
        arrows: arrows('threat', 'a4b5'),
        marks: marks('key', 'b5 c4'),
      },
      {
        kind: 'concept',
        fen: A4_MODEL,
        text: l(
          'The correct a4 script: bishop out first, then …e6, and when White recaptures you have not lost anything. Develop …Bb4 or …Nbd7, castle, and use the half-open queenside files later.',
          'El guion correcto contra a4: primero sale el alfil, luego …e6, y cuando las blancas recapturan no has perdido nada. Desarrolla …Ab4 o …Cbd7, enrócate y usa después las columnas semiabiertas del ala de dama.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'f8b4 b8d7')],
        marks: marks('key', 'f5 c4'),
      },
      {
        kind: 'quiz',
        fen: A4_MODEL,
        text: l('In the Open Slav, what is the real achievement of …dxc4?', 'En la Eslava Abierta, ¿cuál es el verdadero logro de …dxc4?'),
        options: [
          l('Making White spend time recovering the pawn while Black develops actively', 'Hacer que las blancas gasten tiempo recuperándolo mientras las negras se desarrollan activas'),
          l('Keeping the extra pawn forever at any cost', 'Conservar el peón extra para siempre a cualquier coste'),
          l('Preventing White from ever playing e4', 'Impedir que las blancas jueguen e4 alguna vez'),
        ],
        answer: 0,
        why: l(
          'Greedy pawn-holding hands White a crushing centre. The strong Slav player uses …dxc4 as a timing weapon: White loses tempi, Black gets the bishop out, castles, then fights for the centre again.',
          'Conservar el peón por avaricia regala a las blancas un centro aplastante. La Eslava fuerte usa …dxc4 como arma de tiempo: las blancas pierden tiempos, las negras sacan el alfil, enrocan y vuelven a luchar por el centro.',
        ),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: B4_POSITION,
        text: l('White attacks your b5 pawn with a4. Push the chain forward and drive the knight away.', 'Las blancas atacan tu peón de b5 con a4. Empuja la cadena hacia adelante y expulsa al caballo.'),
        moves: uci(B4_POSITION, 'b4'),
        why: l(
          '…b4! is the resource that turns defence into counterplay. White’s knight must retreat, Black gains queenside space, and …Ba6 can next protect the c4 pawn from afar.',
          '¡…b4! es el recurso que convierte defensa en contrajuego. El caballo blanco debe retroceder, las negras ganan espacio en el ala de dama y …Aa6 puede proteger después el peón de c4 desde lejos.',
        ),
        arrows: [...arrows('key', 'b5b4'), ...arrows('route', 'c3b1')],
        marks: marks('key', 'b4 c4'),
      },
    ],
  },
  {
    id: 'slav-3',
    category: 'systems',
    system: 'slav',
    level: 3,
    side: 'b',
    title: l('Slav traps and tactics', 'Trampas y táctica Eslava'),
    intro: l(
      'Slav tactics grow from loose queensides and overextended centres. Learn the knight jump that hunts White’s queen, the quiet bishop resource, and the central sacrifice that rips open e4.',
      'La táctica eslava nace de flancos de dama flojos y centros sobreextendidos. Aprende el salto de caballo que caza la dama blanca, el discreto recurso del alfil y el sacrificio central que rompe e4.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: EXCHANGE_QB3,
        text: l(
          'In the Exchange Slav, Qb3 looks annoying because b7 is soft. But the queen has stepped onto the c-file knight’s hunting ground. Meet early queen raids actively; do not defend passively forever.',
          'En la Eslava de Cambio, Db3 parece molesta porque b7 está blando. Pero la dama entró en el territorio de caza del caballo de c6. Responde activamente a las salidas tempranas de dama; no defiendas pasivamente siempre.',
        ),
        arrows: [...arrows('threat', 'b3b7'), ...arrows('key', 'c6a5')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'puzzle',
        fen: EXCHANGE_QB3,
        text: l('White’s queen is eyeing b7. Jump at the queen before the pressure even starts.', 'La dama blanca mira b7. Salta sobre ella antes de que empiece la presión.'),
        moves: uci(EXCHANGE_QB3, 'Na5'),
        why: l(
          '…Na5! attacks the queen and eyes c4. White must spend a move rescuing the queen, and the pressure on b7 disappears before it becomes real.',
          '¡…Ca5! ataca a la dama y apunta a c4. Las blancas deben gastar una jugada en rescatarla, y la presión sobre b7 desaparece antes de volverse real.',
        ),
        arrows: arrows('key', 'c6a5'),
        marks: marks('key', 'a5 c4'),
      },
      {
        kind: 'concept',
        fen: NB1_POSITION,
        text: l(
          'White has driven the knight all the way home, yet c4 still looks doomed because the bishop on f1 can take it. The hidden resource is distant protection: a bishop can guard the pawn without touching it.',
          'Las blancas han obligado al caballo a volver a casa, pero c4 parece condenado porque el alfil de f1 puede tomarlo. El recurso oculto es la protección a distancia: un alfil puede defender el peón sin tocarlo.',
        ),
        arrows: [...arrows('route', 'c8a6'), ...arrows('threat', 'f1c4')],
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: NB1_POSITION,
        text: l('Protect your advanced pawn with a quiet bishop move.', 'Protege tu peón avanzado con una jugada tranquila de alfil.'),
        moves: uci(NB1_POSITION, 'Ba6'),
        why: l(
          '…Ba6! guards c4 along the long diagonal. Now Bxc4 simply loses the bishop to …Bxc4, so White must spend even more time untangling.',
          '¡…Aa6! defiende c4 en la gran diagonal. Ahora Axc4 simplemente pierde el alfil tras …Axc4, así que las blancas deben gastar aún más tiempo en desenredarse.',
        ),
        arrows: arrows('key', 'c8a6 a6c4'),
        marks: marks('key', 'a6 c4'),
      },
      {
        kind: 'puzzle',
        fen: GREEDY_BXC4,
        text: l('White grabbed c4 anyway. Show why your distant guard mattered.', 'Las blancas capturaron c4 de todos modos. Muestra por qué importaba tu guardia a distancia.'),
        moves: uci(GREEDY_BXC4, 'Bxc4'),
        why: l(
          '…Bxc4 wins the bishop. The pawn was never really loose: it was bait on a long diagonal. This is how the Open Slav punishes opponents who grab first and calculate later.',
          '…Axc4 gana el alfil. El peón nunca estuvo realmente indefenso: era cebo en una gran diagonal. Así castiga la Eslava Abierta a quienes capturan primero y calculan después.',
        ),
        arrows: arrows('key', 'a6c4'),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_COMBO,
        text: l('White has grabbed a broad centre with e4 while the king is still in the centre. Use the tactical sequence that tears it open.', 'Las blancas han formado un centro amplio con e4 mientras su rey sigue en el centro. Usa la secuencia táctica que lo rompe.'),
        moves: uci(CENTRAL_COMBO, 'Bxe4 fxe4 Nxe4 Bd2 Qxd4 Nxe4 Qxe4+'),
        why: l(
          'The sacrifice is temporary. …Bxe4, …Nxe4 and …Qxd4 strip away the centre; if White carelessly recaptures the knight, …Qxe4+ wins it back with check. The point is destruction and activity, not a free piece.',
          'El sacrificio es temporal. …Axe4, …Cxe4 y …Dxd4 desmantelan el centro; si las blancas recapturan descuidadas el caballo, …Dxe4+ lo recupera con jaque. La clave es destrucción y actividad, no una pieza gratis.',
        ),
        arrows: arrows('key', 'f5e4 f6e4 d8d4'),
        marks: marks('weak', 'e4 d4 e1'),
      },
      {
        kind: 'quiz',
        fen: SLAV_QB3,
        text: l('What tactical lesson connects Qb3, a4 and White’s e4 pawn grabs?', '¿Qué lección táctica conecta Db3, a4 y las capturas blancas con e4?'),
        options: [
          l('Every gain of space or material costs time and leaves a square loose', 'Toda ganancia de espacio o material cuesta tiempo y deja una casilla floja'),
          l('Early queen moves are always winning for White', 'Las salidas tempranas de dama siempre ganan para las blancas'),
          l('Black should never counterattack in the Slav', 'Las negras nunca deben contraatacar en la Eslava'),
        ],
        answer: 0,
        why: l(
          'The Slav is a counterpunching defence. When White spends moves on Qb3, a4 or a broad pawn centre, ask what became loose: b2, the knight on c3, the c4 square, or the king in the centre.',
          'La Eslava es una defensa de contragolpe. Cuando las blancas gastan jugadas en Db3, a4 o un centro amplio, pregunta qué quedó flojo: b2, el caballo de c3, la casilla c4 o el rey en el centro.',
        ),
        arrows: arrows('threat', 'b3b7 c4d5'),
        marks: marks('weak', 'b2 c3 c4'),
      },
    ],
  },
]
