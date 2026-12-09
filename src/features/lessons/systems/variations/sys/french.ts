import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'french',
  root: {
    you: l(
      'Your e6 pawn props up d5, so their e4 pawn meets a solid wall. The price: your c8 bishop sits behind your own pawns.',
      'Tu peón de e6 sostiene d5, así que su peón de e4 choca con un muro sólido. El precio: tu alfil de c8 queda detrás de tus peones.',
    ),
    plan: l(
      'You play …e6 and …d5, then …c5 hits d4, the base of their chain. Later …f6 can hit its head on e5.',
      '…e6 y …d5, luego …c5 golpea d4, la base de su cadena. Más tarde …f6 puede golpear su cabeza en e5.',
    ),
    planArrows: 'e7e6 d7d5',
  },
  nodes: [
    {
      id: 'nc3',
      line: 'e4 e6 d4 d5 Nc3',
      name: l('Nc3: the knight guards e4', 'Cc3: el caballo defiende e4'),
      you: l(
        'Their knight guards e4, but it stands on the diagonal to their king. You pin it and it stops being a real defender.',
        'Su caballo defiende e4, pero está en la diagonal de su rey. Clávalo y deja de ser un defensor de verdad.',
      ),
      plan: l(
        '…Bb4! If they push e5, you hit d4 with …c5. If Ne2, you take on e4. If a3, you take on c3 and double their pawns.',
        '¡…Ab4! Si empujan e5, golpea d4 con …c5. Si Ce2, toma en e4. Si a3, toma en c3 y dobla sus peones.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'e5 to grab space and lock your knight out of f6. Your answer is always the same: …c5 at their d4 pawn.',
        'e5 para ganar espacio y quitarle f6 a tu caballo. Tu respuesta es siempre la misma: …c5 contra su peón de d4.',
      ),
      watchArrows: 'e4e5',
      example: {
        moves: 'Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7',
        caption: l(
          'Against e5 you hit d4 with …c5, double their c-pawns, and put your knight on e7 where it blocks nothing.',
          'Contra e5 golpeas d4 con …c5, doblas sus peones c y pones tu caballo en e7, donde no tapa nada.',
        ),
      },
    },
    {
      id: 'nd2',
      line: 'e4 e6 d4 d5 Nd2',
      name: l('Nd2: the Tarrasch', 'Cd2: la Tarrasch'),
      you: l(
        'Their knight on d2 guards e4 but gives you nothing to pin and no pressure on d5. You can hit d4 at once.',
        'Su caballo de d2 defiende e4, pero no te da nada que clavar ni presiona d5. Puedes golpear d4 de inmediato.',
      ),
      plan: l(
        '…c5! then …Nc6. If they trade on d5, take back with your e-pawn: your c8 bishop is free and your pieces come out fast.',
        '¡…c5! y luego …Cc6. Si cambian en d5, recaptura con tu peón e: tu alfil de c8 queda libre y tus piezas salen rápido.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Bb5 pinning your c6 knight, then dxc5. Do not hang on to c5: take back with your bishop and keep developing.',
        'Ab5 clavando tu caballo de c6 y luego dxc5. No te aferres a c5: recaptura con el alfil y sigue desarrollando.',
      ),
      watchArrows: 'f1b5',
      example: {
        moves: 'c5 Ngf3 Nc6 exd5 exd5 Bb5 Bd6',
        caption: l(
          'After the trade on d5 your game opens up: bishop to d6, then …Nge7 and castle. Your pieces are free.',
          'Tras el cambio en d5 tu juego se abre: alfil a d6, luego …Cge7 y enroque. Tus piezas están libres.',
        ),
      },
    },
    {
      id: 'advance',
      line: 'e4 e6 d4 d5 e5',
      name: l('e5: the Advance', 'e5: el Avance'),
      you: l(
        'Their e5 pawn takes space and keeps your knight off f6. But d4 holds it up, and d4 is the base you can attack.',
        'Su peón de e5 gana espacio y le quita f6 a tu caballo. Pero d4 lo sostiene, y d4 es la base que puedes atacar.',
      ),
      plan: l(
        '…c5 at once, then …Nc6 and …Qb6: three hits on d4, and your queen also eyes b2.',
        '…c5 ya, luego …Cc6 y …Db6: tres golpes contra d4, y tu dama también mira b2.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'c3 and Nf3 to prop up d4. Keep adding attackers: later …Nh6-f5 brings one more.',
        'c3 y Cf3 para sostener d4. Sigue sumando atacantes: más tarde …Ch6-f5 trae uno más.',
      ),
      watchArrows: 'c2c3',
      example: {
        moves: 'c5 c3 Nc6 Nf3 Qb6',
        caption: l(
          'Layer by layer: your pawn, knight and queen all hit d4, and your queen also eyes their b2 pawn.',
          'Capa a capa: tu peón, tu caballo y tu dama golpean d4, y tu dama además mira su peón de b2.',
        ),
      },
    },
    {
      id: 'exchange',
      line: 'e4 e6 d4 d5 exd5',
      name: l('exd5: the Exchange', 'exd5: el Cambio'),
      you: l(
        'They trade the centre for a quiet game. After …exd5 your c8 bishop is free and the position is level: you can play to win.',
        'Cambian el centro buscando una partida tranquila. Tras …exd5 tu alfil de c8 queda libre y la posición está igualada: puedes jugar a ganar.',
      ),
      plan: l(
        '…exd5, then …Nc6, …Bd6, …Nge7 and castle. Your knight on e7 can jump to f5 or g6.',
        '…exd5, luego …Cc6, …Ad6, …Cge7 y enroque. Tu caballo de e7 puede saltar a f5 o g6.',
      ),
      planArrows: 'e6d5',
      watch: l(
        'Copying their moves forever drifts into a draw. Break the symmetry with active pieces, or castle on the other wing.',
        'Copiar sus jugadas para siempre lleva a tablas. Rompe la simetría con piezas activas o enroca en el otro flanco.',
      ),
      example: {
        moves: 'exd5 Nf3 Nc6 Bd3 Bd6 O-O Nge7 c3 O-O',
        caption: l(
          'Your knight goes to e7, not f6: it dodges a Bg5 pin and can reach f5 or g6. Then you castle.',
          'Tu caballo va a e7, no a f6: esquiva la clavada Ag5 y puede llegar a f5 o g6. Luego enrocas.',
        ),
      },
    },
    {
      id: 'ne2',
      line: 'e4 e6 d4 d5 Nc3 Bb4 Ne2',
      name: l('Ne2: they dodge the pin', 'Ce2: esquivan la clavada'),
      you: l(
        'Their pinned knight on c3 cannot really guard e4, and the e2 knight does not guard it at all. Your …dxe4 just takes it.',
        'Su caballo clavado en c3 no defiende bien e4, y el caballo de e2 no lo defiende nada. Tu …dxe4 simplemente lo captura.',
      ),
      plan: l(
        '…dxe4. If a3, take on c3 and play …Nc6: your knight hits d4 and your extra pawn on e4 cramps them.',
        '…dxe4. Si a3, toma en c3 y juega …Cc6: tu caballo ataca d4 y tu peón de más en e4 les quita espacio.',
      ),
      planArrows: 'd5e4',
      watch: l(
        'Qg4 hitting g7. Do not defend it: …Nxd4! and if Qxg7, …Nxc2+ and …Qd3 is mate.',
        'Dg4 atacando g7. No lo defiendas: ¡…Cxd4! y si Dxg7, …Cxc2+ y …Dd3 es mate.',
      ),
      watchArrows: 'd1g4',
      example: {
        moves: 'dxe4 a3 Bxc3+ Nxc3 Nc6 Qg4 Nxd4',
        caption: l(
          'Their queen goes for g7, but …Nxd4 hits c2. Their king is still in the middle, so your attack lands first.',
          'Su dama va a por g7, pero …Cxd4 ataca c2. Su rey sigue en el centro, así que tu ataque llega primero.',
        ),
      },
    },
    {
      id: 'winawer',
      line: 'e4 e6 d4 d5 Nc3 Bb4 e5',
      name: l('e5: the Winawer Advance', 'e5: la Winawer de avance'),
      you: l(
        'They lock the centre with e5. Their knight on c3 is still pinned, so d4 is short of help: you hit it now.',
        'Cierran el centro con e5. Su caballo de c3 sigue clavado, así que d4 tiene poca ayuda: golpéalo ya.',
      ),
      plan: l(
        '…c5! If a3, take on c3: their doubled c-pawns become your targets. Then …Ne7 and castle.',
        '¡…c5! Si a3, toma en c3: sus peones c doblados serán tus objetivos. Luego …Ce7 y enroque.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Qg4 hitting g7 once your dark bishop is gone. Castle, and meet Bd3 with …f5 to shut the bishop out of h7.',
        'Dg4 atacando g7 cuando tu alfil oscuro ya no está. Enroca y responde a Ad3 con …f5 para cerrarle h7 al alfil.',
      ),
      watchArrows: 'd1g4',
      example: {
        moves: 'c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3 f5',
        caption: l(
          'Against Qg4 you castle. When Bd3 eyes h7, …f5 is your firewall: it blocks the bishop and hits e5.',
          'Contra Dg4 te enrocas. Cuando Ad3 mira h7, …f5 es tu cortafuegos: tapa al alfil y ataca e5.',
        ),
      },
    },
    {
      id: 'bd3',
      line: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3',
      name: l('Bd3: they offer d4', 'Ad3: ofrecen d4'),
      you: l(
        'Their bishop on d3 hides a trick: grab d4 too early and Bb5+ opens their queen onto yours. You cover b5 first.',
        'Su alfil de d3 esconde un truco: toma d4 demasiado pronto y Ab5+ abre su dama contra la tuya. Cubre b5 primero.',
      ),
      plan: l(
        '…cxd4, cxd4, then …Bd7! It takes b5 away. Now d4 is yours: …Nxd4 and …Qxd4 win you their centre pawn.',
        '…cxd4, cxd4 y luego ¡…Ad7! Le quita b5. Ahora d4 es tuyo: …Cxd4 y …Dxd4 ganan su peón central.',
      ),
      planArrows: 'c5d4',
      watch: l(
        'Bb5+ the moment your queen lands on d4 with b5 open: their queen on d1 then takes yours.',
        'Ab5+ en cuanto tu dama llegue a d4 con b5 libre: su dama de d1 se come entonces la tuya.',
      ),
      watchArrows: 'd3b5',
      example: {
        moves: 'cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4',
        caption: l(
          'With b5 covered, d4 falls and you are a pawn up. They get some play for it: finish your development calmly.',
          'Con b5 cubierto, d4 cae y tienes un peón de más. Tienen algo de juego a cambio: termina tu desarrollo con calma.',
        ),
      },
    },
    {
      id: 'be2',
      line: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2',
      name: l('Be2: a quiet bishop', 'Ae2: un alfil tranquilo'),
      you: l(
        'Their bishop on e2 adds nothing to d4. You have time to bring one more attacker before they castle.',
        'Su alfil de e2 no aporta nada a d4. Tienes tiempo de traer un atacante más antes de que se enroquen.',
      ),
      plan: l(
        '…cxd4 cxd4, then …Nh6 and …Nf5: the rim is a staircase, and from f5 your knight joins the attack on d4.',
        '…cxd4 cxd4, luego …Ch6 y …Cf5: el borde es una escalera, y desde f5 tu caballo se suma al ataque contra d4.',
      ),
      planArrows: 'c5d4',
      watch: l(
        'Bxh6 to double your pawns. Take b2 with your queen first, then …gxh6: their dark bishop is gone for good.',
        'Axh6 para doblarte los peones. Toma b2 con la dama primero y luego …gxh6: su alfil oscuro desaparece para siempre.',
      ),
      watchArrows: 'c1h6',
      example: {
        moves: 'cxd4 cxd4 Nh6 O-O Nf5',
        caption: l(
          'Your knight lands on f5. Now two knights and your queen all hit d4, and they must keep defending it.',
          'Tu caballo llega a f5. Ahora dos caballos y tu dama golpean d4, y tienen que seguir defendiéndolo.',
        ),
      },
    },
  ],
}
