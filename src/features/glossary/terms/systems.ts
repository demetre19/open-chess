import type { Term } from '../terms'

/** Every opening system the app teaches: setup, distinguishing features, links. */
export const SYSTEM_TERMS: Term[] = [
  {
    id: 'london-system',
    topic: 'system',
    system: 'london',
    term: { en: 'London System', es: 'Sistema Londres' },
    what: {
      en: 'A White system after 1.d4: the bishop goes to f4 before e3, then pawns c3–d4–e3 form a pyramid with knights on f3 and d2 — the same set-up against almost anything Black plays.',
      es: 'Un sistema blanco tras 1.d4: el alfil va a f4 antes de e3 y luego los peones c3–d4–e3 forman una pirámide con caballos en f3 y d2, la misma estructura contra casi cualquier cosa que jueguen las negras.',
    },
    why: {
      en: 'You get a safe, active position without memorising long lines: the bishop stays outside the pawn chain, and the fight for e5 plus pressure on h7 gives you a plan in every game.',
      es: 'Obtienes una posición segura y activa sin memorizar líneas largas: el alfil queda fuera de la cadena y la lucha por e5, junto con la presión sobre h7, te da un plan en cada partida.',
    },
    features: {
      en: 'Recognise it by pawns c3/d4/e3, bishops g3 and d3, knights f3/d2 and short castling. White’s plans: Ne5 with f4 freezes Black, then Qf3/Qh5, Rf3–h3 and Bxh7; against …g6 switch to Nc3–e4, Qd2, Bh6 and long castling. Black tries …c5 and …Qb6 against d4/b2, …Bf5 to trade the good bishop, …Nh5 hunting the g3 bishop, and the freeing …e5. Move order is the system: Bf4 before e3, and Nbd2 (not Nc3) while c3 holds the pawn. Traps: …Qxb2 loses to Nd5–Rb1–Nc7+, Bxh7+ works when f6 is empty, and …Bf5 before …Nf6 leaves d5 loose.',
      es: 'Reconócelo por los peones c3/d4/e3, alfiles en g3 y d3, caballos en f3/d2 y enroque corto. Planes blancos: Ce5 con f4 congela a las negras y luego Df3/Dh5, Tf3–h3 y Axh7; contra …g6 se cambia a Cc3–e4, Dd2, Ah6 y enroque largo. Las negras buscan …c5 y …Db6 contra d4/b2, …Af5 para cambiar el alfil bueno, …Ch5 cazando el alfil de g3 y la liberadora …e5. El orden es el sistema: Af4 antes de e3, y Cbd2 (no Cc3) mientras c3 sostiene el peón. Trampas: …Dxb2 pierde ante Cd5–Tb1–Cc7+, Axh7+ funciona si f6 está vacío, y …Af5 antes de …Cf6 deja d5 suelto.',
    },
    match: { en: ['london system', 'london systems', 'london', 'the london'], es: ['sistema londres', 'londres', 'sistema londón'] },
    setup: '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2',
    see: ['stonewall-system', 'queens-gambit-system', 'anti-london-system', 'pin', 'outpost'],
  },
  {
    id: 'stonewall-system',
    topic: 'system',
    system: 'stonewall',
    term: { en: 'Stonewall Attack', es: 'Ataque Stonewall' },
    what: {
      en: 'A White attacking set-up with pawns on d4, e3 and f4 (plus c3), bishop d3, knights f3/d2, and queen and rooks aimed at the king.',
      es: 'Una estructura de ataque blanca con peones en d4, e3 y f4 (más c3), alfil en d3, caballos en f3/d2 y dama y torres apuntando al rey.',
    },
    why: {
      en: 'The wall gives you a permanent grip on e5 and a ready-made kingside attack, so you learn how a fixed pawn structure becomes a plan (Ne5, Rf3–h3) instead of random moves.',
      es: 'El muro te da un control permanente de e5 y un ataque al rey ya preparado, así que aprendes cómo una estructura fija se convierte en un plan (Ce5, Tf3–h3) en vez de jugadas al azar.',
    },
    features: {
      en: 'Recognise it by the d4–e3–f4 chain, Bd3 staring at h7, Nf3 and Nd2, and short castling. White’s plans: Ne5 to squeeze and attack f7/c6/g6, the Rf3–h3 rook lift, Qf3/Qh5 and Bxh7+ sacrifices; if Black never plays …d5, switch to c3 and e4. Black tries to trade dark-squared bishops (…Bd6/…Ba3), challenge d4 with …c5, and free the position with …e5 or …b6/…Bb7. Move order: c3 reinforces d4 instead of releasing the tension, and the knight goes to d2 so the c3 pawn keeps its square. Traps: Nxg6 and Bxh7+ land when f6 has gone; …g6/…f6 walls get ripped open.',
      es: 'Reconócelo por la cadena d4–e3–f4, el Ad3 mirando a h7, Cf3 y Cd2, y el enroque corto. Planes blancos: Ce5 para ahogar y atacar f7/c6/g6, la subida Tf3–h3, Df3/Dh5 y sacrificios Axh7+; si las negras nunca juegan …d5, se cambia a c3 y e4. Las negras intentan cambiar los alfiles de casillas negras (…Ad6/…Aa3), golpear d4 con …c5 y liberar la posición con …e5 o …b6/…Ab7. Orden: c3 refuerza d4 en vez de liberar la tensión, y el caballo va a d2 para que el peón c3 conserve su casilla. Trampas: Cxg6 y Axh7+ entran cuando f6 ha desaparecido; los muros …g6/…f6 se derrumban.',
    },
    match: { en: ['stonewall', 'stonewall attack', 'stonewall system', 'stonewall setups'], es: ['stonewall', 'ataque stonewall', 'sistema stonewall'] },
    setup: '1. d4 d5 2. e3 Nf6 3. Bd3 e6 4. f4 c5 5. c3 Nc6 6. Nf3 Be7 7. O-O O-O 8. Nbd2 Qc7',
    see: ['london-system', 'dutch-system', 'outpost'],
  },
  {
    id: 'queens-gambit-system',
    topic: 'system',
    system: 'queens-gambit',
    term: { en: "Queen's Gambit", es: 'Gambito de Dama' },
    what: {
      en: "White's 1.d4 d5 2.c4: a wing pawn offered to win the centre and lasting pressure; the main line builds a classical centre with Nc3, Bg5, e3, Bd3 and O-O.",
      es: 'El 1.d4 d5 2.c4 de las blancas: un peón de flanco ofrecido para ganar el centro y presión duradera; la línea principal construye un centro clásico con Cc3, Ag5, e3, Ad3 y enroque corto.',
    },
    why: {
      en: 'It teaches the difference between a real gambit and pressure: Black may take c4 but cannot keep it comfortably, so you learn to play against weak pawns and to use the c- and e-files.',
      es: 'Enseña la diferencia entre un gambito real y la presión: las negras pueden tomar c4 pero no conservarlo cómodamente, así que aprendes a jugar contra peones débiles y a usar las columnas c y e.',
    },
    features: {
      en: 'Recognise it by pawns d4/c4 against …d5/…e6, Bg5 pinning Nf6, knights c3/f3, Bd3 and short castling; after cxd5 exd5 you have the Carlsbad structure. White’s plans: the minority attack b4–b5 against c6, central e4/e5 breaks, and accepting an isolated d-pawn for activity. Black tries to hold d5 with …c6 or …e6, develop …Be7/…Nbd7, hit c4 with …dxc4 and …b5, and use the e-file after exchanges. Move order: c4 on move two asks the question at once, and Nc3 before Nf3 keeps the c-pawn mobile. Traps: the Elephant Trap (…Nxd5! when the f6 pin is false), the Cambridge Springs …Qa5, and greedy …Qb6/…Qxb2 raids.',
      es: 'Reconócelo por los peones d4/c4 contra …d5/…e6, Ag5 clavando a Cf6, caballos en c3/f3, Ad3 y enroque corto; tras cxd5 exd5 aparece la estructura Carlsbad. Planes blancos: el ataque de minoría b4–b5 contra c6, rupturas centrales e4/e5 y aceptar un peón dama aislado a cambio de actividad. Las negras intentan sostener d5 con …c6 o …e6, desarrollar …Ae7/…Cbd7, golpear c4 con …dxc4 y …b5 y usar la columna e tras los cambios. Orden: c4 en la segunda jugada plantea la pregunta de inmediato, y Cc3 antes de Cf3 mantiene móvil el peón c. Trampas: la Trampa del Elefante (…Cxd5! cuando la clavada de f6 es falsa), Cambridge Springs …Da5 y las codiciosas incursiones …Db6/…Dxb2.',
    },
    match: {
      en: ["queen's gambit", 'queens gambit', 'queen gambit', 'queen gambit opening'],
      es: ['gambito de dama', 'gambito dama', 'apertura del gambito de dama'],
    },
    setup: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 Nbd7 7. Bd3 c6 8. O-O',
    see: ['catalan-system', 'slav-system', 'london-system', 'pin'],
  },
  {
    id: 'catalan-system',
    topic: 'system',
    system: 'catalan',
    term: { en: 'Catalan', es: 'Catalana' },
    what: {
      en: 'A Queen’s Gambit where White fianchettoes: d4, c4, g3, Bg2, Nf3 and O-O, using the long diagonal to pressurise d5 and c4.',
      es: 'Un Gambito de Dama en el que las blancas fianchettan: d4, c4, g3, Ag2, Cf3 y enroque corto, usando la gran diagonal para presionar d5 y c4.',
    },
    why: {
      en: 'You get a low-risk system with a permanent strategic asset — the g2 bishop — and learn how to recover a gambit pawn while keeping the initiative.',
      es: 'Obtienes un sistema de bajo riesgo con un activo estratégico permanente —el alfil de g2— y aprendes a recuperar un peón de gambito manteniendo la iniciativa.',
    },
    features: {
      en: 'Recognise it by pawns d4/c4/g3, bishop g2, knight f3 and short castling, often with Qc2 and Nbd2. White’s plans: regain c4 with Qc2/Qxc4, prepare e4 with Qc2, Nbd2 and Rd1, occupy the c-file, and hit b7/a8 once …b5/…a6 loosen the queenside. Black tries to hold c4 with …a6/…b5/…Bb7, free the game with …c5 or …e5, and trade the g2 bishop. Move order: the Closed Catalan uses …Be7 and …O-O, while …dxc4 hands the pawn back with interest. Traps: Ne5/Nxc6 opening the long diagonal to a8, bxa6 ripping the queenside, and pawn-grabbing punished by e4.',
      es: 'Reconócelo por los peones d4/c4/g3, alfil g2, caballo f3 y enroque corto, a menudo con Dc2 y Cbd2. Planes blancos: recuperar c4 con Dc2/Dxc4, preparar e4 con Dc2, Cbd2 y Td1, ocupar la columna c y golpear b7/a8 cuando …b5/…a6 aflojan el flanco de dama. Las negras intentan retener c4 con …a6/…b5/…Ab7, liberarse con …c5 o …e5 y cambiar el alfil de g2. Orden: la Catalana cerrada usa …Ae7 y …O-O, mientras …dxc4 devuelve el peón con intereses. Trampas: Ce5/Cxc6 abriendo la gran diagonal hacia a8, bxa6 destrozando el flanco y la codicia de peones castigada con e4.',
    },
    match: { en: ['catalan', 'catalan opening', 'catalan system', 'catalan game'], es: ['catalana', 'apertura catalana', 'sistema catalán', 'sistema catalan'] },
    setup: '1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 Be7 5. Bg2 O-O 6. O-O c6 7. Qc2 b6 8. Nbd2 Bb7',
    see: ['queens-gambit-system', 'english-system', 'fianchetto', 'outpost'],
  },
  {
    id: 'italian-system',
    topic: 'system',
    system: 'italian',
    term: { en: 'Italian Game', es: 'Italiana' },
    what: {
      en: 'White’s 1.e4 e5 2.Nf3 Nc6 3.Bc4: develop the bishop onto the a2–g8 diagonal, then prepare c3 and d4.',
      es: 'El 1.e4 e5 2.Cf3 Cc6 3.Ac4 de las blancas: desarrollar el alfil en la diagonal a2–g8 y preparar c3 y d4.',
    },
    why: {
      en: 'It is the cleanest lesson in development and central tension: point at f7, build with c3 and d4, and switch between the quiet Pianissimo and sharp gambits without losing the thread.',
      es: 'Es la lección más clara de desarrollo y tensión central: apunta a f7, construye con c3 y d4 y cambia entre el tranquilo Pianissimo y los gambitos agudos sin perder el hilo.',
    },
    features: {
      en: 'Recognise it by pawns e4 and d4 (or d3), bishop c4, knight f3, often c3 and short castling, against Black’s …Bc5/…Nf6. White’s plans: c3 and d4 to open the centre, Bg5 pin plus Nd5, a3 to stop …Na5 trading the bishop, and the b1–d2–f1–g3 knight route. Black tries …d6 and …O-O, …Na5/…c6 to blunt the bishop, …d5 to challenge e4, and piece pressure on d4. Move order: Bc4 before c3 keeps the bishop active, and d3 keeps the tension. Traps: the Fried Liver after Ng5, the Traxler …Bxf2+, the Blackburne Shilling, and the Evans Gambit b4.',
      es: 'Reconócelo por los peones e4 y d4 (o d3), alfil c4, caballo f3, a menudo c3 y enroque corto, contra …Ac5/…Cf6 negras. Planes blancos: c3 y d4 para abrir el centro, Ag5 con clavada y Cd5, a3 para evitar que …Ca5 cambie el alfil, y la ruta de caballo b1–d2–f1–g3. Las negras buscan …d6 y …O-O, …Ca5/…c6 para embotar el alfil, …d5 contra e4 y presión de piezas sobre d4. Orden: Ac4 antes de c3 mantiene el alfil activo, y d3 conserva la tensión. Trampas: el Hígado Frito tras Cg5, el Traxler …Axf2+, el Chelín de Blackburne y el Gambito Evans b4.',
    },
    match: { en: ['italian game', 'italian', 'italian opening'], es: ['italiana', 'apertura italiana', 'juego italiano'] },
    setup: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3',
    see: ['vienna-system', 'english-system', 'pin', 'outpost'],
  },
  {
    id: 'vienna-system',
    topic: 'system',
    system: 'vienna',
    term: { en: 'Vienna Game', es: 'Vienesa' },
    what: {
      en: 'White’s 1.e4 e5 2.Nc3, delaying Nf3 so that f4 can strike at once, often with a pawn sacrifice on e5.',
      es: 'El 1.e4 e5 2.Cc3 de las blancas, retrasando Cf3 para que f4 golpee de inmediato, a menudo con un sacrificio de peón en e5.',
    },
    why: {
      en: 'It shows how move order creates attacking chances: the same pieces as a King’s Gambit but with a safer route, and clear lessons in accepting or declining a gambit.',
      es: 'Muestra cómo el orden de jugadas crea ocasiones de ataque: las mismas piezas que un Gambito de Rey pero por una ruta más segura, y lecciones claras sobre aceptar o rehusar un gambito.',
    },
    features: {
      en: 'Recognise it by knight c3, pawn f4, queen often on f3 and a pawn on e5, against Black’s …Nf6/…d5. White’s plans: fxe5 and d4 to build a chain, Qg3 hitting g7 when …c5 attacks, and pressure down the f-file. Black tries …d5 against f4, …Nxe4 and …Nxc3 to blunt the attack, …c5 against the centre, and returning material to catch up in development. Move order: Nc3 before Nf3 is the whole point, and bxc3 supports d4. Traps: the queen net (Qg4, Nd5, Kd1, Nh3, d3) and the Frankenstein–Dracula …Nxe4/…d5 tactics.',
      es: 'Reconócelo por el caballo c3, el peón f4, la dama a menudo en f3 y un peón en e5, contra …Cf6/…d5 negras. Planes blancos: fxe5 y d4 para formar una cadena, Dg3 golpeando g7 cuando …c5 ataca, y presión por la columna f. Las negras buscan …d5 contra f4, …Cxe4 y …Cxc3 para embotar el ataque, …c5 contra el centro y devolver material para igualar el desarrollo. Orden: Cc3 antes de Cf3 es todo el sentido, y bxc3 apoya d4. Trampas: la red de dama (Dg4, Cd5, Rd1, Ch3, d3) y las tácticas …Cxe4/…d5 del Frankenstein–Drácula.',
    },
    match: { en: ['vienna', 'vienna game', 'vienna system', 'vienna opening'], es: ['vienesa', 'apertura vienesa', 'viena', 'juego vienés'] },
    setup: '1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 Nxc3 6. bxc3',
    see: ['italian-system', 'kings-indian-system', 'pin'],
  },
  {
    id: 'english-system',
    topic: 'system',
    system: 'english',
    term: { en: 'English Opening', es: 'Apertura Inglesa' },
    what: {
      en: 'White’s 1.c4, controlling d5 from the flank and often transposing into a reversed Sicilian with g3, Bg2, Nc3 and Nge2.',
      es: 'El 1.c4 de las blancas, que controla d5 desde el flanco y a menudo transpone a una siciliana invertida con g3, Ag2, Cc3 y Cge2.',
    },
    why: {
      en: 'You learn flexible opening play: one first move can become a fianchetto, a reversed Sicilian or a Queen’s Gambit, and every plan is built around the d5 square.',
      es: 'Aprendes juego flexible: una sola primera jugada puede volverse fianchetto, siciliana invertida o Gambito de Dama, y todos los planes giran en torno a la casilla d5.',
    },
    features: {
      en: 'Recognise it by pawn c4, fianchetto Bg2, knights c3/e2, and pawns e3/d3 or e4/d4 depending on Black. White’s plans: d4 at the right moment, Rb1–a3–b4 queenside expansion, an Nd5 outpost, and Bh1 to save the fianchetto bishop from …Bh3. Black tries …e5 making it a reversed Sicilian, …d5 striking the flank, …Bb4 pinning c3, and …e4/…b5 space grabs. Move order: g3 and Bg2 first, then choose between e3/d3 and e4/d4. Traps: Nxd5 when Black recaptures with the queen, cxd5 against an overextended …e4, and cxb5 against a blind …b5.',
      es: 'Reconócelo por el peón c4, el fianchetto Ag2, caballos en c3/e2 y peones e3/d3 o e4/d4 según las negras. Planes blancos: d4 en el momento justo, expansión Tb1–a3–b4 en el flanco de dama, un puesto avanzado en d5 y Ah1 para salvar el alfil del fianchetto de …Ah3. Las negras buscan …e5 convirtiéndolo en siciliana invertida, …d5 golpeando el flanco, …Ab4 clavando c3 y …e4/…b5 ganando espacio. Orden: primero g3 y Ag2, luego elegir entre e3/d3 y e4/d4. Trampas: Cxd5 cuando las negras recapturan con la dama, cxd5 contra un …e4 sobre extendido y cxb5 contra un …b5 a ciegas.',
    },
    match: { en: ['english opening', 'english', 'english system'], es: ['apertura inglesa', 'inglesa', 'sistema inglés'] },
    setup: '1. c4 e5 2. Nc3 Nf6 3. g3 Nc6 4. Bg2 Bc5 5. e3 d6 6. Nge2 O-O 7. O-O',
    see: ['sicilian-system', 'catalan-system', 'fianchetto', 'outpost'],
  },
  {
    id: 'caro-kann-system',
    topic: 'system',
    system: 'caro-kann',
    term: { en: 'Caro-Kann Defence', es: 'Defensa Caro-Kann' },
    what: {
      en: 'Black’s 1…c6 against 1.e4, supporting …d5 with a pawn so the centre stays solid; the light-squared bishop comes out to f5 before …e6.',
      es: 'El 1…c6 negro contra 1.e4, que apoya …d5 con un peón para mantener sólido el centro; el alfil de casillas blancas sale a f5 antes de …e6.',
    },
    why: {
      en: 'You get a rock-solid defence that is easy to learn and hard to crack, and you learn the value of solving a bad bishop before it is locked in.',
      es: 'Obtienes una defensa sólida como una roca, fácil de aprender y difícil de romper, y aprendes el valor de resolver un alfil malo antes de que quede encerrado.',
    },
    features: {
      en: 'Recognise it by pawns c6/d5/e6, the bishop on f5/g6 outside the chain, knights f6/d7, and White’s Classical e4/d4 or Advance e5. Black’s plans: pressure d4 with …Nc6/…Bg4, trade the f3 knight, attack the isolated d4 in the Panov, and free the game with …c5 or …e5. White’s plans: the Advance chain, the Panov attack with c4, the Exchange and the Two Knights. Move order: …c6 before …d5, …Bf5 before …e6, and …h6 to keep the bishop. Traps: the Nd6 smothered mate when …Ngf6?? ignores it, and …Qh4+ against the Fantasy f3.',
      es: 'Reconócelo por los peones c6/d5/e6, el alfil en f5/g6 fuera de la cadena, caballos en f6/d7 y el sistema clásico blanco con e4/d4 o el Avance con e5. Planes negros: presionar d4 con …Cc6/…Ag4, cambiar el caballo de f3, atacar el peón dama aislado en el Panov y liberarse con …c5 o …e5. Planes blancos: la cadena del Avance, el ataque Panov con c4, el Cambio y los Dos Caballos. Orden: …c6 antes de …d5, …Af5 antes de …e6 y …h6 para conservar el alfil. Trampas: el mate de la coz en d6 cuando …Cgf6?? lo ignora, y …Dh4+ contra el f3 de la Fantasy.',
    },
    match: { en: ['caro-kann', 'caro kann', 'caro', 'caro-kann defence', 'caro-kann defense'], es: ['caro-kann', 'caro kann', 'defensa caro-kann', 'defensa caro kann'] },
    setup: '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. Bd3 Bxd3 8. Qxd3 e6 9. O-O Ngf6',
    see: ['french-system', 'slav-system', 'sicilian-system'],
  },
  {
    id: 'sicilian-system',
    topic: 'system',
    system: 'sicilian',
    term: { en: 'Sicilian Defense', es: 'Defensa Siciliana' },
    what: {
      en: 'Black’s 1…c5 against 1.e4: a flank pawn traded for White’s d-pawn, giving Black the c-file and an unbalanced fight.',
      es: 'El 1…c5 negro contra 1.e4: un peón de flanco cambiado por el peón d blanco, lo que da a las negras la columna c y una lucha desequilibrada.',
    },
    why: {
      en: 'It teaches fighting chess: accept a space disadvantage for active pieces and half-open files, and learn why the c-file and the …d5 break matter more than copying.',
      es: 'Enseña ajedrez de lucha: acepta desventaja de espacio a cambio de piezas activas y columnas semiabiertas, y aprende por qué la columna c y la ruptura …d5 importan más que copiar.',
    },
    features: {
      en: 'Recognise it by Black pawns c5/d6/e6 or …g6/…Bg7, White pawns e4/d4 and a knight on f3/d4; the Najdorf adds …a6 and …e5. Black’s plans: …a6 to control b5 and prepare …b5, …e5 to kick the d4 knight, …d5 as the freeing break, and …Qb6 hitting d4/b2; the Dragon uses the c-file and the Rxc3 exchange sacrifice. White’s plans: Open Sicilian with Be2/Be3 and f4, or anti-Sicilians (Alapin, Closed, Grand Prix, Morra, Moscow). Move order: …d6 first keeps …e5 and …a6 flexible, and …a6 before …e5 avoids b5 tricks. Traps: Bxf3 loose-queen tactics, …b5 against the Alapin, and …d5 against wing gambits.',
      es: 'Reconócelo por los peones negros c5/d6/e6 o …g6/…Ag7, los peones blancos e4/d4 y un caballo en f3/d4; el Najdorf añade …a6 y …e5. Planes negros: …a6 para controlar b5 y preparar …b5, …e5 para expulsar el caballo de d4, …d5 como ruptura liberadora y …Db6 golpeando d4/b2; el Dragón usa la columna c y el sacrificio de cambio Txc3. Planes blancos: Siciliana Abierta con Ae2/Ae3 y f4, o antisicilianas (Alapin, Cerrada, Grand Prix, Morra, Moscú). Orden: …d6 primero mantiene flexibles …e5 y …a6, y …a6 antes de …e5 evita trucos con b5. Trampas: tácticas de dama suelta con Axf3, …b5 contra el Alapin y …d5 contra gambitos de flanco.',
    },
    match: { en: ['sicilian', 'sicilian defence', 'sicilian defense', 'sicilian opening', 'open sicilian', 'anti-sicilian', 'anti-sicilians'], es: ['siciliana', 'defensa siciliana', 'siciliana abierta', 'antisiciliana', 'antisicilianas'] },
    setup: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be2 e5 7. Nb3 Be7 8. O-O O-O',
    see: ['english-system', 'french-system', 'caro-kann-system', 'outpost'],
  },
  {
    id: 'french-system',
    topic: 'system',
    system: 'french',
    term: { en: 'French Defense', es: 'Defensa Francesa' },
    what: {
      en: 'Black’s 1…e6 and …d5 against 1.e4, building a hard pawn wall that attacks White’s e5/d4 chain from its base.',
      es: 'El 1…e6 y …d5 negro contra 1.e4, que construye un muro de peones duro y ataca la cadena blanca e5/d4 por su base.',
    },
    why: {
      en: 'It teaches patience and structure: play with less space, fix the bad bishop problem, and strike at the base of a chain instead of defending passively.',
      es: 'Enseña paciencia y estructura: juega con menos espacio, resuelve el problema del alfil malo y golpea la base de la cadena en vez de defender pasivamente.',
    },
    features: {
      en: 'Recognise it by Black pawns e6/d5, often …c5, against White pawns e5/d4; the Winawer adds …Bb4 and doubled c-pawns. Black’s plans: …c5 at d4, …Nc6/…Qb6 pressure, …Nh6–f5 strangling d4, …f6 hitting e5, and the Winawer’s dark-square play; the Exchange structure needs active pieces. White’s plans: Advance e5, Tarrasch Nd2, Winawer Qg4, Exchange and Nge2. Move order: …e6 before …d5, …c5 before …Nc6 in the Winawer, and …Bd7 to stop Bb5+ tricks. Traps: Nxd4 when d4 is loose, Qa5+ hitting two knights, and the Greek gift Bxh7+ if …f5 is not played.',
      es: 'Reconócelo por los peones negros e6/d5, a menudo …c5, contra los peones blancos e5/d4; el Winawer añade …Ab4 y peones c doblados. Planes negros: …c5 contra d4, presión …Cc6/…Db6, …Ch6–f5 estrangulando d4, …f6 contra e5 y el juego de casillas negras del Winawer; la estructura del Cambio exige piezas activas. Planes blancos: Avance e5, Tarrasch Cd2, Winawer Dg4, Cambio y Cge2. Orden: …e6 antes de …d5, …c5 antes de …Cc6 en el Winawer y …Ad7 para evitar trucos con Ab5+. Trampas: Cxd4 cuando d4 está suelto, Da5+ golpeando dos caballos y el regalo griego Axh7+ si no se juega …f5.',
    },
    match: { en: ['french defence', 'french defense', 'french', 'french opening'], es: ['francesa', 'defensa francesa', 'apertura francesa'] },
    setup: '1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 O-O',
    see: ['caro-kann-system', 'sicilian-system', 'pirc-system'],
  },
  {
    id: 'pirc-system',
    topic: 'system',
    system: 'pirc',
    term: { en: 'Pirc Defence', es: 'Defensa Pirc' },
    what: {
      en: 'Black’s 1…d6, …Nf6 and …g6 against 1.e4, letting White build a big centre and then attacking it with pieces and pawn breaks.',
      es: 'El 1…d6, …Cf6 y …g6 negro contra 1.e4, que deja a las blancas construir un gran centro para luego atacarlo con piezas y rupturas de peones.',
    },
    why: {
      en: 'You learn to defend with counterplay rather than blockade: space is only strength if it survives, and the …c5/…e5/…b5 breaks give you clear targets.',
      es: 'Aprendes a defender con contrajuego y no con bloqueo: el espacio solo es fuerza si sobrevive, y las rupturas …c5/…e5/…b5 te dan objetivos claros.',
    },
    features: {
      en: 'Recognise it by Black pawns d6/e5 or …c5, fianchetto Bg7, knight f6 and castling, against White’s broad e4/d4 centre. Black’s plans: …c5 against the Austrian, …e5 to hit d4, …c6/…b5 queenside expansion, …b4 driving the c3 knight, and …Nfd7 retreats before …c5. White’s plans: Classical Be2/O-O, Austrian f4, fianchetto g3, the 150 Attack Be3/Qd2, and early e5 lunges. Move order: …d6 and …Nf6 first, …g6 and …Bg7 next, and …Nfd7 only when e5 must be met. Traps: …Bxb5/…Qa5+ against a loose b5, …dxe5 collecting e5, and …Nxe4/…Bxe5 pinwheel tactics.',
      es: 'Reconócelo por los peones negros d6/e5 o …c5, el fianchetto Ag7, caballo f6 y enroque, contra el amplio centro blanco e4/d4. Planes negros: …c5 contra la Austriaca, …e5 contra d4, expansión …c6/…b5, …b4 expulsando el caballo de c3 y retiradas …Cfd7 antes de …c5. Planes blancos: Clásica Ae2/O-O, Austriaca f4, fianchetto g3, Ataque 150 Ae3/Dd2 y avances tempranos e5. Orden: …d6 y …Cf6 primero, …g6 y …Ag7 después, y …Cfd7 solo cuando hay que responder a e5. Trampas: …Axb5/…Da5+ contra un b5 suelto, …dxe5 recogiendo e5 y las tácticas …Cxe4/…Axe5.',
    },
    match: { en: ['pirc', 'pirc defence', 'pirc defense', 'pirc system', 'pirc opening'], es: ['pirc', 'defensa pirc', 'apertura pirc', 'sistema pirc'] },
    setup: '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O Bg4 7. Be3 Nc6 8. Qd2 e5',
    see: ['kings-indian-system', 'french-system', 'sicilian-system', 'fianchetto'],
  },
  {
    id: 'slav-system',
    topic: 'system',
    system: 'slav',
    term: { en: 'Slav Defence', es: 'Defensa Eslava' },
    what: {
      en: 'Black’s 1…d5 and …c6 against 1.d4, holding d5 while keeping the c8 bishop’s diagonal open — the Caro-Kann’s sister.',
      es: 'El 1…d5 y …c6 negro contra 1.d4, que sostiene d5 y mantiene abierta la diagonal del alfil de c8: la hermana de la Caro-Kann.',
    },
    why: {
      en: 'You get a sound defence with real winning chances: the …dxc4/…b5 plan teaches timing, and you learn to counterpunch when White overextends.',
      es: 'Obtienes una defensa sólida con posibilidades reales de victoria: el plan …dxc4/…b5 enseña el momento justo, y aprendes a contraatacar cuando las blancas se extienden.',
    },
    features: {
      en: 'Recognise it by Black pawns d5/c6/e6, the bishop on f5 outside the chain, and White pawns d4/c4. Black’s plans: …dxc4 as a timed release, …b5 supporting c4, …Ba6 guarding c4 from afar, …Na5 hitting a queen on b3, …b4 gaining queenside space, and pressure on d4 in the Exchange. White’s plans: the main line with a4, the Geller e4 thrust, the quiet e3/Be2 set-up, Qc2 and the Exchange. Move order: …c6 before …e6 keeps the bishop free, and …dxc4 only when the recapture costs White time. Traps: …Na5 against Qb3, …Ba6/…Bxc4, and …Bxe4/…Nxe4/…Qxd4 tearing open a broad centre.',
      es: 'Reconócelo por los peones negros d5/c6/e6, el alfil en f5 fuera de la cadena y los peones blancos d4/c4. Planes negros: …dxc4 como liberación medida, …b5 apoyando c4, …Aa6 vigilando c4 de lejos, …Ca5 contra una dama en b3, …b4 ganando espacio y presión sobre d4 en el Cambio. Planes blancos: la línea principal con a4, el empuje Geller e4, la estructura tranquila e3/Ae2, Dc2 y el Cambio. Orden: …c6 antes de …e6 mantiene libre el alfil, y …dxc4 solo cuando la recaptura cuesta tiempo a las blancas. Trampas: …Ca5 contra Db3, …Aa6/…Axc4 y …Axe4/…Cxe4/…Dxd4 destrozando un centro amplio.',
    },
    match: { en: ['slav', 'slav defence', 'slav defense', 'slav opening', 'open slav'], es: ['eslava', 'defensa eslava', 'apertura eslava', 'eslava abierta'] },
    setup: '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O',
    see: ['queens-gambit-system', 'caro-kann-system', 'catalan-system'],
  },
  {
    id: 'kings-indian-system',
    topic: 'system',
    system: 'kings-indian',
    term: { en: "King's Indian Defence", es: 'Defensa India de Rey' },
    what: {
      en: 'Black’s 1…Nf6, …g6, …Bg7, …d6 and …e5 against 1.d4, conceding the centre and then striking it with pawns and pieces.',
      es: 'El 1…Cf6, …g6, …Ag7, …d6 y …e5 negro contra 1.d4, que cede el centro para luego golpearlo con peones y piezas.',
    },
    why: {
      en: 'It teaches the most important attacking lesson in chess: when the centre is closed, attack where your pawn chain points — and how to time a kingside storm against a queenside race.',
      es: 'Enseña la lección de ataque más importante: cuando el centro está cerrado, ataca hacia donde apunta tu cadena de peones, y cómo medir una tormenta en el flanco de rey contra una carrera en el de dama.',
    },
    features: {
      en: 'Recognise it by Black pawns d6/e5/f5, fianchetto Bg7, knight f6 and castling, against White’s d4/e4/c4 chain. Black’s plans: …e5 hitting d4, …Nc6/…Nd7 rerouting, the …f5–f4–g5–g4 Mar del Plata storm, and …c5/…e6 opening the centre against the Sämisch. White’s plans: Classical Be2/O-O, Sämisch f3/Be3, Four Pawns, fianchetto, and the London set-up. Move order: …d6 and …e5 after …Bg7, and …Nd7 clears f6 before …f5. Traps: …Nxe4 against the Four Pawns, …Nxe4/…Qh4+ against Bh6, and …g3 against the castled king.',
      es: 'Reconócelo por los peones negros d6/e5/f5, el fianchetto Ag7, caballo f6 y enroque, contra la cadena blanca d4/e4/c4. Planes negros: …e5 contra d4, reordenación …Cc6/…Cd7, la tormenta Mar del Plata …f5–f4–g5–g4 y …c5/…e6 abriendo el centro contra el Sämisch. Planes blancos: Clásica Ae2/O-O, Sämisch f3/Ae3, Cuatro Peones, fianchetto y la estructura Londres. Orden: …d6 y …e5 después de …Ag7, y …Cd7 despeja f6 antes de …f5. Trampas: …Cxe4 contra los Cuatro Peones, …Cxe4/…Dh4+ contra Ah6 y …g3 contra el rey enrocado.',
    },
    match: { en: ["king's indian", 'kings indian', "king's indian defence", "king's indian defense", "king's indian opening"], es: ['india de rey', 'defensa india de rey', 'apertura india de rey'] },
    setup: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6',
    see: ['pirc-system', 'nimzo-system', 'dutch-system', 'fianchetto'],
  },
  {
    id: 'nimzo-system',
    topic: 'system',
    system: 'nimzo',
    term: { en: 'Nimzo-Indian Defence', es: 'Defensa Nimzoindia' },
    what: {
      en: 'Black’s 1…Nf6, …e6 and …Bb4 against 1.d4, pinning the c3 knight and fighting for e4; Black often accepts doubled pawns for the bishop pair and squares.',
      es: 'El 1…Cf6, …e6 y …Ab4 negro contra 1.d4, que clava el caballo de c3 y lucha por e4; a menudo acepta peones doblados a cambio de la pareja de alfiles y casillas.',
    },
    why: {
      en: 'You learn the deepest positional bargain in the openings: give the bishop pair, take the structure — and how to attack doubled pawns with pieces instead of waiting for the endgame.',
      es: 'Aprendes el trueque posicional más profundo de las aperturas: entrega la pareja de alfiles, toma la estructura, y cómo atacar los peones doblados con piezas en vez de esperar al final.',
    },
    features: {
      en: 'Recognise it by Black’s bishop on b4 pinning Nc3, pawns d5/e6, knights f6/d7, and a bishop on b7 in the “golden set-up”; White often has doubled c-pawns after …Bxc3. Black’s plans: …Ne4 with …f5 to glue the outpost, …c5 as a crowbar against c4, …Na6 recovering c5, …Ba6/…Na5/…Rc8 piling on c4, and …e5 closing the centre in the Hübner structure. White’s plans: Qc2, a3, f3, Nf3, and transpositions to the Queen’s Indian or fianchetto. Move order: …Bb4 only after Nc3, and …b6/…Bb7 before …Ne4. Traps: …Nxe4 when c3 is pinned, …Nb3 forks, and …Bxc4 when the defenders run out.',
      es: 'Reconócelo por el alfil negro en b4 clavando a Cc3, peones d5/e6, caballos f6/d7 y un alfil en b7 en la “estructura dorada”; las blancas suelen tener peones c doblados tras …Axc3. Planes negros: …Ce4 con …f5 para fijar el puesto avanzado, …c5 como palanca contra c4, …Ca6 recuperando c5, …Aa6/…Ca5/…Tc8 acumulando sobre c4 y …e5 cerrando el centro en la estructura Hübner. Planes blancos: Dc2, a3, f3, Cf3 y transposiciones a la India de Dama o al fianchetto. Orden: …Ab4 solo tras Cc3, y …b6/…Ab7 antes de …Ce4. Trampas: …Cxe4 cuando c3 está clavado, las horquillas …Cb3 y …Axc4 cuando se acaban los defensores.',
    },
    match: { en: ['nimzo-indian', 'nimzo indian', 'nimzo', 'nimzo-indian defence', 'nimzo-indian defense'], es: ['nimzoindia', 'defensa nimzoindia', 'nimzo-india', 'nimzo india'] },
    setup: '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O dxc4 8. Bxc4 Nbd7',
    see: ['queens-gambit-system', 'kings-indian-system', 'slav-system', 'pin', 'outpost'],
  },
  {
    id: 'dutch-system',
    topic: 'system',
    system: 'dutch',
    term: { en: 'Dutch Defence', es: 'Defensa Holandesa' },
    what: {
      en: 'Black’s 1…f5 against 1.d4, fighting for e4 from move one; the two main shapes are the Leningrad (…g6/…Bg7/…d6/…e5) and the Stonewall (…e6/…d5/…Bd6).',
      es: 'El 1…f5 negro contra 1.d4, que lucha por e4 desde la primera jugada; las dos formas principales son Leningrado (…g6/…Ag7/…d6/…e5) y Stonewall (…e6/…d5/…Ad6).',
    },
    why: {
      en: 'It gives you an aggressive answer to 1.d4 with a clear plan — and teaches the price of an early flank pawn: the king’s diagonal must be watched.',
      es: 'Te da una respuesta agresiva a 1.d4 con un plan claro, y enseña el precio de un peón de flanco temprano: hay que vigilar la diagonal del rey.',
    },
    features: {
      en: 'Recognise it by the pawn on f5, knight f6 and fianchetto Bg7 in the Leningrad; pawns d5/e6/f5 and Bd6 in the Stonewall. Black’s plans: Leningrad …e5 to open the long diagonal, …Qe8, …Nc6; Stonewall …Ne4/…Nd7/…Qh6 with …g5/…h5, and …g4 using h3 as a hook. White’s plans: the Staunton gambit e4, Bg5, g4/h4 hacks, and trading the dark-squared bishop. Move order: …f5 first, then choose the structure; …d6 before …e5. Traps: …Nxe4 when e4 is overloaded, …d5 returning the gambit pawn for the centre, and …g4 against h3.',
      es: 'Reconócelo por el peón f5, caballo f6 y fianchetto Ag7 en Leningrado; peones d5/e6/f5 y Ad6 en Stonewall. Planes negros: …e5 en Leningrado para abrir la gran diagonal, …De8, …Cc6; en Stonewall …Ce4/…Cd7/…Dh6 con …g5/…h5 y …g4 usando h3 como gancho. Planes blancos: el gambito Staunton e4, Ag5, golpes g4/h4 y cambiar el alfil de casillas negras. Orden: …f5 primero y luego elegir estructura; …d6 antes de …e5. Trampas: …Cxe4 cuando e4 está sobrecargado, …d5 devolviendo el peón de gambito por el centro y …g4 contra h3.',
    },
    match: { en: ['dutch', 'dutch defence', 'dutch defense', 'dutch opening', 'dutch system'], es: ['holandesa', 'defensa holandesa', 'apertura holandesa'] },
    setup: '1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8',
    see: ['stonewall-system', 'kings-indian-system', 'nimzo-system'],
  },
  {
    id: 'anti-london-system',
    topic: 'system',
    system: 'anti-london',
    term: { en: 'Fighting the London', es: 'Contra el sistema Londres' },
    what: {
      en: 'Black’s antidote to the London: a Grünfeld-style set-up with …Nf6, …d5, …g6, …Bg7, …O-O and …c5, hitting d4 and b2 and hunting the f4 bishop.',
      es: 'El antídoto negro contra el Londres: una estructura estilo Grünfeld con …Cf6, …d5, …g6, …Ag7, …O-O y …c5, que golpea d4 y b2 y caza el alfil de f4.',
    },
    why: {
      en: 'It shows how to play against a system instead of admiring it: you get a concrete plan (…c5, …Qb6, …Nh5, …e5) and learn to punish autopilot move orders.',
      es: 'Muestra cómo jugar contra un sistema en vez de admirarlo: obtienes un plan concreto (…c5, …Db6, …Ch5, …e5) y aprendes a castigar órdenes de jugadas automáticos.',
    },
    features: {
      en: 'Recognise it by Black pawns d5/c5/g6, fianchetto Bg7, rook on c8, queen on b6 or d7, and a knight on h5. Black’s plans: …c5 at d4, …Qb6 hitting b2 when White lacks Nbd2, the …c4 clamp with …b5–b4, …Nh5 plus …f6 attacking the e5 knight and g3 bishop, and …e5 taking the centre. White’s plans: the pyramid, Ne5 and f4, e4–e5 space, and queenside play. Move order: …Nf6 before …Bf5, …Qd7 instead of …Qb6 in the accelerated lines, and …Be7 against an early e5. Traps: …Bd3 deflections, …Nb4 against b4, and punishing Qxa7 with …Bd3.',
      es: 'Reconócelo por los peones negros d5/c5/g6, fianchetto Ag7, torre en c8, dama en b6 o d7 y caballo en h5. Planes negros: …c5 contra d4, …Db6 golpeando b2 cuando falta Cbd2, la abrazadera …c4 con …b5–b4, …Ch5 más …f6 atacando el caballo de e5 y el alfil de g3, y …e5 tomando el centro. Planes blancos: la pirámide, Ce5 y f4, espacio con e4–e5 y juego en el flanco de dama. Orden: …Cf6 antes de …Af5, …Dd7 en vez de …Db6 en las líneas aceleradas y …Ae7 contra un e5 temprano. Trampas: desvíos con …Ad3, …Cb4 contra b4 y castigar Dxa7 con …Ad3.',
    },
    match: { en: ['anti-london', 'anti london', 'fighting the london', 'beat the london'], es: ['anti-londres', 'anti londres', 'contra el londres', 'vencer al londres'] },
    setup: '1. d4 Nf6 2. Nf3 d5 3. Bf4 g6 4. e3 Bg7 5. Bd3 O-O 6. c3 c5 7. Nbd2 Nh5',
    see: ['london-system', 'stonewall-system', 'queens-gambit-system'],
  },
  {
    id: 'beat-english-system',
    topic: 'system',
    term: { en: 'Beat the English', es: 'Vencer a la Inglesa' },
    what: {
      en: 'Black’s answer to 1.c4: treat it as a reversed Sicilian with …e5, …Nf6, …d5 and …Nc6, hitting d5 and c3.',
      es: 'La respuesta negra a 1.c4: tratarlo como una siciliana invertida con …e5, …Cf6, …d5 y …Cc6, golpeando d5 y c3.',
    },
    why: {
      en: 'It gives you a ready-made plan against a flexible opening: take the centre with …d5, pin c3 with …Bb4, and punish slow fianchetto play.',
      es: 'Te da un plan ya hecho contra una apertura flexible: toma el centro con …d5, clava c3 con …Ab4 y castiga el juego lento del fianchetto.',
    },
    features: {
      en: 'Recognise it by Black pawns e5/d5, knight c6, bishop e7 or b4, against White’s c4/g3/Bg2. Black’s plans: …d5 striking the flank, …Nb6 to challenge the d5 knight, …Bb4 pinning c3, …e4 when tactics allow, and …Be7/…O-O. White’s plans: Nc3/g3/Bg2, d4, b4 expansion, and Nd5. Move order: …e5 first, then …d5 before White consolidates d4, and …Bb4 only when the pin works. Traps: punishing Qxd5 with Nxd5, …b5 against blind expansion, and loose knight jumps.',
      es: 'Reconócelo por los peones negros e5/d5, caballo c6, alfil e7 o b4, contra c4/g3/Ag2 blancos. Planes negros: …d5 golpeando el flanco, …Cb6 desafiando el caballo de d5, …Ab4 clavando c3, …e4 cuando la táctica lo permite y …Ae7/…O-O. Planes blancos: Cc3/g3/Ag2, d4, expansión b4 y Cd5. Orden: …e5 primero, luego …d5 antes de que las blancas consoliden d4, y …Ab4 solo cuando la clavada funciona. Trampas: castigar Dxd5 con Cxd5, …b5 contra una expansión ciega y saltos de caballo sueltos.',
    },
    match: { en: ['beat the english', 'anti-english', 'anti english'], es: ['vencer a los ingleses', 'vencer a la inglesa', 'anti-inglesa', 'contra la inglesa'] },
    setup: '1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2 Nb6 6. Nf3 Nc6 7. O-O Be7',
    see: ['english-system', 'sicilian-system', 'pin'],
  },
  {
    id: 'beat-italian-system',
    topic: 'system',
    term: { en: 'Beat the Italian', es: 'Vencer a la Italiana' },
    what: {
      en: 'Black’s answer to the Italian: meet Bc4 with …Nf6 and …Bc5, play …d6/…O-O, and hit the c3–d4 centre with …d5 or …Nxe4.',
      es: 'La respuesta negra a la Italiana: responder a Ac4 con …Cf6 y …Ac5, jugar …d6/…O-O y golpear el centro c3–d4 con …d5 o …Cxe4.',
    },
    why: {
      en: 'You learn that the Italian’s centre costs time: counter in the centre, return material when needed, and never defend passively against f7 tricks.',
      es: 'Aprendes que el centro de la Italiana cuesta tiempo: contraataca en el centro, devuelve material cuando haga falta y nunca defiendas pasivamente contra los trucos de f7.',
    },
    features: {
      en: 'Recognise it by Black’s …Nf6/…Bc5/…d6/…O-O against White’s Bc4/c3/d4. Black’s plans: …d5 against an early d4, …Nxe4 followed by …d5, …Na5/…c6 to blunt the bishop, and the Two Knights …Na5/…c6 line. White’s plans: the Pianissimo d3, c3/d4, the Fried Liver with Ng5, and the Evans b4. Move order: …Nf6 before …Bc5 in the Two Knights, and …d6 supports both …O-O and …d5. Traps: the Traxler …Bxf2+, …Nxd5 against the Fried Liver, and …Qg5 against the Blackburne Shilling.',
      es: 'Reconócelo por …Cf6/…Ac5/…d6/…O-O negras contra Ac4/c3/d4 blancas. Planes negros: …d5 contra un d4 temprano, …Cxe4 seguido de …d5, …Ca5/…c6 para embotar el alfil y la línea de Dos Caballos …Ca5/…c6. Planes blancos: el Pianissimo con d3, c3/d4, el Hígado Frito con Cg5 y el Evans b4. Orden: …Cf6 antes de …Ac5 en los Dos Caballos, y …d6 apoya tanto …O-O como …d5. Trampas: el Traxler …Axf2+, …Cxd5 contra el Hígado Frito y …Dg5 contra el Chelín de Blackburne.',
    },
    match: { en: ['beat the italian', 'anti-italian', 'anti italian'], es: ['vencer al italiano', 'vencer a la italiana', 'anti-italiana', 'contra la italiana'] },
    setup: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 d6 6. O-O O-O',
    see: ['italian-system', 'vienna-system', 'pin'],
  },
  {
    id: 'beat-vienna-system',
    topic: 'system',
    term: { en: 'Beat the Vienna', es: 'Vencer a la Vienesa' },
    what: {
      en: 'Black’s answer to the Vienna: meet f4 with …d5, defuse Qh5 with …Nxe4/…Nd6, and stay active against quiet set-ups.',
      es: 'La respuesta negra a la Vienesa: responder a f4 con …d5, desactivar Dh5 con …Cxe4/…Cd6 y mantenerse activo contra las estructuras tranquilas.',
    },
    why: {
      en: 'It teaches you to answer aggression with central counterplay: the Vienna’s f4 weakens the king, and …d5/…Nxe4 turn that cost into your initiative.',
      es: 'Te enseña a responder a la agresión con contrajuego central: el f4 de la Vienesa debilita al rey, y …d5/…Cxe4 convierten ese coste en tu iniciativa.',
    },
    features: {
      en: 'Recognise it by White’s Nc3/f4, queen on f3 or h5, against Black’s …Nf6/…d5/…Be7. Black’s plans: …d5 against f4, …f5 and …Be7 against the gambit, …Nxe4/…Nd6 against Qh5 (the Frankenstein–Dracula), and …d6/…O-O against Nf3. White’s plans: fxe5, d4, Qg3, and the queen net. Move order: …d5 immediately against f4, and …Nxe4 only when …d5 follows. Traps: …d5 forking after a careless Nxe4, and …Qd4/…Qxf2+ in the copycat line.',
      es: 'Reconócelo por Cc3/f4 blancos, dama en f3 o h5, contra …Cf6/…d5/…Ae7 negras. Planes negros: …d5 contra f4, …f5 y …Ae7 contra el gambito, …Cxe4/…Cd6 contra Dh5 (el Frankenstein–Drácula) y …d6/…O-O contra Cf3. Planes blancos: fxe5, d4, Dg3 y la red de dama. Orden: …d5 de inmediato contra f4, y …Cxe4 solo cuando sigue …d5. Trampas: …d5 horquillando tras un Cxe4 descuidado, y …Dd4/…Dxf2+ en la línea de la copia.',
    },
    match: { en: ['beat the vienna', 'anti-vienna', 'anti vienna'], es: ['vencer a viena', 'vencer a la vienesa', 'anti-vienesa', 'contra la vienesa'] },
    setup: '1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5 6. d4 Be7 7. Nge2 O-O',
    see: ['vienna-system', 'italian-system', 'pin'],
  },
  {
    id: 'beat-caro-kann-system',
    topic: 'system',
    term: { en: 'Beat the Caro-Kann', es: 'Contra la Caro-Kann' },
    what: {
      en: 'White’s plan against the Caro-Kann: the Two Knights with Nf3 and Nc3, Be2 against the pin, d4 and e5, then Ng5 hitting the weakened e6/f7.',
      es: 'El plan blanco contra la Caro-Kann: los Dos Caballos con Cf3 y Cc3, Ae2 contra la clavada, d4 y e5, y luego Cg5 golpeando e6/f7 debilitados.',
    },
    why: {
      en: 'It shows how to punish a solid defence by refusing its quiet script: grab space with e5, trade off Black’s good bishop, and play against the c6/d5 wall.',
      es: 'Muestra cómo castigar una defensa sólida negándose a su guion tranquilo: gana espacio con e5, cambia el alfil bueno negro y juega contra el muro c6/d5.',
    },
    features: {
      en: 'Recognise it by White’s Nf3/Nc3, pawns e4/d4/e5, Be2 and Ng5, against Black’s c6/d5/e6 and the …Bg4 pin. White’s plans: Be2 avoids weakening h3 and lets the knight recapture, d4 joins only when supported, e5 kicks Nf6 and takes f6/d6 away, and Ng5 targets e6/f7; when Black’s king stays central, the e-file becomes a mating net. Black’s plans: …dxe4 and …Nf6/…Nd7, …Bxf3 to damage the pawns, …c5 against d4, and …Be7/…O-O. Move order: Nf3 before Nc3, Be2 before d4 when pinned, and e5 before Black frees with …c5. Traps: Black’s …Bxf3 pin-and-trade squeeze, and White’s Ng5/Nd6 nets once the e-file opens.',
      es: 'Reconócelo por Cf3/Cc3 blancos, peones e4/d4/e5, Ae2 y Cg5, contra c6/d5/e6 negros y la clavada …Ag4. Planes blancos: Ae2 evita debilitar h3 y permite recapturar con el caballo, d4 entra solo con apoyo, e5 expulsa a Cf6 y le quita f6/d6, y Cg5 apunta a e6/f7; si el rey negro queda en el centro, la columna e se vuelve red de mate. Planes negros: …dxe4 y …Cf6/…Cd7, …Axf3 para dañar los peones, …c5 contra d4 y …Ae7/…O-O. Orden: Cf3 antes de Cc3, Ae2 antes de d4 si hay clavada, y e5 antes de que las negras se liberen con …c5. Trampas: la squeeze …Axf3 de las negras y las redes Cg5/Cd6 blancas cuando se abre la columna e.',
    },
    match: { en: ['beat the caro-kann', 'beat the caro kann', 'anti-caro-kann', 'anti caro'], es: ['contra la caro-kann', 'vencer a la caro-kann', 'anti-caro-kann'] },
    setup: '1. e4 c6 2. Nf3 d5 3. Nc3 Bg4 4. Be2 e6 5. d4 Nf6 6. e5 Nfd7 7. Ng5 Bxe2 8. Nxe2 Be7',
    see: ['caro-kann-system', 'sicilian-system', 'pin'],
  },
  {
    id: 'beat-queens-gambit-system',
    topic: 'system',
    term: { en: "Beat the Queen's Gambit", es: 'Vencer al Gambito de Dama' },
    what: {
      en: "Black’s answer to the Queen’s Gambit: take c4 and give it back on your terms, hold d5 with …c6/…e6, then hit d4 with …c5 or …dxc4.",
      es: 'La respuesta negra al Gambito de Dama: toma c4 y devuélvelo en tus términos, sostén d5 con …c6/…e6 y luego golpea d4 con …c5 o …dxc4.',
    },
    why: {
      en: 'It teaches how to meet a pressure opening with concrete plans instead of passive defence, and how to handle the Carlsbad minority attack with …Ne4.',
      es: 'Enseña a enfrentar una apertura de presión con planes concretos en vez de defensa pasiva, y a manejar el ataque de minoría Carlsbad con …Ce4.',
    },
    features: {
      en: 'Recognise it by Black pawns d5/c6/e6, …dxc4 and …b5, …Be7/…O-O, …Nbd7 and …Rc8, against White’s Bg5 pin and c4 pawn. Black’s plans: …dxc4 when Bxc4 costs White a tempo, …b5 gaining space, …c5 against d4 (the Tarrasch), …Ne4 against the minority attack, and trading the right pieces. White’s plans: the minority attack b4–b5, central e4, and the isolated d-pawn. Move order: …dxc4 after White’s bishop commits, …c6 before …e6 if the bishop must stay free, and …Ne4 before b5 lands. Traps: White’s premature c5 grab, the tempting e4 capture, and pins on the f6 knight.',
      es: 'Reconócelo por los peones negros d5/c6/e6, …dxc4 y …b5, …Ae7/…O-O, …Cbd7 y …Tc8, contra el Ag5 blanco y su peón c4. Planes negros: …dxc4 cuando Axc4 cuesta un tiempo a las blancas, …b5 ganando espacio, …c5 contra d4 (el Tarrasch), …Ce4 contra el ataque de minoría y cambiar las piezas correctas. Planes blancos: el ataque de minoría b4–b5, el e4 central y el peón dama aislado. Orden: …dxc4 después de que el alfil blanco se comprometa, …c6 antes de …e6 si el alfil debe quedar libre, y …Ce4 antes de que llegue b5. Trampas: la toma prematura c5 blanca, la tentadora captura en e4 y las clavadas sobre el caballo de f6.',
    },
    match: { en: ["beat the queen's gambit", 'beat the queens gambit', "anti-queen's gambit"], es: ['vencer al gambito de dama', 'contra el gambito de dama', 'anti-gambito de dama'] },
    setup: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 Nbd7 7. Rc1 c6 8. Bd3 dxc4 9. Bxc4 b5',
    see: ['queens-gambit-system', 'slav-system', 'catalan-system'],
  },
  {
    id: 'beat-slav-system',
    topic: 'system',
    term: { en: 'Beat the Slav', es: 'Contra la Eslava' },
    what: {
      en: 'White’s answer to the Slav: the slow Slav with e3, cxd5, Qb3 and Bb5+, clamping d5 and trading Black’s good bishop before breaking with e4.',
      es: 'La respuesta blanca a la Eslava: la Eslava lenta con e3, cxd5, Db3 y Ab5+, que fija d5, cambia el alfil bueno negro y rompe con e4.',
    },
    why: {
      en: 'It shows how to attack a solid structure by fixing its weak pawn and using the c-file and e4 break, instead of allowing …b5–…c4 to trap your bishop.',
      es: 'Muestra cómo atacar una estructura sólida fijando su peón débil y usando la columna c y la ruptura e4, en vez de permitir que …b5–…c4 atrape tu alfil.',
    },
    features: {
      en: 'Recognise it by White pawns d4/c4/e3, Nf3/Nc3, Bb5+ or Bc4 and Qb3, against Black’s d5/c6 and Bf5. White’s plans: cxd5 to fix d5 as a target, Qb3 hitting b7 and d5, Bb5+ to trade the c6 knight or force …Nc6, Bc2 stepping back from …c4, and e4 as the freeing break. Black’s plans: …Bf5 before …e6, …dxc4 with …b5–…c4 trapping the bishop, …e6/…Be7/…O-O, and …Nbd7. Move order: e3 first keeps the slow Slav, cxd5 before Black consolidates, and Bc2 before …c4 arrives. Traps: the …b5–…c4 bishop trap, …Qb6 trading queens, and …Ne4 jumps.',
      es: 'Reconócelo por los peones blancos d4/c4/e3, Cf3/Cc3, Ab5+ o Ac4 y Db3, contra d5/c6 negros y Af5. Planes blancos: cxd5 para fijar d5 como objetivo, Db3 golpeando b7 y d5, Ab5+ para cambiar el caballo de c6 o forzar …Cc6, Ac2 retrocediendo ante …c4 y e4 como ruptura liberadora. Planes negros: …Af5 antes de …e6, …dxc4 con …b5–…c4 atrapando el alfil, …e6/…Ae7/…O-O y …Cbd7. Orden: e3 primero mantiene la Eslava lenta, cxd5 antes de que las negras consoliden y Ac2 antes de que llegue …c4. Trampas: la trampa de alfil …b5–…c4, …Db6 cambiando damas y los saltos …Ce4.',
    },
    match: { en: ['beat the slav', 'anti-slav'], es: ['contra la eslava', 'vencer a la eslava', 'anti-eslava'] },
    setup: '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. cxd5 cxd5 6. Qb3 Qb6 7. Qxb6 axb6 8. Nc3 e6 9. Bb5+ Nc6',
    see: ['slav-system', 'queens-gambit-system', 'pin'],
  },
  {
    id: 'beat-french-system',
    topic: 'system',
    term: { en: 'Beat the French', es: 'Contra la Francesa' },
    what: {
      en: 'White’s answer to the French: the Tarrasch with 3.Nd2, supporting e4, keeping c3 free and sidestepping the …Bb4 pin, then trading on d5 to attack the isolated pawn.',
      es: 'La respuesta blanca a la Francesa: el Tarrasch con 3.Cd2, que apoya e4, deja libre c3 y evita la clavada …Ab4, para luego cambiar en d5 y atacar el peón aislado.',
    },
    why: {
      en: 'It shows how to make a solid wall pay: avoid the pin, leave Black with a d5 pawn that has no partner, and control the square in front of it.',
      es: 'Muestra cómo hacer pagar a un muro sólido: evita la clavada, deja a las negras con un peón d5 sin compañero y controla la casilla delante de él.',
    },
    features: {
      en: 'Recognise it by White’s Nd2/Ngf3, pawns e4/d4, Bb5 and O-O, against Black’s e6/d5/c5. White’s plans: exd5 to fix the isolated d5 pawn, Bb5 to pressure, dxc5 and Nb3 to blockade the square in front of it, and play on the e-file and the h7 diagonal. Black’s plans: …Qa5+ to fork, …cxd4 to open the centre, …Nge7/…Bd6 to develop, and …f6 against e5. Move order: Nd2 before Nf3 avoids …Bb4, exd5 only when the recapture leaves an isolani, and c3 stays free for the pawn. Traps: Black’s …Qa5+ fork, and White’s e-file and h7 attacks.',
      es: 'Reconócelo por Cd2/Cgf3 blancos, peones e4/d4, Ab5 y enroque, contra e6/d5/c5 negros. Planes blancos: exd5 para fijar el peón d5 aislado, Ab5 para presionar, dxc5 y Cb3 para bloquear la casilla delante de él, y juego por la columna e y la diagonal de h7. Planes negros: …Da5+ para hacer una horquilla, …cxd4 para abrir el centro, …Cge7/…Ad6 para desarrollar y …f6 contra e5. Orden: Cd2 antes de Cf3 evita …Ab4, exd5 solo cuando la recaptura deja un aislado, y c3 queda libre para el peón. Trampas: la horquilla …Da5+ negra y los ataques blancos por la columna e y h7.',
    },
    match: { en: ['beat the french', 'anti-french'], es: ['contra la francesa', 'vencer a la francesa', 'anti-francesa'] },
    setup: '1. e4 e6 2. d4 d5 3. Nd2 c5 4. Ngf3 Nc6 5. exd5 exd5 6. Bb5 Bd6 7. dxc5 Bxc5 8. O-O Nge7 9. Nb3 Bd6',
    see: ['french-system', 'caro-kann-system', 'outpost'],
  },
  {
    id: 'beat-kings-indian-system',
    topic: 'system',
    term: { en: "Beat the King's Indian", es: 'Contra la India de Rey' },
    what: {
      en: 'White’s answer to the King’s Indian: the Classical clamp with d5 closing the centre, Ne1–d3 rerouting, and a queenside plan before Black’s kingside storm.',
      es: 'La respuesta blanca a la India de Rey: el candado Clásico con d5 cerrando el centro, Ce1–d3 reubicándose y un plan en el flanco de dama antes de la tormenta negra.',
    },
    why: {
      en: 'It teaches how to use a space advantage patiently: close the centre, reroute the worst piece, and race on the queenside instead of panicking when …f5 arrives.',
      es: 'Enseña a usar la ventaja de espacio con paciencia: cierra el centro, reubica la peor pieza y corre en el flanco de dama en vez de entrar en pánico cuando llega …f5.',
    },
    features: {
      en: 'Recognise it by White’s pawns d5/e4/c4, Be2/Be3 and Ne1–d3, against Black’s …e5/…f5, Bg7 and Ne7/Nd7. White’s plans: d5 to close the centre, Ne1–d3 to defend and free pieces, b4/c5 queenside expansion, exf5 or h3 against the storm, and Be3 trading the dark-squared bishop. Black’s plans: …f5–f4 and …g5–g4, …Nf6/…Nd7 rerouting, and …c5/…e6 opening the centre against the clamp. Move order: d5 before Black plays …f5, Ne1 before the storm, and Be3 before …Ng4 tricks. Traps: …Nxe4/…Qh4+ against Bh6, …g3 sacrifices, and White’s queenside breakthrough.',
      es: 'Reconócelo por los peones blancos d5/e4/c4, Ae2/Ae3 y Ce1–d3, contra …e5/…f5, Ag7 y Ce7/Cd7 negros. Planes blancos: d5 para cerrar el centro, Ce1–d3 para defender y liberar piezas, expansión b4/c5 en el flanco de dama, exf5 o h3 contra la tormenta, y Ae3 cambiando el alfil de casillas negras. Planes negros: …f5–f4 y …g5–g4, reordenación …Cf6/…Cd7 y …c5/…e6 abriendo el centro contra el candado. Orden: d5 antes de que las negras jueguen …f5, Ce1 antes de la tormenta y Ae3 antes de los trucos …Cg4. Trampas: …Cxe4/…Dh4+ contra Ah6, sacrificios …g3 y la ruptura blanca en el flanco de dama.',
    },
    match: { en: ["beat the king's indian", 'beat the kings indian', "anti-king's indian"], es: ['contra la india de rey', 'vencer a la india de rey', 'anti-india de rey'] },
    setup: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Be3 f5',
    see: ['kings-indian-system', 'pirc-system', 'outpost'],
  },
  {
    id: 'beat-nimzo-system',
    topic: 'system',
    term: { en: 'Beat the Nimzo-Indian', es: 'Contra la Nimzoindia' },
    what: {
      en: 'White’s answer to the Nimzo: 4.Qc2 and a3, keeping the pawns healthy, winning the bishop pair, and playing on the c-file and in the centre.',
      es: 'La respuesta blanca a la Nimzoindia: 4.Dc2 y a3, que mantiene sanos los peones, gana la pareja de alfiles y juega por la columna c y el centro.',
    },
    why: {
      en: 'It shows how to refuse the Nimzo bargain: if your pawns stay healthy, the two bishops become a long-term weapon and Black’s queenside pawns become targets.',
      es: 'Muestra cómo rechazar el trato de la Nimzoindia: si tus peones siguen sanos, la pareja de alfiles se vuelve un arma a largo plazo y los peones del flanco de dama negro, objetivos.',
    },
    features: {
      en: 'Recognise it by White’s Qc2, a3 and Qxc3, Be2/O-O, and b4/e4 expansion, against Black’s …Bxc3, …b6/…Bb7 and …d6/…Nbd7. White’s plans: a3 to force the trade on your terms, Qxc3 recapturing, b4 and e4 expansion, c-file pressure, and Nh3/Be2 against …Ne4/…f5. Black’s plans: …c5/…Na6, …Ne4–…f5 smothering the bishop, …d5, and …e5. Move order: Qc2 before a3, a3 only after …O-O, and b4 before Black blockades c5. Traps: the …c5–…Na6 pawn bait, the …Ne4–…f5 clamp, and …Bxc3 structural damage.',
      es: 'Reconócelo por Dc2, a3 y Dxc3 blancas, Ae2/O-O y expansión b4/e4, contra …Axc3, …b6/…Ab7 y …d6/…Cbd7 negros. Planes blancos: a3 para forzar el cambio en tus términos, Dxc3 recapturando, expansión b4 y e4, presión en la columna c y Ch3/Ae2 contra …Ce4/…f5. Planes negros: …c5/…Ca6, …Ce4–…f5 asfixiando el alfil, …d5 y …e5. Orden: Dc2 antes de a3, a3 solo tras …O-O y b4 antes de que las negras bloqueen c5. Trampas: el cebo …c5–…Ca6, la abrazadera …Ce4–…f5 y el daño estructural …Axc3.',
    },
    match: { en: ['beat the nimzo-indian', 'beat the nimzo indian', 'anti-nimzo-indian'], es: ['contra la nimzoindia', 'vencer a la nimzoindia', 'anti-nimzoindia'] },
    setup: '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Nf3 Bb7 8. e3 d6 9. Be2 Nbd7 10. O-O',
    see: ['nimzo-system', 'queens-gambit-system', 'pin'],
  },
  {
    id: 'beat-sicilian-system',
    topic: 'system',
    term: { en: 'Beat the Sicilian', es: 'Contra la Siciliana' },
    what: {
      en: 'White’s answer to the Sicilian: 2.c3, supporting d4, meeting …cxd4 with cxd4, and sidestepping the Open Sicilian’s theory.',
      es: 'La respuesta blanca a la Siciliana: 2.c3, que apoya d4, responde a …cxd4 con cxd4 y evita la teoría de la Siciliana Abierta.',
    },
    why: {
      en: 'One move gives you a full centre and takes Black out of prepared lines; you learn to recognise the isolated d-pawn, the e5 chain and the French-style wall.',
      es: 'Una sola jugada te da un centro completo y saca a las negras de sus líneas preparadas; aprendes a reconocer el peón dama aislado, la cadena con e5 y el muro estilo francés.',
    },
    features: {
      en: 'Recognise it by White’s pawns e4/d4, the c3 pawn exchanged, Nf3/Nc3 and Be2, against Black’s …d5/…Nc6/…Bg4/…e6. White’s plans: exd5 and d4 for the isolani, e5 against …Nf6, Bc4/Bb3 against …Nc6, and Qa4+/Bb5+ traps. Black’s plans: …d5, …Nf6 with …Nd5, …e6, the …c4 bishop trap, and the …Qa4+ queen hunt. Move order: c3 on move two, d4 before Black blockades, and Nf3 before e5. Traps: the …c4 bishop trap, …Qa4+, and White’s Qa4+ fork, Bb5+ material trap and wandering-knight mate.',
      es: 'Reconócelo por los peones blancos e4/d4, el peón c3 cambiado, Cf3/Cc3 y Ae2, contra …d5/…Cc6/…Ag4/…e6 negros. Planes blancos: exd5 y d4 para el aislado, e5 contra …Cf6, Ac4/Ab3 contra …Cc6 y las trampas Da4+/Ab5+. Planes negros: …d5, …Cf6 con …Cd5, …e6, la trampa de alfil …c4 y la caza de dama …Da4+. Orden: c3 en la segunda jugada, d4 antes de que las negras bloqueen y Cf3 antes de e5. Trampas: la trampa de alfil …c4, …Da4+ y la horquilla Da4+, la trampa material Ab5+ y el mate del caballo errante blancos.',
    },
    match: { en: ['beat the sicilian', 'sicilian antidote'], es: ['contra la siciliana', 'vencer a la siciliana'] },
    setup: '1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nc6 5. Nf3 Bg4 6. Be2 cxd4 7. cxd4 e6 8. Nc3 Qa5 9. O-O Nf6',
    see: ['sicilian-system', 'english-system', 'outpost'],
  },
  {
    id: 'beat-dutch-system',
    topic: 'system',
    term: { en: 'Beat the Dutch', es: 'Contra la Holandesa' },
    what: {
      en: 'White’s answer to the Dutch: g3 and Bg2 on the long diagonal, c4 and d5 clamping the centre, and queenside play against the dark squares …f5 weakened.',
      es: 'La respuesta blanca a la Holandesa: g3 y Ag2 en la gran diagonal, c4 y d5 fijando el centro, y juego en el flanco de dama contra las casillas negras que …f5 debilitó.',
    },
    why: {
      en: 'It shows how to punish an aggressive flank system: …f5 concedes e5 and the dark squares, so clamp d5, trade the dark-squared bishops, and expand on the queenside.',
      es: 'Muestra cómo castigar un sistema de flanco agresivo: …f5 concede e5 y las casillas negras, así que fija d5, cambia los alfiles de casillas negras y expande por el flanco de dama.',
    },
    features: {
      en: 'Recognise it by White’s pawns d4/c4, fianchetto Bg2, Nf3/Nc3 and the d5 clamp, against …f5/…Nf6/…g6/…Bg7 or …e6/…d5. White’s plans: d5 clamps e6/c6, b3/a4/b4 queenside expansion, Bg5/Be3 trading the dark-squared bishop, dxe5 against …e5, and b5 against …Qh5/…g5. Black’s plans: the …e5 break, …Qe8/…Nc6, the …Qh5 and …g5 kingside attack, and the Stonewall …Ne4. Move order: g3 before c4, d5 before Black plays …e5, and b3 to keep the bishop. Traps: …Nxe4 when e4 is loose, …g4 against h3, and dxe5 winning a pawn when …e5 is premature.',
      es: 'Reconócelo por los peones blancos d4/c4, el fianchetto Ag2, Cf3/Cc3 y el candado d5, contra …f5/…Cf6/…g6/…Ag7 o …e6/…d5. Planes blancos: d5 fija e6/c6, expansión b3/a4/b4 en el flanco de dama, Ag5/Ae3 cambiando el alfil de casillas negras, dxe5 contra …e5 y b5 contra …Dh5/…g5. Planes negros: la ruptura …e5, …De8/…Cc6, el ataque …Dh5 y …g5, y el …Ce4 del Stonewall. Orden: g3 antes de c4, d5 antes de que las negras jueguen …e5 y b3 para conservar el alfil. Trampas: …Cxe4 cuando e4 está suelto, …g4 contra h3, y dxe5 ganando un peón cuando …e5 es prematura.',
    },
    match: { en: ['beat the dutch', 'dutch antidote'], es: ['contra la holandesa', 'vencer a la holandesa'] },
    setup: '1. d4 f5 2. g3 Nf6 3. Bg2 g6 4. Nf3 Bg7 5. O-O O-O 6. c4 d6 7. Nc3 Nc6 8. d5 Na5 9. b3',
    see: ['dutch-system', 'stonewall-system', 'fianchetto'],
  },
  {
    id: 'beat-pirc-system',
    topic: 'system',
    term: { en: 'Beat the Pirc', es: 'Contra la Pirc' },
    what: {
      en: 'White’s answer to the Pirc: the Fianchetto Pirc with g3, Bg2, Nge2, h3 and Be3, a flexible clamp that keeps the centre solid and the long diagonal yours.',
      es: 'La respuesta blanca a la Pirc: la Pirc fianchetto con g3, Ag2, Cge2, h3 y Ae3, un candado flexible que mantiene sólido el centro y la gran diagonal en tu poder.',
    },
    why: {
      en: 'It shows how to deny the Pirc its counterplay: keep the centre solid instead of overextending, clamp with d5, and use the long diagonal and the queenside.',
      es: 'Muestra cómo negar a la Pirc su contrajuego: mantén el centro sólido en vez de extenderte, fija con d5 y usa la gran diagonal y el flanco de dama.',
    },
    features: {
      en: 'Recognise it by White’s pawns e4/d4, fianchetto Bg2, Nge2, h3/Be3 and O-O, against Black’s …d6/…g6/…Bg7/…e5/…Nc6/…Re8. White’s plans: h3 stops …Bg4, Be3 supports d4 and prepares d5, Nxd4 after …exd4, the d5 clamp, and queenside play. Black’s plans: …e5 against d4, …exd4 and …Re8 pressure, …c6/…b5–…b4, …Bg4 trading the knight, and …Nbd7. Move order: g3 before Nf3 to keep the long diagonal, Nge2 so f4/d4 stay flexible, and h3 before …Bg4. Traps: the …b5–…b4 queenside bait, …Bg4, and White’s e5/d5 clamp.',
      es: 'Reconócelo por los peones blancos e4/d4, el fianchetto Ag2, Cge2, h3/Ae3 y el enroque, contra …d6/…g6/…Ag7/…e5/…Cc6/…Te8 negros. Planes blancos: h3 detiene …Ag4, Ae3 apoya d4 y prepara d5, Cxd4 tras …exd4, el candado d5 y el juego en el flanco de dama. Planes negros: …e5 contra d4, …exd4 y la presión …Te8, …c6/…b5–…b4, …Ag4 cambiando el caballo y …Cbd7. Orden: g3 antes de Cf3 para conservar la gran diagonal, Cge2 para dejar f4/d4 flexibles y h3 antes de …Ag4. Trampas: el cebo …b5–…b4, …Ag4 y el candado blanco e5/d5.',
    },
    match: { en: ['beat the pirc', 'pirc antidote'], es: ['contra la pirc', 'vencer a la pirc'] },
    setup: '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. g3 Bg7 5. Bg2 O-O 6. Nge2 e5 7. O-O Nc6 8. h3 Re8 9. Be3 exd4 10. Nxd4',
    see: ['pirc-system', 'kings-indian-system', 'fianchetto'],
  },
  {
    id: 'beat-stonewall-system',
    topic: 'system',
    term: { en: 'Beat the Stonewall', es: 'Contra la Stonewall' },
    what: {
      en: 'Black’s answer to the Stonewall: hit d4 with …c5, challenge the attacking Bd3 with …Bd6, and use the e4 hole White’s e3/f4 pawns leave behind.',
      es: 'La respuesta negra al Stonewall: golpear d4 con …c5, desafiar el Ad3 atacante con …Ad6 y usar el hueco de e4 que dejan los peones blancos e3/f4.',
    },
    why: {
      en: 'It shows how to defuse a fixed attacking set-up: trade the bishop that aims at h7, fix d4 as a target, and plant a piece on e4 before the kingside attack lands.',
      es: 'Muestra cómo desactivar una estructura de ataque fija: cambia el alfil que apunta a h7, fija d4 como objetivo y coloca una pieza en e4 antes de que llegue el ataque.',
    },
    features: {
      en: 'Recognise it by White’s pawns d4/e3/f4, Bd3 and Nf3/Nd2, against Black’s …d5/…e6/…c5/…Bd6/…b6 and castling. Black’s plans: …c5 at d4, …cxd4 and …Bxd3 removing the attacker, …Ne4/…Nd7 heading for e4, …b6/…Bb7, and …f5/…e5 at the right moment. White’s plans: Ne5, Rf3–h3, Qf3/Qh5, Bxh7+ and g4. Move order: …c5 before White completes the wall, …Bd6 before …b6, and …Ne4 only when e4 is truly a hole. Traps: the Greek gift Bxh7+ and the g4 storm; …Nxe4 tactics against a loose centre.',
      es: 'Reconócelo por los peones blancos d4/e3/f4, Ad3 y Cf3/Cd2, contra …d5/…e6/…c5/…Ad6/…b6 y el enroque negros. Planes negros: …c5 contra d4, …cxd4 y …Axd3 eliminando al atacante, …Ce4/…Cd7 hacia e4, …b6/…Ab7 y …f5/…e5 en el momento justo. Planes blancos: Ce5, Tf3–h3, Df3/Dh5, Axh7+ y g4. Orden: …c5 antes de que las blancas completen el muro, …Ad6 antes de …b6 y …Ce4 solo cuando e4 es realmente un hueco. Trampas: el regalo griego Axh7+ y la tormenta g4; las tácticas …Cxe4 contra un centro suelto.',
    },
    match: { en: ['beat the stonewall', 'stonewall antidote'], es: ['contra la stonewall', 'vencer a la stonewall'] },
    setup: '1. d4 d5 2. e3 Nf6 3. Bd3 e6 4. f4 c5 5. c3 Nc6 6. Nf3 Bd6 7. O-O O-O 8. Nbd2 b6',
    see: ['stonewall-system', 'dutch-system', 'london-system'],
  },
  {
    id: 'beat-catalan-system',
    topic: 'system',
    term: { en: 'Beat the Catalan', es: 'Contra la Catalana' },
    what: {
      en: 'Black’s answer to the Catalan: accept c4, give it back on your terms, trade the strong g2 bishop with …Bc6, and break with …c5.',
      es: 'La respuesta negra a la Catalana: aceptar c4, devolverlo en tus términos, cambiar el fuerte alfil de g2 con …Ac6 y romper con …c5.',
    },
    why: {
      en: 'It shows how to neutralise a long-diagonal system: remove the bishop that gives the Catalan its pressure, fix d4 with …c5, and use the holes …a6/…b5 leave on the queenside.',
      es: 'Muestra cómo neutralizar un sistema de gran diagonal: elimina el alfil que da su presión a la Catalana, fija d4 con …c5 y usa los huecos que …a6/…b5 dejan en el flanco de dama.',
    },
    features: {
      en: 'Recognise it by White’s pawns d4/c4/g3, Bg2 and Qc2, against Black’s …d5/…e6/…dxc4/…a6/…Bd7/…Bc6. Black’s plans: …dxc4 to open the diagonal and return the pawn, …Bc6 trading Bg2, …c5 hitting d4, …b5/…Bb7 for queenside space, and …Nd7/…Rc8. White’s plans: Qxc4, e4, Rd1, Ne5, and the holes the a4 pawn leaves. Move order: …dxc4 only after …Be7/O-O, …a6/…Bd7 to prepare …Bc6, and …c5 before White plays e4. Traps: White’s Ne5/Nxc6 exchange sacrifice and bxa6; clinging to c4 with …b5 is a bait to avoid.',
      es: 'Reconócelo por los peones blancos d4/c4/g3, Ag2 y Dc2, contra …d5/…e6/…dxc4/…a6/…Ad7/…Ac6 negros. Planes negros: …dxc4 para abrir la diagonal y devolver el peón, …Ac6 cambiando el Ag2, …c5 contra d4, …b5/…Ab7 para espacio en el flanco de dama y …Cd7/…Tc8. Planes blancos: Dxc4, e4, Td1, Ce5 y los huecos que deja el peón a4. Orden: …dxc4 solo tras …Ae7/O-O, …a6/…Ad7 para preparar …Ac6, y …c5 antes de que las blancas jueguen e4. Trampas: el sacrificio de cambio Ce5/Cxc6 y bxa6 blancos; aferrarse a c4 con …b5 es un cebo que hay que evitar.',
    },
    match: { en: ['beat the catalan', 'catalan antidote'], es: ['contra la catalana', 'vencer a la catalana'] },
    setup: '1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O 7. Qc2 a6 8. a4 Bd7 9. Qxc4 Bc6',
    see: ['catalan-system', 'queens-gambit-system', 'fianchetto'],
  },
]
