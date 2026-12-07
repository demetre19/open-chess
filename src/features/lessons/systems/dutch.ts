import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Dutch Defense lesson, Rozman "How to Win at Chess" volumes 1-2
// (setup openings, Stonewall bishop and dark-square weaknesses), Silman "How to Reassess Your Chess"
// (imbalances and pawn structure). All teaching text is original.

export const DUTCH_INFO: SystemInfo = {
  id: "dutch",
  side: 'b',
  family: 'vs-d4',
  name: { en: "Dutch Defence", es: "Defensa Holandesa" },
  tagline: { en: "Fight for e4, choose Leningrad or Stonewall, and respect the king’s price", es: "Lucha por e4, elige Leningrado o Stonewall y respeta el precio del rey" },
}

export const DUTCH: Lesson[] = [
  {
    id: "dutch-1",
    category: 'systems',
    system: "dutch",
    level: 1,
    side: 'b',
    title: l("Dutch: the e4 challenge", "Holandesa: el desafío a e4"),
    intro: l(
      "The Dutch starts a fight for e4 on move one. Learn what f5 buys, what it weakens, and the difference between the Leningrad and Stonewall structures.",
      "La Holandesa empieza la lucha por e4 en la primera jugada. Aprende qué compra f5, qué debilita y la diferencia entre las estructuras Leningrado y Stonewall.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5"),
        text: l("f5 is a fighting move. Before White can build the dream centre with e4 and d4, Black puts a pawn on the e4 square’s throat.", "f5 es una jugada combativa. Antes de que las blancas construyan el centro soñado con e4 y d4, las negras ponen un peón sobre la garganta de e4."),
        arrows: [...arrows("key", "f5e4"), ...arrows("threat", "e2e4")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5"),
        text: l("Why play f5 instead of a normal developing move first?", "¿Por qué jugar f5 en vez de primero hacer una jugada normal de desarrollo?"),
        options: [
          l("To fight for e4 before White owns it", "Para luchar por e4 antes de que las blancas lo posean"),
          l("To develop the king faster", "Para desarrollar el rey más rápido"),
          l("To attack the queen immediately", "Para atacar la dama de inmediato"),
        ],
        answer: 0,
        why: l(
          "The Dutch uses the f-pawn as a central weapon: it prevents White from playing e4 comfortably. The price is that it develops no piece and loosens the king.",
          "La Holandesa usa el peón f como arma central: impide que las blancas jueguen e4 cómodamente. El precio es que no desarrolla ninguna pieza y afloja al rey.",
        ),
        arrows: [...arrows("key", "f5e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6"),
        text: l("The price appears at once: e6 is tender, and the diagonal toward your king has lost a defender. The Dutch is playable because you know this price and budget for it.", "El precio aparece de inmediato: e6 queda sensible y la diagonal hacia tu rey perdió un defensor. La Holandesa es jugable porque conoces ese precio y lo presupuestas."),
        arrows: [...arrows("threat", "d1h5 h5e8")],
        marks: [...marks("weak", "e6")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"),
        text: l("The Leningrad is a King’s Indian with f5 already played: bishop g7, castle, d6, knight f6. The dream is …e5, when Black grabs real central space.", "La Leningrado es una India de Rey con f5 ya jugado: alfil g7, enroque, d6, caballo f6. El sueño es …e5, cuando las negras conquistan espacio central real."),
        arrows: [...arrows("plan", "e7e5"), ...arrows("route", "f8g7")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"),
        text: l("The Leningrad shell is complete. Choose the queen move that prepares the central break without weakening your king again.", "La estructura Leningrado está completa. Elige la jugada de dama que prepara la ruptura central sin debilitar otra vez tu rey."),
        moves: uci(after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3"), "Qe8"),
        why: l(
          "Qe8 supports …e5 while keeping the queen flexible; sometimes she later swings toward h5. You prepare the break with pieces before committing another pawn.",
          "De8 apoya …e5 manteniendo flexible a la dama; a veces luego se desplaza hacia h5. Preparas la ruptura con piezas antes de comprometer otro peón.",
        ),
        arrows: [...arrows("route", "d8e8 e8h5"), ...arrows("plan", "e7e5")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6"),
        text: l("The Stonewall builds a wall: c6, d5, e6 and f5. It controls e4 beautifully, but six light-square pawns can leave the c8 bishop bad and the dark squares airy.", "El Stonewall construye un muro: c6, d5, e6 y f5. Controla e4 magníficamente, pero seis peones en casillas claras pueden dejar mal al alfil de c8 y llenas de huecos las casillas oscuras."),
        arrows: [...arrows("key", "f5e4 d5e4")],
        marks: [...marks("key", "e4"), ...marks("weak", "e5"), ...marks("weak", "c8")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6"),
        text: l("What is the Stonewall bargain?", "¿Cuál es el trato del Stonewall?"),
        options: [
          l("A rock on e4 in exchange for a bad bishop and holes", "Una roca en e4 a cambio de un alfil malo y huecos"),
          l("A free pawn with no weakness", "Un peón gratis sin debilidad"),
          l("A forced checkmate attack", "Un ataque de mate forzado"),
        ],
        answer: 0,
        why: l(
          "The Stonewall gives Black a powerful e4 outpost and simple attacking plans. In exchange, the light-squared bishop is often bad and the dark squares need constant care.",
          "El Stonewall da a las negras un poderoso puesto en e4 y planes sencillos de ataque. A cambio, el alfil de casillas claras suele ser malo y las casillas oscuras necesitan cuidado constante.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "c8d7")],
        marks: [...marks("weak", "c8"), ...marks("weak", "e5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 e4 fxe4 Nc3"),
        text: l("White has offered the Staunton gambit. You have taken once; now choose the correct spirit of defence.", "Las blancas ofrecieron el gambito Staunton. Ya capturaste una vez; ahora elige el espíritu correcto de defensa."),
        moves: uci(after("d4 f5 e4 fxe4 Nc3"), "Nf6"),
        why: l(
          "Nf6 develops and fights back instead of clinging to the extra pawn. Against gambits, return material for development and central control before White’s initiative catches fire.",
          "Cf6 desarrolla y contraataca en vez de aferrarse al peón extra. Contra gambitos, devuelve material por desarrollo y control central antes de que la iniciativa blanca prenda fuego.",
        ),
        arrows: [...arrows("route", "g8f6"), ...arrows("plan", "d7d5")],
        marks: [...marks("weak", "e4")],
      },
    ],
  },
  {
    id: "dutch-2",
    category: 'systems',
    system: "dutch",
    level: 2,
    side: 'b',
    title: l("Dutch middlegame plans", "Planes de la Holandesa"),
    intro: l(
      "Both Dutch structures are attacking systems, but the attack must be built. Learn when to break with e5, how Stonewall pieces swing kingside, and what White is trying to trade away.",
      "Ambas estructuras holandesas son sistemas de ataque, pero el ataque debe construirse. Aprende cuándo romper con e5, cómo las piezas Stonewall giran al flanco de rey y qué intentan cambiar las blancas.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"),
        text: l("In the Leningrad, development comes first and the break second. Qe8 has prepared …e5; if you get it in safely, your bishop on g7 suddenly becomes a long-range piece.", "En la Leningrado, primero va el desarrollo y después la ruptura. De8 preparó …e5; si la logras con seguridad, tu alfil de g7 se convierte de repente en una pieza de largo alcance."),
        arrows: [...arrows("plan", "e7e5"), ...arrows("key", "g7b2")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"),
        text: l("The queen supports the centre and White has spent a move on the queenside. Strike now.", "La dama apoya el centro y las blancas gastaron una jugada en el flanco de dama. Golpea ahora."),
        moves: uci(after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1"), "e5"),
        why: l(
          "e5 is the Leningrad payoff. Even if the pawn is exchanged, Black gains central influence, opens the long diagonal and frees the pieces for active play.",
          "e5 es la recompensa de la Leningrado. Incluso si el peón se cambia, las negras ganan influencia central, abren la gran diagonal y liberan sus piezas para juego activo.",
        ),
        arrows: [...arrows("key", "e7e5"), ...arrows("plan", "g7b2")],
        marks: [...marks("key", "e5")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5"),
        text: l("After the exchange the centre is fluid. Do not mourn the pawn structure: the point is piece activity, pressure down the long diagonal and quick use of the e- and f-files.", "Tras el cambio el centro es fluido. No lamentes la estructura de peones: la clave es la actividad de piezas, la presión por la gran diagonal y el uso rápido de las columnas e y f."),
        arrows: [...arrows("plan", "g7b2 f8f2 a8e8")],
        marks: [...marks("key", "e5"), ...marks("weak", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1 e5 dxe5 dxe5"),
        text: l("Why can Black accept a loose or isolated pawn after …e5?", "¿Por qué pueden aceptar las negras un peón suelto o aislado tras …e5?"),
        options: [
          l("Activity and open lines are immediate compensation", "La actividad y las líneas abiertas son compensación inmediata"),
          l("Because pawn structure never matters", "Porque la estructura de peones nunca importa"),
          l("Because White cannot move pieces", "Porque las blancas no pueden mover piezas"),
        ],
        answer: 0,
        why: l(
          "The Dutch is a dynamic opening. If Black’s pieces become active first, structural defects can wait; if the pieces are passive, those same defects become fatal.",
          "La Holandesa es una apertura dinámica. Si las piezas negras se activan primero, los defectos estructurales pueden esperar; si las piezas son pasivas, esos mismos defectos se vuelven fatales.",
        ),
        arrows: [...arrows("key", "g7b2 f8f2")],
      },
      {
        kind: 'concept',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"),
        text: l("The Stonewall attack is built with pieces first: knight e4, knight d7, queen toward h6. Only when the defenders are tied down do the g- and h-pawns join.", "El ataque Stonewall se construye primero con piezas: caballo e4, caballo d7, dama hacia h6. Solo cuando las defensoras están atadas se suman los peones g y h."),
        arrows: [...arrows("route", "f6e4 b8d7 d8f6"), ...arrows("plan", "f6h6")],
        marks: [...marks("key", "e4"), ...marks("weak", "h2")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"),
        text: l("White retreated the knight and loosened the defence of h2. Bring your queen into the attack.", "Las blancas retiraron el caballo y aflojaron la defensa de h2. Lleva tu dama al ataque."),
        moves: uci(after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1"), "Qh6"),
        why: l(
          "Qh6 hits h2 and connects with the bishop on d6. It is not mate yet, but every new attacker will force White into passive squares.",
          "Dh6 ataca h2 y conecta con el alfil de d6. Todavía no es mate, pero cada nueva atacante obligará a las blancas a casillas pasivas.",
        ),
        arrows: [...arrows("key", "f6h6"), ...arrows("threat", "h6h2 d6h2")],
        marks: [...marks("weak", "h2")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3"),
        text: l("Why does White so often try to exchange dark-squared bishops against the Stonewall?", "¿Por qué intentan tan a menudo las blancas cambiar los alfiles de casillas oscuras contra el Stonewall?"),
        options: [
          l("Without that bishop, Black’s dark squares become holes", "Sin ese alfil, las casillas oscuras negras se convierten en huecos"),
          l("Because bishops cannot move backwards", "Porque los alfiles no pueden retroceder"),
          l("Because the trade wins a queen", "Porque el cambio gana una dama"),
        ],
        answer: 0,
        why: l(
          "The Stonewall pawns sit on light squares, so the dark-squared bishop is Black’s guardian. Trade it away and squares like e5, f4 and the king’s approach roads become Swiss cheese.",
          "Los peones Stonewall están en casillas claras, así que el alfil de casillas oscuras es el guardián negro. Si se cambia, casillas como e5, f4 y los caminos hacia el rey se convierten en queso suizo.",
        ),
        arrows: [...arrows("threat", "c1a3 a3d6")],
        marks: [...marks("weak", "e5"), ...marks("weak", "f4")],
      },
    ],
  },
  {
    id: "dutch-3",
    category: 'systems',
    system: "dutch",
    level: 3,
    side: 'b',
    title: l("Dutch traps and dangers", "Trampas y peligros holandeses"),
    intro: l(
      "The same pawn that controls e4 exposes your king. Learn how to survive the gambits, punish careless centres and use the Stonewall pawn break.",
      "El mismo peón que controla e4 expone a tu rey. Aprende a sobrevivir a los gambitos, castigar centros descuidados y usar la ruptura de peones del Stonewall.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("Anti-Dutch systems attack the move f5 itself: Staunton gambit, Bg5 ideas, g4 and h4. The answer is rarely greed; it is fast development and central counterplay.", "Los sistemas anti-Holandesa atacan la propia jugada f5: gambito Staunton, ideas con Ag5, g4 y h4. La respuesta rara vez es avaricia; es desarrollo rápido y contrajuego central."),
        arrows: [...arrows("threat", "f3e4 c1g5 g2g4")],
        marks: [...marks("weak", "e4"), ...marks("weak", "f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("White offers a second pawn with f3. Do not cling to the booty: choose the move that gives it back for the centre.", "Las blancas ofrecen un segundo peón con f3. No te aferres al botín: elige la jugada que lo devuelve a cambio del centro."),
        moves: uci(after("d4 f5 e4 fxe4 Nc3 Nf6 f3"), "d5"),
        why: l(
          "d5 returns material for a solid centre and rapid development. White’s open lines lose their fuel, while Black keeps the healthier king and easier game.",
          "d5 devuelve material por un centro sólido y desarrollo rápido. Las líneas abiertas blancas pierden combustible, mientras las negras conservan el rey más sano y la partida más fácil.",
        ),
        arrows: [...arrows("key", "d7d5"), ...arrows("plan", "c8f5 g8f6")],
        marks: [...marks("key", "d5")],
      },
      {
        kind: 'quiz',
        fen: after("d4 f5 e4 fxe4 Nc3 Nf6 f3"),
        text: l("Why is greed dangerous in the Staunton gambit?", "¿Por qué es peligrosa la avaricia en el gambito Staunton?"),
        options: [
          l("Every capture gives White time and open lines", "Cada captura da a las blancas tiempo y líneas abiertas"),
          l("Pawns on e4 are poisonous pieces", "Los peones en e4 son piezas venenosas"),
          l("Black is not allowed to castle", "Las negras no pueden enrocarse"),
        ],
        answer: 0,
        why: l(
          "A gambit is a trade: material for speed. If Black spends more moves grabbing pawns, White develops first and the exposed king becomes a target.",
          "Un gambito es un intercambio: material por velocidad. Si las negras gastan más jugadas capturando peones, las blancas se desarrollan primero y el rey expuesto se convierte en objetivo.",
        ),
        arrows: [...arrows("threat", "f3e4 d1h5"), ...arrows("plan", "d7d5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 g4"),
        text: l("White tries the immediate g4 hack against your pawn. Answer accurately, then resist the urge to cling to material.", "Las blancas intentan el golpe inmediato g4 contra tu peón. Responde con precisión y luego resiste el impulso de aferrarte al material."),
        moves: uci(after("d4 f5 g4"), "fxg4 h3 d5"),
        why: l(
          "Taking once is fine; trying to keep everything is not. After h3, d5 plants a centre and opens lines for development instead of defending a loose extra pawn forever.",
          "Capturar una vez está bien; intentar conservarlo todo no. Tras h3, d5 planta un centro y abre líneas para el desarrollo en vez de defender para siempre un peón extra suelto.",
        ),
        arrows: [...arrows("key", "f5g4 d7d5"), ...arrows("plan", "c8f5 g8f6")],
        marks: [...marks("key", "d5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 Nf3 Nf6 c4 g6 Nc3 Bg7 e4"),
        text: l("White copies the ideal centre before finishing development. Exploit the overloaded centre.", "Las blancas copian el centro ideal antes de terminar el desarrollo. Aprovecha el centro sobrecargado."),
        moves: uci(after("d4 f5 Nf3 Nf6 c4 g6 Nc3 Bg7 e4"), "Nxe4"),
        why: l(
          "Nxe4 is the direct punishment. e4 is attacked by both knight and f-pawn while only one knight defends it, so Black wins the central battle and keeps active play.",
          "Cxe4 es el castigo directo. e4 está atacado por el caballo y el peón f mientras solo un caballo lo defiende, así que las negras ganan la batalla central y mantienen juego activo.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("threat", "g7b2")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1 Qh6 Nf3 g5 h3"),
        text: l("White created a hook with h3 while your attackers are already in place. Smash the defensive wall.", "Las blancas crearon un gancho con h3 mientras tus atacantes ya están colocados. Rompe el muro defensivo."),
        moves: uci(after("d4 f5 c4 e6 Nf3 Nf6 Nc3 d5 e3 c6 Bd3 Bd6 O-O O-O b3 Ne4 Bb2 Nd7 a3 Qf6 Ne1 Qh6 Nf3 g5 h3"), "g4 hxg4 fxg4"),
        why: l(
          "g4 uses the h3 pawn as a hook. If White takes, fxg4 opens the f-file and drags more defenders away, exactly what the Stonewall attack wants.",
          "g4 usa el peón h3 como gancho. Si las blancas capturan, fxg4 abre la columna f y arrastra defensores, exactamente lo que busca el ataque Stonewall.",
        ),
        arrows: [...arrows("plan", "g5g4 f5g4"), ...arrows("key", "f8f1")],
        marks: [...marks("weak", "h3"), ...marks("weak", "h2")],
      },
    ],
  },
]
