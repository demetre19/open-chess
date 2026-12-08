import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Catalan" opening guide, Rozman "How to Win at Chess II"
// (Catalan central-break example), Silman "Reassess Your Chess" (structures). All text is original.

const START = after('d4 d5 c4 e6 Nf3 Nf6 g3')
const START_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3')
const LONG = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2')
const LONG_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2')
const OPEN = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2')
const OPEN_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2')
const OPEN_NC6 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6')
const OPEN_NC6_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6')
const OPEN_BE7 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O')
const OPEN_BE7_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O')
const CLOSED = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O Nbd7')
const CLOSED_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O Nbd7')
const HOLD = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5')
const HOLD_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5')
const RECOVERED = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4 Bc6')
const RECOVERED_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4 Bc6')
const E4_PREP = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7')
const E4_PREP_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7')
const HOLD_A6 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6 O-O b5')
const HOLD_A6_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 a6 O-O b5')
const HANGING = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c5 cxd5 exd5 Nc3 Nc6')
const HANGING_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c5 cxd5 exd5 Nc3 Nc6')
const ROOKTRAP = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5')
const ROOKTRAP_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5')
const B4TACTIC = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 b4')
const B4TACTIC_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 b4')
const OPEN_C5 = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 c5 Qa4+ Nc6 O-O Bd7')
const OPEN_C5_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 c5 Qa4+ Nc6 O-O Bd7')
const A6TRAP = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 Bb7 axb5 a6')
const A6TRAP_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 Bb7 axb5 a6')

export const CATALAN_INFO: SystemInfo = {
  id: 'catalan',
  side: 'w',
  family: 'white-d4',
  name: { en: 'Catalan', es: 'Catalana' },
  tagline: {
    en: 'A Queen’s Gambit powered by the long diagonal',
    es: 'Un Gambito de Dama impulsado por la gran diagonal',
  },
}

const HOME = after('')
const HOME_LAST = lastMoveOf('')
const CAT_MAIN_LINE = 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7'
const CAT_TARGET = after(CAT_MAIN_LINE)
const CAT_TARGET_LAST = lastMoveOf(CAT_MAIN_LINE)
const CAT_OPEN_LINE = 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4'
const CAT_HOLD_LINE = 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 Bb7 axb5 a6 bxa6'
const CAT_SLAV_LINE = 'd4 d5 c4 c6 Nf3 Nf6 g3 e6 Bg2 Be7 O-O O-O'
const CAT_QI_LINE = 'd4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O'
const CAT_HOLD_SHORT = 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5'
const CAT_ROOKTRAP_WALK = 'd4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5'
const CAT_CHAIN = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 c6')
const CAT_CHAIN_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 b5 a4 c6')
const CAT_E4_READY = after('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7 Rd1 Nbd7')
const CAT_E4_READY_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7 Rd1 Nbd7')
const CAT_DIAG_TACTIC = after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5 Ne5 Bb7')
const CAT_DIAG_TACTIC_LAST = lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4 Bg2 Nc6 O-O b5 Ne5 Bb7')

