import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'nimzo',
  root: {
    you: l(
      'Your bishop jumps to b4 and pins the knight that guards e4. You fight for the centre with pieces, not pawns.',
      'Tu alfil salta a b4 y clava al caballo que defiende e4. Luchas por el centro con piezas, no con peones.',
    ),
    plan: l(
      '…Bb4, then …c5 or …d5 hits the centre. When they take your bishop, their pawns double and become your targets.',
      '…Ab4, luego …c5 o …d5 golpea el centro. Cuando capturen tu alfil, sus peones se doblan y se vuelven tus objetivos.',
    ),
    planArrows: 'f8b4',
  },
  nodes: [
    {
      id: 'nc3',
      line: 'd4 Nf6 c4 e6 Nc3',
      name: l('Nc3: the pin target arrives', 'Cc3: llega el objetivo de la clavada'),
      you: l(
        'Their knight now guards e4. That is exactly the piece your bishop wants to pin: …Bb4 and the fight for e4 begins.',
        'Su caballo ahora defiende e4. Es justo la pieza que tu alfil quiere clavar: …Ab4 y la lucha por e4 empieza.',
      ),
      plan: l(
        '…Bb4! From b4 your bishop presses e4 and threatens …Ne4 tricks. Then …c5 or …d5 hits the centre.',
        '¡…Ab4! Desde b4 tu alfil presiona e4 y amenaza trucos con …Ce4. Luego …c5 o …d5 golpea el centro.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'Qc2 guards c3 and prepares e4. Your …b6 and …Bb7 keep the pressure without fear of the trade.',
        'Dc2 defiende c3 y prepara e4. Tu …b6 y …Ab7 mantienen la presión sin miedo al cambio.',
      ),
      watchArrows: 'd1c2',
      example: {
        moves: 'Bb4 Nf3 c5 e3 Nc6 Bd3',
        caption: l(
          'The pin is set and your pawn hits the centre: every White move must answer two questions at once.',
          'La clavada está puesta y tu peón golpea el centro: cada jugada blanca debe responder dos preguntas a la vez.',
        ),
      },
    },
    {
      id: 'nf3',
      line: 'd4 Nf6 c4 e6 Nf3',
      name: l('Nf3: they dodge the pin', 'Cf3: esquivan la clavada'),
      you: l(
        'No knight on c3 means no Nimzo. You switch plans without regret: …b6 builds the Queen\u2019s Indian and points at e4 anyway.',
        'Sin caballo en c3 no hay Nimzoindia. Cambias de plan sin pesar: …b6 construye la India de Dama y apunta a e4 igualmente.',
      ),
      plan: l(
        '…b6, …Bb7, …Be7 and castle. Your bishop on b7 stares at e4 through the whole game.',
        '…b6, …Ab7, …Ae7 y enroque. Tu alfil de b7 mira e4 durante toda la partida.',
      ),
      planArrows: 'b7b6',
      watch: l(
        'g3 and Bg2: they fianchetto against your b7 bishop. Keep the long diagonal closed with …Be7 before …Bb7.',
        'g3 y Ag2: fianchetan contra tu alfil de b7. Mantén la gran diagonal cerrada con …Ae7 antes de …Ab7.',
      ),
      watchArrows: 'g2g3',
      example: {
        moves: 'b6 g3 Bb7 Bg2 Be7 O-O O-O',
        caption: l(
          'Both fianchettos face each other. Your bishop will outlive theirs: theirs has no pawn to break with.',
          'Ambos fianchetos se miran. Tu alfil sobrevivirá al suyo: el suyo no tiene peón con qué romper.',
        ),
      },
    },
    {
      id: 'nf3-c5',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Nf3',
      name: l('Nf3: they defend without e4', 'Cf3: defienden sin e4'),
      you: l(
        'They protect d4 and give up the e4 push for now. You strike the centre at once: …c5 makes every move awkward.',
        'Defienden d4 y renuncian por ahora al empuje e4. Golpeas el centro de inmediato: …c5 vuelve incómoda cada jugada.',
      ),
      plan: l(
        '…c5! Then …Nc6 piles on d4. When their bishop trades itself on c3, your pawns double theirs and own the dark squares.',
        '¡…c5! Luego …Cc6 carga sobre d4. Cuando su alfil se cambie en c3, sus peones se doblan y tú posees las casillas negras.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Qc2 and a3: they want to define the structure on their terms. Take on c3 only when the recapture hurts them.',
        'Dc2 y a3: quieren definir la estructura a su manera. Toma en c3 solo cuando la recaptura les duela.',
      ),
      watchArrows: 'd1c2',
      example: {
        moves: 'c5 e3 Nc6 Bd3 Bxc3+ bxc3',
        caption: l(
          'They doubled your pawns — and handed you the dark squares forever. Your knights will rule c5 and e4.',
          'Doblaron tus peones — y te entregaron las casillas negras para siempre. Tus caballos dominarán c5 y e4.',
        ),
      },
    },
    {
      id: 'qc2',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2',
      name: l('Qc2: the classical guard', 'Dc2: la guardia clásica'),
      you: l(
        'The queen guards c3 so e4 is coming. Solve your bishop early: …b6 sends it to b7, where it outlives the pin.',
        'La dama defiende c3 para preparar e4. Resuelve tu alfil pronto: …b6 lo manda a b7, donde sobrevive a la clavada.',
      ),
      plan: l(
        '…b6, …Bb7, then …Be7 and castle. Your long bishop and the c-file give you real queenside play.',
        '…b6, …Ab7, luego …Ae7 y enroque. Tu alfil largo y la columna c te dan juego real en el flanco de dama.',
      ),
      planArrows: 'b7b6',
      watch: l(
        'Bg5 pins your f6 knight and attacks its guard of e4. …h6 asks the bishop a question it must answer.',
        'Ag5 clava a tu caballo de f6 y ataca su guardia de e4. …h6 le hace al alfil una pregunta que debe responder.',
      ),
      watchArrows: 'c1g5',
      example: {
        moves: 'b6 Nf3 Bb7 Bg5 h6',
        caption: l(
          'They pinned, you asked: the bishop must retreat or trade, and either way your e4 fight continues.',
          'Clavaron y tú preguntaste: el alfil debe retroceder o cambiar, y en ambos casos tu lucha por e4 sigue.',
        ),
      },
    },
    {
      id: 'saemisch',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 a3',
      name: l('a3: they ask your bishop', 'a3: preguntan a tu alfil'),
      you: l(
        'They want the bishop pair and will take doubled pawns for it. You let them: doubled c-pawns are targets for life.',
        'Quieren la pareja de alfiles y aceptarán peones doblados por ella. Los dejas: los peones doblados de c son objetivos de por vida.',
      ),
      plan: l(
        '…Bxc3+! Then castle, …d5 and hit the c-pawns with …Ne8–…c6 or your rooks on the c-file.',
        '¡…Axc3+! Luego enroque, …d5 y ataca los peones de c con …Ce8–…c6 o tus torres en la columna c.',
      ),
      planArrows: 'f8c3',
      watch: l(
        'f3 and e4: they build a big centre before you can punish the pawns. …Ne8 and …f5 fight back on the kingside.',
        'f3 y e4: construyen un gran centro antes de que castigues los peones. …Ce8 y …f5 responden en el flanco de rey.',
      ),
      watchArrows: 'f2f3',
      example: {
        moves: 'Bxc3+ bxc3 O-O d5',
        caption: l(
          'The trade is done: they own two bishops, you own the only weakness in the structure. Time is on your side.',
          'El cambio está hecho: ellos tienen dos alfiles, tú la única debilidad de la estructura. El tiempo está de tu lado.',
        ),
      },
    },
    {
      id: 'rubinstein',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 e3',
      name: l('e3: the Rubinstein', 'e3: la Rubinstein'),
      you: l(
        'They solidify d4 with a pawn and keep every option. Castle first: the centre will open once your pin starts working.',
        'SOLIDIFICAN d4 con un peón y guardan todas las opciones. Enroca primero: el centro se abrirá cuando la clavada empiece a funcionar.',
      ),
      plan: l(
        '…O-O, then …d5 and …c5. Your bishop keeps the pin; their buried c1 bishop is the piece that never wakes up.',
        '…O-O, luego …d5 y …c5. Tu alfil mantiene la clavada; su alfil enterrado de c1 es la pieza que nunca despierta.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Bd3 and O-O: they develop calmly. …d5 fixes the centre before their space advantage grows.',
        'Ad3 y O-O: se desarrollan con calma. …d5 fija el centro antes de que crezca su ventaja de espacio.',
      ),
      watchArrows: 'f1d3',
      example: {
        moves: 'O-O Bd3 d5 Nf3 c5',
        caption: l(
          'The centre is fixed and your pieces are ready: the c5 strike lands while their bishop still sleeps at home.',
          'El centro está fijo y tus piezas listas: el golpe c5 llega mientras su alfil sigue durmiendo en casa.',
        ),
      },
    },
    {
      id: 'e4-blunder',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 e4',
      kind: 'trap',
      name: l('e4?: they forget the pin', 'e4?: olvidan la clavada'),
      you: l(
        'They pushed e4 while your bishop still pins the knight. The centre pawn is simply yours: …Nxe4.',
        'Empujaron e4 con tu alfil aún clavando al caballo. El peón del centro es simplemente tuyo: …Cxe4.',
      ),
      plan: l(
        'You answer …Nxe4! If Qg4 forks g7 and the knight, …Nxc3! keeps the material even with the better position.',
        'Respondes ¡…Cxe4! Si Dg4 da doble amenaza a g7 y al caballo, ¡…Cxc3! mantiene el material igual con mejor posición.',
      ),
      planArrows: 'f6e4',
      example: {
        moves: 'Nxe4 Qg4 Nxc3 Qxg7',
        caption: l(
          'They win the rook, you win the knight: even material, but their queen is offside and your pieces are wide awake.',
          'Ganan la torre, ganas el caballo: material igual, pero su dama está fuera de juego y tus piezas bien despiertas.',
        ),
      },
    },
    {
      id: 'kmoch',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 f3',
      name: l('f3: they weaken their king', 'f3: debilitan a su rey'),
      you: l(
        'They prepare e4 at the cost of the king\u2019s cover. You claim the centre before the pawn arrives: …d5.',
        'Preparan e4 a costa de la cobertura del rey. Reclamas el centro antes de que llegue el peón: …d5.',
      ),
      plan: l(
        'You answer …d5! Then after a3, …Bxc3+ and …c5: their big centre stands on weak squares in front of a loose king.',
        'Respondes ¡…d5! Luego tras a3, …Axc3+ y …c5: su gran centro se alza sobre casillas débiles frente a un rey suelto.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'e4 at all costs: if the centre lands, …dxe4 fxe4 gives you open lines at their exposed king.',
        'e4 a toda costa: si el centro se asienta, …dxe4 fxe4 te da líneas abiertas hacia su rey expuesto.',
      ),
      watchArrows: 'e2e4',
      example: {
        moves: 'd5 a3 Bxc3+ bxc3 c5',
        caption: l(
          'Bishop for doubled pawns again, and now …c5 hits the base: their centre is a target, not an asset.',
          'Alfil por peones doblados otra vez, y ahora …c5 golpea la base: su centro es un objetivo, no un activo.',
        ),
      },
    },
    {
      id: 'bg5-pin',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 Bg5',
      name: l('Bg5: they pin your knight', 'Ag5: clavan a tu caballo'),
      you: l(
        'The pin attacks your f6 knight, the guard of e4. …h6 asks the bishop to declare itself before it does damage.',
        'La clavada ataca a tu caballo de f6, el guardián de e4. …h6 obliga al alfil a declararse antes de que haga daño.',
      ),
      plan: l(
        '…h6! If they retreat, the pin is gone. If they trade, your …Bxc3 plan doubles their pawns anyway.',
        '¡…h6! Si retroceden, la clavada se acabó. Si cambian, tu plan …Axc3 les dobla los peones igualmente.',
      ),
      planArrows: 'h7h6',
      watch: l(
        'Bh4 keeps the pin: then …g5 chases it to g3, where your knight jumps to e4 with tempo.',
        'Ah4 mantiene la clavada: entonces …g5 la persigue hasta g3, donde tu caballo salta a e4 con tempo.',
      ),
      watchArrows: 'c1h4',
      example: {
        moves: 'h6 Bh4 g5 Bg3 Ne4',
        caption: l(
          'The bishop ran all the way to g3, and your knight landed on e4 anyway: the pin bought them nothing.',
          'El alfil corrió hasta g3 y tu caballo aterrizó en e4 igual: la clavada no les compró nada.',
        ),
      },
    },
    {
      id: 'a3-ask',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 b6 Nf3 Bb7 a3',
      name: l('a3: they ask again', 'a3: preguntan otra vez'),
      you: l(
        'Same question, new move: they want your bishop gone. Take on c3 — the queen must recapture and lose its coordination.',
        'La misma pregunta, nueva jugada: quieren tu alfil fuera. Toma en c3: la dama debe recapturar y pierde coordinación.',
      ),
      plan: l(
        'You play …Bxc3+! After Qxc3 you castle and play …d6 and …Nbd7: their queen on c3 blocks their own pieces.',
        'Juegas ¡…Axc3+! Tras Dxc3 te enrocas y juegas …d6 y …Cbd7: su dama en c3 bloquea sus propias piezas.',
      ),
      planArrows: 'f8c3',
      watch: l(
        'The queen on c3 eyes a5 and g7: keep …Rc8 and …Kf8–…Kg8 ready so nothing hangs.',
        'La dama en c3 mira a5 y g7: ten listos …Tc8 y …Rf8–…Rg8 para que nada cuelgue.',
      ),
      watchArrows: 'c3a5',
      example: {
        moves: 'Bxc3+ Qxc3 O-O e3 d6',
        caption: l(
          'They won the bishop pair, but their queen sits on a square their own knight wants. Structure beats material here.',
          'Ganaron la pareja de alfiles, pero su dama se sienta en la casilla que su propio caballo quiere. La estructura vence al material.',
        ),
      },
    },
  ],
}
