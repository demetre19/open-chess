import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess Caro-Kann videos (transcripts caro-kann__ebfzL_GwiIE,
// caro-kann__rmbU97iftC8), Levy Rozman "How to Win at Chess" volumes 1–2, and
// "Chess Openings for Beginners". All teaching text is original.

const CARO_START = after('e4 c6 d4 d5')
const EXCHANGE = after('e4 c6 d4 d5 exd5 cxd5')
const CLASSICAL = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4')
const EXCHANGE_MODEL = after('e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6 Nc3 Nf6 Bf4 Bf5 Be2 e6 O-O Be7')
const ADVANCE = after('e4 c6 d4 d5 e5')
const ADVANCE_PRESSURE = after('e4 c6 d4 d5 e5 c5 Nf3 Nc6')
const ADVANCE_PIN = after('e4 c6 d4 d5 e5 c5 Nf3 Nc6 c3 Bg4 Be2 e6')
const PANOV_CHOICE = after('e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 Bd3')
const PANOV_CAPTURED = after('e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 Bd3 dxc4 Bxc4')
const TARTAKOWER_CHOICE = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+')
const BISHOP_H4 = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4')
const PRETRAP = after('e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Qe2')
const TRAP_POSITION = after('e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Qe2 Ngf6')
const FANTASY = after('e4 c6 d4 d5 f3 dxe4 fxe4')
const FANTASY_TAKE = after('e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5')
const FANTASY_G3 = after('e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3')
const FANTASY_QE2 = after('e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2')
const INITIAL = after('')
const EXCHANGE_BISHOP_CHOICE = after('e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6 Nc3 Nf6 Bf4')

const CARO_CLASSICAL_LINE = 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 Bd3 Bxd3 Qxd3 e6 O-O Ngf6'
const CARO_CLASSICAL_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Take your share of the centre; c6 is the bodyguard.', 'Toma tu parte del centro; c6 es el guardaespaldas.'),
  5: l('When the knight defends e4, exchange it instead of defending d5 forever.', 'Cuando el caballo defiende e4, cámbialo en vez de defender d5 para siempre.'),
  7: l('The bishop escapes before …e6 closes its diagonal.', 'El alfil escapa antes de que …e6 cierre su diagonal.'),
  9: l('The knight attacked f5: drop back while keeping the active diagonal.', 'El caballo atacó f5: retrocede manteniendo la diagonal activa.'),
  11: l('Develop without blocking anything; from d7 the knight also supports f6.', 'Desarrolla sin bloquear nada; desde d7 el caballo también apoya f6.'),
  13: l('Trade when White’s bishop is the more dangerous minor piece.', 'Cambia cuando el alfil blanco es la pieza menor más peligrosa.'),
  15: l('Only now close the chain — the bishop already did its work outside.', 'Solo ahora cierra la cadena: el alfil ya trabajó fuera.'),
  17: l('Finish development and challenge e4; castling comes next.', 'Termina el desarrollo y desafía e4; el enroque viene después.'),
}
const CARO_ADVANCE_LINE = 'e4 c6 d4 d5 e5 c5 c3 Nc6 Nf3 cxd4 cxd4 Bg4 Be2 e6 O-O Nge7 Na3 Nf5'
const CARO_ADVANCE_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Claim the centre and make White’s space grab cost something.', 'Ocupa el centro y haz que la búsqueda de espacio blanca cueste algo.'),
  5: l('Attack d4 immediately; the base matters more than the proud e5 pawn.', 'Ataca d4 de inmediato; la base importa más que el orgulloso peón e5.'),
  7: l('Add a second attacker to d4 while developing.', 'Añade un segundo atacante contra d4 mientras desarrollas.'),
  9: l('Remove the base before White completes its support.', 'Elimina la base antes de que las blancas completen su apoyo.'),
  11: l('The bishop comes out before …e6 and pins a defender of d4.', 'El alfil sale antes de …e6 y clava a un defensor de d4.'),
  13: l('Now build the solid wall; the bishop is already active.', 'Ahora construye el muro sólido; el alfil ya está activo.'),
  15: l('The knight heads for f5, where it joins the attack on d4.', 'El caballo viaja a f5, donde se suma al ataque contra d4.'),
  17: l('Land on f5 and pressure d4 with almost every piece.', 'Instálate en f5 y presiona d4 con casi todas las piezas.'),
}
const CARO_EXCHANGE_LINE = 'e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6 Nc3 Nf6 Bf4 Bf5 Be2 e6 O-O Be7'
const CARO_EXCHANGE_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Claim the centre; White must now decide the structure.', 'Ocupa el centro; las blancas deben decidir ahora la estructura.'),
  5: l('Recapture with the pawn and keep a central strongpoint.', 'Recaptura con el peón y conserva un punto fuerte central.'),
  7: l('Develop toward the centre and prepare pressure on d4.', 'Desarrolla hacia el centro y prepara presión sobre d4.'),
  9: l('Develop the knight before deciding where the bishops belong.', 'Desarrolla el caballo antes de decidir dónde van los alfiles.'),
  11: l('Bring the bishop outside before …e6 locks it in.', 'Saca el alfil antes de que …e6 lo encierre.'),
  13: l('Now close the structure with a healthy, active bishop already outside.', 'Ahora cierra la estructura con un alfil sano ya fuera.'),
  15: l('Finish the kingside simply; castling is the next move.', 'Termina el flanco de rey con sencillez; el enroque es la próxima jugada.'),
}
const CARO_PANOV_LINE = 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 Bd3 dxc4 Bxc4 O-O'
const CARO_PANOV_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Claim the centre; White must now decide the structure.', 'Ocupa el centro; las blancas deben decidir ahora la estructura.'),
  5: l('Recapture with the pawn and keep a central strongpoint.', 'Recaptura con el peón y conserva un punto fuerte central.'),
  7: l('Meet c4 with development and pressure on the centre, not panic.', 'Responde a c4 con desarrollo y presión central, no con pánico.'),
  9: l('Support d5 while opening the dark bishop.', 'Apoya d5 mientras abres el alfil de casillas negras.'),
  11: l('Develop the bishop and prepare to castle before touching the tension.', 'Desarrolla el alfil y prepara el enroque antes de tocar la tensión.'),
  13: l('Capture only when Bxc4 costs White a tempo and leaves d4 isolated.', 'Captura solo cuando Axc4 cuesta un tiempo a las blancas y deja d4 aislado.'),
  15: l('Castle, then blockade and attack the isolated d4 pawn.', 'Enrócate y luego bloquea y ataca el peón aislado de d4.'),
}
const CARO_TWO_KNIGHTS_LINE = 'e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6'
const CARO_TWO_KNIGHTS_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Claim the centre even when White keeps the d-pawn at home.', 'Ocupa el centro aunque las blancas dejen el peón d en casa.'),
  5: l('Pin the knight before it can jump into e4 or e5.', 'Clava al caballo antes de que pueda saltar a e4 o e5.'),
  7: l('Exchange when challenged; your structure and development matter more than the bishop pair here.', 'Cambia cuando te desafíen; aquí tu estructura y desarrollo importan más que la pareja de alfiles.'),
  9: l('Build the solid wall now that the bishop is already outside.', 'Construye ahora el muro sólido, con el alfil ya fuera.'),
  11: l('Develop, attack the queen’s central ideas, and prepare to resolve e4.', 'Desarrolla, incomoda los planes centrales de la dama y prepara resolver e4.'),
}
const CARO_FANTASY_LINE = 'e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1'
const CARO_FANTASY_NOTES = {
  1: l('Support …d5 before White can attack it.', 'Apoya …d5 antes de que las blancas puedan atacarlo.'),
  3: l('Claim the centre; White must now decide the structure.', 'Ocupa el centro; las blancas deben decidir ahora la estructura.'),
  5: l('Take the centre pawn before f3 can support it for free.', 'Toma el peón central antes de que f3 lo sostenga gratis.'),
  7: l('Counter in the centre while White’s king diagonal is loose.', 'Contraataca en el centro mientras la diagonal del rey blanco está floja.'),
  9: l('Use the opened diagonal at once: the check is the whole point.', 'Usa la diagonal abierta de inmediato: el jaque es toda la clave.'),
  11: l('Win the pawn back with check and keep White’s king in the centre.', 'Recupera el peón con jaque y mantén al rey blanco en el centro.'),
  13: l('Collect the loose rook exposed by the queen diagonal.', 'Cobra la torre floja que expuso la diagonal de dama.'),
}


