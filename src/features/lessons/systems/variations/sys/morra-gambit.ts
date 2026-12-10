import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'morra-gambit',
  root: {
    you: l(
      'You offer a pawn, not a cheap trick: every piece comes out fast, and the c- and d-files become your attacking roads.',
      'Ofreces un peón, no un truco barato: cada pieza sale rápido y las columnas c y d se vuelven tus rutas de ataque.',
    ),
    plan: l(
      'You play e4, d4 and c3, then Nxc3, Nf3, Bc4 and castle. Hit d6, time e5 well and keep their king in the centre.',
      'Juegas e4, d4 y c3, luego Cxc3, Cf3, Ac4 y enroque. Golpea d6, sincroniza e5 y mantén su rey en el centro.',
    ),
    planArrows: 'e2e4',
  },
  nodes: [
    {
      id: 'central-counter',
      line: 'e4 c5 d4 cxd4 c3 d5',
      name: l('…d5: the central counter', '…d5: el contragolpe central'),
      you: l(
        'They challenge your centre before taking the pawn. Your gambit becomes an Alapin where their queen is the target.',
        'Desafían tu centro antes de tomar el peón. Tu gambito se vuelve una Alapin donde su dama es el objetivo.',
      ),
      plan: l(
        'You take on d5, recapture on d4 and develop Nc3 with tempo. Their early queen moves hand you the initiative.',
        'Tomas en d5, recapturas en d4 y desarrollas Cc3 con tempo. Sus jugadas tempranas de dama te dan la iniciativa.',
      ),
      planArrows: 'e4d5',
      watch: l(
        '…Qxd5 leaves the queen exposed. Do not cling to c3; the tempo on their queen is your compensation.',
        '…Dxd5 deja expuesta a la dama. No te aferres a c3; el tiempo sobre su dama es tu compensación.',
      ),
    },
    {
      id: 'compact-decline',
      line: 'e4 c5 d4 cxd4 c3 d6',
      name: l('…d6: the compact decline', '…d6: el rechazo compacto'),
      you: l(
        'They keep a compact centre and refuse your open files. Your reward is a stable space edge with no sacrifice to justify.',
        'Mantienen un centro compacto y rechazan tus columnas abiertas. Tu premio es espacio estable sin sacrificio que justificar.',
      ),
      plan: l(
        'You recapture cxd4, then develop Nc3 and Nf3. Protect e4 before castling so their …Nxe4 trick never works.',
        'Recapturas cxd4 y desarrollas Cc3 y Cf3. Protege e4 antes de enrocar para que su truco …Cxe4 nunca funcione.',
      ),
      planArrows: 'c3d4',
      watch: l(
        '…Nf6, …g6 and …Bg7 build a solid shell. Your e4 pawn is the loose point they will probe first.',
        '…Cf6, …g6 y …Ag7 construyen una coraza sólida. Tu peón e4 es el punto flojo que probarán primero.',
      ),
    },
    {
      id: 'accepted',
      line: 'e4 c5 d4 cxd4 c3 dxc3',
      name: l('…dxc3: the gambit accepted', '…dxc3: el gambito aceptado'),
      you: l(
        'They win a pawn but spend time on a flank capture. Your pieces wake up first and the open files are your roads.',
        'Ganan un peón, pero gastan tiempo en una captura lateral. Tus piezas despiertan antes y las columnas son tus rutas.',
      ),
      plan: l(
        'You recapture Nxc3, then Nf3, Bc4 and castle. Pressure d6 and f7 before their extra pawn can matter.',
        'Recapturas Cxc3, luego Cf3, Ac4 y enroque. Presiona d6 y f7 antes de que su peón extra importe.',
      ),
      planArrows: 'b1c3',
      watch: l(
        'Their next choice names the defence: …Nc6 is classical, …e6 can be Chicago and …a6 waits for your setup.',
        'Su próxima elección nombra la defensa: …Cc6 es clásica, …e6 puede ser Chicago y …a6 espera tu estructura.',
      ),
    },
    {
      id: 'classical-nc6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6',
      name: l('…Nc6: the classical defence', '…Cc6: la defensa clásica'),
      you: l(
        'They develop and guard e5, the soundest way to keep the pawn. Your knights gain central squares while they are still slow.',
        'Desarrollan y cubren e5, la forma más sana de guardar el peón. Tus caballos ganan casillas centrales mientras van lentos.',
      ),
      plan: l(
        'You play Nf3, then Bc4. Watch whether …d6 or …e6 comes first; each order asks for a different timing of e5.',
        'Juegas Cf3 y luego Ac4. Observa si llega primero …d6 o …e6; cada orden pide otra sincronización de e5.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…d6 builds the classical wall, while …e6 points toward the Siberian. Do not autopilot your queen too early.',
        '…d6 levanta la muralla clásica y …e6 apunta al Siberiano. No muevas tu dama en automático demasiado pronto.',
      ),
    },
    {
      id: 'waiting-a6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 a6',
      name: l('…a6: the waiting shell', '…a6: la coraza de espera'),
      you: l(
        'They spend a move restraining b5 before developing. Your bishop can occupy c4 at once, but their …b5 may follow with tempo.',
        'Gastan un tiempo restringiendo b5 antes de desarrollar. Tu alfil puede ocupar c4, pero …b5 puede seguir con tempo.',
      ),
      plan: l(
        'You play Bc4 and keep developing. If …b5 attacks it, use the exposed f7 square rather than retreating passively.',
        'Juegas Ac4 y sigues desarrollando. Si …b5 lo ataca, usa la casilla expuesta f7 en vez de retirarte pasivamente.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…b5 chases your bishop while their king is still central. The queen-corner tactic begins when f7 is soft.',
        '…b5 expulsa a tu alfil con su rey aún central. La táctica de la dama en la esquina empieza cuando f7 está tierno.',
      ),
    },
    {
      id: 'chicago-e6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6',
      name: l('…e6: the Chicago move order', '…e6: el orden del Chicago'),
      you: l(
        'They blunt your coming bishop and keep both knights at home. Your speed matters more than recovering the pawn.',
        'Frenan a tu futuro alfil y conservan ambos caballos en casa. Tu velocidad importa más que recuperar el peón.',
      ),
      plan: l(
        'You play Bc4, Nf3 and castle quickly. If …a6 and …b5 expand, keep the bishop active on the a2–g8 diagonal.',
        'Juegas Ac4, Cf3 y enrocas rápido. Si …a6 y …b5 expanden, mantén activo al alfil en la diagonal a2–g8.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…a6, …b5 and …Ra7–d7 build the Chicago shield. Prepare Na4 before their rook neutralises d6.',
        '…a6, …b5 y …Ta7–d7 construyen el escudo Chicago. Prepara Ca4 antes de que su torre neutralice d6.',
      ),
    },
    {
      id: 'first-wall',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6',
      name: l('…d6: the first wall', '…d6: la primera muralla'),
      you: l(
        'They fix a pawn on d6, solid but now visible on your future d-file. Your bishop already has a permanent target.',
        'Fijan un peón en d6, sólido pero visible en tu futura columna d. Tu alfil ya tiene un objetivo permanente.',
      ),
      plan: l(
        'You play Bc4. Next castle, use Qe2 and Rd1, and remember e5 only when their knight has arrived on f6.',
        'Juegas Ac4. Luego enroca, usa De2 y Td1, y recuerda e5 solo cuando su caballo haya llegado a f6.',
      ),
      planArrows: 'f1c4',
      watch: l(
        'Their next move chooses the shape: …e6 is classical, …Nf6 is greedy and …a6 asks whether your timing is exact.',
        'Su próxima jugada elige la forma: …e6 es clásica, …Cf6 es codiciosa y …a6 pregunta si tu sincronización es exacta.',
      ),
    },
    {
      id: 'siberian-e6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6',
      name: l('…e6: the Siberian setup', '…e6: la estructura Siberiana'),
      you: l(
        'They blunt your bishop while keeping …Nf6 and …Qc7 ready. Your development is normal until their queen announces the trap.',
        'Frenan tu alfil mientras preparan …Cf6 y …Dc7. Tu desarrollo es normal hasta que su dama anuncia la trampa.',
      ),
      plan: l(
        'You play Bc4, castle and meet …Qc7 with Nb5 before Qe2. Then e5 gains force while their king is central.',
        'Juegas Ac4, enrocas y respondes a …Dc7 con Cb5 antes que De2. Luego e5 gana fuerza con su rey central.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…Qc7 is the signal: they want …Ng4 and …Nd4 tactics. Never answer it with automatic Qe2.',
        '…Dc7 es la señal: quieren tácticas con …Cg4 y …Cd4. Nunca respondas con la automática De2.',
      ),
    },
    {
      id: 'early-nf6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6',
      name: l('…Nf6: the early knight', '…Cf6: el caballo temprano'),
      kind: 'trap',
      you: l(
        'They put the knight on f6 before preparing with …a6 or …e6. Your e5 break now comes with tempo.',
        'Ponen el caballo en f6 antes de prepararse con …a6 o …e6. Tu ruptura e5 llega ahora con tempo.',
      ),
      plan: l(
        'You play e5 at once. If they grab the piece back, Bxf7+ drags the king forward and Qxd8 harvests the queen.',
        'Juegas e5 de inmediato. Si recuperan la pieza, Axf7+ arrastra al rey y Dxd8 cosecha la dama.',
      ),
      planArrows: 'e4e5',
      watch: l(
        'The tactic needs exact calculation. If they simply retreat, your space and development already repay the pawn.',
        'La táctica exige cálculo exacto. Si solo retroceden, tu espacio y desarrollo ya compensan el peón.',
      ),
    },
    {
      id: 'premature-a6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6',
      name: l('…a6: timing before development', '…a6: sincronización antes de desarrollar'),
      you: l(
        'They prepare queenside expansion but leave f6 empty. Your e5 break hits no knight yet, so timing becomes the lesson.',
        'Preparan la expansión lateral, pero dejan f6 vacía. Tu ruptura e5 no ataca aún a ningún caballo: la clave es el momento.',
      ),
      plan: l(
        'You castle and finish development first. Save e5 for …Nf6, when it gains time instead of becoming a fixed target.',
        'Enrocas y completas primero el desarrollo. Guarda e5 para …Cf6, cuando gana tiempo en vez de volverse objetivo fijo.',
      ),
      planArrows: 'e1g1',
      watch: l(
        'If you rush e5, …e6 blocks it with no target or support. That is the reverse trap your move order must avoid.',
        'Si apuras e5, …e6 lo bloquea sin objetivo ni apoyo. Esa es la trampa inversa que tu orden debe evitar.',
      ),
    },
    {
      id: 'classical-e6',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6',
      name: l('…e6: the classical shell', '…e6: la coraza clásica'),
      you: l(
        'They block your bishop and accept a passive light bishop. Your setup becomes simple: castle, connect rooks and press d6.',
        'Bloquean tu alfil y aceptan un alfil claro pasivo. Tu esquema es simple: enroca, conecta torres y presiona d6.',
      ),
      plan: l(
        'You castle, then play Qe2, Rd1 and Be3. When …e5 stops your break, pile up on d6 and use the d5 hole.',
        'Enrocas, luego juegas De2, Td1 y Ae3. Cuando …e5 frene tu ruptura, acumula sobre d6 y usa el hueco d5.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…Nf6 attacks e4 and …Be7 finishes their wall. Fast development matters because their king is about to castle.',
        '…Cf6 ataca e4 y …Ae7 completa su muralla. El desarrollo rápido importa porque su rey está por enrocar.',
      ),
    },
    {
      id: 'chicago-be7',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Be7',
      name: l('…Be7: the delayed castle', '…Ae7: el enroque demorado'),
      you: l(
        'They develop the bishop but often keep the king in the centre. Your rook must claim d1 before the Chicago shield closes.',
        'Desarrollan el alfil, pero suelen mantener al rey en el centro. Tu torre debe ocupar d1 antes de que se cierre el escudo.',
      ),
      plan: l(
        'You play Rd1, then Be3. If …Ra7–d7 covers d6, switch to Na4 and question the loose queenside chain.',
        'Juegas Td1 y luego Ae3. Si …Ta7–d7 cubre d6, cambia a Ca4 e interroga la cadena floja de dama.',
      ),
      planArrows: 'f1d1',
      watch: l(
        '…Ra7–d7 is their defensive machine. Passive pressure fails once the rook reaches d7, so prepare the queenside break.',
        '…Ta7–d7 es su máquina defensiva. La presión pasiva falla cuando la torre llega a d7: prepara la ruptura lateral.',
      ),
    },
    {
      id: 'rook-first-chicago',
      line: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 b5 Bb3 d6 O-O Nc6 Qe2 Ra7',
      name: l('…Ra7: the rook-first Chicago', '…Ta7: el Chicago con torre primero'),
      you: l(
        'You spot their rook lift starting before development finishes. Their king is stuck, and the a6-b5 chain is already loose.',
        'Ves que su torre empieza a subir antes de completar el desarrollo. Su rey está atascado y la cadena a6-b5 ya está floja.',
      ),
      plan: l(
        'You play Be3 and centralise. Be ready for Na4 or Nb5 sacrifices that open the a4–e8 diagonal before castling.',
        'Juegas Ae3 y centralizas. Prepárate para sacrificios Ca4 o Cb5 que abren la diagonal a4–e8 antes del enroque.',
      ),
      planArrows: 'c1e3',
      watch: l(
        '…Rd7 and …Bb7 complete the shield. Once they consolidate, your pawn deficit matters more than your pressure.',
        '…Td7 y …Ab7 completan el escudo. Cuando se consoliden, tu peón de menos pesará más que tu presión.',
      ),
    },
  ],
}
