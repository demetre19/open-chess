import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-vienna',
  root: {
    you: l(
      'You meet the Vienna with counterplay, never fear: hit f4 with ...d5, capture on e4 against Bc4, and out-develop the slow lines.',
      'Respondes a la Vienesa con contrajuego, sin miedo: golpea f4 con ...d5, captura en e4 contra Ac4 y supera en desarrollo las líneas lentas.',
    ),
    plan: l(
      'Your answers: ...d5 against f4 and g3, ...Nxe4 against Bc4, ...Nc6 against Nf3. Your centre and king safety come first.',
      'Tus respuestas: ...d5 contra f4 y g3, ...Cxe4 contra Ac4, ...Cc6 contra Cf3. Tu centro y la seguridad de tu rey van primero.',
    ),
    planArrows: 'd7d5 f6e4',
  },
  nodes: [
    {
      id: 'bc4',
      line: 'e4 e5 Nc3 Nf6 Bc4',
      name: l('Bc4: the fake Italian', 'Ac4: la italiana falsa'),
      you: l(
        'They copy the Italian shape, but Nc3 blocks their c-pawn and f2 is tender. Your knight can test them at once.',
        'Copian la forma italiana, pero Cc3 bloquea su peón c y f2 está tierno. Tu caballo puede ponerlos a prueba de inmediato.',
      ),
      plan: l(
        'You capture ...Nxe4: if they recapture, ...d5 forks bishop and knight; if Qh5, retreat ...Nd6 with gain of time.',
        'Capturas ...Cxe4: si recapturan, ...d5 bifurca alfil y caballo; si Dh5, retírate ...Cd6 ganando tiempo.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Qh5 is their trap attempt, hitting e5 and eyeing f7. Stay calm: your retreating knight covers everything.',
        'Dh5 es su intento de trampa, golpeando e5 y mirando f7. Mantén la calma: tu caballo en retirada lo cubre todo.',
      ),
    },
    {
      id: 'nf3',
      line: 'e4 e5 Nc3 Nf6 Nf3',
      name: l('Nf3: the quiet Three Knights', 'Cf3: los tres caballos tranquilos'),
      you: l(
        'They develop calmly and may transpose into quiet Italian structures. Your development is easy and symmetrical.',
        'Se desarrollan con calma y pueden transponer a estructuras italianas tranquilas. Tu desarrollo es fácil y simétrico.',
      ),
      plan: l(
        'You play ...Nc6, then ...Bb4 pins their knight and you castle fast. Control d4 before they ever do.',
        'Juegas ...Cc6, luego ...Ab4 clava su caballo y enrocas rápido. Controla d4 antes de que ellos lo hagan.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Bc4 next transposes to the Italian family. Your pin on their c3 knight keeps their centre from expanding.',
        'Ac4 transpone a la familia italiana. Tu clavada sobre su caballo de c3 evita que su centro se expanda.',
      ),
    },
    {
      id: 'f4',
      line: 'e4 e5 Nc3 Nf6 f4',
      name: l('f4: the Vienna Gambit', 'f4: el Gambito de Viena'),
      you: l(
        'They offer the f-pawn as bait: taking it lets e5 kick your knight backwards. You counter in the centre instead.',
        'Ofrecen el peón f como cebo: tomarlo permite a e5 expulsar tu caballo hacia atrás. Tú contraatacas en el centro.',
      ),
      plan: l(
        'You strike ...d5 before e5 lands. After fxe5 your knight takes e4, and ...f5 feeds it instead of retreating.',
        'Golpeas ...d5 antes de que llegue e5. Tras fxe5 tu caballo toma e4, y ...f5 lo alimenta en vez de retirarlo.',
      ),
      planArrows: 'd7d5',
      watch: l(
        '...exf4 is the trap they hope for: e5 kicks your knight backwards and their centre grows fat on your time.',
        '...exf4 es la trampa que esperan: e5 expulsa tu caballo hacia atrás y su centro engorda a costa de tu tiempo.',
      ),
    },
    {
      id: 'g3',
      line: 'e4 e5 Nc3 Nf6 g3',
      name: l('g3: the slow fianchetto', 'g3: el fianchetto lento'),
      you: l(
        'They choose a slow fianchetto, aiming at the centre from afar. You can seize that centre before their bishop wakes.',
        'Eligen un fianchetto lento, apuntando al centro desde lejos. Puedes tomar ese centro antes de que su alfil despierte.',
      ),
      plan: l(
        'You play ...d5 at once. After exd5 ...Nxd5, you trade on c3 and develop actively with ...Bc5.',
        'Juegas ...d5 de inmediato. Tras exd5 ...Cxd5, cambias en c3 y te desarrollas activamente con ...Ac5.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Their g2 bishop will press your queenside later. Keep your centre fluid so it never becomes a fixed target.',
        'Su alfil de g2 presionará luego tu flanco de dama. Mantén tu centro fluido para que nunca sea un objetivo fijo.',
      ),
    },
    {
      id: 'nxe4-recapture',
      line: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Nxe4',
      name: l('Nxe4: they take the bait', 'Cxe4: muerden el cebo'),
      you: l(
        'They recaptured your knight, but your central fork now wins everything back. Your piece investment was temporary.',
        'Recapturaron tu caballo, pero tu horquilla central lo recupera todo ahora. Tu inversión de pieza era temporal.',
      ),
      plan: l(
        'You play ...d5, forking their bishop and knight. You regain the piece with a broad, healthy centre.',
        'Juegas ...d5, bifurcando su alfil y su caballo. Recuperas la pieza con un centro amplio y sano.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Do not delay the fork: every tempo you donate lets their knight escape and your sacrifice becomes real.',
        'No retrases la horquilla: cada tempo que regales deja escapar a su caballo y tu sacrificio se vuelve real.',
      ),
    },
    {
      id: 'qh5',
      line: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5',
      name: l('Qh5: the panic test', 'Dh5: la prueba de pánico'),
      you: l(
        'They attack your e5 pawn and eye f7, hoping you panic. Your calm retreat hits their bishop and covers everything.',
        'Atacan tu peón de e5 y apuntan a f7, esperando que entres en pánico. Tu retirada tranquila golpea su alfil y lo cubre todo.',
      ),
      plan: l(
        'You retreat ...Nd6 with gain of time, attacking the c4 bishop while covering f7. Then develop fast and castle.',
        'Te retiras ...Cd6 ganando tiempo, atacando el alfil de c4 mientras cubres f7. Luego desarrolla rápido y enroca.',
      ),
      planArrows: 'e4d6',
      watch: l(
        'Qxe5+ looks scary, but after ...Qe7 their early queen raid only costs them development time.',
        'Dxe5+ asusta, pero tras ...De7 su salida temprana de dama solo les cuesta tiempo de desarrollo.',
      ),
    },
  ],
}
