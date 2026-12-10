import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-nimzo',
  root: {
    you: l(
      'You meet the Nimzo with 4.Qc2: keep your pawns healthy, win the bishop pair and make their trade look one-sided.',
      'Enfrentas la Nimzo con 4.Dc2: mantienes sanos tus peones, ganas la pareja de alfiles y haces que su cambio parezca desigual.',
    ),
    plan: l(
      'You play d4, c4, Nc3 and Qc2. After a3 forces …Bxc3+, recapture with your queen, then develop and use b4 or e4.',
      'Juegas d4, c4, Cc3 y Dc2. Cuando a3 fuerce …Axc3+, recaptura con tu dama, desarrolla y usa b4 o e4.',
    ),
    planArrows: 'd2d4 c2c4',
  },
  nodes: [
    {
      id: 'castle',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O',
      name: l('…O-O: safety first', '…O-O: seguridad primero'),
      you: l(
        'They castle before committing their centre. Your structure is still untouched, and the bishop on b4 must soon answer your question.',
        'Enrocan antes de comprometer su centro. Tu estructura sigue intacta y el alfil de b4 pronto debe responder a tu pregunta.',
      ),
      plan: l(
        'You play a3. When they take on c3, recapture with your queen and develop calmly: healthy pawns plus the bishop pair.',
        'Juegas a3. Cuando capturen en c3, recaptura con tu dama y desarrolla con calma: peones sanos más la pareja de alfiles.',
      ),
      planArrows: 'a2a3',
      watch: l(
        'Their idea is …Bxc3+ followed by pressure on c4. Your queen recapture keeps the structure clean and the c-file useful.',
        'Su idea es …Axc3+ seguido de presión sobre c4. Tu recaptura de dama mantiene limpia la estructura y útil la columna c.',
      ),
    },
    {
      id: 'c5-break',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5',
      name: l('…c5: the instant challenge', '…c5: el desafío inmediato'),
      you: l(
        'They strike d4 before castling and invite you to release the centre. Your queen is already placed for the open d-file.',
        'Golpean d4 antes de enrocar y te invitan a soltar el centro. Tu dama ya está colocada para la columna d abierta.',
      ),
      plan: l(
        'You capture dxc5. After a3 and Qxc3, use b4 to keep the pawn and harass the knight that comes to a6.',
        'Capturas dxc5. Tras a3 y Dxc3, usa b4 para conservar el peón y hostigar al caballo que llegue a a6.',
      ),
      planArrows: 'd4c5',
      watch: l(
        '…Na6 attacks c5 and prepares …Nxc5. If you defend passively the extra pawn vanishes; b4 turns it into a real asset.',
        '…Ca6 ataca c5 y prepara …Cxc5. Si defiendes pasivamente el peón de más desaparece; b4 lo convierte en ventaja real.',
      ),
    },
    {
      id: 'd5-centre',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5',
      name: l('…d5: the centre grab', '…d5: la conquista del centro'),
      you: l(
        'They claim the centre and challenge c4 at once. Your exchange opens lines and gives your bishop a pin before they are ready.',
        'Ocupan el centro y desafían c4 de inmediato. Tu cambio abre líneas y da a tu alfil una clavada antes de que estén listos.',
      ),
      plan: l(
        'You capture cxd5. After …exd5, play Bg5, meet …h6 with Bh4, then e3 and Be2 complete solid development.',
        'Capturas cxd5. Tras …exd5, juegas Ag5, respondes a …h6 con Ah4, y luego e3 y Ae2 completan un desarrollo sólido.',
      ),
      planArrows: 'c4d5',
      watch: l(
        'The pin on f6 is your lever. Do not trade the bishop for the knight unless it wins something concrete.',
        'La clavada sobre f6 es tu palanca. No cambies el alfil por el caballo salvo que gane algo concreto.',
      ),
    },
    {
      id: 'ne4-jump',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4',
      name: l('…Ne4: the knight jumps in', '…Ce4: el caballo irrumpe'),
      you: l(
        'They plant the knight on e4 and attack your queen, counting on …f5 to make it permanent. Your queen must move with purpose.',
        'Plantan el caballo en e4 y atacan tu dama, contando con …f5 para hacerlo permanente. Tu dama debe moverse con propósito.',
      ),
      plan: l(
        'You retreat Qc2. Then e3 stops …Nxg3, while Nh3-f4 challenges the knight before it becomes an attacking base.',
        'Retiras Dc2. Luego e3 detiene …Cxg3, mientras Ch3-f4 desafía al caballo antes de que sea una base de ataque.',
      ),
      planArrows: 'c3c2',
      watch: l(
        '…f5 supports the knight and prepares a kingside build-up. Never let it sit unchallenged; Nf4 is your key counter.',
        '…f5 apoya al caballo y prepara una acumulación en el flanco de rey. No lo dejes instalado; Cf4 es tu contramedida clave.',
      ),
    },
    {
      id: 'b6-diagonal',
      line: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6',
      name: l('…b6: the long diagonal', '…b6: la gran diagonal'),
      you: l(
        'They prepare …Bb7 and aim at your centre from afar. Your healthy pawns mean the bishop pair is a long-term asset.',
        'Preparan …Ab7 y apuntan a tu centro desde lejos. Tus peones sanos hacen de la pareja de alfiles una ventaja duradera.',
      ),
      plan: l(
        'You develop Nf3, e3 and Be2, then castle. Once safe, expand with b4 or prepare e4 against their passive centre.',
        'Desarrollas Cf3, e3 y Ae2, y luego enrocas. Cuando estés seguro, expande con b4 o prepara e4 contra su centro pasivo.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…Bb7 eyes e4, while …d6 restrains it. Your e4 break must be prepared, not rushed into a tactical shot.',
        '…Ab7 mira e4, mientras …d6 lo contiene. Tu ruptura e4 debe prepararse, no apresurarse hacia un golpe táctico.',
      ),
    },
  ],
}
