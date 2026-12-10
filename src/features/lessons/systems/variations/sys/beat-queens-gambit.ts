import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-queens-gambit',
  root: {
    you: l(
      'You answer the Queen’s Gambit with …e6 and …Nf6: solid centre, fast castling, then …c5 or …dxc4 hitting d4. Their setup picks your antidote.',
      'Respondes al Gambito de Dama con …e6 y …Cf6: centro sólido, enroque rápido y luego …c5 o …dxc4 presionando d4. Su disposición elige tu antídoto.',
    ),
    plan: l(
      'You play …d5, …e6, …Nf6 and …Be7. Meet the exchange with …Ne4 ideas; in quiet lines take on c4 once their bishop has moved.',
      'Juegas …d5, …e6, …Cf6 y …Ae7. Responde al cambio con ideas de …Ce4; en líneas tranquilas toma en c4 cuando su alfil se haya movido.',
    ),
    planArrows: 'd7d5 g8f6',
  },
  nodes: [
    {
      id: 'nc3',
      line: 'd4 d5 c4 e6 Nc3',
      name: l('Nc3: the main line', 'Cc3: la línea principal'),
      you: l(
        'They back c4 and eye your d5 pawn. Your centre stays solid: develop, castle, then choose between …dxc4 and the …c5 break.',
        'Apoyan c4 y apuntan a tu peón de d5. Tu centro sigue sólido: desarrolla, enrócate y luego elige entre …dxc4 y la ruptura …c5.',
      ),
      plan: l(
        'You play …Nf6, …Be7 and …O-O. Once their bishop lands on d3, your …dxc4 costs a tempo and …b5 frees your game.',
        'Juegas …Cf6, …Ae7 y …O-O. Cuando su alfil llegue a d3, tu …dxc4 cuesta un tiempo y …b5 libera tu juego.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Their Bg5 pins your knight next. Your …Be7 breaks it calmly, so do not burn a tempo on …h6 before it is needed.',
        'Su Ag5 clava tu caballo a continuación. Tu …Ae7 la rompe con calma, así que no quemes un tiempo en …h6 antes de necesitarlo.',
      ),
    },
    {
      id: 'nf3',
      line: 'd4 d5 c4 e6 Nf3',
      name: l('Nf3: the quiet knight', 'Cf3: el caballo tranquilo'),
      you: l(
        'They develop without committing either bishop or the queenside knight. Your plan is unchanged: same squares, same break on d4.',
        'Desarrollan sin comprometer ningún alfil ni el caballo de dama. Tu plan no cambia: mismas casillas, misma ruptura en d4.',
      ),
      plan: l(
        'You play …Nf6, …Be7 and …O-O. If their Bg5 pins you, your …h6 and …Ne4 trade pieces and release the pressure.',
        'Juegas …Cf6, …Ae7 y …O-O. Si su Ag5 te clava, tu …h6 y …Ce4 cambian piezas y liberan la presión.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Their Nc3 usually transposes to familiar lines. Do not drift: your …c5 break must land before their centre is organised.',
        'Su Cc3 suele transponer a líneas conocidas. No divagues: tu ruptura …c5 debe llegar antes de que su centro se organice.',
      ),
    },
    {
      id: 'exchange',
      line: 'd4 d5 c4 e6 cxd5',
      name: l('cxd5: the exchange', 'cxd5: el cambio'),
      you: l(
        'They trade on d5 and aim for the Carlsbad structure. Your recapture keeps a proud central pawn and open lines for your pieces.',
        'Cambian en d5 y apuntan a la estructura de Carlsbad. Tu recaptura mantiene un peón central orgulloso y líneas abiertas para tus piezas.',
      ),
      plan: l(
        'You recapture …exd5, then …c6, …Nf6, …Be7 and …O-O. When their pawns start the minority attack, your …Ne4 meets it early.',
        'Recapturas …exd5, luego …c6, …Cf6, …Ae7 y …O-O. Cuando sus peones inicien el ataque de minorías, tu …Ce4 lo recibe pronto.',
      ),
      planArrows: 'e6d5',
      watch: l(
        'Their plan is Rb1 and b4-b5 against your c6 pawn. Your …Ne4 must come before their pawns roll, not after.',
        'Su plan es Tb1 y b4-b5 contra tu peón de c6. Tu …Ce4 debe llegar antes de que rueden sus peones, no después.',
      ),
    },
    {
      id: 'bg5',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5',
      name: l('Bg5: the pin', 'Ag5: la clavada'),
      you: l(
        'They pin your knight and hope you panic. Your …Be7 breaks the pin at once and keeps your …c5 and …dxc4 ideas alive.',
        'Clavan tu caballo y esperan que entres en pánico. Tu …Ae7 rompe la clavada de inmediato y mantiene vivas tus ideas de …c5 y …dxc4.',
      ),
      plan: l(
        'You play …Be7, …O-O, …Nbd7 and …c6. Once their bishop commits to d3, your …dxc4 and …b5 gain time and space.',
        'Juegas …Ae7, …O-O, …Cbd7 y …c6. Cuando su alfil se comprometa a d3, tu …dxc4 y …b5 ganan tiempo y espacio.',
      ),
      planArrows: 'f8e7',
      watch: l(
        'Their pressure on the pinned knight is real but slow. Castle first: your king must be safe before the centre opens.',
        'Su presión sobre el caballo clavado es real pero lenta. Enrócate primero: tu rey debe estar seguro antes de que se abra el centro.',
      ),
    },
    {
      id: 'e3',
      line: 'd4 d5 c4 e6 Nc3 Nf6 e3',
      name: l('e3: the quiet setup', 'e3: la disposición tranquila'),
      you: l(
        'They choose a slow setup and skip Bg5. Your development is unchanged, and their passivity buys you time to organise.',
        'Eligen una disposición lenta y se saltan Ag5. Tu desarrollo no cambia, y su pasividad te compra tiempo para organizarte.',
      ),
      plan: l(
        'You play …Be7, …O-O, …Nbd7 and …c6. With no pin to fear, your …dxc4 and …c5 decide when the centre opens.',
        'Juegas …Ae7, …O-O, …Cbd7 y …c6. Sin clavada que temer, tu …dxc4 y …c5 deciden cuándo se abre el centro.',
      ),
      planArrows: 'f8e7',
      watch: l(
        'Their Bd3 waits for your …dxc4. Take only once the bishop has moved, or you hand them development for free.',
        'Su Ad3 espera tu …dxc4. Toma solo cuando el alfil se haya movido, o les regalas desarrollo gratis.',
      ),
    },
    {
      id: 'b5-grab',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 Bxb5',
      kind: 'trap',
      name: l('Bxb5: the greedy grab', 'Axb5: la captura codiciosa'),
      you: l(
        'They grabbed your b5 pawn, but it was never free: your c6 pawn guards it. Their bishop is simply lost for nothing.',
        'Tomaron tu peón de b5, pero nunca estuvo libre: tu peón de c6 lo defiende. Su alfil simplemente se pierde por nada.',
      ),
      plan: l(
        'You recapture …cxb5 and win a whole piece. After that, your central …c5 break exploits the extra piece.',
        'Recapturas …cxb5 y ganas una pieza entera. Después, tu ruptura central …c5 aprovecha la pieza de más.',
      ),
      planArrows: 'c6b5',
      watch: l(
        'Their grab fails only because c6 still guards b5. Never move your c-pawn early, or the …b5 bait loses its teeth.',
        'Su captura falla solo porque c6 aún defiende b5. Nunca muevas tu peón de c pronto, o el cebo de …b5 pierde sus dientes.',
      ),
    },
    {
      id: 'e4-grab',
      line: 'd4 d5 c4 e6 cxd5 exd5 Nc3 Nf6 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Rb1 Ne4 Bxe4',
      kind: 'trap',
      name: l('Bxe4: the hasty capture', 'Axe4: la captura precipitada'),
      you: l(
        'They took your knight at once, but the empty f6 square lets your bishop reach g5. Their capture is not free at all.',
        'Tomaron tu caballo de inmediato, pero la casilla f6 vacía deja a tu alfil llegar a g5. Su captura no es gratis en absoluto.',
      ),
      plan: l(
        'You play …Bxg5 first. When their knight recaptures, your …Qxg5 wins it and their dark squares stay bare.',
        'Juegas …Axg5 primero. Cuando su caballo recapture, tu …Dxg5 lo gana y sus casillas negras quedan desnudas.',
      ),
      planArrows: 'e7g5',
      watch: l(
        'Their point is that …dxe4 lets their c3 knight recapture on e4. Your intermezzo must come first or the trick fails.',
        'Su idea es que …dxe4 deja a su caballo de c3 recapturar en e4. Tu jugada intermedia debe venir primero o el truco falla.',
      ),
    },
  ],
}
