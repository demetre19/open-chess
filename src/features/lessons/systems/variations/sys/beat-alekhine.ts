import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-alekhine',
  root: {
    you: l(
      'You chase their knight with e5, build d4 and keep your big centre. Their escape route decides whether you squeeze, wedge or strike.',
      'Persigues al caballo rival con e5, construyes d4 y mantienes tu gran centro. Su vía de escape decide si aprietas, clavas la cuña o golpeas.',
    ),
    plan: l(
      'You play Nf3, recapture Nxe5 and castle. Refuse freeing trades: retreat Nf3, wedge with c5 or Ng5, and punish pawn grabs.',
      'Juegas Cf3, recapturas Cxe5 y enrocas. Rechaza cambios liberadores: retírate con Cf3, clava c5 o Cg5 y castiga las capturas de peón.',
    ),
    planArrows: 'e2e4 g1f3',
  },
  nodes: [
    {
      id: 'pin',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4',
      name: l('…Bg4: the pin', '…Ag4: la clavada'),
      you: l(
        'They pin your Nf3 and eye …Bxf3, hoping your centre loosens. Your space is worth more than the pin — you already lead in territory.',
        'Clavan tu Cf3 y miran …Axf3, esperando que tu centro se afloje. Tu espacio vale más que la clavada: ya dominas el territorio.',
      ),
      plan: l(
        'You play Be2, breaking the pin while connecting your rooks. Keep h3 for later, when chasing the bishop gains a tempo.',
        'Juegas Ae2, rompes la clavada y conectas tus torres. Guarda h3 para cuando perseguir al alfil gane un tiempo.',
      ),
      planArrows: 'f1e2',
      watch: l(
        '…Bxf3 can trade their bishop, but your recapture keeps your centre. Do not waste h3 too early.',
        '…Axf3 puede cambiar su alfil, pero tu recaptura mantiene el centro. No gastes h3 demasiado pronto.',
      ),
    },
    {
      id: 'schmid',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6',
      name: l('…Nb6: Schmid sideline', '…Cb6: variante Schmid'),
      you: l(
        'They retreat the knight to b6, hoping your knight trade frees them. You keep the wedge in place and fix the knight out wide.',
        'Retiran el caballo a b6 esperando que tu cambio los libere. Mantienes la cuña en su sitio y fijas al caballo en el borde.',
      ),
      plan: l(
        'You play a4! fixing the knight, then Nc3. After …a5 and …dxe5 you recapture Nxe5 and keep your d4 tension.',
        'Juegas a4! fijando al caballo, luego Cc3. Tras …a5 y …dxe5 recapturas Cxe5 y mantienes la tensión en d4.',
      ),
      planArrows: 'a2a4',
      watch: l(
        '…a5 stops a4 working twice, and …dxe5 invites a knight recapture. Avoid direct trades that give them air.',
        '…a5 impide que a4 funcione dos veces, y …dxe5 invita a recapturar con el caballo. Evita cambios directos que les den aire.',
      ),
    },
    {
      id: 'capture',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5',
      name: l('…dxe5: main capture', '…dxe5: captura principal'),
      you: l(
        'They take your e5 pawn and open the d-file for themselves. Your knight recapture keeps the centre tense instead of freeing them.',
        'Toman tu peón de e5 y abren la columna d para ellos. Tu recaptura con el caballo mantiene la tensión central en vez de liberarlos.',
      ),
      plan: l(
        'You recapture Nxe5, not dxe5. Your knight stays strong on e5 and your d4 pawn still presses their centre.',
        'Recapturas Cxe5, no dxe5. Tu caballo sigue fuerte en e5 y tu peón de d4 aún presiona su centro.',
      ),
      planArrows: 'f3e5',
      watch: l(
        '…c6 and …g6 are their main defences. Against …c6 you develop Be2; against …g6 Bc4 eyes f7.',
        '…c6 y …g6 son sus defensas principales. Contra …c6 desarrollas Ae2; contra …g6 Ac4 mira f7.',
      ),
    },
    {
      id: 'main-c6',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6',
      name: l('…c6: the solid shell', '…c6: la coraza sólida'),
      you: l(
        'They support …Nb6 and …d5 with c6, keeping the centre closed for now. Your space edge remains, but you must develop patiently.',
        'Apoyan …Cb6 y …d5 con c6 y mantienen el centro cerrado por ahora. Tu ventaja de espacio sigue, pero debes desarrollar con paciencia.',
      ),
      plan: l(
        'You play Be2 and O-O. After …Bf5 and …Nd7 you retreat Nf3 rather than trading your strong e5 knight.',
        'Juegas Ae2 y O-O. Tras …Af5 y …Cd7 te retiras con Cf3 en vez de cambiar tu fuerte caballo de e5.',
      ),
      planArrows: 'f1e2',
      watch: l(
        '…Nd7 attacks your e5 knight and offers exchanges. Your retreat Nf3 refuses them and keeps the squeeze.',
        '…Cd7 ataca tu caballo de e5 y ofrece cambios. Tu retirada Cf3 los rechaza y mantiene la presión.',
      ),
    },
    {
      id: 'nd7-retreat',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5 O-O Nd7',
      name: l("…Nd7: retreat, don't trade", '…Cd7: retírate, no cambies'),
      you: l(
        'They attack your e5 knight and hope you trade into their freed pieces. Your knight looks beaten back, yet your centre stays wedged.',
        'Atacan tu caballo de e5 y esperan que cambies hacia sus piezas liberadas. Tu caballo parece retroceder, pero el centro sigue clavado.',
      ),
      plan: l(
        'You retreat Nf3!, then c4 and Nc3. No freeing exchange, no drama — your space edge simply remains on their side of the board.',
        'Te retiras con Cf3!, luego c4 y Cc3. Sin cambio liberador ni drama: tu ventaja de espacio permanece en su lado del tablero.',
      ),
      planArrows: 'e5f3',
      watch: l(
        '…Nxe5 would release their cramped bishops. Keep refusing until c4 and Nc3 make your advantage comfortable.',
        '…Cxe5 liberaría a sus alfiles encerrados. Sigue rechazando hasta que c4 y Cc3 hagan cómoda tu ventaja.',
      ),
    },
    {
      id: 'kengis',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6',
      name: l('…g6: Kengis fianchetto', '…g6: fianchetto Kengis'),
      you: l(
        'They fianchetto against your centre while your knight sits on e5. Your bishops can aim at f7 before their king settles.',
        'Hacen el fianchetto contra tu centro mientras tu caballo está en e5. Tus alfiles pueden apuntar a f7 antes de que su rey se asiente.',
      ),
      plan: l(
        'You play Bc4, then O-O and Re1. After …c6 and …Bg7, Bb3 keeps your bishop safe and central.',
        'Juegas Ac4, luego O-O y Te1. Tras …c6 y …Ag7, Ab3 mantiene tu alfil seguro y central.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…c6 supports d5 and may gain space with …b5. Your Bb3 and c4 clamp keep their knight passive.',
        '…c6 apoya d5 y puede ganar espacio con …b5. Tu Ab3 y c4 mantienen pasivo a su caballo.',
      ),
    },
    {
      id: 'emms',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 c6',
      name: l('…c6 Emms: space first', '…c6 Emms: espacio primero'),
      you: l(
        'They build the Emms shell with …c6, supporting …Nb6 and a …d5 break. Your centre is strong, so you grab space before they challenge it.',
        'Construyen la coraza Emms con …c6, apoyando …Cb6 y una ruptura …d5. Tu centro es fuerte: gana espacio antes de que lo desafíen.',
      ),
      plan: l(
        'You play c4 at once! Do not allow …dxe5 ideas first. After …Nb6 your Ng5 hits f7 and forces their bishop to declare itself.',
        'Juegas c4 enseguida. No permitas primero ideas con …dxe5. Tras …Cb6 tu Cg5 golpea f7 y obliga a su alfil a declararse.',
      ),
      planArrows: 'c2c4',
      watch: l(
        '…Nb6 eyes your c4 pawn. Ng5 is your answer — it keeps every tempo on their side.',
        '…Cb6 mira tu peón de c4. Cg5 es tu respuesta: mantiene cada tempo en su lado.',
      ),
    },
    {
      id: 'emms-ng5',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 c6 c4 Nb6',
      name: l('…Nb6: strike with Ng5', '…Cb6: golpea con Cg5'),
      you: l(
        'They retreat to b6 and eye your c4 pawn. You ignore the hint and hit the soft f7 square before their bishop finds cover.',
        'Retroceden a b6 y miran tu peón de c4. Ignoras la insinuación y golpeas f7, casilla blanda, antes de que su alfil encuentre cobertura.',
      ),
      plan: l(
        'You play Ng5!, attacking f7. After …Bxe2 Qxe2 your queen recaptures actively and your pieces stay coordinated.',
        'Juegas Cg5!, atacando f7. Tras …Axe2 Dxe2 tu dama recaptura con actividad y tus piezas quedan coordinadas.',
      ),
      planArrows: 'f3g5',
      watch: l(
        '…h6 chases your knight and …dxe5 frees their centre. After Nf3 and dxe5 your bishops open with tempo.',
        '…h6 persigue a tu caballo y …dxe5 libera su centro. Tras Cf3 y dxe5 tus alfiles se abren con tempo.',
      ),
    },
    {
      id: 'early-break',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5',
      name: l('…dxe5: the early break', '…dxe5: la ruptura temprana'),
      you: l(
        'They break at once and trade bishops after your recapture. The centre opens, but your lead in activity gives you exact tactics.',
        'Rompen enseguida y cambiarán alfiles tras tu recaptura. El centro se abre, pero tu ventaja de actividad te da tácticas exactas.',
      ),
      plan: l(
        'You recapture Nxe5. After …Bxe2 Qxe2, watch f7: a careless …Nd7 lets your knight strike there next.',
        'Recapturas Cxe5. Tras …Axe2 Dxe2 vigila f7: un descuidado …Cd7 permite que tu caballo golpee allí.',
      ),
      planArrows: 'f3e5',
      watch: l(
        '…Bxe2 removes a bishop for you, but opens lines your queen uses. Calculate Nxf7 only when their knight walks to d7.',
        '…Axe2 te quita un alfil, pero abre líneas que usa tu dama. Calcula Cxf7 solo cuando su caballo pase a d7.',
      ),
    },
    {
      id: 'solid-e6',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6',
      name: l('…e6: the solid build-up', '…e6: la preparación sólida'),
      you: l(
        'They support d5 and prepare …Be7, aiming for a normal centre. Your lead in space means you develop and castle before any break.',
        'Apoyan d5 y preparan …Ae7 buscando un centro normal. Tu ventaja de espacio permite desarrollar y enrocar antes de cualquier ruptura.',
      ),
      plan: l(
        'You play O-O, then c4 and Nc3. Your Be3 follows, ready to meet …d5 with the c5 wedge.',
        'Juegas O-O, luego c4 y Cc3. Tu Ae3 sigue, listo para responder a …d5 con la cuña c5.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…d5 is their freeing break. Your answer is not capture — it is c5!, wedging past the pawn.',
        '…d5 es su ruptura liberadora. Tu respuesta no es capturar: es c5!, clavando la cuña más allá del peón.',
      ),
    },
    {
      id: 'd5-break',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5',
      kind: 'trap',
      name: l('…d5?!: the faulty break', '…d5?!: la ruptura errónea'),
      you: l(
        'They break with …d5?! and offer pawn trades to free their pieces. Your c-pawn can ignore d5 and wedge deep into their camp.',
        'Rompen con …d5?! y ofrecen cambios de peones para liberar sus piezas. Tu peón de c puede ignorar d5 y clavarse en su campamento.',
      ),
      plan: l(
        'You push c5! past the d5 pawn. After …Bxf3 your g-pawn recapture, not your bishop, is the point of the line.',
        'Empujas c5! más allá del peón de d5. Tras …Axf3 tu recaptura con el peón g, no con el alfil, es el punto de la línea.',
      ),
      planArrows: 'c4c5',
      watch: l(
        '…Bxf3 is forced pressure on your knight. Recapturing with the pawn keeps both bishops and opens your g-file.',
        '…Axf3 es presión forzada sobre tu caballo. Recapturar con el peón mantiene ambos alfiles y abre tu columna g.',
      ),
    },
    {
      id: 'gxf3',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 c5 Bxf3',
      name: l('…Bxf3: recapture with pawn', '…Axf3: recaptura con peón'),
      you: l(
        'They trade on f3 hoping your bishop recapture lets them breathe. Your pawn recapture opens the g-file and fixes their structure.',
        'Cambian en f3 esperando que tu recaptura con el alfil les dé respiro. Tu recaptura con el peón abre la columna g y fija su estructura.',
      ),
      plan: l(
        'You recapture gxf3!, never Bxf3. Then f4 seals your kingside space while their b6 knight drops back passively.',
        'Recapturas gxf3!, nunca Axf3. Luego f4 sella tu espacio de rey mientras su caballo de b6 retrocede pasivo.',
      ),
      planArrows: 'g2f3',
      watch: l(
        '…Nc8 retreats passively after the pawn recapture. …Nc4 looks bold, but your bishop wins that pawn back.',
        '…Cc8 retrocede pasivo tras la recaptura con peón. …Cc4 parece audaz, pero tu alfil recupera ese peón.',
      ),
    },
    {
      id: 'nc8',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 c5 Bxf3 gxf3 Nc8',
      name: l('…Nc8: passive retreat', '…Cc8: retirada pasiva'),
      you: l(
        'They retreat the b6 knight to c8, accepting passivity after gxf3. Your bishops remain a pair and your centre stays dominant.',
        'Retiran el caballo de b6 a c8 aceptando pasividad tras gxf3. Tus alfiles siguen en pareja y tu centro domina.',
      ),
      plan: l(
        'You play f4, fixing their structure and sealing your kingside space. Your g-file and bishops keep the pressure without hurry.',
        'Juegas f4, fijando su estructura y sellando tu espacio de rey. Tu columna g y tus alfiles mantienen la presión sin prisa.',
      ),
      planArrows: 'f3f4',
      watch: l(
        'Their knight on c8 blocks development. Your advantage grows by improving pieces, not by opening the centre for them.',
        'Su caballo en c8 bloquea el desarrollo. Tu ventaja crece mejorando piezas, no abriendo el centro para ellos.',
      ),
    },
    {
      id: 'nc4-raid',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3 d5 c5 Bxf3 gxf3 Nc4',
      kind: 'trap',
      name: l('…Nc4?!: the pawn raid', '…Cc4?!: la incursión al peón'),
      you: l(
        'They lunge into your centre with …Nc4?!, grabbing at your space. The knight is bait: your bishop and queen win the pawn cleanly.',
        'Saltan a tu centro con …Cc4?! agarrando tu espacio. El caballo es cebo: tu alfil y tu dama ganan el peón limpiamente.',
      ),
      plan: l(
        'You play Bxc4! dxc4 Qa4. The fourth rank attacks their new c4 pawn before any defender arrives to save it.',
        'Juegas Axc4! dxc4 Da4. La cuarta fila ataca su nuevo peón de c4 antes de que llegue un defensor.',
      ),
      planArrows: 'e2c4',
      watch: l(
        'Calculate the recapture order first. If you hesitate, their knight escapes; taking twice wins a pawn.',
        'Calcula primero el orden de recapturas. Si dudas, su caballo escapa; tomando dos veces ganas un peón.',
      ),
    },
    {
      id: 'wedge-grab',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Nb6 a4 a5 Nc3 dxe5 Nxe5 N8d7 Bf4 c6 Bd3 Nf6 Nf3 g6 d5 cxd5',
      kind: 'trap',
      name: l('…cxd5: grab the wedge', '…cxd5: agarra la cuña'),
      you: l(
        'They grab your d5 wedge pawn with …cxd5?, cracking their own shelter. Your knight lands on b5 with forks and the open c-file.',
        'Agarran tu peón cuña de d5 con …cxd5?, agrietando su propio refugio. Tu caballo llega a b5 con horquillas y la columna c abierta.',
      ),
      plan: l(
        'You crush with Nb5!. It attacks a7 and threatens Nc7+, forking king and rook while their king stands stranded centrally.',
        'Aplastas con Cb5!. Ataca a7 y amenaza Cc7+, horquilla a rey y torre mientras su rey queda varado en el centro.',
      ),
      planArrows: 'c3b5',
      watch: l(
        "Their d5 pawn blocks their king's escape. Your Nc7+ fork threat makes the grab collapse at once.",
        'Su peón en d5 bloquea la salida de su rey. Tu amenaza de horquilla Cc7+ hace que la captura colapse al instante.',
      ),
    },
    {
      id: 'king-grab',
      line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 dxe5 Nxe5 Bxe2 Qxe2 Nd7 Nxf7 Kxf7',
      kind: 'trap',
      name: l('…Kxf7: grab at f7', '…Rxf7: agarra en f7'),
      you: l(
        'They grab your knight on f7 with the king, walking into the open centre. Your queen checks drive that king further from shelter.',
        'Agarran tu caballo en f7 con el rey y caminan al centro abierto. Tus jaques de dama empujan a ese rey lejos del refugio.',
      ),
      plan: l(
        'You hunt with Qh5+!. The king has no safe square nearby, and your pieces swarm the open diagonals before castling dreams.',
        'Cazas con Dh5+!. El rey no tiene casilla segura cerca y tus piezas invaden las diagonales abiertas antes de soñar con enrocar.',
      ),
      planArrows: 'e2h5',
      watch: l(
        'This strike works because both light-squared bishops are gone. Check first; only then calculate the hunt.',
        'Este golpe funciona porque ambos alfiles de casillas claras desaparecieron. Da jaque primero; solo entonces calcula la caza.',
      ),
    },
  ],
}
