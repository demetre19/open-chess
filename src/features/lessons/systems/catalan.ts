import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Catalan" opening guide, Rozman "How to Win at Chess II"
// (Catalan central-break example), Silman "Reassess Your Chess" (structures). All text is original.

const START = after('d4 d5 c4 e6 Nf3 Nf6 g3')
const LONG = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2')
const OPEN = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2')
const OPEN_NC6 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6')
const OPEN_BE7 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O')
const CLOSED = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O Nbd7')
const HOLD = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5')
const RECOVERED = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4 Bc6')
const E4_PREP = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7')
const HOLD_A6 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6 O-O b5')
const HANGING = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c5 cxd5 exd5 Nc3 Nc6')
const ROOKTRAP = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5')
const B4TACTIC = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 b4')
const OPEN_C5 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 c5 Qa4+ Nc6 O-O Bd7')
const A6TRAP = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 Bb7 axb5 a6')

export const CATALAN_INFO: SystemInfo = {
  id: 'catalan',
  side: 'w',
  family: 'white-d4',
  name: { en: 'Catalan', es: 'Catalana' },
  tagline: {
    en: 'A Queen’s Gambit powered by the long diagonal',
    es: 'Un Gambito de Dama impulsado por la gran diagonal',
  },
}

export const CATALAN: Lesson[] = [
  {
    id: 'catalan-1',
    category: 'systems',
    system: 'catalan',
    level: 1,
    side: 'w',
    title: l('The Catalan long diagonal', 'La gran diagonal catalana'),
    intro: l(
      'Learn the Catalan setup, why the c4 pawn is usually a loan, and how the bishop on g2 turns one capture into lasting pressure.',
      'Aprende la estructura catalana, por qué el peón c4 suele ser un préstamo y cómo el alfil de g2 convierte una captura en presión duradera.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
        text: l(
          'The Catalan is a Queen’s Gambit with a kingside fianchetto. White keeps the central question open, develops Nf3, then points the bishop through the centre.',
          'La catalana es un Gambito de Dama con fianchetto de rey. Las blancas mantienen abierta la pregunta central, desarrollan Cf3 y luego apuntan el alfil a través del centro.',
        ),
        arrows: arrows('route', 'f1g2 g2d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: LONG,
        text: l(
          'The bishop on g2 is the soul of the opening. It looks through d5 toward c6, b7 and a8; every exchange in the centre makes its stare more dangerous.',
          'El alfil de g2 es el alma de la apertura. Mira a través de d5 hacia c6, b7 y a8; cada cambio en el centro vuelve más peligrosa su mirada.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('key', 'd5 c6 b7'),
      },
      {
        kind: 'quiz',
        fen: OPEN,
        text: l('Black has taken on c4. Why is this normally only a loan?', 'Las negras tomaron en c4. ¿Por qué suele ser solo un préstamo?'),
        options: [
          l('White can attack c4 repeatedly while gaining time and central space', 'Las blancas pueden atacar c4 repetidamente ganando tiempo y espacio central'),
          l('The pawn on c4 is protected by the king automatically', 'El peón c4 está protegido automáticamente por el rey'),
          l('Capturing toward the corner always loses immediately', 'Capturar hacia la esquina siempre pierde de inmediato'),
        ],
        answer: 0,
        why: l(
          'Qa4, Qc2, Na3 and Ne5 all eye the pawn. Defending it with ...b5 weakens the queenside, so Black usually returns it and White keeps the more active structure.',
          'Da4, Dc2, Ca3 y Ce5 apuntan al peón. Defenderlo con ...b5 debilita el flanco de dama, así que las negras suelen devolverlo y las blancas conservan mejor estructura.',
        ),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_NC6,
        text: l('Black uses the knight to shield the check. Start the queen operation against c4.', 'Las negras usan el caballo para tapar el jaque. Inicia la operación de dama contra c4.'),
        moves: uci(OPEN_NC6, 'Qa4'),
        why: l(
          'Qa4 pins ideas together: it watches c4, keeps Black busy with tactical threats and prepares to recover the pawn without breaking your development.',
          'Da4 une varias ideas: vigila c4, mantiene ocupadas a las negras con amenazas tácticas y prepara recuperar el peón sin romper tu desarrollo.',
        ),
        arrows: arrows('threat', 'a4c4 a4e8'),
      },
      {
        kind: 'concept',
        fen: OPEN_BE7,
        text: l(
          'Qc2 is the quiet twin of Qa4. It attacks c4 and also supports e2–e4, the central expansion that turns the fianchetto into a complete positional machine.',
          'Dc2 es la hermana silenciosa de Da4. Ataca c4 y también apoya e2-e4, la expansión central que convierte el fianchetto en una máquina posicional completa.',
        ),
        arrows: [...arrows('threat', 'c2c4'), ...arrows('plan', 'e2e4')],
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'concept',
        fen: CLOSED,
        text: l(
          'If Black declines the pawn, do not hurry to exchange on d5. Keeping the tension preserves your pressure; premature cxd5 often solves Black’s problems.',
          'Si las negras declinan el peón, no te apresures a cambiar en d5. Mantener la tensión conserva tu presión; cxd5 prematuro suele resolver los problemas negros.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: CLOSED,
        text: l('Why keep the c4–d5 tension instead of exchanging at once?', '¿Por qué mantener la tensión c4-d5 en vez de cambiar enseguida?'),
        options: [
          l('Black must keep calculating the capture while White develops freely', 'Las negras deben seguir calculando la captura mientras las blancas desarrollan con libertad'),
          l('Pawns become invisible when they are under tension', 'Los peones se vuelven invisibles cuando hay tensión'),
          l('White can never win the d5 pawn anyway', 'Las blancas nunca pueden ganar el peón d5'),
        ],
        answer: 0,
        why: l(
          'The threat is often stronger than the exchange. Black must worry about cxd5 and sometimes ...dxc4, while White finishes development and chooses the favourable moment.',
          'La amenaza suele ser más fuerte que el cambio. Las negras deben preocuparse por cxd5 y a veces ...dxc4, mientras las blancas desarrollan y eligen el momento favorable.',
        ),
        arrows: arrows('key', 'c4d5 d5c4'),
      },
      {
        kind: 'concept',
        fen: HOLD,
        text: l(
          'When Black defends the pawn with ...b5, the queenside stops being solid. The a- and c-pawns become targets, and the long diagonal wakes up behind them.',
          'Cuando las negras defienden el peón con ...b5, su flanco de dama deja de ser sólido. Los peones a y c se vuelven objetivos y la gran diagonal despierta detrás.',
        ),
        arrows: arrows('plan', 'a2a4'),
        marks: marks('weak', 'b5 c4 a8'),
      },
      {
        kind: 'puzzle',
        fen: HOLD,
        text: l('Black is trying to keep the pawn. Undermine the chain immediately.', 'Las negras intentan conservar el peón. Socava la cadena de inmediato.'),
        moves: uci(HOLD, 'a4'),
        why: l(
          'a4 attacks the pawn that protects c4. After exchanges or ...b4, c4 becomes loose and the bishop on g2 begins to stare directly at the queenside.',
          'a4 ataca el peón que protege c4. Tras los cambios o ...b4, c4 queda flojo y el alfil de g2 empieza a mirar directamente el flanco de dama.',
        ),
        arrows: arrows('key', 'a4b5'),
        marks: marks('weak', 'b5 c4'),
      },
    ],
  },
  {
    id: 'catalan-2',
    category: 'systems',
    system: 'catalan',
    level: 2,
    side: 'w',
    title: l('Pressure, recovery and expansion', 'Presión, recuperación y expansión'),
    intro: l(
      'Once the setup is complete, the Catalan becomes a pressure system: regain c4, prepare e4, occupy the files and attack the dark squares left behind.',
      'Completada la estructura, la catalana se vuelve un sistema de presión: recupera c4, prepara e4, ocupa columnas y ataca las casillas oscuras que quedaron atrás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: RECOVERED,
        text: l(
          'This is the ideal bargain. White has the pawn back, the bishop still breathes along the diagonal, and Black must solve c6, b7 and the passive c8-bishop.',
          'Este es el trato ideal. Las blancas recuperaron el peón, el alfil sigue respirando por la diagonal y las negras deben resolver c6, b7 y el pasivo alfil c8.',
        ),
        arrows: arrows('key', 'g2b7 c4c6'),
        marks: marks('weak', 'b7 c6'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_BE7,
        text: l('Choose the queen move that both attacks c4 and prepares your central expansion.', 'Elige la jugada de dama que ataca c4 y prepara tu expansión central.'),
        moves: uci(OPEN_BE7, 'Qc2'),
        why: l(
          'Qc2 is flexible pressure. The pawn cannot be comfortably defended forever, and when it falls White often follows with e4, Rd1 and a powerful centre.',
          'Dc2 es presión flexible. El peón no puede defenderse cómodamente para siempre, y cuando cae las blancas suelen seguir con e4, Td1 y un centro poderoso.',
        ),
        arrows: [...arrows('threat', 'c2c4'), ...arrows('plan', 'e2e4')],
      },
      {
        kind: 'concept',
        fen: E4_PREP,
        text: l(
          'e4 is a break, not a whim. Prepare it with Qc2, Nbd2 and Rd1; then opening the centre hits Black’s cramped pieces before they finish reorganising.',
          'e4 es una ruptura, no un capricho. Prepárala con Dc2, Cbd2 y Td1; abrir el centro golpea entonces a las piezas negras antes de que terminen de reorganizarse.',
        ),
        arrows: [...arrows('plan', 'e2e4'), ...arrows('route', 'f1d1')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: E4_PREP,
        text: l('Why prepare e4 instead of pushing it at the first opportunity?', '¿Por qué preparar e4 en vez de empujarlo a la primera oportunidad?'),
        options: [
          l('A prepared break opens lines when your pieces are ready to use them', 'Una ruptura preparada abre líneas cuando tus piezas están listas para usarlas'),
          l('Pawns move faster after being guarded twice', 'Los peones se mueven más rápido cuando están defendidos dos veces'),
          l('e4 is illegal while Black has a bishop on b7', 'e4 es ilegal mientras las negras tengan alfil en b7'),
        ],
        answer: 0,
        why: l(
          'A pawn break is a door. If your rooks, knights and queen are behind it, opening the door releases energy; if not, Black simply captures and equalises.',
          'Una ruptura de peón es una puerta. Si tus torres, caballos y dama están detrás, abrirla libera energía; si no, las negras simplemente capturan e igualan.',
        ),
        arrows: arrows('plan', 'e2e4'),
      },
      {
        kind: 'concept',
        fen: HOLD_A6,
        text: l(
          'Black’s ...a6 and ...b5 look like space. In reality every pawn that advances stops defending pieces behind it, especially the knight on c6 and rook on a8.',
          'Los avances ...a6 y ...b5 parecen espacio. En realidad cada peón que avanza deja de defender piezas detrás, sobre todo el caballo c6 y la torre a8.',
        ),
        marks: marks('weak', 'c6 a8 b5'),
        arrows: arrows('key', 'g2a8'),
      },
      {
        kind: 'puzzle',
        fen: HOLD_A6,
        text: l('Use the knight to open the diagonal and attack the loose queenside.', 'Usa el caballo para abrir la diagonal y atacar el flanco de dama flojo.'),
        moves: uci(HOLD_A6, 'Ne5'),
        why: l(
          'Ne5 vacates f3 with tempo. The bishop now looks down the long diagonal, while the knight eyes c6 and c4 — exactly the squares ...b5 abandoned.',
          'Ce5 despeja f3 con tiempo. El alfil mira ahora la gran diagonal, mientras el caballo apunta a c6 y c4, exactamente las casillas que ...b5 abandonó.',
        ),
        arrows: [...arrows('route', 'f3e5'), ...arrows('key', 'g2a8')],
        marks: marks('weak', 'c6 c4'),
      },
      {
        kind: 'concept',
        fen: HANGING,
        text: l(
          'If Black frees the game with ...c5, the hanging pawns on c5 and d5 become your map. Blockade them, exchange at the right moment, then hit them with pieces.',
          'Si las negras liberan el juego con ...c5, los peones colgantes c5 y d5 se convierten en tu mapa. Bloquéalos, cambia en el momento justo y golpéalos con piezas.',
        ),
        marks: marks('weak', 'c5 d5'),
        arrows: arrows('threat', 'g2d5 f3e5 c4c5'),
      },
      {
        kind: 'quiz',
        fen: HOLD_A6,
        text: l('What is the long-term target when Black holds c4 with ...a6 and ...b5?', '¿Cuál es el objetivo a largo plazo cuando las negras defienden c4 con ...a6 y ...b5?'),
        options: [
          l('The weakened dark squares and pieces behind the advanced pawns', 'Las casillas oscuras debilitadas y las piezas detrás de los peones avanzados'),
          l('White’s own bishop on g2', 'El propio alfil blanco de g2'),
          l('Only the h7 pawn', 'Solo el peón h7'),
        ],
        answer: 0,
        why: l(
          'Pawns cannot move backward. Once ...a6 and ...b5 appear, c6, c4 and the a8-rook become permanent concerns — the Catalan bishop was built for exactly this.',
          'Los peones no retroceden. Cuando aparecen ...a6 y ...b5, c6, c4 y la torre a8 se vuelven problemas permanentes; el alfil catalán fue hecho para eso.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('weak', 'c6 c4 a8'),
      },
    ],
  },
  {
    id: 'catalan-3',
    category: 'systems',
    system: 'catalan',
    level: 3,
    side: 'w',
    title: l('Catalan tactical shots', 'Golpes tácticos catalanes'),
    intro: l(
      'Catalan tactics are rarely random: the diagonal opens, a pawn chain is undermined, and suddenly the rook on a8 or the pawn on c4 falls.',
      'Las tácticas catalanas rara vez son casuales: la diagonal se abre, una cadena de peones queda socavada y de pronto cae la torre a8 o el peón c4.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ROOKTRAP,
        text: l(
          'Here is the geometry. Black’s knight stands on c6, the b-pawn has left b7, and your knight on f3 is the only screen in front of the g2-bishop.',
          'Aquí está la geometría. El caballo negro está en c6, el peón b dejó b7 y tu caballo f3 es la única pantalla delante del alfil g2.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('key', 'f3 c6 a8'),
      },
      {
        kind: 'puzzle',
        fen: ROOKTRAP,
        text: l('Move the screen and force the long diagonal open.', 'Retira la pantalla y fuerza la apertura de la gran diagonal.'),
        moves: uci(ROOKTRAP, 'Ne5 Nxe5 Bxa8'),
        why: l(
          'Ne5! attacks c6. If Black takes it, the knight leaves c6 and Bg2xa8 sees all the way to the corner — the rook is the price of loosening ...b5.',
          '¡Ce5! ataca c6. Si las negras lo capturan, el caballo abandona c6 y Ag2xa8 llega hasta la esquina: la torre es el precio de debilitar ...b5.',
        ),
        arrows: arrows('key', 'f3e5 g2a8'),
        marks: marks('weak', 'a8 c6'),
      },
      {
        kind: 'puzzle',
        fen: B4TACTIC,
        text: l('Black pushed past your a-pawn. Jump into the squares the chain abandoned.', 'Las negras superaron tu peón a. Salta a las casillas que la cadena abandonó.'),
        moves: uci(B4TACTIC, 'Ne5'),
        why: l(
          'Ne5 hits c4 and c6 while opening the bishop. The farther Black’s pawns advance, the less they defend the pieces behind them.',
          'Ce5 golpea c4 y c6 mientras abre el alfil. Cuanto más avanzan los peones negros, menos defienden las piezas que quedan detrás.',
        ),
        arrows: arrows('threat', 'e5c4 e5c6'),
        marks: marks('weak', 'c4 c6'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_C5,
        text: l('The queen has done the pinning work. Collect the borrowed pawn.', 'La dama hizo el trabajo de presión. Cobra el peón prestado.'),
        moves: uci(OPEN_C5, 'Qxc4'),
        why: l(
          'Qxc4 restores the pawn count while keeping the queen active. The point was never greed: it was to make Black spend moves defending and returning the pawn.',
          'Dxc4 restaura la igualdad manteniendo activa la dama. Nunca se trató de avaricia: se trataba de hacer que las negras gastaran jugadas defendiendo y devolviendo el peón.',
        ),
        arrows: arrows('key', 'a4c4'),
      },
      {
        kind: 'puzzle',
        fen: A6TRAP,
        text: l('Black attacks your advanced pawn but forgets the chain behind it. Capture forward.', 'Las negras atacan tu peón avanzado pero olvidan la cadena detrás. Captura hacia adelante.'),
        moves: uci(A6TRAP, 'bxa6'),
        why: l(
          'bxa6! rips away the defender and drags pieces onto bad squares. The queenside opens before Black is developed, exactly what a4 was designed to provoke.',
          '¡bxa6! arranca al defensor y arrastra piezas a malas casillas. El flanco de dama se abre antes del desarrollo negro, exactamente lo que a4 quería provocar.',
        ),
        arrows: arrows('key', 'b5a6'),
        marks: marks('weak', 'a8 b7'),
      },
      {
        kind: 'quiz',
        fen: ROOKTRAP,
        text: l('Why does pawn-hunting fail harder against the Catalan than in a normal Queen’s Gambit?', '¿Por qué conservar el peón castiga más contra la catalana que en un Gambito de Dama normal?'),
        options: [
          l('The defensive pawns leave holes exactly on the g2-bishop’s diagonal', 'Los peones defensores dejan huecos justo en la diagonal del alfil g2'),
          l('Catalan bishops move one square faster than normal bishops', 'Los alfiles catalanes se mueven una casilla más rápido'),
          l('Black is never allowed to castle after taking on c4', 'Las negras nunca pueden enrocarse tras tomar en c4'),
        ],
        answer: 0,
        why: l(
          'The whole opening is built around that diagonal. ...b5 and ...a6 may defend c4 for a moment, but they expose c6, b7 and a8 for the rest of the game.',
          'Toda la apertura se construye alrededor de esa diagonal. ...b5 y ...a6 quizá defiendan c4 un momento, pero exponen c6, b7 y a8 el resto de la partida.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('weak', 'c6 b7 a8'),
      },
      {
        kind: 'concept',
        fen: OPEN,
        text: l(
          'The practical rule: attack c4 immediately, undermine ...b5 immediately, and never panic if the pawn survives a few moves. Pressure is your interest payment.',
          'La regla práctica: ataca c4 de inmediato, socava ...b5 de inmediato y nunca entres en pánico si el peón sobrevive unas jugadas. La presión es tu interés.',
        ),
        arrows: [...arrows('plan', 'd1a4 d1c2 a2a4'), ...arrows('route', 'f3e5')],
        marks: marks('weak', 'c4'),
      },
    ],
  },
]
