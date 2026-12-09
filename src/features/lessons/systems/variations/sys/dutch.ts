import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'dutch',
  root: {
    you: l(
      'They claim the centre with d4. Your answer is always the same: f5, fighting for e4 from move one.',
      'Reclaman el centro con d4. Tu respuesta es siempre la misma: f5, luchando por e4 desde la primera jugada.',
    ),
    plan: l(
      'You play …f5, …Nf6, then choose: Leningrad (…g6 and the …e5 break) or Stonewall (…e6, …d5, Ne4).',
      'Juegas …f5, …Cf6 y luego eliges: Leningrado (…g6 y la ruptura …e5) o Stonewall (…e6, …d5, Ce4).',
    ),
    planArrows: 'f7f5 g8f6',
  },
  nodes: [
    {
      id: 'bg5',
      line: 'd4 f5 Bg5',
      name: l('…Bg5: they eye your knight', '…Ag5: apuntan a tu caballo'),
      you: l(
        'They skip the centre to bother your knight from g5. Nothing bites yet — your knight is still on g8.',
        'Se saltan el centro para molestar a tu caballo desde g5. Todavía no muerde nada: tu caballo sigue en g8.',
      ),
      plan: l(
        'You play …g6, …Bg7, castle: the calm shell. Then …h6 asks their bishop to choose before your knight moves.',
        'Juegas …g6, …Ag7 y enrocas: la estructura tranquila. Luego …h6 obliga a su alfil a decidir antes de mover tu caballo.',
      ),
      planArrows: 'g7g6',
      watch: l(
        '…Nf6 invites Bxf6, doubling your f-pawns. Finish the shell first; …h6 makes the bishop choose.',
        '…Cf6 invita Axf6, doblando tus peones f. Termina la estructura primero; …h6 obliga al alfil a elegir.',
      ),
      watchArrows: 'g5f6',
      example: {
        moves: 'g6 e3 Bg7 Bd3 d6 Nf3 h6',
        caption: l(
          'The shell first, the knight later: …h6 forces their bishop to pick a square before …Nf6.',
          'Primero la estructura, después el caballo: …h6 obliga a su alfil a elegir casilla antes de …Cf6.',
        ),
      },
    },
    {
      id: 'nc3',
      line: 'd4 f5 Nc3',
      name: l('…Nc3: they prepare e4', '…Cc3: preparan e4'),
      you: l(
        'They develop with a threat: the knight backs e4, while their own c-pawn is blocked. Your job: keep e4 covered.',
        'Desarrollan con amenaza: el caballo respalda e4, mientras su propio peón c queda bloqueado. Tu trabajo: mantener e4 cubierta.',
      ),
      plan: l(
        'You play …Nf6. If they pin it with Bg5, …d5! — the pawn takes the centre and the bishop has no target.',
        'Juegas …Cf6. Si lo clavan con Ag5, ¡…d5! — el peón toma el centro y el alfil se queda sin objetivo.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Bg5 threatens Bxf6, doubling your pawns. …d5! claims the centre and takes the sting out of the pin.',
        'Ag5 amenaza Axf6, doblando tus peones. ¡…d5! reclama el centro y le quita el filo a la clavada.',
      ),
      watchArrows: 'c1g5',
      example: {
        moves: 'Nf6 Bg5 d5 e3 e6',
        caption: l(
          'The pin arrives and …d5 answers it: your pawn takes the centre while their bishop just stares.',
          'Llega la clavada y …d5 responde: tu peón toma el centro mientras su alfil solo mira.',
        ),
      },
    },
    {
      id: 'nf3',
      line: 'd4 f5 Nf3',
      name: l('…Nf3: the quiet start', '…Cf3: el inicio tranquilo'),
      you: l(
        'They develop without fighting for e4. No threats yet — a free move to build your structure.',
        'Desarrollan sin luchar por e4. Sin amenazas por ahora: una jugada libre para construir tu estructura.',
      ),
      plan: l(
        'You play …Nf6, covering e4. Then the Leningrad shell: …g6, …Bg7, castle, …d6 — all aiming at …e5.',
        'Juegas …Cf6, cubriendo e4. Luego la estructura Leningrado: …g6, …Ag7, enroque, …d6 — todo apunta a …e5.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Their knight already guards e5 — the square your break wants. …d6 and …Qe8 build the support.',
        'Su caballo ya defiende e5, la casilla que quieres para tu ruptura. …d6 y …De8 construyen el apoyo.',
      ),
    },
    {
      id: 'c4',
      line: 'd4 f5 c4',
      name: l('…c4: the classical main', '…c4: la principal clásica'),
      you: l(
        'They take queenside space and control d5, but d4 has lost a defender. You build first, hit later.',
        'Toman espacio en el flanco de dama y controlan d5, pero d4 perdió un defensor. Tú construyes primero, golpeas después.',
      ),
      plan: l(
        'You play …Nf6, then the shell: …g6, …Bg7, castle. Your pieces point at the centre before they settle.',
        'Juegas …Cf6 y luego la estructura: …g6, …Ag7 y enroque. Tus piezas apuntan al centro antes de que se asienten.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Nc3 and e4 is their plan. Your f-pawn guards e4 — pushed too early, it simply loses a pawn.',
        'Cc3 y e4 es su plan. Tu peón f defiende e4 — empujada demasiado pronto, simplemente pierde un peón.',
      ),
      watchArrows: 'e2e4',
    },
    {
      id: 'staunton',
      line: 'd4 f5 e4',
      name: l('…e4: the Staunton Gambit', '…e4: el gambito Staunton'),
      you: l(
        'The Staunton: e4 hits your loose f5 pawn and buys them open lines. Take the pawn — it is a loan.',
        'El Staunton: e4 golpea tu peón f5 suelto y les compra líneas abiertas. Toma el peón: es un préstamo.',
      ),
      plan: l(
        'You take with …fxe4, then develop at full speed. When f3 kicks, …d5! gives it back for the centre.',
        'Capturas con …fxe4 y luego te desarrollas a toda velocidad. Cuando f3 ataque, ¡…d5! lo devuelve por el centro.',
      ),
      planArrows: 'f5e4',
      watch: l(
        'f3 comes to blast the centre open. Their speed is the danger — meet it with development, not greed.',
        'f3 llega para abrir el centro a lo grande. Su velocidad es el peligro: respóndela con desarrollo, no con avaricia.',
      ),
      watchArrows: 'f2f3',
      example: {
        moves: 'fxe4 Nc3 Nf6 f3 d5',
        caption: l(
          'Take once, develop fast — and when f3 kicks, …d5 hands the pawn back for a solid centre.',
          'Toma una vez, desarrolla rápido — y cuando f3 ataque, …d5 devuelve el peón por un centro sólido.',
        ),
      },
    },
    {
      id: 'krejcik',
      line: 'd4 f5 g4',
      name: l('…g4: the Krejcik hack', '…g4: el golpe inmediato'),
      you: l(
        'g4 stabs at your f5 pawn, which stands alone. Take the attacker: the pawn is a loan, not a prize.',
        'g4 apuñala a tu peón f5, que está solo. Captura al atacante: el peón es un préstamo, no un premio.',
      ),
      plan: l(
        'You capture with …fxg4. When h3 hits, …d5! builds your centre instead of defending loot forever.',
        'Capturas con …fxg4. Cuando llegue h3, ¡…d5! construye tu centro en vez de defender el botín para siempre.',
      ),
      planArrows: 'f5g4',
      watch: l(
        'h3 next, hitting your loose pawn. Clinging to it hands them tempo after tempo.',
        'h3 a continuación, atacando tu peón suelto. Aferrarte a él les regala tiempo tras tiempo.',
      ),
      watchArrows: 'h2h3',
      example: {
        moves: 'fxg4 h3 d5 hxg4 Bxg4',
        caption: l(
          'Take once; answer h3 with …d5. If they grab back, your bishop takes it off again.',
          'Toma una vez; responde h3 con …d5. Si recuperan, tu alfil se lo lleva de nuevo.',
        ),
      },
    },
    {
      id: 'bf4',
      line: 'd4 f5 Nf3 Nf6 Bf4',
      name: l('…Bf4: the bishop eyes c7', '…Af4: el alfil mira c7'),
      you: l(
        'Their bishop stares at c7 down the long diagonal. One pawn move from you shuts that door.',
        'Su alfil mira c7 por la gran diagonal. Una jugada de peón tuya le cierra esa puerta.',
      ),
      plan: l(
        'You play …g6, …Bg7, …d6 — the shell, and …d6 blocks the c7 diagonal in one go. Then castle.',
        'Juegas …g6, …Ag7, …d6 — la estructura, y …d6 bloquea la diagonal de c7 de una vez. Luego enrocas.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Bd3 next would hit your f5 pawn while it stands alone — …g6 gives it a bodyguard first.',
        'Ad3 a continuación golpearía tu peón f5 mientras está solo — …g6 le da un guardaespalda primero.',
      ),
      watchArrows: 'f1d3',
    },
    {
      id: 'nf3c4',
      line: 'd4 f5 Nf3 Nf6 c4',
      name: l('…c4: space, then e4 dreams', '…c4: espacio y sueños de e4'),
      you: l(
        'Space and d5 control for them, but no attack on f5 yet. Your shell comes first.',
        'Espacio y control de d5 para ellos, pero aún sin ataque a f5. Tu estructura va primero.',
      ),
      plan: l(
        'You play …g6, …Bg7, castle. Keep e4 covered the whole way: your knight and f-pawn both point there.',
        'Juegas …g6, …Ag7 y enrocas. Mantén e4 cubierta todo el camino: tu caballo y tu peón f apuntan allí.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Nc3 then e4 is their dream. Pushed carelessly, e4 loses a pawn: Nxe4, and your f-pawn recaptures.',
        'Cc3 y luego e4 es su sueño. Jugada a lo imprudente, e4 pierde un peón: Cxe4, y tu peón f recaptura.',
      ),
      watchArrows: 'e2e4',
      example: {
        moves: 'g6 Nc3 Bg7 e4 Nxe4 Nxe4 fxe4',
        caption: l(
          'The shell first. Their e4 push still walks into Nxe4 — a pawn won, and your f-pawn ends in the centre.',
          'Primero la estructura. Su empujón e4 igual entra en Cxe4 — peón ganado, y tu peón f acaba en el centro.',
        ),
      },
    },
    {
      id: 'nf3g3',
      line: 'd4 f5 Nf3 Nf6 g3',
      name: l('…g3: they fianchetto', '…g3: fianchetan'),
      you: l(
        'They fianchetto: their bishop will stare down the long diagonal at your kingside. You answer in kind.',
        'Fianchetan: su alfil mirará tu flanco de rey por la gran diagonal. Respondes igual.',
      ),
      plan: l(
        'You mirror them: …g6, …Bg7, castle. Then …d6 and …Qe8 — everything points at the …e5 break.',
        'Les copias: …g6, …Ag7 y enrocas. Luego …d6 y …De8 — todo apunta a la ruptura …e5.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Bg2 stares at your kingside all game. The …e5 break turns their own diagonal back at b2.',
        'Ag2 mira tu flanco de rey toda la partida. La ruptura …e5 devuelve su propia diagonal hacia b2.',
      ),
      watchArrows: 'f1g2',
      example: {
        moves: 'g6 Bg2 Bg7 O-O O-O c4 d6 Nc3 Qe8 Rb1',
        caption: l(
          'The Leningrad shell, then the queen behind the centre: next comes …e5, and your bishop wakes up.',
          'La estructura Leningrado y la dama detrás del centro: luego llega …e5 y tu alfil despierta.',
        ),
      },
    },
    {
      id: 'c4nc3',
      line: 'd4 f5 c4 Nf6 Nc3',
      name: l('…Nc3: e4 is one move away', '…Cc3: e4 a una jugada'),
      you: l(
        'The knight backs e4 — their dream centre is one move away. Your f-pawn and knight still guard it.',
        'El caballo respalda e4: su centro soñado está a una jugada. Tu peón f y tu caballo aún lo defienden.',
      ),
      plan: l(
        'You play …g6, …Bg7, castle. Finish development; their e4 push only feeds you.',
        'Juegas …g6, …Ag7 y enrocas. Termina el desarrollo; su empujón e4 solo te alimenta.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'If e4 comes, take it: Nxe4! Two of your pieces attack the pawn, one knight defends.',
        'Si llega e4, tómala: ¡Cxe4! Dos de tus piezas atacan el peón, un caballo lo defiende.',
      ),
      watchArrows: 'e2e4',
      example: {
        moves: 'g6 e4 Nxe4 Nxe4 fxe4',
        caption: l(
          'They push e4 into your f-pawn and knight: Nxe4 wins the pawn and plants yours in the centre.',
          'Empujan e4 contra tu peón f y tu caballo: Cxe4 gana el peón y planta el tuyo en el centro.',
        ),
      },
    },
    {
      id: 'c4g3',
      line: 'd4 f5 c4 Nf6 g3',
      name: l('…g3: the fianchetto, c4 first', '…g3: fianchetto con c4 antes'),
      you: l(
        'Same fianchetto idea, with c4 played first. They build the long diagonal — you build yours too.',
        'La misma idea de fianchetto, con c4 jugada antes. Ellos construyen la gran diagonal — tú la tuya también.',
      ),
      plan: l(
        'You mirror: …g6, …Bg7, castle. Then …d6 and …Qe8, the whole shell aiming at the …e5 break.',
        'Copias: …g6, …Ag7 y enrocas. Luego …d6 y …De8, toda la estructura apuntando a la ruptura …e5.',
      ),
      planArrows: 'g7g6',
      watch: l(
        'Their Bg2 will duel yours on the long diagonal. …e5 opens your side of it at b2.',
        'Su Ag2 se batirá en duelo con el tuyo por la gran diagonal. …e5 abre tu lado hacia b2.',
      ),
      watchArrows: 'f1g2',
      example: {
        moves: 'g6 Bg2 Bg7 Nf3 O-O O-O d6 Nc3 Qe8',
        caption: l(
          'Same shell, other move order: castle, …d6, …Qe8 — all of it pointing at the …e5 break.',
          'La misma estructura, otro orden: enroque, …d6, …De8 — todo apuntando a la ruptura …e5.',
        ),
      },
    },
  ],
}
