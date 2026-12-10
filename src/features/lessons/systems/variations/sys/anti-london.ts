import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'anti-london',
  root: {
    you: l(
      'You do not copy their slow pyramid. You build a compact king position, then hit d4 and b2 while their bishop is away from home.',
      'No copias su pirámide lenta. Construyes una posición compacta de rey y luego atacas d4 y b2 mientras su alfil está lejos.',
    ),
    plan: l(
      'You play …Nf6, …g6, …Bg7, …d5 and castle. Then …c5, …Nc6 and often …Nh5 or …Qb6 start the pressure.',
      'Juegas …Cf6, …g6, …Ag7, …d5 y enroque. Luego …c5, …Cc6 y a menudo …Ch5 o …Db6 inician la presión.',
    ),
    planArrows: 'g8f6 g7g6 f8g7 d7d5',
  },
  nodes: [
    {
      id: 'bf4',
      line: 'd4 Nf6 Bf4',
      name: l('Bf4: the accelerated London', 'Af4: el Londres acelerado'),
      you: l(
        'Their bishop comes out before anything else. It stops …e5 for now, but b2 is already weaker and your plan does not change.',
        'Su alfil sale antes que todo. Frena …e5 por ahora, pero b2 ya es más débil y tu plan no cambia.',
      ),
      plan: l(
        'You play …g6, …Bg7 and …d5. Do not chase the bishop yet: first make your own position impossible to shake.',
        'Juegas …g6, …Ag7 y …d5. Todavía no persigas al alfil: primero haz tu posición imposible de sacudir.',
      ),
      planArrows: 'g7g6 f8g7 d7d5',
      watch: l(
        'Nf3 and c3 complete their pyramid. Your answer is not fear but development followed by …c5.',
        'Cf3 y c3 completan su pirámide. Tu respuesta no es miedo, sino desarrollo seguido de …c5.',
      ),
      watchArrows: 'g1f3 c2c3',
    },
    {
      id: 'nc3',
      line: 'd4 Nf6 Nc3',
      name: l('Nc3: the Jobava knight', 'Cc3: el caballo Jobava'),
      you: l(
        'They want e4 and quick attacking chances. For you, the knight also blocks c2-c3, so their d4 pawn can become a target.',
        'Quieren e4 y ataques rápidos. El caballo también bloquea c2-c3, así que su peón de d4 puede ser un objetivo.',
      ),
      plan: l(
        'You play …d5 at once, then …g6 and …Bg7. Never let e4 arrive without a fight in the centre.',
        'Juegas …d5 de inmediato, luego …g6 y …Ag7. Nunca dejes que e4 llegue sin lucha en el centro.',
      ),
      planArrows: 'd7d5 g7g6 f8g7',
      watch: l(
        'Bf4 and Qd2 can point at your king. Stay compact, castle, and use …c5 before their attack is real.',
        'Af4 y Dd2 pueden apuntar a tu rey. Mantente compacto, enrócate y usa …c5 antes de que su ataque sea real.',
      ),
      watchArrows: 'c1f4 d1d2',
    },
    {
      id: 'nf3',
      line: 'd4 Nf6 Nf3',
      name: l('Nf3: the patient pyramid', 'Cf3: la pirámide paciente'),
      you: l(
        'They control e5 and prepare the normal London. You can claim d5 now and give your fianchetto a solid centre behind it.',
        'Controlan e5 y preparan el Londres normal. Puedes tomar d5 ahora y dar a tu fianchetto un centro sólido detrás.',
      ),
      plan: l(
        'You play …d5, …g6 and …Bg7. If they continue slowly, castle and hit the centre with …c5.',
        'Juegas …d5, …g6 y …Ag7. Si siguen despacio, enrócate y golpea el centro con …c5.',
      ),
      planArrows: 'd7d5 g7g6 f8g7',
      watch: l(
        'Bf4 and e3 are quiet, not harmless: their bishop will stare at h7 once you castle.',
        'Af4 y e3 son tranquilos, no inofensivos: su alfil mirará a h7 cuando te enroques.',
      ),
      watchArrows: 'c1f4 e2e3',
    },
    {
      id: 'c3',
      line: 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 d5 c3',
      name: l('c3: the wall is complete', 'c3: el muro está completo'),
      you: l(
        'Their centre is solid, so taking it apart at once will not work. You finish your king safety first, then attack the base.',
        'Su centro es sólido, así que desarmarlo de inmediato no funcionará. Primero pones a salvo tu rey y luego atacas la base.',
      ),
      plan: l(
        'You castle, then play …c5. If they defend quietly, …Nh5 hunts the bishop and …Qb6 hits b2 and d4.',
        'Enrócate y luego juegas …c5. Si defienden con calma, …Ch5 caza al alfil y …Db6 ataca b2 y d4.',
      ),
      planArrows: 'e8g8 c7c5 f6h5 d8b6',
      watch: l(
        'Bd3 aims at h7. Do not open the centre before castling, and never let their knight sit on e5 for free.',
        'Ad3 apunta a h7. No abras el centro antes de enrocarte y nunca dejes que su caballo viva gratis en e5.',
      ),
      watchArrows: 'f1d3 f3e5',
    },
    {
      id: 'quiet-bishop',
      line: 'd4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Bd3',
      also: ['d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2'],
      name: l('Bd3 or Be2: quiet development', 'Ad3 o Ae2: desarrollo tranquilo'),
      you: l(
        'They develop without guarding d4 beyond the opening. You can castle first and then choose the moment for …c5.',
        'Se desarrollan sin defender d4 más allá de la apertura. Puedes enrocarte primero y luego elegir el momento de …c5.',
      ),
      plan: l(
        'You castle, play …c5, and meet slow play with …Nc6. If the bishop stays on f4, …Nh5 remains a useful threat.',
        'Enrócate, juega …c5 y responde al juego lento con …Cc6. Si el alfil sigue en f4, …Ch5 sigue siendo útil.',
      ),
      planArrows: 'e8g8 c7c5 b8c6 f6h5',
      watch: l(
        'Ne5 is their active idea. When it lands, challenge it with pieces or prepare …f6 rather than ignoring it.',
        'Ce5 es su idea activa. Cuando llegue, desafíalo con piezas o prepara …f6 en vez de ignorarlo.',
      ),
      watchArrows: 'f3e5 f7f6',
    },
    {
      id: 'h3',
      line: 'd4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 h3',
      name: l('h3: they fear …Nh5', 'h3: temen …Ch5'),
      you: l(
        'They spend a tempo saving the bishop from your knight. That is a small victory: their development just became slower.',
        'Gastan un tiempo para salvar al alfil de tu caballo. Es una pequeña victoria: su desarrollo se ha vuelto más lento.',
      ),
      plan: l(
        'You castle and play …c5 anyway. Without …Nh5, use …b6, …Bb7 and …Nc6 to pressure the centre calmly.',
        'Enrócate y juega …c5 igualmente. Sin …Ch5, usa …b6, …Ab7 y …Cc6 para presionar el centro con calma.',
      ),
      planArrows: 'e8g8 c7c5 b7b6 c8b7',
      watch: l(
        'h3 also gives their bishop a square on h2. Do not spend moves hunting it when development is worth more.',
        'h3 también da a su alfil una casilla en h2. No gastes jugadas cazándolo cuando el desarrollo vale más.',
      ),
      watchArrows: 'f4h2',
    },
  ],
}
