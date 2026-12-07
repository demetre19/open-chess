import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GM Igor Smirnov King's Indian lessons, GothamChess King's Indian setup,
// Silman "How to Reassess Your Chess" (space, closed centres and King's Indian structures),
// Rozman "How to Win at Chess" (setup-based openings). All teaching text is original.

export const KINGS_INDIAN_INFO: SystemInfo = {
  id: "kings-indian",
  side: 'b',
  family: 'vs-d4',
  name: { en: "King's Indian Defence", es: "Defensa India de Rey" },
  tagline: { en: "Give White the centre, then strike it and storm the king", es: "Cede el centro, golpéalo y asalta al rey" },
}

export const KINGS_INDIAN: Lesson[] = [
  {
    id: "kings-indian-1",
    category: 'systems',
    system: "kings-indian",
    level: 1,
    side: 'b',
    title: l("King's Indian: the counterpunch", "India de Rey: el contragolpe"),
    intro: l(
      "Black lets White build a big centre, then attacks it with pieces and pawn breaks. Learn the setup, the e5 strike, and the knight route that makes it practical.",
      "Las negras dejan que las blancas construyan un gran centro y luego lo atacan con piezas y rupturas. Aprende la estructura, el golpe e5 y la ruta de caballo que lo hace práctico.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6"),
        text: l("Nf6 already controls e4. Then g6 prepares the bishop on g7. You are not ignoring the centre; you are inviting White to overextend it first.", "Cf6 ya controla e4. Después g6 prepara el alfil en g7. No ignoras el centro; invitas a las blancas a extenderlo primero."),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "f8g7")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6"),
        text: l("White owns space for now. The small pawn on d6 is the lockpick: it stops e5 chasing your knight and supports your own central strike.", "Las blancas poseen espacio por ahora. El pequeño peón de d6 es la llave: evita que e5 expulse tu caballo y apoya tu propio golpe central."),
        arrows: [...arrows("threat", "e4e5"), ...arrows("plan", "e7e5")],
        marks: [...marks("key", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4"),
        text: l("White has four central squares under pressure. Why does Black spend a tempo on …d6?", "Las blancas presionan cuatro casillas centrales. ¿Por qué gastan las negras un tiempo en …d6?"),
        options: [
          l("It hides the king bishop", "Esconde el alfil de rey"),
          l("It restrains e5 and prepares …e5", "Contiene e5 y prepara …e5"),
          l("It wins the e4 pawn immediately", "Gana el peón de e4 de inmediato"),
        ],
        answer: 1,
        why: l(
          "d6 keeps White’s e-pawn from advancing with tempo and gives Black a supported …e5 break. The King’s Indian is a counterpunch, not a passive shell.",
          "d6 evita que el peón e blanco avance con tempo y da a las negras una ruptura …e5 apoyada. La India de Rey es un contragolpe, no una defensa pasiva.",
        ),
        arrows: [...arrows("threat", "e4e5"), ...arrows("plan", "d7d6")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5"),
        text: l("Now …e5 is the counterpunch. You challenge d4, force White to make a decision, and every exchange or advance can reopen the long diagonal for your bishop.", "Ahora …e5 es el contragolpe. Desafías d4, obligas a las blancas a decidir, y cada cambio o avance puede reabrir la gran diagonal de tu alfil."),
        arrows: [...arrows("plan", "e5d4"), ...arrows("key", "g7b2")],
        marks: [...marks("key", "d4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O"),
        text: l("White has castled and kept central tension. Choose the flexible knight move that heads for c5.", "Las blancas se enrocaron y mantienen la tensión central. Elige la jugada flexible de caballo que se dirige a c5."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O"), "Na6"),
        why: l(
          "Na6 looks odd, but the knight is really going to c5. From there it attacks e4, and …a5 will stop b4 from kicking it away.",
          "Ca6 parece raro, pero el caballo realmente va a c5. Desde ahí ataca e4, y …a5 impedirá que b4 lo expulse.",
        ),
        arrows: [...arrows("route", "a6c5")],
        marks: [...marks("key", "c5"), ...marks("weak", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2 a5"),
        text: l("The point revealed: knight on c5, pawn on a5. White cannot play b4 because you would simply capture, so your “rim knight” has become a central rock.", "La idea revelada: caballo en c5, peón en a5. Las blancas no pueden jugar b4 porque simplemente capturarías, así que tu “caballo al borde” es una roca central."),
        arrows: [...arrows("route", "a6c5"), ...arrows("key", "a5b4")],
        marks: [...marks("key", "c5"), ...marks("weak", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6 d5 Nc5 Qc2 a5 a3"),
        text: l("White plays a3 to prepare b4. Why is that often a positional mistake here?", "Las blancas juegan a3 para preparar b4. ¿Por qué suele ser un error posicional aquí?"),
        options: [
          l("Because …a4 fixes b4 forever", "Porque …a4 impide b4 para siempre"),
          l("Because a3 loses the queen", "Porque a3 pierde la dama"),
          l("Because b4 was already checkmate", "Porque b4 ya era mate"),
        ],
        answer: 0,
        why: l(
          "After …a4, b4 can be met by capture en passant or by a fixed target on b3/a3. White has spent a move creating a hook, while your knight stays stable.",
          "Tras …a4, b4 puede responderse con una captura al paso o dejar un blanco fijo en b3/a3. Las blancas gastaron un tiempo creando un gancho mientras tu caballo sigue estable.",
        ),
        arrows: [...arrows("threat", "a5a4"), ...arrows("plan", "a2a3")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"),
        text: l("The bargain: White has more space, Black has the counterplay. If you never achieve …f5, your pieces suffocate; every King’s Indian plan should point toward that break.", "El trato: las blancas tienen más espacio, las negras contrajuego. Si nunca logras …f5, tus piezas se ahogan; todo plan de la India de Rey debe apuntar a esa ruptura."),
        arrows: [...arrows("plan", "f7f5"), ...arrows("threat", "c4c5")],
        marks: [...marks("key", "f5"), ...marks("weak", "d6")],
      },
    ],
  },
  {
    id: "kings-indian-2",
    category: 'systems',
    system: "kings-indian",
    level: 2,
    side: 'b',
    title: l("The King’s Indian plans", "Los planes de la India de Rey"),
    intro: l(
      "Once the centre closes, the board tells you where to attack. Learn the f5-f4-g5 storm, White’s queenside race, and when to hit the centre instead.",
      "Cuando el centro se cierra, el tablero te dice dónde atacar. Aprende la tormenta f5-f4-g5, la carrera blanca en el flanco de dama y cuándo golpear el centro.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"),
        text: l("Closed-centre rule: attack where your pawn chain points. White’s chain points toward c5 and the queenside; Black’s e5-f7 mass points toward f5 and the king.", "Regla del centro cerrado: ataca hacia donde apunta tu cadena de peones. La blanca apunta a c5 y al flanco de dama; la masa negra e5-f7 apunta a f5 y al rey."),
        arrows: [...arrows("threat", "c4c5"), ...arrows("plan", "f7f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1"),
        text: l("White reroutes the knight and keeps the centre locked. Prepare your main break without blocking your own pieces.", "Las blancas redirigen el caballo y mantienen el centro cerrado. Prepara tu ruptura principal sin bloquear tus propias piezas."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1"), "Nd7"),
        why: l(
          "Nd7 clears f6 for the f-pawn’s advance and keeps the knight flexible. From d7 it can later support …f5, …c5 or jump back into the centre.",
          "Cd7 libera f6 para el avance del peón f y mantiene flexible al caballo. Desde d7 luego puede apoyar …f5, …c5 o volver al centro.",
        ),
        arrows: [...arrows("route", "f6d7"), ...arrows("plan", "f7f5")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"),
        text: l("The centre is bolted shut and your f-pawn has advanced. Start the pawn avalanche.", "El centro está completamente cerrado y tu peón f avanzó. Inicia la avalancha de peones."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"), "g5"),
        why: l(
          "g5 is not a random lunge. It prepares …g4 to loosen f3 and open files while your knights and queen move in behind the pawns.",
          "g5 no es un avance impulsivo. Prepara …g4 para aflojar f3 y abrir columnas mientras tus caballos y tu dama avanzan detrás de los peones.",
        ),
        arrows: [...arrows("plan", "g5g4 h7h5")],
        marks: [...marks("key", "g4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5"),
        text: l("This is the Mar del Plata storm. First …f5 wins space, then …f4 seals the centre, and finally …g5-g4 attacks the defensive wall directly.", "Esta es la tormenta de Mar del Plata. Primero …f5 gana espacio, después …f4 sella el centro y finalmente …g5-g4 ataca directamente el muro defensivo."),
        arrows: [...arrows("plan", "g5g4 h7h5 f8f7")],
        marks: [...marks("key", "f4"), ...marks("weak", "f3")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"),
        text: l("Why push …f4 instead of exchanging on e4 and opening the centre?", "¿Por qué empujar …f4 en vez de cambiar en e4 y abrir el centro?"),
        options: [
          l("A closed centre makes the kingside race safe", "Un centro cerrado hace segura la carrera en el flanco de rey"),
          l("The f-pawn wants to promote", "El peón f quiere coronar"),
          l("Exchanges always help Black", "Los cambios siempre ayudan a las negras"),
        ],
        answer: 0,
        why: l(
          "If the centre stays closed, White cannot use central counterplay to distract your attack. Closing with …f4 is what makes the pawn storm logical.",
          "Si el centro permanece cerrado, las blancas no pueden usar contrajuego central para distraer tu ataque. Cerrar con …f4 es lo que vuelve lógica la tormenta de peones.",
        ),
        arrows: [...arrows("key", "f5f4"), ...arrows("threat", "d5e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5"),
        text: l("White is racing too. c5 undermines d6 and opens the c-file, so the middlegame is a timed race: delay your storm too long and the queenside collapses first.", "Las blancas también compiten. c5 socava d6 y abre la columna c, así que el medio juego es una carrera: si retrasas demasiado tu ataque, el flanco de dama se derrumba primero."),
        arrows: [...arrows("threat", "c5d6 c5c6"), ...arrows("plan", "g5g4")],
        marks: [...marks("weak", "d6")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3"),
        text: l("Against the Sämisch setup, White wants Qd2, Bh6 and a pawn storm. What is Black’s best strategic response?", "Contra la estructura Sämisch, las blancas quieren Dd2, Ah6 y una tormenta de peones. ¿Cuál es la mejor respuesta estratégica negra?"),
        options: [
          l("Hit the centre with …c5 and …e6", "Golpear el centro con …c5 y …e6"),
          l("Copy White and push the h-pawn", "Copiar a las blancas y empujar el peón h"),
          l("Hide the bishop forever on h8", "Esconder el alfil para siempre en h8"),
        ],
        answer: 0,
        why: l(
          "White’s king is still in the centre and development is behind the pawns. Opening the centre with …c5 and …e6 turns White’s attacking shell into a target.",
          "El rey blanco sigue en el centro y su desarrollo va por detrás de los peones. Abrir el centro con …c5 y …e6 convierte la estructura atacante blanca en un blanco.",
        ),
        arrows: [...arrows("plan", "c7c5 e7e6"), ...arrows("threat", "h2h4")],
      },
    ],
  },
  {
    id: "kings-indian-3",
    category: 'systems',
    system: "kings-indian",
    level: 3,
    side: 'b',
    title: l("King’s Indian traps", "Trampas de la India de Rey"),
    intro: l(
      "The same structures create repeatable tactics: overloaded defenders, the long diagonal, knight sacrifices on e4 and pawn breaks against the king.",
      "Las mismas estructuras crean tácticas repetibles: defensores sobrecargados, la gran diagonal, sacrificios de caballo en e4 y rupturas contra el rey.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8"),
        text: l("When White builds the Sämisch wall, do not wait to be mated. …c5 and …e6 opened lines while White’s king was still central and the pieces were undeveloped.", "Cuando las blancas construyen el muro Sämisch, no esperes a que te den mate. …c5 y …e6 abrieron líneas mientras el rey blanco seguía central y las piezas sin desarrollar."),
        arrows: [...arrows("plan", "c5d4 e6d5"), ...arrows("key", "g7a1")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8"),
        text: l("Why does opening the centre make White’s attacking plan less scary?", "¿Por qué abrir el centro hace menos temible el plan de ataque blanco?"),
        options: [
          l("White’s own king and loose pieces become targets", "El rey blanco y sus piezas sueltas se vuelven blancos"),
          l("Because all attacks need four pawns", "Porque todo ataque necesita cuatro peones"),
          l("Because Black can resign first", "Porque las negras pueden abandonar antes"),
        ],
        answer: 0,
        why: l(
          "An attack that starts before development is finished cuts both ways. Open lines expose the uncastled king and make every loose piece a tactical hook.",
          "Un ataque que comienza antes de terminar el desarrollo corta en ambas direcciones. Las líneas abiertas exponen al rey sin enrocar y convierten cada pieza suelta en un gancho táctico.",
        ),
        arrows: [...arrows("threat", "e8e1"), ...arrows("key", "d8h4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8 Bh6"),
        text: l("White plays Bh6 to exchange your king’s best defender. Punish the move immediately.", "Las blancas juegan Ah6 para cambiar el mejor defensor de tu rey. Castiga la jugada de inmediato."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 Re8 Bh6"), "Nxe4 Nxe4 Qh4+ g3 Qxh6"),
        why: l(
          "The knight sacrifice deflects the defender. Qh4+ is a double attack: check first, then the queen simply captures the exposed bishop on h6.",
          "El sacrificio de caballo desvía al defensor. Dh4+ es un ataque doble: primero jaque y luego la dama simplemente captura el alfil expuesto de h6.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("plan", "d8h4 h4h6")],
        marks: [...marks("weak", "h6")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Be2 e5 fxe5 dxe5 d5 Nc5 Qc2"),
        text: l("White’s Four Pawns centre looks huge but is short of defenders. Strike the loosest point.", "El centro de los Cuatro Peones parece enorme, pero carece de defensores. Golpea el punto más suelto."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Be2 e5 fxe5 dxe5 d5 Nc5 Qc2"), "Nfxe4 Nxe4 Bf5"),
        why: l(
          "Nfxe4 exploits the overextended centre. After the recapture, Bf5 pins the knight to the queen and Black’s pieces come alive along the opened lines.",
          "Cfxe4 aprovecha el centro demasiado extendido. Tras la recaptura, Af5 clava el caballo contra la dama y las piezas negras cobran vida en las líneas abiertas.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("plan", "c8f5"), ...arrows("threat", "g7b2")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2 e5 dxe5"),
        text: l("A London player has just taken on e5. Both white bishops are suddenly in danger. Collect one.", "Un jugador de London acaba de capturar en e5. Ambos alfiles blancos están en peligro de repente. Cobra uno."),
        moves: uci(after("d4 Nf6 Bf4 g6 e3 Bg7 Bd3 d6 c3 O-O Nf3 Nc6 Nbd2 e5 dxe5"), "dxe5 Bxe5 Qxd3"),
        why: l(
          "The recapture opens the d-file. Now the pawn attacks f4 while the queen sees d3: a double attack against both bishops, so White cannot save everything.",
          "La recaptura abre la columna d. Ahora el peón ataca f4 mientras la dama ve d3: un ataque doble contra ambos alfiles, así que las blancas no pueden salvar todo.",
        ),
        arrows: [...arrows("threat", "e5f4 d8d3")],
        marks: [...marks("weak", "f4"), ...marks("weak", "d3")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5 Ng6 cxd6 cxd6 Rc1 Rf7 a4 h5 a5 g4 b5"),
        text: l("The kingside avalanche is ready and White is still busy on the queenside. Break the wall.", "La avalancha del flanco de rey está lista y las blancas siguen ocupadas en el flanco de dama. Rompe el muro."),
        moves: uci(after("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 b4 Nf6 c5 Ng6 cxd6 cxd6 Rc1 Rf7 a4 h5 a5 g4 b5"), "g3 hxg3 fxg3"),
        why: l(
          "g3 trades a pawn to tear open the king’s shelter. After fxg3 the f-file, h-file and dark squares all become invasion routes for Black’s pieces.",
          "g3 cambia un peón para romper el refugio del rey. Tras fxg3, las columnas f y h y las casillas oscuras se convierten en rutas de invasión para las piezas negras.",
        ),
        arrows: [...arrows("plan", "g4g3 f4g3"), ...arrows("key", "f8f1 h5h4")],
        marks: [...marks("weak", "g3"), ...marks("weak", "h2")],
      },
    ],
  },
]
