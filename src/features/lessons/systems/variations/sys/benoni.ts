import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'benoni',
  root: {
    you: l(
      'You give White the centre wedge on purpose — d5 pawn and all. Your …c5 break and fianchetto make that pawn your target.',
      'Regalas la cuña central a las blancas a propósito, peón d5 incluido. Tu ruptura …c5 y el fianchetto convierten ese peón en tu objetivo.',
    ),
    plan: l(
      'You play …e6 and …c5, take …exd5 cxd5, then build …d6, …g6 and …Bg7 so the b5 break arrives exactly when White feels safe.',
      'Juegas …e6 y …c5, tomas …exd5 cxd5, y luego construyes …d6, …g6 y …Ag7 para que la ruptura b5 llegue justo cuando las blancas se sientan seguras.',
    ),
    planArrows: 'g8f6 e7e6',
  },
  nodes: [
    {
      id: 'c4-space',
      line: 'd4 Nf6 c4',
      name: l('2.c4: the Benoni invitation', '2.c4: la invitación Benoni'),
      you: l(
        'White grabs queenside space and plans the full centre. Your …e6 invites that centre to exist — then attacks it.',
        'Las blancas ganan espacio de dama y planean el centro completo. Tu …e6 invita a que ese centro exista, para luego atacarlo.',
      ),
      plan: l(
        'You play …e6. After Nf3 c5 the fight starts on your terms: White’s centre must prove itself against …cxd4 ideas.',
        'Juegas …e6. Tras Cf3 c5 la lucha empieza en tus términos: el centro blanco debe probarse contra ideas de …cxd4.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'Never fear the space edge: every pawn White pushes in the centre becomes a hook for your …b5 break later.',
        'Nunca temas la ventaja de espacio: cada peón que las blancas avancen en el centro será un gancho para tu ruptura …b5.',
      ),
    },
    {
      id: 'nf3-c5',
      line: 'd4 Nf6 c4 e6 Nf3',
      name: l('3.Nf3: the …c5 strike', '3.Cf3: el golpe …c5'),
      you: l(
        'White completes the classical setup and feels safe. Your …c5 strikes the base of their centre before it settles.',
        'Las blancas completan la estructura clásica y se sienten seguras. Tu …c5 golpea la base de su centro antes de que se asiente.',
      ),
      plan: l(
        'You break …c5 at once. After d5 exd5 cxd5 the Benoni wedge is yours to attack with …d6, …g6 and …b5.',
        'Romperás …c5 enseguida. Tras d5 exd5 cxd5 la cuña Benoni es tuya para atacar con …d6, …g6 y …b5.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'dxc5 is the Semi-Benoni sideline: you recapture …Bxc5 and the centre stays tense instead of ceded.',
        'dxc5 es la línea Semi-Benoni: recapturas …Bxc5 y el centro permanece tenso en vez de cedido.',
      ),
    },
    {
      id: 'd5-wedge',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5',
      name: l('4.d5: the wedge offered', '4.d5: la cuña ofrecida'),
      you: l(
        'White pushes d5 and claims the proud wedge. Your exchange …exd5 accepts the structure you came here to fight.',
        'Las blancas avanzan d5 y reclaman la cuña orgullosa. Tu cambio …exd5 acepta la estructura que viniste a combatir.',
      ),
      plan: l(
        'You capture …exd5, then cxd5 leaves your pawn on d6 as the wedge’s jailer — every White pawn around it is a target.',
        'Capturas …exd5, y luego cxd5 deja tu peón en d6 como carcelero de la cuña: cada peón blanco a su alrededor es un objetivo.',
      ),
      planArrows: 'e6d5',
      watch: l(
        'After cxd5 the d6 pawn looks passive but is the whole system: it fixes White’s centre so …b5 can lever it.',
        'Tras cxd5 el peón d6 parece pasivo pero es todo el sistema: fija el centro blanco para que …b5 lo palanquee.',
      ),
    },
    {
      id: 'nc3-fianchetto',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3',
      name: l('6.Nc3: fianchetto time', '6.Cc3: tiempo de fianchetto'),
      you: l(
        'White develops and supports the wedge. Your …g6 fianchetto eyes the whole centre from g7 while the king stays flexible.',
        'Las blancas se desarrollan y apoyan la cuña. Tu fianchetto …g6 apunta a todo el centro desde g7 mientras el rey sigue flexible.',
      ),
      plan: l(
        'You fianchetto …g6 and castle …O-O via Bg7: the bishop on g7 plus …b5 is the whole Benoni engine in one picture.',
        'Haces fianchetto …g6 y enrocas …O-O vía Ag7: el alfil en g7 más …b5 es todo el motor Benoni en una imagen.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Bf4 looks active but walks into your coming …b5 break with tempo: develop …Bg7 first, break second.',
        'Af4 parece activo pero entra en tu venidera ruptura …b5 con tempo: primero desarrolla …Ag7, luego rompe.',
      ),
    },
    {
      id: 'e4-tension',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4',
      name: l('6.e4: raising the stakes', '6.e4: subiendo la apuesta'),
      you: l(
        'White raises the centre with e4 instead of knight development. Your …g6 answer keeps the same Benoni recipe against it.',
        'Las blancas elevan el centro con e4 en vez de desarrollar el caballo. Tu respuesta …g6 mantiene la misma receta Benoni.',
      ),
      plan: l(
        'You play …g6, castle, and meet the big centre with …a6, …Rb8 and …b5 — the wedge breaks from the side, not the front.',
        'Juegas …g6, enrocas y enfrentas el gran centro con …a6, …Tb8 y …b5: la cuña se rompe por el costado, no por el frente.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'e4-e5 looks crushing but hangs decisions: …Ne5 lands after Nc4 when the centre overextends.',
        'e4-e5 parece aplastante pero cuelga decisiones: …Ce5 aterriza tras Cc4 cuando el centro se sobreextiende.',
      ),
    },
    {
      id: 'bf4-pressure',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4',
      name: l('7.Bf4: developing into pressure', '7.Af4: desarrollándose hacia la presión'),
      you: l(
        'White develops the bishop and eyes your queenside. Your …Bg7 completes the shell and the …b5 break draws near.',
        'Las blancas desarrollan el alfil y apuntan a tu flanco de dama. Tu …Ag7 completa la coraza y la ruptura …b5 se acerca.',
      ),
      plan: l(
        'You fianchetto …Bg7, castle, and prepare …a6-a4 plus …Rb8: the wedge is besieged before White finishes developing.',
        'Haces fianchetto …Ag7, enrocas y preparas …a6-a4 más …Tb8: la cuña está asediada antes de que las blancas terminen de desarrollarse.',
      ),
      planArrows: 'f8g7',
      watch: l(
        'e3 looks solid but blocks nothing important: your …b5 break lever still arrives with full force later.',
        'e3 parece sólido pero no bloquea nada importante: tu ruptura …b5 sigue llegando con fuerza total después.',
      ),
    },
    {
      id: 'a5-break',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bf4 Bg7 e3 O-O Be2 a6 a4 Nbd7 O-O Re8 Nd2 Rb8 a5',
      name: l('a5: the break arrives', 'a5: llega la ruptura'),
      you: l(
        'White probes with a5 and feels the wedge is safe forever. Your …b5 break is the entire system arriving on schedule.',
        'Las blancas prueban con a5 y sienten la cuña segura para siempre. Tu ruptura …b5 es todo el sistema llegando a tiempo.',
      ),
      plan: l(
        'You break …b5. After axb6 Rxb6 the rook lands on the open file and the wedge’s defenders are all targets.',
        'Romperás …b5. Tras axb6 Txb6 la torre aterriza en la columna abierta y los defensores de la cuña son todos objetivos.',
      ),
      planArrows: 'b7b5',
      watch: l(
        'bxa5 recaptures lose the a-file for nothing: your rook takes b6 with tempo and the queenside collapses inward.',
        'bxa5 recaptura pierden la columna a por nada: tu torre toma b6 con tempo y el flanco de dama colapsa hacia adentro.',
      ),
    },
    {
      id: 'dxc5-semi',
      line: 'd4 Nf6 c4 e6 Nf3 c5 dxc5',
      name: l('4.dxc5: the Semi-Benoni', '4.dxc5: la Semi-Benoni'),
      you: l(
        'White refuses the wedge and grabs c5 instead. Your recapture …Bxc5 keeps the centre tense and your pieces active.',
        'Las blancas rechazan la cuña y toman c5 en su lugar. Tu recaptura …Bxc5 mantiene tenso el centro y activas tus piezas.',
      ),
      plan: l(
        'You recapture …Bxc5, castle, and hit the centre with …d5 when White’s knight comes to c3 — tension, not ceded space.',
        'Recapturas …Bxc5, enrocas y golpeas el centro con …d5 cuando el caballo blanco venga a c3: tensión, no espacio cedido.',
      ),
      planArrows: 'f8c5',
      watch: l(
        'The c5 pawn is yours to undermine with …b6 later: Semi-Benoni patience, not Benoni fire, wins this version.',
        'El peón c5 es tuyo para minarlo con …b6 después: paciencia Semi-Benoni, no fuego Benoni, gana esta versión.',
      ),
    },
    {
      id: 'bb2-fianchetto',
      line: 'd4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 Nc3 O-O e3 d5 Be2 Nc6 O-O a6 b3 Be7 cxd5 exd5 Bb2',
      name: l('Bb2: the long diagonal', 'Ab2: la diagonal larga'),
      you: l(
        'White fianchettos against your centre and eyes g7. Your …Be6 develops the last piece and challenges the whole setup.',
        'Las blancas fianchettean contra tu centro y apuntan a g7. Tu …Ae6 desarrolla la última pieza y desafía toda la estructura.',
      ),
      plan: l(
        'You play …Be6, castle in spirit if not in moves, and meet the fianchetto with …d4 breaks once development completes.',
        'Juegas …Ae6, enrocas en espíritu aunque no en jugadas, y enfrentas el fianchetto con rupturas …d4 al completar el desarrollo.',
      ),
      planArrows: 'c8e6',
      watch: l(
        'cxd5 gifts you the centre: after …exd5 your pawns roll and their bishop on b2 watches from the wrong diagonal.',
        'cxd5 te regala el centro: tras …exd5 tus peones avanzan y su alfil en b2 mira desde la diagonal equivocada.',
      ),
    },
    {
      id: 'bd3-alt',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Bd3',
      name: l('Bd3: the quiet bishop', 'Ad3: el alfil tranquilo'),
      you: l(
        'White develops Bd3 instead of Be2 in the e4 line. Your castling …O-O keeps the same Benoni recipe against it.',
        'Las blancas desarrollan Ad3 en vez de Ae2 en la línea e4. Tu enroque …O-O mantiene la misma receta Benoni contra ella.',
      ),
      plan: l(
        'You castle …O-O, then …a6 and …Rb8 prepare …b5 — the wedge breaks from the side regardless of bishop choice.',
        'Enrocas …O-O, luego …a6 y …Tb8 preparan …b5: la cuña se rompe por el costado sin importar el alfil elegido.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Bd3 looks solid but watches nothing your …b5 break does not already answer.',
        'Ad3 parece sólido pero no vigila nada que tu ruptura …b5 no responda ya.',
      ),
    },
    {
      id: 'be2-main',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2',
      name: l('Be2: the waiting bishop', 'Ae2: el alfil en espera'),
      you: l(
        'White develops Be2 and waits. Your castling …O-O is the Benoni answer: complete the shell, break later.',
        'Las blancas desarrollan Ae2 y esperan. Tu enroque …O-O es la respuesta Benoni: completa la coraza, rompe después.',
      ),
      plan: l(
        'You castle …O-O, then …Re8 and …a6: the b5 break is prepared while White’s centre still breathes your air.',
        'Enrocas …O-O, luego …Te8 y …a6: la ruptura b5 está preparada mientras el centro blanco aún respira tu aire.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'O-O next changes nothing essential: your …b5 break arrives on schedule against either king address.',
        'O-O a continuación no cambia nada esencial: tu ruptura …b5 llega a tiempo contra cualquier dirección del rey.',
      ),
    },
    {
      id: 'oo-re8',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O O-O',
      name: l('O-O: castling into the break', 'O-O: enrocar hacia la ruptura'),
      you: l(
        'White castles kingside and feels finished. Your rook lift …Re8 lines up behind the wedge for the coming break.',
        'Las blancas enrocan corto y se sienten terminadas. Tu subida …Te8 se alinea tras la cuña para la ruptura venidera.',
      ),
      plan: l(
        'You play …Re8, then …a6 and …Rb8: every defender of the wedge gets challenged before White can consolidate.',
        'Juegas …Te8, luego …a6 y …Tb8: cada defensor de la cuña será desafiado antes de que las blancas consoliden.',
      ),
      planArrows: 'h8e8',
      watch: l(
        'd5 next from White walks into …cxd5 cxd5 exchanges you welcome: the wedge was always your target, not their weapon.',
        'd5 a continuación entra en cambios …cxd5 cxd5 que recibes bien: la cuña siempre fue tu objetivo, no su arma.',
      ),
    },
    {
      id: 'e5-wedge-b',
      line: 'd4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 e4 g6 Nc3 Bg7 Be2 O-O e5',
      name: l('e5: the wedge push', 'e5: el avance de la cuña'),
      you: l(
        'White pushes e5 and raises the tension. Your counter …c6 undermines the wedge exactly as Benoni theory prescribes.',
        'Las blancas avanzan e5 y suben la tensión. Tu contra …c6 mina la cuña justo como prescribe la teoría Benoni.',
      ),
      plan: l(
        'You play …c6. After …Ne5 ideas and …b5, the wedge pawns fall in the order your pieces attack them.',
        'Juegas …c6. Tras ideas de …Ce5 y …b5, los peones de la cuña caen en el orden en que tus piezas los atacan.',
      ),
      planArrows: 'c7c6',
      watch: l(
        'dxe5 trades the wedge for your centre: keep pawns on e5’s neighbours and let …c6 do the demolition.',
        'dxe5 cambia la cuña por tu centro: conserva los peones vecinos de e5 y deja que …c6 haga la demolición.',
      ),
    },
    {
      id: 'semi-nc3',
      line: 'd4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 Nc3',
      name: l('Nc3: the Semi develops', 'Cc3: se desarrolla la Semi'),
      you: l(
        'White develops Nc3 in the Semi-Benoni and eyes the centre. Your castling …O-O keeps the tension White must resolve.',
        'Las blancas desarrollan Cc3 en la Semi-Benoni y apuntan al centro. Tu enroque …O-O mantiene la tensión que las blancas deben resolver.',
      ),
      plan: l(
        'You castle …O-O, then …d5 strikes the centre the moment development allows — Semi patience, Benoni fire.',
        'Enrocas …O-O, luego …d5 golpea el centro en cuanto el desarrollo lo permite: paciencia Semi, fuego Benoni.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'e3 looks solid but invites …d5 cxd5 tension you welcome: the centre stays yours to break, not theirs to keep.',
        'e3 parece sólido pero invita tensión …d5 cxd5 que recibes bien: el centro sigue siendo tuyo para romper, no suyo para conservar.',
      ),
    },
    {
      id: 'semi-b4',
      line: 'd4 Nf6 c4 e6 Nf3 c5 dxc5 Bxc5 b4',
      name: l('b4: holding the pawn', 'b4: sosteniendo el peón'),
      you: l(
        'White holds c5 with b4 and grabs queenside space. Your castling …O-O ignores the pawn and develops with tempo.',
        'Las blancas sostienen c5 con b4 y ganan espacio de dama. Tu enroque …O-O ignora el peón y desarrolla con tempo.',
      ),
      plan: l(
        'You castle …O-O, then …a6 and …b6 undermine b4: the pawn White grabbed becomes the target White defends.',
        'Enrocas …O-O, luego …a6 y …b6 minan b4: el peón que las blancas tomaron se vuelve el objetivo que deben defender.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'b5 next walks into …a6! winning the pawn back: never chase the queenside with pawns you cannot hold.',
        'b5 a continuación entra en …a6! recuperando el peón: nunca persigas el flanco de dama con peones que no puedes sostener.',
      ),
    },
  ],
}
