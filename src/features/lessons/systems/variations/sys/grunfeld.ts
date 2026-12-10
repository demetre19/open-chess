import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'grunfeld',
  root: {
    you: l(
      'You give White a broad centre on purpose, then treat every pawn in it as a fixed target. Your g7 bishop and …c5 supply the pressure.',
      'Entregas a las blancas un centro amplio a propósito y luego tratas cada peón como objetivo fijo. Tu alfil de g7 y …c5 aportan la presión.',
    ),
    plan: l(
      'You play …Nf6, …g6 and …d5. After the exchange, trade on c3 or hit back with …Nb6, then attack d4 with …c5.',
      'Juegas …Cf6, …g6 y …d5. Tras el cambio, captura en c3 o contraataca con …Cb6, y luego golpea d4 con …c5.',
    ),
    planArrows: 'g8f6 g7g6 d7d5',
  },
  nodes: [
    {
      id: 'bg5',
      line: 'd4 Nf6 c4 g6 Nc3 d5 Bg5',
      name: l('Bg5: the anti-Grünfeld pin', 'Ag5: la clavada anti-Grünfeld'),
      you: l(
        'They avoid the exchange and hover around your knight, but the bishop has committed early. Your counter-punch starts before the pin exists.',
        'Evitan el cambio y rondan tu caballo, pero el alfil se comprometió pronto. Tu contragolpe empieza antes de que exista la clavada.',
      ),
      plan: l(
        'You play …Ne4 at once. After Nxe4 dxe4, keep your central foothold and hit d4 with …c5 before they untangle.',
        'Juegas …Ce4 de inmediato. Tras Cxe4 dxe4, conserva tu punto central y golpea d4 con …c5 antes de que se desenreden.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Nxe4 gives your doubled e-pawn a post in their camp. Do not retreat meekly; your activity is the point.',
        'Cxe4 da a tu peón e doblado un puesto en su campo. No te retires humildemente; tu actividad es la clave.',
      ),
    },
    {
      id: 'flexible-nf3',
      line: 'd4 Nf6 c4 g6 Nc3 d5 Nf3',
      name: l('Nf3: flexible restraint', 'Cf3: contención flexible'),
      you: l(
        'They defend the centre without choosing it yet. Your setup stays unchanged, but their queen may soon attack d5 and b7.',
        'Defienden el centro sin elegirlo aún. Tu estructura no cambia, pero su dama puede atacar pronto d5 y b7.',
      ),
      plan: l(
        'You play …Bg7. If Qb3 attacks the pawn, answer with …dxc4 and castle; if they exchange later, return to the same siege.',
        'Juegas …Ag7. Si Db3 ataca el peón, responde con …dxc4 y enroca; si cambian después, vuelve al mismo asedio.',
      ),
      planArrows: 'f8g7',
      watch: l(
        'Qb3 is the Russian System. Passive …e6 would lock your bishop in, so meet it actively instead.',
        'Db3 es el sistema ruso. La pasiva …e6 encerraría a tu alfil, así que respóndela con actividad.',
      ),
    },
    {
      id: 'exchange',
      line: 'd4 Nf6 c4 g6 Nc3 d5 cxd5',
      name: l('cxd5: the exchange invitation', 'cxd5: la invitación al cambio'),
      you: l(
        'They trade toward the centre and let your knight land on d5. You accept the central post and force them to show their structure.',
        'Cambian hacia el centro y dejan que tu caballo llegue a d5. Aceptas el puesto central y les obligas a mostrar su estructura.',
      ),
      plan: l(
        'You recapture …Nxd5. If e4 follows, trade on c3; if Nf3 stays quiet, fianchetto and castle before hitting d4.',
        'Recapturas …Cxd5. Si sigue e4, cambia en c3; si Cf3 queda tranquilo, enfianchette y enroca antes de golpear d4.',
      ),
      planArrows: 'f6d5',
      watch: l(
        'Do not drift after the recapture: e4 kicks your knight, while slow play lets their centre consolidate.',
        'No divagues tras la recaptura: e4 expulsa tu caballo, mientras el juego lento permite consolidar su centro.',
      ),
    },
    {
      id: 'quiet-nf3',
      line: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Nf3',
      name: l('Nf3: the quiet exchange', 'Cf3: el cambio tranquilo'),
      you: l(
        'They decline e4 and keep a compact centre. Your plan adapts rather than dies: the g7 bishop still presses the only proud pawn.',
        'Renuncian a e4 y conservan un centro compacto. Tu plan se adapta, no muere: el alfil de g7 presiona el único peón orgulloso.',
      ),
      plan: l(
        'You play …Bg7, castle, and answer Bc4 with …Nb6. Then …c5 and …Nc6 attack d4 before their pieces coordinate.',
        'Juegas …Ag7, enroca y responde a Ac4 con …Cb6. Luego …c5 y …Cc6 atacan d4 antes de que sus piezas se coordinen.',
      ),
      planArrows: 'f8g7',
      watch: l(
        'Bc4 attacks your knight with tempo. The …Nb6 retreat is a counter-punch because their bishop must spend another move.',
        'Ac4 ataca tu caballo con tiempo. La retirada …Cb6 es un contragolpe porque su alfil debe gastar otra jugada.',
      ),
    },
    {
      id: 'classical-exchange',
      line: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4',
      name: l('e4: the classical centre', 'e4: el centro clásico'),
      you: l(
        'They build the ideal pawn centre and kick your knight. You wanted exactly that: rigid pawns on c3, d4 and e4 become targets.',
        'Construyen el centro ideal y expulsan tu caballo. Querías justo eso: los peones rígidos de c3, d4 y e4 son objetivos.',
      ),
      plan: l(
        'You play …Nxc3 before retreating becomes necessary. After bxc3, fianchetto and strike with …c5, …Nc6 and castling.',
        'Juegas …Cxc3 antes de que retirarse sea necesario. Tras bxc3, enfianchette y golpea con …c5, …Cc6 y enroque.',
      ),
      planArrows: 'd5c3',
      watch: l(
        'Bc4, Ne2 and Be3 defend the centre classically. You must keep questioning d4 instead of admiring their space.',
        'Ac4, Ce2 y Ae3 defienden el centro clásicamente. Debes seguir interrogando d4 en vez de admirar su espacio.',
      ),
    },
  ],
}
