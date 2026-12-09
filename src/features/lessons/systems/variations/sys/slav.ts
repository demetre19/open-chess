import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'slav',
  root: {
    you: l(
      'You hold d5 with …c6 so your c8 bishop stays free. Solid walls first, counterpunches second.',
      'Sostienes d5 con …c6 para que tu alfil de c8 quede libre. Primero muros sólidos, contraataques después.',
    ),
    plan: l(
      '…c6, …Nf6, …Bf5 outside the wall, then …e6. Your structure has no weaknesses: let them overreach first.',
      '…c6, …Cf6, …Af5 fuera del muro, luego …e6. Tu estructura no tiene debilidades: deja que ellos se pasen primero.',
    ),
    planArrows: 'c7c6 c8f5',
  },
  nodes: [
    {
      id: 'nf3',
      line: 'd4 d5 Nf3',
      name: l('Nf3: they postpone c4', 'Cf3: posponen c4'),
      you: l(
        'They develop flexibly and skip the gambit for a move. You develop too: …Nf6, then …Bf5 outside the wall.',
        'Se desarrollan con flexibilidad y dejan el gambito para después. Te desarrollas tú también: …Cf6, luego …Af5 fuera del muro.',
      ),
      plan: l(
        'You play …Nf6 and …Bf5. When c4 finally comes, …c6 closes the wall with your bishop already out.',
        '…Cf6 y …Af5. Cuando c4 llegue por fin, …c6 cierra el muro con el alfil ya fuera.',
      ),
      planArrows: 'g8f6 c8f5',
      watch: l(
        'e3 and Bd3: they want to hit your f5 bishop. Keep …Bd6 or …Bg6 ready as the answer.',
        'e3 y Ad3: quieren golpear a tu alfil de f5. Ten listos …Ad6 o …Ag6 como respuesta.',
      ),
      watchArrows: 'f1d3',
      example: {
        moves: 'Nf6 e3 Bf5 c4 c6 Nc3 e6',
        caption: l(
          'The wall closed with the bishop outside: the dream Slav position, reached without any concession.',
          'El muro se cerró con el alfil fuera: la posición soñada de la Eslava, alcanzada sin ninguna concesión.',
        ),
      },
    },
    {
      id: 'c4',
      line: 'd4 d5 c4',
      name: l('c4: the gambit arrives', 'c4: llega el gambito'),
      you: l(
        'They attack d5 from the flank. …c6 guards it and keeps your light bishop free: the whole point of the Slav.',
        'Atacan d5 desde el flanco. …c6 lo defiende y mantiene libre tu alfil claro: toda la gracia de la Eslava.',
      ),
      plan: l(
        '…c6, then …Nf6. If they ever take on d5, recapture with the pawn and keep your foothold.',
        '…c6, luego …Cf6. Si alguna vez toman en d5, recaptura con el peón y conserva tu punto de apoyo.',
      ),
      planArrows: 'c7c6',
      watch: l(
        '…dxc4 grabbing: only when it costs them time. …c6 first is almost always right.',
        '…dxc4 para tomar: solo cuando les cueste tiempo. …c6 primero es casi siempre lo correcto.',
      ),
      watchArrows: 'd5c4',
      example: {
        moves: 'c6 Nf3 Nf6 Nc3 dxc4 a4',
        caption: l(
          'The moment their knight left d4 undefended in spirit, you took: the pawn costs them tempo to recover.',
          'En cuanto su caballo dejó d4 sin defensa real, tomaste: el peón les cuesta tiempo para recuperarlo.',
        ),
      },
    },
    {
      id: 'zukertort-wall',
      line: 'd4 d5 Nf3 Nf6 e3 Bf5 c4 c6 Nc3',
      name: l('Nc3: the wall stands', 'Cc3: el muro en pie'),
      you: l(
        'The transposed Slav with your bishop already outside. Now …e6 completes the wall: nothing left to fear.',
        'La Eslava trasposada con tu alfil ya fuera. Ahora …e6 completa el muro: no queda nada que temer.',
      ),
      plan: l(
        '…e6, …Bd6 and castle. Your bishop pair aims at their kingside while theirs is still home.',
        '…e6, …Ad6 y enroque. Tu pareja de alfiles apunta a su flanco de rey mientras el suyo sigue en casa.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'Ne5: they want your f5 bishop. …Bd6 offers the trade on your terms, or …Bg6 steps aside.',
        'Ce5: quieren a tu alfil de f5. …Ad6 ofrece el cambio en tus términos, o …Ag6 se aparta.',
      ),
      watchArrows: 'f3e5',
      example: {
        moves: 'e6 Be2 Bd6 O-O O-O',
        caption: l(
          'Both castled. Your bishop stares at h7 through the wall; theirs is still buried behind its own pawns.',
          'Ambos enrocaron. Tu alfil mira h7 a través del muro; el suyo sigue enterrado tras sus propios peones.',
        ),
      },
    },
    {
      id: 'qb3',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3',
      name: l('Qb3: they raid too early', 'Db3: incursión demasiado pronto'),
      you: l(
        'The queen attacks b7 while their development lags. You never defend passively: …Qb6 counterattacks at once.',
        'La dama ataca b7 mientras su desarrollo se retrasa. Nunca defiendas pasivamente: …Db6 contraataca de inmediato.',
      ),
      plan: l(
        '…Qb6! It defends b7 and hits d4 and b2. If the queens trade, your endgame is better developed.',
        '¡…Db6! Defiende b7 y ataca d4 y b2. Si las damas se cambian, tu final está mejor desarrollado.',
      ),
      planArrows: 'd8b6',
      watch: l(
        'Qxb7 grabbing: after …Qxb6 or …Rb8 the queen is trapped far from home. Let them try.',
        'Dxb7 para tomar: tras …Db6 o …Tb8 la dama queda atrapada lejos de casa. Deja que lo intenten.',
      ),
      watchArrows: 'b3b7',
      example: {
        moves: 'Qb6 cxd5 Qxb3 axb3 cxd5',
        caption: l(
          'The queens came off and your structure stayed flawless: no weakness, no passive pieces, no panic.',
          'Las damas se cambiaron y tu estructura quedó impecable: sin debilidades, sin piezas pasivas, sin pánico.',
        ),
      },
    },
    {
      id: 'modern',
      line: 'd4 d5 c4 c6 Nf3',
      name: l('Nf3: the modern order', 'Cf3: el orden moderno'),
      you: l(
        'They develop and control e5, threatening nothing yet. …Nf6 keeps the tension flexible: you decide later when to release it.',
        'Se desarrollan y controlan e5, sin amenazar nada aún. …Cf6 mantiene la tensión flexible: decides luego cuándo soltarla.',
      ),
      plan: l(
        'You play …Nf6, then …dxc4 the moment it costs them a tempo, or …Bf5 first if they stay quiet.',
        '…Cf6, luego …dxc4 en cuanto les cueste un tiempo, o …Af5 primero si se quedan tranquilos.',
      ),
      planArrows: 'g8f6',
      watch: l(
        'Nc3 and a4: the main line order. Your …Bf5 must come out before …e6 shuts the door.',
        'Cc3 y a4: el orden de la línea principal. Tu …Af5 debe salir antes de que …e6 cierre la puerta.',
      ),
      watchArrows: 'b1c3',
      example: {
        moves: 'Nf6 Nc3 dxc4 a4 Bf5',
        caption: l(
          'You took the pawn and the bishop escaped before …e6: the Czech setup, a pawn up for now.',
          'Tomaste el peón y el alfil escapó antes de …e6: la estructura checa, un peón arriba por ahora.',
        ),
      },
    },
    {
      id: 'exchange',
      line: 'd4 d5 c4 c6 cxd5',
      name: l('cxd5: the exchange', 'cxd5: el cambio'),
      you: l(
        'They release all central tension for a quiet squeeze. Recapture with the pawn: your d5 foothold is permanent.',
        'Suelten toda la tensión central para un aprieto tranquilo. Recaptura con el peón: tu punto de apoyo en d5 es permanente.',
      ),
      plan: l(
        '…cxd5, then …Nf6, …Nc6, …Bf5 and …e6: the full wall. Your light bishop never gets buried.',
        '…cxd5, luego …Cf6, …Cc6, …Af5 y …e6: el muro completo. Tu alfil claro nunca queda enterrado.',
      ),
      planArrows: 'c6d5',
      watch: l(
        'Bf4 and Qb3: pressure on b7 and the d5 pawn. …Na5 answers the queen, …e6 and …Bd6 hold the centre.',
        'Af4 y Db3: presión sobre b7 y el peón d5. …Ca5 responde a la dama, …e6 y …Ad6 sostienen el centro.',
      ),
      watchArrows: 'c1f4',
      example: {
        moves: 'cxd5 Nc3 Nf6 Bf4 Nc6 e3',
        caption: l(
          'Symmetry restored, but you moved last: in equal structures the tempo decides, and yours is coming.',
          'Simetría restaurada, pero moviste tú al final: en estructuras iguales decide el tempo, y el tuyo viene en camino.',
        ),
      },
    },
    {
      id: 'three-knights',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3',
      name: l('Nc3: they invite the capture', 'Cc3: invitan a la captura'),
      you: l(
        'The third attacker joins d5. Take the pawn now: every move they spend recovering it is a move you develop.',
        'El tercer atacante se suma a d5. Toma el peón ahora: cada jugada que gasten en recuperarlo es una jugada que tú desarrollas.',
      ),
      plan: l(
        'You take …dxc4! Then …Bf5 before …e6. If a4 comes, your bishop is already out and …b5 holds the extra pawn.',
        '¡…dxc4! Luego …Af5 antes de …e6. Si llega a4, el alfil ya está fuera y …b5 aguanta el peón extra.',
      ),
      planArrows: 'd5c4',
      watch: l(
        'a4 stops …b5 before it exists. Answer with …Bf5 at once: the bishop must escape the coming …e6.',
        'a4 impide …b5 antes de que exista. Responde con …Af5 de inmediato: el alfil debe escapar de la …e6 que viene.',
      ),
      watchArrows: 'a2a4',
      example: {
        moves: 'dxc4 a4 Bf5 Ne5 e6',
        caption: l(
          'They hit the bishop with Ne5, you closed the wall: the bishop lives on g6 or takes itself out with honour.',
          'Golpearon al alfil con Ce5 y cerraste el muro: el alfil vive en g6 o se sacrifica con honor.',
        ),
      },
    },
    {
      id: 'qc2',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Qc2',
      name: l('Qc2: they guard with the queen', 'Dc2: defienden con la dama'),
      you: l(
        'The queen will recapture on c4 and stay active. You make the idea prove itself: …dxc4 and let her spend the tempo.',
        'La dama recapturará en c4 y quedará activa. Haz que la idea se demuestre: …dxc4 y deja que gaste el tempo.',
      ),
      plan: l(
        '…dxc4! After Qxc4, …Bf5 and …e6: their queen is out but your wall is finished and the bishop is free.',
        '¡…dxc4! Tras Dxc4, …Af5 y …e6: su dama está fuera, pero tu muro está terminado y el alfil libre.',
      ),
      planArrows: 'd5c4',
      watch: l(
        'Qxc4 followed by e3 and Nc3: they develop while the queen sits pretty. Castle and challenge the centre with …c5 or …Ne4 ideas.',
        'Dxc4 seguido de e3 y Cc3: se desarrollan mientras la dama luce. Enroca y discute el centro con ideas …c5 o …Ce4.',
      ),
      watchArrows: 'd1c4',
      example: {
        moves: 'dxc4 Qxc4 Bf5 e3 e6',
        caption: l(
          'The queen took and now guards nothing in particular. Your wall is complete and the bishop watches from outside.',
          'La dama tomó y ahora no defiende nada en particular. Tu muro está completo y el alfil vigila desde fuera.',
        ),
      },
    },
    {
      id: 'quiet',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3',
      name: l('e3: the quiet wall', 'e3: el muro tranquilo'),
      you: l(
        'They chose a slow build-up instead of pressure. You use the free move: …Bf5 comes out before any …e6 of yours.',
        'Eligieron una construcción lenta en vez de presión. Usa la jugada libre: …Af5 sale antes de cualquier …e6 tuya.',
      ),
      plan: l(
        'You play …Bf5! Then …e6, …Bd6 and castle: your bishop pair aims at their kingside through the wall.',
        '¡…Af5! Luego …e6, …Ad6 y enroque: la pareja de alfiles apunta a su flanco de rey a través del muro.',
      ),
      planArrows: 'c8f5',
      watch: l(
        'Ne5 hitting f5: …Bd6 offers the trade, or …Bg6 keeps the long diagonal.',
        'Ce5 golpeando f5: …Ad6 ofrece el cambio, o …Ag6 mantiene la gran diagonal.',
      ),
      watchArrows: 'f3e5',
      example: {
        moves: 'Bf5 Nc3 e6 Be2 Bd6',
        caption: l(
          'Everything developed, bishop outside, king about to castle: this is the Slav done right.',
          'Todo desarrollado, alfil fuera, rey a punto de enrocar: así se hace bien la Eslava.',
        ),
      },
    },
    {
      id: 'alapin',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4',
      name: l('a4: they stop …b5 early', 'a4: frenan …b5 pronto'),
      you: l(
        'They spent a tempo on a4 instead of developing. Your bishop escapes now: …Bf5 before …e6 ever comes.',
        'Gastaron un tempo en a4 en vez de desarrollar. Tu alfil escapa ahora: …Af5 antes de que llegue …e6.',
      ),
      plan: l(
        'You play …Bf5! Then …e6 and …Bb4 pressure e4. The extra pawn on c4 is yours until they prove otherwise.',
        '¡…Af5! Luego …e6 y …Ab4 presionando e4. El peón extra de c4 es tuyo hasta que demuestren lo contrario.',
      ),
      planArrows: 'c8f5',
      watch: l(
        'Ne5 hits the bishop: …Bd6 or …Bg6, and remember your …Bb4 hits e4 with tempo.',
        'Ce5 golpea al alfil: …Ad6 o …Ag6, y recuerda que tu …Ab4 ataca e4 con tempo.',
      ),
      watchArrows: 'f3e5',
      example: {
        moves: 'Bf5 Ne5 e6 f3 Bb4',
        caption: l(
          'They chased with f3, your bishop pinned the e4 push with …Bb4: the extra pawn still lives.',
          'Persiguieron con f3, tu alfil frenó el empuje e4 con …Ab4: el peón extra sigue vivo.',
        ),
      },
    },
    {
      id: 'alekhine',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3',
      name: l('e3: the Alekhine order', 'e3: el orden Alekhine'),
      you: l(
        'They developed before a4, so …b5 holds the pawn. The race is on: your bishop must reach a6 or b7 safely.',
        'Desarrollaron antes de a4, así que …b5 aguanta el peón. La carrera está abierta: tu alfil debe llegar a a6 o b7 a salvo.',
      ),
      plan: l(
        '…b5! If a4, then …b4 and …Ba6: the bishop hits the c4 pawn from behind and your wall closes with …e6.',
        '¡…b5! Si a4, luego …b4 y …Aa6: el alfil golpea el peón de c4 desde atrás y tu muro se cierra con …e6.',
      ),
      planArrows: 'b7b5',
      watch: l(
        'a4 axb5 axb5: the a-file opens and your b5 pawn falls. …Ba6 keeps the bishop safe through it all.',
        'a4 axb5 axb5: la columna a se abre y tu peón de b5 cae. …Aa6 mantiene al alfil a salvo durante todo ello.',
      ),
      watchArrows: 'a2a4',
      example: {
        moves: 'b5 a4 b4',
        caption: l(
          'The pawn chain holds: their a-pawn is busy, your c4 pawn is safe, and …Ba6 is waiting.',
          'La cadena de peones aguanta: su peón a está ocupado, tu peón de c4 a salvo, y …Aa6 espera.',
        ),
      },
    },
    {
      id: 'geller',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4',
      name: l('e4: the Geller dream', 'e4: el sueño Geller'),
      you: l(
        'They grabbed the whole centre at once. Overextended: …b5 shields your pawn and asks the centre to prove itself.',
        'Se apoderaron de todo el centro de golpe. Sobreextendido: …b5 protege tu peón y pide al centro que se demuestre.',
      ),
      plan: l(
        'You play …b5! Then develop fast: …Bb7 or …Bf5, …e6 and castle. Their centre must move or become weak.',
        '¡…b5! Luego desarrolla rápido: …Ab7 o …Af5, …e6 y enroque. Su centro debe moverse o volverse débil.',
      ),
      planArrows: 'b7b5',
      watch: l(
        'e5 and a4: they push the centre and open lines. …c5 hits the base the moment it stands.',
        'e5 y a4: empujan el centro y abren líneas. …c5 golpea la base en cuanto se sostenga.',
      ),
      watchArrows: 'e4e5',
      example: {
        moves: 'b5 e5 Nd5',
        caption: l(
          'The centre advanced, but your knight landed on d5: every further push now costs them material or time.',
          'El centro avanzó, pero tu caballo aterrizó en d5: ahora cada empuje extra les cuesta material o tiempo.',
        ),
      },
    },
    {
      id: 'krause',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5',
      name: l('Ne5: they hit your bishop', 'Ce5: golpean a tu alfil'),
      you: l(
        'The knight attacks f5. Close the wall with …e6 first: then …f3 comes, and your …Bb4 pins the e4 push.',
        'El caballo ataca f5. Cierra el muro con …e6 primero: luego llega …f3, y tu …Ab4 clava el empuje e4.',
      ),
      plan: l(
        'You close with …e6, then …Bb4 against f3 and e4. If e4 ever lands, …Bxe4! takes the centre pawn.',
        '…e6, luego …Ab4 contra f3 y e4. Si e4 llega alguna vez, ¡…Axe4! toma el peón central con el alfil.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'f3 supports e5 and prepares e4: your …Bb4 makes both moves cost material.',
        'f3 apoya e5 y prepara e4: tu …Ab4 hace que ambas jugadas cuesten material.',
      ),
      watchArrows: 'f2f3',
      example: {
        moves: 'e6 f3 Bb4 e4 Bxe4',
        caption: l(
          'They pushed e4 behind the f3 shield, and your bishop simply ate it: the pin made the pawn indefensible.',
          'Empujaron e4 tras el escudo de f3 y tu alfil simplemente se lo comió: la clavada hacía el peón indefendible.',
        ),
      },
    },
    {
      id: 'czech',
      line: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3',
      name: l('e3: the Czech system', 'e3: el sistema checo'),
      you: l(
        'They recover the pawn quietly. Your bishop is already outside: …e6 finishes the wall and …Bb4 brings pressure.',
        'Recuperan el peón con calma. Tu alfil ya está fuera: …e6 termina el muro y …Ab4 trae presión.',
      ),
      plan: l(
        '…e6, then after Bxc4 …Bb4 and castle: your bishop pair and the half-open c-file are your long-term assets.',
        '…e6, luego tras Axc4 …Ab4 y enroque: tu pareja de alfiles y la columna c semiabierta son tus activos a largo plazo.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'Ne5 again: the eternal question. …Bd6 answers it and keeps the bishop pair dreaming of h7.',
        'Ce5 otra vez: la pregunta eterna. …Ad6 la responde y mantiene a la pareja de alfiles soñando con h7.',
      ),
      watchArrows: 'f3e5',
      example: {
        moves: 'e6 Bxc4 Bb4 O-O O-O',
        caption: l(
          'Walls up, kings safe, bishop pair ready. The Slav gave you a free development race and you won it.',
          'Muros arriba, reyes a salvo, pareja de alfiles lista. La Eslava te regaló una carrera de desarrollo y la ganaste.',
        ),
      },
    },
    {
      id: 'exchange-wall',
      line: 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3',
      name: l('Nf3: the last piece develops', 'Cf3: la última pieza se desarrolla'),
      you: l(
        'Their setup is complete and quiet. Now …e6 closes your wall and …Bd6 or …Qb6 prepares your counterplay.',
        'Su estructura está completa y tranquila. Ahora …e6 cierra tu muro y …Ad6 o …Db6 preparan tu contraataque.',
      ),
      plan: l(
        '…e6! Then meet Bd3 with …Bg6 or …Bxd3: your bishop never dies behind the wall.',
        '¡…e6! Luego responde Ad3 con …Ag6 o …Axd3: tu alfil nunca muere tras el muro.',
      ),
      planArrows: 'e7e6',
      watch: l(
        'Bd3 hitting f5: the eternal question again. …Bg6 keeps the diagonal, …Bxd3 trades on your terms.',
        'Ad3 golpeando f5: la pregunta eterna otra vez. …Ag6 mantiene la diagonal, …Axd3 cambia en tus términos.',
      ),
      watchArrows: 'f1d3',
      example: {
        moves: 'e6 Bd3 Bg6 O-O Bd6',
        caption: l(
          'The wall is closed and your bishop lives on g6, still aiming at their king through the structure.',
          'El muro está cerrado y tu alfil vive en g6, apuntando a su rey a través de la estructura.',
        ),
      },
    },
    {
      id: 'exchange-qb3',
      line: 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3',
      name: l('Qb3: they hit soft b7', 'Db3: golpean el débil b7'),
      you: l(
        'The queen attacks b7, but it stepped onto the c6 knight\u2019s hunting ground. You hit it with …Na5! and tempo.',
        'La dama ataca b7, pero pisó el coto de caza del caballo de c6. ¡…Ca5! la golpea con tempo.',
      ),
      plan: l(
        '…Na5! The queen must move, and your knight eyes c4 and b3. Then …e6 finishes the wall.',
        '¡…Ca5! La dama debe moverse, y tu caballo mira c4 y b3. Luego …e6 termina el muro.',
      ),
      planArrows: 'c6a5',
      watch: l(
        'Qxb5?? would be a blunder: …Nxb5? no — after …Na5 the b5 pawn is defended twice. Just develop.',
        'Dxb5?? sería un error: tras …Ca5 el peón de b5 está defendido dos veces. Solo desarrolla.',
      ),
      watchArrows: 'b3b5',
      example: {
        moves: 'Na5 Qd1 e6',
        caption: l(
          'The queen retreated and your knight claims the queenside: the wall closes and …Bd6 comes next.',
          'La dama retrocedió y tu caballo reclama el flanco de dama: el muro se cierra y …Ad6 viene después.',
        ),
      },
    },
  ],
}
