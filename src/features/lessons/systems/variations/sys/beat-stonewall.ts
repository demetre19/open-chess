import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-stonewall',
  root: {
    you: l(
      'You answer the Stonewall with …d5, …Nf6 and an early …c5: hit d4 before the wall is finished, then claim the e4 hole it leaves.',
      'Respondes a la Stonewall con …d5, …Cf6 y un …c5 temprano: presiona d4 antes de que se complete el muro y reclama el hueco de e4.',
    ),
    plan: l(
      'You play …d5, …Nf6, …e6 and …c5. Challenge their attacking bishop with …Bd6 or …Bf5, then plant a knight on e4.',
      'Juegas …d5, …Cf6, …e6 y …c5. Desafía a su alfil atacante con …Ad6 o …Af5 y luego instala un caballo en e4.',
    ),
    planArrows: 'd7d5 g8f6',
  },
  nodes: [
    {
      id: 'bd3',
      line: 'd4 d5 e3 Nf6 Bd3',
      name: l('Bd3: the attacking post', 'Ad3: el puesto de ataque'),
      you: l(
        'They post the bishop where it aims at your h7. Your centre is unchallenged, so your …c5 counterpunch lands with full force.',
        'Colocan el alfil apuntando a tu h7. Tu centro no está en disputa, así que tu contragolpe …c5 llega con toda su fuerza.',
      ),
      plan: l(
        'You play …e6 and …c5 in either order. Once their wall rises with f4, your bishop challenges theirs from d6.',
        'Juegas …e6 y …c5 en cualquier orden. Cuando su muro se levante con f4, tu alfil desafía al suyo desde d6.',
      ),
      planArrows: 'c7c5 e7e6',
      watch: l(
        'Their f4 is coming, and with it Ne5 and the kingside storm. Your counterplay must already be in motion.',
        'Su f4 está por llegar, y con él Ce5 y la tormenta en el flanco de rey. Tu contrajuego debe estar ya en marcha.',
      ),
    },
    {
      id: 'wall-first',
      line: 'd4 d5 e3 Nf6 f4',
      name: l('f4: the wall comes first', 'f4: primero el muro'),
      you: l(
        'They build the wall before developing a single piece. Your strike on d4 comes now, while their centre has no support.',
        'Construyen el muro antes de desarrollar una sola pieza. Tu golpe a d4 llega ahora, cuando su centro no tiene apoyo.',
      ),
      plan: l(
        'You play …c5 and …Nc6, then trade on d4 when cxd4 leaves their pawn isolated. …Bf5 trades their best bishop.',
        'Juegas …c5 y …Cc6, y luego cambias en d4 cuando cxd4 deje su peón aislado. …Af5 cambia su mejor alfil.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Wait too long and …e5 becomes impossible: your pieces get squeezed behind their wall.',
        'Espera demasiado y …e5 será imposible: tus piezas quedarán asfixiadas tras su muro.',
      ),
    },
    {
      id: 'nd2',
      line: 'd4 d5 e3 Nf6 Bd3 e6 Nd2',
      name: l('Nd2: solid before the wall', 'Cd2: sólido antes del muro'),
      you: l(
        'They reinforce d4 before pushing f4. Your plan is unchanged: the same …c5 hits the pawn they are working to protect.',
        'Refuerzan d4 antes de avanzar f4. Tu plan no cambia: el mismo …c5 golpea el peón que trabajan por proteger.',
      ),
      plan: l(
        'You play …c5 and …Nc6, then …Bd6 and …b6. Trade their attacking bishop and aim your pieces at e4.',
        'Juegas …c5 y …Cc6, luego …Ad6 y …b6. Cambia su alfil atacante y apunta tus piezas a e4.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Their knight heads to f3 and e5 once f4 lands. Slow moves let their attack build for free.',
        'Su caballo se dirige a f3 y e5 cuando caiga f4. Las jugadas lentas dejan que su ataque crezca gratis.',
      ),
    },
    {
      id: 'f4',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4',
      name: l('f4: the wall is up', 'f4: el muro está en pie'),
      you: l(
        'The wall is complete: they control e5 and prepare Ne5. Your …c5 must land now — once their attack starts, it is too late.',
        'El muro está completo: controlan e5 y preparan Ce5. Tu …c5 debe llegar ya: cuando empiece su ataque será tarde.',
      ),
      plan: l(
        'You play …c5 at once. Against c3 answer …Nc6; against Nf3 choose …b6 and …Bb7 — either way your pressure hits d4.',
        'Juegas …c5 de inmediato. Contra c3 responde …Cc6; contra Cf3 elige …b6 y …Ab7: en ambos casos presionas d4.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Their plan is Ne5, Rf3–h3 or the g4 storm. Your trades and central breaks take the pieces out before it starts.',
        'Su plan es Ce5, Tf3–h3 o la tormenta con g4. Tus cambios y rupturas centrales apartan las piezas antes de que empiece.',
      ),
    },
    {
      id: 'nf3',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 Nf3',
      name: l('Nf3: the flexible knight', 'Cf3: el caballo flexible'),
      you: l(
        'They develop and keep c3 in reserve. Your problem bishop gets its route: the long diagonal is where it fights their Bd3.',
        'Desarrollan y guardan c3 en reserva. Tu alfil problemático encuentra su ruta: la gran diagonal, donde combate a su Ad3.',
      ),
      plan: l(
        'You play …b6, …Bb7, …Be7 and …O-O. Your bishop on b7 and the c5 pawn squeeze d4 from both sides.',
        'Juegas …b6, …Ab7, …Ae7 y …O-O. Tu alfil en b7 y el peón de c5 presionan d4 desde ambos lados.',
      ),
      planArrows: 'b7b6',
      watch: l(
        'Their c3 is still coming. Do not trade on d4 too early — exchange only when it leaves a lasting target.',
        'Su c3 aún está por llegar. No cambies en d4 demasiado pronto: cambia solo cuando deje un objetivo duradero.',
      ),
    },
    {
      id: 'c3',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3',
      name: l('c3: the cemented wall', 'c3: el muro cementado'),
      you: l(
        'They cement d4 with a second pawn. Your …Nc6 piles onto the same square, and every exchange there leaves it isolated.',
        'Cimentan d4 con un segundo peón. Tu …Cc6 se amontona sobre la misma casilla y cada cambio allí lo deja aislado.',
      ),
      plan: l(
        'You play …Nc6, …Bd6 and …O-O, then …b6. Prepare …cxd4 the moment it leaves their d4 pawn a fixed target.',
        'Juegas …Cc6, …Ad6 y …O-O, luego …b6. Prepara …cxd4 en el momento en que deje su peón de d4 como blanco fijo.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Their Bxh7+ trick lurks once both sides castle. Your knight must stay near f6 guarding h7.',
        'Su truco de Axh7+ acecha cuando ambos enrocan. Tu caballo debe quedarse cerca de f6 defendiendo h7.',
      ),
    },
    {
      id: 'greek-gift',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6 Nf3 Bd6 O-O O-O Nbd2 b6 Bxh7+',
      kind: 'trap',
      name: l('Bxh7+: the Greek gift', 'Axh7+: el regalo griego'),
      you: l(
        'They sacrifice the bishop on h7 — but your f6 knight guards the square. Take it with the knight and the bishop is simply gone.',
        'Sacrifican el alfil en h7, pero tu caballo de f6 defiende la casilla. Tómalo con el caballo y el alfil simplemente se pierde.',
      ),
      plan: l(
        'You play …Nxh7. Your king never steps out, their attack is over, and your extra piece decides the game.',
        'Juegas …Cxh7. Tu rey nunca sale, su ataque terminó y tu pieza de más decide la partida.',
      ),
      planArrows: 'f6h7',
      watch: l(
        'Take only with the knight. …Kxh7 walks into Ng5+ and the real Greek gift — your king must stay home.',
        'Toma solo con el caballo. …Rxh7 cae en Cg5+ y el verdadero regalo griego: tu rey debe quedarse en casa.',
      ),
    },
  ],
}
