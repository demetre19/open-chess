import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'stonewall',
  root: {
    you: l(
      'You build the same dark-square wall against everything: d4, e3, f4 and c3. It controls e5, the square your knight wants to own.',
      'Construyes el mismo muro de casillas negras contra todo: d4, e3, f4 y c3. Controla e5, la casilla que tu caballo quiere dominar.',
    ),
    plan: l(
      'You play Bd3 before f4, then Nf3, c3, Nbd2 and castle. Once your wall stands, plant Ne5 and lift a rook.',
      'Ad3 antes de f4, luego Cf3, c3, Cbd2 y enroque. Cuando el muro esté en pie, planta Ce5 y sube una torre hacia su rey.',
    ),
    planArrows: 'f1d3 f2f4 g1f3 b1d2',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'd4 Nf6',
      name: l('…Nf6: no …d5 yet', '…Cf6: aún sin …d5'),
      you: l(
        'They stay flexible and may fianchetto. Without …d5 your wall has no target, so you switch from f4 to a broad e4 centre.',
        'Se quedan flexibles y pueden fianchettar. Sin …d5 tu muro no tiene objetivo, así que cambias de f4 a un amplio centro e4.',
      ),
      plan: l(
        'e3, Bd3, c3 and Nd2, then e4. Do not force the wall: take the central space they offered you.',
        'e3, Ad3, c3 y Cd2, luego e4. No fuerces el muro: toma el espacio central que te ofrecieron.',
      ),
      planArrows: 'e2e3 f1d3 c2c3 b1d2',
      watch: l(
        '…g6 and …Bg7: their bishop will press your centre from the long diagonal. Keep c3 ready.',
        '…g6 y …Ag7: su alfil presionará tu centro desde la gran diagonal. Ten c3 listo.',
      ),
      watchArrows: 'g7g6 f8g7',
      example: {
        moves: 'e3 g6 Bd3 Bg7 c3 O-O Nd2 d6 e4',
        caption: l(
          'When they choose the fianchetto instead of …d5, you take the centre with e4 rather than forcing f4.',
          'Cuando eligen el fianchetto en vez de …d5, tomas el centro con e4 en vez de forzar f4.',
        ),
      },
    },
    {
      id: 'd5',
      line: 'd4 d5',
      name: l('…d5: they claim the centre', '…d5: reclaman el centro'),
      you: l(
        'They put a pawn in the centre, so your Stonewall has something to lean on. Now your f4 controls e5 and fixes the dark squares.',
        'Ponen un peón en el centro, así que el Stonewall tiene algo en qué apoyarse. Ahora f4 controla e5 y fija las negras.',
      ),
      plan: l(
        'You play e3 first, then Bd3 and f4 before Nf3 blocks your pawn. Build your wall and castle before attacking.',
        'Primero e3, luego Ad3 y f4 antes de que Cf3 bloquee al peón. Construye c3-d4-e3-f4 y enroca antes de atacar.',
      ),
      planArrows: 'e2e3 f1d3 f2f4',
      watch: l(
        '…c5 is the correct challenge. Never answer it by weakening the wall: c3 keeps d4 standing.',
        '…c5 es el desafío correcto. Nunca respondas debilitando el muro: c3 mantiene d4 en pie.',
      ),
      watchArrows: 'c7c5',
      example: {
        moves: 'e3 Nf6 Bd3 e6 f4',
        caption: l(
          'The wall starts with e3 and Bd3, then f4 controls e5. The bishop was already pointing at their kingside.',
          'El muro empieza con e3 y Ad3, y luego f4 controla e5. El alfil ya apuntaba a su flanco de rey.',
        ),
      },
    },
    {
      id: 'bd6',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 Bd6',
      name: l('…Bd6: the active bishop', '…Ad6: el alfil activo'),
      you: l(
        'Their bishop eyes your wall and h2. It is active but also exposed: your central pawns can gain time against it later.',
        'Su alfil mira tu muro y h2. Es activo pero también expuesto: tus peones centrales pueden ganar tiempos contra él luego.',
      ),
      plan: l(
        'Nf3, castle, and c3 exactly when …c5 arrives. Then Nbd2 and Ne5: your wall still decides the game.',
        'Cf3, enroque y c3 justo cuando llegue …c5. Luego Cbd2 y Ce5: tu muro sigue decidiendo la partida.',
      ),
      planArrows: 'g1f3 e1g1 c2c3 b1d2',
      watch: l(
        '…O-O and …c5: once their king hides, they will attack your d4 base.',
        '…O-O y …c5: cuando su rey se esconda, atacarán tu base de d4.',
      ),
      watchArrows: 'e8g8 c7c5',
      example: {
        moves: 'Nf3 O-O O-O c5 c3 Nc6 Nbd2',
        caption: l(
          'You do not chase the bishop. You finish development, meet …c5 with c3, and prepare the knight jump to e5.',
          'No persigues al alfil. Terminas el desarrollo, respondes a …c5 con c3 y preparas el salto del caballo a e5.',
        ),
      },
    },
    {
      id: 'be7',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 Be7',
      name: l('…Be7: the quiet line', '…Ae7: la línea tranquila'),
      you: l(
        'They choose safety and keep …c5 in reserve. That gives you a free tempo to complete the wall exactly as planned.',
        'Eligen seguridad y guardan …c5 en reserva. Eso te regala un tiempo para completar el muro exactamente como planeaste.',
      ),
      plan: l(
        'You play Nf3 and castle. When …c5 finally attacks your d4, then c3; do not spend the move early.',
        'Cf3 y enroque. Cuando …c5 finalmente ataque d4, entonces c3; no gastes la jugada antes de necesitarla.',
      ),
      planArrows: 'g1f3 e1g1 c2c3',
      watch: l(
        'The delayed …c5 still comes. Watch d4, and remember that c3 belongs to the pawn, not the knight.',
        'El …c5 retrasado sigue llegando. Vigila d4 y recuerda que c3 es del peón, no del caballo.',
      ),
      watchArrows: 'c7c5',
    },
    {
      id: 'c5',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5',
      name: l('…c5: immediate pressure', '…c5: presión inmediata'),
      you: l(
        'They attack the base of your wall before it is finished. This is the critical test: support d4 instead of releasing the tension.',
        'Atacan la base de tu muro antes de que esté terminado. Es la prueba crítica: apoya d4 en vez de soltar la tensión.',
      ),
      plan: l(
        'c3 at once, then Nf3, castle and Nbd2. Keep the centre closed while your pieces finish their ideal squares.',
        'c3 de inmediato, luego Cf3, enroque y Cbd2. Mantén el centro cerrado mientras tus piezas llegan a sus casillas ideales.',
      ),
      planArrows: 'c2c3 g1f3 e1g1 b1d2',
      watch: l(
        '…cxd4: if they exchange, recapture with the e-pawn and keep your dark-square bind intact.',
        '…cxd4: si cambian, recaptura con el peón e y mantén intacto tu dominio de las casillas negras.',
      ),
      watchArrows: 'c5d4',
      example: {
        moves: 'c3 Nc6 Nf3 Be7 O-O O-O Nbd2',
        caption: l(
          'c3 makes d4 a brick, not a weakness. You finish the wall first and only then think about the attack.',
          'c3 convierte d4 en un ladrillo, no en una debilidad. Primero terminas el muro y solo después piensas en atacar.',
        ),
      },
    },
    {
      id: 'nc6',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6',
      name: l('…Nc6: pressure grows', '…Cc6: crece la presión'),
      you: l(
        'Their knight adds pressure to d4 and controls e5. Your reply is calm development: the wall is already reinforced.',
        'Su caballo añade presión a d4 y controla e5. Tu respuesta es desarrollo tranquilo: el muro ya está reforzado.',
      ),
      plan: l(
        'Nf3, castle and Nbd2. Do not release the tension early; once your pieces are out, Ne5 is your reward.',
        'Cf3, enroque y Cbd2. No sueltes pronto la tensión; cuando tus piezas estén fuera, Ce5 es tu recompensa.',
      ),
      planArrows: 'g1f3 e1g1 b1d2 f3e5',
      watch: l(
        '…cxd4 can free their pieces. Recapture with the e-pawn and keep the dark squares under your pawns.',
        '…cxd4 puede liberar sus piezas. Recaptura con el peón e y mantén las casillas negras bajo tus peones.',
      ),
      watchArrows: 'c5d4',
    },
    {
      id: 'b6',
      line: 'd4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 b6',
      name: l('…b6: the long diagonal', '…b6: la gran diagonal'),
      you: l(
        'They prepare …Bb7, aiming at e4 and your knight on f3. It is slow: you can finish the wall before the pressure lands.',
        'Preparan …Ab7, apuntando a e4 y a tu caballo de f3. Es lento: puedes terminar el muro antes de que llegue la presión.',
      ),
      plan: l(
        'Nf3, castle and Nbd2. Cover e4 before it becomes a target, then use e5 yourself for your knight.',
        'Cf3, enroque y Cbd2. Cubre e4 antes de que sea un objetivo y luego usa tú mismo e5 para tu caballo.',
      ),
      planArrows: 'g1f3 e1g1 b1d2 f3e5',
      watch: l(
        '…Bb7 and …cxd4: pressure along the long diagonal. Nd2 is the quiet guard the whole system needs.',
        '…Ab7 y …cxd4: presión por la gran diagonal. Cd2 es la guardia tranquila que todo el sistema necesita.',
      ),
      watchArrows: 'c8b7 c5d4',
    },
  ],
}
