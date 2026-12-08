import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "English Opening" guide, Rozman "How to Win at Chess"
// (knight control of d5) and "How to Win at Chess II" (English isolated-pawn structures). All text is original.

const START = after('c4')
const START_LAST = lastMoveOf('c4')
const REVERSED = after('c4 e5 Nc3 Nf6')
const REVERSED_LAST = lastMoveOf('c4 e5 Nc3 Nf6')
const D5_FIGHT = after('c4 e5 Nc3 Nf6 g3 d5')
const D5_FIGHT_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 d5')
const FIANCHETTO = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2')
const FIANCHETTO_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 Nc6 Bg2')
const TWO_KNIGHTS = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3')
const TWO_KNIGHTS_LAST = lastMoveOf('c4 e5 Nc3 Nf6 Nf3 Nc6 g3')
const BOTVINNIK = after('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 e5 d3 Nge7 O-O O-O')
const BOTVINNIK_LAST = lastMoveOf('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 e5 d3 Nge7 O-O O-O')
const SYMMETRIC = after('c4 c5')
const SYMMETRIC_LAST = lastMoveOf('c4 c5')
const CENTRAL_D4 = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 Bf5')
const CENTRAL_D4_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 Bf5')
const EXPAND = after('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 a3 e6 Rb1 Nge7')
const EXPAND_LAST = lastMoveOf('c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 a3 e6 Rb1 Nge7')
const BISHOP_SAVE = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O Bf5 d3 Qd7')
const BISHOP_SAVE_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O Bf5 d3 Qd7')
const BB4 = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4')
const BB4_LAST = lastMoveOf('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4')
const QUEEN_TRAP = after('c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5')
const QUEEN_TRAP_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5')
const OVEREXTENDED = after('c4 e5 Nc3 Nf6 Nf3 e4')
const OVEREXTENDED_LAST = lastMoveOf('c4 e5 Nc3 Nf6 Nf3 e4')
const OVER_D5 = after('c4 e5 Nc3 Nf6 Nf3 e4 Ng5 d5')
const OVER_D5_LAST = lastMoveOf('c4 e5 Nc3 Nf6 Nf3 e4 Ng5 d5')
const B5_BLUNDER = after('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 Bg2 O-O O-O b5')
const B5_BLUNDER_LAST = lastMoveOf('c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 Bg2 O-O O-O b5')
const INITIAL = after('')
const INITIAL_LAST = lastMoveOf('')
const SETUP_E5_POS = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O')
const SETUP_E5_POS_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O')
const RECAPTURED_D5 = after('c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5')
const RECAPTURED_D5_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5')
const BISHOP_HIDE = after('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O Bf5 d3 Qd7 Re1 Bh3')
const BISHOP_HIDE_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O Bf5 d3 Qd7 Re1 Bh3')
const QUEEN_SPOILS = after('c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5 Nxd5 Nxd5')
const QUEEN_SPOILS_LAST = lastMoveOf('c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5 Nxd5 Nxd5')

