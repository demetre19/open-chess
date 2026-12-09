import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'queens-gambit',
  root: {
    you: l(
      'You own d4; their d5 pawn is the target your whole opening leans on. Every move you make either hits it or prepares to hit it.',
      'Tú posees d4; su peón de d5 es el objetivo en el que se apoya toda tu apertura. Cada jugada tuya lo ataca o se prepara para atacarlo.',
    ),
    plan: l(
      'c4, Nc3, Bg5 or Bf4, e3, Nf3, Bd3 and castle. Trade on d5 when it suits you: the Carlsbad structure is your friend.',
      'c4, Cc3, Ag5 o Af4, e3, Cf3, Ad3 y enroque. Cambia en d5 cuando te convenga: la estructura Carlsbad es tu amiga.',
    ),
    planArrows: 'c2c4 b1c3',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'd4 Nf6',
      name: l('…Nf6: they keep it flexible', '…Cf6: mantienen la flexibilidad'),
      you: l(
        'They stop c4 hitting d5 for a move and wait. You lose nothing: c4 claims the space anyway.',
        'Impiden que c4 ataque d5 por una jugada y esperan. No pierdes nada: c4 reclama el espacio igualmente.',
      ),
      plan: l(
        'c4 now. If they answer …e6, you are in your main lines: Nf3, Nc3 and Bg5 pin before e3.',
        'c4 ya. Si responden …e6, estás en tus líneas principales: Cf3, Cc3 y Ag5 clavan antes de e3.',
      ),
      planArrows: 'c2c4',
      watch: l(
        '…Bb4 check and …c5: they want to hit d4 before you finish the setup. Nf3 covers both.',
        '…Ab4+ y …c5: quieren golpear d4 antes de termines la estructura. Cf3 cubre ambas.',
      ),
      watchArrows: 'f8b4',
      example: {
        moves: 'c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3',
        caption: l(
          'The Orthodox arrived through the back door: your bishop pins the f6 knight before e3 shuts it in.',
          'La Ortodoxa llegó por la puerta trasera: tu alfil clava al caballo de f6 antes de que e3 lo encierre.',
        ),
      },
    },
    {
      id: 'd5',
      line: 'd4 d5',
      name: l('…d5: the classical centre', '…d5: el centro clásico'),
      you: l(
        'They claim the centre with a pawn. That pawn on d5 is now your leverage point: c4 hits it from the flank.',
        'Reclaman el centro con un peón. Ese peón de d5 es ahora tu palanca: c4 lo ataca desde el flanco.',
      ),
      plan: l(
        'c4! It is pressure, not a pawn you expect to win. Their reply decides everything: …c6, …dxc4 or …e6.',
        '¡c4! Es presión, no un peón que esperes ganar. Su respuesta lo decide todo: …c6, …dxc4 o …e6.',
      ),
      planArrows: 'c2c4',
    },
    {
      id: 'slav',
      line: 'd4 d5 c4 c6',
      name: l('…c6: the Slav', '…c6: la Eslava'),
      you: l(
        'They support d5 without shutting in their c8 bishop. Solid, but slow: your development comes first.',
        'Defienden d5 sin encerrar a su alfil de c8. Sólida, pero lenta: tu desarrollo va primero.',
      ),
      plan: l(
        'You play Nc3, Nf3, then Bf4 or Bg5. Trade on d5 when it helps you: the symmetric structure favours the side that moves first.',
        'Juegas Cc3, Cf3, luego Af4 o Ag5. Cambia en d5 cuando te convenga: la estructura simétrica favorece a quien mueve primero.',
      ),
      planArrows: 'b1c3 g1f3',
      watch: l(
        '…Bf5 and …Bf4?: their bishop comes out before …e6. If it lands on f4, Bxb4? no — meet it with e3 and Bd3.',
        '…Af5: su alfil sale antes de …e6. Respóndelo con e3 y Ad3, nunca con capturas apresuradas.',
      ),
      watchArrows: 'c8f5',
      example: {
        moves: 'Nc3 Nf6 Nf3 Bf5 e3 e6 Bd3',
        caption: l(
          'Their bishop came out, yours meets it on d3. Nobody has won the centre yet: the first mistake decides it.',
          'Su alfil salió y el tuyo lo espera en d3. Nadie ha ganado el centro aún: el primer error lo decide.',
        ),
      },
    },
    {
      id: 'qga',
      line: 'd4 d5 c4 dxc4',
      name: l('…dxc4: they grab the pawn', '…dxc4: toman el peón'),
      you: l(
        'They take your lever pawn. Fine: the centre is yours now, and the pawn comes back with tempo.',
        'Toman tu peón de palanca. Bien: el centro es tuyo ahora, y el peón vuelve con tempo.',
      ),
      plan: l(
        'You open the bishop with e3, then Bxc4 takes the pawn back with development. Never chase a second pawn.',
        'Abres el alfil con e3, luego Axc4 recupera el peón con desarrollo. Nunca persigas un segundo peón.',
      ),
      planArrows: 'e2e3',
      watch: l(
        '…b5 trying to run away with it: a4! undermines the guard and the pawn falls by itself.',
        '…b5 intentando fugarse con él: ¡a4! mina la defensa y el peón cae solo.',
      ),
      watchArrows: 'b7b5',
      example: {
        moves: 'e3 Nf6 Bxc4',
        caption: l(
          'Three moves and the loan is repaid, with your bishop on the best diagonal and a full centre.',
          'Tres jugadas y el préstamo está devuelto, con tu alfil en la mejor diagonal y el centro lleno.',
        ),
      },
    },
    {
      id: 'qga-b5',
      line: 'd4 d5 c4 dxc4 e3 b5',
      kind: 'trap',
      name: l('…b5: they guard the pawn', '…b5: defienden el peón'),
      you: l(
        'They push past to keep your pawn. Greed has a price: a4 tears the guard away.',
        'Empujan para quedarse tu peón. La codicia tiene un precio: a4 arranca la guardia.',
      ),
      plan: l(
        'a4! If they push …b4 or take, the b5 pawn falls and your pieces flood the open queenside.',
        '¡a4! Si empujan …b4 o capturan, el peón de b5 cae y tus piezas inundan el flanco de dama abierto.',
      ),
      planArrows: 'a2a4',
      example: {
        moves: 'a4 c6 axb5 cxb5 Qf3',
        caption: l(
          'The pawn chain broke, your queen eyes f3–b7, and their king is still stuck in the centre.',
          'La cadena de peones se rompió, tu dama mira f3–b7 y su rey sigue atrapado en el centro.',
        ),
      },
    },
    {
      id: 'qga-e6',
      line: 'd4 d5 c4 dxc4 e3 e6',
      name: l('…e6: they solidify first', '…e6: se consolidan primero'),
      you: l(
        'They guard the pawn with a chain instead of running. Patient, but every guard move is a tempo you own.',
        'Defienden el peón con una cadena en vez de huir. Paciente, pero cada jugada de defensa es un tiempo tuyo.',
      ),
      plan: l(
        'Bxc4 takes back at once, then Nf3 and castle. Your centre plus a lead in development is already an advantage.',
        'Axc4 recupera de inmediato, luego Cf3 y enroque. Tu centro más ventaja de desarrollo ya es una ventaja.',
      ),
      planArrows: 'f1c4',
      example: {
        moves: 'Bxc4 c5 Nf3 Nc6 O-O',
        caption: l(
          'They hit the centre with …c5, you castle into safety: every trade in the centre helps the better-developed side.',
          'Golpean el centro con …c5 y tú te enrocas a salvo: cada cambio en el centro favorece al lado mejor desarrollado.',
        ),
      },
    },
    {
      id: 'qga-nf6',
      line: 'd4 d5 c4 dxc4 e3 Nf6',
      name: l('…Nf6: they develop', '…Cf6: se desarrollan'),
      you: l(
        'They develop and control e4. The pawn still hangs: you take it back before anything else.',
        'Se desarrollan y controlan e4. El peón sigue colgado: tú lo recuperas antes que nada.',
      ),
      plan: l(
        'You play Bxc4! Then Nf3, and if their bishop pins it with …Bg4, your Qb3 hits b7 and d5 at once.',
        'Juegas ¡Axc4! Luego Cf3, y si su alfil lo clava con …Ag4, tu Db3 ataca b7 y d5 a la vez.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…Bg4: the pin on your f3 knight. Qb3 makes them answer, not attack.',
        '…Ag4: la clavada a tu caballo de f3. Db3 les obliga a responder, no a atacar.',
      ),
      watchArrows: 'f8g4',
      example: {
        moves: 'Bxc4 e6 Nf3 c5 O-O',
        caption: l(
          'Pawn back, king safe, centre intact. If they ever grab more material, your lead in development punishes it.',
          'Peón devuelto, rey a salvo, centro intacto. Si alguna vez toman más material, tu ventaja de desarrollo los castiga.',
        ),
      },
    },
    {
      id: 'qga-nc6',
      line: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 Nc6',
      name: l('…Nc6: they press d4', '…Cc6: presionan d4'),
      you: l(
        'Their knight joins the pressure on d4. Your pawn is solid: Nf3 adds the last defender and Qb3 eyes b7.',
        'Su caballo se suma a la presión sobre d4. Tu peón es sólido: Cf3 añade el último defensor y Db3 mira b7.',
      ),
      plan: l(
        'You add Nf3, then Qb3! Two targets: the b7 pawn and the d5 square their knight left behind.',
        'Añades Cf3, luego ¡Db3! Dos objetivos: el peón de b7 y la casilla d5 que su caballo dejó atrás.',
      ),
      planArrows: 'g1f3 d1b3',
      watch: l(
        '…Bg4 pinning f3: meet it with Qb3 anyway, or h3 to ask the bishop a question.',
        '…Ag4 clavando a f3: responde con Db3 igualmente, o con h3 para pedirle cuentas al alfil.',
      ),
      watchArrows: 'f8g4',
      example: {
        moves: 'Nf3 Bg4 Qb3',
        caption: l(
          'They pin, you counterattack: their b7 falls to your queen while their bishop stares at a defended knight.',
          'Clavan y tú contraatacas: su b7 cae ante tu dama mientras su alfil mira a un caballo defendido.',
        ),
      },
    },
    {
      id: 'qga-e6b',
      line: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6',
      name: l('…e6: the solid wall', '…e6: el muro sólido'),
      you: l(
        'They finish the wall around the extra… no pawn — they have none. You simply develop: Nf3, Nc3, castle.',
        'Terminan el muro. No tienen peón extra que cuidar: simplemente te desarrollas: Cf3, Cc3, enroque.',
      ),
      plan: l(
        'Nf3, Be2 or Bd3, Nc3, O-O. Then Qb3 or Qe2 and the c-file: your structure has no weaknesses.',
        'Cf3, Ae2 o Ad3, Cc3, O-O. Luego Db3 o De2 y la columna c: tu estructura no tiene debilidades.',
      ),
      planArrows: 'g1f3 b1c3',
      example: {
        moves: 'Nf3 Be7 Nc3 O-O O-O',
        caption: l(
          'Both sides castle. You are a tempo ahead in every piece race: that is what grabbing a pawn costs.',
          'Ambos se enrocan. Vas un tiempo por delante en cada carrera de piezas: eso cuesta tomar un peón.',
        ),
      },
    },
    {
      id: 'qgd',
      line: 'd4 d5 c4 e6',
      name: l('…e6: the classical QGD', '…e6: la Dama Declinada clásica'),
      you: l(
        'They reinforce d5 and open the f8 bishop, but c8 is buried. That bishop is their lifelong problem, and you keep it buried.',
        'Refuerzan d5 y abren el alfil de f8, pero c8 queda enterrado. Ese alfil es su problema de por vida, y tú lo mantienes enterrado.',
      ),
      plan: l(
        'Nc3, then Bg5: pin the f6 knight before e3 shuts your own bishop in. Then Bd3 and castle.',
        'Cc3, luego Ag5: clava al caballo de f6 antes de que e3 encierre a tu propio alfil. Después Ad3 y enroque.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…c5, the Tarrasch: they hit the centre at once. cxd5 fixes their isolated pawn.',
        '…c5, la Tarrasch: golpean el centro de inmediato. cxd5 fija su peón aislado.',
      ),
      watchArrows: 'c7c5',
      example: {
        moves: 'Nc3 Nf6 Bg5',
        caption: l(
          'The pin is the whole point: their f6 knight cannot move without losing the queen, so e3 comes for free.',
          'La clavada lo es todo: su caballo de f6 no puede moverse sin perder la dama, así que e3 sale gratis.',
        ),
      },
    },
    {
      id: 'tarrasch',
      line: 'd4 d5 c4 e6 Nc3 c5',
      name: l('…c5: the Tarrasch', '…c5: la Tarrasch'),
      you: l(
        'They fight for the centre with pieces, not pawns. The bill comes later: your cxd5 leaves them an isolated pawn on d5.',
        'Luchan por el centro con piezas, no con peones. La factura llega después: tu cxd5 les deja un peón aislado en d5.',
      ),
      plan: l(
        'You trade with cxd5 exd5, then Nf3 and g3: develop quietly, trade every big piece, and grind the d5 pawn.',
        'Cambias con cxd5 exd5, luego Cf3 y g3: desarrolla con calma, cambia todas las piezas grandes y desgasta el peón de d5.',
      ),
      planArrows: 'c4d5',
      watch: l(
        'Their active pieces: the more they trade, the worse their isolated pawn gets. Welcome every exchange.',
        'Sus piezas activas: cuantos más cambios, peor su peón aislado. Acepta cada cambio con gusto.',
      ),
      example: {
        moves: 'cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O',
        caption: l(
          'Nobody has attacked yet, but the map is drawn: their d5 pawn will need a bodyguard for the rest of the game.',
          'Nadie ha atacado aún, pero el mapa está trazado: su peón de d5 necesitará escolta el resto de la partida.',
        ),
      },
    },
    {
      id: 'qgd-nf6',
      line: 'd4 d5 c4 e6 Nc3 Nf6',
      name: l('…Nf6: the main line', '…Cf6: la línea principal'),
      you: l(
        'They develop and control e4, but c8 stays locked. Your Bg5 pins the knight before they can untangle.',
        'Se desarrollan y controlan e4, pero c8 sigue cerrado. Tu Ag5 clava al caballo antes de que se desenreden.',
      ),
      plan: l(
        'Bg5! The pin holds their whole position together. Then e3, Nf3, Bd3 and castle at your own pace.',
        '¡Ag5! La clavada sostiene toda su posición. Luego e3, Cf3, Ad3 y enroque a tu ritmo.',
      ),
      planArrows: 'c1g5',
      watch: l(
        '…Nbd7 and …h6: they want to chase your bishop. cxd5 tests the pin before committing anything.',
        '…Cbd7 y …h6: quieren perseguir a tu alfil. cxd5 prueba la clavada antes de comprometer nada.',
      ),
      watchArrows: 'b8d7',
      example: {
        moves: 'Bg5 Be7 e3 O-O Nf3',
        caption: l(
          'They unpinned with …Be7, you finished development anyway: the pin bought you two free moves.',
          'Se desclavaron con …Ae7 y tú terminaste el desarrollo igual: la clavada te compró dos jugadas libres.',
        ),
      },
    },
    {
      id: 'knight-trap',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7',
      name: l('…Nbd7: the guarded pin', '…Cbd7: la clavada custodiada'),
      you: l(
        'They guard the f6 knight to challenge your bishop. cxd5 tests it: if the knight ever recaptures, their queen falls.',
        'Custodian al caballo de f6 para discutir tu alfil. cxd5 lo pone a prueba: si el caballo recaptura, su dama cae.',
      ),
      plan: l(
        'cxd5! If …exd5, the game turns slow and good for you. If …Nxd5?? — Bxd8 wins their queen.',
        '¡cxd5! Si …exd5, el juego se vuelve lento y bueno para ti. Si …Cxd5?? — Axd8 gana su dama.',
      ),
      planArrows: 'c4d5',
      watch: l(
        '…h6 and …g5: the bishop hunt. Retreat along the diagonal and keep the pin alive.',
        '…h6 y …g5: la caza del alfil. Retrógrada por la diagonal y mantén viva la clavada.',
      ),
      watchArrows: 'h7h6',
      example: {
        moves: 'cxd5 Nxd5 Bxd8',
        caption: l(
          'They took with the knight and their queen is gone: the pin was never a bluff. King takes back, you are a queen up.',
          'Capturaron con el caballo y su dama se esfumó: la clavada nunca fue un farol. El rey recaptura y vas una dama arriba.',
        ),
      },
    },
    {
      id: 'carlsbad',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 c6',
      name: l('…c6: the Carlsbad map', '…c6: el mapa Carlsbad'),
      you: l(
        'They fix the centre before developing. cxd5 now draws the famous map: your b-pawn marches at their c6.',
        'Fijan el centro antes de desarrollarse. cxd5 traza ahora el mapa famoso: tu peón b marcha contra su c6.',
      ),
      plan: l(
        'You play cxd5 exd5, then e3, Bd3, Nge2 and f3: your minority attack with b4–b5 cracks their queenside.',
        'Juegas cxd5 exd5, luego e3, Ad3, Cge2 y f3: tu ataque de minoría con b4–b5 agrieta su flanco de dama.',
      ),
      planArrows: 'c4d5',
      watch: l(
        '…Ne4: they hit your g5 bishop and jump into the centre. Trade it off or retreat the bishop first.',
        '…Ce4: golpean a tu alfil de g5 y saltan al centro. Cámbialo o retrocede el alfil primero.',
      ),
      watchArrows: 'f6e4',
      example: {
        moves: 'cxd5 exd5 e3 Be7 Bd3 O-O Nge2',
        caption: l(
          'The Carlsbad stands: knights on d7/f6 for them, and your b4 coming. This structure wins games on its own.',
          'El Carlsbad está en pie: caballos en d7/f6 para ellos y tu b4 en camino. Esta estructura gana partidas por sí sola.',
        ),
      },
    },
    {
      id: 'orthodox',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7',
      name: l('…Be7: the Orthodox', '…Ae7: la Ortodoxa'),
      you: l(
        'They unpinned the knight and will castle. Solid for them, free moves for you: finish your setup first.',
        'Desclavaron al caballo y se enrocarán. Sólido para ellos, jugadas libres para ti: termina tu estructura primero.',
      ),
      plan: l(
        'e3, Nf3, Bd3 and O-O. Then Ne5: your knight sits on the square their buried bishop dreams about.',
        'e3, Cf3, Ad3 y O-O. Luego Ce5: tu caballo se sienta en la casilla de la que sueña su alfil enterrado.',
      ),
      planArrows: 'e2e3 g1f3',
      watch: l(
        '…Ne4: their knight jumps at your g5 bishop. Trade it: Bxe7 followed by Nxe4 keeps things simple.',
        '…Ce4: su caballo salta a tu alfil de g5. Cámbialo: Axe7 seguido de Cxe4 lo simplifica todo.',
      ),
      watchArrows: 'f6e4',
      example: {
        moves: 'e3 O-O Nf3 Nbd7 Bd3',
        caption: l(
          'Everything developed, king safe. Their next …dxc4 wins a tempo but hands you the centre for free.',
          'Todo desarrollado, rey a salvo. Su próximo …dxc4 gana un tiempo pero te regala el centro.',
        ),
      },
    },
    {
      id: 'orthodox-c6',
      line: 'd4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Bd3 c6',
      name: l('…c6: they hold the tension', '…c6: mantienen la tensión'),
      you: l(
        'They keep d5 defended and refuse to release the centre. Then you castle and prepare the same Ne5 plan.',
        'Mantienen d5 defendido y se niegan a soltar el centro. Entonces te enrocas y preparas el mismo plan de Ce5.',
      ),
      plan: l(
        'O-O, then Rc1 and Ne5: the c-file behind your rook and the strong knight make the tension your weapon.',
        'O-O, luego Tc1 y Ce5: la columna c tras tu torre y el caballo fuerte hacen de la tensión tu arma.',
      ),
      planArrows: 'e1g1 a1c1',
      watch: l(
        '…dxc4 at any moment: Bxc4 and the centre is yours. The tension only ever helps the better-developed side.',
        '…dxc4 en cualquier momento: Axc4 y el centro es tuyo. La tensión siempre favorece al lado mejor desarrollado.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'O-O dxc4 Bxc4',
        caption: l(
          'If they ever release the tension with …dxc4, your bishop takes back and the centre is yours for free.',
          'Si alguna vez sueltan la tensión con …dxc4, tu alfil recaptura y el centro es tuyo gratis.',
        ),
      },
    },
    {
      id: 'orthodox-release',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 dxc4',
      name: l('…dxc4: they release the centre', '…dxc4: sueltan el centro'),
      you: l(
        'They waited for your bishop to commit, then grabbed: the pawn costs them the centre. Take back actively.',
        'Esperaron a que tu alfil se comprometiera y tomaron: el peón les cuesta el centro. Recaptura con actividad.',
      ),
      plan: l(
        'You take back with Bxc4, then Qe2 and Rc1: your queen eyes e4/g4, the rook owns the c-file, and Ne5 is coming.',
        'Recapturas con Axc4, luego De2 y Tc1: tu dama mira e4/g4, la torre posee la columna c y Ce5 se acerca.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…Nd5: they want to trade your dark bishop. Bxe7 first, then meet the knight with pieces.',
        '…Cd5: quieren cambiar tu alfil oscuro. Axe7 primero y recibe al caballo con piezas.',
      ),
      watchArrows: 'f6d5',
      example: {
        moves: 'Bxc4 c5 O-O cxd4 Nxd4',
        caption: l(
          'They struck with …c5, you castled and recaptured with the knight: the centre is yours, their king is exposed.',
          'Golpearon con …c5, te enrocaste y recapturaste con el caballo: el centro es tuyo y su rey está expuesto.',
        ),
      },
    },
  ],
}