const CAT_MAIN_NOTES = {
  0: l('d4 takes the centre first; the Catalan is still a Queen’s Gambit at heart.', 'd4 toma primero el centro: la catalana sigue siendo un Gambito de Dama en esencia.'),
  2: l('c4 asks the central question before Black settles.', 'c4 plantea la pregunta central antes de que las negras se acomoden.'),
  4: l('Nf3 develops a certain move and controls e5 before committing the bishop.', 'Cf3 desarrolla una jugada segura y controla e5 antes de comprometer al alfil.'),
  6: l('g3 begins the fianchetto: the bishop will pressure the centre from a safe square.', 'g3 inicia el fianchetto: el alfil presionará el centro desde una casilla segura.'),
  8: l('Bg2 is the soul of the opening, looking through d5 toward the queenside.', 'Ag2 es el alma de la apertura, mirando a través de d5 hacia el flanco de dama.'),
  10: l('Castle before opening the diagonal; pressure works best with a safe king.', 'Enroca antes de abrir la diagonal: la presión funciona mejor con el rey seguro.'),
  12: l('Qc2 supports e4 and watches c4 if Black ever captures it.', 'Dc2 apoya e4 y vigila c4 si las negras alguna vez capturan.'),
  14: l('The knight uses d2 so c3 stays free and e4 receives another helper.', 'El caballo usa d2 para que c3 quede libre y e4 reciba otro apoyo.'),
}
const CAT_OPEN_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: l('Black took the loan. Finish the cathedral first — the pawn is not running away.', 'Las negras tomaron el préstamo. Termina primero la catedral: el peón no va a huir.'),
  10: l('Castle and only then choose the cleanest way to attack c4.', 'Enroca y solo después elige la forma más limpia de atacar c4.'),
  12: l('Qc2 attacks the pawn while preparing the central expansion e4.', 'Dc2 ataca el peón mientras prepara la expansión central e4.'),
  14: l('a4 stops …b5 and keeps Black’s queenside stretched.', 'a4 impide …b5 y mantiene estirado el flanco de dama negro.'),
  16: l('Recover the pawn. The reward is not greed — it is lasting pressure.', 'Recupera el peón. La recompensa no es avaricia: es presión duradera.'),
}
const CAT_HOLD_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: CAT_OPEN_NOTES[8],
  10: l('Black defends the pawn with …b5. Saw at the chain immediately.', 'Las negras defienden el peón con …b5. Sierra la cadena de inmediato.'),
  12: l('Capture toward the centre line: loosen c6 and the long diagonal.', 'Captura hacia el centro: afloja c6 y la gran diagonal.'),
  14: l('Keep ripping the chain while Black is undeveloped.', 'Sigue rompiendo la cadena mientras las negras no están desarrolladas.'),
}
const CAT_SLAV_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: CAT_MAIN_NOTES[8],
  10: CAT_MAIN_NOTES[10],
}
const CAT_QI_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: CAT_MAIN_NOTES[8],
  10: CAT_MAIN_NOTES[10],
}
const CAT_HOLD_SHORT_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: CAT_OPEN_NOTES[8],
}
const CAT_ROOK_NOTES = {
  0: CAT_MAIN_NOTES[0],
  2: CAT_MAIN_NOTES[2],
  4: CAT_MAIN_NOTES[4],
  6: CAT_MAIN_NOTES[6],
  8: CAT_OPEN_NOTES[8],
  10: CAT_OPEN_NOTES[10],
}
const CAT_MAIN_THEIRS = {
  1: l('Black claims the centre and accepts a target on d5; c4 immediately turns that pawn into your leverage.', 'Las negras toman el centro y aceptan un objetivo en d5; c4 convierte enseguida ese peón en tu palanca.'),
  3: l('Black reinforces d5 and opens the f8-bishop; the c8-bishop is locked inside, while Nf3 develops naturally.', 'Las negras refuerzan d5 y abren el alfil f8; el alfil c8 queda encerrado, mientras Cf3 desarrolla naturalmente.'),
  5: l('Black develops and controls e4 without deciding the centre; g3 begins your long-diagonal pressure.', 'Las negras desarrollan y controlan e4 sin decidir el centro; g3 inicia tu presión de gran diagonal.'),
  7: l('Black develops solidly and prepares castling; the bishop is passive, while Bg2 takes the more dangerous diagonal.', 'Las negras desarrollan sólidamente y preparan el enroque; el alfil es pasivo, mientras Ag2 toma la diagonal más peligrosa.'),
  9: l('Black secures the king before counterplay; it grants a quiet tempo, and castling keeps your pressure safe.', 'Las negras ponen seguro al rey antes del contrajuego; te conceden un tiempo tranquilo, y enrocar mantiene segura tu presión.'),
  11: l('Black reinforces d5 and prepares a compact setup; it cedes central tension, so Qc2 prepares e4.', 'Las negras refuerzan d5 y preparan una estructura compacta; ceden tensión central, así que Dc2 prepara e4.'),
  13: l('Black solves the c8-bishop with a fianchetto; it loosens c6, while Nbd2 adds another helper to e4.', 'Las negras solucionan el alfil c8 con un fianchetto; aflojan c6, mientras Cbd2 añade otro apoyo a e4.'),
  15: l('Black finally activates c8 and contests e4; the piece stays behind d5, while your prepared e4 break is fully loaded.', 'Las negras por fin activan c8 y disputan e4; la pieza sigue detrás de d5, mientras tu ruptura preparada e4 está cargada.'),
}
const CAT_OPEN_THEIRS = {
  1: CAT_MAIN_THEIRS[1],
  3: CAT_MAIN_THEIRS[3],
  5: CAT_MAIN_THEIRS[5],
  7: l('Black grabs the pawn and hopes you will chase it; the centre vanishes, so Bg2 completes development before recovering.', 'Las negras toman el peón y esperan que lo persigas; el centro desaparece, así que Ag2 completa el desarrollo antes de recuperarlo.'),
  9: l('Black develops without defending the loot; it admits the pawn cannot be kept, while castling keeps your initiative clean.', 'Las negras desarrollan sin defender el botín; admiten que el peón no puede conservarse, mientras enrocar mantiene limpia tu iniciativa.'),
  11: l('Black reaches safety but leaves c4 exposed; Qc2 attacks it without losing a tempo.', 'Las negras alcanzan seguridad pero dejan expuesto c4; Dc2 lo ataca sin perder tiempo.'),
  13: l('Black prepares ...b5 to protect the pawn; it weakens b6 and costs time, so a4 prevents the chain.', 'Las negras preparan ...b5 para proteger el peón; debilitan b6 y pierden tiempo, así que a4 impide la cadena.'),
  15: l('Black develops the bishop and guards c6; it cannot save c4, so Qxc4 restores material with lasting pressure.', 'Las negras desarrollan el alfil y protegen c6; no pueden salvar c4, así que Dxc4 recupera material con presión duradera.'),
}
const CAT_HOLD_THEIRS = {
  1: CAT_MAIN_THEIRS[1],
  3: CAT_MAIN_THEIRS[3],
  5: CAT_MAIN_THEIRS[5],
  7: CAT_OPEN_THEIRS[7],
  9: l('Black clings to the extra pawn and expands; the chain is brittle, so a4 saws at its base immediately.', 'Las negras se aferran al peón extra y expanden; la cadena es frágil, así que a4 sierra su base enseguida.'),
  11: l('Black develops the bishop and keeps material; it ignores your lever, so axb5 tears the chain open.', 'Las negras desarrollan el alfil y conservan material; ignoran tu palanca, así que axb5 rompe la cadena.'),
  13: l('Black attacks your b5 pawn to keep the extra pawn; it opens the a-file, and bxa6 drags a defender into the open.', 'Las negras atacan tu peón b5 para conservar el extra; abren la columna a, y bxa6 arrastra a un defensor a la intemperie.'),
}
const CAT_SLAV_THEIRS = {
  1: CAT_MAIN_THEIRS[1],
  3: l('Black supports d5 without blocking c8; it costs a tempo and cedes the initiative, so Nf3 develops first.', 'Las negras apoyan d5 sin bloquear c8; cuesta un tiempo y ceden la iniciativa, así que Cf3 desarrolla primero.'),
  5: CAT_MAIN_THEIRS[5],
  7: l('Black adds another central brick and opens the bishop; c8 stays locked, while Bg2 begins the real pressure.', 'Las negras añaden otro ladrillo central y abren el alfil; c8 sigue encerrado, mientras Ag2 inicia la verdadera presión.'),
  9: l('Black prepares castling without challenging your plan; it is passive, and castling keeps your build safe.', 'Las negras preparan el enroque sin desafiar tu plan; es pasivo, y enrocar mantiene segura tu construcción.'),
  11: l('Black finishes a solid shell but has no active break yet; your long diagonal and e4 plan answer the passivity.', 'Las negras completan una coraza sólida pero aún sin ruptura activa; tu gran diagonal y plan e4 responden a la pasividad.'),
}
const CAT_QI_THEIRS = {
  1: l('Black develops flexibly and delays ...d5; it concedes central space, so c4 claims it immediately.', 'Las negras desarrollan con flexibilidad y retrasan ...d5; ceden espacio central, así que c4 lo reclama enseguida.'),
  3: l('Black keeps the centre compact and opens the f8-bishop; it locks c8 inside, while Nf3 develops without commitment.', 'Las negras mantienen compacto el centro y abren el alfil f8; encierran c8, mientras Cf3 desarrolla sin compromiso.'),
  5: l('Black chooses the Queen’s Indian and solves c8; it delays central occupation, so g3 builds the stronger diagonal first.', 'Las negras eligen la India de Dama y solucionan c8; retrasan la ocupación central, así que g3 construye primero la diagonal más fuerte.'),
  7: l('Black activates the bishop and fights e4; it does not attack your centre yet, while Bg2 completes your cathedral.', 'Las negras activan el alfil y luchan contra e4; aún no atacan tu centro, mientras Ag2 completa tu catedral.'),
  9: CAT_SLAV_THEIRS[9],
  11: l('Black castles into a flexible setup; without ...d5, the centre remains yours to shape with e4 or d5.', 'Las negras enrocan en una estructura flexible; sin ...d5, el centro queda tuyo para moldearlo con e4 o d5.'),
}
const CAT_HOLD_SHORT_THEIRS = {
  1: CAT_OPEN_THEIRS[1],
  3: CAT_OPEN_THEIRS[3],
  5: CAT_OPEN_THEIRS[5],
  7: CAT_OPEN_THEIRS[7],
  9: CAT_HOLD_THEIRS[9],
}
const CAT_ROOK_THEIRS = {
  1: CAT_OPEN_THEIRS[1],
  3: CAT_OPEN_THEIRS[3],
  5: CAT_OPEN_THEIRS[5],
  7: CAT_OPEN_THEIRS[7],
  9: l('Black develops, pressures d4 and screens the diagonal; it blocks the c-pawn, while castling ignores the bluff.', 'Las negras desarrollan, presionan d4 y tapan la diagonal; bloquean el peón c, mientras enrocar ignora el farol.'),
  11: l('Black expands to keep c4 and attack your structure; the queenside becomes loose, setting up Ne5 and the long diagonal.', 'Las negras expanden para conservar c4 y atacar tu estructura; el flanco de dama queda flojo, preparando Ce5 y la gran diagonal.'),
}