const SETUP_E5 = 'c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 O-O O-O'
const SETUP_E5_NOTES = {
  0: l('c4 controls d5 without committing a centre pawn.', 'c4 controla d5 sin comprometer un peón central.'),
  2: l('Nc3 develops and adds a second attacker to d5.', 'Cc3 desarrolla y añade un segundo atacante a d5.'),
  4: l('g3 prepares the long-diagonal bishop.', 'g3 prepara el alfil de la gran diagonal.'),
  6: l('Bg2 joins the fight for d5 and e4.', 'Ag2 se une a la lucha por d5 y e4.'),
  8: l('e3 supports a later d4 while keeping the centre flexible.', 'e3 apoya un d4 posterior manteniendo flexible el centro.'),
  10: l('Nge2 develops without blocking the bishop or f-pawn.', 'Cge2 desarrolla sin bloquear el alfil ni el peón f.'),
  12: l('Castle before opening the centre.', 'Enroca antes de abrir el centro.'),
}
const SETUP_E5_THEIR_NOTES = {
  1: l('Black grabs the centre as in a Sicilian, but gives you the extra tempo; Nc3 attacks d5.', 'Las negras toman el centro como en una siciliana, pero te regalan el tiempo extra; Cc3 ataca d5.'),
  3: l('Black develops while keeping flexibility, but delays occupying the centre; g3 prepares the questioning bishop.', 'Las negras desarrollan manteniendo flexibilidad, pero retrasan ocupar el centro; g3 prepara el alfil que hará preguntas.'),
  5: l('Black develops naturally and supports e5, but leaves d5 loose; Bg2 increases the pressure.', 'Las negras desarrollan naturalmente y apoyan e5, pero dejan suelto d5; Ag2 aumenta la presión.'),
  7: l('Black develops actively toward f2, but commits the bishop before castling; e3 calmly supports d4.', 'Las negras desarrollan activamente hacia f2, pero comprometen el alfil antes del enroque; e3 apoya d4 con calma.'),
  9: l('Black protects e5 and opens the c8 bishop, yet stays cramped; Nge2 keeps your position elastic.', 'Las negras protegen e5 y abren el alfil de c8, pero siguen apretadas; Cge2 mantiene elástica tu posición.'),
  11: l('Black secures the king before central tension breaks, but gives you first choice; castle too.', 'Las negras aseguran al rey antes de la tensión central, pero te dejan elegir primero; enroca también.'),
}
const SETUP_C5 = 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 e5 d3 Nge7 O-O O-O'
const SETUP_C5_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops toward the centre.', 'Cc3 desarrolla hacia el centro.'),
  4: l('g3 prepares the English bishop.', 'g3 prepara el alfil inglés.'),
  6: l('Bg2 controls the long diagonal.', 'Ag2 controla la gran diagonal.'),
  8: l('e4 forms the Botvinnik clamp on d5.', 'e4 forma el cerrojo Botvinnik sobre d5.'),
  10: l('Nge2 keeps the bishop and f-pawn free.', 'Cge2 deja libres el alfil y el peón f.'),
  12: l('d3 completes the solid c4–d3–e4 wall.', 'd3 completa el sólido muro c4–d3–e4.'),
  14: l('Castle, then expand on either flank.', 'Enroca y luego expande en cualquier flanco.'),
}
const SETUP_C5_THEIR_NOTES = {
  1: l('Black copies your flank pressure and contests d4, but mirrors without the move advantage; Nc3 develops first.', 'Las negras copian tu presión lateral y disputan d4, pero imitan sin la iniciativa; Cc3 desarrolla primero.'),
  3: l('Black develops toward d4 and keeps symmetry, yet copies passively; g3 prepares your long-diagonal pressure.', 'Las negras desarrollan hacia d4 y mantienen simetría, pero copian pasivamente; g3 prepara tu presión diagonal.'),
  5: l('Black builds the same fianchetto and delays central conflict; Bg2 meets it on the diagonal.', 'Las negras construyen el mismo fianchetto y retrasan el choque central; Ag2 lo enfrenta en la diagonal.'),
  7: l('Black completes the mirror and controls d4, but still reacts; e4 claims the Botvinnik clamp.', 'Las negras completan el espejo y controlan d4, pero aún reaccionan; e4 instala el cerrojo Botvinnik.'),
  9: l('Black supports …e5 ideas and opens the bishop, but remains behind in space; Nge2 preserves flexibility.', 'Las negras apoyan ideas de …e5 y abren el alfil, pero van atrás en espacio; Cge2 conserva flexibilidad.'),
  11: l('Black grabs central space and mirrors your clamp, yet creates a fixed target; d3 completes your wall.', 'Las negras toman espacio central e imitan tu cerrojo, pero crean un objetivo fijo; d3 completa tu muro.'),
  13: l('Black develops while copying your knight route, but stays reactive; castling finishes first.', 'Las negras desarrollan copiando la ruta de tu caballo, pero siguen reactivas; enrocar termina primero.'),
  15: l('Black castles into the symmetrical structure, but has no independent plan; your extra tempo chooses the break.', 'Las negras enrocan dentro de la simetría, pero no tienen plan propio; tu tiempo extra elige la ruptura.'),
}
const SETUP_NF6 = 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 d6 Nge2 e5 d3'
const SETUP_NF6_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops without revealing the centre.', 'Cc3 desarrolla sin revelar el centro.'),
  4: l('g3 answers the fianchetto with your own bishop.', 'g3 responde al fianchetto con tu propio alfil.'),
  6: l('Bg2 contests the long diagonal.', 'Ag2 disputa la gran diagonal.'),
  8: l('e4 builds the Botvinnik clamp when Black stays flexible.', 'e4 construye el cerrojo Botvinnik cuando las negras se mantienen flexibles.'),
  10: l('Nge2 keeps f4 ideas alive.', 'Cge2 mantiene vivas las ideas de f4.'),
  12: l('d3 completes the wall before expansion.', 'd3 completa el muro antes de expandirte.'),
}
const SETUP_NF6_THEIR_NOTES = {
  1: l('Black develops flexibly but makes no central claim; Nc3 develops without revealing yours.', 'Las negras desarrollan flexiblemente, pero no reivindican el centro; Cc3 desarrolla sin revelar el tuyo.'),
  3: l('Black prepares the kingside fianchetto, but gives up immediate central presence; g3 contests the same diagonal.', 'Las negras preparan el fianchetto de rey, pero renuncian a presencia central inmediata; g3 disputa la misma diagonal.'),
  5: l('Black controls d4 from afar yet has no pawn centre; Bg2 challenges the long diagonal.', 'Las negras controlan d4 desde lejos pero no tienen centro de peones; Ag2 desafía la gran diagonal.'),
  7: l('Black castles before committing, but still owes the centre an answer; e4 builds the Botvinnik clamp.', 'Las negras enrocan antes de comprometerse, pero aún deben responder al centro; e4 construye el cerrojo Botvinnik.'),
  9: l('Black supports …e5 while staying compact, but accepts limited space; Nge2 keeps f4 available.', 'Las negras apoyan …e5 manteniéndose compactas, pero aceptan poco espacio; Cge2 deja disponible f4.'),
  11: l('Black finally claims central space, but blocks the g7 bishop; d3 completes your wall before expansion.', 'Las negras por fin toman espacio central, pero bloquean al alfil g7; d3 completa tu muro antes de expandirte.'),
}
const SETUP_E6 = 'c4 e6 Nc3 d5 cxd5 exd5 d4 Nf6 Bg5 Be7 e3'
const SETUP_E6_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops and watches d5.', 'Cc3 desarrolla y vigila d5.'),
  4: l('When Black commits …d5, exchange your wing pawn for it.', 'Cuando las negras se comprometen con …d5, cambia tu peón de flanco por él.'),
  6: l('d4 now occupies the centre you provoked open.', 'd4 ocupa ahora el centro que provocaste abrir.'),
  8: l('Bg5 develops with pressure on the knight.', 'Ag5 desarrolla con presión sobre el caballo.'),
  10: l('e3 supports d4 and finishes the solid structure.', 'e3 apoya d4 y completa la estructura sólida.'),
}
const SETUP_E6_THEIR_NOTES = {
  1: l('Black prepares …d5 and keeps a solid centre, but blocks the c8 bishop; Nc3 watches d5.', 'Las negras preparan …d5 y mantienen un centro sólido, pero bloquean al alfil de c8; Cc3 vigila d5.'),
  3: l('Black claims the centre directly, yet lets your flank pawn trade upward; cxd5 accepts the exchange.', 'Las negras toman directamente el centro, pero permiten que tu peón lateral se cambie bien; cxd5 acepta.'),
  5: l('Black restores material and keeps a central pawn, but opens lines; d4 now occupies the middle.', 'Las negras recuperan material y conservan un peón central, pero abren líneas; d4 ocupa ahora el centro.'),
  7: l('Black develops and preserves solidity, but shows the structure; Bg5 pins before the position settles.', 'Las negras desarrollan y conservan solidez, pero muestran su estructura; Ag5 clava antes de que se asiente.'),
  9: l('Black breaks the pin and prepares castling, but defends rather than counterattacks; e3 consolidates your centre.', 'Las negras rompen la clavada y preparan el enroque, pero defienden sin contraatacar; e3 consolida tu centro.'),
}
const SETUP_D5 = 'c4 d5 cxd5 Qxd5 Nc3 Qa5 Nf3 Nf6 d4 c6 Bd2 Bf5 e4'
const SETUP_D5_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('cxd5 makes the flank pawn exchange itself for a centre pawn.', 'cxd5 hace que el peón de flanco se cambie por uno central.'),
  4: l('Nc3 attacks the exposed queen with development.', 'Cc3 ataca la dama expuesta desarrollando.'),
  6: l('Nf3 develops while Black spends time on the queen.', 'Cf3 desarrolla mientras las negras gastan tiempo con la dama.'),
  8: l('d4 claims the centre while Black’s queen is exposed.', 'd4 ocupa el centro mientras la dama negra está expuesta.'),
  10: l('Bd2 develops and prepares to bother the queen or expand centrally.', 'Ad2 desarrolla y prepara molestar a la dama o expandirse en el centro.'),
  12: l('e4 seizes the broad centre before Black finishes development.', 'e4 toma el centro amplio antes de que las negras completen el desarrollo.'),
}
const SETUP_D5_THEIR_NOTES = {
  1: l('Black answers the flank pawn with the centre, but allows a favourable trade; cxd5 removes it.', 'Las negras responden al peón lateral con el centro, pero permiten un cambio favorable; cxd5 lo elimina.'),
  3: l('Black recovers material with the queen, yet exposes it too early; Nc3 attacks while developing.', 'Las negras recuperan material con la dama, pero la exponen demasiado pronto; Cc3 ataca desarrollando.'),
  5: l('Black keeps the queen active and eyes c3, but spends another move on it; Nf3 develops freely.', 'Las negras mantienen activa la dama y miran c3, pero gastan otra jugada en ella; Cf3 desarrolla gratis.'),
  7: l('Black finally develops while the queen floats, but lags behind; d4 grabs the centre immediately.', 'Las negras por fin desarrollan con la dama flotando, pero van retrasadas; d4 toma el centro de inmediato.'),
  9: l('Black supports the centre and opens the queen retreat, yet remains passive; Bd2 develops with purpose.', 'Las negras apoyan el centro y abren retirada a la dama, pero siguen pasivas; Ad2 desarrolla con propósito.'),
  11: l('Black develops the bishop before …e6, but weakens b7 and lags in castling; e4 takes the centre.', 'Las negras desarrollan el alfil antes de …e6, pero debilitan b7 y retrasan el enroque; e4 toma el centro.'),
}
const D5_WALK = 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2'
const D5_WALK_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops and attacks d5.', 'Cc3 desarrolla y ataca d5.'),
  4: l('g3 prepares the English bishop.', 'g3 prepara el alfil inglés.'),
  6: l('cxd5 exchanges the wing pawn for a central pawn.', 'cxd5 cambia el peón de flanco por uno central.'),
  8: l('Bg2 keeps pressure on the knight and long diagonal.', 'Ag2 mantiene presión sobre el caballo y la gran diagonal.'),
}
const D5_THEIR_NOTES = {
  1: l('Black grabs the centre as in a Sicilian, but gives you the extra tempo; Nc3 attacks d5.', 'Las negras toman el centro como en una siciliana, pero te regalan el tiempo extra; Cc3 ataca d5.'),
  3: l('Black develops while keeping flexibility, but delays occupying the centre; g3 prepares the questioning bishop.', 'Las negras desarrollan manteniendo flexibilidad, pero retrasan ocupar el centro; g3 prepara el alfil que hará preguntas.'),
  5: l('Black claims the centre directly, yet lets your flank pawn trade upward; cxd5 accepts the exchange.', 'Las negras toman directamente el centro, pero permiten que tu peón lateral se cambie bien; cxd5 acepta.'),
  7: l('Black recaptures with a piece and avoids exposing the queen, but the knight becomes a target; Bg2 presses it.', 'Las negras recapturan con pieza y evitan exponer la dama, pero el caballo se vuelve objetivo; Ag2 lo presiona.'),
}
const CENTRAL_ENGLISH_WALK = 'c4 e5 Nc3 Nf6 g3 Nc6 Bg2 Bc5 e3 d6 Nge2 Bf5'
const CENTRAL_ENGLISH_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops and attacks d5.', 'Cc3 desarrolla y ataca d5.'),
  4: l('g3 prepares the English bishop.', 'g3 prepara el alfil inglés.'),
  6: l('Bg2 contests the long diagonal.', 'Ag2 disputa la gran diagonal.'),
  8: l('e3 prepares the central break d4.', 'e3 prepara la ruptura central d4.'),
  10: l('Nge2 develops without blocking the bishop.', 'Cge2 desarrolla sin bloquear el alfil.'),
}
const CENTRAL_ENGLISH_THEIR_NOTES = {
  ...SETUP_E5_THEIR_NOTES,
  11: l('Black develops actively and eyes c2, but the king is still central; d4 opens lines against it.', 'Las negras desarrollan activamente y miran c2, pero el rey sigue central; d4 abre líneas contra él.'),
}
const QUEEN_TRAP_WALK = 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Qxd5'
const QUEEN_TRAP_WALK_NOTES = {
  0: l('c4 controls d5 from the flank.', 'c4 controla d5 desde el flanco.'),
  2: l('Nc3 develops and attacks d5.', 'Cc3 desarrolla y ataca d5.'),
  4: l('g3 prepares the English bishop.', 'g3 prepara el alfil inglés.'),
  6: l('cxd5 tests how Black recaptures.', 'cxd5 prueba cómo recapturan las negras.'),
}
const QUEEN_TRAP_THEIR_NOTES = {
  ...D5_THEIR_NOTES,
  7: l('Black recaptures with the queen for speed, but forgets your knight already attacks d5; Nxd5 wins it.', 'Las negras recapturan con la dama por velocidad, pero olvidan que tu caballo ya ataca d5; Cxd5 la gana.'),
}

