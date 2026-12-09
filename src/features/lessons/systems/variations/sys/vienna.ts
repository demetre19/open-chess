import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'vienna',
  root: {
    you: l(
      'You delay Nf3: the knight guards e4 while f4, Qg4 and calm development all stay on the menu.',
      'Retrasas Cf3: el caballo defiende e4 mientras f4, Dg4 y el desarrollo tranquilo siguen en la carta.',
    ),
    plan: l(
      'You play e4, Nc3, then choose by their setup: f4 against …Nf6, Qg4 against copiers, Bc4 and d3 against quiet lines.',
      'Juegas e4, Cc3 y eliges según su estructura: f4 contra …Cf6, Dg4 contra imitadores, Ac4 y d3 contra líneas tranquilas.',
    ),
    planArrows: 'e2e4 b1c3',
  },
  nodes: [
    {
      id: 'bc5',
      line: 'e4 e5 Nc3 Bc5',
      name: l('…Bc5: their bishop eyes f2', '…Ac5: su alfil mira f2'),
      you: l(
        'Their bishop stares at f2 before their knight is even out. No fireworks here — you win by developing better.',
        'Su alfil mira f2 antes de que su caballo salga. Aquí no hay fuegos artificiales: ganas desarrollando mejor.',
      ),
      plan: l(
        'Bc4, d3, Nf3 and castle. Keep f4 in reserve: with your king safe, the f-file opens on your terms.',
        'Ac4, d3, Cf3 y enroque. Guarda f4 en la reserva: con tu rey a salvo, la columna f se abre a tu ritmo.',
      ),
      planArrows: 'f1c4 d2d3 g1f3',
      watch: l(
        '…Nf6 hits e4 — no panic, your knight guards it. No traps in this line: better development is your whole edge.',
        '…Cf6 ataca e4 — sin pánico, tu caballo lo defiende. Esta línea no tiene trampas: tu ventaja es desarrollar mejor.',
      ),
      watchArrows: 'g8f6',
      example: {
        moves: 'Bc4 d6 d3 Nf6 Nf3 Nc6 O-O',
        caption: l(
          'The calm road: match the bishop, keep the centre compact, castle — then look at f4 with the king safe.',
          'El camino tranquilo: iguala el alfil, mantén el centro compacto, enroca — luego mira f4 con el rey a salvo.',
        ),
      },
    },
    {
      id: 'copy',
      line: 'e4 e5 Nc3 Nc6',
      kind: 'trap',
      name: l('…Nc6: they copy you', '…Cc6: te copian'),
      you: l(
        'They mirror your setup and guard e5 — but the mirror cracks: with no knight on f3, Qg4 jumps out first.',
        'Imitan tu estructura y defienden e5 — pero el espejo se rompe: sin caballo en f3, Dg4 salta primero.',
      ),
      plan: l(
        'Bc4. If they copy with …Bc5, Qg4! hits g7 before their kingside is organised — you punish the copy.',
        'Ac4. Si copian con …Ac5, ¡Dg4! golpea g7 antes de que ordenen su flanco de rey — castigas la copia.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…Bc5 completes the copy — that is the moment Qg4 works, because their g7 is undefended.',
        '…Ac5 completa la copia — ese es el momento en que Dg4 funciona, porque su g7 está sin defensa.',
      ),
      watchArrows: 'f8c5',
      example: {
        moves: 'Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8',
        caption: l(
          'They copy the bishop, you jump Qg4; if they grab f2 with check, the queen has walked into a net.',
          'Copian el alfil, saltas con Dg4; si toman f2 con jaque, la dama ha entrado en una red.',
        ),
      },
    },
    {
      id: 'gambit',
      line: 'e4 e5 Nc3 Nf6',
      name: l('…Nf6: the gambit invite', '…Cf6: la invitación al gambito'),
      you: l(
        'They develop and hit e4 — and walk into the Vienna Gambit: their f6 knight is the target of your e5 kick.',
        'Desarrollan y atacan e4 — y entran en el Gambito Vienés: su caballo de f6 es el objetivo de tu patada e5.',
      ),
      plan: l(
        'f4! It hits e5 and opens the f-file before your knight even moves. Their best is …d5 — you fight in the centre.',
        '¡f4! Golpea e5 y abre la columna f antes de mover tu caballo. Su mejor respuesta es …d5 — luchas en el centro.',
      ),
      planArrows: 'f2f4',
      watch: l(
        '…exf4: if they grab, e5! kicks the knight — the pawn was bait, not a gift.',
        '…exf4: si lo toman, ¡e5! expulsa al caballo — el peón era cebo, no regalo.',
      ),
      watchArrows: 'e5f4',
      example: {
        moves: 'f4 d5 fxe5 Nxe4 Qf3',
        caption: l(
          'Their best counter is …d5. You take back, they jump to e4, and Qf3 attacks the intruder at once.',
          'Su mejor contragolpe es …d5. Recuperas, saltan a e4, y Df3 ataca al intruso de inmediato.',
        ),
      },
    },
    {
      id: 'c6',
      line: 'e4 e5 Nc3 c6',
      name: l('…c6: they prepare …d5', '…c6: preparan …d5'),
      you: l(
        'A move spent on …d5 plans, not development. You punish it at once: the centre is free to take.',
        'Una jugada gastada en planes de …d5, no en desarrollo. La castigas de inmediato: el centro está libre.',
      ),
      plan: l(
        'd4! After …exd4 your queen sits in the middle; Bf4 then piles on the backward d6 pawn.',
        '¡d4! Tras …exd4 tu dama se instala en el centro; luego Af4 carga sobre el peón atrasado d6.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Nc6 hits your queen — any retreat keeps you ahead, and their c6 pawn still blocks their own …d5.',
        '…Cc6 ataca a tu dama — cualquier retirada te mantiene por delante, y su peón c6 sigue tapando su propio …d5.',
      ),
      watchArrows: 'b8c6',
      example: {
        moves: 'd4 exd4 Qxd4 d6 Bf4 Nf6 O-O-O',
        caption: l(
          'They trade into a passive wall: your queen is central, Bf4 eyes the weak d6, and you castle long first.',
          'Cambian hacia un muro pasivo: tu dama está central, Af4 mira el débil d6 y te enrocas largo primero.',
        ),
      },
    },
    {
      id: 'd6',
      line: 'e4 e5 Nc3 d6',
      name: l('…d6: the solid wall', '…d6: el muro sólido'),
      you: l(
        'They reinforce e5 and dodge every trap. No knockout exists here — you win by developing better.',
        'Refuerzan e5 y esquivan todas las trampas. Aquí no existe el nocaut — ganas desarrollando mejor.',
      ),
      plan: l(
        'Nf3, Bc4, d3 and castle. Keep f4 in your pocket: with your king safe, the f-file opens on your terms.',
        'Cf3, Ac4, d3 y enroque. Guarda f4 en el bolsillo: con tu rey a salvo, la columna f se abre a tu ritmo.',
      ),
      planArrows: 'g1f3 f1c4 d2d3',
      watch: l(
        "…Bg4: if they pin your Nf3 later, h3 kicks it and opens your rook's file.",
        '…Ag4: si clavan tu Cf3 más adelante, h3 lo expulsa y abre la columna de tu torre.',
      ),
      watchArrows: 'c8g4',
      example: {
        moves: 'Nf3 Nf6 Bc4 Be7 d3 O-O O-O',
        caption: l(
          'No tricks here: develop, castle, and keep f4 ready for when the f-file can actually open.',
          'Aquí no hay trucos: desarrolla, enroca y ten f4 listo para cuando la columna f pueda abrirse de verdad.',
        ),
      },
    },
    {
      id: 'wrong',
      line: 'e4 e5 Nc3 Nf6 f4 Nc6',
      kind: 'trap',
      name: l('…Nc6: the passive decline', '…Cc6: la declinación pasiva'),
      you: l(
        'They decline without fighting: e5 is still loose, and their knight must move again — you take with tempo.',
        'Declinan sin luchar: e5 sigue suelto y su caballo debe moverse otra vez — tomas con tiempo.',
      ),
      plan: l(
        'fxe5! The knight must recapture, and d4 hits it again while you seize the whole centre.',
        '¡fxe5! El caballo debe recapturar, y d4 lo ataca otra vez mientras te apoderas de todo el centro.',
      ),
      planArrows: 'f4e5',
      example: {
        moves: 'fxe5 Nxe5 d4 Nc6 e5',
        caption: l(
          'The knight runs twice and your pawns keep coming: d4, then e5 — space, tempo, a huge centre.',
          'El caballo corre dos veces y tus peones siguen llegando: d4 y luego e5 — espacio, tiempo, un centro enorme.',
        ),
      },
    },
    {
      id: 'main',
      line: 'e4 e5 Nc3 Nf6 f4 d5',
      name: l('…d5: the real fight', '…d5: la lucha de verdad'),
      you: l(
        'Their best: strike the centre before you consolidate, giving the pawn back for activity. You accept the fight.',
        'Su mejor jugada: golpear el centro antes de que lo consolides, devolviendo el peón por actividad. Aceptas la lucha.',
      ),
      plan: l(
        'fxe5! If …Nxe4, Qf3 hits the intruder at once; after …Nxc3, bxc3 — ugly pawns that build your d4 chain.',
        '¡fxe5! Si …Cxe4, Df3 ataca al intruso al instante; tras …Cxc3, bxc3 — peones feos que construyen tu cadena d4.',
      ),
      planArrows: 'f4e5',
      watch: l(
        '…Nxe4 and …Nxc3: they trade before the knight gets trapped — take back with the b-pawn to keep d4 alive.',
        '…Cxe4 y …Cxc3: cambian antes de que el caballo caiga — recaptura con el peón b para mantener vivo d4.',
      ),
      watchArrows: 'f6e4',
      example: {
        moves: 'fxe5 Nxe4 Qf3 Nxc3 bxc3 c5 Qg3 g6 Bb5+',
        caption: l(
          'They trade the intruder out, you rebuild with bxc3, and when …c5 hits the chain, Qg3 switches to g7.',
          'Cambian al intruso, reconstruyes con bxc3 y, cuando …c5 golpea la cadena, Dg3 cambia el objetivo a g7.',
        ),
      },
    },
    {
      id: 'decline',
      line: 'e4 e5 Nc3 Nf6 f4 d6',
      name: l('…d6: the sound decline', '…d6: la declinación correcta'),
      you: l(
        'The correct way to decline: solid, no tricks. You will not knock them out — out-develop them instead.',
        'La forma correcta de declinar: sólida, sin trucos. No los nocautearás — supéralos en desarrollo.',
      ),
      plan: l(
        'Nf3, Bb5, d3 and castle. Then the f-file: your rook owns it once your minor pieces are out.',
        'Cf3, Ab5, d3 y enroque. Luego la columna f: tu torre la domina cuando tus piezas menores estén fuera.',
      ),
      planArrows: 'g1f3 f1b5 d2d3',
      watch: l(
        '…exf4: if they grab later, e5! still kicks the knight — the gambit ideas never fully die.',
        '…exf4: si lo toman más adelante, ¡e5! sigue expulsando al caballo — las ideas del gambito nunca mueren del todo.',
      ),
      watchArrows: 'e5f4',
      example: {
        moves: 'Nf3 Nc6 Bb5 Bd7 O-O',
        caption: l(
          'The sound decline gets no knockout: develop, castle first — the f-file is for after your pieces are out.',
          'La declinación correcta no da nocaut: desarrolla, enroca primero — la columna f es para después de sacar las piezas.',
        ),
      },
    },
    {
      id: 'accepted',
      line: 'e4 e5 Nc3 Nf6 f4 exf4',
      name: l('…exf4: they grab the bait', '…exf4: toman el cebo'),
      you: l(
        'The pawn was never free: taking it loses time and the centre. Your e5 kick sends the knight home.',
        'El peón nunca fue gratis: tomarlo pierde tiempo y centro. Tu patada e5 manda al caballo a casa.',
      ),
      plan: l(
        'e5! Their knight has no forward square. Nf3 stops …Qh4+, then d4 — you build the centre the pawn bought.',
        '¡e5! Su caballo no tiene casilla hacia delante. Cf3 evita …Dh4+, luego d4 — construyes el centro que compró el peón.',
      ),
      planArrows: 'e4e5',
      watch: l(
        '…d6 hits your advanced e5 pawn — d4 supports it and completes the centre.',
        '…d6 ataca tu peón avanzado de e5 — d4 lo sostiene y completa el centro.',
      ),
      watchArrows: 'd7d6',
      example: {
        moves: 'e5 Ng8 Nf3 d6 d4',
        caption: l(
          'The knight has no forward square and trudges home. Nf3 stops the h4-check, then d4 builds the centre.',
          'El caballo no tiene casilla hacia delante y vuelve a casa a rastras. Cf3 evita el jaque de h4, luego d4 construye el centro.',
        ),
      },
    },
  ],
}
