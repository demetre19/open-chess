import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-sicilian',
  root: {
    you: l(
      'You answer the Sicilian with c3: a full centre, simple development, and no Open Sicilian theory race.',
      'Respondes a la Siciliana con c3: centro completo, desarrollo simple y sin carrera teórica de la Siciliana Abierta.',
    ),
    plan: l(
      'You play e4 and c3, then build d4. If they trade, cxd4 keeps your centre; if they strike, your pieces gain time.',
      'Juegas e4 y c3, luego construyes d4. Si cambian, cxd4 mantiene tu centro; si golpean, tus piezas ganan tiempo.',
    ),
    planArrows: 'e2e4',
  },
  nodes: [
    {
      id: 'nc6-centre',
      line: 'e4 c5 c3 Nc6',
      name: l('…Nc6: the club reply', '…Cc6: la respuesta de club'),
      you: l(
        'They develop and control d4, but commit no central pawn. Your full centre still arrives if you support it.',
        'Desarrollan y controlan d4, pero no comprometen ningún peón central. Tu centro completo llega si lo apoyas.',
      ),
      plan: l(
        'You play d4. After …cxd4 cxd4, meet …d5 with e5; then Nc3, Nf3 and Nh4 question the loose bishop.',
        'Juegas d4. Tras …cxd4 cxd4, responde a …d5 con e5; luego Cc3, Cf3 y Ch4 cuestionan al alfil suelto.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Bf5 is the piece to question once e5 fixes the centre. Nh4 attacks it; do not let it sit unchallenged.',
        '…Af5 es la pieza a cuestionar cuando e5 fije el centro. Ch4 la ataca; no la dejes tranquila.',
      ),
    },
    {
      id: 'nf6-kick',
      line: 'e4 c5 c3 Nf6',
      name: l('…Nf6: attack the pawn', '…Cf6: atacar el peón'),
      you: l(
        'They attack e4 before your centre exists. The kick e5 gains space and turns their advanced knight into your target.',
        'Atacan e4 antes de que exista tu centro. El golpe e5 gana espacio y convierte su caballo avanzado en tu objetivo.',
      ),
      plan: l(
        'You play e5. After …Nd5, build with d4 and Nf3; Bc4 questions the knight before it can settle.',
        'Juegas e5. Tras …Cd5, construye con d4 y Cf3; Ac4 cuestiona al caballo antes de que se afiance.',
      ),
      planArrows: 'e4e5',
      watch: l(
        '…d5 strikes your advanced pawn. Capturing en passant often keeps your lead, but only after calculating the reply.',
        '…d5 golpea tu peón avanzado. Capturar al paso suele mantener tu ventaja, pero solo tras calcular la respuesta.',
      ),
    },
    {
      id: 'd5-strike',
      line: 'e4 c5 c3 d5',
      name: l('…d5: the main strike', '…d5: el golpe principal'),
      you: l(
        'They strike before your centre exists. After the trade their queen recaptures early and becomes a target for your pieces.',
        'Golpean antes de que exista tu centro. Tras el cambio su dama recaptura pronto y se vuelve objetivo de tus piezas.',
      ),
      plan: l(
        'You capture exd5, then play d4 and Nf3. Develop with tempo: Nc3 will hit the queen on d5.',
        'Capturas exd5 y luego juegas d4 y Cf3. Desarrolla con tiempo: Cc3 golpeará a la dama en d5.',
      ),
      planArrows: 'e4d5',
      watch: l(
        'Their queen looks active on d5, but every attack on her is free development for your pieces.',
        'Su dama parece activa en d5, pero cada ataque contra ella es desarrollo gratis para tus piezas.',
      ),
    },
    {
      id: 'd6-patience',
      line: 'e4 c5 c3 d6',
      name: l('…d6: the patient wall', '…d6: el muro paciente'),
      you: l(
        'They keep the position closed and wait. Their patience hides one trap: the knight grab on e4 can lose to your queen check.',
        'Mantienen cerrada la posición y esperan. Su paciencia oculta una trampa: tomar e4 con el caballo puede perder ante tu jaque de dama.',
      ),
      plan: l(
        'You play d4. After …Nf6, dxc5 opens the centre; if …Nxe4 grabs, Qa4+ wins the knight back.',
        'Juegas d4. Tras …Cf6, dxc5 abre el centro; si …Cxe4 toma, Da4+ recupera el caballo.',
      ),
      planArrows: 'd2d4',
      watch: l(
        'The e4 pawn is bait while the a4–e8 diagonal is open. Count the blocks before letting their knight take it.',
        'El peón de e4 es cebo mientras la diagonal a4–e8 está abierta. Cuenta los bloqueos antes de dejar que su caballo lo tome.',
      ),
    },
    {
      id: 'e6-wall',
      line: 'e4 c5 c3 e6',
      name: l('…e6: the French wall', '…e6: el muro francés'),
      you: l(
        'They build a French wall and prepare …d5. The price is clear: their c8 bishop stays locked behind your chain.',
        'Construyen un muro francés y preparan …d5. El precio es claro: su alfil de c8 queda encerrado tras tu cadena.',
      ),
      plan: l(
        'You play d4. When …d5 arrives, e5 fixes the chain; a3 and b4 squeeze the queenside before they escape.',
        'Juegas d4. Cuando llegue …d5, e5 fija la cadena; a3 y b4 aprietan el flanco de dama antes de que escapen.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Qb6 hits d4 and b2 once the centre closes. Secure the centre first; do not chase the queen.',
        '…Db6 golpea d4 y b2 cuando el centro se cierra. Asegura primero el centro; no persigas a la dama.',
      ),
    },
    {
      id: 'barmen-nc6',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6',
      name: l('…Nc6: pressure on d4', '…Cc6: presión sobre d4'),
      you: l(
        'They develop and hit d4 while their queen sits exposed. Your normal developing moves can attack both weaknesses.',
        'Desarrollan y golpean d4 mientras su dama queda expuesta. Tus desarrollos normales pueden atacar ambas debilidades.',
      ),
      plan: l(
        'You play Nf3 and Be2. If …cxd4, recapture with the c-pawn, then Nc3 chases the queen with tempo.',
        'Juegas Cf3 y Ae2. Si …cxd4, recaptura con el peón c; luego Cc3 expulsa a la dama ganando tiempo.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…Bg4 pins your knight before …cxd4. Stay solid: development and the exposed queen matter more than the pin.',
        '…Ag4 clava tu caballo antes de …cxd4. Mantente sólido: el desarrollo y la dama expuesta importan más que la clavada.',
      ),
    },
    {
      id: 'barmen-e6',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 e6',
      name: l('…e6: the solid wall', '…e6: el muro sólido'),
      you: l(
        'They choose a solid wall and keep the queen less exposed. Your target shifts to the c8 bishop and the space clamp.',
        'Eligen un muro sólido y exponen menos a la dama. Tu objetivo pasa al alfil de c8 y a la pinza de espacio.',
      ),
      plan: l(
        'You play Nf3 and Bd3. If …c4 attacks the bishop, retreat Be2 and keep developing; never rush the queen check.',
        'Juegas Cf3 y Ad3. Si …c4 ataca al alfil, retíralo a e2 y sigue desarrollando; nunca apures el jaque de dama.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…c4 attacks your bishop and fixes the queenside. Qa4+ looks clever, but …b5 turns it into a trap.',
        '…c4 ataca a tu alfil y fija el flanco de dama. Da4+ parece ingenioso, pero …b5 lo convierte en trampa.',
      ),
    },
    {
      id: 'c4-bait',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 e6 Nf3 Nf6 Bd3 c4',
      name: l('…c4: the bishop bait', '…c4: el cebo del alfil'),
      you: l(
        'They gain space and attack your bishop, hoping you grab the check on a4. The active move is bait, not a tempo.',
        'Ganan espacio y atacan tu alfil, esperando que tomes el jaque en a4. La jugada activa es cebo, no un tiempo.',
      ),
      plan: l(
        'You play Be2. Save the bishop, keep your centre intact, and develop Nbd2 before touching the queenside pawns.',
        'Juegas Ae2. Salva el alfil, mantén intacto tu centro y desarrolla Cbd2 antes de tocar los peones de dama.',
      ),
      planArrows: 'd3e2',
      watch: l(
        'Qa4+? meets …b5: the block attacks your queen, and the c4 pawn still eats your bishop next.',
        '¿Da4+? recibe …b5: el bloqueo ataca a tu dama y el peón de c4 aún comerá tu alfil después.',
      ),
    },
    {
      id: 'nxe4-greed',
      line: 'e4 c5 c3 d6 d4 Nf6 dxc5 Nxe4',
      kind: 'trap',
      name: l('…Nxe4: the free-pawn bait', '…Cxe4: el cebo del peón gratis'),
      you: l(
        'They grab the e-pawn, but the knight on e4 and their king share a diagonal. Your check attacks both at once.',
        'Toman el peón e, pero el caballo de e4 y su rey comparten diagonal. Tu jaque ataca ambos a la vez.',
      ),
      plan: l(
        'You play Qa4+. After the forced block, Qxe4 takes the knight and leaves their centre broken.',
        'Juegas Da4+. Tras el bloqueo forzado, Dxe4 toma el caballo y deja roto su centro.',
      ),
      planArrows: 'd1a4',
      watch: l(
        'The trap depends on the open a4–e8 diagonal. If pieces can block while saving the knight, recalculate.',
        'La trampa depende de la diagonal abierta a4–e8. Si las piezas pueden bloquear y salvar el caballo, recalcula.',
      ),
    },
    {
      id: 'queen-bait',
      line: 'e4 c5 Nf3 d6 c3 Nc6 d4 cxd4 cxd4 Bg4 d5 Ne5 Nxe5 Bxd1',
      kind: 'trap',
      name: l('…Bxd1: the queen bait', '…Axd1: el cebo de dama'),
      you: l(
        'They grab your queen on d1, but their king is bare and every reply is checked. Your pieces win the material back.',
        'Toman tu dama en d1, pero su rey está desnudo y cada respuesta es jaque. Tus piezas recuperan el material.',
      ),
      plan: l(
        'You play Bb5+. After …Qd7 Bxd7+ Kd8, Nxf7+ forks king and rook before you recapture on d1.',
        'Juegas Ab5+. Tras …Dd7 Axd7+ Rd8, Cxf7+ da horquilla a rey y torre antes de recapturar en d1.',
      ),
      planArrows: 'f1b5',
      watch: l(
        'This works because every move is a check. If the checking chain breaks, their extra queen will count.',
        'Esto funciona porque cada jugada es jaque. Si la cadena de jaques se rompe, su dama extra contará.',
      ),
    },
    {
      id: 'wandering-knight',
      line: 'e4 c5 c3 Nf6 e5 Nd5 Bc4 Nf4 Qf3 Ng6',
      kind: 'trap',
      name: l('…Ng6: the wandering knight', '…Cg6: el caballo errante'),
      you: l(
        'They move the knight away from f6 while your queen and bishop point at f7. Their king has no escape square left.',
        'Alejan el caballo de f6 mientras tu dama y alfil apuntan a f7. Su rey se queda sin casilla de escape.',
      ),
      plan: l(
        'You play Qxf7 mate. The bishop on c4 guards f7, so their king cannot take your queen.',
        'Juegas Dxf7 mate. El alfil de c4 defiende f7, así que su rey no puede tomar tu dama.',
      ),
      planArrows: 'f3f7',
      watch: l(
        'The blow exists only because the knight left f6. Without that trigger, the same queen move is just a gift.',
        'El golpe existe solo porque el caballo dejó f6. Sin ese detonante, la misma jugada de dama es un regalo.',
      ),
    },
  ],
}
