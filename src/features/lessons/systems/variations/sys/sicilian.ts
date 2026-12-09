import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'sicilian',
  root: {
    you: l(
      'You meet e4 with …c5: a side pawn hits d4. If it trades for their d-pawn, you keep two centre pawns and a half-open c-file.',
      'Respondes a e4 con …c5: un peón lateral ataca d4. Si se cambia por su peón d, conservas dos peones centrales y la columna c semiabierta.',
    ),
    plan: l(
      'Open lines: …d6, …cxd4, …Nf6, …a6, then …e5. Side lines: hit the centre with …d5, or build your …g6 wall.',
      'Líneas abiertas: …d6, …cxd4, …Cf6, …a6 y luego …e5. Líneas laterales: golpea el centro con …d5 o levanta tu muro con …g6.',
    ),
    planArrows: 'c7c5 d7d6',
  },
  nodes: [
    {
      id: 'closed',
      line: 'e4 c5 Nc3',
      name: l('Nc3: they close the Sicilian', 'Cc3: cierran la Siciliana'),
      you: l(
        'They skip d4, so no c-file opens for you yet. Nobody is rushing you: your pieces fight for d4 first.',
        'Evitan d4, así que tu columna c aún no se abre. Nadie te apura: tus piezas luchan primero por d4.',
      ),
      plan: l(
        '…Nc6, …g6, …Bg7 and …d6: your bishop rakes the long diagonal. Then …e6 and …Nge7, or …Rb8 and …b5.',
        '…Cc6, …g6, …Ag7 y …d6: tu alfil barre la gran diagonal. Luego …e6 y …Cge7, o …Tb8 y …b5.',
      ),
      planArrows: 'b8c6 g7g6',
      watch: l(
        'f4 and f5: they storm your king. Keep …e6 ready so f5 never comes for free.',
        'f4 y f5: lanzan los peones contra tu rey. Ten …e6 listo para que f5 nunca salga gratis.',
      ),
      watchArrows: 'f2f4',
      example: {
        moves: 'Nc6 g3 g6 Bg2 Bg7 d3 d6',
        caption: l(
          'Your mirror setup: knight on c6, bishop on g7, pawn on d6. Your long bishop already presses d4 and their c3 knight.',
          'Tu estructura espejo: caballo en c6, alfil en g7, peón en d6. Tu alfil largo ya presiona d4 y su caballo de c3.',
        ),
      },
    },
    {
      id: 'nf3',
      line: 'e4 c5 Nf3',
      name: l('Nf3: the main road', 'Cf3: el camino principal'),
      you: l(
        'Their knight backs d4, so the open centre is coming. You guard e5 and keep every option open.',
        'Su caballo respalda d4, así que el centro abierto se acerca. Tú cubres e5 y mantienes todas las opciones.',
      ),
      plan: l(
        '…d6 now. If d4 comes, you take with …cxd4, then …Nf6 hits e4 and …a6 gives you the Najdorf.',
        '…d6 ya. Si llega d4, tomas con …cxd4, luego …Cf6 ataca e4 y …a6 te da la Najdorf.',
      ),
      planArrows: 'd7d6',
      watch: l(
        'Bb5+: a check to trade bishops and avoid your main lines. Block it with …Bd7.',
        'Ab5+: un jaque para cambiar alfiles y evitar tus líneas principales. Tápalo con …Ad7.',
      ),
      watchArrows: 'f1b5',
      example: {
        moves: 'd6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
        caption: l(
          'Your Najdorf in seven moves: the c-file is half-open, your knight hits e4 and …a6 keeps b5 off limits.',
          'Tu Najdorf en siete jugadas: la columna c está semiabierta, tu caballo ataca e4 y …a6 vigila b5.',
        ),
      },
    },
    {
      id: 'wing',
      line: 'e4 c5 b4',
      name: l('b4: the Wing Gambit', 'b4: el gambito del flanco'),
      you: l(
        'They give a flank pawn to pull your c-pawn away from d4. Their moves go to the rim, not to the centre.',
        'Entregan un peón de flanco para alejar tu peón c de d4. Sus jugadas van al borde, no al centro.',
      ),
      plan: l(
        'Take with …cxb4, then …d5! You open the centre while their pieces sit at home, and your queen recaptures on d5.',
        'Toma con …cxb4 y luego ¡…d5! Abres el centro mientras sus piezas siguen en casa, y tu dama recaptura en d5.',
      ),
      planArrows: 'c5b4 d7d5',
      watch: l(
        'a3: they want to trade off your b4 pawn and open lines. Ignore it and strike with …d5.',
        'a3: quieren cambiar tu peón de b4 y abrir líneas. Ignóralo y golpea con …d5.',
      ),
      watchArrows: 'a2a3',
      example: {
        moves: 'cxb4 a3 d5 exd5 Qxd5 Nf3 e5',
        caption: l(
          'You keep the pawn, your queen rules d5 and …e5 grabs the centre they left empty.',
          'Te quedas el peón, tu dama domina d5 y …e5 toma el centro que dejaron vacío.',
        ),
      },
    },
    {
      id: 'alapin',
      line: 'e4 c5 c3',
      name: l('c3: the Alapin', 'c3: la Alapin'),
      you: l(
        'They want d4 with a pawn behind it. c3 costs them a tempo and takes c3 from their knight: you get time to hit first.',
        'Quieren d4 con un peón detrás. c3 les cuesta un tiempo y quita c3 a su caballo: tienes tiempo para golpear primero.',
      ),
      plan: l(
        'Strike first with …d5! After exd5 your queen takes back, then …cxd4, …Nc6 and …Bg4 put pressure on d4.',
        'Golpea primero con ¡…d5! Tras exd5 tu dama recaptura, luego …cxd4, …Cc6 y …Ag4 presionan d4.',
      ),
      planArrows: 'd7d5',
      watch: l(
        'Nc3: once your queen sits on d5, their knight comes out with tempo. Have a safe square ready.',
        'Cc3: con tu dama en d5, su caballo sale ganando tiempo. Ten lista una casilla segura.',
      ),
      watchArrows: 'b1c3',
      example: {
        moves: 'd5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4',
        caption: l(
          'Their d4 pawn is alone now. Your knight hits it and your bishop pins the knight that guards it.',
          'Su peón de d4 se queda solo. Tu caballo lo ataca y tu alfil clava al caballo que lo defiende.',
        ),
      },
    },
    {
      id: 'morra',
      line: 'e4 c5 d4',
      name: l('d4: the Smith-Morra Gambit', 'd4: el gambito Smith-Morra'),
      you: l(
        'They offer a pawn for speed. You may take it, but from now on each of your moves must develop or defend.',
        'Ofrecen un peón a cambio de velocidad. Tomarlo está bien, pero desde ahora cada jugada tuya debe desarrollar o defender.',
      ),
      plan: l(
        '…cxd4 and …dxc3, then your wall: …Nc6, …d6, …e6, …Nf6, …Be7 and castle. Never chase a third pawn.',
        '…cxd4 y …dxc3, luego tu muralla: …Cc6, …d6, …e6, …Cf6, …Ae7 y enroque. Nunca persigas un tercer peón.',
      ),
      planArrows: 'c5d4',
      watch: l(
        'Bc4 at f7, then Qe2 and Rd1 against your d6 pawn. …e6 blunts the bishop.',
        'Ac4 contra f7, luego De2 y Td1 contra tu peón de d6. …e6 frena al alfil.',
      ),
      watchArrows: 'f1c4',
      example: {
        moves: 'cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6',
        caption: l(
          'You take one pawn, then build your d6–e6 wall. Their bishop on c4 now bites on granite.',
          'Tomas un peón y luego levantas tu muralla d6–e6. Su alfil de c4 ahora choca contra granito.',
        ),
      },
    },
    {
      id: 'grand-prix',
      line: 'e4 c5 f4',
      name: l('f4: the Grand Prix', 'f4: el Gran Premio'),
      you: l(
        'They aim pawns at your king, but f4 weakens their own king and leaves d4 to you. Do not panic.',
        'Apuntan sus peones a tu rey, pero f4 debilita a su propio rey y te deja d4. No entres en pánico.',
      ),
      plan: l(
        '…Nc6, …g6, …Bg7 and …d6: your dark-square wall. Your bishop on g7 guards your king and eyes d4.',
        '…Cc6, …g6, …Ag7 y …d6: tu muro de casillas negras. Tu alfil de g7 protege a tu rey y mira d4.',
      ),
      planArrows: 'b8c6 g7g6',
      watch: l(
        'Bb5 and Bxc6: they double your pawns. Accept it; your bishop pair and open lines pay you back.',
        'Ab5 y Axc6: te doblan los peones. Acéptalo; tu pareja de alfiles y las líneas abiertas te compensan.',
      ),
      watchArrows: 'f1b5',
      example: {
        moves: 'Nc6 Nf3 g6 Bb5 Bg7 O-O d6',
        caption: l(
          'Your wall stands before their storm starts. Your king will castle behind a bishop that watches every dark square.',
          'Tu muro está en pie antes de que empiece su tormenta. Tu rey se enrocará tras un alfil que vigila cada casilla negra.',
        ),
      },
    },
    {
      id: 'moscow',
      line: 'e4 c5 Nf3 d6 Bb5+',
      name: l('Bb5+: the Moscow check', 'Ab5+: el jaque Moscú'),
      you: l(
        'They avoid the Open Sicilian and offer a bishop trade. Accept it: you lose no time and stay solid.',
        'Evitan la Siciliana abierta y ofrecen cambiar alfiles. Acéptalo: no pierdes tiempo y sigues sólido.',
      ),
      plan: l(
        '…Bd7, then take back with your queen on d7. …Nc6, …Nf6 and …e6 follow, and later …d5 frees you.',
        '…Ad7 y recaptura con tu dama en d7. Siguen …Cc6, …Cf6 y …e6, y más tarde …d5 te libera.',
      ),
      planArrows: 'c8d7',
      watch: l(
        'c3 and d4: they build a big centre. Your …e6 prepares …d5 to hit it.',
        'c3 y d4: construyen un centro grande. Tu …e6 prepara …d5 para golpearlo.',
      ),
      watchArrows: 'c2c3',
      example: {
        moves: 'Bd7 Bxd7+ Qxd7 O-O Nc6 Re1 Nf6 c3 e6',
        caption: l(
          'Your queen took back and stayed active. With …e6 you are ready for …d5 the moment they play d4.',
          'Tu dama recapturó y quedó activa. Con …e6 estás listo para …d5 en cuanto jueguen d4.',
        ),
      },
    },
    {
      id: 'open',
      line: 'e4 c5 Nf3 d6 d4',
      name: l('d4: the Open Sicilian', 'd4: la Siciliana abierta'),
      you: l(
        'They open the centre. Your c-pawn can now trade for their d-pawn: that bargain is the Sicilian.',
        'Abren el centro. Tu peón c puede cambiarse ahora por su peón d: ese trueque es la Siciliana.',
      ),
      plan: l(
        '…cxd4, then your …Nf6 hits e4 with tempo. After Nc3, …a6 keeps b5 off limits and prepares …e5 or …b5.',
        '…cxd4 y luego tu …Cf6 ataca e4 con tempo. Tras Cc3, …a6 vigila b5 y prepara …e5 o …b5.',
      ),
      planArrows: 'c5d4',
      watch: l(
        'Their knight on d4 will be strong. Hit e4 with …Nf6 before they get time to attack.',
        'Su caballo de d4 será fuerte. Ataca e4 con …Cf6 antes de que tengan tiempo de atacar.',
      ),
      example: {
        moves: 'cxd4 Nxd4 Nf6 Nc3 a6',
        caption: l(
          'Every move of yours did a job: the trade, a knight with tempo, and …a6, the Najdorf move.',
          'Cada jugada tuya cumplió una tarea: el cambio, un caballo con tempo y …a6, la jugada Najdorf.',
        ),
      },
    },
    {
      id: 'najdorf-bc4',
      line: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4',
      name: l('Bc4: their bishop aims at f7', 'Ac4: su alfil apunta a f7'),
      you: l(
        'Their bishop eyes f7 and e6. It is strong, but loose on c4: your b-pawn can kick it with tempo.',
        'Su alfil mira f7 y e6. Es fuerte, pero está flojo en c4: tu peón b puede expulsarlo con tempo.',
      ),
      plan: l(
        '…e6 shuts the diagonal, then …Be7 and …b5! hits the bishop. …Bb7 and castling finish your setup.',
        '…e6 cierra la diagonal, luego …Ae7 y ¡…b5! ataca al alfil. …Ab7 y el enroque completan tu estructura.',
      ),
      planArrows: 'e7e6 b7b5',
      watch: l(
        'Sacrifices on e6: Nf5 or Bxe6 when your king is still in the centre. Castle soon.',
        'Sacrificios en e6: Cf5 o Axe6 con tu rey aún en el centro. Enroca pronto.',
      ),
      watchArrows: 'c4e6',
      example: {
        moves: 'e6 O-O Be7 Bg5 b5 Bb3 O-O',
        caption: l(
          '…b5 gains space with tempo, and you castle before their sacrifices on e6 can work.',
          '…b5 gana espacio con tempo, y enrocas antes de que sus sacrificios en e6 funcionen.',
        ),
      },
    },
    {
      id: 'najdorf-be2',
      line: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2',
      name: l('Be2: the quiet Najdorf', 'Ae2: la Najdorf tranquila'),
      you: l(
        'They develop calmly and do not attack. You can kick their d4 knight now and take your share of the centre.',
        'Desarrollan con calma y no atacan. Puedes expulsar ya a su caballo de d4 y quedarte tu parte del centro.',
      ),
      plan: l(
        '…e5! sends the knight back. Then …Be7, …O-O and …Be6, and when every piece is out, …d5 frees you.',
        '¡…e5! hace retroceder al caballo. Luego …Ae7, …O-O y …Ae6, y cuando todo esté fuera, …d5 te libera.',
      ),
      planArrows: 'e7e5',
      watch: l(
        'The d5 hole: their knight or bishop wants to land there. Guard it with …Be6 and your f6 knight.',
        'El hueco de d5: su caballo o alfil quiere instalarse ahí. Cúbrelo con …Ae6 y tu caballo de f6.',
      ),
      watchArrows: 'c3d5',
      example: {
        moves: 'e5 Nb3 Be7 O-O O-O Kh1 Be6 f4 exf4 Bxf4',
        caption: l(
          'You develop everything and take on f4. Next …Nc6 and …d5 break open the centre on your terms.',
          'Desarrollas todo y tomas en f4. Luego …Cc6 y …d5 abren el centro en tus términos.',
        ),
      },
    },
    {
      id: 'najdorf-be3',
      line: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3',
      name: l('Be3: the English Attack', 'Ae3: el ataque inglés'),
      you: l(
        'They plan f3, Qd2, castle long and storm with g4. This is a race: your play comes on the queenside.',
        'Planean f3, Dd2, enroque largo y avalancha con g4. Es una carrera: tu juego llega por el flanco de dama.',
      ),
      plan: l(
        '…e5, …Be6, …Be7 and castle, then …Nbd7 and …b5. Your pawns and the c-file go at their king.',
        '…e5, …Ae6, …Ae7 y enroque, luego …Cbd7 y …b5. Tus peones y la columna c van contra su rey.',
      ),
      planArrows: 'e7e5',
      watch: l(
        'g4–g5 kicks your f6 knight, then d5 falls to them. Every tempo counts: do not shuffle.',
        'g4–g5 expulsa a tu caballo de f6 y entonces d5 cae en sus manos. Cada tiempo cuenta: no pierdas jugadas.',
      ),
      watchArrows: 'g2g4',
      example: {
        moves: 'e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4',
        caption: l(
          'Kings on opposite sides: they push g4, and your …b5 must arrive just as fast.',
          'Reyes en lados opuestos: empujan g4, y tu …b5 debe llegar igual de rápido.',
        ),
      },
    },
    {
      id: 'alapin-be2',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2',
      name: l('Be2: they break your pin', 'Ae2: deshacen tu clavada'),
      you: l(
        'They unpin calmly and keep guarding d4. Their d-pawn stands alone: it is your long-term target.',
        'Deshacen la clavada con calma y siguen cuidando d4. Su peón d está aislado: es tu objetivo a largo plazo.',
      ),
      plan: l(
        '…e6, …Nf6, …Be7 and castle. Then pile on d4 with your rooks on the d- and c-files.',
        '…e6, …Cf6, …Ae7 y enroque. Luego carga sobre d4 con tus torres en las columnas d y c.',
      ),
      planArrows: 'e7e6 g8f6',
      watch: l(
        'Nc3 hits your queen with tempo. Have …Qd6 or …Qa5 ready so she steps aside safely.',
        'Cc3 ataca tu dama con tempo. Ten listas …Dd6 o …Da5 para que se aparte con seguridad.',
      ),
      watchArrows: 'b1c3',
      example: {
        moves: 'e6 O-O Nf6 Nc3 Qd6 h3 Bh5',
        caption: l(
          'Your queen steps to d6 and keeps an eye on d4. Your bishop keeps the pin, and the lone pawn stays a target.',
          'Tu dama va a d6 y sigue mirando d4. Tu alfil mantiene la clavada y el peón aislado sigue siendo un objetivo.',
        ),
      },
    },
    {
      id: 'alapin-nc3',
      line: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3',
      kind: 'trap',
      name: l('Nc3: they hit your queen', 'Cc3: atacan tu dama'),
      you: l(
        'Their knight on f3 still guards d4, and it is pinned. Remove it first: your queen can wait one move.',
        'Su caballo de f3 aún defiende d4, y está clavado. Elimínalo primero: tu dama puede esperar una jugada.',
      ),
      plan: l(
        '…Bxf3! If gxf3, your queen takes d4 and their pawns are split. If Nxd5, …Bxd1 takes their queen back.',
        '¡…Axf3! Si gxf3, tu dama toma d4 y sus peones quedan rotos. Si Cxd5, …Axd1 recupera su dama.',
      ),
      planArrows: 'g4f3',
      watch: l(
        'After Nxd5 Bxd1, Nc7+ forks your king and rook. Play …Kd7, then save your bishop with …Bh5.',
        'Tras Cxd5 Axd1, Cc7+ ataca rey y torre a la vez. Juega …Rd7 y luego salva tu alfil con …Ah5.',
      ),
      watchArrows: 'd5c7',
      example: {
        moves: 'Bxf3 gxf3 Qxd4 Qxd4 Nxd4',
        caption: l(
          'They take back with the pawn, and you win d4. You are a pawn up and their pawns are split.',
          'Recapturan con el peón y tú ganas d4. Tienes un peón de más y sus peones quedan rotos.',
        ),
      },
    },
  ],
}
