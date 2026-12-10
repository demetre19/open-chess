import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-pirc',
  root: {
    you: l(
      'You meet the Pirc with a fianchetto clamp: take the centre first, then use g3, Bg2 and flexible knights before they counterpunch.',
      'Enfrentas la Pirc con un candado fianchetto: tomas primero el centro y luego usas g3, Ag2 y caballos flexibles antes de su contragolpe.',
    ),
    plan: l(
      'You play e4, d4, Nc3, g3, Bg2 and Nge2. Castle at the right moment, use h3 against …Bg4, and answer wing play with e5.',
      'Juegas e4, d4, Cc3, g3, Ag2 y Cge2. Enroca en el momento justo, usa h3 contra …Ag4 y responde al juego de flanco con e5.',
    ),
    planArrows: 'e2e4',
  },
  nodes: [
    {
      id: 'bg4-pin',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 Bg4',
      name: l('…Bg4: the premature pin', '…Ag4: la clavada prematura'),
      you: l(
        'They pin your e2 knight against the queen, but the bishop has left the queenside. You can ask it to declare at once.',
        'Clavan tu caballo de e2 contra la dama, pero el alfil dejó el flanco de dama. Puedes pedirle que se declare ya.',
      ),
      plan: l(
        'You play h3. If they take on e2, recapture with your queen; then your centre stays intact and e5 remains your central break.',
        'Juegas h3. Si toman en e2, recapturas con tu dama; tu centro queda intacto y e5 sigue siendo tu ruptura central.',
      ),
      planArrows: 'h2h3',
      watch: l(
        'The bishop is pinning your knight to the queen along g4–e2. Never ignore a capture on e2 or a surprise central strike.',
        'El alfil clava tu caballo contra la dama por g4–e2. No ignores jamás una captura en e2 ni un golpe central sorpresa.',
      ),
    },
    {
      id: 'c6-buildup',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 c6',
      name: l('…c6: queenside build-up', '…c6: despliegue en el flanco de dama'),
      you: l(
        'They choose a flexible queenside build-up: …b5 and …Qc7 are coming, while their central break waits. Your centre is untouched.',
        'Eligen un despliegue flexible en el flanco de dama: llegan …b5 y …Dc7 mientras su ruptura central espera. Tu centro está intacto.',
      ),
      plan: l(
        'You castle. If …b5 follows, you strike e5 before …b4 kicks your knight; do not drift while the flank pawn advances.',
        'Enrocas. Si sigue …b5, golpeas e5 antes de que …b4 expulse tu caballo; no divagues mientras avanza el peón de flanco.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…b4 will hit your c3 knight and undermine e4. The warning sign is an open centre plus a wing pawn push.',
        '…b4 golpeará tu caballo de c3 y minará e4. La señal es un centro abierto más un empuje de peón de flanco.',
      ),
    },
    {
      id: 'e5-counterpunch',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5',
      name: l('…e5: the counterpunch', '…e5: el contragolpe'),
      you: l(
        'They counterpunch your broad centre at once. You can castle calmly because the central tension will not run away.',
        'Contragolpean tu amplio centro de inmediato. Puedes enrocar con calma porque la tensión central no desaparecerá.',
      ),
      plan: l(
        'You castle first. Then h3 and Be3 support your clamp; if they exchange on d4, recapture with your knight.',
        'Enrocas primero. Luego h3 y Ae3 apoyan tu candado; si cambian en d4, recapturas con tu caballo.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…exd4 opens the e-file and challenges your centre. Do not release the tension before your king is safe.',
        '…exd4 abre la columna e y desafía tu centro. No sueltes la tensión antes de que tu rey esté seguro.',
      ),
    },
    {
      id: 'nbd7-flexible',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nbd7',
      name: l('…Nbd7: flexible support', '…Cbd7: apoyo flexible'),
      you: l(
        'They support e5 without blocking the c-pawn, keeping …c5 or …c6 available. Your flexible pieces still squeeze d5.',
        'Apoyan e5 sin bloquear el peón c y mantienen …c5 o …c6 disponibles. Tus piezas flexibles aún aprietan d5.',
      ),
      plan: l(
        'You play h3, stopping …Bg4 and preparing Be3. Keep the central tension until your pieces point at d5.',
        'Juegas h3, detienes …Ag4 y preparas Ae3. Mantén la tensión central hasta que tus piezas apunten a d5.',
      ),
      planArrows: 'h2h3',
      watch: l(
        'Their knight may hop to c5 or f8. If …exd4 comes first, your knight recapture must keep e4 protected.',
        'Su caballo puede saltar a c5 o f8. Si …exd4 llega primero, tu recaptura de caballo debe mantener protegido e4.',
      ),
    },
    {
      id: 'nc6-pressure',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 O-O Nc6',
      name: l('…Nc6: pressure on d4', '…Cc6: presión sobre d4'),
      you: l(
        'They pressure d4 directly and force you to declare the centre. Your clamp works because h3 and Be3 come before concessions.',
        'Presionan d4 directamente y te obligan a declarar el centro. Tu candado funciona porque h3 y Ae3 llegan antes que las concesiones.',
      ),
      plan: l(
        'You play h3, then Be3. When …Re8 and …exd4 come, recapture with your knight and keep d5 in reserve.',
        'Juegas h3 y luego Ae3. Cuando lleguen …Te8 y …exd4, recapturas con tu caballo y guardas d5 en reserva.',
      ),
      planArrows: 'h2h3',
      watch: l(
        '…exd4 can arrive with pressure on e4. Count defenders before you release the centre or push d5.',
        '…exd4 puede llegar con presión sobre e4. Cuenta defensores antes de soltar el centro o empujar d5.',
      ),
    },
  ],
}
