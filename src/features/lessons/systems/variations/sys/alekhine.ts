import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'alekhine',
  root: {
    you: l(
      'You do not fear the e5 wedge — you invited it. Your knight retreats to d5 and your centre counterplay decides the middlegame.',
      'No temes el peón e5: lo invitaste. Tu caballo retrocede a d5 y tu contrajuego central decide el medio juego.',
    ),
    plan: l(
      'You undermine the wedge with …d6 and …dxe5, then fight the centre with …g6, …c6 and …c5 ideas. Their space is a loan with interest due.',
      'Minas el peón avanzado con …d6 y …dxe5, y luego luchas por el centro con …g6, …c6 e ideas de …c5. Su espacio es un préstamo con intereses.',
    ),
    planArrows: 'g8f6 d7d5',
  },
  nodes: [
    {
      id: 'e5-wedge',
      line: 'e4 Nf6 e5',
      name: l('2.e5: the wedge you wanted', '2.e5: el peón que querías'),
      you: l(
        'White pushes e5 and claims space, but the pawn has no defenders yet. Your knight retreats with tempo-gaining poison.',
        'Las blancas avanzan e5 y ganan espacio, pero el peón aún no tiene defensores. Tu caballo retrocede con veneno.',
      ),
      plan: l(
        'You retreat …Nd5, attacking the pawn and daring White to defend a wedge your pieces will undermine move by move.',
        'Retrocedes …Cd5, atacas el peón y retas a las blancas a defender una cuña que tus piezas minarán jugada a jugada.',
      ),
      planArrows: 'f6d5',
      watch: l(
        'The pawn looks strong, but every defender of e5 costs White a tempo you will spend on counterplay.',
        'El peón parece fuerte, pero cada defensor de e5 cuesta un tiempo que gastarás en contrajuego.',
      ),
    },
    {
      id: 'd4-main',
      line: 'e4 Nf6 e5 Nd5 d4',
      name: l('3.d4: the classical challenge', '3.d4: el desafío clásico'),
      you: l(
        'White builds the full centre with d4. Your answer claims the same squares fight: …d6 first, then the pawn exchange.',
        'Las blancas construyen el centro completo con d4. Tu respuesta reclama la misma lucha: primero …d6, luego el cambio.',
      ),
      plan: l(
        'You play …d6, support the attack on e5, and after dxe5 your pieces pour into the centre White vacated.',
        'Juegas …d6, apoyas el ataque a e5 y, tras dxe5, tus piezas ocupan el centro que las blancas dejaron.',
      ),
      planArrows: 'd7d6',
      watch: l(
        'If White defends e5 forever you win the tempo war; the exchange …dxe5 always comes with development.',
        'Si las blancas defienden e5 para siempre, ganas la guerra de tiempos; el cambio …dxe5 siempre trae desarrollo.',
      ),
    },
    {
      id: 'nc3-capture',
      line: 'e4 Nf6 e5 Nd5 Nc3',
      name: l('3.Nc3: defend it or lose it', '3.Cc3: defiéndelo o piérdelo'),
      you: l(
        'White defends the wedge knight instead of building the centre. You simply take the defender and occupy everything.',
        'Las blancas defienden el peón con el caballo en vez de construir el centro. Tú simplemente tomas al defensor y ocupas todo.',
      ),
      plan: l(
        'You capture …Nxc3, wreck the pawn structure, and answer d5 next — the centre becomes yours, not theirs.',
        'Capturas …Cxc3, rompes su estructura y respondes d5 enseguida: el centro pasa a ser tuyo.',
      ),
      planArrows: 'd5c3',
      watch: l(
        'Both recaptures face …d5. Your doubled pawns are targets; yours are a battering ram against their weak centre.',
        'Ambas recapturas afrontan …d5. Sus peones doblados son objetivos; los tuyos, un ariete contra su centro débil.',
      ),
    },
    {
      id: 'c4-chase',
      line: 'e4 Nf6 e5 Nd5 c4',
      name: l('3.c4: chasing your knight', '3.c4: persiguiendo a tu caballo'),
      you: l(
        'White chases your knight and grabs queenside space. You retreat and let their own pawn become the next target.',
        'Las blancas persiguen a tu caballo y ganan espacio en la dama. Tú retrocedes y permites que su propio peón sea el siguiente objetivo.',
      ),
      plan: l(
        'You retreat …Nb6, inviting c5, then strike the overextended chain with …b6 and …Bb7 pressure on the weaknesses.',
        'Retrocedes …Cb6, invitas c5 y luego golpeas la cadena sobreextendida con …b6 y presión de …Bb7 sobre las debilidades.',
      ),
      planArrows: 'd5b6',
      watch: l(
        'The c5 pawn looks proud but bends: …b6 undermines it and the bishop on b7 watches the whole diagonal.',
        'El peón c5 parece orgulloso pero se dobla: …b6 lo mina y el alfil de b7 vigila toda la diagonal.',
      ),
    },
    {
      id: 'nf3-exchange',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3',
      name: l('4.Nf3: the exchange test', '4.Cf3: la prueba del cambio'),
      you: l(
        'White develops and asks how you take on e5. Your exchange …dxe5 opens the centre for your bishops, not theirs.',
        'Las blancas se desarrollan y preguntan cómo tomas en e5. Tu cambio …dxe5 abre el centro para tus alfiles, no para los suyos.',
      ),
      plan: l(
        'You capture …dxe5. If Nxe5, the Kengis shell …g6 follows; if dxe5, your bishop pins and hits the weak pawn.',
        'Capturas …dxe5. Si Cxe5, sigue la coraza Kengis …g6; si dxe5, tu alfil clava y ataca el peón débil.',
      ),
      planArrows: 'd6e5',
      watch: l(
        'You decide which recapture to punish: the wrong choice walks into your prepared …g6 or …Bg4.',
        'Tú decides qué recaptura castigar: la elección equivocada entra en tus estructuras preparadas de …g6 o …Bg4.',
      ),
    },
    {
      id: 'kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5',
      name: l('5.Nxe5: meet the Kengis', '5.Cxe5: recibe el Kengis'),
      you: l(
        'White recaptures with the knight, keeping the outpost. Your fianchetto …g6 is Burgess’s modern answer: the knight is a target, not a trophy.',
        'Las blancas recapturan con el caballo y conservan el puesto avanzado. Tu fianchetto …g6 es la respuesta moderna de Burgess: el caballo es un objetivo, no un trofeo.',
      ),
      plan: l(
        'You play …g6, castle the bishop behind it, and challenge the knight with …Nd7 and …c5 breaks on your terms.',
        'Juegas …g6, enrocas el alfil tras él y desafías al caballo con …Cd7 y rupturas …c5 en tus términos.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Never grab with …Nxe5 tricks too early: …c6 first keeps the knight honest and the centre yours to break.',
        'Nunca captures con trucos de …Cxe5 demasiado pronto: primero …c6 mantiene honesto al caballo y el centro a tu alcance.',
      ),
    },
    {
      id: 'dxe5-pin',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 dxe5',
      name: l('5.dxe5: the pawn recapture', '5.dxe5: la recaptura con peón'),
      you: l(
        'White recaptures with the pawn and keeps a cramp on your position. Your pin …Bg4 makes that pawn weak, not proud.',
        'Las blancas recapturan con el peón y mantienen presión sobre tu posición. Tu clavada …Bg4 vuelve débil a ese peón.',
      ),
      plan: l(
        'You pin …Bg4, trade on f3, and play …e6: the e5 pawn loses defenders faster than you lose space.',
        'Clavas …Bg4, cambias en f3 y juegas …e6: el peón e5 pierde defensores más rápido de lo que tú pierdes espacio.',
      ),
      planArrows: 'c8g4',
      watch: l(
        'Do not play the automatic …g6 here — Burgess warns 6.Bc4 c6 7.Nc3 makes the pin version the correct order.',
        'No juegues el automático …g6 aquí: Burgess advierte que 6.Ac4 c6 7.Cc3 hace de la clavada el orden correcto.',
      ),
    },
    {
      id: 'bc4-kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4',
      name: l('6.Bc4: attacking the shell', '6.Ac4: atacando la coraza'),
      you: l(
        'White develops the bishop and eyes your knight and f7. Your solid …c6 covers d5 and prepares the central break.',
        'Las blancas desarrollan el alfil y apuntan a tu caballo y a f7. Tu sólido …c6 cubre d5 y prepara la ruptura central.',
      ),
      plan: l(
        'You play …c6, castle behind the fianchetto, and meet Re1 with …O-O and …Be6 — the Kengis shell holds everything.',
        'Juegas …c6, enrocas tras el fianchetto y respondes a Te1 con …O-O y …Ae6: la coraza Kengis lo sostiene todo.',
      ),
      planArrows: 'c7c6',
      watch: l(
        'Their bishop looks active but attacks nothing real; your …c5 break later makes it retreat with loss of time.',
        'Su alfil parece activo pero no ataca nada real; tu ruptura …c5 luego lo hará retroceder perdiendo un tiempo.',
      ),
    },
    {
      id: 'bxc3-centre',
      line: 'e4 Nf6 e5 Nd5 Nc3 Nxc3 bxc3',
      name: l('4.bxc3: grab the centre', '4.bxc3: toma el centro'),
      you: l(
        'White opens the b-file but weakens c3 and the centre. Your …d5 claims everything White just loosened.',
        'Las blancas abren la columna b pero debilitan c3 y el centro. Tu …d5 reclama todo lo que acaban de aflojar.',
      ),
      plan: l(
        'You play …d5 and …c5, hitting d4 before it settles. Their doubled pawns become targets, yours become a wall.',
        'Juegas …d5 y …c5, golpeas d4 antes de que se asiente. Sus peones doblados serán objetivos; los tuyos, un muro.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'The c-file looks open for them, but your centre breaks come first — …c5 hits before their rooks arrive.',
        'La columna c parece abierta para ellos, pero tus rupturas centrales llegan primero: …c5 golpea antes de que lleguen sus torres.',
      ),
    },
    {
      id: 'dxc3-centre',
      line: 'e4 Nf6 e5 Nd5 Nc3 Nxc3 dxc3',
      name: l('4.dxc3: opened queenside', '4.dxc3: flanco de dama abierto'),
      you: l(
        'White recaptures toward the centre and opens lines, but your …d5 meets the challenge before their pieces coordinate.',
        'Las blancas recapturan hacia el centro y abren líneas, pero tu …d5 acepta el desafío antes de que coordinen sus piezas.',
      ),
      plan: l(
        'You play …d5 and …c6, then expand queenside with …b5 and …c5 while their king is still deciding where to live.',
        'Juegas …d5 y …c6, y luego te expandes con …b5 y …c5 mientras su rey aún decide dónde vivir.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Their Qf3 looks aggressive but loses time; your queenside majority arrives faster than their kingside ideas.',
        'Su Df3 parece agresiva pero pierde tiempo; tu mayoría de dama llega más rápido que sus ideas de rey.',
      ),
    },
    {
      id: 'chase-bc4',
      line: 'e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4',
      name: l('Bc4: the chase continues', 'Ac4: la persecución sigue'),
      you: l(
        'White develops the bishop and keeps chasing your knight. Your …e6 supports the knight on d5 and prepares …f6 breaks.',
        'Las blancas desarrollan el alfil y siguen persiguiendo a tu caballo. Tu …e6 apoya al caballo en d5 y prepara rupturas …f6.',
      ),
      plan: l(
        'You play …e6. The knight stays flexible on d5, and …Nxc3 tactics arrive the moment White commits Nc3.',
        'Juegas …e6. El caballo se mantiene flexible en d5, y las tácticas …Cxc3 llegan en cuanto las blancas comprometan Cc3.',
      ),
      planArrows: 'c7e6',
      watch: l(
        'c5 looks strong but bends to …b6: your bishop on b7 will watch the whole weakened queenside.',
        'c5 parece fuerte pero se dobla con …b6: tu alfil en b7 vigilará todo el flanco de dama debilitado.',
      ),
    },
    {
      id: 'chase-nc3',
      line: 'e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Nc3',
      name: l('Nc3: the chase commits', 'Cc3: la persecución se compromete'),
      you: l(
        'White commits Nc3 in the chase instead of developing Bc4. Your …e6 keeps every central capture ready to play.',
        'Las blancas comprometen Cc3 en la persecución en vez de desarrollar Ac4. Tu …e6 mantiene lista cada captura central.',
      ),
      plan: l(
        'You play …e6, then …Nxc3 when d4 comes: the doubled pawns are targets, and …b6 undermines c5 next.',
        'Juegas …e6 y luego …Cxc3 cuando venga d4: los peones doblados son objetivos, y …b6 mina c5 a continuación.',
      ),
      planArrows: 'c7e6',
      watch: l(
        'd4 looks like the point of the chase, but …Nxc3 bxc3 leaves their centre as your permanent target.',
        'd4 parece el sentido de la persecución, pero …Cxc3 bxc3 deja su centro como tu objetivo permanente.',
      ),
    },
    {
      id: 'nc3-alt',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nc3',
      name: l('4.Nc3: capture the defender', '4.Cc3: captura al defensor'),
      you: l(
        'White defends the wedge with Nc3 instead of Nf3. Your …Nxc3 bxc3 dxe5! synthesis wins the centre race at once.',
        'Las blancas defienden la cuña con Cc3 en vez de Cf3. Tu síntesis …Cxc3 bxc3 dxe5! gana enseguida la carrera central.',
      ),
      plan: l(
        'You capture …Nxc3 and strike …dxe5: the doubled pawns fall behind while your pieces land in the centre first.',
        'Capturas …Cxc3 y golpeas …dxe5: los peones doblados quedan atrás mientras tus piezas llegan primero al centro.',
      ),
      planArrows: 'd5c3',
      watch: l(
        'Neither book covers 4.Nc3 deeply: the consistent …Nxc3 dxe5 idea is the safe repertoire answer here.',
        'Ningún libro cubre 4.Cc3 en profundidad: la idea constante …Cxc3 dxe5 es la respuesta segura de repertorio aquí.',
      ),
    },
    {
      id: 'c4-kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 c4',
      name: l('6.c4: squeezing the Kengis', '6.c4: presionando el Kengis'),
      you: l(
        'White squeezes with c4 instead of developing Bc4. Your retreat …Nb6 invites the overextension and eyes c4.',
        'Las blancas presionan con c4 en vez de desarrollar Ac4. Tu retirada …Cb6 invita la sobreextensión y apunta a c4.',
      ),
      plan: l(
        'You play …Nb6. After Be3 Bg7 Nc3 c5! the centre breaks on schedule and dxe5 neighbours fall in order.',
        'Juegas …Cb6. Tras Ae3 Ag7 Cc3 c5! el centro se rompe a tiempo y los vecinos de dxe5 caen en orden.',
      ),
      planArrows: 'd5b6',
      watch: l(
        'c4-c5 looks crushing but bends to …b6: the pawn chain White built becomes your lever target.',
        'c4-c5 parece aplastante pero se dobla con …b6: la cadena de peones blanca se vuelve tu objetivo de palanca.',
      ),
    },
    {
      id: 'nd2-kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Nd2',
      name: l('Nd2: the quiet challenge', 'Cd2: el desafío tranquilo'),
      you: l(
        'White challenges the knight quietly with Nd2 instead of Re1. Your castling …O-O completes the Kengis shell first.',
        'Las blancas desafían al caballo en silencio con Cd2 en vez de Te1. Tu enroque …O-O completa primero la coraza Kengis.',
      ),
      plan: l(
        'You castle …O-O, then …Nd7 and …c5 challenge e5 on your schedule — the knight retreats exactly when you choose.',
        'Enrocas …O-O, luego …Cd7 y …c5 desafían e5 en tu horario: el caballo retrocede justo cuando tú eliges.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Nf3 next looks natural but walks into …c5 dxe5 pressure: your centre break arrives before their pieces coordinate.',
        'Cf3 a continuación parece natural pero entra en presión …c5 dxe5: tu ruptura central llega antes de que coordinen sus piezas.',
      ),
    },
    {
      id: 're1-kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1',
      name: l('Re1: the rook lift', 'Te1: la subida de torre'),
      you: l(
        'White lifts the rook to e1 and asks about e5 directly. Your castling …O-O keeps the shell and the tempo battle yours.',
        'Las blancas suben la torre a e1 y preguntan directamente por e5. Tu enroque …O-O mantiene la coraza y la batalla de tempos a tu favor.',
      ),
      plan: l(
        'You castle …O-O. After Bb3 Be6 the Kengis structure stands complete: knight challenged, centre break prepared.',
        'Enrocas …O-O. Tras Ab3 Ae6 la estructura Kengis queda completa: caballo desafiado y ruptura central preparada.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Re1 looks threatening but attacks a pawn defended by …g6 ideas: castling first ignores the stare completely.',
        'Te1 parece amenazante pero ataca un peón defendido por ideas de …g6: enrocar primero ignora la mirada por completo.',
      ),
    },
  ],
}
