import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-caro-kann',
  root: {
    you: l(
      'You use the Two Knights: quick pieces, central pressure and no slow pawn debate. Their reply decides whether you squeeze or punish greed.',
      'Usas los Dos Caballos: piezas rápidas, presión central y sin lento debate de peones. Su respuesta decide si aprietas o castigas la codicia.',
    ),
    plan: l(
      'You play e4, Nf3 and Nc3. Against …dxe4 recapture actively; against …d4 step aside and undermine; against …Bg4 stay solid.',
      'Juegas e4, Cf3 y Cc3. Contra …dxe4 recaptura con actividad; contra …d4 retírate y mina; contra …Ag4 mantente sólido.',
    ),
    planArrows: 'e2e4 g1f3',
  },
  nodes: [
    {
      id: 'pin',
      line: 'e4 c6 Nf3 d5 Nc3 Bg4',
      name: l('…Bg4: the pin', '…Ag4: la clavada'),
      you: l(
        'They pin your knight and hope …Bxf3 damages your pawns. Do not panic: the bishop has left the queenside early.',
        'Clavan tu caballo y esperan que …Axf3 dañe tus peones. No temas: el alfil dejó pronto el flanco de dama.',
      ),
      plan: l(
        'You play Be2, keeping h3 in reserve. After …e6, d4 and e5 give your knight a strong outpost.',
        'Juegas Ae2 y guardas h3 en reserva. Tras …e6, d4 y e5 dan a tu caballo una gran casilla.',
      ),
      planArrows: 'f1e2',
      watch: l(
        '…Bxf3 is always their threat. Recapture calmly; doubled pawns are less important than your active centre.',
        '…Axf3 es siempre su amenaza. Recaptura tranquilo; los peones doblados importan menos que tu centro activo.',
      ),
    },
    {
      id: 'push',
      line: 'e4 c6 Nf3 d5 Nc3 d4',
      name: l('…d4: the space grab', '…d4: la conquista de espacio'),
      you: l(
        'They chase your knight and grab space, but the pawn becomes a fixed target. Your pieces get clear squares around it.',
        'Ahuyentan tu caballo y ganan espacio, pero el peón queda fijo como objetivo. Tus piezas obtienen casillas claras alrededor.',
      ),
      plan: l(
        'You retreat Ne2, then use c3 to attack the advanced pawn. Recapture with pieces only when the tactic is safe.',
        'Te retiras con Ce2 y usas c3 para atacar el peón avanzado. Recaptura con piezas solo cuando la táctica sea segura.',
      ),
      planArrows: 'c3e2 c2c3',
      watch: l(
        '…c5 supports the pawn. If you release the tension too early, their centre survives without a challenge.',
        '…c5 sostiene al peón. Si sueltas pronto la tensión, su centro sobrevive sin desafío.',
      ),
    },
    {
      id: 'capture',
      line: 'e4 c6 Nf3 d5 Nc3 dxe4',
      name: l('…dxe4: the main capture', '…dxe4: la captura principal'),
      you: l(
        'They take the pawn you offered. Now your knight returns to the centre with tempo and reaches c5, d6 and f6.',
        'Toman el peón que ofreciste. Ahora tu caballo vuelve al centro ganando tiempo y llega a c5, d6 y f6.',
      ),
      plan: l(
        'You recapture Nxe4. Meet …Bf5 with Ng3, then h4 asks the bishop questions before your pieces swarm the centre.',
        'Recapturas Cxe4. Responde a …Af5 con Cg3; luego h4 pregunta al alfil antes de que tus piezas inunden el centro.',
      ),
      planArrows: 'c3e4',
      watch: l(
        'Their next development chooses the line: …Bf5 is solid, …Nd7 careless and …Nf6 invites the e-file tactic.',
        'Su siguiente desarrollo elige la línea: …Af5 es sólido, …Cd7 descuidado y …Cf6 invita a la táctica de la columna e.',
      ),
    },
    {
      id: 'queen-guard',
      line: 'e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 Qd6',
      kind: 'trap',
      name: l('…Qd6: loose defence', '…Dd6: defensa suelta'),
      you: l(
        'They defend the pawn with the queen, but she is exposed and the knight on c6 is pinned. Your pieces can win the pawn back cleanly.',
        'Defienden el peón con la dama, pero ella queda expuesta y el caballo de c6 está clavado. Tus piezas recuperan el peón limpiamente.',
      ),
      plan: l(
        'You play Nexd4. The pinned knight cannot recapture, so the advanced pawn falls and your development lead grows.',
        'Juegas Cexd4. El caballo clavado no puede recapturar, así que el peón avanzado cae y tu ventaja de desarrollo crece.',
      ),
      planArrows: 'e2d4',
      watch: l(
        'Calculate the pin first. If the c6 knight truly defends d4 again, the same capture can lose a piece.',
        'Calcula primero la clavada. Si el caballo de c6 vuelve a defender d4 de verdad, la misma captura puede perder una pieza.',
      ),
    },
    {
      id: 'central-counter',
      line: 'e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 c3 Nc6 cxd4 cxd4 Qa4 e5',
      kind: 'trap',
      name: l('…e5: the loose counter', '…e5: el contragolpe suelto'),
      you: l(
        'They counter in the centre but leave the e5 pawn short of defenders. Your attack can punish the loose pawn and their exposed queen.',
        'Contraatacan en el centro, pero dejan el peón de e5 con poca defensa. Tu ataque puede castigar el peón suelto y su dama expuesta.',
      ),
      plan: l(
        'You capture Nxe5. If they recapture, your queen check or central tactics exploit the exposed king and loose pieces.',
        'Capturas Cxe5. Si recapturan, tu jaque de dama o las tácticas centrales aprovechan el rey expuesto y las piezas sueltas.',
      ),
      planArrows: 'c3e5',
      watch: l(
        'This is a tactic, not a positional plan. Recalculate whenever their knight or queen changes the defenders of e5.',
        'Esto es una táctica, no un plan posicional. Recalcula cuando su caballo o dama cambie los defensores de e5.',
      ),
    },
    {
      id: 'bishop-outside',
      line: 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Bf5',
      name: l('…Bf5: the proud bishop', '…Af5: el alfil orgulloso'),
      you: l(
        'They develop the bishop before locking it in — the Caro’s ideal. Your knight can harass it because every square around it is loose.',
        'Desarrollan el alfil antes de encerrarlo: el ideal del Caro. Tu caballo puede hostigarlo porque todas las casillas alrededor están sueltas.',
      ),
      plan: l(
        'You play Ng3, then h4 and Ne5. Do not chase mindlessly: each pawn move must also gain time on the bishop.',
        'Juegas Cg3, luego h4 y Ce5. No persigas sin sentido: cada peón debe ganar también tiempo sobre el alfil.',
      ),
      planArrows: 'e4g3',
      watch: l(
        '…h6 gives the bishop h7. The bishop looks passive there, but do not donate your kingside without development.',
        '…h6 da h7 al alfil. Parece pasivo ahí, pero no regales tu flanco de rey sin desarrollar.',
      ),
    },
    {
      id: 'nd7-trap',
      line: 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nd7',
      kind: 'trap',
      name: l('…Nd7: the mating trap', '…Cd7: la trampa de mate'),
      you: l(
        'They block their own queen’s defence of d6. If the knight then comes to f6 carelessly, your pieces can end the game at once.',
        'Bloquean la defensa de d6 por su propia dama. Si el caballo llega luego a f6 sin cuidado, tus piezas pueden acabar la partida.',
      ),
      plan: l(
        'You play Qe2. When …Ngf6 blocks the queen completely, Nd6 is mate; otherwise the pressure keeps their king uncomfortable.',
        'Juegas De2. Cuando …Cgf6 bloquea del todo a la dama, Cd6 es mate; si no, la presión mantiene incómodo a su rey.',
      ),
      planArrows: 'd1e2',
      watch: l(
        'The mate works only because e8, d8 and the queen line are blocked. Do not memorize the blow without its conditions.',
        'El mate funciona solo porque e8, d8 y la línea de la dama están bloqueadas. No memorices el golpe sin sus condiciones.',
      ),
    },
    {
      id: 'nf6-pressure',
      line: 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nf6',
      name: l('…Nf6: attack the knight', '…Cf6: atacar el caballo'),
      you: l(
        'They develop and attack your central knight. Trading looks natural, but your queen can use the e-file before their king is safe.',
        'Desarrollan y atacan tu caballo central. Cambiar parece natural, pero tu dama puede usar la columna e antes de que su rey esté seguro.',
      ),
      plan: l(
        'You play Qe2. After …Nxe4 Qxe4, centralize quickly and watch for tactics on e6, d6 and the uncastled king.',
        'Juegas De2. Tras …Cxe4 Dxe4, centraliza rápido y vigila tácticas en e6, d6 y el rey aún sin enrocar.',
      ),
      planArrows: 'd1e2',
      watch: l(
        'Their king is still in the centre. Quiet moves waste the point: develop with threats before the window closes.',
        'Su rey sigue en el centro. Las jugadas quietas desperdician la idea: desarrolla con amenazas antes de que la ventana se cierre.',
      ),
    },
  ],
}
