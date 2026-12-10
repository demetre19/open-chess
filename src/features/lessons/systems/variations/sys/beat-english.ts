import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-english',
  root: {
    you: l(
      'You answer 1.c4 with …e5 and treat the English as a reversed Sicilian: your centre and development come before copying the flank play.',
      'Respondes a 1.c4 con …e5 y tratas la Inglesa como una Siciliana invertida: tu centro y tu desarrollo van antes que copiar los flancos.',
    ),
    plan: l(
      'You strike …d5 when allowed, meet Nf3 with …Nc6 and …Bb4, and use …e4 only when it wins time.',
      'Golpeas …d5 cuando puedas, respondes a Cf3 con …Cc6 y …Ab4, y usas …e4 solo cuando gane tiempo.',
    ),
    planArrows: 'e7e5',
  },
  nodes: [
    {
      id: 'nc3',
      line: 'c4 e5 Nc3',
      name: l('Nc3: the reversed Sicilian', 'Cc3: la Siciliana invertida'),
      you: l(
        'They control d5 and e4 while keeping their central pawns hidden. Your answer is still direct development, not a passive copy.',
        'Controlan d5 y e4 mientras mantienen ocultos sus peones centrales. Tu respuesta sigue siendo desarrollo directo, no una copia pasiva.',
      ),
      plan: l(
        'You play …Nf6, then meet their setup with …d5 or the Four Knights pin. Keep your queen home and your pieces active.',
        'Juegas …Cf6 y luego respondes a su disposición con …d5 o la clavada de los Cuatro Caballos. Mantén tu dama en casa y tus piezas activas.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Nd5 can look threatening once your knight reaches f6. It is often loose; calculate …e4 before retreating.',
        'Cd5 puede parecer amenazante cuando tu caballo llega a f6. A menudo está suelto; calcula …e4 antes de retirarte.',
      ),
    },
    {
      id: 'early-fianchetto',
      line: 'c4 e5 g3',
      name: l('g3: the immediate fianchetto', 'g3: el fianchetto inmediato'),
      you: l(
        'They fianchetto before developing, so your centre can seize space before the long diagonal becomes powerful.',
        'Su fianchetto llega antes del desarrollo, así que tu centro puede ganar espacio antes de que la gran diagonal sea poderosa.',
      ),
      plan: l(
        'You strike …d5 immediately. If they capture, recapture with your knight after …Nf6, not with your queen.',
        'Golpeas …d5 de inmediato. Si capturan, recaptura con tu caballo tras …Cf6, no con tu dama.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'cxd5 invites a queen recapture. Do not take the bait: …Nf6 attacks the pawn while your queen stays home.',
        'cxd5 invita a recapturar con la dama. No aceptes el cebo: …Cf6 ataca el peón mientras tu dama queda en casa.',
      ),
    },
    {
      id: 'nf3',
      line: 'c4 e5 Nc3 Nf6 Nf3',
      name: l('Nf3: direct development', 'Cf3: desarrollo directo'),
      you: l(
        'They develop directly and guard e4. Your knight can still complete the Four Knights setup and ask which central commitment they want.',
        'Desarrollan directamente y defienden e4. Tu caballo aún puede completar los Cuatro Caballos y preguntar qué compromiso central quieren.',
      ),
      plan: l(
        'You play …Nc6. Against g3 use …Bb4 and castle; if their knight jumps to d5, answer with the …e4 tactic.',
        'Juegas …Cc6. Contra g3 usa …Ab4 y enrócate; si su caballo salta a d5, responde con la táctica de …e4.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Nd5 is the jump to remember. Do not fear it; your e-pawn can attack f3 while the d5 knight is exposed.',
        'Cd5 es el salto que recordar. No lo temas: tu peón de e puede atacar f3 mientras el caballo de d5 está expuesto.',
      ),
    },
    {
      id: 'd3',
      line: 'c4 e5 Nc3 Nf6 d3',
      name: l('d3: the small centre', 'd3: el centro pequeño'),
      you: l(
        'They keep a small centre and wait, but c4 still gives you a flank pawn to exchange for central space.',
        'Mantienen un centro pequeño y esperan, pero c4 aún te da un peón de flanco para cambiar por espacio central.',
      ),
      plan: l(
        'You strike …d5 anyway. After cxd5 recapture with your knight, keep it active with …Nb6, then develop …Nc6.',
        'Golpeas …d5 igualmente. Tras cxd5 recaptura con tu caballo, mantenlo activo con …Cb6 y desarrolla …Cc6.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'A slow d3 does not mean harmless: g3 and Bg2 still press d5. Your pieces must stay active rather than trade everything.',
        'Un d3 lento no es inofensivo: g3 y Ag2 aún presionan d5. Tus piezas deben seguir activas en lugar de cambiarlo todo.',
      ),
    },
    {
      id: 'carls-fianchetto',
      line: 'c4 e5 Nc3 Nf6 g3',
      name: l('g3: the Carls-Bremen fianchetto', 'g3: el fianchetto Carls-Bremen'),
      you: l(
        'They combine Nc3 with the fianchetto and expect the long diagonal to restrain your centre. You can still force the pawn exchange.',
        'Combinan Cc3 con el fianchetto y esperan que la gran diagonal frene tu centro. Aún puedes forzar el cambio de peones.',
      ),
      plan: l(
        'You play …d5. After cxd5 recapture with your knight, use …Nb6 to keep it active, then develop …Nc6 and …Be7.',
        'Juegas …d5. Tras cxd5 recaptura con tu caballo, usa …Cb6 para mantenerlo activo y desarrolla …Cc6 y …Ae7.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'The bishop on g2 will press your knight on d5. Do not cling to the square; stepping to b6 keeps your position fluid.',
        'El alfil de g2 presionará tu caballo en d5. No te aferres a la casilla; retirarte a b6 mantiene fluida tu posición.',
      ),
    },
    {
      id: 'premature-nd5',
      line: 'c4 e5 Nc3 Nf6 Nf3 Nc6 Nd5',
      kind: 'trap',
      name: l('Nd5: the premature jump', 'Cd5: el salto prematuro'),
      you: l(
        'They jump before supporting the knight. Your e-pawn can chase the f3 knight first, turning both of their knights into targets.',
        'Saltan antes de apoyar el caballo. Tu peón de e puede expulsar primero al caballo de f3 y convertir ambos caballos en objetivos.',
      ),
      plan: l(
        'You push …e4. After Ng5, play …Nxd5; if cxd5 follows, your queen captures the stranded knight on g5.',
        'Empujas …e4. Tras Cg5, juega …Cxd5; si sigue cxd5, tu dama captura el caballo abandonado en g5.',
      ),
      planArrows: 'e5e4',
      watch: l(
        'The trick works because both knights are loose. Calculate the sequence before grabbing material; order matters.',
        'El truco funciona porque ambos caballos están sueltos. Calcula la secuencia antes de tomar material; el orden importa.',
      ),
    },
    {
      id: 'four-knights-fianchetto',
      line: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3',
      name: l('g3: the Four Knights fianchetto', 'g3: el fianchetto de los Cuatro Caballos'),
      you: l(
        'They choose the fianchetto after both knights are out. Your bishop pin is the point: c3 becomes less useful before the centre opens.',
        'Eligen el fianchetto con ambos caballos desarrollados. Tu clavada del alfil es la clave: c3 pierde utilidad antes de abrirse el centro.',
      ),
      plan: l(
        'You play …Bb4, castle, then push …e4 only when it attacks f3. After Ng5, exchange on c3 at the right moment.',
        'Juegas …Ab4, enrócate y empuja …e4 solo cuando ataque f3. Tras Cg5, cambia en c3 en el momento justo.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'If you rush …e4 without the pin, the pawn can become a target. The pressure on c3 is what gives your push teeth.',
        'Si apuras …e4 sin la clavada, el peón puede ser un objetivo. La presión sobre c3 es lo que da fuerza a tu avance.',
      ),
    },
  ],
}
