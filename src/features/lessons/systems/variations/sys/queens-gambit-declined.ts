import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'queens-gambit-declined',
  root: {
    you: l(
      'You defend the QGD as Black: claim d5, absorb cxd5 or meet Nf3 with …Bb4, and free your bishops with …c5 on time.',
      'Defiendes el Gambito de Dama como negras: reclamas d5, absorbes cxd5 o respondes a Cf3 con …Ab4, y liberas tus alfiles con …c5 a tiempo.',
    ),
    plan: l(
      'You play …e6, then choose your break: …exd5 and …c6, …dxc4 before …c5, or …Bb7 only after …b6 and castling.',
      'Juegas …e6 y eliges tu ruptura: …exd5 y …c6, …dxc4 antes de …c5, o …Ab7 solo tras …b6 y el enroque.',
    ),
    planArrows: 'd7d5 e7e6',
  },
  nodes: [
    {
      id: 'exchange',
      line: 'd4 d5 c4 e6 Nc3 Nf6 cxd5',
      name: l('cxd5: Exchange, Carlsbad centre', 'cxd5: Cambio, centro Carlsbad'),
      you: l(
        'Your opponent trades cxd5, giving you c6/d5 against c3/d4. Your centre is solid; theirs is a target to undermine.',
        'Tu rival cambia cxd5 y te deja c6/d5 contra c3/d4. Tu centro es sólido; el suyo, un objetivo a socavar.',
      ),
      plan: l(
        'You recapture …exd5, then …c6 supports d5. Centralise, trade pieces, and meet b4-b5 with …a5, …Bd6, …Bg4.',
        'Recapturas …exd5 y luego …c6 apoya d5. Centraliza, cambia piezas y responde a b4-b5 con …a5, …Ad6, …Ag4.',
      ),
      planArrows: 'e6d5',
      watch: l(
        'Watch the minority attack: Rab1 then b4-b5. Your …a5 gains space before their pawns roll.',
        'Vigila el ataque de minorías: Tab1 y luego b4-b5. Tu …a5 gana espacio antes de que avancen sus peones.',
      ),
      example: {
        moves: 'exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O',
        caption: l(
          'Your book Exchange: …exd5, …c6 first, then …Be7, …Nbd7 and castling — your Carlsbad tabiya.',
          'Tu Cambio de libro: …exd5, …c6 primero, luego …Ae7, …Cbd7 y el enroque: tu tabiya Carlsbad.',
        ),
      },
    },
    {
      id: 'exch-nf3',
      line: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3',
      name: l('Nf3: the quick setup', 'Cf3: preparación rápida'),
      you: l(
        'Your opponent completes the setup quickly with Nf3 instead of the slow Qc2 idea. Simplicity is your friend here.',
        'Tu rival completa rápido la preparación con Cf3 en lugar de la lenta idea Dc2. La sencillez te favorece.',
      ),
      plan: l(
        'You castle …O-O at once, then …Re8 and …Nf8 come next: your Carlsbad pieces regroup while theirs sit.',
        'Enrocas …O-O al instante y luego vienen …Te8 y …Cf8: tus piezas Carlsbad se reagrupan mientras las suyas esperan.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Watch Rab1 and the b4–b5 minority roll. Your …a5 gains space before their pawns start moving.',
        'Vigila Tab1 y el avance de minorías b4–b5. Tu …a5 gana espacio antes de que sus peones se muevan.',
      ),
    },
    {
      id: 'exch-qc2',
      line: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2',
      name: l('Qc2: the slow squeeze', 'Dc2: la presión lenta'),
      you: l(
        'Your opponent plays the slow squeeze: Qc2 aims at h7 and keeps every option. Patience is the whole defence.',
        'Tu rival juega la presión lenta: Dc2 apunta a h7 y conserva todas las opciones. La paciencia es toda la defensa.',
      ),
      plan: l(
        'You castle …O-O, then …Re8 and …Nf8 regroup. After …Rab1 a5 your queenside holds and …Bd6, …Bg4 wait.',
        'Enrocas …O-O y luego reagrupas con …Te8 y …Cf8. Tras …Tab1 a5 tu flanco dama aguanta y esperan …Ad6 y …Ag4.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Watch the minority attack: Rab1 then b4–b5. Your …a5 must come early — space first, tactics later.',
        'Vigila el ataque de minorías: Tab1 y luego b4–b5. Tu …a5 debe llegar pronto: espacio primero, táctica después.',
      ),
    },
    {
      id: 'harrwitz',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bf4',
      name: l('Bf4: Harrwitz, …c5 is free', 'Bf4: Harrwitz, …c5 es libre'),
      you: l(
        'Your opponent waits with Bf4 instead of pinning. Nothing stops your freeing break, unlike the Bg5 lines.',
        'Tu rival espera con Af4 en vez de clavar. Nada detiene tu ruptura liberadora, a diferencia de las líneas con Ag5.',
      ),
      plan: l(
        'You strike …c5 at once, hitting c4 and d4. Develop …Be7 and …Nc6 next, with your centre freed.',
        'Golpeas …c5 al instante, contra c4 y d4. Desarrolla …Ae7 y …Cc6 después, con el centro liberado.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Watch dxc5: you answer …Nc6, developing with tempo, not leaving yourself an isolated pawn.',
        'Vigila dxc5: respondes …Cc6 y desarrollas con tempo, sin dejarte un peón aislado.',
      ),
      example: {
        moves: 'c5 dxc5 Nc6 e3 Be7',
        caption: l(
          'Your Semi-Tarrasch break for free: …c5 at once, …Nc6 develops after dxc5.',
          'Tu ruptura Semi-Tarrasch gratis: …c5 al instante y …Cc6 tras dxc5.',
        ),
      },
    },
    {
      id: 'modern',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Bg5',
      name: l('Bg5: the pin, Tartakower', 'Ag5: la clavada, Tartakower'),
      you: l(
        'Your opponent pins Nf6 with Bg5, hoping …b6 and …Bb7 arrive loose. Your calm development denies cheap tactics.',
        'Tu rival clava Cf6 con Ag5 y espera que …b6 y …Ab7 lleguen flojos. Tu desarrollo tranquilo niega tácticas baratas.',
      ),
      plan: l(
        'You play …Be7 and …O-O, then …h6 asks the bishop. Only develop …b6/…Bb7 after your king is safe.',
        'Juegas …Ae7 y …O-O, luego …h6 pregunta al alfil. Desarrolla …b6/…Ab7 solo con tu rey a salvo.',
      ),
      planArrows: 'f8e7',
      watch: l(
        'Watch the order: …h6 Bh4, then …b6. Rush …Bb7 first and e4! crashes your centre before you castle.',
        'Vigila el orden: …h6 Ah4, luego …b6. Si apresuras …Ab7, ¡e4! derrumba tu centro antes del enroque.',
      ),
      example: {
        moves: 'Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7',
        caption: l(
          'Your Tartakower order: develop and castle first, ask with …h6, then …b6 and …Bb7.',
          'Tu orden Tartakower: desarrolla y enroca primero, pregunta con …h6, luego …b6 y …Ab7.',
        ),
      },
    },
    {
      id: 'vienna',
      line: 'd4 d5 c4 e6 Nc3 Nf6 Nf3',
      name: l('Nf3: Vienna pin …Bb4', 'Cf3: clavada Viena …Ab4'),
      you: l(
        'Your opponent develops Nf3 before Bg5, letting you pin Nc3. Your bishop disrupts their smooth kingside setup.',
        'Tu rival desarrolla Cf3 antes de Ag5 y te deja clavar Cc3. Tu alfil perturba su desarrollo del flanco de rey.',
      ),
      plan: l(
        'You play …Bb4, meet Qa4+ with …Nc6, and take …dxc4 before …c5 — never leaving your d5 pawn isolated.',
        'Juegas …Ab4, respondes a Da4+ con …Cc6 y tomas …dxc4 antes de …c5, sin dejar aislado tu peón de d5.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'Watch Qa4+: you block …Nc6. After Bg5 …dxc4 e4, your queenside space is the prize, not an isolated pawn.',
        'Vigila Da4+: bloqueas con …Cc6. Tras Ag5 …dxc4 e4, tu premio es el espacio de dama, no un peón aislado.',
      ),
      example: {
        moves: 'Bb4 Qa4+ Nc6 Bg5 dxc4 e4 Bd7 Qc2 h6',
        caption: l(
          'Your book Vienna: …Bb4 pin, …Nc6 block, …dxc4 before …c5, then …Bd7 and …h6.',
          'Tu Viena de libro: clavada …Ab4, bloqueo …Cc6, …dxc4 antes de …c5, luego …Ad7 y …h6.',
        ),
      },
    },
    {
      id: 'trap-bf5',
      kind: 'trap',
      line: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Nf3 Bf5 Bxf6 Bxf6 Qb3',
      name: l('…Bf5? rushed — Qb3!', '…Af5? apresurado: ¡Db3!'),
      you: l(
        'Your rushed …Bf5 before …c6 let Qb3 hit both b7 and d5. Your bishop came out before its support existed.',
        'Tu …Af5 apresurado, antes de …c6, dejó que Db3 atacara b7 y d5. Tu alfil salió antes de tener apoyo.',
      ),
      plan: l(
        'You play …c6 now to support d5, and after Qxb7 you answer …Qb6, recovering material along the file.',
        'Juegas …c6 ahora para apoyar d5, y tras Dxb7 respondes …Db6 y recuperas material en la columna.',
      ),
      planArrows: 'c7c6',
      watch: l(
        'Watch Qb3 hitting b7 and d5 together. One defender for both squares is never enough — support first.',
        'Vigila Db3 atacando b7 y d5 a la vez. Un solo defensor para ambas casillas nunca basta: apoya primero.',
      ),
      example: {
        moves: 'c6 Qxb7 Qb6 Qxb6 axb6',
        caption: l(
          'Your damage control: …c6 supports d5, and …Qb6 wins the queen exchange back.',
          'Control de daños: …c6 apoya d5 y …Db6 recupera el cambio de damas.',
        ),
      },
    },
    {
      id: 'trap-bb7',
      kind: 'trap',
      line: 'd4 d5 c4 e6 Nc3 b6 Nf3 Bb7 cxd5 exd5 e4',
      name: l('…Bb7? premature — e4!', '…Ab7? prematuro: ¡e4!'),
      you: l(
        'Your rushed …b6/…Bb7 before …Be7 and castling lets e4! open the centre against f7, your bishop shut out.',
        'Tu …b6/…Ab7 apresurado, antes de …Ae7 y el enroque, permite ¡e4! y abre el centro contra f7, con tu alfil encerrado.',
      ),
      plan: l(
        'You take …dxe4 now — declining loses the centre — then …Bd6 and …Kf8 ride out the tactics as best you can.',
        'Tomas …dxe4 ahora —declinar pierde el centro— y luego …Ad6 y …Rf8 aguantan las tácticas como puedes.',
      ),
      planArrows: 'd5e4',
      watch: l(
        'Watch Qg4 and Bc4 hitting f7. Your king never castled, so every open file hurts you more.',
        'Vigila Dg4 y Ac4 contra f7. Tu rey nunca enrocó, así que cada columna abierta te duele más.',
      ),
      example: {
        moves: 'dxe4 Ne5 Bd6 Qg4 Kf8',
        caption: l(
          'Your forced defence after e4!: …dxe4, …Bd6 meets Ne5, and …Kf8 steps off the centre files.',
          'Tu defensa forzada tras ¡e4!: …dxe4, …Ad6 recibe Ce5 y …Rf8 abandona las columnas centrales.',
        ),
      },
    },
  ],
}
