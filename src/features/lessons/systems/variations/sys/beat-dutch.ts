import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-dutch',
  root: {
    you: l(
      'You face …f5: they grab kingside space but weaken e5, e6 and the long diagonal. Your quiet fianchetto turns their aggression into targets.',
      'Te enfrentas a …f5: ganan espacio en el flanco de rey, pero debilitan e5, e6 y la gran diagonal. Tu fianchetto tranquilo convierte su agresión en objetivos.',
    ),
    plan: l(
      'You play d4, g3, Bg2 and Nf3. Then your c4 clamp, queenside expansion or a capture on e5 punishes the structure they choose.',
      'Juegas d4, g3, Ag2 y Cf3. Luego tu bloqueo con c4, la expansión en el flanco de dama o una captura en e5 castiga la estructura que elijan.',
    ),
    planArrows: 'd2d4 g2g3 g1f3',
  },
  nodes: [
    {
      id: 'flexible-d6',
      line: 'd4 f5 g3 Nf6 Bg2 d6',
      name: l('…d6: flexible centre', '…d6: centro flexible'),
      you: l(
        'They support …e5 without committing to a structure. Your calm development can meet the early break before their king is safe.',
        'Apoyan …e5 sin comprometerse a una estructura. Tu desarrollo tranquilo puede responder a la ruptura temprana antes de que su rey esté seguro.',
      ),
      plan: l(
        'You play Nf3. If …e5 comes, you capture it; otherwise your c4 and d5 clamp keeps the long diagonal working.',
        'Juegas Cf3. Si llega …e5, lo capturas; si no, tu bloqueo con c4 y d5 mantiene activa la gran diagonal.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…e5 looks active but leaves the pawn loose. Count defenders before you capture; the open d-file can expose their queen.',
        '…e5 parece activo, pero deja el peón suelto. Cuenta defensores antes de capturar; la columna d abierta puede exponer a su dama.',
      ),
    },
    {
      id: 'e6-shell',
      line: 'd4 f5 g3 Nf6 Bg2 e6',
      name: l('…e6: the flexible shell', '…e6: estructura flexible'),
      you: l(
        'They blunt your diagonal while keeping …d5 and …Be7 available. Your development can wait for their structure to declare itself.',
        'Tapan tu diagonal y mantienen disponibles …d5 y …Ae7. Tu desarrollo puede esperar a que su estructura se defina.',
      ),
      plan: l(
        'You play Nf3, castle and c4. Once they choose …d5 or …Be7, your plan becomes the a4 clamp or queenside expansion.',
        'Juegas Cf3, enrocas y sigues con c4. Cuando elijan …d5 o …Ae7, tu plan pasa al bloqueo con a4 o a expandirte en el flanco de dama.',
      ),
      planArrows: 'g1f3',
      watch: l(
        'Do not assume the Stonewall yet. …Be7 is the Classical, where …Qe8 and …Qh5 can start a direct attack on your king.',
        'No des por hecha la Stonewall todavía. …Ae7 es la Clásica, donde …De8 y …Dh5 pueden iniciar un ataque directo contra tu rey.',
      ),
    },
    {
      id: 'leningrad-g6',
      line: 'd4 f5 g3 Nf6 Bg2 g6',
      name: l('…g6: the Leningrad', '…g6: la Leningrado'),
      you: l(
        'They fianchetto and aim for …e5. Your g2 bishop mirrors theirs while the dark squares around e5 remain tender.',
        'Hacen fianchetto y apuntan a …e5. Tu alfil de g2 refleja al suyo mientras las casillas negras alrededor de e5 siguen vulnerables.',
      ),
      plan: l(
        'You play Nf3, castle and c4. After …d6 and …Nc6, your d5 clamp pushes their knight away and fixes the centre.',
        'Juegas Cf3, enrocas y sigues con c4. Tras …d6 y …Cc6, tu bloqueo con d5 aleja a su caballo y fija el centro.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…e5 is their whole idea. Before your d5 clamp lands, keep enough pressure on d6 so their break never comes free.',
        '…e5 es toda su idea. Antes de que llegue tu bloqueo con d5, mantén suficiente presión sobre d6 para que su ruptura nunca sea gratis.',
      ),
    },
    {
      id: 'classical-be7',
      line: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7',
      name: l('…Be7: the Classical', '…Ae7: la Clásica'),
      you: l(
        'They develop quietly and keep …d6 flexible. Your king should castle before their queen reaches h5 and the kingside turns dangerous.',
        'Desarrollan con calma y mantienen flexible …d6. Tu rey debe enrocarse antes de que su dama llegue a h5 y el flanco de rey se vuelva peligroso.',
      ),
      plan: l(
        'You castle, then play c4, Nc3 and b4. Your queenside expansion comes before their …Qe8–h5 attack can land.',
        'Enrocas y luego juegas c4, Cc3 y b4. Tu expansión en el flanco de dama llega antes de que su ataque con …De8–h5 aterrice.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…Qe8 and …Qh5 are coming. If you chase space too early, their attack lands while your queenside pieces are sleeping.',
        '…De8 y …Dh5 están por llegar. Si persigues espacio demasiado pronto, su ataque aterriza mientras tus piezas del flanco de dama duermen.',
      ),
    },
    {
      id: 'stonewall-d5',
      line: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5',
      name: l('…d5: the Stonewall', '…d5: la Stonewall'),
      you: l(
        'They fix the centre and build a wall on light squares. Your targets are the dark square e5 and their bad c8 bishop.',
        'Fijan el centro y construyen un muro en casillas claras. Tus objetivos son la casilla negra e5 y su mal alfil de c8.',
      ),
      plan: l(
        'You castle, then use c4, Nc3 and Qc2 to pressure d5. Once they consolidate, your a4 clamp stops …b5 and gains space.',
        'Enrocas y usas c4, Cc3 y Dc2 para presionar d5. Cuando consoliden, tu bloqueo con a4 detiene …b5 y gana espacio.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…Bd6 eyes h2. Never let …Ne4 and their queen swing combine while your pieces only admire the wall.',
        '…Ad6 mira a h2. Nunca permitas que …Ce4 y la salida de su dama se combinen mientras tus piezas solo admiran el muro.',
      ),
    },
  ],
}
