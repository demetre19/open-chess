import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Nimzo-Indian lesson and training games,
// Silman "How to Reassess Your Chess" (bishop pair versus structure, Hübner and c4-pressure plans).
// All teaching text is original.

export const NIMZO_INFO: SystemInfo = {
  id: "nimzo",
  side: 'b',
  family: 'vs-d4',
  name: { en: "Nimzo-Indian Defence", es: "Defensa Nimzoindia" },
  tagline: { en: "Pin, provoke doubled pawns, then blockade and attack them", es: "Clava, provoca peones doblados, bloquea y atácalos" },
}

export const NIMZO: Lesson[] = [
  {
    id: "nimzo-1",
    category: 'systems',
    system: "nimzo",
    level: 1,
    side: 'b',
    title: l("Nimzo-Indian: pin and provoke", "Nimzoindia: clava y provoca"),
    intro: l(
      "One bishop move pins a knight, fights for e4, and tempts White into structural damage. Learn the bargain: bishop pair for doubled pawns and squares.",
      "Una jugada de alfil clava un caballo, lucha por e4 y tienta a las blancas a dañar su estructura. Aprende el intercambio: pareja de alfiles por peones doblados y casillas.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6"),
        text: l("Black first stays flexible. Nf6 controls e4, while e6 opens the bishop and keeps both …d5 and …Bb4 available. No big pawn centre is offered as a target.", "Las negras primero se mantienen flexibles. Cf6 controla e4, mientras e6 abre el alfil y conserva …d5 y …Ab4. No ofrecen un gran centro de peones como blanco."),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "f8b4")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4"),
        text: l("Bb4 is the Nimzo move. The bishop pins the knight that would support e4, so Black controls a central square with a piece instead of occupying it with a pawn.", "Ab4 es la jugada Nimzo. El alfil clava el caballo que apoyaría e4, así que las negras controlan una casilla central con una pieza en vez de ocuparla con un peón."),
        arrows: [...arrows("key", "b4c3"), ...arrows("threat", "c3e4")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4"),
        text: l("Why is the pin on c3 more than a cheap threat?", "¿Por qué la clavada en c3 es más que una amenaza barata?"),
        options: [
          l("It wins the knight at once", "Gana el caballo al instante"),
          l("It reduces White’s control of e4", "Reduce el control blanco de e4"),
          l("It forces White to castle", "Obliga a las blancas a enrocarse"),
        ],
        answer: 1,
        why: l(
          "The pinned knight cannot freely reinforce e4 or recapture without consequences. Black is fighting for central influence before committing the central pawns.",
          "El caballo clavado no puede reforzar e4 libremente ni recapturar sin consecuencias. Las negras luchan por la influencia central antes de comprometer sus peones centrales.",
        ),
        arrows: [...arrows("key", "b4c3"), ...arrows("threat", "c3e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3"),
        text: l("When a3 asks the question, Black often answers Bxc3+. White keeps two bishops, but bxc3 creates doubled, hard-to-defend c-pawns.", "Cuando a3 hace la pregunta, las negras suelen responder Axc3+. Las blancas conservan dos alfiles, pero bxc3 crea peones c doblados y difíciles de defender."),
        arrows: [...arrows("key", "b4c3"), ...arrows("route", "b2c3")],
        marks: [...marks("weak", "c3"), ...marks("weak", "c4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3"),
        text: l("What exactly did Black buy by giving up the bishop pair?", "¿Qué compraron exactamente las negras al entregar la pareja de alfiles?"),
        options: [
          l("Immediate checkmate", "Mate inmediato"),
          l("Static targets and knight-friendly squares", "Objetivos estáticos y casillas amigables para caballos"),
          l("An extra rook", "Una torre extra"),
        ],
        answer: 1,
        why: l(
          "The bishop pair is dynamic potential; doubled pawns are long-term static weaknesses. If Black keeps the position restrained, knights can outplay the bishops.",
          "La pareja de alfiles es potencial dinámico; los peones doblados son debilidades estáticas de largo plazo. Si las negras mantienen la posición restringida, los caballos pueden superar a los alfiles.",
        ),
        marks: [...marks("weak", "c3"), ...marks("weak", "c4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 O-O f3 Ne8 e4 b6 Bd3"),
        text: l("White has a huge centre and two bishops. Start the plan that surrounds the real target.", "Las blancas tienen un centro enorme y dos alfiles. Inicia el plan que rodea el verdadero objetivo."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 O-O f3 Ne8 e4 b6 Bd3"), "Ba6"),
        why: l(
          "c4 is the pawn to kill. Ba6 hits it immediately, while …Nc6-a5, …Rc8 and sometimes …c5 add more pressure until the structure collapses.",
          "c4 es el peón a eliminar. Aa6 lo ataca de inmediato, mientras …Cc6-a5, …Tc8 y a veces …c5 añaden presión hasta que la estructura colapsa.",
        ),
        arrows: [...arrows("key", "c8a6"), ...arrows("route", "b8c6 c6a5")],
        marks: [...marks("weak", "c4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 O-O f3 Ne8 e4 b6 Bd3 Ba6 Nh3 Nc6"),
        text: l("This is the statics-versus-dynamics war. White wants open diagonals and a king attack; Black wants every piece aiming at c4 while keeping the bishops boxed in.", "Esta es la guerra entre lo estático y lo dinámico. Las blancas quieren diagonales abiertas y ataque al rey; las negras quieren que cada pieza apunte a c4 manteniendo encerrados los alfiles."),
        arrows: [...arrows("plan", "a6c4 c6a5 a8c8"), ...arrows("threat", "c1h6")],
        marks: [...marks("weak", "c4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7"),
        text: l("Against Qc2, White may recapture with the queen and avoid doubled pawns. Then Black switches to piece control: …b6, …Bb7, …d6, …Nbd7 and often …Ne4.", "Contra Dc2, las blancas pueden recapturar con la dama y evitar peones doblados. Entonces las negras cambian al control con piezas: …b6, …Ab7, …d6, …Cbd7 y a menudo …Ce4."),
        arrows: [...arrows("route", "c8b7 b8d7 f6e4")],
        marks: [...marks("key", "e4")],
      },
    ],
  },
  {
    id: "nimzo-2",
    category: 'systems',
    system: "nimzo",
    level: 2,
    side: 'b',
    title: l("Nimzo middlegame plans", "Planes del medio juego Nimzo"),
    intro: l(
      "The opening becomes a middlegame puzzle: sometimes you besiege c4, sometimes close the bishops out, sometimes occupy e4. Choose the plan from the structure.",
      "La apertura se convierte en un problema de medio juego: a veces asedias c4, a veces dejas fuera a los alfiles, a veces ocupas e4. Elige el plan según la estructura.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3 Bxc3+ Qxc3 O-O e3 d6 Be2 Nbd7 O-O"),
        text: l("This is the “golden setup”: bishop b7, pawns d6/e6, knights d7/f6. It is flexible, but the dream square is e4, right in front of White’s centre.", "Esta es la “estructura dorada”: alfil b7, peones d6/e6, caballos d7/f6. Es flexible, pero la casilla soñada es e4, justo delante del centro blanco."),
        arrows: [...arrows("key", "f6e4"), ...arrows("route", "b8d7")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3 Bxc3+ Qxc3 O-O e3 d6 Be2 Nbd7 O-O"),
        text: l("The golden setup is complete. Occupy the square your whole system has been fighting for.", "La estructura dorada está completa. Ocupa la casilla por la que todo tu sistema ha luchado."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3 Bxc3+ Qxc3 O-O e3 d6 Be2 Nbd7 O-O"), "Ne4"),
        why: l(
          "Ne4 centralizes with tempo because the knight also attacks White’s queen on c3. If White cannot expel it cleanly, …f5 will glue it in place.",
          "Ce4 centraliza con tempo porque el caballo también ataca la dama blanca en c3. Si las blancas no pueden expulsarlo limpiamente, …f5 lo fijará en su casilla.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("threat", "e4c3")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3 Bxc3+ Qxc3 O-O e3 d6 Be2 Nbd7 O-O Ne4 Qc2 f5"),
        text: l("Now …f5 supports the knight and starts kingside play. White’s cleanest answer is usually Nd2 and f3, trying to prove that the proud knight is only a target.", "Ahora …f5 apoya al caballo e inicia juego en el flanco de rey. La respuesta más limpia blanca suele ser Cd2 y f3, intentando demostrar que el orgulloso caballo es solo un blanco."),
        arrows: [...arrows("plan", "f5e4 g7g5"), ...arrows("threat", "d2f3")],
        marks: [...marks("key", "e4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3 Bxc3+ Qxc3 O-O e3 d6 Be2 Nbd7 O-O Ne4 Qc2 f5"),
        text: l("Why does Black spend a pawn move on …f5 behind the knight?", "¿Por qué gastan las negras una jugada de peón en …f5 detrás del caballo?"),
        options: [
          l("To keep the e4 outpost alive", "Para mantener vivo el puesto avanzado de e4"),
          l("To open the h-file at once", "Para abrir la columna h de inmediato"),
          l("To stop castling forever", "Para impedir el enroque para siempre"),
        ],
        answer: 0,
        why: l(
          "A knight is strong only if it cannot be chased away. …f5 gives the e4 outpost pawn support, so White must spend real time and concessions removing it.",
          "Un caballo es fuerte solo si no puede ser expulsado. …f5 da apoyo de peón al puesto de e4, así que las blancas deben gastar tiempo real y hacer concesiones para eliminarlo.",
        ),
        arrows: [...arrows("key", "f5e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O Nf3 c5 dxc5"),
        text: l("White has grabbed your c-pawn and kept it for a moment. Use a piece that recovers it with maximum activity.", "Las blancas han capturado tu peón c y lo conservan un momento. Usa la pieza que lo recupera con máxima actividad."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O Nf3 c5 dxc5"), "Na6"),
        why: l(
          "Na6 recovers on c5 while developing. The knight lands on a central outpost instead of the bishop spending time recapturing and becoming a target.",
          "Ca6 recupera en c5 mientras se desarrolla. El caballo llega a un puesto central en lugar de que el alfil pierda tiempo recapturando y se convierta en objetivo.",
        ),
        arrows: [...arrows("route", "b8a6 a6c5")],
        marks: [...marks("key", "c5")],
      },
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5"),
        text: l("When the pawns are doubled, …c5 is a crowbar. It attacks c4 from the side and, after exchanges, the c-file becomes a highway into White’s damaged structure.", "Cuando los peones están doblados, …c5 es una palanca. Ataca c4 desde el lado y, tras los cambios, la columna c se convierte en autopista hacia la estructura dañada blanca."),
        arrows: [...arrows("plan", "c5c4 a8c8")],
        marks: [...marks("weak", "c4"), ...marks("weak", "c3")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 e6 Nf3 Bb4+ Nc3 c5 e3 Nc6 Bd3 Bxc3+ bxc3 d6 O-O e5"),
        text: l("In the Hübner structure Black has just played …e5. Why willingly close the centre?", "En la estructura Hübner las negras acaban de jugar …e5. ¿Por qué cerrar el centro voluntariamente?"),
        options: [
          l("Closed positions muffle White’s bishop pair", "Las posiciones cerradas amortiguan la pareja de alfiles blanca"),
          l("It hides Black’s queen", "Esconde la dama negra"),
          l("It wins the d-pawn immediately", "Gana el peón d de inmediato"),
        ],
        answer: 0,
        why: l(
          "White’s compensation is dynamic bishop activity. Closing the centre keeps those bishops behind walls, while Black’s knights gain stable squares and the doubled pawns remain targets.",
          "La compensación blanca es la actividad dinámica de los alfiles. Cerrar el centro mantiene esos alfiles detrás de muros, mientras los caballos negros ganan casillas estables y los peones doblados siguen siendo objetivos.",
        ),
        arrows: [...arrows("key", "e5d4"), ...arrows("route", "f6e8 e8d6")],
        marks: [...marks("key", "e4"), ...marks("weak", "c4")],
      },
    ],
  },
  {
    id: "nimzo-3",
    category: 'systems',
    system: "nimzo",
    level: 3,
    side: 'b',
    title: l("Nimzo traps and tactics", "Trampas y táctica Nimzo"),
    intro: l(
      "The Nimzo breeds concrete tactics: pins, overloaded c-pawns, knight invasions and tempo moves against the queen. Learn the patterns before your opponent does.",
      "La Nimzo genera táctica concreta: clavadas, peones c sobrecargados, invasiones de caballo y golpes de tempo contra la dama. Aprende los patrones antes que tu rival.",
    ),
    steps: [
      {
        kind: 'concept',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3"),
        text: l("The doubled pawns are not only endgame weaknesses. They create tactical geometry: bishop to a6, knight through a5, rook to c8, all converging on c4.", "Los peones doblados no son solo debilidades de final. Crean geometría táctica: alfil a a6, caballo por a5, torre a c8, todo convergiendo sobre c4."),
        arrows: [...arrows("plan", "c8a6 b8c6 a8c8")],
        marks: [...marks("weak", "c4")],
      },
      {
        kind: 'quiz',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 b6 f3 Ba6 e4 Nc6 Be3 Na5 Qc2 O-O Nh3 c5 d5"),
        text: l("Before grabbing a weak pawn, what tactical question must you always ask?", "Antes de capturar un peón débil, ¿qué pregunta táctica debes hacerte siempre?"),
        options: [
          l("Who recaptures, and what is loose afterwards?", "¿Quién recaptura y qué queda suelto después?"),
          l("Does the pawn look tasty?", "¿El peón parece sabroso?"),
          l("Can I copy my opponent?", "¿Puedo copiar a mi rival?"),
        ],
        answer: 0,
        why: l(
          "A “weak” pawn is not free just because it is attacked. Count attackers and defenders, then check the loose pieces and tactical shots created after every recapture.",
          "Un peón “débil” no es gratis solo porque esté atacado. Cuenta atacantes y defensores, y luego revisa las piezas sueltas y los golpes tácticos creados tras cada recaptura.",
        ),
        arrows: [...arrows("key", "a6c4 a5c4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 e4"),
        text: l("White grabs the whole centre with e4, ignoring the pin. Show why piece control matters.", "Las blancas conquistan todo el centro con e4, ignorando la clavada. Muestra por qué importa el control con piezas."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 e4"), "Nxe4"),
        why: l(
          "Nxe4 wins the central pawn because the knight on c3 is pinned and White has not defended e4 enough. Controlling a square with pieces can be as real as occupying it.",
          "Cxe4 gana el peón central porque el caballo de c3 está clavado y las blancas no defendieron suficiente e4. Controlar una casilla con piezas puede ser tan real como ocuparla.",
        ),
        arrows: [...arrows("key", "f6e4"), ...arrows("threat", "b4c3")],
        marks: [...marks("weak", "e4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 b6 f3 Ba6 e4 Nc6 Be3 Na5 Qc2 O-O Nh3 c5 d5"),
        text: l("The c4 pawn has been pinned down by bishop and knight pressure. Cash in.", "El peón c4 ha quedado sujeto por la presión del alfil y el caballo. Cóbralo."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 b6 f3 Ba6 e4 Nc6 Be3 Na5 Qc2 O-O Nh3 c5 d5"), "Bxc4"),
        why: l(
          "Bxc4 removes the cornerstone of White’s centre. The pressure built by …Ba6, …Na5 and …c5 was not decorative: it turns into material when the defenders run out.",
          "Axc4 elimina la piedra angular del centro blanco. La presión creada por …Aa6, …Ca5 y …c5 no era decorativa: se convierte en material cuando se acaban los defensores.",
        ),
        arrows: [...arrows("key", "a6c4"), ...arrows("plan", "a5c4 c8c4")],
        marks: [...marks("weak", "c4")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 b6 f3 Ba6 e4 Nc6 Be3 Na5 Qc2 O-O Nh3 c5 d5 Rc8 Qd2"),
        text: l("White’s queen stepped away, but left pieces loose behind her. Find the knight jump that forks the position open.", "La dama blanca retrocedió, pero dejó piezas sueltas detrás. Encuentra el salto de caballo que abre la posición con una horquilla."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 b6 f3 Ba6 e4 Nc6 Be3 Na5 Qc2 O-O Nh3 c5 d5 Rc8 Qd2"), "Nb3"),
        why: l(
          "Nb3 attacks the queen and the a1-rook at once. The knight that seemed stuck on the rim becomes a fork machine because White’s camp is full of loose pieces.",
          "Cb3 ataca a la vez la dama y la torre de a1. El caballo que parecía atascado en el borde se convierte en una máquina de horquillas porque el campamento blanco está lleno de piezas sueltas.",
        ),
        arrows: [...arrows("key", "a5b3"), ...arrows("threat", "b3d2 b3a1")],
        marks: [...marks("weak", "a1"), ...marks("weak", "d2")],
      },
      {
        kind: 'puzzle',
        fen: after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 Bg5 h6 Bh4 g5 Bg3"),
        text: l("White’s bishop has been chased into a passive square and the knight on c3 is pinned. Start the forcing sequence.", "El alfil blanco ha sido expulsado a una casilla pasiva y el caballo de c3 está clavado. Inicia la secuencia forzada."),
        moves: uci(after("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 Bg5 h6 Bh4 g5 Bg3"), "Ne4 e3 Bxc3+ bxc3 Nxg3"),
        why: l(
          "Ne4 attacks the pinned knight and centralizes. After Bxc3+ doubles the pawns, Nxg3 collects the stranded bishop: the whole sequence uses pins, tempo and loose pieces.",
          "Ce4 ataca el caballo clavado y centraliza. Tras Axc3+ doblar los peones, Cxg3 captura el alfil aislado: toda la secuencia usa clavadas, tempo y piezas sueltas.",
        ),
        arrows: [...arrows("key", "f6e4 b4c3 e4g3")],
        marks: [...marks("weak", "c3"), ...marks("weak", "g3")],
      },
    ],
  },
]
