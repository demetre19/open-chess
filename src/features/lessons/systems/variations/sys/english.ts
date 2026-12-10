import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'english',
  root: {
    you: l(
      'One first move against everything: c4 fights for d5 while your centre stays flexible. Watch their reply, then choose your shape.',
      'Una primera jugada contra todo: c4 lucha por d5 mientras tu centro sigue flexible. Mira su respuesta y elige tu forma.',
    ),
    plan: l(
      'Nc3, g3 and Bg2 point at d5. Then you choose: flexible centre against …e5, the e4 wall against copies, trades against …d5.',
      'Cc3, g3 y Ag2 apuntan a d5. Luego eliges: centro flexible contra …e5, el muro e4 contra copias, cambios contra …d5.',
    ),
    planArrows: 'c2c4 b1c3 g2g3',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'c4 Nf6',
      name: l('…Nf6: they commit to nothing', '…Cf6: no se comprometen'),
      you: l(
        'No centre pawn yet: they want to see your setup first. Nothing changes for you — the same build fits here.',
        'Sin peón central todavía: quieren ver tu estructura primero. No cambia nada para ti: la misma construcción encaja.',
      ),
      plan: l(
        'Nc3, g3 and Bg2 mirror their fianchetto. Then you choose the centre: e4 clamps d5, d4 opens the game.',
        'Cc3, g3 y Ag2 imitan su fianchetto. Luego eliges el centro: e4 hace el cerrojo, d4 abre el juego.',
      ),
      planArrows: 'b1c3 g2g3',
      watch: l(
        '…g6 and …Bg7: their bishop will fight yours on the long diagonal.',
        '…g6 y …Ag7: su alfil luchará contra el tuyo en la gran diagonal.',
      ),
      watchArrows: 'g7g6',
      example: {
        moves: 'Nc3 g6 g3 Bg7 Bg2 O-O',
        caption: l(
          'You build the same fianchetto: the long diagonal stays the battlefield, and your centre stays flexible.',
          'Construyes el mismo fianchetto: la gran diagonal sigue siendo el campo de batalla y tu centro sigue flexible.',
        ),
      },
    },
    {
      id: 'c5',
      line: 'c4 c5',
      name: l('…c5: they mirror you', '…c5: te imitan'),
      you: l(
        'They copy your flank pawn and contest d4. Symmetry costs them the move: you get to break first.',
        'Copian tu peón de flanco y disputan d4. La simetría les cuesta el turno: tú rompes primero.',
      ),
      plan: l(
        'Nc3, g3, Bg2, then e4 makes your Botvinnik wall. Later Rb1, a3 and b4 buy you queenside space.',
        'Cc3, g3, Ag2 y luego e4 hace tu muro Botvinnik. Después Tb1, a3 y b4 te compran espacio en el flanco de dama.',
      ),
      planArrows: 'b1c3 g2g3 e2e4',
      watch: l(
        '…e5 copies your clamp but blocks their own g7-bishop: e5 and d6 become fixed targets.',
        '…e5 imita tu cerrojo pero tapa a su propio alfil de g7: e5 y d6 se vuelven objetivos fijos.',
      ),
      watchArrows: 'e7e5',
      example: {
        moves: 'Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 d3',
        caption: l(
          'The wall again: c4, e4 and d3 clamp d5. Your extra tempo decides when and where to break.',
          'El muro otra vez: c4, e4 y d3 sujetan d5. Tu tiempo extra decide cuándo y dónde romper.',
        ),
      },
    },
    {
      id: 'd5',
      line: 'c4 d5',
      name: l('…d5: they grab the centre', '…d5: toman el centro'),
      you: l(
        'A centre pawn answers your flank pawn: the trade the English wants. Your c-pawn becomes a central one.',
        'Un peón central responde a tu peón de flanco: el cambio que la Inglesa desea. Tu peón c se vuelve central.',
      ),
      plan: l(
        'cxd5! If they recapture with the queen, Nc3 hits it with development; then Nf3 and d4 give you the centre.',
        '¡cxd5! Si recapturan con la dama, Cc3 la ataca desarrollando; luego Cf3 y d4 te dan el centro.',
      ),
      planArrows: 'c4d5',
      watch: l(
        '…Qxd5: the queen is out early — Nc3 hits it with development and it keeps dodging while you build.',
        '…Dxd5: la dama sale demasiado pronto — Cc3 la golpea desarrollando y sigue esquivando mientras tú construyes.',
      ),
      watchArrows: 'd8d5',
      example: {
        moves: 'cxd5 Qxd5 Nc3 Qa5 Nf3 Nf6 d4',
        caption: l(
          'The early queen sortie pays you: Nc3 hits it with development, and d4 takes the centre.',
          'La salida temprana de la dama te paga: Cc3 la ataca desarrollando y d4 toma el centro.',
        ),
      },
    },
    {
      id: 'e5',
      line: 'c4 e5',
      name: l('…e5: the reversed Sicilian', '…e5: la siciliana invertida'),
      you: l(
        'They take the centre like a Sicilian — but you have the extra tempo. That tempo is your opening edge.',
        'Toman el centro como en una siciliana — pero tú tienes el tiempo extra. Ese tiempo es tu ventaja de apertura.',
      ),
      plan: l(
        'Nc3, g3, Bg2, e3 and Nge2: your flexible home. Cover d5 with pieces, then break with d4 when it pays.',
        'Cc3, g3, Ag2, e3 y Cge2: tu casa flexible. Cubre d5 con piezas y rompe con d4 cuando convenga.',
      ),
      planArrows: 'b1c3 g2g3',
      watch: l(
        '…Bc5 stares at f2: e3 shuts that diagonal and prepares your d4.',
        '…Ac5 mira f2: e3 cierra esa diagonal y prepara tu d4.',
      ),
      watchArrows: 'f8c5',
      example: {
        moves: 'Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2',
        caption: l(
          'The flexible home: both knights and the g2-bishop point at d5, and d4 waits for its moment.',
          'La casa flexible: los dos caballos y el alfil g2 apuntan a d5, y d4 espera su momento.',
        ),
      },
    },
    {
      id: 'e6',
      line: 'c4 e6',
      name: l('…e6: they prepare …d5', '…e6: preparan …d5'),
      you: l(
        'Solid, but their c8-bishop is shut in. Let them commit …d5: your c-pawn trades up for a centre pawn.',
        'Sólido, pero su alfil de c8 queda encerrado. Deja que se comprometan con …d5: tu peón c se cambia por uno central.',
      ),
      plan: l(
        'Nc3 first. When …d5 comes, cxd5 and exd5, then d4: you occupy the centre you provoked open.',
        'Cc3 primero. Cuando llegue …d5, cxd5 y exd5, luego d4: ocupas el centro que provocaste abrir.',
      ),
      planArrows: 'b1c3 d2d4',
      watch: l(
        '…d5 is coming: welcome it. The trade opens your centre while their bishop stays blocked.',
        '…d5 viene: recíbela bien. El cambio abre tu centro mientras su alfil sigue encerrado.',
      ),
      watchArrows: 'd7d5',
      example: {
        moves: 'Nc3 d5 cxd5 exd5 d4 Nf6 Bg5',
        caption: l(
          'They commit …d5, you trade and occupy with d4. Bg5 develops with a pin while their bishop waits.',
          'Se comprometen con …d5, cambias y ocupas con d4. Ag5 desarrolla con clavada mientras su alfil espera.',
        ),
      },
    },
    {
      id: 'nc6',
      line: 'c4 e5 Nc3 Nf6 g3 Nc6',
      name: l('…Nc6: they defend e5', '…Cc6: defienden e5'),
      you: l(
        '…Nc6 backs up e5 but leaves d5 loose: your g2-bishop and both knights point straight at it.',
        '…Cc6 respalda e5 pero deja d5 suelto: tu alfil g2 y tus dos caballos apuntan directo ahí.',
      ),
      plan: l(
        'Bg2 first; e3 waits until their bishop commits. Then Nge2 keeps you flexible for the d4 break.',
        'Ag2 primero; e3 espera a que su alfil se comprometa. Luego Cge2 te mantiene flexible para el golpe d4.',
      ),
      planArrows: 'f1g2',
      watch: l(
        '…Bc5 and …Bf5: active bishops, but their king is still in the centre — d4 will punish that.',
        '…Ac5 y …Af5: alfiles activos, pero su rey sigue en el centro — d4 lo castigará.',
      ),
      watchArrows: 'f8c5',
      example: {
        moves: 'Bg2 Bc5 e3 d6 Nge2',
        caption: l(
          'Bg2 joins the fight for d5, e3 blunts their active bishop, and Nge2 keeps your f-pawn free.',
          'Ag2 se une a la lucha por d5, e3 desactiva su alfil activo y Cge2 deja libre tu peón f.',
        ),
      },
    },
    {
      id: 'd5hit',
      line: 'c4 e5 Nc3 Nf6 g3 d5',
      name: l('…d5: they strike at once', '…d5: golpean enseguida'),
      you: l(
        'They challenge d5 immediately: your wing pawn trades upward for a centre pawn. The plan is working.',
        'Desafían d5 de inmediato: tu peón de flanco se cambia al alza por uno central. El plan funciona.',
      ),
      plan: l(
        'cxd5! Then Bg2: if they take back with the knight, your bishop and your c3-knight both press it.',
        '¡cxd5! Luego Ag2: si recapturan con el caballo, tu alfil y tu caballo de c3 lo presionan.',
      ),
      planArrows: 'c4d5',
      watch: l(
        '…Qxd5? loses the queen: your knight was already pointing at d5. Punish it with Nxd5.',
        '…Dxd5? pierde la dama: tu caballo ya apuntaba a d5. Castígalo con Cxd5.',
      ),
      watchArrows: 'd8d5',
      example: {
        moves: 'cxd5 Nxd5 Bg2 Nb6 Nf3',
        caption: l(
          'The d5-knight must move under fire; Nf3 renews the pressure, now on e5.',
          'El caballo de d5 debe moverse bajo el fuego; Cf3 renueva la presión, ahora sobre e5.',
        ),
      },
    },
    {
      id: 'bf5',
      line: 'c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 Bf5',
      name: l('…Bf5: active but uncastled', '…Af5: activo pero sin enroque'),
      you: l(
        'Their bishop is active, but their king still sits in the centre. That is your cue to break.',
        'Su alfil es activo, pero su rey sigue en el centro. Esa es tu señal para romper.',
      ),
      plan: l(
        'd4! It hits e5 and opens lines while their king sits on e8. If they take, your e-pawn recaptures.',
        '¡d4! Golpea e5 y abre líneas con su rey clavado en e8. Si capturan, tu peón e recaptura.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Bf5 eyes c2 along f5-e4-d3. d4 opens the centre before that pin matters.',
        '…Af5 mira c2 por la diagonal f5-e4-d3. d4 abre el centro antes de que esa idea importe.',
      ),
      watchArrows: 'f5c2',
      example: {
        moves: 'd4 exd4 exd4 Bb4 O-O',
        caption: l(
          'The break lands: e5 falls, your e-pawn recaptures, and you castle into the open centre safely.',
          'La ruptura entra: e5 cae, tu peón e recaptura y te enrocas con seguridad en el centro abierto.',
        ),
      },
    },
    {
      id: 'castle',
      line: 'c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O',
      name: l('…O-O: they castle first', '…O-O: se enrocan primero'),
      you: l(
        'They secured their king before the centre broke: now you choose the moment. Castle too and finish your wall.',
        'Aseguraron su rey antes de que se abriera el centro: ahora eliges tú el momento. Enrócate y termina tu muro.',
      ),
      plan: l(
        'O-O, then d3 completes your wall. If …Bf5 and …Qd7 come hunting your bishop, Re1 and Bh1 save it.',
        'O-O y luego d3 completa tu muro. Si …Af5 y …Dd7 vienen a cazar tu alfil, Te1 y Ah1 lo salvan.',
      ),
      planArrows: 'e1g1 d2d3',
      watch: l(
        '…Qd7 and …Bh3: two moves just to trade your best bishop. Re1 first, then Bh1 hides it.',
        '…Dd7 y …Ah3: dos jugadas solo para cambiar tu mejor alfil. Te1 primero, luego Ah1 lo esconde.',
      ),
      watchArrows: 'd8d7',
      example: {
        moves: 'O-O Bf5 d3 Qd7 Re1 Bh3 Bh1',
        caption: l(
          'They spend two moves hunting your bishop: Re1 meets it, Bh1 hides it, and the long diagonal lives.',
          'Gastan dos jugadas cazando tu alfil: Te1 lo recibe, Ah1 lo esconde y la gran diagonal vive.',
        ),
      },
    },
    {
      id: 'nxd5',
      line: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5',
      name: l('…Nxd5: the knight recapture', '…Cxd5: recapturan con caballo'),
      you: l(
        'A piece took back on d5: now it is a target. Your g2-bishop and your c3-knight both point at it.',
        'Una pieza recapturó en d5: ahora es un objetivo. Tu alfil g2 y tu caballo de c3 apuntan a él.',
      ),
      plan: l(
        'Bg2! It presses the knight down the long diagonal. Then castle, finish development, and your pieces take d5 over.',
        '¡Ag2! Presiona el caballo por la gran diagonal. Luego enroca, termina el desarrollo y tus piezas toman d5.',
      ),
      planArrows: 'f1g2 g1f3',
      watch: l(
        '…Nxc3: if they trade, take back with bxc3 — it opens your b-file at their b7 pawn.',
        '…Cxc3: si cambian, recaptura con bxc3 — abre tu columna b hacia su peón b7.',
      ),
      watchArrows: 'd5c3',
      example: {
        moves: 'Bg2 Nb6 Nf3 Nc6 O-O',
        caption: l(
          'Bg2 first, then Nf3: their knight leaves d5, your pieces claim the centre, and you castle.',
          'Ag2 primero, luego Cf3: su caballo deja d5, tus piezas reclaman el centro y te enrocas.',
        ),
      },
    },
    {
      id: 'qxd5',
      line: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5',
      kind: 'trap',
      name: l('…Qxd5: they grabbed with the queen', '…Dxd5: capturaron con la dama'),
      you: l(
        'The queen took the centre pawn — but your c3-knight was already pointing at d5. Punish it.',
        'La dama tomó el peón central — pero tu caballo de c3 ya apuntaba a d5. Castígalo.',
      ),
      plan: l(
        'Nxd5! Queen for knight. Then Qb3 develops with your double attack on d5 and b7.',
        '¡Cxd5! Dama por caballo. Luego Db3 desarrolla con tu doble ataque a d5 y b7.',
      ),
      planArrows: 'c3d5',
      watch: l(
        'After …Nxd5, Qb3! develops with a double attack on d5 and b7.',
        'Tras …Cxd5, ¡Db3! desarrolla con doble ataque a d5 y b7.',
      ),
      watchArrows: 'd1b3',
      example: {
        moves: 'Nxd5 Nxd5 Qb3 Nb6 Nf3',
        caption: l(
          'Queen for knight, then Qb3 develops with a double attack: d5 and b7 both hang.',
          'Dama por caballo, y Db3 desarrolla con doble ataque: d5 y b7 cuelgan.',
        ),
      },
    },
  ],
}