const ENGLISH_SETUP: Lesson = {
  id: 'english-setup',
  category: 'systems',
  system: 'english',
  level: 1,
  side: 'w',
  title: l('Build the English from move one', 'Construye la Inglesa desde la primera jugada'),
  intro: l(
    'The English changes shape depending on Black’s first answer. Build each version yourself: guided, then from memory, then across the five replies you meet most.',
    'La Inglesa cambia de forma según la primera respuesta negra. Construye tú cada versión: guiada, luego de memoria y después contra las cinco respuestas más habituales.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: SETUP_E5_POS,
          before: SETUP_E5_POS_LAST,
      text: l(
        'Against …e5 this is the flexible English home: knight c3, bishop g2, knight e2, king safe. Learn it by playing every move yourself.',
        'Contra …e5 esta es la casa flexible de la Inglesa: caballo c3, alfil g2, caballo e2 y rey seguro. Apréndela jugando tú cada jugada.',
      ),
      marks: marks('key', 'c4 d5 e4'),
      arrows: arrows('key', 'g2d5 c3d5'),
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_E5, notes: SETUP_E5_NOTES, theirNotes: SETUP_E5_THEIR_NOTES, text: l('Play the main reversed-Sicilian setup against …e5, guided move by move.', 'Juega la estructura principal de siciliana invertida contra …e5, guiado jugada a jugada.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_E5, notes: SETUP_E5_NOTES, theirNotes: SETUP_E5_THEIR_NOTES, text: l('Now rebuild the …e5 setup from memory.', 'Ahora reconstruye de memoria la estructura contra …e5.') },
    {
      kind: 'quiz',
      fen: START,
          before: START_LAST,
      text: l('Why does the English begin with the flank pawn c4?', '¿Por qué la Inglesa empieza con el peón de flanco c4?'),
      options: [
        l('It fights for d5 while keeping White’s central pawns uncommitted', 'Lucha por d5 manteniendo descomprometidos los peones centrales blancos'),
        l('It aims to gain queenside space with b4-b5 before developing pieces', 'Busca ganar espacio en el flanco de dama con b4-b5 antes de desarrollar las piezas'),
        l('It commits White to a closed positional game and rules out d4', 'Compromete a las blancas con un juego cerrado y posicional y descarta d4'),
      ],
      answer: 0,
      why: l(
        'The c-pawn works like a remote-control central pawn. White first learns Black’s structure, then chooses d4, e4, or a pure flank attack.',
        'El peón c funciona como un peón central por control remoto. Las blancas primero conocen la estructura negra y luego eligen d4, e4 o un ataque puramente lateral.',
      ),
      arrows: arrows('key', 'c4d5'),
      marks: marks('key', 'd5'),
    },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'guided', line: SETUP_C5, notes: SETUP_C5_NOTES, theirNotes: SETUP_C5_THEIR_NOTES, text: l('Black copies with …c5. Follow the guided Botvinnik setup.', 'Las negras copian con …c5. Sigue la estructura Botvinnik guiada.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_C5, notes: SETUP_C5_NOTES, theirNotes: SETUP_C5_THEIR_NOTES, text: l('Repeat the symmetrical English setup from memory.', 'Repite de memoria la estructura de la Inglesa simétrica.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_NF6, notes: SETUP_NF6_NOTES, theirNotes: SETUP_NF6_THEIR_NOTES, text: l('Black starts with flexible …Nf6. From memory, answer the fianchetto plan.', 'Las negras empiezan con el flexible …Cf6. De memoria, responde al plan de fianchetto.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_E6, notes: SETUP_E6_NOTES, theirNotes: SETUP_E6_THEIR_NOTES, text: l('Black chooses …e6 and …d5. From memory, exchange and occupy the centre.', 'Las negras eligen …e6 y …d5. De memoria, cambia y ocupa el centro.') },
    { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'w', mode: 'recall', line: SETUP_D5, notes: SETUP_D5_NOTES, theirNotes: SETUP_D5_THEIR_NOTES, text: l('Black plays …d5 immediately. From memory, punish the early queen recapture.', 'Las negras juegan …d5 inmediatamente. De memoria, castiga la recaptura temprana de dama.') },
    {
      kind: 'concept',
      fen: BOTVINNIK,
          before: BOTVINNIK_LAST,
      text: l(
        'You have built five English shapes. The first move never changes; after that you choose flexible development against …e5, the Botvinnik wall against copies, and central exchanges when Black commits.',
        'Has construido cinco formas inglesas. La primera jugada nunca cambia; después eliges desarrollo flexible contra …e5, el muro Botvinnik contra copias y cambios centrales cuando las negras se comprometen.',
      ),
      marks: marks('key', 'c4 d3 e4 d5'),
      arrows: arrows('plan', 'f2f4 b2b4'),
    },
  ],
}


export const ENGLISH_INFO: SystemInfo = {
  id: 'english',
  side: 'w',
  family: 'white-flank',
  name: { en: 'English Opening', es: 'Apertura Inglesa' },
  tagline: {
    en: 'A flexible reversed Sicilian built around d5',
    es: 'Una siciliana invertida y flexible construida alrededor de d5',
  },
}

export const ENGLISH: Lesson[] = [
  ENGLISH_SETUP,
  {
    id: 'english-1',
    category: 'systems',
    system: 'english',
    level: 2,
    side: 'w',
    title: l('The English: control without commitment', 'La Inglesa: control sin compromiso'),
    intro: l(
      'The English attacks the centre from the flank. Learn why d5 matters, why ...e5 is a reversed Sicilian, and how the flexible setups fit together.',
      'La Inglesa ataca el centro desde el flanco. Aprende por qué importa d5, por qué ...e5 es una siciliana invertida y cómo encajan las estructuras flexibles.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
          before: START_LAST,
        text: l(
          'c4 does not occupy the centre; it controls it. The pawn attacks d5 while White waits to see which central structure Black chooses before committing the d- and e-pawns.',
          'c4 no ocupa el centro; lo controla. El peón ataca d5 mientras las blancas esperan ver qué estructura central eligen las negras antes de comprometer los peones d y e.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: START,
          before: START_LAST,
        text: l('Why do strong players choose 1.c4 instead of an immediate central pawn?', '¿Por qué los jugadores fuertes eligen 1.c4 en vez de un peón central inmediato?'),
        options: [
          l('It keeps move-order flexibility and makes Black’s preparation less useful', 'Mantiene flexibilidad de orden y reduce la preparación negra'),
          l('It discourages ...e5 completely, so Black must accept a passive setup', 'Desalienta por completo ...e5, así que las negras deben aceptar un esquema pasivo'),
          l('It gains more central space than 1.d4 or 1.e4 would in the same position', 'Gana más espacio central del que ganarían 1.d4 o 1.e4 en la misma posición'),
        ],
        answer: 0,
        why: l(
          'The English is a move-order weapon. White can enter d4 structures, stay in reversed-Sicilian play, or use Botvinnik setups — after seeing what Black reveals.',
          'La Inglesa es un arma de orden de jugadas. Las blancas pueden entrar en estructuras de d4, quedarse en la siciliana invertida o usar esquemas Botvinnik tras ver la respuesta negra.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: REVERSED,
          before: REVERSED_LAST,
        text: l(
          'After ...e5 you are playing a Sicilian with an extra tempo: imagine Black’s pawn on e5 is your “c5-pawn” with reversed colours. That extra move is your opening edge.',
          'Tras ...e5 juegas una siciliana con un tiempo extra: imagina que el peón negro e5 es tu “peón c5” con colores invertidos. Ese tiempo extra es tu ventaja inicial.',
        ),
        arrows: arrows('key', 'c4d5 f7f5'),
        marks: marks('key', 'e5 d5'),
      },
      {
        kind: 'puzzle',
        fen: D5_FIGHT,
          before: D5_FIGHT_LAST,
        text: l('Black immediately challenges your flank pawn in the centre. Answer with the thematic capture.', 'Las negras desafían de inmediato tu peón de flanco en el centro. Responde con la captura temática.'),
        moves: uci(D5_FIGHT, 'cxd5'),
        why: l(
          'cxd5 is the English working as intended: your wing pawn exchanges itself for a central pawn. Black must now justify the recapture while White keeps developing.',
          'cxd5 es la Inglesa funcionando: tu peón de flanco se cambia por un peón central. Las negras deben justificar la recaptura mientras las blancas siguen desarrollando.',
        ),
        arrows: arrows('key', 'c4d5'),
      },
      {
        kind: 'concept',
        fen: FIANCHETTO,
          before: FIANCHETTO_LAST,
        text: l(
          'The g2-bishop joins the fight for d5 without spending a central pawn. From g2 it also watches e4 and the long diagonal, ready for the moment the centre opens.',
          'El alfil g2 se une a la lucha por d5 sin gastar un peón central. Desde g2 también vigila e4 y la gran diagonal, listo para cuando se abra el centro.',
        ),
        arrows: arrows('key', 'g2d5 g2e4'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
          before: TWO_KNIGHTS_LAST,
        text: l(
          'Both knights can help: Nc3 and Nf3 each attack d5. In other lines the king’s knight goes to e2 instead, keeping f-pawn ideas and avoiding pins. That is English flexibility.',
          'Ambos caballos ayudan: Cc3 y Cf3 atacan d5. En otras líneas el caballo de rey va a e2, conservando ideas del peón f y evitando clavadas. Esa es la flexibilidad inglesa.',
        ),
        arrows: [...arrows('route', 'b1c3 g1f3 g1e2'), ...arrows('key', 'c3d5 f3d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: FIANCHETTO,
          before: FIANCHETTO_LAST,
        text: l('Why is d5 the million-dollar square of the English?', '¿Por qué d5 es la casilla millonaria de la Inglesa?'),
        options: [
          l('White’s first pawn, both knights and the g2-bishop can all fight for it', 'El primer peón, ambos caballos y el alfil g2 pueden luchar por ella'),
          l('Black’s pieces cannot reach d5, so White may occupy it at leisure', 'Las piezas negras no pueden llegar a d5, así que las blancas pueden ocuparla con calma'),
          l('It is mainly an outpost for White’s queen to pressure f7 later on', 'Es sobre todo un puesto avanzado para que la dama blanca presione f7 más adelante'),
        ],
        answer: 0,
        why: l(
          'The whole system points at d5. If White occupies or controls it, Black’s centre loses freedom; if Black secures it, the opening becomes a genuine reversed Sicilian fight.',
          'Todo el sistema apunta a d5. Si las blancas la ocupan o controlan, el centro negro pierde libertad; si las negras la aseguran, surge una auténtica lucha de siciliana invertida.',
        ),
        arrows: arrows('key', 'c4d5 g2d5 c3d5'),
      },
      {
        kind: 'concept',
        fen: BOTVINNIK,
          before: BOTVINNIK_LAST,
        text: l(
          'The Botvinnik wall: pawns on c4, d3 and e4, bishop g2, knight often e2. It is slow, but it clamps d5 and leaves White free to expand on either flank.',
          'El muro Botvinnik: peones en c4, d3 y e4, alfil g2 y caballo normalmente e2. Es lento, pero sujeta d5 y deja a las blancas libertad para expandirse en cualquier flanco.',
        ),
        marks: marks('key', 'c4 d3 e4 d5'),
        arrows: arrows('plan', 'f2f4 b2b4'),
      },
      {
        kind: 'concept',
        fen: SYMMETRIC,
          before: SYMMETRIC_LAST,
        text: l(
          'The price of flexibility is ...c5: Black can copy you. Symmetry is not scary, but it means you must use the extra tempo to break first instead of mirroring forever.',
          'El precio de la flexibilidad es ...c5: las negras pueden copiarte. La simetría no asusta, pero exige usar el tiempo extra para romper primero en vez de imitar eternamente.',
        ),
        arrows: arrows('key', 'c5d4 c4d5'),
        marks: marks('key', 'd4 d5'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: D5_WALK,
        notes: D5_WALK_NOTES,
        text: l('Rebuild the English fight for d5 from move one until the central exchange is complete.', 'Reconstruye la lucha inglesa por d5 desde la primera jugada hasta completar el cambio central.'),
        theirNotes: D5_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: RECAPTURED_D5,
          before: RECAPTURED_D5_LAST,
        text: l('Black recaptured on d5 with the knight. Finish the setup with the bishop that keeps pressure.', 'Las negras recapturaron en d5 con el caballo. Termina la estructura con el alfil que mantiene presión.'),
        moves: uci(RECAPTURED_D5, 'Bg2'),
        why: l(
          'Bg2! finishes the fianchetto and immediately attacks d5 from the long diagonal. The English works because every piece joins the same central conversation.',
          '¡Ag2! completa el fianchetto y ataca d5 desde la gran diagonal. La Inglesa funciona porque cada pieza entra en la misma conversación central.',
        ),
        arrows: arrows('key', 'f1g2 g2d5'),
        marks: marks('key', 'd5'),
      },
    ],
  },
  {
    id: 'english-2',
    category: 'systems',
    system: 'english',
    level: 3,
    side: 'w',
    title: l('Reversed Sicilian middlegames', 'Medios juegos de siciliana invertida'),
    intro: l(
      'Now turn the flexible opening into a middlegame: central breaks, queenside expansion, the d5 outpost and careful treatment of your fianchetto bishop.',
      'Ahora convierte la apertura flexible en medio juego: rupturas centrales, expansión en el flanco de dama, puesto de d5 y cuidado del alfil fianchettado.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CENTRAL_D4,
          before: CENTRAL_D4_LAST,
        text: l(
          'Black has developed actively but left the king in the centre. In reversed-Sicilian positions, a well-timed d4 is often the move that converts your extra tempo into open lines.',
          'Las negras desarrollaron activamente pero dejaron el rey en el centro. En la siciliana invertida, un d4 oportuno suele convertir tu tiempo extra en líneas abiertas.',
        ),
        arrows: arrows('plan', 'd2d4'),
        marks: marks('key', 'e8 d4'),
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_D4,
          before: CENTRAL_D4_LAST,
        text: l('Strike before Black castles and completes the reversed-Sicilian setup.', 'Golpea antes de que las negras enroquen y completen su siciliana invertida.'),
        moves: uci(CENTRAL_D4, 'd4'),
        why: l(
          'd4 challenges e5 while Black’s king is still on e8. If the centre opens, every developed white piece gains scope and Black’s active bishops become targets.',
          'd4 desafía e5 con el rey negro aún en e8. Si el centro se abre, todas las piezas blancas desarrolladas ganan alcance y los alfiles negros activos se vuelven objetivos.',
        ),
        arrows: arrows('key', 'd2d4'),
        marks: marks('key', 'e8'),
      },
      {
        kind: 'concept',
        fen: EXPAND,
          before: EXPAND_LAST,
        text: l(
          'Against symmetrical setups, the classic plan is Rb1, a3 and b4. You are not attacking the king; you are buying space and forcing Black’s c-pawn to declare itself.',
          'Contra esquemas simétricos, el plan clásico es Tb1, a3 y b4. No atacas al rey; compras espacio y obligas al peón c negro a definirse.',
        ),
        arrows: [...arrows('route', 'a1b1'), ...arrows('plan', 'b2b4 a2a3')],
        marks: marks('key', 'b4'),
      },
      {
        kind: 'puzzle',
        fen: EXPAND,
          before: EXPAND_LAST,
        text: l('Use your prepared lever before Black finishes copying the setup.', 'Usa tu palanca preparada antes de que las negras terminen de copiar la estructura.'),
        moves: uci(EXPAND, 'b4'),
        why: l(
          'b4 is the point of Rb1 and a3. Black must exchange, retreat, or allow b5; each answer gives White a file, a central grip, or more queenside space.',
          'b4 es la idea de Tb1 y a3. Las negras deben cambiar, retroceder o permitir b5; cada respuesta da a las blancas columna, control central o más espacio.',
        ),
        arrows: arrows('key', 'b2b4'),
      },
      {
        kind: 'concept',
        fen: BISHOP_SAVE,
          before: BISHOP_SAVE_LAST,
        text: l(
          'Black’s ...Qd7–...Bh3 idea wants to trade your strongest bishop. The quiet answer is Re1: if ...Bh3 appears, Bh1 hides the bishop and keeps the long-diagonal monster alive.',
          'La idea ...Dd7-...Ah3 busca cambiar tu alfil más fuerte. La respuesta tranquila es Te1: si aparece ...Ah3, Ah1 esconde el alfil y mantiene vivo al monstruo de la gran diagonal.',
        ),
        arrows: [...arrows('route', 'f1e1 g2h1'), ...arrows('threat', 'f5h3')],
        marks: marks('key', 'g2'),
      },
      {
        kind: 'quiz',
        fen: BISHOP_SAVE,
          before: BISHOP_SAVE_LAST,
        text: l('Why is Bh1 sometimes better than trading on h3?', '¿Por qué Ah1 es a veces mejor que cambiar en h3?'),
        options: [
          l('The g2-bishop controls the centre and long diagonal, so preserving it keeps the system’s pressure', 'El alfil g2 controla el centro y la gran diagonal, así que conservarlo mantiene la presión del sistema'),
          l('After a trade on h3 Black’s queen recaptures and starts a quick mating attack on the light squares', 'Tras el cambio en h3 la dama negra recaptura e inicia un rápido ataque de mate en las casillas blancas'),
          l('Retreating to h1 frees g2 for the king, which is the main idea behind avoiding the exchange', 'Retirarse a h1 libera g2 para el rey, y esa es la idea principal de evitar el cambio'),
        ],
        answer: 0,
        why: l(
          'The fianchetto bishop is often the system’s most valuable minor piece. If Black spends two moves only to fail to trade it, White has gained time for central play.',
          'El alfil fianchettado suele ser la pieza menor más valiosa del sistema. Si las negras gastan dos jugadas sin lograr cambiarlo, las blancas ganan tiempo para el centro.',
        ),
        arrows: arrows('key', 'g2h1'),
      },
      {
        kind: 'puzzle',
        fen: BB4,
          before: BB4_LAST,
        text: l('Black pins the knight on c3. Use the square your whole opening has been fighting for.', 'Las negras clavan el caballo c3. Usa la casilla por la que tu apertura ha luchado.'),
        moves: uci(BB4, 'Nd5'),
        why: l(
          'Nd5 ignores the pin because the knight itself becomes the threat. It attacks b4, eyes c7 and asks Black whether the bishop sortie achieved anything at all.',
          'Cd5 ignora la clavada porque el propio caballo se convierte en amenaza. Ataca b4, mira c7 y pregunta si la salida del alfil logró algo.',
        ),
        arrows: arrows('threat', 'd5b4 d5c7'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: EXPAND,
          before: EXPAND_LAST,
        text: l('Why prepare b4 with Rb1 and a3 instead of pushing it blindly?', '¿Por qué preparar b4 con Tb1 y a3 en vez de empujarlo a ciegas?'),
        options: [
          l('The rook uses the opening b-file and the a-pawn protects the advanced b-pawn', 'La torre usa la columna b que se abre y el peón a protege al peón b avanzado'),
          l('The rook on b1 escapes the long diagonal of Black’s g7-bishop before the b-file opens', 'La torre en b1 sale de la gran diagonal del alfil negro de g7 antes de que se abra la columna b'),
          l('a3 mainly prevents ...Nb4 jumps, and b4 itself is only an optional afterthought', 'a3 sirve sobre todo para impedir ...Cb4, y b4 en sí es solo un añadido opcional'),
        ],
        answer: 0,
        why: l(
          'A pawn lever works best when the pieces behind it benefit. Rb1 becomes active after exchanges, while a3 keeps b4 from being chased or captured for free.',
          'Una palanca de peón funciona mejor cuando las piezas detrás se benefician. Tb1 se activa tras los cambios, mientras a3 evita que b4 sea expulsado o capturado gratis.',
        ),
        arrows: arrows('plan', 'b2b4 a3a4'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: CENTRAL_ENGLISH_WALK,
        notes: CENTRAL_ENGLISH_NOTES,
        text: l('Play from move one into the reversed-Sicilian position where d4 is the key break.', 'Juega desde la primera jugada hasta la posición de siciliana invertida donde d4 es la ruptura clave.'),
        theirNotes: CENTRAL_ENGLISH_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: BISHOP_HIDE,
          before: BISHOP_HIDE_LAST,
        text: l('Black finally played …Bh3 to trade your monster bishop. Preserve the soul of the English.', 'Las negras por fin jugaron …Ah3 para cambiar tu alfil monstruo. Conserva el alma de la Inglesa.'),
        moves: uci(BISHOP_HIDE, 'Bh1'),
        why: l(
          'Bh1! looks humble but keeps the long-diagonal bishop alive. Black spent two moves preparing a trade and leaves with nothing while your pressure remains.',
          '¡Ah1! parece humilde pero mantiene vivo al alfil de la gran diagonal. Las negras gastaron dos jugadas preparando un cambio y se quedan sin nada mientras tu presión sigue.',
        ),
        arrows: arrows('key', 'g2h1 h1b7'),
        marks: marks('key', 'g2'),
      },
    ],
  },
  {
    id: 'english-3',
    category: 'systems',
    system: 'english',
    level: 4,
    side: 'w',
    title: l('English traps and tactical control', 'Trampas y control táctico en la Inglesa'),
    intro: l(
      'The English punishes automatic chess: careless recaptures on d5, premature pawn thrusts and blind copying all run into concrete tactical shots.',
      'La Inglesa castiga el ajedrez automático: recapturas descuidadas en d5, avances prematuros y copias ciegas chocan con golpes tácticos concretos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('c4 e5 Nc3 Nf6 g3 d5 cxd5'),
          before: lastMoveOf('c4 e5 Nc3 Nf6 g3 d5 cxd5'),
        text: l(
          'The central geometry matters. Your knight on c3 already attacks d5, so Black must recapture carefully; the queen is not automatically safe on that square.',
          'La geometría central importa. Tu caballo c3 ya ataca d5, así que las negras deben recapturar con cuidado; la dama no está automáticamente segura ahí.',
        ),
        arrows: arrows('threat', 'c3d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_TRAP,
          before: QUEEN_TRAP_LAST,
        text: l('Black recaptured on d5 with the queen without checking the knight. Punish it.', 'Las negras recapturaron en d5 con la dama sin mirar el caballo. Castígalo.'),
        moves: uci(QUEEN_TRAP, 'Nxd5'),
        why: l(
          'Nxd5 wins Black’s queen; although the knight can recapture, Black has traded a queen for a knight. This is why d5 is the English square: your pieces were aiming at it first.',
          'Cxd5 gana la dama negra; aunque el caballo pueda recapturar, las negras han cambiado dama por caballo. Por eso d5 es la casilla inglesa: tus piezas la apuntaban primero.',
        ),
        arrows: arrows('key', 'c3d5'),
      },
      {
        kind: 'puzzle',
        fen: OVEREXTENDED,
          before: OVEREXTENDED_LAST,
        text: l('Black pushed ...e4 before development. Choose the knight jump that keeps attacking it.', 'Las negras empujaron ...e4 antes de desarrollar. Elige el salto de caballo que sigue atacándolo.'),
        moves: uci(OVEREXTENDED, 'Ng5'),
        why: l(
          'Ng5 steps aside but attacks e4 and keeps tactical threats alive. Black’s pawn is overextended, not strong, and d3 or Nc3 pressure comes next.',
          'Cg5 se aparta pero ataca e4 y mantiene amenazas tácticas. El peón negro está sobreextendido, no fuerte, y d3 o la presión de Cc3 llegarán después.',
        ),
        arrows: arrows('threat', 'g5e4'),
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'puzzle',
        fen: OVER_D5,
          before: OVER_D5_LAST,
        text: l('Black tries to rescue the overextended pawn with ...d5. Remove the support.', 'Las negras intentan rescatar el peón sobreextendido con ...d5. Elimina el soporte.'),
        moves: uci(OVER_D5, 'cxd5'),
        why: l(
          'cxd5 wins the central battle. The e4 pawn remains exposed, and Black’s knight will be driven into passive squares after the recapture.',
          'cxd5 gana la batalla central. El peón e4 sigue expuesto y el caballo negro será llevado a casillas pasivas tras la recaptura.',
        ),
        arrows: arrows('key', 'c4d5'),
        marks: marks('weak', 'e4 d5'),
      },
      {
        kind: 'puzzle',
        fen: B5_BLUNDER,
          before: B5_BLUNDER_LAST,
        text: l('Black copies a queenside expansion and pushes ...b5. Show why your c-pawn was waiting.', 'Las negras copian la expansión y empujan ...b5. Muestra por qué tu peón c esperaba.'),
        moves: uci(B5_BLUNDER, 'cxb5'),
        why: l(
          'cxb5 simply takes the pawn because Black forgot the flank pawn’s influence. In the English, “free” wing space often costs material or opens lines against you.',
          'cxb5 simplemente toma el peón porque las negras olvidaron la influencia del peón de flanco. En la Inglesa, el espacio “gratis” suele costar material o abrir líneas en tu contra.',
        ),
        arrows: arrows('key', 'c4b5'),
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'quiz',
        fen: SYMMETRIC,
          before: SYMMETRIC_LAST,
        text: l('Why does blind copying usually fail in the symmetrical English?', '¿Por qué suele fallar copiar ciegamente en la Inglesa simétrica?'),
        options: [
          l('White’s extra tempo means White can break first and turn copied moves into targets', 'El tiempo extra blanco permite romper primero y convertir las copias en objetivos'),
          l('Symmetry hands Black the initiative because the second player can react to every move', 'La simetría da la iniciativa a las negras porque el segundo jugador puede reaccionar a cada jugada'),
          l('Mirrored pawns make the position too closed, so neither side can create real play', 'Los peones en espejo cierran demasiado la posición, y ningún bando puede crear juego real'),
        ],
        answer: 0,
        why: l(
          'Copying does not erase the move advantage. White chooses the moment of b4, d4 or e4 first, and suddenly the copied pawn structure gives Black fixed targets.',
          'Copiar no borra la ventaja del primer movimiento. Las blancas eligen primero el momento de b4, d4 o e4, y la estructura copiada de pronto da objetivos fijos.',
        ),
        arrows: arrows('plan', 'b2b4 d2d4 e2e4'),
      },
      {
        kind: 'concept',
        fen: TWO_KNIGHTS,
          before: TWO_KNIGHTS_LAST,
        text: l(
          'The practical rule is simple: every English tactic begins with control. Watch d5, watch e4, and punish only when Black’s automatic move creates a concrete weakness.',
          'La regla práctica es simple: toda táctica inglesa nace del control. Vigila d5, vigila e4 y castiga solo cuando la jugada automática negra cree una debilidad concreta.',
        ),
        arrows: arrows('key', 'c4d5 f3d5 c3d5'),
        marks: marks('key', 'd5 e4'),
      },
      {
        kind: 'walk',
        fen: INITIAL,
          before: INITIAL_LAST,
        side: 'w',
        mode: 'recall',
        line: QUEEN_TRAP_WALK,
        notes: QUEEN_TRAP_WALK_NOTES,
        text: l('Rebuild the central exchange from move one until Black carelessly recaptures with the queen.', 'Reconstruye el cambio central desde la primera jugada hasta que las negras recapturan descuidadamente con la dama.'),
        theirNotes: QUEEN_TRAP_THEIR_NOTES,
      },
      {
        kind: 'puzzle',
        fen: QUEEN_SPOILS,
          before: QUEEN_SPOILS_LAST,
        text: l('Black won back the knight but paid a queen for it. Use the lead before the position settles.', 'Las negras recuperaron el caballo pero pagaron una dama por él. Usa la ventaja antes de que la posición se asiente.'),
        moves: uci(QUEEN_SPOILS, 'Qb3'),
        why: l(
          'Qb3! develops with a double attack on d5 and b7. After winning queen for knight, active piece play prevents Black from organizing a defence.',
          '¡Db3! desarrolla con doble ataque a d5 y b7. Tras ganar dama por caballo, el juego activo impide que las negras organicen la defensa.',
        ),
        arrows: [...arrows('key', 'd1b3'), ...arrows('threat', 'b3d5 b3b7')],
        marks: marks('weak', 'd5 b7'),
      },
    ],
  },
]
