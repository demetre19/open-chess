import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'berlin',
  root: {
    you: l(
      'You invite the famous Berlin endgame on purpose. The bishop pair and solid wall are your reward for giving up castling rights.',
      'Invitas el famoso final berlinés a propósito. La pareja de alfiles y el muro sólido son tu recompensa por perder el enroque.',
    ),
    plan: l(
      'You play …Nf6 and …Nxe4, trade queens on your terms, then outplay the endgame with …Bd7, …Kc8 and …c5 breaks.',
      'Juegas …Cf6 y …Cxe4, cambias damas en tus términos y luego superas el final con …Ad7, …Rc8 y rupturas …c5.',
    ),
    planArrows: 'e7e5 b8c6',
  },
  nodes: [
    {
      id: 'oo-open',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O',
      name: l('4.O-O: the Berlin invitation', '4.O-O: la invitación berlinesa'),
      you: l(
        'White castles quickly and dares you into the endgame. Your knight takes e4 and the famous wall begins.',
        'Las blancas enrocan rápido y te retan al final. Tu caballo toma e4 y comienza el famoso muro.',
      ),
      plan: l(
        'You capture …Nxe4. After d4 you retreat …Nd6 and trade into the Berlin Wall endgame where route knowledge wins.',
        'Capturas …Cxe4. Tras d4 retrocedes …Cd6 y cambias al final del Muro de Berlín, donde conocer el camino gana.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Never fear the queen trade here: your king walks to c8/d7 happily while their bishops lose targets.',
        'Nunca temas el cambio de damas aquí: tu rey camina feliz a c8/d7 mientras sus alfiles pierden objetivos.',
      ),
    },
    {
      id: 'd4-sideline',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d4',
      name: l('4.d4: the immediate break', '4.d4: la ruptura inmediata'),
      you: l(
        'White breaks at once instead of castling. Your knight capture …Nxd4!? grabs the centre with tempo and development.',
        'Las blancas rompen enseguida en vez de enrocar. La captura …Cxd4! de tu caballo toma el centro con tiempo y desarrollo.',
      ),
      plan: l(
        'You play …Nxd4, then …c6 supports the pawn: after Bc4 exd4 you gain the centre White just donated.',
        'Juegas …Cxd4 y luego …c6 apoya el peón: tras Ac4 exd4 ganas el centro que las blancas acaban de regalar.',
      ),
      planArrows: 'f6d4',
      watch: l(
        'The pawn on d4 is strong but temporary: …c6 and …exd4 always arrive before White consolidates it.',
        'El peón de d4 es fuerte pero temporal: …c6 y …exd4 siempre llegan antes de que las blancas lo consoliden.',
      ),
    },
    {
      id: 'wall-trade',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4',
      name: l('5.d4: into the Wall', '5.d4: hacia el Muro'),
      you: l(
        'White challenges the knight at once. Your retreat …Nd6 offers the queen trade that defines the whole defence.',
        'Las blancas desafían al caballo enseguida. Tu retirada …Cd6 ofrece el cambio de damas que define toda la defensa.',
      ),
      plan: l(
        'You play …Nd6, accept Bxc6 dxc6, and after dxe5 Nf5 the queens come off: Kxd8 and the wall is built.',
        'Juegas …Cd6, aceptas Bxc6 dxc6 y, tras dxe5 Nf5, salen las damas: Kxd8 y el muro está construido.',
      ),
      planArrows: 'e4d6',
      watch: l(
        'Your king looks exposed in the centre, but every White piece has fewer targets than the textbooks promise.',
        'Tu rey parece expuesto en el centro, pero cada pieza blanca tiene menos objetivos de lo que prometen los libros.',
      ),
    },
    {
      id: 're1-open',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1',
      name: l('5.Re1: the Open Berlin', '5.Te1: el Berlín abierto'),
      you: l(
        'White pins your knight on the e-file instead of trading queens. Your retreat …Nd6 keeps the same solid shell.',
        'Las blancas clavan tu caballo en la columna e en vez de cambiar damas. Tu retirada …Cd6 mantiene la misma coraza sólida.',
      ),
      plan: l(
        'You play …Nd6, meet Nxe5 with …Be7, and after Bf1 Nxe5 Rxe5 O-O the position mirrors the Wall with queens on.',
        'Juegas …Cd6, respondes a Cxe5 con …Ae7 y, tras Af1 Cxe5 Txe5 O-O, la posición refleja el Muro con damas en juego.',
      ),
      planArrows: 'e4d6',
      watch: l(
        'The rook on e5 looks dominant but attacks nothing: …d4 next equalises the centre fight immediately.',
        'La torre en e5 parece dominante pero no ataca nada: …d4 a continuación iguala enseguida la lucha central.',
      ),
    },
    {
      id: 'nxe5-open',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5',
      name: l('6.Nxe5: winning a pawn back', '6.Cxe5: recuperando un peón'),
      you: l(
        'White takes e5, winning the pawn back with tempo. Your calm …Be7 develops and prepares to regain it cleanly.',
        'Las blancas toman e5 y recuperan el peón con tiempo. Tu tranquilo …Ae7 desarrolla y prepara recuperarlo limpiamente.',
      ),
      plan: l(
        'You play …Be7. After Bf1 your knight takes back …Nxe5, and Rxe5 O-O leaves perfect harmony behind the wall.',
        'Juegas …Ae7. Tras Af1 tu caballo recupera …Cxe5 y Txe5 O-O deja armonía perfecta tras el muro.',
      ),
      planArrows: 'c8e7',
      watch: l(
        'Do not snatch with tricks here: development first, and the pawn comes back without concessions.',
        'No arrebates con trucos aquí: primero desarrolla, y el peón vuelve sin concesiones.',
      ),
    },
    {
      id: 'queen-trade',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+',
      name: l('Qxd8+: queens off, wall on', 'Dxd8+: damas fuera, muro puesto'),
      you: l(
        'White has had enough and trades queens with check. Your king recaptures and starts the famous endgame walk.',
        'Las blancas ya tienen suficiente y cambian damas con jaque. Tu rey recaptura y comienza el famoso paseo del final.',
      ),
      plan: l(
        'You recapture …Kxd8, head for c8 via Bd7, and use …c5, …a5-a4 and rook trades to slowly outplay the structure.',
        'Recapturas …Kxd8, vas a c8 vía Ad7 y usas …c5, …a5-a4 y cambios de torre para superar lentamente la estructura.',
      ),
      planArrows: 'e8d8',
      watch: l(
        'Your king is a piece in the endgame, not a weakness: Bd7, Kc8, then the bishops do the attacking.',
        'Tu rey es una pieza en el final, no una debilidad: Ad7, Rc8, y luego los alfiles atacan.',
      ),
    },
    {
      id: 'nc3-endgame',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3',
      name: l('Nc3: the endgame test', 'Cc3: la prueba del final'),
      you: l(
        'White develops in the endgame and tests the wall directly. Your …Bd7 prepares …Kc8 and keeps every break available.',
        'Las blancas se desarrollan en el final y prueban el muro directamente. Tu …Ad7 prepara …Rc8 y mantiene todas las rupturas disponibles.',
      ),
      plan: l(
        'You play …Bd7, walk …Kc8, and strike …b6 plus …c5 whenever White’s pieces loosen their grip on the centre.',
        'Juegas …Ad7, caminas …Rc8 y golpeas …b6 más …c5 cuando las piezas blancas aflojen el centro.',
      ),
      planArrows: 'c8d7',
      watch: l(
        'White’s extra pawn on e5 falls if you trade one pair of rooks: patience first, pressure second, break third.',
        'El peón extra de e5 cae si cambias un par de torres: primero paciencia, luego presión, y la ruptura al final.',
      ),
    },
    {
      id: 'oo-centre',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d4 Nxd4 Nxd4 c6 Bc4 exd4 O-O',
      name: l('O-O: castling into the centre', 'O-O: enrocar hacia el centro'),
      you: l(
        'White castles after winning the pawn back, but your centre is now a rolling wedge. Your …d5 strike comes next.',
        'Las blancas enrocan tras recuperar el peón, pero tu centro ahora es una cuña rodante. Tu golpe …d5 viene a continuación.',
      ),
      plan: l(
        'You strike …Nxe4 first, winning the pawn back with tempo, then …d5 opens the game for your bishops in the crossfire.',
        'Golpeas …Cxe4 primero, recuperando el peón con tempo, y luego …d5 abre el juego para tus alfiles en el fuego cruzado.',
      ),
      planArrows: 'f6e4',
      watch: l(
        'Their pawn on d4 is passed but fragile: …c5 undermines it before it ever queens.',
        'Su peón de d4 es pasado pero frágil: …c5 lo mina antes de que alguna vez corone.',
      ),
    },
    {
      id: 'qe2-line',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2',
      name: l('5.Qe2: the queen sideline', '5.De2: la línea de la dama'),
      you: l(
        'White sidesteps with Qe2 instead of d4 or Re1. Your knight excursion …Ng5! regains the pawn with activity.',
        'Las blancas esquivan con De2 en vez de d4 o Te1. La incursión …Cg5! de tu caballo recupera el peón con actividad.',
      ),
      plan: l(
        'You play …Ng5. After Nxg5 Qxg5 d4 Qe7 the central pawn returns and White has at most enough for equality.',
        'Juegas …Cg5. Tras Cxg5 Dxg5 d4 De7 el peón central vuelve y las blancas tienen como máximo suficiente para igualar.',
      ),
      planArrows: 'f6g5',
      watch: l(
        '…Nd4! lurks in this line: the knight lands central the moment White’s queen steps carelessly.',
        '…Cd4! acecha en esta línea: el caballo aterriza central en cuanto la dama blanca pisa en falso.',
      ),
    },
    {
      id: 'bxc6-trade',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6',
      name: l('Bxc6: trading into the Wall', 'Bxc6: cambiando hacia el Muro'),
      you: l(
        'White trades the bishop and clarifies the structure. Your recapture …dxc6 builds the wall with the bishop pair intact.',
        'Las blancas cambian el alfil y aclaran la estructura. Tu recaptura …dxc6 construye el muro con la pareja de alfiles intacta.',
      ),
      plan: l(
        'You recapture …dxc6. After dxe5 Nf5 the queens come off and the Berlin endgame you wanted is on the board.',
        'Recapturas …dxc6. Tras dxe5 Cf5 salen las damas y el final berlinés que querías está en el tablero.',
      ),
      planArrows: 'd7c6',
      watch: l(
        'The pawn chain c6/d5 looks static but is the whole point: …Kc8 and …c5 breaks make it a fortress.',
        'La cadena c6/d5 parece estática pero es todo el punto: …Rc8 y las rupturas …c5 la vuelven una fortaleza.',
      ),
    },
    {
      id: 'dxe5-endgame',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5',
      name: l('dxe5: the endgame begins', 'dxe5: comienza el final'),
      you: l(
        'White grabs the pawn on e5 and trades queens next. Your …Nf5 centralises the knight for the long endgame fight.',
        'Las blancas toman el peón en e5 y cambian damas a continuación. Tu …Cf5 centraliza el caballo para la larga lucha del final.',
      ),
      plan: l(
        'You play …Nf5. After Qxd8+ Kxd8 your king walks via Bd7 and Kc8 while both bishops cover every break square.',
        'Juegas …Cf5. Tras Dxd8+ Rxd8 tu rey camina vía Ad7 y Rc8 mientras ambos alfiles cubren cada casilla de ruptura.',
      ),
      planArrows: 'd6f5',
      watch: l(
        'The e5 pawn falls if you trade one pair of rooks: patience first, pressure second, break third — always that order.',
        'El peón e5 cae si cambias un par de torres: primero paciencia, luego presión, y la ruptura al final: siempre ese orden.',
      ),
    },
    {
      id: 'dxe5-direct',
      line: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5',
      name: l('6.dxe5: grabbing the pawn', '6.dxe5: capturando el peón'),
      you: l(
        'White grabs e5 before trading bishops and expects compensation. Your …Nxb5 wins a piece’s worth of time grabbing it back.',
        'Las blancas toman e5 antes de cambiar alfiles y esperan compensación. Tu …Cxb5 gana un tiempo de pieza recuperándolo.',
      ),
      plan: l(
        'You capture …Nxb5. After a4 d6 the pawn chain is yours to besiege with …Be7 and …Nxe5 ideas when ready.',
        'Capturas …Cxb5. Tras a4 d6 la cadena de peones es tuya para asediar con …Ae7 e ideas de …Cxe5 cuando estés listo.',
      ),
      planArrows: 'd6b5',
      watch: l(
        'Re1 next walks into …Nbd4! tactics: never grab e5 with the rook hanging over the centre.',
        'Te1 a continuación entra en tácticas …Cbd4!: nunca captures e5 con la torre amenazando el centro.',
      ),
    },
  ],
}
