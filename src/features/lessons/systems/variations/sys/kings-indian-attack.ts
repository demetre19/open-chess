import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'kings-indian-attack',
  root: {
    you: l(
      'You build the flexible King’s Indian Attack shell against French and Pirc setups — d3, Nd2, Nf3, g3 — and strike later.',
      'Construyes la flexible coraza del Ataque Indio de Rey contra estructuras francesas y Pirc: d3, Cd2, Cf3, g3, y golpeas después.',
    ),
    plan: l(
      'You play e4, d3, Nd2 and Nf3, fianchetto with g3/Bg2, then choose your break: e5 wedge, d4 centre, or Nh4–f5 attack.',
      'Juegas e4, d3, Cd2 y Cf3, fianchetteas con g3/Ag2, y luego eliges tu ruptura: cuña e5, centro d4 o ataque Ch4–f5.',
    ),
    planArrows: 'e2e4 d2d3',
  },
  nodes: [
    {
      id: 'e6-french',
      line: 'e4 e6',
      name: l('1...e6: the French welcome', '1...e6: bienvenida francesa'),
      you: l(
        'Black answers with the French shell and invites your KIA build. Your d3 keeps every central option open for later.',
        'Las negras responden con la coraza francesa e invitan a tu construcción KIA. Tu d3 mantiene abiertas todas las opciones centrales.',
      ),
      plan: l(
        'You play d3, not an immediate d4: Nd2 next lets you choose e5, dxe4 or d4 once Black’s setup is visible.',
        'Juegas d3, no un d4 inmediato: Cd2 a continuación te permite elegir e5, dxe4 o d4 cuando la estructura negra sea visible.',
      ),
      planArrows: 'd2d3',
      watch: l(
        'Rushing d4 walks into …dxe4 tactics: the KIA player waits, counts defenders, and strikes with full information.',
        'Apostar d4 entra en tácticas de …dxe4: el jugador KIA espera, cuenta defensores y golpea con información completa.',
      ),
    },
    {
      id: 'd5-centre',
      line: 'e4 e6 d3 d5',
      name: l('...d5: the centre offered', '...d5: el centro ofrecido'),
      you: l(
        'Black takes the centre with tempo. Your Nd2 develops flexibly — dxe4, e5 and d4 all stay on your menu.',
        'Las negras toman el centro con tempo. Tu Cd2 se desarrolla con flexibilidad: dxe4, e5 y d4 siguen en tu menú.',
      ),
      plan: l(
        'You play Nd2. After …Nf6 Ngf3 your shell is complete and the central choice is yours, not Black’s.',
        'Juegas Cd2. Tras …Cf6 Cgf3 tu coraza está completa y la elección central es tuya, no de las negras.',
      ),
      planArrows: 'b1d2',
      watch: l(
        'exd5 exd5 trades into passivity: keep the tension with Nd2 and let Black commit first.',
        'exd5 exd5 cambia hacia pasividad: conserva la tensión con Cd2 y deja que las negras se comprometan primero.',
      ),
    },
    {
      id: 'nf6-shell',
      line: 'e4 e6 d3 d5 Nd2 Nf6',
      name: l('...Nf6: completing the shell', '...Cf6: completando la coraza'),
      you: l(
        'Black develops naturally and eyes e4. Your Ngf3 finishes the shell’s second half — flexibility with every piece ready.',
        'Las negras se desarrollan con naturalidad y apuntan a e4. Tu Cgf3 termina la segunda mitad de la coraza, flexible y lista.',
      ),
      plan: l(
        'You play Ngf3, then g3 and Bg2: castling comes naturally and the e5/d4 choice ripens without hurry.',
        'Juegas Cgf3, luego g3 y Ag2: el enroque llega con naturalidad y la elección e5/d4 madura sin prisa.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…dxe4 is always your option to accept: dxe4 recaptures keep the centre yours either way you choose it.',
        '…dxe4 siempre es tu opción de aceptar: dxe4 recaptura y el centro es tuyo elijas lo que elijas.',
      ),
    },
    {
      id: 'g6-fianchetto',
      line: 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 g6',
      name: l('...g6: the fianchetto question', '...g6: la pregunta del fianchetto'),
      you: l(
        'Black fianchettos and eyes your centre. Your g3 mirrors the idea while keeping e5 and d4 as your personal breaks.',
        'Las negras fianchettean y apuntan a tu centro. Tu g3 espeja la idea manteniendo e5 y d4 como tus rupturas personales.',
      ),
      plan: l(
        'You play g3, then Bg2 and O-O: the bishop on the long diagonal plus the e5 wedge is the KIA in one picture.',
        'Juegas g3, luego Ag2 y O-O: el alfil en la diagonal larga más la cuña e5 es el KIA en una sola imagen.',
      ),
      planArrows: 'g2g3',
      watch: l(
        '…c5 is Black’s answer to every KIA: meeting it with c3 then e5 turns their break into your wedge.',
        '…c5 es la respuesta negra a todo KIA: enfrentarlo con c3 y luego e5 convierte su ruptura en tu cuña.',
      ),
    },
    {
      id: 'dxe4-answer',
      line: 'e4 e6 d3 d5 Nd2 dxe4',
      name: l('...dxe4: accept the gift', '...dxe4: acepta el regalo'),
      you: l(
        'Black captures on e4 and opens the centre for you. Your dxe4 recapture keeps the pawn and every attacking dream alive.',
        'Las negras capturan en e4 y abren el centro para ti. Tu recaptura dxe4 conserva el peón y vivos todos los sueños de ataque.',
      ),
      plan: l(
        'You recapture dxe4, play Nf3 and g3 next, and meet …c5 with c3 — the centre is yours to break when ready.',
        'Recapturas dxe4, juegas Cf3 y g3 a continuación, y enfrentas …c5 con c3: el centro es tuyo para romperlo cuando estés listo.',
      ),
      planArrows: 'd3e4',
      watch: l(
        'Nxe4 Nxe4 trades into equality at best: the pawn recapture keeps the attack your whole system is built for.',
        'Cxe4 Cxe4 cambia hacia igualdad como máximo: la recaptura de peón conserva el ataque para el que se construyó todo tu sistema.',
      ),
    },
    {
      id: 'c5-break',
      line: 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 g6 g3 Bg7 Bg2 O-O O-O c5',
      name: l('...c5: meeting the break', '...c5: enfrentando la ruptura'),
      you: l(
        'Black strikes with …c5 against your completed shell. Your c3 prepares e5 — turning their break into your wedge.',
        'Las negras golpean con …c5 contra tu coraza completa. Tu c3 prepara e5: convierte su ruptura en tu cuña.',
      ),
      plan: l(
        'You play c3. After …Nc6 e5, the wedge cramps their centre while your bishop on g2 grows stronger every move.',
        'Juegas c3. Tras …Cc6 e5, la cuña aprisiona su centro mientras tu alfil en g2 se fortalece cada jugada.',
      ),
      planArrows: 'c2c3',
      watch: l(
        'dxc5 gifts Black the centre you just refused: keep pawns on e4/d3 and let …c5 help your e5 wedge instead.',
        'dxc5 regala a las negras el centro que acabas de rechazar: conserva los peones en e4/d3 y deja que …c5 ayude a tu cuña e5.',
      ),
    },
    {
      id: 'g6-d4-grab',
      line: 'e4 g6',
      name: l('…g6: grab the centre now', '…g6: toma el centro ahora'),
      you: l(
        'Black fianchettos at once and concedes the centre for counterplay. Against this order you claim it directly.',
        'Las negras fianchettan enseguida y ceden el centro por contrajuego. Contra este orden lo tomas directamente.',
      ),
      plan: l(
        'You play d4. Nc3 defends it, Nf3 and g3 complete the build, and …c5 still meets your answer.',
        'Juegas d4. Cc3 lo defiende, Cf3 y g3 completan la coraza, y …c5 sigue encontrando tu respuesta.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…c5 is their freeing lever against your pawn duo. Answer c3, then strike with d5 when they commit.',
        '…c5 es su palanca liberadora contra tu dúo de peones. Responde c3 y luego golpea con d5 cuando se comprometan.',
      ),
      watchArrows: 'c7c5',
    },
    {
      id: 'bg7-pirc',
      line: 'e4 g6 d3 Bg7',
      name: l('...Bg7: the Pirc order', '...Ag7: el orden Pirc'),
      you: l(
        'Black fianchettos first and asks about your centre. Your Nd2 keeps the KIA flexibility against this order too.',
        'Las negras fianchettean primero y preguntan por tu centro. Tu Cd2 conserva la flexibilidad KIA también contra este orden.',
      ),
      plan: l(
        'You play Nd2, then …d6 Nf6 g3: the same shell arrives by a different road, and …c5 still meets your c3/e5 answer.',
        'Juegas Cd2, luego …d6 Cf6 g3: la misma coraza llega por otro camino, y …c5 sigue encontrando tu respuesta c3/e5.',
      ),
      planArrows: 'b1d2',
      watch: l(
        'Modern move order changes nothing essential: shell first, central choice second, attack third — always that order.',
        'El orden moderno no cambia nada esencial: primero coraza, luego elección central, tercero ataque: siempre ese orden.',
      ),
    },
    {
      id: 'e5-wedge',
      line: 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 g6 g3 Bg7 Bg2 O-O O-O c5 c3 Nc6',
      name: l('e5: the wedge you built for', 'e5: la cuña para la que construiste'),
      you: l(
        'Black completes development and the moment arrives. Your e5 wedge cramps the centre and opens g7-bishop vistas.',
        'Las negras completan el desarrollo y llega el momento. Tu cuña e5 aprisiona el centro y abre vistas para el alfil de g2.',
      ),
      plan: l(
        'You push e5. The knight must retreat, d4 comes next, and Nh4–f5 is now a real attacking route against their king.',
        'Avanzas e5. El caballo debe retroceder, d4 viene a continuación, y Ch4–f5 ahora es una ruta de ataque real contra su rey.',
      ),
      planArrows: 'e4e5',
      watch: l(
        'dxe5 dxe5 trades your wedge for their centre: push past with e5 and keep every cramping pawn on the board.',
        'dxe5 dxe5 cambia tu cuña por su centro: avanza con e5 y conserva cada peón que aprisiona en el tablero.',
      ),
    },
  ],
}