export const CARO_KANN_INFO: SystemInfo = {
  id: 'caro-kann',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Caro-Kann Defence', es: 'Defensa Caro-Kann' },
  tagline: {
    en: 'A rock-solid centre — and a bishop that escapes first',
    es: 'Un centro sólido como una roca, y un alfil que escapa primero',
  },
}

export const CARO_KANN: Lesson[] = [
  {
    id: 'caro-kann-setup',
    category: 'systems',
    system: 'caro-kann',
    level: 1,
    side: 'b',
    title: l('Build the Caro from move one', 'Construye la Caro desde la primera jugada'),
    intro: l(
      'You will build the Caro-Kann with your own hands: guided first, then from memory, then against the five White tries you actually meet.',
      'Construirás la Caro-Kann con tus propias manos: primero guiado, luego de memoria y después contra las cinco opciones blancas que realmente verás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(CARO_CLASSICAL_LINE),
        text: l(
          'This is one finished Caro: the centre is exchanged, the light bishop escaped before …e6 and did its work, and the knights attack e4 behind a rock-solid wall. Now build it.',
          'Esta es una Caro terminada: centro cambiado, el alfil claro escapó antes de …e6 e hizo su trabajo, y los caballos atacan e4 tras un muro sólido como roca. Ahora constrúyela.',
        ),
        arrows: arrows('route', 'c8f5 f5g6'),
        marks: marks('key', 'e4 e6'),
      },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'guided', line: CARO_CLASSICAL_LINE, notes: CARO_CLASSICAL_NOTES, text: l('Against the Classical knight, follow the arrows and build the main Caro setup.', 'Contra el caballo clásico, sigue las flechas y construye la estructura principal de la Caro.') },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_CLASSICAL_LINE, notes: CARO_CLASSICAL_NOTES, text: l('Now build the Classical setup from memory.', 'Ahora construye la estructura clásica de memoria.') },
      {
        kind: 'quiz',
        fen: CLASSICAL,
        text: l('Why should …Bf5 come before …e6 in the Caro?', '¿Por qué …Af5 debe venir antes que …e6 en la Caro?'),
        options: [
          l('Because …e6 would lock the bishop behind its own pawn chain', 'Porque …e6 encerraría al alfil detrás de su propia cadena'),
          l('Because …Bf5 wins the e4 pawn immediately', 'Porque …Af5 gana el peón e4 inmediatamente'),
          l('Because …e6 is illegal until Black castles', 'Porque …e6 es ilegal hasta que las negras enrocan'),
        ],
        answer: 0,
        why: l(
          'The move order is the Caro’s luxury: bishop outside first, then the …e6 wall. Reverse it and you have voluntarily built the French bad bishop.',
          'El orden es el lujo de la Caro: primero el alfil fuera, luego el muro …e6. Inviértelo y habrás construido voluntariamente el mal alfil francés.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('threat', 'e7e6')],
      },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'guided', line: CARO_ADVANCE_LINE, notes: CARO_ADVANCE_NOTES, text: l('White grabs space with the Advance. Follow the arrows: attack the chain, then develop.', 'Las blancas ganan espacio con el Avance. Sigue las flechas: ataca la cadena y luego desarrolla.') },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_ADVANCE_LINE, notes: CARO_ADVANCE_NOTES, text: l('The Advance setup from memory: hit d4, bishop out, knight to f5.', 'La estructura contra el Avance de memoria: golpea d4, alfil fuera y caballo a f5.') },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_EXCHANGE_LINE, notes: CARO_EXCHANGE_NOTES, text: l('White chooses the Exchange. From memory: bishop outside first, then …e6.', 'Las blancas eligen el Cambio. De memoria: primero el alfil fuera, luego …e6.') },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_PANOV_LINE, notes: CARO_PANOV_NOTES, text: l('White tries the Panov. From memory: develop, then capture when it isolates d4.', 'Las blancas prueban el Panov. De memoria: desarrolla y captura cuando aisle d4.') },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_TWO_KNIGHTS_LINE, notes: CARO_TWO_KNIGHTS_NOTES, text: l('White uses the Two Knights. From memory: pin, exchange, then build the wall.', 'Las blancas usan los Dos Caballos. De memoria: clava, cambia y construye el muro.') },
      {
        kind: 'concept',
        fen: after(CARO_CLASSICAL_LINE),
        text: l(
          'You have built the Caro five ways. …c6 and …d5 never change; against Nc3 exchange and develop, against e5 hit d4, against cxd5 keep the bishop free, and against Panov or the Two Knights use timing.',
          'Construiste la Caro de cinco maneras. …c6 y …d5 no cambian nunca; contra Cc3 cambia y desarrolla, contra e5 golpea d4, contra cxd5 mantén libre el alfil, y contra Panov o Dos Caballos usa el momento justo.',
        ),
        marks: marks('key', 'c6 e4 e6'),
      },
    ],
  },
  {
    id: 'caro-kann-1',
    category: 'systems',
    system: 'caro-kann',
    level: 2,
    side: 'b',
    title: l('Caro-Kann: the c6 idea', 'Caro-Kann: la idea de c6'),
    intro: l(
      'The Caro-Kann builds a centre pawn with a bodyguard. Learn why …c6 comes first, why the light-squared bishop leaves before …e6, and how to answer White’s three choices.',
      'La Caro-Kann construye un peón central con guardaespaldas. Aprende por qué …c6 va primero, por qué el alfil de casillas claras sale antes de …e6 y cómo responder a las tres opciones blancas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CARO_START,
        text: l(
          '…c6 is not passive. It is a bodyguard for …d5: your pawn enters the centre already protected, attacks e4 and forces White to decide — push, capture or defend.',
          '…c6 no es pasivo. Es un guardaespaldas para …d5: tu peón entra al centro ya protegido, ataca e4 y obliga a las blancas a decidir: avanzar, capturar o defender.',
        ),
        arrows: [...arrows('plan', 'c6d5'), ...arrows('threat', 'd5e4')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: EXCHANGE,
        text: l(
          'If White captures, you recapture with the c-pawn and keep a pawn in the centre. Unlike the French, your c8 bishop is still outside the cage — that freedom is the Caro’s big reward.',
          'Si las blancas capturan, retomas con el peón c y mantienes un peón en el centro. A diferencia de la Francesa, tu alfil de c8 sigue fuera de la jaula: esa libertad es el gran premio de la Caro.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'e7e6')],
      },
      {
        kind: 'quiz',
        fen: CARO_START,
        text: l('Why does Black prepare …d5 with …c6 instead of playing a developing move first?', '¿Por qué las negras preparan …d5 con …c6 en vez de desarrollar primero una pieza?'),
        options: [
          l('So exd5 can be met by cxd5, keeping a protected central pawn', 'Para responder a exd5 con cxd5 y mantener un peón central protegido'),
          l('Because the c6 pawn attacks the d4 pawn', 'Porque el peón de c6 ataca al peón de d4'),
          l('To prepare queenside castling immediately', 'Para preparar el enroque largo de inmediato'),
        ],
        answer: 0,
        why: l(
          'The pawn structure is the opening. …c6 supports d5 in advance, so an exchange does not drag your queen or a piece into the centre. The price is real too: c6 takes away the b8 knight’s favourite square.',
          'La estructura de peones es la apertura. …c6 sostiene d5 por adelantado, así que un cambio no arrastra tu dama ni una pieza al centro. El precio también es real: c6 quita al caballo de b8 su casilla favorita.',
        ),
        arrows: arrows('key', 'c6d5'),
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'concept',
        fen: CLASSICAL,
        text: l(
          'When White defends e4 with a knight, take it. You do not cling to d5 and passively defend; you exchange centres, then challenge White’s knight with …Nf6 or develop actively with …Bf5.',
          'Cuando las blancas defienden e4 con un caballo, captúralo. No te aferras a d5 defendiendo pasivamente; cambias los centros y luego desafías su caballo con …Cf6 o te desarrollas activamente con …Af5.',
        ),
        arrows: arrows('key', 'd5e4'),
        marks: marks('key', 'e4'),
      },
      {
        kind: 'concept',
        fen: EXCHANGE_MODEL,
        text: l(
          'The dream Exchange setup: knights out, the light bishop developed before …e6, then …Be7 and castling. Black is solid, harmonious, and has no passive piece to solve later.',
          'La estructura soñada del Cambio: caballos fuera, alfil claro desarrollado antes de …e6, luego …Ae7 y enroque. Las negras están sólidas, armoniosas y sin ninguna pieza pasiva que resolver después.',
        ),
        arrows: arrows('route', 'c8f5 f8e7'),
        marks: marks('key', 'f5'),
      },
      {
        kind: 'quiz',
        fen: EXCHANGE,
        text: l('Why should the light-squared bishop usually come out before you play …e6?', '¿Por qué el alfil de casillas claras debería salir normalmente antes de jugar …e6?'),
        options: [
          l('Because …e6 locks it behind your own pawn chain', 'Porque …e6 lo encierra detrás de tu propia cadena de peones'),
          l('Because the bishop must guard the c6 pawn', 'Porque el alfil debe defender el peón de c6'),
          l('Because bishops cannot move after castling', 'Porque los alfiles no pueden moverse después del enroque'),
        ],
        answer: 0,
        why: l(
          'Move order is the whole trick. …Bf5 or …Bg4 first, then …e6: the bishop lives outside the chain while the pawn structure stays solid. Reverse the order and you have created a French-style bad bishop for free.',
          'El orden de las jugadas es todo el truco. Primero …Af5 o …Ag4, luego …e6: el alfil vive fuera de la cadena mientras la estructura sigue sólida. Invierte el orden y habrás creado gratis un mal alfil estilo Francesa.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('threat', 'e7e6')],
      },
      {
        kind: 'concept',
        fen: ADVANCE,
        text: l(
          'The Advance grab for space looks scary because …Nf6 is impossible. Do not retreat into passivity: hit the chain immediately with …c5 before White glues it together with c3.',
          'El Avance, que busca espacio, parece temible porque …Cf6 es imposible. No te retires a la pasividad: golpea la cadena de inmediato con …c5 antes de que las blancas la peguen con c3.',
        ),
        arrows: arrows('plan', 'c6c5'),
        marks: [...marks('key', 'd4'), ...marks('weak', 'e5')],
      },
      {
        kind: 'puzzle',
        fen: ADVANCE,
        text: l('White has just pushed e5. Counterattack the base of the pawn chain right now.', 'Las blancas acaban de avanzar e5. Contraataca ahora mismo la base de la cadena de peones.'),
        moves: uci(ADVANCE, 'c5'),
        why: l(
          '…c5! uses the c-pawn a second time, but for a purpose: it attacks d4 before White is ready. If White exchanges, the whole centre becomes loose; if not, your pressure keeps growing.',
          '¡…c5! usa el peón c por segunda vez, pero con un propósito: ataca d4 antes de que las blancas estén listas. Si cambian, todo su centro queda flojo; si no, tu presión sigue creciendo.',
        ),
        arrows: [...arrows('plan', 'c5d4'), ...arrows('threat', 'f7f6')],
        marks: marks('weak', 'd4 e5'),
      },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_EXCHANGE_LINE, notes: CARO_EXCHANGE_NOTES, text: l('Rebuild the Exchange model from the first move, without arrows.', 'Reconstruye el modelo del Cambio desde la primera jugada, sin flechas.') },
      {
        kind: 'puzzle',
        fen: EXCHANGE_BISHOP_CHOICE,
        text: l('White has just developed Bf4. Use the Caro move order before the door closes.', 'Las blancas acaban de desarrollar Af4. Usa el orden de la Caro antes de que se cierre la puerta.'),
        moves: uci(EXCHANGE_BISHOP_CHOICE, 'Bf5'),
        why: l(
          '…Bf5! is the whole point of the Caro: the bishop becomes active before …e6. Wait one move and the door can shut for the rest of the opening.',
          '¡…Af5! es la clave de la Caro: el alfil se activa antes de …e6. Espera una jugada y la puerta puede cerrarse durante toda la apertura.',
        ),
        arrows: arrows('key', 'c8f5'),
        marks: marks('key', 'f5'),
      },
    ],
  },
  {
    id: 'caro-kann-2',
    category: 'systems',
    system: 'caro-kann',
    level: 3,
    side: 'b',
    title: l('Caro-Kann middlegame plans', 'Planes de la Caro-Kann'),
    intro: l(
      'Once the setup is built, the Caro becomes a pressure machine: undermine the Advance chain, use the isolani in the Panov, and turn the Classical doubled pawns into a fortress.',
      'Una vez construida la estructura, la Caro se convierte en una máquina de presión: socava la cadena del Avance, usa el peón aislado del Panov y convierte los peones doblados de la Clásica en una fortaleza.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ADVANCE_PRESSURE,
        text: l(
          'Against the Advance wedge your pieces aim at d4 and e5. …Nc6 adds pressure, …Bg4 removes a defender, and only then …e6 builds your own house. Order keeps your bishop alive.',
          'Contra la cuña del Avance, tus piezas apuntan a d4 y e5. …Cc6 añade presión, …Ag4 elimina un defensor y solo después …e6 construye tu casa. El orden mantiene vivo a tu alfil.',
        ),
        arrows: [...arrows('threat', 'c6d4 c5d4'), ...arrows('route', 'c8g4')],
        marks: marks('weak', 'd4 e5'),
      },
      {
        kind: 'concept',
        fen: ADVANCE_PIN,
        text: l(
          'This is the pin plan in action: the bishop is outside before …e6, and the knight on f3 cannot move without abandoning d4. Black is not grabbing pawns yet — first every piece joins the pressure.',
          'Este es el plan de la clavada en acción: el alfil salió antes de …e6 y el caballo de f3 no puede moverse sin abandonar d4. Las negras aún no capturan peones: primero todas las piezas se suman a la presión.',
        ),
        arrows: arrows('key', 'g4f3'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'quiz',
        fen: ADVANCE_PIN,
        text: l('Why is Black often happy to exchange the bishop on f3?', '¿Por qué las negras suelen estar contentas de cambiar el alfil en f3?'),
        options: [
          l('It removes a key defender of the d4 pawn', 'Elimina un defensor clave del peón de d4'),
          l('It wins the knight for free', 'Gana el caballo gratis'),
          l('It prevents White from castling forever', 'Impide que las blancas enroquen para siempre'),
        ],
        answer: 0,
        why: l(
          'The bishop was developed with a job: pin, then sometimes capture. After …Bxf3 the d4 pawn loses a defender and White may also be left with weakened pawns. The exchange is a means to pressure the centre, not a random trade.',
          'El alfil se desarrolló con una misión: clavar y a veces capturar. Tras …Axf3, el peón de d4 pierde un defensor y las blancas pueden quedarse con peones debilitados. El cambio sirve para presionar el centro; no es un trueque al azar.',
        ),
        arrows: arrows('threat', 'g4f3'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: PANOV_CHOICE,
        text: l('White’s bishop has just stepped to d3. Make it move again while your structure stays healthy.', 'El alfil blanco acaba de ir a d3. Oblígalo a moverse otra vez mientras tu estructura sigue sana.'),
        moves: uci(PANOV_CHOICE, 'dxc4'),
        why: l(
          '…dxc4! gains a tempo because Bxc4 is forced. Just as important, White’s d4 pawn is now isolated: it must be defended for the rest of the middlegame.',
          '¡…dxc4! gana un tiempo porque Axc4 es forzado. Igual de importante: el peón blanco de d4 ahora está aislado y deberá defenderse durante todo el medio juego.',
        ),
        arrows: arrows('key', 'd5c4'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: PANOV_CAPTURED,
        text: l(
          'After the recapture, do not obsess over the c4 pawn. White’s real long-term weakness is isolated d4. Develop fast, expand with …b5 when safe, and put pieces where they blockade or attack d4.',
          'Tras la recaptura, no te obsesiones con el peón de c4. La verdadera debilidad blanca a largo plazo es el peón aislado de d4. Desarrolla rápido, expande con …b5 cuando sea seguro y coloca piezas que bloqueen o ataquen d4.',
        ),
        arrows: [...arrows('plan', 'b7b5'), ...arrows('route', 'b8c6')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'quiz',
        fen: TARTAKOWER_CHOICE,
        text: l('White has just captured your knight on f6. Why choose the quiet …exf6 recapture?', 'Las blancas acaban de capturar tu caballo en f6. ¿Por qué elegir la tranquila recaptura …exf6?'),
        options: [
          l('It keeps the king covered and leaves the light bishop free', 'Mantiene cubierto al rey y deja libre al alfil claro'),
          l('It wins White’s knight on e4', 'Gana el caballo blanco de e4'),
          l('It prevents White from developing any pieces', 'Impide que las blancas desarrollen piezas'),
        ],
        answer: 0,
        why: l(
          'The doubled f-pawns look ugly but work hard: they cover e5 and g5, while your bishop still escapes before castling. …gxf6 is the sharper, riskier branch with an open g-file — not the fortress version.',
          'Los peones doblados de f parecen feos, pero trabajan: cubren e5 y g5, mientras tu alfil sigue saliendo antes del enroque. …gxf6 es la variante más aguda y arriesgada, con columna g abierta; no la versión fortaleza.',
        ),
        arrows: arrows('key', 'e7f6'),
        marks: marks('key', 'e5 g5'),
      },
      {
        kind: 'puzzle',
        fen: BISHOP_H4,
        text: l('White is hunting your bishop with the h-pawn. Make its escape square before continuing development.', 'Las blancas cazan tu alfil con el peón h. Crea su casilla de escape antes de seguir desarrollando.'),
        moves: uci(BISHOP_H4, 'h6 h5 Bh7'),
        why: l(
          '…h6! is not slow — it is survival. After h5 the bishop drops back to h7 and stays active instead of being trapped behind enemy pawns.',
          '¡…h6! no es lento: es supervivencia. Tras h5, el alfil retrocede a h7 y sigue activo en vez de quedar atrapado detrás de los peones enemigos.',
        ),
        arrows: arrows('route', 'g6h7'),
        marks: marks('key', 'h6 h7'),
      },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_PANOV_LINE, notes: CARO_PANOV_NOTES, text: l('Rebuild the Panov path from move one until White recaptures on c4.', 'Reconstruye la ruta del Panov desde la primera jugada hasta que las blancas recapturan en c4.') },
      {
        kind: 'puzzle',
        fen: PANOV_CAPTURED,
        text: l('White has just spent a tempo recovering the pawn. Develop toward the isolani immediately.', 'Las blancas acaban de gastar un tiempo recuperando el peón. Desarrolla hacia el peón aislado de inmediato.'),
        moves: uci(PANOV_CAPTURED, 'Nc6'),
        why: l(
          '…Nc6! attacks d4 before White can consolidate. In the Panov, every developing move should ask the isolated pawn a question.',
          '¡…Cc6! ataca d4 antes de que las blancas consoliden. En el Panov, cada jugada de desarrollo debe hacerle una pregunta al peón aislado.',
        ),
        arrows: arrows('key', 'b8c6 c6d4'),
        marks: marks('weak', 'd4'),
      },
    ],
  },
  {
    id: 'caro-kann-3',
    category: 'systems',
    system: 'caro-kann',
    level: 4,
    side: 'b',
    title: l('Caro-Kann traps and tactics', 'Trampas y táctica Caro-Kann'),
    intro: l(
      'The Caro is solid, not sleepy. These tactics punish careless development and greedy pawn grabs — including the famous Nd6 smothered mate that catches even experienced players.',
      'La Caro es sólida, no adormilada. Estas tácticas castigan el desarrollo descuidado y la avaricia por peones, incluido el famoso mate ahogado de Cd6 que atrapa incluso a jugadores experimentados.',
    ),
    steps: [
      {
        kind: 'quiz',
        fen: PRETRAP,
        text: l('White’s queen protects the e4 knight. Which move keeps you out of the mate net?', 'La dama blanca protege al caballo de e4. ¿Qué jugada te mantiene fuera de la red de mate?'),
        options: [
          l('Ndf6 — challenge the knight with the correct knight', 'Ndf6 — desafiar al caballo con el caballo correcto'),
          l('Ngf6 — develop the other knight naturally', 'Ngf6 — desarrollar el otro caballo naturalmente'),
          l('e6 — solidify and ignore the knight', 'e6 — consolidar e ignorar el caballo'),
        ],
        answer: 0,
        why: l(
          '…Ndf6! attacks the dangerous knight at once. …Ngf6?? looks natural but ignores the danger and loses instantly to Nd6 mate: the knight covers f7 while your own pieces box in the king.',
          '¡…Ndf6! ataca de inmediato al caballo peligroso. …Ngf6?? parece natural, pero ignora el peligro y pierde al instante contra Cd6 mate: el caballo cubre f7 mientras tus propias piezas encierran al rey.',
        ),
        arrows: [...arrows('key', 'd7f6'), ...arrows('threat', 'e4d6')],
        marks: marks('weak', 'd6 f7'),
      },
      {
        kind: 'puzzle',
        fen: TRAP_POSITION,
        text: l('Black has just fallen for …Ngf6??. White to move: deliver the pattern you must never allow.', 'Las negras acaban de caer en …Ngf6??. Juegan las blancas: ejecuta el patrón que nunca debes permitir.'),
        moves: uci(TRAP_POSITION, 'Nd6#'),
        why: l(
          'Nd6 is checkmate. The knight checks the king and covers f7, while Black’s own pieces occupy d7, d8, e7 and f8. A contact check cannot be blocked, so there is no defence at all.',
          'Cd6 es jaque mate. El caballo da jaque y cubre f7, mientras las propias piezas negras ocupan d7, d8, e7 y f8. Un jaque de contacto no puede bloquearse, así que no hay defensa alguna.',
        ),
        arrows: arrows('key', 'e4d6'),
        marks: marks('weak', 'd6 e8'),
      },
      {
        kind: 'concept',
        fen: FANTASY,
        text: l(
          'The Fantasy variation builds a big centre with f3, but that pawn opens the king’s diagonal. Counter in the centre with …e5; if White grabs carelessly, the queen can land on h4 with check.',
          'La variante Fantasía construye un gran centro con f3, pero ese peón abre la diagonal de su rey. Contraataca en el centro con …e5; si las blancas capturan descuidadas, la dama puede caer en h4 con jaque.',
        ),
        arrows: [...arrows('plan', 'e7e5'), ...arrows('threat', 'd8h4')],
        marks: marks('weak', 'e1'),
      },
      {
        kind: 'puzzle',
        fen: FANTASY_TAKE,
        text: l('White has grabbed on e5 and left the king diagonal wide open. Sound the alarm.', 'Las blancas capturaron en e5 y dejaron la diagonal de su rey abierta de par en par. Da la alarma.'),
        moves: uci(FANTASY_TAKE, 'Qh4+'),
        why: l(
          '…Qh4+! is the point of the counter. Because f3 weakened e1–h4, White must answer a check while the e4 pawn and the rook on h1 become loose.',
          '¡…Dh4+! es la clave del contragolpe. Como f3 debilitó e1–h4, las blancas deben responder al jaque mientras el peón de e4 y la torre de h1 quedan flojos.',
        ),
        arrows: arrows('key', 'd8h4'),
        marks: marks('weak', 'e1 e4 h1'),
      },
      {
        kind: 'puzzle',
        fen: FANTASY_G3,
        text: l('White blocked with g3, but the centre is still hanging. Keep the attack moving.', 'Las blancas bloquearon con g3, pero el centro sigue colgando. Mantén el ataque en movimiento.'),
        moves: uci(FANTASY_G3, 'Qxe4+'),
        why: l(
          '…Qxe4+! wins back the pawn with check. White’s king cannot settle, and the h1 rook is now exposed along the diagonal — the real cost of the greedy capture.',
          '¡…Dxe4+! recupera el peón con jaque. El rey blanco no puede estabilizarse y la torre de h1 ahora queda expuesta en la diagonal: el verdadero coste de la captura avara.',
        ),
        arrows: [...arrows('key', 'h4e4'), ...arrows('threat', 'e4h1')],
        marks: marks('weak', 'e1 h1'),
      },
      {
        kind: 'puzzle',
        fen: FANTASY_QE2,
        text: l('White blocked the check with the queen. Collect the loose material the diagonal exposed.', 'Las blancas bloquearon el jaque con la dama. Cobra el material flojo que expuso la diagonal.'),
        moves: uci(FANTASY_QE2, 'Qxh1'),
        why: l(
          '…Qxh1 wins the rook. The tactic worked because White’s f-pawn abandoned the king: one loosening move created the check, the loose centre and finally the loose rook.',
          '…Dxh1 gana la torre. La táctica funcionó porque el peón f blanco abandonó al rey: una sola jugada debilitadora creó el jaque, el centro flojo y finalmente la torre floja.',
        ),
        arrows: arrows('key', 'e4h1'),
        marks: marks('weak', 'h1 e1'),
      },
      {
        kind: 'quiz',
        fen: FANTASY,
        text: l('What is the tactical flaw hidden inside White’s early f3?', '¿Cuál es el defecto táctico oculto en el f3 temprano de las blancas?'),
        options: [
          l('It weakens the h4–e1 diagonal toward the king', 'Debilita la diagonal h4–e1 hacia su rey'),
          l('It blocks the queen’s path to b3', 'Bloquea el camino de la dama a b3'),
          l('It makes queenside castling illegal', 'Hace ilegal el enroque largo'),
        ],
        answer: 0,
        why: l(
          'f3 does support e4, but it also opens the diagonal a black queen can use after …Qh4+. That is why the best answer is not fear but rapid central counterplay with …e5.',
          'f3 sí apoya e4, pero también abre la diagonal que una dama negra puede usar con …Dh4+. Por eso la mejor respuesta no es miedo, sino contrajuego central rápido con …e5.',
        ),
        arrows: arrows('threat', 'h4e1'),
        marks: marks('weak', 'e1'),
      },
      { kind: 'walk', fen: INITIAL, side: 'b', mode: 'recall', line: CARO_FANTASY_LINE, notes: CARO_FANTASY_NOTES, text: l('Rehearse the Fantasy punishment from the first move until the rook falls.', 'Ensaya el castigo a la Fantasía desde la primera jugada hasta que cae la torre.') },
      {
        kind: 'puzzle',
        fen: PRETRAP,
        text: l('White’s queen is protecting the dangerous knight. Choose the knight move that survives and fights back.', 'La dama blanca protege al caballo peligroso. Elige la jugada de caballo que sobrevive y contraataca.'),
        moves: uci(PRETRAP, 'Ndf6'),
        why: l(
          '…Ndf6! challenges e4 without walking into Nd6 mate. The natural-looking …Ngf6 loses because your own pieces become the walls of the mating net.',
          '¡…Cdf6! desafía e4 sin caer en el mate de Cd6. La natural …Cgf6 pierde porque tus propias piezas se convierten en las paredes de la red de mate.',
        ),
        arrows: [...arrows('key', 'd7f6'), ...arrows('threat', 'e4d6')],
        marks: marks('weak', 'd6 f7'),
      },
    ],
  },
]
