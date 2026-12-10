import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'pirc',
  root: {
    you: l(
      'You let them take the centre, then attack it. Your flexibility is the point: their pawn structure chooses your counter.',
      'Les dejas tomar el centro y luego lo atacas. Tu flexibilidad es la clave: su estructura elige tu contragolpe.',
    ),
    plan: l(
      'You play …d6, …Nf6, …g6 and …Bg7. Against quiet setups you castle first; against big centres you strike with …e5 or …c5.',
      'Juegas …d6, …Cf6, …g6 y …Ag7. Contra esquemas tranquilos enrocas primero; contra grandes centros golpeas con …e5 o …c5.',
    ),
    planArrows: 'd7d6 g8f6 g7g6 f8g7',
  },
  nodes: [
    {
      id: 'd4',
      line: 'd4',
      name: l('d4: no king’s pawn centre', 'd4: sin centro de peón de rey'),
      you: l(
        'They choose a queen’s pawn game, so the Pirc battle never starts. You keep the same flexible shell and challenge the centre directly.',
        'Eligen una partida de peón de dama, así que la batalla Pirc no empieza. Mantienes la misma coraza flexible y desafías el centro directamente.',
      ),
      plan: l(
        'You play …d6 and then …e5. Without a pawn on e4, your counter comes in the centre rather than against a big pawn chain.',
        'Juegas …d6 y luego …e5. Sin peón en e4, tu contragolpe llega en el centro en vez de contra una gran cadena de peones.',
      ),
      planArrows: 'd7d6',
      watch: l(
        'c4 still takes space. Do not drift: develop and use your central pawn before their pieces coordinate.',
        'c4 aún toma espacio. No divagues: desarrolla y usa tu peón central antes de que sus piezas se coordinen.',
      ),
      watchArrows: 'c2c4',
    },
    {
      id: 'e4',
      line: 'e4',
      name: l('e4: they accept the challenge', 'e4: aceptan el desafío'),
      you: l(
        'They take the centre you offered. Now you stay flexible: every further pawn move they make gives your counterplay a clearer target.',
        'Toman el centro que ofreciste. Ahora sigues flexible: cada peón que avancen da a tu contrajuego un objetivo más claro.',
      ),
      plan: l(
        'You play …d6, then …Nf6 and …g6. Do not attack before d4 and Nc3 show you which Pirc structure they want.',
        'Juegas …d6, luego …Cf6 y …g6. No ataques antes de que d4 y Cc3 te muestren qué estructura Pirc quieren.',
      ),
      planArrows: 'd7d6 g8f6 g7g6',
      watch: l(
        'd4 and Nc3 build the broad centre. That is expected: you invited it so you can undermine it.',
        'd4 y Cc3 construyen el centro amplio. Es lo esperado: lo invitaste para socavarlo.',
      ),
      watchArrows: 'd2d4 b1c3',
    },
    {
      id: 'attack150',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Be3',
      name: l('Be3: the 150 Attack', 'Ae3: el Ataque 150'),
      you: l(
        'They point the bishop toward h6 and prepare Qd2. This is an attacking setup, so you delay castling and keep your king flexible.',
        'Apuntan el alfil hacia h6 y preparan Dd2. Es un esquema de ataque, así que retrasas el enroque y mantienes flexible a tu rey.',
      ),
      plan: l(
        'You play …c6 and …b5. Expand first, finish …Bg7, and only castle when their attacking idea is under control.',
        'Juegas …c6 y …b5. Expande primero, termina …Ag7 y enrócate solo cuando su idea de ataque esté controlada.',
      ),
      planArrows: 'c7c6 f8g7',
      watch: l(
        'Qd2 and Bh6 want to remove your defensive bishop. Do not castle into that exchange without a counter.',
        'Dd2 y Ah6 quieren eliminar a tu alfil defensor. No te enroques dentro de ese cambio sin un contragolpe.',
      ),
      watchArrows: 'd1d2 e3h6',
    },
    {
      id: 'bh6',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bh6',
      kind: 'trap',
      name: l('Bh6: they forget e4', 'Ah6: olvidan e4'),
      you: l(
        'Their attack looks scary, but the bishop move leaves e4 loose. You can win the pawn because nothing meaningful defends it.',
        'Su ataque parece temible, pero la jugada del alfil deja e4 suelto. Puedes ganar el peón porque nada importante lo defiende.',
      ),
      plan: l(
        'You play …b4 first, chasing the knight away, then …Nxe4. Do not grab before their defender has been displaced.',
        'Juegas primero …b4, expulsando al caballo, y luego …Cxe4. No tomes antes de desplazar a su defensor.',
      ),
      planArrows: 'b5b4',
      watch: l(
        'After winning the pawn you are still undeveloped. Finish …Bg7 and castle; do not turn one pawn into a risky adventure.',
        'Tras ganar el peón sigues sin desarrollarte. Termina …Ag7 y enrócate; no conviertas un peón en una aventura arriesgada.',
      ),
    },
    {
      id: 'f3-wall',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 f3',
      name: l('f3: the solid 150 wall', 'f3: el sólido muro 150'),
      you: l(
        'They reinforce e4 instead of rushing. Your pawn grab is gone, but their dark squares and slow development give you time to finish the shell.',
        'Refuerzan e4 en vez de apurarse. Tu captura de peón desaparece, pero sus casillas negras y su desarrollo lento te dan tiempo para la coraza.',
      ),
      plan: l(
        'You finish …Bg7, then castle and choose …e5 or …c5. Do not attack before your king is safe against Qd2 and Be3.',
        'Terminas …Ag7, luego enrócate y elige …e5 o …c5. No ataques antes de que tu rey esté seguro contra Dd2 y Ae3.',
      ),
      planArrows: 'f8g7 e8g8',
      watch: l(
        'Their queen and bishop still point at h6. Keep the defensive bishop unless you can exchange on your terms.',
        'Su dama y su alfil aún apuntan a h6. Conserva al alfil defensor salvo que puedas cambiarlo en tus condiciones.',
      ),
      watchArrows: 'e3h6',
    },
    {
      id: 'slow',
      line: 'e4 d6 d4 Nf6 Nc3 g6 g3',
      also: ['e4 d6 d4 Nf6 Nc3 g6 h3'],
      name: l('g3 or h3: slow restraint', 'g3 o h3: contención lenta'),
      you: l(
        'They spend time restricting you instead of attacking. That gives your fianchetto a free life: you can complete development without fear.',
        'Gastan tiempo restringiéndote en vez de atacar. Eso da vida gratis a tu fianchetto: puedes completar el desarrollo sin miedo.',
      ),
      plan: l(
        'You play …Bg7, castle, then choose …e5. Against their restraint, a normal central strike is stronger than imitation.',
        'Juegas …Ag7, enrócate y luego eliges …e5. Contra su contención, una ruptura central normal es más fuerte que imitarlos.',
      ),
      planArrows: 'f8g7 e8g8',
      watch: l(
        'Slow does not mean harmless. If they later play Nf3 and Be3, your counter still needs preparation.',
        'Lento no significa inofensivo. Si luego juegan Cf3 y Ae3, tu contragolpe sigue necesitando preparación.',
      ),
    },
    {
      id: 'classical',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Nf3',
      name: l('Nf3: the Classical Pirc', 'Cf3: el Pirc clásico'),
      you: l(
        'They develop naturally and guard d4. This is less violent than f4, but solid: you finish the fianchetto and castle before striking.',
        'Se desarrollan con naturalidad y defienden d4. Es menos violento que f4, pero sólido: terminas el fianchetto y enrocaste antes de golpear.',
      ),
      plan: l(
        'You play …Bg7 and castle. Then …Bg4, …Nc6 and …e5 pressure their centre from several directions.',
        'Juegas …Ag7 y enrócate. Luego …Ag4, …Cc6 y …e5 presionan su centro desde varias direcciones.',
      ),
      planArrows: 'f8g7 e8g8 b8c6',
      watch: l(
        'Their setup is quiet because it waits for your mistake. Do not play …e5 before castling into central tension.',
        'Su esquema es tranquilo porque espera tu error. No juegues …e5 antes de enrocarte dentro de la tensión central.',
      ),
    },
    {
      id: 'quiet-classical',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2',
      name: l('Be2: the quiet Classical', 'Ae2: el clásico tranquilo'),
      you: l(
        'They choose safe development and quick castling. You can mirror that safety first, then use your pieces rather than premature pawns.',
        'Eligen desarrollo seguro y enroque rápido. Puedes reflejar primero esa seguridad y luego usar tus piezas en vez de peones prematuros.',
      ),
      plan: l(
        'You castle, then play …Bg4 and …Nc6. If the centre opens, your king is already safe and your pieces are active.',
        'Enrócate y luego juega …Ag4 y …Cc6. Si el centro se abre, tu rey ya está seguro y tus piezas están activas.',
      ),
      planArrows: 'e8g8 c8g4 b8c6',
      watch: l(
        'Be2 leaves d4 dependent on pieces. Pins and pressure matter more here than a direct pawn storm.',
        'Ae2 deja d4 dependiente de las piezas. Las clavadas y la presión importan más aquí que un avance directo de peones.',
      ),
    },
    {
      id: 'classical-be3',
      line: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3',
      name: l('Be3: active Classical development', 'Ae3: desarrollo clásico activo'),
      you: l(
        'They support a future Qd2 while keeping the classical centre. You should not wait: your central strike comes as soon as the king is safe.',
        'Apoyan una futura Dd2 manteniendo el centro clásico. No debes esperar: tu ruptura central llega en cuanto el rey esté seguro.',
      ),
      plan: l(
        'You castle and then play …e5. If they exchange, accept the queenless middlegame: your structure has no weakness.',
        'Enrócate y luego juega …e5. Si cambian, acepta el medio juego sin damas: tu estructura no tiene debilidades.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'dxe5 can simplify. Do not fear the queen trade; their space advantage disappears with it.',
        'dxe5 puede simplificar. No temas el cambio de damas; su ventaja de espacio desaparece con él.',
      ),
      watchArrows: 'd4e5',
    },
    {
      id: 'austrian',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4',
      name: l('f4: the Austrian Attack', 'f4: el Ataque Austriaco'),
      you: l(
        'They grab maximum space and prepare e5. This is the sharpest test: your counter must hit the pawn chain before it becomes permanent.',
        'Toman el máximo espacio y preparan e5. Es la prueba más aguda: tu contragolpe debe golpear la cadena antes de que sea permanente.',
      ),
      plan: l(
        'You play …Bg7 and then …c5. Attack d4 now, before e5 and f5 turn their space into a direct attack.',
        'Juegas …Ag7 y luego …c5. Ataca d4 ahora, antes de que e5 y f5 conviertan su espacio en ataque directo.',
      ),
      planArrows: 'f8g7 c7c5',
      watch: l(
        'e5 is always in the air. If it comes before you are ready, retreat and attack the advanced pawn later.',
        'e5 siempre está en el aire. Si llega antes de que estés listo, retírate y ataca después al peón avanzado.',
      ),
      watchArrows: 'e4e5',
    },
    {
      id: 'austrian-e5',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5',
      name: l('e5: they chase the knight early', 'e5: expulsan pronto al caballo'),
      you: l(
        'They gain space but fix their own pawn as a target. Your knight retreat is not passive: it preserves every piece for the counterattack.',
        'Ganan espacio pero fijan su propio peón como objetivo. La retirada de tu caballo no es pasiva: conserva todas tus piezas para el contraataque.',
      ),
      plan: l(
        'You play …Nfd7, then …c5. Attack the base at d4 and the head at e5; do not exchange pieces just because you retreated.',
        'Juegas …Cfd7 y luego …c5. Ataca la base en d4 y la cabeza en e5; no cambies piezas solo porque te retiraste.',
      ),
      planArrows: 'f6d7',
      watch: l(
        'Nf3 supports the centre. Once it arrives, your …c5 is urgent rather than optional.',
        'Cf3 apoya el centro. Cuando llegue, tu …c5 es urgente, no opcional.',
      ),
      watchArrows: 'g1f3',
    },
    {
      id: 'austrian-nf3',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3',
      name: l('Nf3: the Austrian main line', 'Cf3: la línea principal austriaca'),
      you: l(
        'They support e5 and leave d4 dependent on pieces. Your reply is immediate pressure: …c5 before their attacking machine is complete.',
        'Apoyan e5 y dejan d4 dependiente de las piezas. Tu respuesta es presión inmediata: …c5 antes de que su máquina de ataque esté completa.',
      ),
      plan: l(
        'You play …c5. Their reply decides the tactics: be ready for Bb5+, d5, dxc5 or e5, but never stop attacking the base.',
        'Juegas …c5. Su respuesta decide la táctica: prepárate para Ab5+, d5, dxc5 o e5, pero nunca dejes de atacar la base.',
      ),
      planArrows: 'c7c5',
      watch: l(
        'This is the sharpest part of the Pirc. One automatic move can lose, so calculate their forcing replies first.',
        'Esta es la parte más aguda del Pirc. Una jugada automática puede perder, así que calcula primero sus respuestas forzadas.',
      ),
    },
    {
      id: 'austrian-tension',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+',
      also: [
        'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 d5',
        'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 e5',
      ],
      name: l('Bb5+, d5 or e5: forced replies', 'Ab5+, d5 o e5: respuestas forzadas'),
      you: l(
        'They try to punish your strike by force. Do not panic: develop, castle or retreat according to the exact move, then hit the chain again.',
        'Intentan castigar tu ruptura por la fuerza. Sin pánico: desarrolla, enrócate o retírate según la jugada exacta y vuelve a golpear la cadena.',
      ),
      plan: l(
        'Against Bb5+ you play …Bd7; against d5 you castle and use …b5; against e5 you retreat …Nfd7 and attack d4.',
        'Contra Ab5+ juegas …Ad7; contra d5 enrócate y usa …b5; contra e5 retírate con …Cfd7 y ataca d4.',
      ),
      planArrows: 'c8d7 e8g8 b7b5 f6d7',
      watch: l(
        'These lines are tactical. Do not memorise one reply for all three: the difference between them is the whole game.',
        'Estas líneas son tácticas. No memorices una única respuesta para las tres: la diferencia entre ellas es toda la partida.',
      ),
    },
    {
      id: 'dxc5',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5',
      name: l('dxc5: they release the tension', 'dxc5: sueltan la tensión'),
      you: l(
        'They win a temporary pawn but open lines into their own centre. You attack c5 at once and make them prove the pawn is real.',
        'Ganan un peón temporal pero abren líneas hacia su propio centro. Atacas c5 de inmediato y les obligas a demostrar que el peón es real.',
      ),
      plan: l(
        'You play …Qa5, then …Qxc5. After …Bg4 and …Nc6, your pieces swarm the centre while their extra pawn costs time.',
        'Juegas …Da5 y luego …Dxc5. Tras …Ag4 y …Cc6, tus piezas invaden el centro mientras su peón extra cuesta tiempo.',
      ),
      planArrows: 'd8a5 a5c5 b8c6',
      watch: l(
        'They may exchange your bishop with h3. Know whether the queen or rook recaptures on f3 before you take.',
        'Pueden cambiar tu alfil con h3. Debes saber si la dama o la torre recaptura en f3 antes de tomar.',
      ),
      watchArrows: 'h2h3 g4f3',
    },
    {
      id: 'qxf3',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3 Bxf3 Qxf3',
      kind: 'trap',
      name: l('Qxf3: the queen steps wrong', 'Dxf3: la dama pisa mal'),
      you: l(
        'Their queen recapture looks natural, but it leaves e4 vulnerable once you castle. You can punish the loose centre with a direct pawn hit.',
        'Su recaptura de dama parece natural, pero deja e4 vulnerable cuando te enroques. Puedes castigar el centro suelto con un golpe directo de peón.',
      ),
      plan: l(
        'You castle first, then meet e5 with …dxe5 and win the advanced pawn. Do not rush before your king is safe.',
        'Primero enrócate y luego, ante e5, juegas …dxe5 y ganas el peón avanzado. No te apures antes de que tu rey esté seguro.',
      ),
      planArrows: 'e8g8 d6e5',
      watch: l(
        'This is a tactical resource, not a general rule. If they recapture correctly with the rook, the same pawn grab may fail.',
        'Es un recurso táctico, no una regla general. Si recapturan correctamente con la torre, la misma captura puede fallar.',
      ),
    },
    {
      id: 'rxf3',
      line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3 Bxf3 Rxf3',
      name: l('Rxf3: they recapture carefully', 'Txf3: recapturan con cuidado'),
      you: l(
        'They choose the safer recapture, so the cheap tactic disappears. Your reward is positional: their pieces are passive.',
        'Eligen la recaptura más segura, así que la táctica barata desaparece. Tu recompensa es posicional: sus piezas están pasivas.',
      ),
      plan: l(
        'You castle and complete development. Pressure the centre with pieces; do not force a pawn grab that their rook now prevents.',
        'Enrócate y completa el desarrollo. Presiona el centro con piezas; no fuerces una captura de peón que su torre ahora impide.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'Their centre still has space. The game is not won: use your healthier piece play before they coordinate.',
        'Su centro aún tiene espacio. La partida no está ganada: usa tu juego de piezas más sano antes de que se coordinen.',
      ),
    },
  ],
}
