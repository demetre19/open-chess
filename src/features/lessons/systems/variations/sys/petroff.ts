import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'petroff',
  root: {
    you: l(
      'You do not defend e5 passively. You counterattack e4, force White to prove the centre, and trust your healthier structure.',
      'No defiendes e5 pasivamente. Contraatacas e4, obligas a las blancas a probar el centro y confías en tu estructura más sana.',
    ),
    plan: l(
      'You play …e5 and …Nf6. Against Nxe5, question the knight with …d6 before taking e4; against d4, strike with …Nxe4.',
      'Juegas …e5 y …Cf6. Contra Cxe5, interroga al caballo con …d6 antes de tomar e4; contra d4, golpea con …Cxe4.',
    ),
    planArrows: 'e7e5 g8f6',
  },
  nodes: [
    {
      id: 'italian-bishop',
      line: 'e4 e5 Nf3 Nf6 Bc4',
      name: l('Bc4: the premature bishop', 'Ac4: el alfil prematuro'),
      you: l(
        'They copy an Italian setup and leave e4 undefended. You can take the centre pawn before their attacking shell exists.',
        'Copian la italiana y dejan e4 indefenso. Puedes tomar el peón central antes de que exista su coraza de ataque.',
      ),
      plan: l(
        'You take …Nxe4, accept the gambit after Nc3, and secure everything with the key …f6 before developing.',
        'Tomas …Cxe4, aceptas el gambito tras Cc3 y aseguras todo con la clave …f6 antes de desarrollar.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Their only idea is speed against f7. Never develop carelessly while Ng5 is still possible.',
        'Su única idea es velocidad contra f7. Nunca desarrolles descuidadamente mientras Cg5 sea posible.',
      ),
    },
    {
      id: 'three-knights',
      line: 'e4 e5 Nf3 Nf6 Nc3',
      name: l('Nc3: the Four Knights invite', 'Cc3: la invitación a Cuatro Caballos'),
      you: l(
        'They invite symmetrical Four Knights play. You can remain a Petroff player instead of entering their quiet mirror game.',
        'Invitan al juego simétrico de Cuatro Caballos. Puedes seguir siendo petroffista en vez de entrar en su espejo tranquilo.',
      ),
      plan: l(
        'You pin with …Bb4, castle fast, put a rook on e8 and win back e5 while damaging their queenside structure.',
        'Clavas con …Ab4, enrocas rápido, pones una torre en e8 y recuperas e5 dañando su estructura de dama.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'Nxe5 wins a pawn only temporarily. Your e-file pressure means the knight must retreat and the loan is repaid.',
        'Cxe5 gana un peón solo temporalmente. Tu presión en la columna e obliga al caballo a retirarse y el préstamo se paga.',
      ),
    },
    {
      id: 'knight-takes',
      line: 'e4 e5 Nf3 Nf6 Nxe5',
      name: l('Nxe5: the critical capture', 'Cxe5: la captura crítica'),
      you: l(
        'They take e5 and test whether you know the Petroff order. Grabbing e4 now walks into the oldest trap in the opening.',
        'Toman e5 y prueban si conoces el orden Petroff. Tomar e4 ahora cae en la trampa más antigua de la apertura.',
      ),
      plan: l(
        'You question the knight with …d6 first. Only after it retreats do you take e4 and equalize with a healthy centre.',
        'Interrogas primero al caballo con …d6. Solo cuando retrocede tomas e4 e igualas con un centro sano.',
      ),
      planArrows: 'd7d6',
      watch: l(
        'The premature …Nxe4 is met by Qe2 and discovered-check tricks. Move order is not decoration here.',
        'El prematuro …Cxe4 recibe De2 y trucos de descubierto. El orden de jugadas no es decoración aquí.',
      ),
    },
    {
      id: 'modern-strike',
      line: 'e4 e5 Nf3 Nf6 d4',
      name: l('d4: the modern strike', 'd4: el golpe moderno'),
      you: l(
        'They attack your centre before taking anything. The loose timing still lets you counterattack e4 immediately.',
        'Atacan tu centro antes de tomar nada. Esa sincronización suelta aún te permite contraatacar e4 de inmediato.',
      ),
      plan: l(
        'You jump …Nxe4, anchor with …d5, trade the knight that challenges you and hit the chain with …c5.',
        'Saltas …Cxe4, anclas con …d5, cambias el caballo que te desafía y golpeas la cadena con …c5.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Passive …exd4 concedes the centre. Your counterattack is the point; do not become a defender without need.',
        'El pasivo …exd4 concede el centro. Tu contraataque es la clave; no te vuelvas defensor sin necesidad.',
      ),
    },
    {
      id: 'knight-retreat',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3',
      name: l('Nf3: the knight retreats', 'Cf3: el caballo retrocede'),
      you: l(
        'Their knight leaves e5 and the e-file is clear. Your capture on e4 is now safe because the tactical trick has vanished.',
        'Su caballo deja e5 y la columna e queda despejada. Tu captura en e4 ya es segura porque el truco táctico desapareció.',
      ),
      plan: l(
        'You take …Nxe4. Then read White’s fifth move: trade against Nc3, anchor with …d5 against d4 or Bd3.',
        'Tomas …Cxe4. Luego lee la quinta blanca: cambia contra Cc3 y ancla con …d5 contra d4 o Ad3.',
      ),
      planArrows: 'f6e4',
    },
    {
      id: 'cochrane',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7',
      kind: 'trap',
      name: l('Nxf7: the Cochrane sacrifice', 'Cxf7: el sacrificio Cochrane'),
      you: l(
        'They sacrifice a knight for pawns and your king’s walk. You are material up, so accuracy matters more than fear.',
        'Sacrifican un caballo por peones y el paseo de tu rey. Tienes material de más, así que la precisión importa más que el miedo.',
      ),
      plan: l(
        'You take …Kxf7, then answer both d4 and Nc3 with …c5 so their dream centre never becomes a rolling mass.',
        'Tomas …Rxf7 y respondes tanto a d4 como a Cc3 con …c5 para que su centro soñado nunca ruede.',
      ),
      planArrows: 'e8f7',
      watch: l(
        'Their compensation depends on central pawns advancing together. If you freeze them, the missing piece tells later.',
        'Su compensación depende de que los peones centrales avancen juntos. Si los congelas, la pieza de menos pesará.',
      ),
    },
    {
      id: 'millennium-bishop',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bd3',
      name: l('Bd3: attack the knight', 'Ad3: atacar al caballo'),
      you: l(
        'They attack your advanced knight but block their own d-pawn. You can keep the outpost instead of retreating meekly.',
        'Atacan tu caballo avanzado pero bloquean su propio peón d. Puedes conservar el puesto en vez de retirarte sumiso.',
      ),
      plan: l(
        'You support it with …d5, develop …Be7 and castle. Their slow c3, Bc2 and d4 plan gives you easy central play.',
        'Lo apoyas con …d5, desarrollas …Ae7 y enrocas. Su lento plan c3, Ac2 y d4 te da juego central fácil.',
      ),
      planArrows: 'd7d5',
    },
    {
      id: 'nimzowitsch-trade',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3',
      name: l('Nc3: the modern trade', 'Cc3: el cambio moderno'),
      you: l(
        'They challenge your knight and offer a deal: speed and long castling for you, doubled c-pawns and the endgame for you.',
        'Desafían tu caballo y ofrecen un trato: velocidad y enroque largo para ellos, peones c doblados y final para ti.',
      ),
      plan: l(
        'You take …Nxc3, develop …Be7, castle and read their bishop: …Nc5 against Bf4, …Nf6 against Be3.',
        'Tomas …Cxc3, desarrollas …Ae7, enrocas y lees su alfil: …Cc5 contra Af4, …Cf6 contra Ae3.',
      ),
      planArrows: 'e4c3',
      watch: l(
        'Do not retreat just to keep a proud knight. Their development speed becomes dangerous when you waste the tempo.',
        'No retrocedas solo por conservar un caballo orgulloso. Su velocidad de desarrollo se vuelve peligrosa si pierdes el tiempo.',
      ),
    },
    {
      id: 'classical-centre',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4',
      name: l('d4: the classical centre', 'd4: el centro clásico'),
      you: l(
        'They build a full centre instead of trading your knight. You need your own anchor before their space becomes pressure.',
        'Construyen un centro completo en vez de cambiar tu caballo. Necesitas tu propio ancla antes de que su espacio pese.',
      ),
      plan: l(
        'You play …d5, …Bd6, castle and support everything with …c6. Later …Na6 can ignore attacks on the knight.',
        'Juegas …d5, …Ad6, enrocas y apoyas todo con …c6. Luego …Ca6 puede ignorar ataques al caballo.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'c4 questions d5 while Qc2 questions e4. Solid development first makes both questions harmless.',
        'c4 cuestiona d5 mientras Dc2 cuestiona e4. El desarrollo sólido primero vuelve inofensivas ambas preguntas.',
      ),
    },
    {
      id: 'bishop-e3',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3',
      name: l('Be3: the flexible bishop', 'Ae3: el alfil flexible'),
      you: l(
        'Their bishop protects nothing important on c7 and stays flexible. Your knight should keep flexibility too rather than jump early.',
        'Su alfil no protege nada importante en c7 y queda flexible. Tu caballo también debe conservar flexibilidad en vez de saltar pronto.',
      ),
      plan: l(
        'You castle, bring the knight through d7 to f6, then hit with …c5 and build …Qa5, …Rb8 and …b5.',
        'Enrocas, llevas el caballo por d7 a f6, luego golpeas con …c5 y construyes …Da5, …Tb8 y …b5.',
      ),
      planArrows: 'e8g8',
    },
    {
      id: 'bishop-f4',
      line: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Bf4',
      name: l('Bf4: the active bishop', 'Af4: el alfil activo'),
      you: l(
        'Their bishop eyes c7 and supports long castling. It also gives your knight a clear route because c5 becomes active and safe.',
        'Su alfil mira c7 y apoya el enroque largo. También da a tu caballo una ruta clara porque c5 queda activo y seguro.',
      ),
      plan: l(
        'You castle, play …Nd7 and jump …Nc5. Then …c5 starts the queenside offensive against their long-castled king.',
        'Enrocas, juegas …Cd7 y saltas …Cc5. Luego …c5 inicia la ofensiva de dama contra su rey enrocado largo.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Opposite-side castling is a race. Do not admire their attack; your queenside pawn wave must begin at once.',
        'Los enroques opuestos son una carrera. No admires su ataque; tu oleada de peones de dama debe empezar ya.',
      ),
    },
    {
      id: 'center-bishop',
      line: 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3',
      name: l('Bd3: keep the bishop active', 'Ad3: conservar el alfil activo'),
      you: l(
        'They develop actively and attack your knight before closing the centre. Your answer is still a bold central anchor.',
        'Desarrollan activamente y atacan tu caballo antes de cerrar el centro. Tu respuesta sigue siendo un ancla central audaz.',
      ),
      plan: l(
        'You play …d5. After dxe5 the knight lands on c5 with tempo, trades for the bishop, and …f6 becomes your break.',
        'Juegas …d5. Tras dxe5 el caballo llega a c5 con tiempo, se cambia por el alfil y …f6 es tu ruptura.',
      ),
      planArrows: 'd7d5',
    },
    {
      id: 'knight-grab',
      line: 'e4 e5 Nf3 Nf6 d4 Nxe4 Nxe5',
      kind: 'trap',
      name: l('Nxe5: the greedy knight', 'Cxe5: el caballo codicioso'),
      you: l(
        'They grab a pawn while their king is still in the centre. You can use the open e-file before the knight escapes.',
        'Toman un peón con su rey aún en el centro. Puedes usar la columna e abierta antes de que escape el caballo.',
      ),
      plan: l(
        'You play …d5, and if Nxf7 greedily then …Qe7 gives check while attacking the knight. It simply falls.',
        'Juegas …d5; si Cxf7 es codicioso, …De7 da jaque y ataca al caballo. Simplemente cae.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Do not chase material before giving the check. The open e-file is the mechanism that makes the refutation work.',
        'No persigas material antes de dar el jaque. La columna e abierta es el mecanismo que hace funcionar la refutación.',
      ),
    },
    {
      id: 'modern-close',
      line: 'e4 e5 Nf3 Nf6 d4 Nxe4 dxe5',
      name: l('dxe5: close the centre', 'dxe5: cerrar el centro'),
      you: l(
        'They close the centre and keep extra space, but your knight is not driven away yet. You can give it a firm anchor.',
        'Cierran el centro y conservan espacio extra, pero tu caballo aún no es expulsado. Puedes darle un ancla firme.',
      ),
      plan: l(
        'You play …d5, trade the challenging knight after Nbd2, and hit the chain with the essential …c5.',
        'Juegas …d5, cambias el caballo desafiante tras Cbd2 y golpeas la cadena con la esencial …c5.',
      ),
      planArrows: 'd7d5',
    },
    {
      id: 'bishop-recapture',
      line: 'e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Bxd2',
      name: l('Bxd2: the quiet recapture', 'Axd2: la recaptura tranquila'),
      you: l(
        'They recapture quietly and keep the queen off the centre. This tests you less, so simple development is fully sufficient.',
        'Retoman con calma y mantienen la dama fuera del centro. Esto te exige menos, así que el desarrollo simple basta.',
      ),
      plan: l(
        'You develop …Be7, hit anyway with …c5 after Bd3, and use …Nc6 to pressure e5 and d4.',
        'Desarrollas …Ae7, golpeas igualmente con …c5 tras Ad3 y usas …Cc6 para presionar e5 y d4.',
      ),
      planArrows: 'f8e7',
    },
    {
      id: 'queen-recapture',
      line: 'e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nxd2 Qxd2',
      name: l('Qxd2: the active recapture', 'Dxd2: la recaptura activa'),
      you: l(
        'They keep both bishops and centralize the queen, but have no time to consolidate the pawn chain if you strike now.',
        'Conservan los dos alfiles y centralizan la dama, pero no tienen tiempo de consolidar la cadena si golpeas ahora.',
      ),
      plan: l(
        'You hit with …c5. If c4 squeezes, push …d4, develop …Nc6 and finish with …Be7 before choosing your king.',
        'Golpeas con …c5. Si c4 aprieta, avanza …d4, desarrolla …Cc6 y completa con …Ae7 antes de elegir tu rey.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'The e5 pawn is a permanent target once development is finished. Do not let their space edge become stable.',
        'El peón e5 es un objetivo permanente cuando termina el desarrollo. No dejes que su espacio se estabilice.',
      ),
    },
  ],
}
