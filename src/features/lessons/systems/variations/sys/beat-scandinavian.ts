import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-scandinavian',
  root: {
    you: l(
      'You trade on d5, then develop quietly with Nf3!? — quiet poison first, then your queenside space and d5 wedge.',
      'Cambias en d5 y desarrollas en silencio con Cf3!?: primero veneno tranquilo, luego tu espacio de dama y la cuña d5.',
    ),
    plan: l(
      'You follow Be2, d4, Be3 and c4, wedge with d5, then Nc3 and a3-b4. Against …Nf6 you answer c4, c5, Bc4.',
      'Sigues Ae2, d4, Ae3 y c4, fijas la cuña d5, y luego Cc3 y a3-b4. Contra …Cf6 respondes c4, c5, Ac4.',
    ),
    planArrows: 'e2e4 g1f3',
  },
  nodes: [
    {
      id: 'queen-out',
      line: 'e4 d5 exd5 Qxd5',
      name: l('…Qxd5: the queen recaptures', '…Dxd5: la dama recaptura'),
      you: l(
        'They bring the queen out before your tempo moves hit her. You gain by developing, not chasing her at once.',
        'Sacan la dama antes de que tus jugadas con tempo la golpeen. Ganas desarrollando, no persiguiéndola ya.',
      ),
      plan: l(
        'You play Nf3!?, keeping Nc3 for later. Your knight eyes e5 and d4, and …Qa5 sharp lines stay yours to choose.',
        'Juegas Cf3!?, guardando Cc3 para después. Tu caballo mira e5 y d4, y las líneas agudas …Da5 quedan a tu elección.',
      ),
      planArrows: 'g1f3',
      watch: l(
        'Chasing her with Nc3 at once sharpens play with …Qa5 lines. Quiet Nf3 is your low-maintenance choice.',
        'Perseguirla con Cc3 enseguida agudiza el juego con líneas …Da5. Cf3 tranquilo es tu elección sencilla.',
      ),
    },
    {
      id: 'knight-recap',
      line: 'e4 d5 exd5 Nf6',
      name: l('…Nf6: the knight recaptures', '…Cf6: el caballo recaptura'),
      you: l(
        'They send the knight toward d5 instead of the queen. Your centre stays simple, and c4 will chase their recapture.',
        'Envían el caballo hacia d5 en vez de la dama. Tu centro sigue simple, y c4 perseguirá su recaptura.',
      ),
      plan: l(
        'You develop Nf3 again. Then d4 and c4 chase …Nxd5 before your bishops commit.',
        'Desarrollas Cf3 otra vez. Luego d4 y c4 persiguen …Cxd5 antes de comprometer tus alfiles.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…Nxd5 grabs the pawn next. Meet it with d4, then c4 at once — do not develop slowly first.',
        '…Cxd5 agarra el peón después. Respóndelo con d4 y luego c4 enseguida: no desarrolles lento primero.',
      ),
    },
    {
      id: 'knight-grabs',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5',
      name: l('…Nxd5: the knight grabs', '…Cxd5: el caballo captura'),
      you: l(
        'They take on d5 with the knight. You have not lost time: your d4 and c4 chase start immediately.',
        'Toman en d5 con el caballo. No has perdido tiempo: tu persecución d4 y c4 empieza enseguida.',
      ),
      plan: l(
        'You play d4 at once, keeping the long diagonal open. Your next c4 drives …Nb6 back.',
        'Juegas d4 enseguida, manteniendo abierta la gran diagonal. Tu siguiente c4 lleva …Cb6 atrás.',
      ),
      planArrows: 'd2d4',
      watch: l(
        'After c4, …Nb6 still covers d5. Your c5 wedge comes next; do not rush bishop development.',
        'Tras c4, …Cb6 aún cubre d5. Tu cuña c5 viene después: no apresures el desarrollo de alfiles.',
      ),
    },
    {
      id: 'bg4-pin-nf6',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4',
      name: l('…Bg4: pin — chase first', '…Ag4: clavada, persigue primero'),
      you: l(
        'They pin your Nf3 before you castle. Developing your kingside now wastes the chase against their knight.',
        'Clavan tu Cf3 antes de que enroques. Desarrollar tu flanco de rey ahora desperdicia la persecución.',
      ),
      plan: l(
        'You play c4! at once, driving …Nb6 before bishops. Your c5 wedge follows, then Qb3 eyes b7.',
        'Juegas c4! enseguida y empujas …Cb6 antes que los alfiles. Tu cuña c5 sigue, luego Db3 mira b7.',
      ),
      planArrows: 'c2c4',
      watch: l(
        '…Bxf3 is their idea, but your c5 space matters more. Answer the pin by chasing, not castling yet.',
        '…Axf3 es su idea, pero tu espacio c5 importa más. Responde a la clavada persiguiendo, no enrocando aún.',
      ),
    },
    {
      id: 'g6-fianchetto',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6',
      name: l('…g6: fianchetto, c4 tempo', '…g6: fianchetto, tempo c4'),
      you: l(
        'They fianchetto and keep the long diagonal for …Bg7. Your c4 tempo still drives their knight back.',
        'Hacen fianchetto y guardan la gran diagonal para …Ag7. Tu tempo c4 aún lleva su caballo atrás.',
      ),
      plan: l(
        'You play c4! at once, chasing …Nb6 before developing. Your Nc3 and c5 wedge follow.',
        'Juegas c4! enseguida y persigues …Cb6 antes de desarrollar. Tu Cc3 y tu cuña c5 siguen.',
      ),
      planArrows: 'c2c4',
      watch: l(
        '…Bg7 completes the fianchetto, but it does not stop your c5 space gain. Watch …Nd5 ideas later.',
        '…Ag7 completa el fianchetto, pero no detiene tu ganancia c5. Vigila después las ideas …Cd5.',
      ),
    },
    {
      id: 'nb6-driven',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4 c4 Nb6',
      name: l('…Nb6: driven back', '…Cb6: obligado a retroceder'),
      you: l(
        'They retreat to b6, still covering d5. Your space gain has cost them time and a passive square.',
        'Retroceden a b6, aún cubriendo d5. Tu ganancia de espacio les costó tiempo y una casilla pasiva.',
      ),
      plan: l(
        'You play c5!, wedging against the knight. Your Qb3 then eyes b7 and f7.',
        'Juegas c5! fijando la cuña contra el caballo. Tu Db3 mira luego b7 y f7.',
      ),
      planArrows: 'c4c5',
      watch: l(
        '…Nd5 returns to the centre after c5. Your queen on b3 prepares Ne5 ideas if …b6 loosens things.',
        '…Cd5 vuelve al centro tras c5. Tu dama en b3 prepara Ce5 si …b6 afloja todo.',
      ),
    },
    {
      id: 'b6-trap',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bg4 c4 Nb6 c5 Nd5 Qb3 b6',
      kind: 'trap',
      name: l('…b6??: Ne5! wins', '…b6??: Ce5! gana'),
      you: l(
        'They weaken a6 and c6 for nothing. Your knight can collect by force: the bishop on g4 is the target.',
        'Debilitan a6 y c6 sin motivo. Tu caballo puede cobrar por fuerza: el alfil de g4 es el objetivo.',
      ),
      plan: l(
        'You play Ne5! at once, attacking …Bg4 and threatening Qb5. Do not grab …b6 with your queen first.',
        'Juegas Ce5! enseguida, atacando …Ag4 y amenazando Db5. No agarres …b6 con tu dama primero.',
      ),
      planArrows: 'f3e5',
      watch: l(
        'Retreating …Bg4 drops material; ignoring Qb5 loses it too. …b6?? was the losing looseness.',
        'Retirar …Ag4 pierde material; ignorar Db5 también. …b6?? fue la flojedad perdedora.',
      ),
    },
    {
      id: 'g6-nb6',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6 c4 Nb6',
      name: l('…Nb6: driven back', '…Cb6: obligado a retroceder'),
      you: l(
        'They retreat to b6 after your c4. Your knight route to c3 supports both d5 and the coming c5 wedge.',
        'Retroceden a b6 tras tu c4. Tu ruta Cc3 apoya d5 y la próxima cuña c5.',
      ),
      plan: l(
        'You play Nc3, supporting c5. Your wedge gains queenside space next, before …Bg7 settles.',
        'Juegas Cc3 apoyando c5. Tu cuña gana espacio de dama después, antes de que …Ag7 se asiente.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…Bg7 completes the fianchetto. Your c5 still cramps …Nb6 and claims territory on the queenside.',
        '…Ag7 completa el fianchetto. Tu c5 aún estorba a …Cb6 y reclama territorio de dama.',
      ),
    },
    {
      id: 'g6-nd5',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6 c4 Nb6 Nc3 Bg7 c5 Nd5',
      name: l('…Nd5: centre — Bc4!', '…Cd5: centro, ¡Ac4!'),
      you: l(
        'They return to the centre, but your c5 wedge already gained space. Your bishop can now develop actively.',
        'Vuelven al centro, pero tu cuña c5 ya ganó espacio. Tu alfil puede desarrollarse activo ahora.',
      ),
      plan: l(
        'You play Bc4 to the active square, eyeing f7 and d5. Your bishop beats the slow Be2 route.',
        'Juegas Ac4 a la casilla activa, mirando f7 y d5. Tu alfil vence a la ruta lenta Ae2.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…Nxc3 trades knights and opens your b-file. Recapture bxc3 and keep your c5/d4 majority.',
        '…Cxc3 cambia caballos y abre tu columna b. Recaptura bxc3 y guarda tu mayoría c5/d4.',
      ),
    },
    {
      id: 'nxc3-exchange',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 g6 c4 Nb6 Nc3 Bg7 c5 Nd5 Bc4 Nxc3',
      name: l('…Nxc3: open your b-file', '…Cxc3: abre tu columna b'),
      you: l(
        'They trade knights to open your b-file. Your queenside majority is intact, with c5 and d4 as your asset.',
        'Cambian caballos para abrir tu columna b. Tu mayoría de dama sigue intacta, con c5 y d4 como ventaja.',
      ),
      plan: l(
        'You recapture bxc3, keeping your majority. Then castle short with your space game secured.',
        'Recapturas bxc3 guardando tu mayoría. Luego enrocas corto con tu juego de espacio asegurado.',
      ),
      planArrows: 'b2c3',
      watch: l(
        '…O-O is safe for them, but your territory counts. Do not undo your wedge chasing their knight.',
        '…O-O es seguro para ellos, pero tu territorio cuenta. No deshagas tu cuña persiguiendo su caballo.',
      ),
    },
    {
      id: 'e5-sortie',
      line: 'e4 d5 exd5 Qxd5 Nf3 e5',
      kind: 'trap',
      name: l('…e5?!: the early sortie', '…e5?!: la salida temprana'),
      you: l(
        'They spend a tempo on an early central push. Your knight can hit their queen before she retreats.',
        'Gastan un tempo en un avance central temprano. Tu caballo puede golpear a su dama antes de que retreata.',
      ),
      plan: l(
        'You play Nc3! at once, hitting the queen. After her retreat your Bb5+ spoils the sortie.',
        'Juegas Cc3! enseguida golpeando a la dama. Tras su retirada tu Ab5+ estropea la salida.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…Qe6 retreats now. Your Bb5+ check follows at once — develop with tempo, not a pawn grab.',
        '…De6 retrocede ahora. Tu Ab5+ sigue enseguida: desarrolla con tempo, sin agarrar peones.',
      ),
    },
    {
      id: 'qe6-retreat',
      line: 'e4 d5 exd5 Qxd5 Nf3 e5 Nc3 Qe6',
      name: l('…Qe6: the queen retreats', '…De6: la dama retrocede'),
      you: l(
        'They retreat the queen after your Nc3 tempo. Your development lead grows while their pieces stay cramped.',
        'Retroceden la dama tras tu tempo Cc3. Tu ventaja de desarrollo crece mientras sus piezas siguen apretadas.',
      ),
      plan: l(
        'You play Bb5+ with check, spoiling the early sortie. Your pieces flow naturally after that.',
        'Juegas Ab5+ con jaque y estropeas la salida temprana. Tus piezas fluyen con naturalidad después.',
      ),
      planArrows: 'f1b5',
      watch: l(
        '…c6 blocks the bishop and …Nc6 covers it. Keep developing; your lead is development, not a pawn.',
        '…c6 bloquea al alfil y …Cc6 lo cubre. Sigue desarrollando: tu ventaja es desarrollo, no un peón.',
      ),
    },
    {
      id: 'long-castle',
      line: 'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O',
      kind: 'trap',
      name: l('…O-O-O: long castle', '…O-O-O: enroque largo'),
      you: l(
        'They castle long away from your centre. Your Be3 invites …e5, and your d5 wedge will gain the space.',
        'Enrocan largo lejos de tu centro. Tu Ae3 invita …e5, y tu cuña d5 ganará el espacio.',
      ),
      plan: l(
        'You play Be3, inviting …e5. Then c4 and d5 wedge your centre — space first, grabs never.',
        'Juegas Ae3 invitando …e5. Luego c4 y d5 fijan tu centro: primero espacio, nunca agarrar.',
      ),
      planArrows: 'c1e3',
      watch: l(
        '…Qa5+ buys time with checks. Block with Bd2, then wedge d5 — your plan survives their sortie.',
        '…Da5+ gana tiempo con jaques. Bloquea con Ad2 y luego fija d5: tu plan sobrevive a la salida.',
      ),
    },
    {
      id: 'wedge-never-grab',
      line: 'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 e5 c4 Qa5+ Bd2 Bb4',
      kind: 'trap',
      name: l('…Bb4: wedge, never grab', '…Ab4: cuña, nunca agarrar'),
      you: l(
        'They develop …Bb4 after your block. Your tempting Nxe5 grab is the real trap here — refuse it.',
        'Desarrollan …Ab4 tras tu bloqueo. Tu tentadora captura Cxe5 es la trampa real aquí: recházala.',
      ),
      plan: l(
        'You play d5! every time, wedging the centre and cramping …Nc6. Your c4 pawn supports the wedge.',
        'Juegas d5! siempre, fijando el centro y estorbando …Cc6. Tu peón c4 apoya la cuña.',
      ),
      planArrows: 'd4d5',
      watch: l(
        'Nxe5?? loses to …Bxe2, Nxc6, …Re8+! by force. Space first, pawn-grabbing never.',
        'Cxe5?? pierde por fuerza ante …Axe2, Cxc6, …Te8+!. Primero espacio, nunca agarrar peones.',
      ),
    },
    {
      id: 'short-scheme',
      line: 'e4 d5 exd5 Qxd5 Nf3 Nf6 d4 c6',
      kind: 'trap',
      name: l('…c6: short-castle scheme', '…c6: esquema de enroque corto'),
      you: l(
        "They shore up d5 with …c6. Your scheme is ready: develop Be2, castle short, then c4 in that order.",
        'Refuerzan d5 con …c6. Tu esquema está listo: Ae2, enroque corto y luego c4 en ese orden.',
      ),
      plan: l(
        "You play Be2 toward short castling. Your c4, Nc3, Be3 and Qd2 follow in Greet's order.",
        'Juegas Ae2 hacia el enroque corto. Tu c4, Cc3, Ae3 y Dd2 siguen en el orden de Greet.',
      ),
      planArrows: 'f1e2',
      watch: l(
        '…Bg4 pins Nf3 later; recapture Bxf3 with your e2-bishop. …Nd5 hits Nc3/Be3, but Rfd1 is next.',
        '…Ag4 clava Cf3 después; recaptura Axf3 con tu alfil e2. …Cd5 golpea Cc3/Ae3, pero Tfd1 sigue.',
      ),
    },
    {
      id: 'topalov-g5',
      line: 'e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Nc6 c4 Nb6 Nc3 Be7 Bf4 g5',
      kind: 'trap',
      name: l('…g5?: Bg3! slips out', '…g5?: ¡Ag3! se escapa'),
      you: l(
        'They overextend with …g5, hoping your bishop is trapped on f4. Your bishop slips away instead.',
        'Se sobreextienden con …g5 esperando atrapar tu alfil en f4. Tu alfil se escapa en cambio.',
      ),
      plan: l(
        'You play Bg3! at once, offering a pawn for initiative. After …g4, Ne5! frees your pieces.',
        'Juegas Ag3! enseguida ofreciendo un peón por iniciativa. Tras …g4, ¡Ce5! libera tus piezas.',
      ),
      planArrows: 'f4g3',
      watch: l(
        '…Qxd4 meets c5! with huge initiative; Bxc7?? loses your bishop to …Qxc7. Do not grab.',
        '…Dxd4 recibe c5! con enorme iniciativa; Axc7?? pierde tu alfil ante …Dxc7. No agarres.',
      ),
    },
  ],
}
