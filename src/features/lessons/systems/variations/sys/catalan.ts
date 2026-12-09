import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'catalan',
  root: {
    you: l(
      'You offer the c4 pawn like a loan. Whether they take it or not, your bishop lands on g2 and stares through their centre.',
      'Ofreces el peón c4 como un préstamo. Lo tomen o no, tu alfil se instala en g2 y mira a través de su centro.',
    ),
    plan: l(
      'd4, c4, Nf3, g3, Bg2, castle. Then press c4 if they took it, or keep the tension and load your e4 break.',
      'd4, c4, Cf3, g3, Ag2, enroque. Luego presiona c4 si lo tomaron, o mantén la tensión y carga tu ruptura e4.',
    ),
    planArrows: 'c2c4 f1g2',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'd4 Nf6',
      name: l('…Nf6: they keep it flexible', '…Cf6: mantienen la flexibilidad'),
      you: l(
        'They delay …d5 and wait to see your setup. Nothing changes: you still ask the central question with c4.',
        'Retrasan …d5 y esperan a ver tu estructura. No cambia nada: sigues planteando la pregunta central con c4.',
      ),
      plan: l(
        'Build your cathedral: c4, Nf3, g3, Bg2, castle. Then fight for e4 and the long diagonal.',
        'Construye tu catedral: c4, Cf3, g3, Ag2, enroque. Luego lucha por e4 y la gran diagonal.',
      ),
      planArrows: 'c2c4 g1f3',
      watch: l(
        '…b6 and …Bb7: the Queen’s Indian — their bishop fights you for the long diagonal.',
        '…b6 y …Ab7: la India de Dama: su alfil te disputa la gran diagonal.',
      ),
      watchArrows: 'c8b7',
      example: {
        moves: 'c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O',
        caption: l(
          'The Queen’s Indian route: they solve their c8 bishop, you build the same bishop — and yours points at d5.',
          'La vía de la India de Dama: resuelven su alfil c8, tú construyes el mismo alfil, y el tuyo apunta a d5.',
        ),
      },
    },
    {
      id: 'd5',
      line: 'd4 d5',
      name: l('…d5: the classical centre', '…d5: el centro clásico'),
      you: l(
        'They claim the centre with a pawn. From now on d5 must answer your c4 — that tension is your leverage.',
        'Reclaman el centro con un peón. Desde ahora d5 debe responder a tu c4: esa tensión es tu palanca.',
      ),
      plan: l(
        'c4 asks the question, Nf3 develops, g3 and Bg2 build your diagonal. Keep the tension: don’t trade on d5 early.',
        'c4 plantea la pregunta, Cf3 desarrolla, g3 y Ag2 construyen tu diagonal. Mantén la tensión: no cambies pronto en d5.',
      ),
      planArrows: 'c2c4 g1f3',
      watch: l(
        '…c6 or …e6: they prop up d5 — and lock their own c8 bishop behind the pawn chain.',
        '…c6 o …e6: sostienen d5 y encierran a su propio alfil c8 detrás de la cadena.',
      ),
      watchArrows: 'c7c6',
      example: {
        moves: 'c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O',
        caption: l(
          'The closed Catalan: they castle too, but your bishop already stares through d5 at their queenside.',
          'La catalana cerrada: también enrocan, pero tu alfil ya mira a través de d5 hacia su flanco de dama.',
        ),
      },
    },
    {
      id: 'slav',
      line: 'd4 d5 c4 c6',
      name: l('…c6: the Slav shell', '…c6: la coraza eslava'),
      you: l(
        'They support d5 without blocking the c8 bishop. Solid but slow: a move spent that never fights your plan.',
        'Sostienen d5 sin bloquear el alfil c8. Sólido pero lento: un tiempo gastado que nunca combate tu plan.',
      ),
      plan: l(
        'Nf3, g3, Bg2 and castle. Once …e6 goes in, their bishop is locked anyway and your diagonal is the dangerous one.',
        'Cf3, g3, Ag2 y enroque. Cuando entre …e6, su alfil queda encerrado igual y tu diagonal es la peligrosa.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…dxc4: the Slav grab. Don’t chase it — finish Bg2 first; the pawn always comes back.',
        '…dxc4: la toma eslava. No la persigas: termina Ag2 primero; el peón siempre vuelve.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'Nf3 Nf6 g3 e6 Bg2 Be7 O-O O-O',
        caption: l(
          'The shell closes: solid, but …e6 locks the c8 bishop and your long diagonal is the dangerous one.',
          'La coraza se cierra: sólida, pero …e6 encierra al alfil c8 y tu gran diagonal es la peligrosa.',
        ),
      },
    },
    {
      id: 'qgd',
      line: 'd4 d5 c4 e6',
      name: l('…e6: the locked bishop', '…e6: el alfil encerrado'),
      you: l(
        'They reinforce d5 and open the f8 bishop. The price: the c8 bishop is buried, while your bishop gets the open diagonal.',
        'Refuerzan d5 y abren el alfil f8. El precio: el alfil c8 queda enterrado, mientras tu alfil toma la diagonal abierta.',
      ),
      plan: l(
        'Nf3, g3, Bg2 and castle. Your bishop takes the dangerous diagonal; then load the e4 break behind it.',
        'Cf3, g3, Ag2 y enroque. Tu alfil toma la diagonal peligrosa; luego carga la ruptura e4 detrás de ella.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…dxc4: even here they can grab. Same rule as always — fianchetto first, recover the pawn later.',
        '…dxc4: incluso aquí pueden tomar. La misma regla: fianchetto primero, recupera el peón después.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2',
        caption: l(
          'The machine takes shape: tension kept, bishop staring, queen ready to back the e4 break.',
          'La máquina toma forma: tensión mantenida, alfil mirando, dama lista para respaldar la ruptura e4.',
        ),
      },
    },
    {
      id: 'closed',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7',
      name: l('…Be7: they leave the pawn', '…Ae7: dejan el peón'),
      you: l(
        'They develop calmly and let you finish the cathedral. Your bishop will stare at d5 while theirs sleeps on c8.',
        'Se desarrollan con calma y te dejan terminar la catedral. Tu alfil mirará d5 mientras el suyo duerme en c8.',
      ),
      plan: l(
        'Bg2, castle, then keep the c4–d5 tension. Don’t trade early: your threat of cxd5 keeps them guessing.',
        'Ag2, enroque y luego mantén la tensión c4-d5. No cambies pronto: tu amenaza cxd5 los mantiene adivinando.',
      ),
      planArrows: 'f1g2',
      watch: l(
        '…dxc4: even later the d5 pawn can still grab. Bg2 first anyway — the pawn is only a loan.',
        '…dxc4: incluso más tarde el peón d5 puede tomar. Ag2 primero igual: el peón es solo un préstamo.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7',
        caption: l(
          'The Catalan machine assembled: safe king, bishop staring, queen and knight loading the e4 break.',
          'La máquina catalana montada: rey seguro, alfil mirando, dama y caballo cargando la ruptura e4.',
        ),
      },
    },
    {
      id: 'open',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4',
      name: l('…dxc4: they take the loan', '…dxc4: toman el préstamo'),
      you: l(
        'They grabbed your pawn. The centre opened, but every move they spend defending c4 costs time and loosens b6, c6, a7.',
        'Tomaron tu peón. El centro se abrió, pero cada jugada que gastan defendiendo c4 cuesta tiempo y afloja b6, c6, a7.',
      ),
      plan: l(
        'Bg2 first — never chase before your bishop is out. Then castle, Qc2 or Qa4, and recover with pressure.',
        'Ag2 primero: nunca persigas antes de sacar tu alfil. Luego enroca, Dc2 o Da4, y recupera con presión.',
      ),
      planArrows: 'f1g2',
      watch: l(
        '…b5: their only way to keep it. It loosens the whole queenside — a4 saws at the chain at once.',
        '…b5: su única forma de conservarlo. Afloja todo el flanco de dama: a4 sierra la cadena enseguida.',
      ),
      watchArrows: 'b7b5',
      example: {
        moves: 'Bg2 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4',
        caption: l(
          'The clean bargain: castle, press c4, take the pawn back — and keep the better structure.',
          'El trato limpio: enrocas, presionas c4, recuperas el peón y conservas la mejor estructura.',
        ),
      },
    },
    {
      id: 'c5break',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c5',
      name: l('…c5: they strike the centre', '…c5: golpean el centro'),
      you: l(
        'They hit the centre with …c5. Take on d5: after …exd5 their c5 and d5 pawns are both hanging — your map.',
        'Golpean el centro con …c5. Toma en d5: tras …exd5 sus peones c5 y d5 quedan colgando: tu mapa.',
      ),
      plan: l(
        'cxd5 exd5, then Nc3: their pawns on c5 and d5 are hanging. Line up your pieces; trade when it wins.',
        'cxd5 exd5 y luego Cc3: sus peones c5 y d5 cuelgan. Alinea tus piezas; cambia cuando gane.',
      ),
      planArrows: 'c4d5 b1c3',
      watch: l(
        '…cxd4: if you dodge, they open the centre on their terms. Take on d5 yourself first.',
        '…cxd4: si lo esquivas, abren el centro a su manera. Toma tú primero en d5.',
      ),
      watchArrows: 'c5d4',
      example: {
        moves: 'cxd5 exd5 Nc3 Nc6',
        caption: l(
          'The hanging pawns on c5 and d5: your knight and bishop line up against them for the rest of the game.',
          'Los peones colgantes c5 y d5: tu caballo y tu alfil se alinean contra ellos el resto de la partida.',
        ),
      },
    },
    {
      id: 'c6solid',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6',
      name: l('…c6: they reinforce d5', '…c6: refuerzan d5'),
      you: l(
        'They give up the central tension for a compact shell. The centre is closed: your job is to load the e4 break.',
        'Renuncian a la tensión central por una coraza compacta. El centro queda cerrado: te toca cargar la ruptura e4.',
      ),
      plan: l(
        'Qc2 backs e4 and eyes c4, Nbd2 adds a helper, Rd1, then e4! Open the centre with all your pieces behind it.',
        'Dc2 respalda e4 y vigila c4, Cbd2 añade apoyo, Td1, y luego ¡e4! Abre el centro con todas tus piezas detrás.',
      ),
      planArrows: 'd1c2 b1d2',
      watch: l(
        '…b6 and …Bb7: their bishop finally wakes — but …b6 loosens c6, one more square for your diagonal.',
        '…b6 y …Ab7: su alfil por fin despierta, pero …b6 afloja c6, una casilla más para tu diagonal.',
      ),
      watchArrows: 'b7b6',
      example: {
        moves: 'Qc2 b6 Nbd2 Bb7 Rd1 Nbd7 e4',
        caption: l(
          'The loaded break: queen, knight and rook behind e4 — the centre opens against their cramped pieces.',
          'La ruptura cargada: dama, caballo y torre detrás de e4; el centro se abre contra sus piezas apretadas.',
        ),
      },
    },
    {
      id: 'openbe7',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7',
      name: l('…Be7: they ignore the loot', '…Ae7: ignoran el botín'),
      you: l(
        'They develop without defending the pawn: it cannot be kept. Castle with a free tempo, then pick your probe.',
        'Se desarrollan sin defender el peón: no pueden conservarlo. Enroca con tiempo libre y elige tu sonda.',
      ),
      plan: l(
        'O-O, then Qc2 — it hits c4 and prepares e4. Recover when it fits; your pressure is the real prize.',
        'O-O y luego Dc2: golpea c4 y prepara e4. Recupera cuando convenga; tu presión es el premio de verdad.',
      ),
      planArrows: 'e1g1 d1c2',
      watch: l(
        '…a6: preparing the …b5 hold — a4 stops it at once and keeps their queenside stretched.',
        '…a6: preparan la retención con …b5: a4 lo impide al instante y mantiene estirado su flanco de dama.',
      ),
      watchArrows: 'a7a6',
      example: {
        moves: 'O-O O-O Qc2 a6 a4 Bd7 Qxc4',
        caption: l(
          'Qc2 and a4 make c4 impossible to hold; the queen takes back and keeps the healthier structure.',
          'Dc2 y a4 hacen imposible sostener c4; la dama recupera y conserva la estructura más sana.',
        ),
      },
    },
    {
      id: 'opennc6',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6',
      name: l('…Nc6: the screen knight', '…Cc6: el caballo pantalla'),
      you: l(
        'They develop, hit d4 and park the knight where it hides the a8 rook from your bishop. Castle: the bluff costs nothing.',
        'Se desarrollan, golpean d4 y estacionan el caballo donde oculta la torre a8 a tu alfil. Enroca: el farol no cuesta nada.',
      ),
      plan: l(
        'Castle first. If they push …b5, your Ne5! pulls the screen away — and if they take it, Bxa8 collects the rook.',
        'Enroca primero. Si empujan …b5, tu ¡Ce5! retira la pantalla; si la capturan, Axa8 se lleva la torre.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…b5: the screen stays and the chain grows. Then Ne5! — that knight is the only guard of a8.',
        '…b5: la pantalla sigue y la cadena crece. Entonces ¡Ce5!: ese caballo es el único guardián de a8.',
      ),
      watchArrows: 'b7b5',
      example: {
        moves: 'O-O b5 Ne5 Bb7 Nxc6 Bxc6 Bxc6+',
        caption: l(
          'They keep the screen with …Bb7: Nxc6 removes it anyway, and the recapture lands with check.',
          'Conservan la pantalla con …Ab7: Cxc6 la retira igual, y la recaptura cae con jaque.',
        ),
      },
    },
    {
      id: 'opena6',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6',
      name: l('…a6: they prepare …b5', '…a6: preparan …b5'),
      you: l(
        'They prepare the …b5 hold. Every pawn that advances stops defending what sits behind it — squares your bishop was built for.',
        'Preparan la retención con …b5. Cada peón que avanza deja de defender lo que tiene detrás: casillas hechas a medida de tu alfil.',
      ),
      plan: l(
        'O-O first. When …b5 comes, Ne5! jumps in — the knight eyes c6 and c4 while your bishop opens on a8.',
        'O-O primero. Cuando llegue …b5, ¡Ce5! salta: el caballo apunta a c6 y c4 mientras tu alfil se abre hacia a8.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…b5: the hold attempt. Ne5 is your answer — the chain leaves c6, c4 and a8 all loose.',
        '…b5: el intento de retención. Ce5 es tu respuesta: la cadena deja c6, c4 y a8 todos sueltos.',
      ),
      watchArrows: 'b7b5',
      example: {
        moves: 'O-O b5 Ne5 c6 Nxc6 Qb6 Ne5',
        caption: l(
          '…c6 hits back, but Nxc6 grabs a pawn and the knight escapes to e5 — the loose chain pays at once.',
          '…c6 responde, pero Cxc6 gana un peón y el caballo escapa a e5: la cadena suelta paga al instante.',
        ),
      },
    },
    {
      id: 'holdb5',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5',
      name: l('…b5: they hold the pawn', '…b5: retienen el peón'),
      you: l(
        'They cling to the loan and expand with …b5. The chain is brittle: a4 saws at its base, and every exchange wakes your bishop.',
        'Se aferran al préstamo y expanden con …b5. La cadena es frágil: a4 sierra su base y cada cambio despierta a tu alfil.',
      ),
      plan: l(
        'Play a4! at once. If they push …b4, Ne5 jumps into the abandoned squares; otherwise your axb5 tears the chain open.',
        'Juega ¡a4! enseguida. Si empujan …b4, Ce5 salta a las casillas abandonadas; si no, tu axb5 rompe la cadena.',
      ),
      planArrows: 'a2a4',
      watch: l(
        '…b4: they push past your a-pawn. Ne5! hits c4 and c6 while the bishop opens on a8.',
        '…b4: superan tu peón a. ¡Ce5!: golpea c4 y c6 mientras el alfil se abre hacia a8.',
      ),
      watchArrows: 'b5b4',
      example: {
        moves: 'a4 Bb7 axb5 a6 bxa6',
        caption: l(
          'a4 saws the base at once. If they lash out with …a6, bxa6! rips the chain and hits the bishop.',
          'a4 sierra la base al instante. Si responden con …a6, ¡bxa6! rompe la cadena y toca al alfil.',
        ),
      },
    },
    {
      id: 'openc5',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 c5',
      name: l('…c5: an early central hit', '…c5: un golpe central temprano'),
      you: l(
        'They strike at d4 before finishing development. Your Qa4+! uses the check to hit the loot and make them block first.',
        'Golpean d4 antes de terminar el desarrollo. Tu ¡Da4+! usa el jaque para tocar el botín y obligarlos a tapar.',
      ),
      plan: l(
        'Qa4+ Nc6, castle, then Qxc4: the loan comes back while your queen stays active on their queenside.',
        'Da4+ Cc6, enroque y luego Dxc4: el préstamo vuelve mientras tu dama sigue activa en su flanco de dama.',
      ),
      planArrows: 'd1a4',
      watch: l(
        '…cxd4: the strike they prepared. Qa4+ answers first — with check, and your queen eyes c4.',
        '…cxd4: el golpe que prepararon. Da4+ responde primero: con jaque, y tu dama mira c4.',
      ),
      watchArrows: 'c5d4',
      example: {
        moves: 'Qa4+ Nc6 O-O Bd7 Qxc4',
        caption: l(
          'Check first, pawn later: after castling, Qxc4 recovers the loan with the queen still in the game.',
          'Primero el jaque, luego el peón: tras enrocar, Dxc4 recupera el préstamo con la dama aún en juego.',
        ),
      },
    },
    {
      id: 'screenkeep',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5 Ne5 Bb7',
      name: l('…Bb7: they keep the screen', '…Ab7: conservan la pantalla'),
      you: l(
        '…Bb7 keeps the screen in front of your bishop — but it leaves the c6 knight facing Nxc6 with no good recapture.',
        '…Ab7 mantiene la pantalla delante de tu alfil, pero deja al caballo de c6 sin buena recaptura frente a Cxc6.',
      ),
      plan: l(
        'Nxc6! Remove the screen. If their bishop recaptures, your Bxc6+ lands with check on the long diagonal.',
        '¡Cxc6! Retira la pantalla. Si recaptura su alfil, tu Axc6+ cae con jaque en la gran diagonal.',
      ),
      planArrows: 'e5c6',
      watch: l(
        '…Nxe5: their way out — but then Bxa8 collects the rook anyway. The screen cannot be saved.',
        '…Cxe5: su salida, pero entonces Axa8 se lleva la torre igual. La pantalla no se puede salvar.',
      ),
      watchArrows: 'c6e5',
      example: {
        moves: 'Nxc6 Bxc6 Bxc6+ Nd7 a4',
        caption: l(
          'Nxc6 removes the screen. The bishop recapture walks into Bxc6+ — with check, and a4 keeps sawing the loose queenside.',
          'Cxc6 retira la pantalla. La recaptura del alfil camina hacia Axc6+ — con jaque, y a4 sigue serrando el flanco de dama flojo.',
        ),
      },
    },
    {
      id: 'screengive',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5 Ne5 Nxe5',
      kind: 'trap',
      name: l('…Nxe5: they grab the knight', '…Cxe5: capturan el caballo'),
      you: l(
        'They took your knight — and the screen vanished with it. The a8 rook is the price of the loose …b5 chain.',
        'Tomaron tu caballo, y la pantalla se fue con él. La torre a8 es el precio de la cadena …b5 suelta.',
      ),
      plan: l(
        'Bxa8! You gave a knight, you take a rook, and the diagonal stays open. If they trap with …Bb7, take the bishop too.',
        '¡Axa8! Diste un caballo, te llevas una torre, y la diagonal sigue abierta. Si tientan con …Ab7, tómale el alfil también.',
      ),
      planArrows: 'g2a8',
      example: {
        moves: 'Bxa8 Bb7 Bxb7 Qb8 dxe5 Qxb7',
        caption: l(
          'The trap attempt fails: Bxb7! and when the queen hits back, dxe5 collects the knight too.',
          'El intento de trampa falla: ¡Axb7! y cuando la dama responde, dxe5 cobra también el caballo.',
        ),
      },
    },
    {
      id: 'chainbb7',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 Bb7',
      name: l('…Bb7: they ignore a4', '…Ab7: ignoran a4'),
      you: l(
        'They develop and leave your a4 lever standing. axb5! — capture toward the centre: c6 and the diagonal loosen at once.',
        'Se desarrollan y dejan en pie tu palanca a4. ¡axb5!: captura hacia el centro; c6 y la diagonal se aflojan al instante.',
      ),
      plan: l(
        'axb5, then if they lash out with …a6, bxa6! — their recapturing bishop meets your Ne5 and the open diagonal.',
        'axb5 y, si responden con …a6, ¡bxa6!: el alfil que recaptura se topa con tu Ce5 y la diagonal abierta.',
      ),
      planArrows: 'a4b5',
      watch: l(
        '…a6: they attack your advanced pawn. bxa6! — capture forward; Ne5 then reopens the stare at a8.',
        '…a6: atacan tu peón avanzado. ¡bxa6!: captura hacia adelante; Ce5 reabre luego la mirada a a8.',
      ),
      watchArrows: 'a7a6',
      example: {
        moves: 'axb5 a6 bxa6 Bxa6 Ne5',
        caption: l(
          'bxa6! rips the pawn away. If the bishop recaptures, Ne5 reopens the diagonal — a8 and c4 both hang.',
          '¡bxa6! arranca el peón. Si recaptura el alfil, Ce5 reabre la diagonal: a8 y c4 cuelgan a la vez.',
        ),
      },
    },
    {
      id: 'chainb4',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 b4',
      kind: 'trap',
      name: l('…b4: they push past', '…b4: superan tu peón'),
      you: l(
        'They pushed past your a-pawn to keep the loan. The farther the pawns go, the more they leave behind: c4, c6, a8.',
        'Superaron tu peón a para conservar el préstamo. Cuanto más avanzan los peones, más dejan suelto: c4, c6, a8.',
      ),
      plan: l(
        'Ne5! Jump into the hole: it hits c4 and c6 while your bishop opens the stare at a8. Punish the overreach.',
        '¡Ce5! Salta al hueco: golpea c4 y c6 mientras tu alfil abre la mirada a a8. Castiga el exceso.',
      ),
      planArrows: 'f3e5',
      watch: l(
        '…Bb7: the screen returns — but Ne5 already hits c4 and c6, and the chain guards neither.',
        '…Ab7: la pantalla vuelve, pero Ce5 ya golpea c4 y c6, y la cadena no defiende ninguna.',
      ),
      watchArrows: 'c8b7',
      example: {
        moves: 'Ne5 Nd5 Nxc4 Be7 O-O',
        caption: l(
          'Ne5! lands in the hole. When they step up with …Nd5, the c4 pawn falls — the chain defended nothing.',
          '¡Ce5! aterriza en el hueco. Cuando suben con …Cd5, el peón c4 cae: la cadena no defendía nada.',
        ),
      },
    },
    {
      id: 'chainc6',
      line: 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 c6',
      name: l('…c6: they reinforce b5', '…c6: refuerzan b5'),
      you: l(
        'They prop the chain up with …c6. It does not save it: your axb5 still tears the base, and the c-file wakes behind it.',
        'Apuntalan la cadena con …c6. No la salva: tu axb5 rompe la base igual, y la columna c despierta detrás.',
      ),
      plan: l(
        'axb5 anyway. Every exchange around b5 and c4 wakes your bishop and makes the borrowed pawn expensive.',
        'axb5 igual. Cada cambio alrededor de b5 y c4 despierta a tu alfil y encarece el peón prestado.',
      ),
      planArrows: 'a4b5',
      watch: l(
        '…cxb5: they recapture with the c-pawn and open the c-file. Ne5 lands on the loose squares first.',
        '…cxb5: recapturan con el peón c y abren la columna c. Ce5 aterriza en las casillas sueltas primero.',
      ),
      watchArrows: 'c6b5',
      example: {
        moves: 'axb5 cxb5 Ne5 Nd5 O-O',
        caption: l(
          'axb5 tears the base anyway. The c-file opens, but your knight is on the loose squares before their bishop wakes.',
          'axb5 rompe la base igual. La columna c se abre, pero tu caballo llega a las casillas sueltas antes.',
        ),
      },
    },
  ],
}
