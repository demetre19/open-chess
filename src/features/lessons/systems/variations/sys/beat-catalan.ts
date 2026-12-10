import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-catalan',
  root: {
    you: l(
      'You face the Catalan as Black: accept c4, return it on your terms, then fight the g2 bishop and the d4 pawn.',
      'Te enfrentas a la Catalana con negras: acepta c4, devuélvelo en tus términos y luego combate el alfil de g2 y el peón d4.',
    ),
    plan: l(
      'You play …Nf6, …e6, …d5 and …dxc4, then develop with …Be7 and …O-O before choosing …Bc6 or …c5.',
      'Juegas …Cf6, …e6, …d5 y …dxc4; luego desarrollas con …Ae7 y …O-O antes de elegir …Ac6 o …c5.',
    ),
    planArrows: 'g8f6 d7d5 c7c5',
  },
  nodes: [
    {
      id: 'nf3-first',
      line: 'd4 Nf6 Nf3',
      name: l('Nf3: development first', 'Cf3: desarrollo primero'),
      you: l(
        'They develop before offering c4. Your centre is unchallenged, so you can claim d5 and reach the Catalan on your terms.',
        'Desarrollan antes de ofrecer c4. Tu centro no está presionado, así que puedes ocupar d5 y llegar a la Catalana en tus términos.',
      ),
      plan: l(
        'You play …d5, then …e6, …Be7 and …O-O. When c4 arrives, your …dxc4 accepts the pawn only after your king is safe.',
        'Juegas …d5, luego …e6, …Ae7 y …O-O. Cuando llegue c4, tu …dxc4 acepta el peón solo después de poner a salvo a tu rey.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Their move order can transpose everywhere. Watch when c4 appears: your reply is still …dxc4, not passive defence.',
        'Su orden de jugadas puede transponer a todas partes. Observa cuándo aparece c4: tu respuesta sigue siendo …dxc4, no una defensa pasiva.',
      ),
    },
    {
      id: 'c4-offer',
      line: 'd4 Nf6 c4',
      name: l('c4: the Catalan offer', 'c4: la oferta catalana'),
      you: l(
        'They offer the c4 pawn as a positional test. Your answer opens the bishop and keeps the centre flexible before accepting it.',
        'Ofrecen el peón c4 como prueba posicional. Tu respuesta abre el alfil y mantiene flexible el centro antes de aceptarlo.',
      ),
      plan: l(
        'You play …e6, then …d5 and …dxc4. Your bishop comes to e7, your king castles, and the long diagonal becomes your target.',
        'Juegas …e6, luego …d5 y …dxc4. Tu alfil va a e7, tu rey se enroca y la gran diagonal se convierte en tu objetivo.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'They may choose Nf3 or g3 next. Both roads aim at d5, so do not delay your central claim.',
        'Pueden elegir Cf3 o g3 a continuación. Ambos caminos apuntan a d5, así que no retrases tu reclamación central.',
      ),
    },
    {
      id: 'qc2-patient',
      line: 'd4 Nf6 Nf3 d5 g3 e6 Bg2 Be7 O-O O-O c4 dxc4 Qc2',
      name: l('Qc2: patient recovery', 'Dc2: recuperación paciente'),
      you: l(
        'They prepare a4 and Qxc4 without rushing. Your pawn cannot remain safe, so you use it to gain time and space.',
        'Preparan a4 y Dxc4 sin prisa. Tu peón no puede quedarse seguro, así que lo usas para ganar tiempo y espacio.',
      ),
      plan: l(
        'You play …a6, then meet a4 with …Bd7. After Qxc4 your …Bc6 challenges the bishop and prepares the freeing …c5 break.',
        'Juegas …a6 y respondes a a4 con …Ad7. Tras Dxc4, tu …Ac6 desafía al alfil y prepara la ruptura liberadora …c5.',
      ),
      planArrows: 'a7a6',
      watch: l(
        'Their a4 undermines …b5 before it starts. Your pawn is a loan: return it only when your pieces gain activity.',
        'Su a4 socava …b5 antes de que empiece. Tu peón es un préstamo: devuélvelo solo cuando tus piezas ganen actividad.',
      ),
    },
    {
      id: 'ne5-jump',
      line: 'd4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Be7 O-O O-O Ne5',
      name: l('Ne5: the central jump', 'Ce5: el salto central'),
      you: l(
        'They jump into e5 and eye c6 before your queenside develops. Your challenge must be immediate, or the knight dominates.',
        'Saltan a e5 y apuntan a c6 antes de que tu flanco de dama se desarrolle. Tu desafío debe ser inmediato o el caballo dominará.',
      ),
      plan: l(
        'You play …Nc6. After Nxc6 bxc6 and Bxc6, your rook comes to b8 with open-file pressure against b2.',
        'Juegas …Cc6. Tras Cxc6 bxc6 y Axc6, tu torre llega a b8 con presión en la columna abierta contra b2.',
      ),
      planArrows: 'b8c6',
      watch: l(
        'Their pawn-grab opens your b-file. Do not turn pressure into greed with an early …Rxb2.',
        'Su captura de peón abre tu columna b. No conviertas la presión en codicia con un …Txb2 prematuro.',
      ),
    },
    {
      id: 'qa4-recapture',
      line: 'd4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Be7 O-O O-O Qa4',
      name: l('Qa4: the queen recapture', 'Da4: la recaptura de dama'),
      you: l(
        'They attack c4 with the queen and speed up its recovery. Your tempo matters more than the pawn: prepare to kick the queen.',
        'Atacan c4 con la dama y aceleran su recuperación. Tu tiempo importa más que el peón: prepara expulsar a la dama.',
      ),
      plan: l(
        'You play …a6. After Qxc4, your …b5 gains space with tempo and …Bb7 takes over the long diagonal.',
        'Juegas …a6. Tras Dxc4, tu …b5 gana espacio con tiempo y …Ab7 se apodera de la gran diagonal.',
      ),
      planArrows: 'a7a6',
      watch: l(
        'The queen sits exposed on c4. Do not cling to your extra pawn; spend your moves gaining time and activity.',
        'La dama queda expuesta en c4. No te aferres a tu peón extra; usa tus jugadas para ganar tiempo y actividad.',
      ),
    },
    {
      id: 'a4-restraint',
      line: 'd4 Nf6 c4 e6 Nf3 d5 g3 dxc4 Bg2 Be7 O-O O-O a4',
      name: l('a4: the restraint move', 'a4: la jugada de contención'),
      you: l(
        'They spend a move stopping …b5 and leave holes behind. Your answer changes target: strike d4 before their space settles.',
        'Gastan un tiempo impidiendo …b5 y dejan huecos atrás. Tu respuesta cambia de objetivo: golpea d4 antes de que su espacio se asiente.',
      ),
      plan: l(
        'You play …c5. After dxc5, your bishop recaptures actively on c5 and pressure against d4 replaces the queenside expansion.',
        'Juegas …c5. Tras dxc5, tu alfil recaptura activamente en c5 y la presión contra d4 sustituye a la expansión en el flanco de dama.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'Their a4 pawn weakens b4 and b3. Your pieces can use those squares later, but only if the centre opens first.',
        'Su peón a4 debilita b4 y b3. Tus piezas pueden usar esas casillas después, pero solo si el centro se abre primero.',
      ),
    },
    {
      id: 'nf3-main',
      line: 'd4 Nf6 c4 e6 Nf3',
      name: l('Nf3: the main move order', 'Cf3: el orden principal'),
      you: l(
        'They develop before fianchettoing and leave the long diagonal unopened for one move. Your central claim can be direct.',
        'Desarrollan antes del fianchetto y dejan la gran diagonal sin abrir durante una jugada. Tu reclamación central puede ser directa.',
      ),
      plan: l(
        'You play …d5. After g3, your …dxc4 accepts the offer and forces their pieces to spend time recovering the pawn.',
        'Juegas …d5. Tras g3, tu …dxc4 acepta la oferta y obliga a sus piezas a gastar tiempo recuperando el peón.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Their knight on f3 supports e5 and controls d4. Your later …c5 break matters more than keeping the extra pawn.',
        'Su caballo en f3 apoya e5 y controla d4. Tu ruptura posterior …c5 importa más que conservar el peón extra.',
      ),
    },
    {
      id: 'g3-early',
      line: 'd4 Nf6 c4 e6 g3',
      name: l('g3: the fast fianchetto', 'g3: el fianchetto rápido'),
      you: l(
        'They fianchetto before developing the knight, so the g2 bishop appears quickly. Your centre must become concrete at once.',
        'Hacen el fianchetto antes de desarrollar el caballo, así que el alfil de g2 aparece rápido. Tu centro debe hacerse concreto de inmediato.',
      ),
      plan: l(
        'You play …d5, then answer Bg2 with …dxc4. Your bishop uses d7–c6–d5 to challenge the long diagonal.',
        'Juegas …d5 y respondes a Ag2 con …dxc4. Tu alfil usa d7–c6–d5 para desafiar la gran diagonal.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Their Qa4+ recovers c4 with tempo. Your calm …Bd7 blocks it and starts the bishop trade you want.',
        'Su Da4+ recupera c4 ganando tiempo. Tu tranquila …Ad7 lo bloquea e inicia el cambio de alfiles que deseas.',
      ),
    },
  ],
}