const CATALAN_SETUP: Lesson = {
  id: 'catalan-setup',
  category: 'systems',
  system: 'catalan',
  level: 1,
  side: 'w',
  title: l('Build the Catalan from move one', 'Construye la catalana desde la primera jugada'),
  intro: l(
    'The Catalan only makes sense when the setup is automatic. Build it yourself from move one, then repeat it against the main ways Black accepts, holds or declines the pawn.',
    'La catalana solo tiene sentido cuando la estructura es automática. Constrúyela tú desde la primera jugada y repítela contra las principales formas negras de aceptar, conservar o declinar el peón.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: CAT_TARGET,
          before: CAT_TARGET_LAST,
      text: l(
        'This is the Catalan machine: c4 pressure, knight f3, bishop g2, castled king, and e4 prepared behind it. Now build the machine yourself.',
        'Esta es la máquina catalana: presión de c4, caballo f3, alfil g2, rey enrocado y e4 preparado detrás. Ahora construye la máquina tú.',
      ),
      arrows: arrows('key', 'g2a8'),
      marks: marks('key', 'd5 c4 e4'),
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: CAT_MAIN_LINE, notes: CAT_MAIN_NOTES, theirNotes: CAT_MAIN_THEIRS, text: l('Play the closed Catalan setup — follow the arrows and learn the move order.', 'Juega la estructura cerrada catalana: sigue las flechas y aprende el orden.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: CAT_MAIN_LINE, notes: CAT_MAIN_NOTES, theirNotes: CAT_MAIN_THEIRS, text: l('Now from memory. Same cathedral, no arrows.', 'Ahora de memoria. La misma catedral, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4'),
          before: lastMoveOf('d4 d5 c4 e6 Nf3 Nf6 g3 dxc4'),
      text: l('Black has taken c4. Why does Bg2 come before chasing the pawn?', 'Las negras tomaron c4. ¿Por qué Ag2 va antes de perseguir el peón?'),
      options: [
        l('The pawn cannot be kept safely, so the long diagonal comes first', 'El peón no puede conservarse seguro, así que la gran diagonal va primero'),
        l('Bg2 mainly guards the d4 pawn, which Black’s pieces threaten', 'Bg2 sirve sobre todo para proteger el peón de d4, amenazado por las piezas negras'),
        l('White intends to sacrifice c4 permanently for a kingside attack', 'Las blancas pretenden sacrificar c4 para siempre a cambio de un ataque en el flanco de rey'),
      ],
      answer: 0,
      why: l(
        'The whole opening is built on the g2 bishop. Black usually cannot hold c4 without wrecking the queenside, so development first wins time instead of losing it.',
        'Toda la apertura se construye sobre el alfil de g2. Las negras normalmente no pueden conservar c4 sin arruinar su flanco de dama, así que desarrollar primero gana tiempo.',
      ),
      arrows: [...arrows('route', 'f1g2'), ...arrows('key', 'g2a8')],
      marks: marks('weak', 'c4'),
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: CAT_OPEN_LINE, notes: CAT_OPEN_NOTES, theirNotes: CAT_OPEN_THEIRS, text: l('Black accepts with …dxc4. Follow the arrows: develop, press, then recover.', 'Las negras aceptan con …dxc4. Sigue las flechas: desarrolla, presiona y recupera.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: CAT_OPEN_LINE, notes: CAT_OPEN_NOTES, theirNotes: CAT_OPEN_THEIRS, text: l('The Open Catalan from memory.', 'La catalana abierta de memoria.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: CAT_HOLD_LINE, notes: CAT_HOLD_NOTES, theirNotes: CAT_HOLD_THEIRS, text: l('Black tries to keep the pawn with …b5. From memory — attack the chain immediately.', 'Las negras intentan conservar el peón con …b5. De memoria: ataca la cadena enseguida.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: CAT_SLAV_LINE, notes: CAT_SLAV_NOTES, theirNotes: CAT_SLAV_THEIRS, text: l('Black chooses a Slav shell with …c6. From memory — the fianchetto still comes.', 'Las negras eligen una coraza eslava con …c6. De memoria: el fianchetto sigue llegando.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: CAT_QI_LINE, notes: CAT_QI_NOTES, theirNotes: CAT_QI_THEIRS, text: l('Black delays …d5 in Queen’s Indian style. From memory — build the same bishop first.', 'Las negras retrasan …d5 al estilo India de Dama. De memoria: construye primero el mismo alfil.') },
    {
      kind: 'concept',
      fen: CAT_TARGET,
          before: CAT_TARGET_LAST,
      text: l(
        'You have built the Catalan against five replies. If Black takes, attack c4; if Black holds it, undermine the chain; otherwise keep the diagonal and prepare e4.',
        'Construiste la catalana contra cinco respuestas. Si las negras toman, ataca c4; si lo conservan, socava la cadena; si no, mantén la diagonal y prepara e4.',
      ),
      arrows: arrows('key', 'g2a8'),
      marks: marks('key', 'c4 e4'),
    },
  ],
}

export const CATALAN: Lesson[] = [
  CATALAN_SETUP,
  {
    id: 'catalan-1',
    category: 'systems',
    system: 'catalan',
    level: 2,
    side: 'w',
    title: l('The Catalan long diagonal', 'La gran diagonal catalana'),
    intro: l(
      'Learn the Catalan setup, why the c4 pawn is usually a loan, and how the bishop on g2 turns one capture into lasting pressure.',
      'Aprende la estructura catalana, por qué el peón c4 suele ser un préstamo y cómo el alfil de g2 convierte una captura en presión duradera.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
          before: START_LAST,
        text: l(
          'The Catalan is a Queen’s Gambit with a kingside fianchetto. White keeps the central question open, develops Nf3, then points the bishop through the centre.',
          'La catalana es un Gambito de Dama con fianchetto de rey. Las blancas mantienen abierta la pregunta central, desarrollan Cf3 y luego apuntan el alfil a través del centro.',
        ),
        arrows: arrows('route', 'f1g2 g2d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: LONG,
          before: LONG_LAST,
        text: l(
          'The bishop on g2 is the soul of the opening. It looks through d5 toward c6, b7 and a8; every exchange in the centre makes its stare more dangerous.',
          'El alfil de g2 es el alma de la apertura. Mira a través de d5 hacia c6, b7 y a8; cada cambio en el centro vuelve más peligrosa su mirada.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('key', 'd5 c6 b7'),
      },
      {
        kind: 'quiz',
        fen: OPEN,
          before: OPEN_LAST,
        text: l('Black has taken on c4. Why is this normally only a loan?', 'Las negras tomaron en c4. ¿Por qué suele ser solo un préstamo?'),
        options: [
          l('White can attack c4 repeatedly while gaining time and central space', 'Las blancas pueden atacar c4 repetidamente ganando tiempo y espacio central'),
          l('Black has no pieces able to defend c4, only pawn moves like ...b5', 'Las negras no tienen piezas que puedan defender c4, solo jugadas de peón como ...b5'),
          l('Black’s extra pawn becomes weak only once the queens come off the board', 'El peón de más de las negras solo se debilita cuando se cambian las damas'),
        ],
        answer: 0,
        why: l(
          'Qa4, Qc2, Na3 and Ne5 all eye the pawn. Defending it with ...b5 weakens the queenside, so Black usually returns it and White keeps the more active structure.',
          'Da4, Dc2, Ca3 y Ce5 apuntan al peón. Defenderlo con ...b5 debilita el flanco de dama, así que las negras suelen devolverlo y las blancas conservan mejor estructura.',
        ),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_NC6,
          before: OPEN_NC6_LAST,
        text: l('Black uses the knight to shield the check. Start the queen operation against c4.', 'Las negras usan el caballo para tapar el jaque. Inicia la operación de dama contra c4.'),
        moves: uci(OPEN_NC6, 'Qa4'),
        why: l(
          'Qa4 pins ideas together: it watches c4, keeps Black busy with tactical threats and prepares to recover the pawn without breaking your development.',
          'Da4 une varias ideas: vigila c4, mantiene ocupadas a las negras con amenazas tácticas y prepara recuperar el peón sin romper tu desarrollo.',
        ),
        arrows: arrows('threat', 'a4c4 a4e8'),
      },
      {
        kind: 'concept',
        fen: OPEN_BE7,
          before: OPEN_BE7_LAST,
        text: l(
          'Qc2 is the quiet twin of Qa4. It attacks c4 and also supports e2–e4, the central expansion that turns the fianchetto into a complete positional machine.',
          'Dc2 es la hermana silenciosa de Da4. Ataca c4 y también apoya e2-e4, la expansión central que convierte el fianchetto en una máquina posicional completa.',
        ),
        arrows: [...arrows('threat', 'c2c4'), ...arrows('plan', 'e2e4')],
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'concept',
        fen: CLOSED,
          before: CLOSED_LAST,
        text: l(
          'If Black declines the pawn, do not hurry to exchange on d5. Keeping the tension preserves your pressure; premature cxd5 often solves Black’s problems.',
          'Si las negras declinan el peón, no te apresures a cambiar en d5. Mantener la tensión conserva tu presión; cxd5 prematuro suele resolver los problemas negros.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: CLOSED,
          before: CLOSED_LAST,
        text: l('Why keep the c4–d5 tension instead of exchanging at once?', '¿Por qué mantener la tensión c4-d5 en vez de cambiar enseguida?'),
        options: [
          l('Black must keep calculating the capture while White develops freely', 'Las negras deben seguir calculando la captura mientras las blancas desarrollan con libertad'),
          l('Exchanging on d5 would immediately open the long diagonal for Bg2', 'Cambiar en d5 abriría de inmediato la gran diagonal para el Ag2'),
          l('Keeping the tension mainly stops Black from ever playing ...c5 later', 'Mantener la tensión sirve sobre todo para impedir que las negras jueguen ...c5 más adelante'),
        ],
        answer: 0,
        why: l(
          'The threat is often stronger than the exchange. Black must worry about cxd5 and sometimes ...dxc4, while White finishes development and chooses the favourable moment.',
          'La amenaza suele ser más fuerte que el cambio. Las negras deben preocuparse por cxd5 y a veces ...dxc4, mientras las blancas desarrollan y eligen el momento favorable.',
        ),
        arrows: arrows('key', 'c4d5 d5c4'),
      },
      {
        kind: 'concept',
        fen: HOLD,
          before: HOLD_LAST,
        text: l(
          'When Black defends the pawn with ...b5, the queenside stops being solid. The a- and c-pawns become targets, and the long diagonal wakes up behind them.',
          'Cuando las negras defienden el peón con ...b5, su flanco de dama deja de ser sólido. Los peones a y c se vuelven objetivos y la gran diagonal despierta detrás.',
        ),
        arrows: arrows('plan', 'a2a4'),
        marks: marks('weak', 'b5 c4 a8'),
      },
      {
        kind: 'puzzle',
        fen: HOLD,
          before: HOLD_LAST,
        text: l('Black is trying to keep the pawn. Undermine the chain immediately.', 'Las negras intentan conservar el peón. Socava la cadena de inmediato.'),
        moves: uci(HOLD, 'a4'),
        why: l(
          'a4 attacks the pawn that protects c4. After exchanges or ...b4, c4 becomes loose and the bishop on g2 begins to stare directly at the queenside.',
          'a4 ataca el peón que protege c4. Tras los cambios o ...b4, c4 queda flojo y el alfil de g2 empieza a mirar directamente el flanco de dama.',
        ),
        arrows: arrows('key', 'a4b5'),
        marks: marks('weak', 'b5 c4'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: CAT_HOLD_SHORT,
        notes: CAT_HOLD_SHORT_NOTES,
        theirNotes: CAT_HOLD_SHORT_THEIRS,
        text: l('Get there yourself: reach the moment when Black tries to keep the Catalan pawn with …b5.', 'Llega tú mismo: alcanza el momento en que las negras intentan conservar el peón catalán con …b5.'),
      },
      {
        kind: 'puzzle',
        fen: CAT_CHAIN,
          before: CAT_CHAIN_LAST,
        text: l('Black has reinforced b5 with …c6. Keep sawing at the base of the chain.', 'Las negras reforzaron b5 con …c6. Sigue sierrando la base de la cadena.'),
        moves: uci(CAT_CHAIN, 'axb5'),
        why: l(
          'axb5! opens the queenside before Black is ready. Every exchange around c4 and b5 wakes the g2 bishop and makes the borrowed pawn expensive.',
          '¡axb5! abre el flanco de dama antes de que las negras estén listas. Cada cambio alrededor de c4 y b5 despierta al alfil de g2 y encarece el peón prestado.',
        ),
        arrows: arrows('key', 'a4b5 g2a8'),
        marks: marks('weak', 'b5 c6 c4'),
      },
    ],
  },
  {
    id: 'catalan-2',
    category: 'systems',
    system: 'catalan',
    level: 3,
    side: 'w',
    title: l('Pressure, recovery and expansion', 'Presión, recuperación y expansión'),
    intro: l(
      'Once the setup is complete, the Catalan becomes a pressure system: regain c4, prepare e4, occupy the files and attack the dark squares left behind.',
      'Completada la estructura, la catalana se vuelve un sistema de presión: recupera c4, prepara e4, ocupa columnas y ataca las casillas oscuras que quedaron atrás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: RECOVERED,
          before: RECOVERED_LAST,
        text: l(
          'This is the ideal bargain. White has the pawn back, the bishop still breathes along the diagonal, and Black must solve c6, b7 and the passive c8-bishop.',
          'Este es el trato ideal. Las blancas recuperaron el peón, el alfil sigue respirando por la diagonal y las negras deben resolver c6, b7 y el pasivo alfil c8.',
        ),
        arrows: arrows('key', 'g2b7 c4c6'),
        marks: marks('weak', 'b7 c6'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_BE7,
          before: OPEN_BE7_LAST,
        text: l('Choose the queen move that both attacks c4 and prepares your central expansion.', 'Elige la jugada de dama que ataca c4 y prepara tu expansión central.'),
        moves: uci(OPEN_BE7, 'Qc2'),
        why: l(
          'Qc2 is flexible pressure. The pawn cannot be comfortably defended forever, and when it falls White often follows with e4, Rd1 and a powerful centre.',
          'Dc2 es presión flexible. El peón no puede defenderse cómodamente para siempre, y cuando cae las blancas suelen seguir con e4, Td1 y un centro poderoso.',
        ),
        arrows: [...arrows('threat', 'c2c4'), ...arrows('plan', 'e2e4')],
      },
      {
        kind: 'concept',
        fen: E4_PREP,
          before: E4_PREP_LAST,
        text: l(
          'e4 is a break, not a whim. Prepare it with Qc2, Nbd2 and Rd1; then opening the centre hits Black’s cramped pieces before they finish reorganising.',
          'e4 es una ruptura, no un capricho. Prepárala con Dc2, Cbd2 y Td1; abrir el centro golpea entonces a las piezas negras antes de que terminen de reorganizarse.',
        ),
        arrows: [...arrows('plan', 'e2e4'), ...arrows('route', 'f1d1')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: E4_PREP,
          before: E4_PREP_LAST,
        text: l('Why prepare e4 instead of pushing it at the first opportunity?', '¿Por qué preparar e4 en vez de empujarlo a la primera oportunidad?'),
        options: [
          l('A prepared break opens lines when your pieces are ready to use them', 'Una ruptura preparada abre líneas cuando tus piezas están listas para usarlas'),
          l('e4 is mainly played to free the c1 bishop, so timing hardly matters', 'e4 se juega sobre todo para liberar el alfil de c1, así que el momento apenas importa'),
          l('Waiting for Black to play ...c5 first makes e4 automatically safe', 'Esperar a que las negras jueguen ...c5 primero hace que e4 sea automáticamente seguro'),
        ],
        answer: 0,
        why: l(
          'A pawn break is a door. If your rooks, knights and queen are behind it, opening the door releases energy; if not, Black simply captures and equalises.',
          'Una ruptura de peón es una puerta. Si tus torres, caballos y dama están detrás, abrirla libera energía; si no, las negras simplemente capturan e igualan.',
        ),
        arrows: arrows('plan', 'e2e4'),
      },
      {
        kind: 'concept',
        fen: HOLD_A6,
          before: HOLD_A6_LAST,
        text: l(
          'Black’s ...a6 and ...b5 look like space. In reality every pawn that advances stops defending pieces behind it, especially the knight on c6 and rook on a8.',
          'Los avances ...a6 y ...b5 parecen espacio. En realidad cada peón que avanza deja de defender piezas detrás, sobre todo el caballo c6 y la torre a8.',
        ),
        marks: marks('weak', 'c6 a8 b5'),
        arrows: arrows('key', 'g2a8'),
      },
      {
        kind: 'puzzle',
        fen: HOLD_A6,
          before: HOLD_A6_LAST,
        text: l('Use the knight to open the diagonal and attack the loose queenside.', 'Usa el caballo para abrir la diagonal y atacar el flanco de dama flojo.'),
        moves: uci(HOLD_A6, 'Ne5'),
        why: l(
          'Ne5 vacates f3 with tempo. The bishop now looks down the long diagonal, while the knight eyes c6 and c4 — exactly the squares ...b5 abandoned.',
          'Ce5 despeja f3 con tiempo. El alfil mira ahora la gran diagonal, mientras el caballo apunta a c6 y c4, exactamente las casillas que ...b5 abandonó.',
        ),
        arrows: [...arrows('route', 'f3e5'), ...arrows('key', 'g2a8')],
        marks: marks('weak', 'c6 c4'),
      },
      {
        kind: 'concept',
        fen: HANGING,
          before: HANGING_LAST,
        text: l(
          'If Black frees the game with ...c5, the hanging pawns on c5 and d5 become your map. Blockade them, exchange at the right moment, then hit them with pieces.',
          'Si las negras liberan el juego con ...c5, los peones colgantes c5 y d5 se convierten en tu mapa. Bloquéalos, cambia en el momento justo y golpéalos con piezas.',
        ),
        marks: marks('weak', 'c5 d5'),
        arrows: arrows('threat', 'g2d5 f3e5 c4c5'),
      },
      {
        kind: 'quiz',
        fen: HOLD_A6,
          before: HOLD_A6_LAST,
        text: l('What is the long-term target when Black holds c4 with ...a6 and ...b5?', '¿Cuál es el objetivo a largo plazo cuando las negras defienden c4 con ...a6 y ...b5?'),
        options: [
          l('The weakened dark squares and pieces behind the advanced pawns', 'Las casillas oscuras debilitadas y las piezas detrás de los peones avanzados'),
          l('The c4 pawn itself, which White should simply win back quickly', 'El propio peón de c4, que las blancas deben simplemente recuperar cuanto antes'),
          l('The f7 square, since Black’s pieces have drifted to the queenside', 'La casilla f7, ya que las piezas negras se han desplazado al flanco de dama'),
        ],
        answer: 0,
        why: l(
          'Pawns cannot move backward. Once ...a6 and ...b5 appear, c6, c4 and the a8-rook become permanent concerns — the Catalan bishop was built for exactly this.',
          'Los peones no retroceden. Cuando aparecen ...a6 y ...b5, c6, c4 y la torre a8 se vuelven problemas permanentes; el alfil catalán fue hecho para eso.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('weak', 'c6 c4 a8'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: CAT_MAIN_LINE,
        notes: CAT_MAIN_NOTES,
        theirNotes: CAT_MAIN_THEIRS,
        text: l('Get there yourself: build the closed Catalan position that is ready for the e4 expansion.', 'Llega tú mismo: construye la posición catalana cerrada lista para la expansión e4.'),
      },
      {
        kind: 'puzzle',
        fen: CAT_E4_READY,
          before: CAT_E4_READY_LAST,
        text: l('Qc2, Nbd2 and Rd1 are in place. Open the centre now.', 'Dc2, Cbd2 y Td1 están listos. Abre el centro ahora.'),
        moves: uci(CAT_E4_READY, 'e4'),
        why: l(
          'e4! is the prepared break. With every piece behind it, the centre opens against Black’s cramped pieces instead of simply giving Black a target.',
          '¡e4! es la ruptura preparada. Con todas las piezas detrás, el centro se abre contra las piezas negras en vez de regalarles un objetivo.',
        ),
        arrows: arrows('key', 'e2e4'),
        marks: marks('key', 'e4 d5'),
      },
    ],
  },
  {
    id: 'catalan-3',
    category: 'systems',
    system: 'catalan',
    level: 4,
    side: 'w',
    title: l('Catalan tactical shots', 'Golpes tácticos catalanes'),
    intro: l(
      'Catalan tactics are rarely random: the diagonal opens, a pawn chain is undermined, and suddenly the rook on a8 or the pawn on c4 falls.',
      'Las tácticas catalanas rara vez son casuales: la diagonal se abre, una cadena de peones queda socavada y de pronto cae la torre a8 o el peón c4.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ROOKTRAP,
          before: ROOKTRAP_LAST,
        text: l(
          'Here is the geometry. Black’s knight stands on c6, the b-pawn has left b7, and your knight on f3 is the only screen in front of the g2-bishop.',
          'Aquí está la geometría. El caballo negro está en c6, el peón b dejó b7 y tu caballo f3 es la única pantalla delante del alfil g2.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('key', 'f3 c6 a8'),
      },
      {
        kind: 'puzzle',
        fen: ROOKTRAP,
          before: ROOKTRAP_LAST,
        text: l('Move the screen and force the long diagonal open.', 'Retira la pantalla y fuerza la apertura de la gran diagonal.'),
        moves: uci(ROOKTRAP, 'Ne5 Nxe5 Bxa8'),
        why: l(
          'Ne5! attacks c6. If Black takes it, the knight leaves c6 and Bg2xa8 sees all the way to the corner — the rook is the price of loosening ...b5.',
          '¡Ce5! ataca c6. Si las negras lo capturan, el caballo abandona c6 y Ag2xa8 llega hasta la esquina: la torre es el precio de debilitar ...b5.',
        ),
        arrows: arrows('key', 'f3e5 g2a8'),
        marks: marks('weak', 'a8 c6'),
      },
      {
        kind: 'puzzle',
        fen: B4TACTIC,
          before: B4TACTIC_LAST,
        text: l('Black pushed past your a-pawn. Jump into the squares the chain abandoned.', 'Las negras superaron tu peón a. Salta a las casillas que la cadena abandonó.'),
        moves: uci(B4TACTIC, 'Ne5'),
        why: l(
          'Ne5 hits c4 and c6 while opening the bishop. The farther Black’s pawns advance, the less they defend the pieces behind them.',
          'Ce5 golpea c4 y c6 mientras abre el alfil. Cuanto más avanzan los peones negros, menos defienden las piezas que quedan detrás.',
        ),
        arrows: arrows('threat', 'e5c4 e5c6'),
        marks: marks('weak', 'c4 c6'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_C5,
          before: OPEN_C5_LAST,
        text: l('The queen has done the pinning work. Collect the borrowed pawn.', 'La dama hizo el trabajo de presión. Cobra el peón prestado.'),
        moves: uci(OPEN_C5, 'Qxc4'),
        why: l(
          'Qxc4 restores the pawn count while keeping the queen active. The point was never greed: it was to make Black spend moves defending and returning the pawn.',
          'Dxc4 restaura la igualdad manteniendo activa la dama. Nunca se trató de avaricia: se trataba de hacer que las negras gastaran jugadas defendiendo y devolviendo el peón.',
        ),
        arrows: arrows('key', 'a4c4'),
      },
      {
        kind: 'puzzle',
        fen: A6TRAP,
          before: A6TRAP_LAST,
        text: l('Black attacks your advanced pawn but forgets the chain behind it. Capture forward.', 'Las negras atacan tu peón avanzado pero olvidan la cadena detrás. Captura hacia adelante.'),
        moves: uci(A6TRAP, 'bxa6'),
        why: l(
          'bxa6! rips away the defender and drags pieces onto bad squares. The queenside opens before Black is developed, exactly what a4 was designed to provoke.',
          '¡bxa6! arranca al defensor y arrastra piezas a malas casillas. El flanco de dama se abre antes del desarrollo negro, exactamente lo que a4 quería provocar.',
        ),
        arrows: arrows('key', 'b5a6'),
        marks: marks('weak', 'a8 b7'),
      },
      {
        kind: 'quiz',
        fen: ROOKTRAP,
          before: ROOKTRAP_LAST,
        text: l('Why does pawn-hunting fail harder against the Catalan than in a normal Queen’s Gambit?', '¿Por qué conservar el peón castiga más contra la catalana que en un Gambito de Dama normal?'),
        options: [
          l('The defensive pawns leave holes exactly on the g2-bishop’s diagonal', 'Los peones defensores dejan huecos justo en la diagonal del alfil g2'),
          l('Black’s queen gets trapped on the queenside far more often in the Catalan', 'En la Catalana la dama negra queda atrapada en el flanco de dama con mucha más frecuencia'),
          l('White’s kingside fianchetto makes a direct mating attack unstoppable', 'El fianchetto de rey blanco hace imparable un ataque directo de mate'),
        ],
        answer: 0,
        why: l(
          'The whole opening is built around that diagonal. ...b5 and ...a6 may defend c4 for a moment, but they expose c6, b7 and a8 for the rest of the game.',
          'Toda la apertura se construye alrededor de esa diagonal. ...b5 y ...a6 quizá defiendan c4 un momento, pero exponen c6, b7 y a8 el resto de la partida.',
        ),
        arrows: arrows('key', 'g2a8'),
        marks: marks('weak', 'c6 b7 a8'),
      },
      {
        kind: 'concept',
        fen: OPEN,
          before: OPEN_LAST,
        text: l(
          'The practical rule: attack c4 immediately, undermine ...b5 immediately, and never panic if the pawn survives a few moves. Pressure is your interest payment.',
          'La regla práctica: ataca c4 de inmediato, socava ...b5 de inmediato y nunca entres en pánico si el peón sobrevive unas jugadas. La presión es tu interés.',
        ),
        arrows: [...arrows('plan', 'd1a4 d1c2 a2a4'), ...arrows('route', 'f3e5')],
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: CAT_ROOKTRAP_WALK,
        notes: CAT_ROOK_NOTES,
        theirNotes: CAT_ROOK_THEIRS,
        text: l('Get there yourself: reach the loose-queenside position where the long diagonal becomes a weapon.', 'Llega tú mismo: alcanza la posición de flanco de dama flojo donde la gran diagonal se vuelve arma.'),
      },
      {
        kind: 'puzzle',
        fen: CAT_DIAG_TACTIC,
          before: CAT_DIAG_TACTIC_LAST,
        text: l('The knight on c6 is the only screen. Remove it, then use the diagonal if Black recaptures.', 'El caballo de c6 es la única pantalla. Retíralo y usa la diagonal si las negras recapturan.'),
        moves: uci(CAT_DIAG_TACTIC, 'Nxc6 Bxc6 Bxc6+'),
        why: l(
          'Nxc6! removes the defender. If the bishop recaptures, Bxc6+ uses the long diagonal with check — the tactical point of weakening …b5.',
          '¡Cxc6! elimina al defensor. Si el alfil recaptura, Axc6+ usa la gran diagonal con jaque: el punto táctico de debilitar …b5.',
        ),
        arrows: arrows('key', 'e5c6 g2c6'),
        marks: marks('weak', 'c6 a8'),
      },
    ],
  },
]
