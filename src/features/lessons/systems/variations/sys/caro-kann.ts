import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'caro-kann',
  root: {
    you: l(
      'Your centre pawn gets a bodyguard before it moves. …c6 prepares …d5, and your light bishop escapes before …e6 closes the door.',
      'Tu peón central recibe un guardaespaldas antes de moverse. …c6 prepara …d5, y tu alfil claro escapa antes de que …e6 cierre la puerta.',
    ),
    plan: l(
      '…c6, then …d5. Take on e4 when a knight defends it, hit d4 with …c5 after e5, and bring your bishop out before …e6.',
      '…c6 y luego …d5. Toma en e4 cuando lo defienda un caballo, golpea d4 con …c5 tras e5 y saca tu alfil antes de …e6.',
    ),
    planArrows: 'c7c6 d7d5 c8f5',
  },
  nodes: [
    {
      id: 'two-knights',
      line: 'e4 c6 Nc3',
      name: l('Nc3: they keep the d-pawn home', 'Cc3: dejan el peón d en casa'),
      you: l(
        'They defend e4 but give up central control. Nothing is scary yet: your …d5 still claims the space they declined.',
        'Defienden e4 pero renuncian al control central. Nada da miedo aún: tu …d5 ocupa igualmente el espacio que rechazaron.',
      ),
      plan: l(
        '…d5, then …Bg4 pins their knight on f3. If h3 asks, take on f3 and build your wall with …e6.',
        '…d5 y luego …Ag4 clava su caballo de f3. Si h3 pregunta, toma en f3 y construye tu muro con …e6.',
      ),
      planArrows: 'd7d5 c8g4',
      example: {
        moves: 'd5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6',
        caption: l(
          'Pin, trade when asked, then the …e6 wall: your bishop already did its job outside before the door closed.',
          'Clava, cambia cuando te pregunten y luego el muro …e6: tu alfil ya hizo su trabajo fuera antes de cerrar la puerta.',
        ),
      },
    },
    {
      id: 'd4',
      line: 'e4 c6 d4',
      name: l('d4: they build the big centre', 'd4: construyen el gran centro'),
      you: l(
        'They put two pawns side by side, but that centre is a target. Your …d5 attacks e4 before they can protect it properly.',
        'Ponen dos peones lado a lado, pero ese centro es un objetivo. Tu …d5 ataca e4 antes de que puedan protegerlo bien.',
      ),
      plan: l(
        '…d5 now. If they defend e4, take it; if they push e5, hit d4 with …c5; if they exchange, recapture with your c-pawn.',
        '…d5 ya. Si defienden e4, tómalo; si avanzan e5, golpea d4 con …c5; si cambian, recaptura con tu peón c.',
      ),
      planArrows: 'd7d5',
    },
    {
      id: 'classical',
      line: 'e4 c6 d4 d5 Nc3',
      name: l('Nc3: the classical knight', 'Cc3: el caballo clásico'),
      you: l(
        'Their knight defends e4 but blocks the c-pawn. You exchange the centre instead of defending d5 move after move.',
        'Su caballo defiende e4 pero tapa el peón c. Cambias el centro en vez de defender d5 jugada tras jugada.',
      ),
      plan: l(
        '…dxe4, then …Bf5 before …e6. If Ng3 hits it, drop to g6, develop with …Nd7 and your knights challenge e4.',
        '…dxe4 y luego …Af5 antes de …e6. Si Cg3 lo ataca, retrocede a g6, desarrolla con …Cd7 y tus caballos desafían e4.',
      ),
      planArrows: 'd5e4',
      watch: l(
        'h4 can hunt your bishop once it reaches g6. Your answer is …h6, making h7 an escape square.',
        'h4 puede cazar tu alfil cuando llegue a g6. Tu respuesta es …h6, que convierte h7 en casilla de escape.',
      ),
      watchArrows: 'h2h4',
      example: {
        moves: 'dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 Bd3 Bxd3',
        caption: l(
          'You exchange the centre, develop the bishop outside, and trade their dangerous bishop before it aims at h7.',
          'Cambias el centro, desarrollas el alfil fuera y cambias su alfil peligroso antes de que apunte a h7.',
        ),
      },
    },
    {
      id: 'modern',
      line: 'e4 c6 d4 d5 Nd2',
      name: l('Nd2: the knight that keeps c3 free', 'Cd2: el caballo que deja c3 libre'),
      you: l(
        'Their knight is less active than on c3, but it keeps the c-pawn free. You still exchange the centre and develop fast.',
        'Su caballo es menos activo que en c3, pero deja libre el peón c. Igualmente cambias el centro y desarrollas rápido.',
      ),
      plan: l(
        '…dxe4. If Qe2 later guards their knight, answer with …Ndf6: your knight fights back without stepping into Nd6 mate.',
        '…dxe4. Si luego De2 protege su caballo, responde con …Cdf6: tu caballo contraataca sin caer en el mate de Cd6.',
      ),
      planArrows: 'd5e4',
      watch: l(
        'The trap is real: after …Nd7, …Ngf6?? can lose at once to Nd6 mate when their queen guards e4.',
        'La trampa es real: tras …Cd7, …Cgf6?? puede perder al instante por Cd6 mate cuando su dama protege e4.',
      ),
      example: {
        moves: 'dxe4 Nxe4 Nd7 Qe2 Ndf6',
        caption: l(
          'Their queen behind the knight is a warning light: you challenge e4 with the d7 knight and the mate net never closes.',
          'Su dama detrás del caballo es una señal de alarma: desafías e4 con el caballo de d7 y la red de mate nunca se cierra.',
        ),
      },
    },
    {
      id: 'advance',
      line: 'e4 c6 d4 d5 e5',
      name: l('e5: they grab space', 'e5: ganan espacio'),
      you: l(
        'They gain space before developing, but d4 becomes the weak base of the chain. Your counterpunch must come at once.',
        'Ganan espacio antes de desarrollar, pero d4 se vuelve la base débil de la cadena. Tu contragolpe debe llegar ya.',
      ),
      plan: l(
        '…c5! now, then …Nc6 and …Bg4 before …e6. You attack d4 with every piece until their proud centre cracks.',
        '¡…c5! ya, luego …Cc6 y …Ag4 antes de …e6. Atacas d4 con cada pieza hasta que su orgulloso centro se agriete.',
      ),
      planArrows: 'c6c5',
      watch: l(
        'c3 glues the chain together. Keep counting attackers on d4 instead of grabbing the pawn too early.',
        'c3 pega la cadena. Sigue contando atacantes sobre d4 en vez de tomar el peón demasiado pronto.',
      ),
      watchArrows: 'c2c3',
      example: {
        moves: 'c5 c3 Nc6 Nf3 cxd4 cxd4 Bg4',
        caption: l(
          'You hit the base, add the knight, swap the c-pawns and pin the last defender of d4: three pieces now eye the base.',
          'Golpeas la base, sumas el caballo, cambias los peones c y clavas al último defensor de d4: tres piezas miran ya la base.',
        ),
      },
    },
    {
      id: 'exchange',
      line: 'e4 c6 d4 d5 exd5',
      name: l('exd5: they exchange', 'exd5: cambian'),
      you: l(
        'They choose symmetry and give up their space. Your c-pawn recaptures, keeping a centre strongpoint and your bishop free.',
        'Eligen la simetría y renuncian a su espacio. Tu peón c recaptura, mantiene un punto fuerte central y tu alfil libre.',
      ),
      plan: l(
        '…cxd5, then …Nc6, …Nf6 and …Bf5 before …e6. Finish your development, castle, and keep an eye on d4.',
        '…cxd5, luego …Cc6, …Cf6 y …Af5 antes de …e6. Termina tu desarrollo, enróquate y vigila d4.',
      ),
      planArrows: 'c6d5',
      watch: l(
        'c4 turns the quiet exchange into the Panov. Then your target changes: their future isolated pawn on d4.',
        'c4 convierte el cambio tranquilo en el Panov. Entonces tu objetivo cambia: su futuro peón aislado de d4.',
      ),
      watchArrows: 'c2c4',
      example: {
        moves: 'cxd5 Nf3 Nc6 Nc3 Nf6 Bf4 Bf5',
        caption: l(
          'Pawn recapture, knights out, and your light bishop reaches f5 before …e6: no bad bishop for you in this structure.',
          'Recaptura de peón, caballos fuera y tu alfil claro llega a f5 antes de …e6: en esta estructura no tienes alfil malo.',
        ),
      },
    },
    {
      id: 'fantasy',
      line: 'e4 c6 d4 d5 f3',
      name: l('f3: the Fantasy centre', 'f3: el centro de la Fantasía'),
      you: l(
        'Their f-pawn supports e4, but it leaves the e1–h4 diagonal open. You can hit the centre before their king is safe.',
        'Su peón f apoya e4, pero deja abierta la diagonal e1–h4. Puedes golpear el centro antes de que su rey esté a salvo.',
      ),
      plan: l(
        '…dxe4, then meet fxe4 with …e5. If they grab on e5, your …Qh4+ wins the pawn back and exposes the h1 rook.',
        '…dxe4 y a fxe4 responde con …e5. Si capturan en e5, tu …Dh4+ recupera el peón y deja expuesta la torre de h1.',
      ),
      planArrows: 'd5e4',
      watch: l(
        'If you play slowly, e4 and d4 roll forward. Challenge that centre now, while f3 still costs them king safety.',
        'Si juegas lento, e4 y d4 avanzan. Desafía ese centro ya, mientras f3 aún les cuesta la seguridad del rey.',
      ),
      watchArrows: 'e4e5',
      example: {
        moves: 'dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1',
        caption: l(
          'Greed on e5 opens the diagonal: your queen checks, wins the pawn back with check and then collects the rook on h1.',
          'La avaricia en e5 abre la diagonal: tu dama da jaque, recupera el peón con jaque y luego cobra la torre de h1.',
        ),
      },
    },
    {
      id: 'classical-nf3',
      line: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3',
      name: l('Nf3: they simply develop', 'Cf3: simplemente desarrollan'),
      you: l(
        'They stop chasing your bishop and develop. With nothing forced, you can build the classical setup at your own pace.',
        'Dejan de perseguir tu alfil y desarrollan. Sin nada forzado, puedes construir la estructura clásica a tu ritmo.',
      ),
      plan: l(
        '…Nd7 first. If Bd3 comes, trade it with …Bxd3; then …e6, …Ngf6 and castle behind your solid centre.',
        '…Cd7 primero. Si llega Ad3, cámbialo con …Axd3; luego …e6, …Cgf6 y enroque tras tu centro sólido.',
      ),
      planArrows: 'b8d7',
      watch: l(
        'Bd3 points at h7. Trade that bishop off before any sacrifice on h7 becomes possible.',
        'Ad3 apunta a h7. Cambia ese alfil antes de que cualquier sacrificio en h7 sea posible.',
      ),
      watchArrows: 'f1d3',
      example: {
        moves: 'Nd7 Bd3 Bxd3 Qxd3 e6 O-O Ngf6',
        caption: l(
          'You develop, remove the bishop that aimed at h7, close the wall with …e6 and finish with …Ngf6, hitting e4.',
          'Desarrollas, eliminas el alfil que apuntaba a h7, cierras el muro con …e6 y terminas con …Cgf6, atacando e4.',
        ),
      },
    },
    {
      id: 'classical-h4',
      line: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4',
      name: l('h4: they hunt your bishop', 'h4: cazan tu alfil'),
      you: l(
        'Their h-pawn wants h5, and your h7 pawn blocks the bishop’s retreat. If you ignore it, the bishop can be trapped.',
        'Su peón h quiere ir a h5, y tu peón de h7 tapa la retirada del alfil. Si lo ignoras, el alfil puede quedar atrapado.',
      ),
      plan: l(
        '…h6! first. After h5 drop back with …Bh7, then continue with …Nd7, …e6 and …Ngf6 once your bishop is safe.',
        '¡…h6! primero. Tras h5 retrocede con …Ah7 y sigue con …Cd7, …e6 y …Cgf6 cuando tu alfil esté a salvo.',
      ),
      planArrows: 'h7h6 g6h7',
      watch: l(
        'h5 is the threat: with f5, e4 and d3 covered, your bishop needs h7 free or it has nowhere to go.',
        'h5 es la amenaza: con f5, e4 y d3 cubiertas, tu alfil necesita h7 libre o no tiene adónde ir.',
      ),
      watchArrows: 'h4h5',
      example: {
        moves: 'h6 h5 Bh7 Nf3 Nd7',
        caption: l(
          'One tempo buys your bishop its life: …h6 makes room, …Bh7 keeps it on the active diagonal and development goes on.',
          'Un tiempo salva la vida de tu alfil: …h6 hace sitio, …Ah7 lo mantiene en la diagonal activa y el desarrollo sigue.',
        ),
      },
    },
    {
      id: 'advance-nf3',
      line: 'e4 c6 d4 d5 e5 c5 Nf3',
      name: l('Nf3: they defend d4 with a piece', 'Cf3: defienden d4 con una pieza'),
      you: l(
        'They develop and defend d4 but have not glued the chain with c3. Your knight adds a second attacker at once.',
        'Desarrollan y defienden d4, pero no han pegado la cadena con c3. Tu caballo añade un segundo atacante ya.',
      ),
      plan: l(
        '…Nc6, then …cxd4 and your bishop to g4 before …e6. Every piece you develop asks d4 a question.',
        '…Cc6, luego …cxd4 y tu alfil a g4 antes de …e6. Cada pieza que desarrollas le hace una pregunta a d4.',
      ),
      planArrows: 'b8c6',
      example: {
        moves: 'Nc6 c3 cxd4 cxd4 Bg4 Be2 e6',
        caption: l(
          'You add pressure, swap the c-pawns, pin the knight that guards d4 and only then close your wall with …e6.',
          'Sumas presión, cambias los peones c, clavas al caballo que guarda d4 y solo entonces cierras tu muro con …e6.',
        ),
      },
    },
    {
      id: 'advance-c3',
      line: 'e4 c6 d4 d5 e5 c5 c3',
      name: l('c3: they prop up the chain', 'c3: apuntalan la cadena'),
      you: l(
        'They reinforce d4, but the move is slow and takes c3 from their knight. You have time to crowd that base.',
        'Refuerzan d4, pero la jugada es lenta y le quita c3 a su caballo. Tienes tiempo para cercar esa base.',
      ),
      plan: l(
        '…Nc6, then …cxd4 once Nf3 appears. Your bishop goes to g4 before …e6, and your other knight heads for f5.',
        '…Cc6 y luego …cxd4 cuando aparezca Cf3. Tu alfil va a g4 antes de …e6, y tu otro caballo se dirige a f5.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Na3–c2 can slowly add another defender. Your squeeze is positional: pile up first, win the pawn only when it is safe.',
        'Ca3–c2 puede sumar otro defensor poco a poco. Tu presión es posicional: acumula primero y gana el peón solo si es seguro.',
      ),
      watchArrows: 'b1a3',
      example: {
        moves: 'Nc6 Nf3 cxd4 cxd4 Bg4 Be2 e6 O-O Nge7',
        caption: l(
          'Pressure d4, pin its defender with …Bg4, build the …e6 wall, then …Nge7 sends your knight on its way to f5.',
          'Presiona d4, clava a su defensor con …Ag4, construye el muro …e6 y luego …Cge7 lleva tu caballo camino de f5.',
        ),
      },
    },
    {
      id: 'exchange-nf3',
      line: 'e4 c6 d4 d5 exd5 cxd5 Nf3',
      name: l('Nf3: the quiet Exchange', 'Cf3: el Cambio tranquilo'),
      you: l(
        'They develop without asking your centre a question. You get the Caro luxury: bishop outside first, then the …e6 wall.',
        'Desarrollan sin hacerle preguntas a tu centro. Tienes el lujo de la Caro: primero el alfil fuera y luego el muro …e6.',
      ),
      plan: l(
        '…Nc6, …Nf6, …Bf5 and only then …e6. Finish with …Be7 and castle; their d4 pawn is your long-term target.',
        '…Cc6, …Cf6, …Af5 y solo entonces …e6. Termina con …Ae7 y enroque; su peón de d4 es tu objetivo a largo plazo.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Ne5 can plant their knight in your half. Challenge it or trade it calmly; do not let it settle there for good.',
        'Ce5 puede plantar su caballo en tu campo. Desafíalo o cámbialo con calma; no dejes que se instale para siempre.',
      ),
      watchArrows: 'f3e5',
      example: {
        moves: 'Nc6 Nc3 Nf6 Bf4 Bf5 Be2 e6 O-O Be7',
        caption: l(
          'The dream Exchange setup: knights out, your bishop active on f5 before …e6, then …Be7 and castling next.',
          'La estructura soñada del Cambio: caballos fuera, tu alfil activo en f5 antes de …e6, luego …Ae7 y a enrocar.',
        ),
      },
    },
    {
      id: 'panov',
      line: 'e4 c6 d4 d5 exd5 cxd5 c4',
      name: l('c4: the Panov attack', 'c4: el ataque Panov'),
      you: l(
        'They hit d5 again and accept a future isolated pawn. Their pieces get active, but d4 will be your long-term target.',
        'Atacan d5 otra vez y aceptan un futuro peón aislado. Sus piezas se activan, pero d4 será tu objetivo a largo plazo.',
      ),
      plan: l(
        '…Nf6, …e6 and …Be7 first. When Bd3 comes, play …dxc4: their bishop moves twice and you leave d4 isolated.',
        '…Cf6, …e6 y …Ae7 primero. Cuando llegue Ad3, juega …dxc4: su alfil se mueve dos veces y dejas d4 aislado.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Their bishop on d3 points at h7. Castle before you start grabbing pawns or opening the centre.',
        'Su alfil de d3 apunta a h7. Enróquate antes de empezar a tomar peones o abrir el centro.',
      ),
      watchArrows: 'f1d3',
      example: {
        moves: 'Nf6 Nc3 e6 Nf3 Be7 Bd3 dxc4 Bxc4 O-O',
        caption: l(
          'No panic over d5: you develop, capture only when it costs their bishop a tempo, castle, then blockade d4.',
          'Sin pánico por d5: desarrollas, capturas solo cuando le cuesta un tiempo a su alfil, te enrocas y luego bloqueas d4.',
        ),
      },
    },
  ],
}
