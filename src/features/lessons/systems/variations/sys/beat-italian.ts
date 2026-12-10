import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-italian',
  root: {
    you: l(
      'You answer 1.e4 with …e5 and aim for the Two Knights: quick pieces, central pressure. White\u2019s next move chooses the fight.',
      'Respondes a 1.e4 con …e5 y apuntas a los Dos Caballos: piezas rápidas, presión central. Su próxima jugada elige la lucha.',
    ),
    plan: l(
      'You develop …Nc6, …Nf6 and …Bc5. Against Ng5 you strike …d5; against c3 you hit e4; against d4 you open the centre.',
      'Desarrollas …Cc6, …Cf6 y …Ac5. Contra Cg5 golpeas …d5; contra c3 atacas e4; contra d4 abres el centro.',
    ),
    planArrows: 'e7e5 b8c6 g8f6',
  },
  nodes: [
    {
      id: 'bishops-opening',
      line: 'e4 e5 Bc4',
      name: l('Bc4: bishop before knight', 'Ac4: el alfil antes que el caballo'),
      you: l(
        'White points at f7 before deciding on Nf3. Your mirror …Bc5 is safe because their bishop committed early.',
        'Las blancas apuntan a f7 antes de decidir Cf3. Tu reflejo …Ac5 es seguro porque su alfil se comprometió pronto.',
      ),
      plan: l(
        'You answer …Bc5, eyeing f2. After Nf3 and …Nc6 you reach the same Italian fight with your pieces active.',
        'Respondes …Ac5, apuntando a f2. Tras Cf3 y …Cc6 alcanzas la misma lucha italiana con piezas activas.',
      ),
      planArrows: 'f8c5',
      watch: l(
        'The independent tries are the Evans b4 and the c3-d4 centre; a slow setup simply hands you easy development.',
        'Los intentos independientes son el Evans b4 y el centro c3-d4; un planteamiento lento te regala desarrollo fácil.',
      ),
    },
    {
      id: 'kings-knight',
      line: 'e4 e5 Nf3',
      name: l('Nf3: the king\u2019s knight', 'Cf3: el caballo primero'),
      you: l(
        'White attacks e5 and prepares Bc4. Your …Nc6 defends the pawn with a developing move and invites the Italian.',
        'Las blancas atacan e5 y preparan Ac4. Tu …Cc6 defiende el peón desarrollando e invita a la Italiana.',
      ),
      plan: l(
        'You play …Nc6 and, when Bc4 appears, choose …Nf6: the Two Knights, cutting across White\u2019s slow Giuoco plans.',
        'Juegas …Cc6 y, cuando aparece Ac4, eliges …Cf6: los Dos Caballos, cortando los lentos planes Giuoco.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'White can still pick the quiet d3 or the sharp Ng5 next; your reply stays central, never passive.',
        'Las blancas aún pueden elegir el tranquilo d3 o el agudo Cg5; tu respuesta sigue central, nunca pasiva.',
      ),
    },
    {
      id: 'evans',
      line: 'e4 e5 Bc4 Bc5 Nf3 Nc6 b4',
      name: l('b4: the Evans Gambit', 'b4: el Gambito Evans'),
      you: l(
        'They offer a wing pawn to deflect your bishop and buy c3-d4 with tempo. Accepting makes them prove it.',
        'Ofrecen un peón de ala para desviar tu alfil y comprar c3-d4 con tempo. Al aceptar, les obligas a demostrarlo.',
      ),
      plan: l(
        'You take on b4, drop back …Ba5 after c3, then hit e4 with …Nf6, returning the pawn for free development.',
        'Tomas en b4, retrocedes …Aa5 tras c3 y luego golpeas e4 con …Cf6, devolviendo el peón por desarrollo libre.',
      ),
      planArrows: 'c5b4',
      watch: l(
        'Their lead in development is real: do not cling to the pawn, hit back at e4 before White castles.',
        'Su ventaja de desarrollo es real: no te aferres al peón; contraataca e4 antes de que se enroquen.',
      ),
    },
    {
      id: 'classical',
      line: 'e4 e5 Bc4 Bc5 Nf3 Nc6 c3',
      name: l('c3: the classical centre', 'c3: el centro clásico'),
      you: l(
        'White loads d4 and accepts a blocked queen knight. You can attack e4 with tempo before their centre is safe.',
        'Las blancas cargan d4 y aceptan un caballo de dama bloqueado. Puedes atacar e4 con tempo antes de que su centro esté seguro.',
      ),
      plan: l(
        'You play …Nf6, answer d4 with …exd4, then …Bb4+ and …Nxe4 while their king still stands in the centre.',
        'Juegas …Cf6, respondes a d4 con …exd4 y luego …Ab4+ y …Cxe4 mientras su rey sigue en el centro.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'After cxd4 their centre looks strong, but your pieces hit it before castling: speed matters more than the pawn.',
        'Tras cxd4 su centro parece fuerte, pero tus piezas lo golpean antes del enroque: la velocidad importa más que el peón.',
      ),
    },
    {
      id: 'knight-attack',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5',
      name: l('Ng5: the attack on f7', 'Cg5: el ataque sobre f7'),
      you: l(
        'They attack f7 and hope you stumble into the Fried Liver. Your central strike …d5 answers violence with space.',
        'Atacan f7 y esperan que caigas en el Fegatello. Tu golpe central …d5 responde a la violencia con espacio.',
      ),
      plan: l(
        'You play …d5, and after exd5 choose …Na5: you give a pawn for activity instead of walking into their trap.',
        'Juegas …d5 y tras exd5 eliges …Ca5: entregas un peón por actividad en lugar de entrar en su trampa.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Never recapture …Nxd5: after Nxf7 your king is dragged out. The …Na5 line keeps the initiative yours.',
        'Nunca recaptures …Cxd5: tras Cxf7 tu rey sale arrastrado. La línea …Ca5 mantiene la iniciativa tuya.',
      ),
    },
    {
      id: 'quiet-d3',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3',
      name: l('d3: the quiet Italian', 'd3: la Italiana tranquila'),
      you: l(
        'White keeps the centre compact and prepares a slow d4. Your bishop stays outside the pawn chain and eyes f2.',
        'Las blancas mantienen el centro compacto y preparan un lento d4. Tu alfil queda fuera de la cadena y apunta a f2.',
      ),
      plan: l(
        'You play …Bc5, then …d6 bolting down e5, and castle before opening the centre on your own terms.',
        'Juegas …Ac5, luego …d6 asegurando e5, y te enrocas antes de abrir el centro en tus propios términos.',
      ),
      planArrows: 'f8c5',
      watch: l(
        'Their quiet moves hide c3 and d4 for later; if you copy passively, your position slowly runs out of air.',
        'Sus jugadas quietas esconden c3 y d4 más tarde; si copias pasivamente, tu posición se queda sin aire.',
      ),
    },
    {
      id: 'open-d4',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4',
      name: l('d4: the immediate strike', 'd4: el golpe inmediato'),
      you: l(
        'White strikes before castling. You open the centre while their king is in it: rapid development beats greed.',
        'Las blancas golpean antes de enrocarse. Abres el centro con su rey dentro: el desarrollo rápido vence a la codicia.',
      ),
      plan: l(
        'You capture …exd4, answer the e5 kick with …d5 hitting the bishop, then plant your knight on e4.',
        'Capturas …exd4, respondes a la patada e5 con …d5 golpeando el alfil y plantas tu caballo en e4.',
      ),
      planArrows: 'e5d4',
      watch: l(
        'After e5 your knight looks attacked, but …d5 counterattacks their bishop; retreating meekly hands over the centre.',
        'Tras e5 tu caballo parece atacado, pero …d5 contraataca su alfil; retirarse humildemente entrega el centro.',
      ),
    },
  ],
}
