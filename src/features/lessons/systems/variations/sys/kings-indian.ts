import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'kings-indian',
  root: {
    you: l(
      'You let them build a broad centre, but you never admire it. Your bishop, your pawns and your pieces all prepare to strike it later.',
      'Les dejas construir un centro amplio, pero nunca lo admiras. Tu alfil, tus peones y tus piezas preparan golpearlo después.',
    ),
    plan: l(
      'You play …Nf6, …g6, …Bg7, …d6 and castle. Then choose your break: …e5 against the classical centre, …c5 against the Sämisch.',
      'Juegas …Cf6, …g6, …Ag7, …d6 y enroque. Luego eliges tu ruptura: …e5 contra el centro clásico, …c5 contra el Sämisch.',
    ),
    planArrows: 'g8f6 g7g6 f8g7 d7d6',
  },
  nodes: [
    {
      id: 'london',
      line: 'd4 Nf6 Bf4',
      name: l('Bf4: no big centre', 'Af4: sin gran centro'),
      you: l(
        'They develop the bishop outside the chain and give up the broad e4 centre. You still build the same King’s Indian shell.',
        'Desarrollan el alfil fuera de la cadena y renuncian al amplio centro e4. Tú sigues construyendo la misma coraza india.',
      ),
      plan: l(
        'You play …g6, …Bg7, …d6 and castle. Later …e5 or …c5 questions their quiet centre when your king is safe.',
        'Juegas …g6, …Ag7, …d6 y enroque. Luego …e5 o …c5 cuestiona su centro tranquilo cuando tu rey esté seguro.',
      ),
      planArrows: 'g7g6 f8g7 d7d6',
      watch: l(
        'c3 and Bd3 make their position solid. Do not attack before development; their bishop also watches c7.',
        'c3 y Ad3 hacen sólida su posición. No ataques antes de desarrollarte; su alfil también vigila c7.',
      ),
      watchArrows: 'c2c3 f1d3',
    },
    {
      id: 'c4',
      line: 'd4 Nf6 c4',
      name: l('c4: the real King’s Indian', 'c4: la verdadera India de Rey'),
      you: l(
        'They take queenside space and control d5. You do not fight for the centre with pawns yet: you prepare pressure against it.',
        'Toman espacio en el flanco de dama y controlan d5. Aún no luchas por el centro con peones: preparas presión contra él.',
      ),
      plan: l(
        'You answer …g6 and …Bg7. After …d6 and castling, your pieces decide whether …e5 or …c5 fits their setup.',
        'Respondes …g6 y …Ag7. Tras …d6 y enroque, tus piezas deciden si …e5 o …c5 encaja mejor en su esquema.',
      ),
      planArrows: 'g7g6 f8g7 d7d6',
      watch: l(
        'e4 is coming. Let them build it; the King’s Indian whole point is to strike that centre once it exists.',
        'e4 está por llegar. Déjales construirlo; la idea de la India de Rey es golpear ese centro cuando exista.',
      ),
      watchArrows: 'e2e4',
    },
    {
      id: 'development',
      line: 'd4 Nf6 c4 g6 Nc3',
      also: ['d4 Nf6 c4 g6 Nf3'],
      name: l('Nc3 or Nf3: flexible development', 'Cc3 o Cf3: desarrollo flexible'),
      you: l(
        'They develop without fully committing their central structure. Your bishop still goes to g7 and starts watching the centre.',
        'Se desarrollan sin comprometer del todo su estructura central. Tu alfil sigue yendo a g7 y empieza a vigilar el centro.',
      ),
      plan: l(
        'You play …Bg7, …d6 and castle. Do not hurry …e5 before your king is safe and your knight can support it.',
        'Juegas …Ag7, …d6 y enroque. No te apures con …e5 antes de que tu rey esté seguro y tu caballo pueda apoyarla.',
      ),
      planArrows: 'f8g7 d7d6 e8g8',
      watch: l(
        'e4 gives them space. Space is not yet an attack: finish your shell before challenging it.',
        'e4 les da espacio. El espacio aún no es un ataque: termina tu coraza antes de desafiarlo.',
      ),
      watchArrows: 'e2e4',
    },
    {
      id: 'classical',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3',
      name: l('Nf3: the Classical centre', 'Cf3: el centro clásico'),
      you: l(
        'They build the broad centre with pieces behind it. This is the main battle: you castle first, then hit d4 with …e5.',
        'Construyen el centro amplio con piezas detrás. Esta es la batalla principal: primero enrócate y luego golpea d4 con …e5.',
      ),
      plan: l(
        'You castle, then play …e5 and …Nc6. If d5 closes the centre, prepare …f5 and storm their king.',
        'Enrócate y luego juega …e5 y …Cc6. Si d5 cierra el centro, prepara …f5 y asalta a su rey.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'd5 gains space and chases your knight. After it, do not open the centre for them: your break is …f5.',
        'd5 gana espacio y expulsa a tu caballo. Después, no abras el centro para ellos: tu ruptura es …f5.',
      ),
      watchArrows: 'd4d5',
    },
    {
      id: 'samisch',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3',
      name: l('f3: the Sämisch wall', 'f3: el muro Sämisch'),
      you: l(
        'They reinforce e4 and slow their kingside development. The wall is strong, so you attack its base instead of running into it.',
        'Refuerzan e4 y retrasan su desarrollo de rey. El muro es fuerte, así que atacas su base en vez de chocar contra él.',
      ),
      plan: l(
        'You castle, then strike with …c5. If they close with d5, undermine the chain with …e6 and keep pieces active.',
        'Enrócate y luego golpea con …c5. Si cierran con d5, socava la cadena con …e6 y mantén activas tus piezas.',
      ),
      planArrows: 'e8g8 c7c5 e7e6',
      watch: l(
        'Be3 and Qd2 can start a direct attack. Do not ignore your king: trade pieces when their queen comes near.',
        'Ae3 y Dd2 pueden iniciar un ataque directo. No ignores a tu rey: cambia piezas cuando su dama se acerque.',
      ),
      watchArrows: 'c1e3 d1d2',
    },
    {
      id: 'four-pawns',
      line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4',
      name: l('f4: the Four Pawns Attack', 'f4: el Ataque de los Cuatro Peones'),
      you: l(
        'They take maximum space and threaten e5. For you, the pawn avalanche is loose: every advanced pawn is also a target.',
        'Toman el máximo espacio y amenazan e5. La avalancha de peones está suelta: cada peón avanzado también es un objetivo.',
      ),
      plan: l(
        'You castle first. Then use …Na6 and …e5, or …c5, to strike the base before their centre starts rolling.',
        'Primero enrócate. Luego usa …Ca6 y …e5, o …c5, para golpear la base antes de que su centro empiece a rodar.',
      ),
      planArrows: 'e8g8',
      watch: l(
        'e5 can chase your knight and open lines. Time your central counter before it lands, never after you are cramped.',
        'e5 puede expulsar a tu caballo y abrir líneas. Mide tu contragolpe central antes de que llegue, nunca cuando ya estés ahogado.',
      ),
      watchArrows: 'e4e5',
    },
  ],
}
