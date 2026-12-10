import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'london',
  root: {
    you: l(
      'One setup against everything: you play ideas, not memorised lines. Your bishop comes out to f4 before e3 shuts it in.',
      'Una estructura contra todo: juegas ideas, no líneas memorizadas. Tu alfil sale a f4 antes de que e3 lo encierre.',
    ),
    plan: l(
      'd4, Bf4, e3, Nf3, c3, Bd3, Nbd2 and castle. Then fight for e5: Ne5 is your favourite square.',
      'd4, Af4, e3, Cf3, c3, Ad3, Cbd2 y enroque. Luego lucha por e5: Ce5 es tu casilla favorita.',
    ),
    planArrows: 'c1f4 e2e3 g1f3',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'd4 Nf6',
      name: l('…Nf6: they keep it flexible', '…Cf6: mantienen la flexibilidad'),
      you: l(
        'They stop e4 for now and wait to see your setup. Nothing changes for you: your bishop still comes out first.',
        'Impiden e4 por ahora y esperan a ver tu estructura. Para ti no cambia nada: tu alfil sigue saliendo primero.',
      ),
      plan: l(
        'Bf4 now. If they fianchetto with …g6, you can switch gears: Nc3, e4, Qd2 and castle long.',
        'Af4 ya. Si fianchetan con …g6, puedes cambiar de marcha: Cc3, e4, Dd2 y enroque largo.',
      ),
      planArrows: 'c1f4',
      watch: l(
        '…g6 and …Bg7: their bishop will hit your d4 pawn and your queenside from far away.',
        '…g6 y …Ag7: su alfil apuntará desde lejos a tu peón de d4 y a tu flanco de dama.',
      ),
      watchArrows: 'g7g6',
      example: {
        moves: 'Bf4 g6 Nc3 Bg7 e4 d6 Qd2 O-O O-O-O',
        caption: l(
          'Against the fianchetto you take the whole centre, castle long and get ready to push your h-pawn.',
          'Contra el fianchetto tomas todo el centro, te enrocas largo y te preparas para empujar tu peón h.',
        ),
      },
    },
    {
      id: 'd5',
      line: 'd4 d5',
      name: l('…d5: the classical centre', '…d5: el centro clásico'),
      you: l(
        'They claim the centre with a pawn. This is the main London: your bishop goes to f4 now, before e3 locks it in.',
        'Reclaman el centro con un peón. Es el Londres principal: tu alfil va a f4 ya, antes de que e3 lo encierre.',
      ),
      plan: l(
        'Bf4, e3, Nf3, c3, Bd3, Nbd2: build the pyramid, castle, then aim your knight at e5.',
        'Af4, e3, Cf3, c3, Ad3, Cbd2: construye la pirámide, enróquate y luego apunta tu caballo a e5.',
      ),
      planArrows: 'c1f4 e2e3 g1f3',
    },
    {
      id: 'bf5',
      line: 'd4 d5 Bf4 Bf5',
      name: l('…Bf5: they copy your bishop', '…Af5: copian tu alfil'),
      you: l(
        'Their bishop left c8, so b7 has lost its defender. That loose pawn is your target: hit it before they cover it.',
        'Su alfil dejó c8, así que b7 perdió a su defensor. Ese peón suelto es tu objetivo: atácalo antes de que lo cubran.',
      ),
      plan: l(
        'c4! hitting d5, then Qb3 or Nc3: you pile up on d5 and b7 before they finish developing.',
        '¡c4! atacando d5, luego Db3 o Cc3: cargas sobre d5 y b7 antes de que terminen de desarrollarse.',
      ),
      planArrows: 'c2c4 d1b3',
      watch: l(
        '…dxc4 grabbing your pawn and holding it with …b5. Then a4 breaks their pawn chain.',
        '…dxc4 tomando tu peón y sosteniéndolo con …b5. Entonces a4 rompe su cadena de peones.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'c4 dxc4 Nc3 b5 e4 Bd7 a4 a6 axb5 axb5 Rxa8',
        caption: l(
          'They grab c4 and hold it with …b5. You build a big centre with e4, then a4 opens the a-file for your rook.',
          'Toman c4 y lo sostienen con …b5. Construyes un gran centro con e4 y luego a4 abre la columna a para tu torre.',
        ),
      },
    },
    {
      id: 'dxc4-grab',
      line: 'd4 d5 Bf4 Bf5 c4 dxc4',
      name: l('…dxc4: the pawn grab', '…dxc4: el robo del peón'),
      you: l(
        'They take your c4 pawn and try to keep it. Greed costs them time: your centre rolls while their bishop babysits a pawn.',
        'Toman tu peón de c4 e intentan conservarlo. La codicia les cuesta tiempo: tu centro rueda mientras su alfil cuida un peón.',
      ),
      plan: l(
        'You play Nc3, then e4 with a big free centre. When …b5 defends the pawn, a4 breaks their chain open.',
        'Juegas Cc3 y luego e4 con un centro grande y libre. Cuando …b5 defiende el peón, a4 rompe su cadena.',
      ),
      planArrows: 'b1c3 e2e4',
      watch: l(
        '…b5 is the only way to keep the pawn — and the moment it lands, your a4 wins the queenside open.',
        '…b5 es la única forma de conservar el peón, y en cuanto cae, tu a4 abre el flanco de dama.',
      ),
      watchArrows: 'b7b5 a2a4',
    },
    {
      id: 'bf5-e6',
      line: 'd4 d5 Bf4 Bf5 c4 e6',
      name: l('…e6: the solid copycat', '…e6: la copia sólida'),
      you: l(
        'They copy your bishop and solidify with …e6. Copying is passive: their bishop is out but their position lacks a plan.',
        'Copian tu alfil y se afianzan con …e6. Copiar es pasivo: su alfil salió, pero su posición no tiene plan.',
      ),
      plan: l(
        'You play Qb3, hitting b7 and d5 at once. Their bishop on f5 cannot defend both, and the copy falls behind.',
        'Juegas Db3, golpeando b7 y d5 a la vez. Su alfil de f5 no puede defender ambos y la copia se queda atrás.',
      ),
      planArrows: 'd1b3',
      watch: l(
        '…b6 defends b7 but leaves c6 unprotected. Your knight comes to c3 with pressure on the whole queenside.',
        '…b6 defiende b7 pero deja c6 desprotegido. Tu caballo viene a c3 con presión en todo el flanco de dama.',
      ),
    },
    {
      id: 'quiet',
      line: 'd4 d5 Bf4 Nf6',
      name: l('…Nf6: the quiet main line', '…Cf6: la línea principal tranquila'),
      you: l(
        'They develop calmly and leave your bishop alone. You can build your whole pyramid at your own pace.',
        'Se desarrollan con calma y dejan tranquilo a tu alfil. Puedes construir toda tu pirámide a tu ritmo.',
      ),
      plan: l(
        'e3, Nf3, Bd3, c3, Nbd2 and castle; then your knight jumps to e5, the key square.',
        'e3, Cf3, Ad3, c3, Cbd2 y enroque; luego tu caballo salta a e5, la casilla clave.',
      ),
      planArrows: 'e2e3 g1f3 f1d3',
      watch: l(
        '…Bd6 to trade off your strong bishop. Answer with Bg3: if they take, your h-file opens.',
        '…Ad6 para cambiar tu alfil fuerte. Responde con Ag3: si capturan, se abre tu columna h.',
      ),
      watchArrows: 'f8d6',
    },
    {
      id: 'c5',
      line: 'd4 d5 Bf4 c5',
      name: l('…c5: an early hit on d4', '…c5: un golpe temprano a d4'),
      you: l(
        'They attack d4 before your pyramid stands. Do not take on c5: you support your centre instead.',
        'Atacan d4 antes de que tu pirámide esté en pie. No tomes en c5: mejor sostén tu centro.',
      ),
      plan: l(
        'e3 and c3 make your d4 pawn rock solid. If their queen comes to b6, meet it with Qb3 and accept a queen trade.',
        'e3 y c3 hacen tu peón de d4 sólido como una roca. Si su dama va a b6, respóndela con Db3 y acepta el cambio de damas.',
      ),
      planArrows: 'e2e3 c2c3',
      watch: l(
        '…Qb6 hitting b2: your bishop left c1, so nothing else guards that pawn.',
        '…Db6 atacando b2: tu alfil dejó c1, así que nada más defiende ese peón.',
      ),
      watchArrows: 'd8b6',
      example: {
        moves: 'e3 Nc6 c3 Qb6 Qb3 c4 Qc2',
        caption: l(
          'If they dodge the queen trade with …c4, your queen steps to c2: b2 is safe and your queen eyes h7.',
          'Si esquivan el cambio de damas con …c4, tu dama va a c2: b2 está a salvo y tu dama apunta a h7.',
        ),
      },
    },
    {
      id: 'bxg3',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3',
      name: l('…Bxg3: they trade bishops', '…Axg3: cambian los alfiles'),
      you: l(
        'Take back towards the centre with hxg3: it opens the h-file, a free road for your rook towards their king.',
        'Recaptura hacia el centro con hxg3: abre la columna h, un camino libre para tu torre hacia su rey.',
      ),
      plan: l(
        'hxg3, then Bd3, c3, Nbd2 and Ne5. If they castle short, your rook on h1 already aims at h7.',
        'hxg3, luego Ad3, c3, Cbd2 y Ce5. Si se enrocan corto, tu torre de h1 ya apunta a h7.',
      ),
      planArrows: 'h2g3',
      example: {
        moves: 'hxg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Nxe5 dxe5 Nd7 Bxh7+ Kh8 Bb1+',
        caption: l(
          'Castling into the open h-file is risky for them: Bxh7+ and Bb1+ is a discovered check from your rook.',
          'Enrocarse frente a la columna h abierta es arriesgado para ellos: Axh7+ y Ab1+ es un jaque a la descubierta de tu torre.',
        ),
      },
    },
    {
      id: 'castle',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O',
      name: l('…O-O: they castle first', '…O-O: se enrocan primero'),
      you: l(
        'They castled, so h7 is now a target. Your other bishop goes to d3, aiming straight at it.',
        'Se enrocaron, así que h7 es ahora un objetivo. Tu otro alfil va a d3, apuntando directamente a él.',
      ),
      plan: l(
        'Bd3, c3, Nbd2, then Ne5: your knight on e5 and your bishop on d3 both point at their king.',
        'Ad3, c3, Cbd2 y luego Ce5: tu caballo en e5 y tu alfil en d3 apuntan a su rey.',
      ),
      planArrows: 'f1d3 b1d2 f3e5',
      watch: l(
        '…c5 and …Nc6: they will pressure your d4 pawn. c3 keeps it solid.',
        '…c5 y …Cc6: presionarán tu peón de d4. c3 lo mantiene sólido.',
      ),
      watchArrows: 'c7c5',
    },
    {
      id: 'qe7',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7',
      name: l('…Qe7: they prepare …e5', '…De7: preparan …e5'),
      you: l(
        'Their queen backs up …e5, the break that would free their whole game. You must take that square first.',
        'Su dama respalda …e5, la ruptura que liberaría todo su juego. Debes ocupar esa casilla primero.',
      ),
      plan: l(
        'Ne5! Your knight sits on the key square. Then f4 supports it with a pawn so it can never be chased away.',
        '¡Ce5! Tu caballo se instala en la casilla clave. Luego f4 lo apoya con un peón para que nunca puedan echarlo.',
      ),
      planArrows: 'f3e5 f2f4',
      watch: l('…e5: if you let them play it, their pieces come alive.', '…e5: si les dejas jugarla, sus piezas cobran vida.'),
      watchArrows: 'e6e5',
    },
    {
      id: 're8',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Re8',
      name: l('…Re8: the rook backs …e5', '…Te8: la torre respalda …e5'),
      you: l(
        'Same idea with the rook: they want …e5. You take the square first, and you watch their bishop on d6.',
        'La misma idea con la torre: quieren …e5. Ocupa la casilla primero y vigila su alfil de d6.',
      ),
      plan: l(
        'Ne5! If they block their queen with …Nd7, their d6 bishop loses its guard: you play Nxc6 and Bxd6.',
        '¡Ce5! Si tapan a su dama con …Cd7, su alfil de d6 pierde su defensa: juegas Cxc6 y Axd6.',
      ),
      planArrows: 'f3e5',
      example: {
        moves: 'Ne5 Nd7 Nxc6 bxc6 Bxd6',
        caption: l(
          'After …Nd7 their queen no longer sees d6. You trade knights and take the bishop for free.',
          'Tras …Cd7 su dama ya no ve d6. Cambias caballos y te llevas el alfil gratis.',
        ),
      },
    },
    {
      id: 'bd7',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 Bd7',
      name: l('…Bd7: they defend c6', '…Ad7: defienden c6'),
      you: l(
        'They guard c6 so your knight cannot simply trade itself off. Their bishop is passive: keep your bind.',
        'Defienden c6 para que tu caballo no pueda cambiarse sin más. Su alfil está pasivo: mantén tu bloqueo.',
      ),
      plan: l(
        'f4! A pawn now supports your knight on e5 for good. Later your rook can join the attack along the f-file.',
        '¡f4! Ahora un peón apoya a tu caballo de e5 para siempre. Más tarde tu torre puede unirse al ataque por la columna f.',
      ),
      planArrows: 'f2f4',
    },
    {
      id: 'cxd4',
      line: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7 Ne5 cxd4',
      name: l('…cxd4: they release the centre', '…cxd4: sueltan el centro'),
      you: l(
        'They trade on d4. Take back with your e-pawn: the new d4 pawn keeps your knight on e5 supported.',
        'Cambian en d4. Recaptura con tu peón e: el nuevo peón de d4 mantiene apoyado a tu caballo de e5.',
      ),
      plan: l(
        'exd4, castle, then f4 or Qf3: your knight on e5 stays anchored and your pieces gather on the kingside.',
        'exd4, enroque y luego f4 o Df3: tu caballo de e5 sigue anclado y tus piezas se reúnen en el flanco de rey.',
      ),
      planArrows: 'e3d4',
    },
  ],
}
