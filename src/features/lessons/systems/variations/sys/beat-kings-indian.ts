import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-kings-indian',
  root: {
    you: l(
      'You face the King’s Indian: they concede the centre, hit it with …e5 and storm your king. Your space is safe only once the centre closes.',
      'Enfrentas la India de Rey: ceden el centro, lo golpean con …e5 y asaltan tu rey. Tu espacio solo es seguro cuando el centro se cierra.',
    ),
    plan: l(
      'You build d4, c4, Nc3 and e4. When they commit to …e5 or …c5, close with d5; then your knight reroutes and your queenside race begins.',
      'Construyes con d4, c4, Cc3 y e4. Cuando se comprometen con …e5 o …c5, cierra con d5; luego tu caballo se reubica y empieza tu carrera en el flanco de dama.',
    ),
    planArrows: 'd2d4 c2c4',
  },
  nodes: [
    {
      id: 'flexible-knight',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6',
      name: l('…Na6: the flexible knight', '…Ca6: el caballo flexible'),
      you: l(
        'They keep the c-pawn free and prepare …c5 or …Nc5. Your set-up is unchanged because this flexible knight creates no threat yet.',
        'Mantienen libre el peón c y preparan …c5 o …Cc5. Tu esquema no cambia porque este caballo flexible aún no crea ninguna amenaza.',
      ),
      plan: l(
        'You castle, then develop Be3. If …Ng4 follows, Bg5 pins the knight and Bc1 calmly keeps your bishop active.',
        'Enrocas y luego desarrollas Ae3. Si sigue …Cg4, Ag5 clava al caballo y Ac1 mantiene activo tu alfil con calma.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…Ng4 looks active but exposes the knight. Watch for …f6 and …f5: exf5 or h3 can turn the storm into a target.',
        '…Cg4 parece activo, pero expone al caballo. Vigila …f6 y …f5: exf5 o h3 pueden convertir la tormenta en un objetivo.',
      ),
    },
    {
      id: 'patient-knight',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Nbd7',
      name: l('…Nbd7: the patient knight', '…Cbd7: el caballo paciente'),
      you: l(
        'They support …e5 while keeping …c6 and …b5 available. Your clamp still works, but their queenside counterplay can develop faster.',
        'Apoyan …e5 y mantienen disponibles …c6 y …b5. Tu candado sigue funcionando, pero su contrajuego en el flanco de dama puede desarrollarse más rápido.',
      ),
      plan: l(
        'You castle, develop Be3 and close with d5 when …c6 appears. Your space then leaves their knight passive and their break late.',
        'Enrocas, desarrollas Ae3 y cierras con d5 cuando aparezca …c6. Tu espacio deja entonces pasivo su caballo y tardía su ruptura.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…c6 prepares …b5 and …Qc7. If you hesitate after it appears, your d4 centre becomes the target instead of a clamp.',
        '…c6 prepara …b5 y …Dc7. Si dudas cuando aparece, tu centro de d4 se convierte en el objetivo en vez de un candado.',
      ),
    },
    {
      id: 'benoni-challenge',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 c5',
      name: l('…c5: the Benoni challenge', '…c5: el desafío Benoni'),
      you: l(
        'They attack d4 before playing …e5, aiming for Benoni counterplay. Your space can become permanent if you push past instead of trading.',
        'Atacan d4 antes de jugar …e5, buscando contrajuego Benoni. Tu espacio puede volverse permanente si avanzas en lugar de cambiar.',
      ),
      plan: l(
        'You play d5 at once, castle, and answer …exd5 with exd5. Your space wedge squeezes their pieces while development stays smooth.',
        'Juegas d5 de inmediato, enrocas y respondes a …exd5 con exd5. Tu cuña de espacio aprieta sus piezas y el desarrollo sigue fluido.',
      ),
      planArrows: 'd4d5',
      watch: l(
        '…e6 undermines the wedge at once. Do not exchange it away: your plan depends on keeping the advanced pawn cramping them.',
        '…e6 mina la cuña de inmediato. No la cambies: tu plan depende de mantener avanzado el peón que los incomoda.',
      ),
    },
    {
      id: 'central-counterpunch',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5',
      name: l('…e5: the counterpunch', '…e5: el contragolpe'),
      you: l(
        'They strike your centre before you can finish development. Closing it at the right moment leaves the g7 bishop staring at a wall.',
        'Golpean tu centro antes de que termines el desarrollo. Cerrarlo en el momento justo deja al alfil de g7 mirando una pared.',
      ),
      plan: l(
        'You castle first. After …Nc6 you close with d5, reroute your knight through e1 to d3, and start the queenside race.',
        'Enrocas primero. Tras …Cc6 cierras con d5, reubicas tu caballo por e1 a d3 y empiezas la carrera en el flanco de dama.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…f5 is their storm. Do not panic: your f3 resource slows it, while b4, a4 and c5 open the side you own.',
        '…f5 es su tormenta. No entres en pánico: tu recurso f3 la frena, mientras b4, a4 y c5 abren el lado que dominas.',
      ),
    },
  ],
}
