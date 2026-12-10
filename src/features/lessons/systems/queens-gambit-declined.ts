import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: James Rizzitano, Chess Explained: The Queen's Gambit Declined
// (Everyman), Ch.3 Exchange & Blackburne (book pp.35-56), Ch.4 Vienna (pp.57-71),
// Ch.5 Semi-Tarrasch (pp.72-82), Ch.7 Tartakower (pp.96-108); Neil McDonald,
// Starting Out: Queen's Gambit Declined (Everyman 2006), Ch.2 Tartakower
// (pp.25-63), Ch.6 Exchange Variation (pp.122-158). Text is original.
// Depth beyond beat-queens-gambit: Exchange minority mechanics, Vienna dxc4,
// Semi-Tarrasch ...c5, Tartakower hanging pawns, and two traps Black falls into.
// Trap 2 correction vs the scout sheet: ...Bb7 needs ...b6 played first (your
// own b7 pawn blocks the bishop), so the line is encoded with ...b6 played at
// move 3 (Nc3 b6 Nf3 Bb7), preserving the book's 6.e4! and 12...Qxe5 numbering.

export const QUEENS_GAMBIT_DECLINED_INFO: SystemInfo = {
  id: 'queens-gambit-declined',
  side: 'b',
  family: 'vs-d4',
  name: { en: "Queen's Gambit Declined — deep water", es: 'Gambito de Dama Declinado — aguas profundas' },
  tagline: {
    en: 'Minority answers, Vienna capture, the ...c5 break',
    es: 'Respuestas a las minorías, la captura en Viena, la ruptura ...c5',
  },
}

const START = after('')
const START_LAST = lastMoveOf('')

const EXCH_TABITA = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8')
const EXCH_TABITA_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8')
const BLACKBURNE_QUIZ = after('d4 d5 c4 e6 Nc3 Nf6 Bf4 Be7 e3 O-O Nf3')
const BLACKBURNE_QUIZ_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bf4 Be7 e3 O-O Nf3')
const VIENNA_TABITA = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qa4+ Nc6 Bg5 dxc4 e4 Bd7 Qc2 h6')
const VIENNA_TABITA_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qa4+ Nc6 Bg5 dxc4 e4 Bd7 Qc2 h6')
const RAGOZIN = after('d4 Nf6 c4 e6 Nf3 d5 Nc3 Bb4 Bg5 dxc4 e4 c5 Bxc4 cxd4 Nxd4 Qa5 Qc2')
const RAGOZIN_LAST = lastMoveOf('d4 Nf6 c4 e6 Nf3 d5 Nc3 Bb4 Bg5 dxc4 e4 c5 Bxc4 cxd4 Nxd4 Qa5 Qc2')
const TART_TABITA = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7')
const TART_TABITA_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7')
const TRAP1_BEFORE = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Nf3')
const TRAP1_BEFORE_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Nf3')
const TRAP1_PUNISHED = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Nf3 Bf5 Bxf6 Bxf6 Qb3')
const TRAP1_PUNISHED_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Nf3 Bf5 Bxf6 Bxf6 Qb3')
const TRAP2_BEFORE = after('d4 d5 c4 e6 Nc3 b6 Nf3')
const TRAP2_BEFORE_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 b6 Nf3')
const TRAP2_E4 = after('d4 d5 c4 e6 Nc3 b6 Nf3 Bb7 cxd5 exd5 e4')
const TRAP2_E4_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 b6 Nf3 Bb7 cxd5 exd5 e4')
const TRAP2_FINAL = after('d4 d5 c4 e6 Nc3 b6 Nf3 Bb7 cxd5 exd5 e4 dxe4 Ne5 Bd6 Qg4 Kf8 Bc4 Bxe5 dxe5 Qd4 Bd5 c6 Bxe4 Qxe5')
const TRAP2_FINAL_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 b6 Nf3 Bb7 cxd5 exd5 e4 dxe4 Ne5 Bd6 Qg4 Kf8 Bc4 Bxe5 dxe5 Qd4 Bd5 c6 Bxe4 Qxe5')

const EXCH = 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8'
const EXCH_NOTES = {
  1: l('Claim d5 first. This pawn is the anchor of your whole Carlsbad structure.', 'Reclama d5 primero. Este peón es el ancla de toda tu estructura Carlsbad.'),
  3: l('Play ...e6 to open your f8 bishop and solidify the centre you just claimed.', 'Juega ...e6 para liberar tu alfil de f8 y reforzar el centro que acabas de reclamar.'),
  5: l('Develop ...Nf6. You prepare to exchange on d5 with a recapture toward the centre next.', 'Desarrolla ...Cf6. Preparas cambiar en d5 con una recaptura hacia el centro después.'),
  7: l('Recapture toward the centre with ...exd5. Your pawns on c6 and d5 now face c3 and d4.', 'Recaptura hacia el centro con ...exd5. Tus peones en c6 y d5 ahora enfrentan a c3 y d4.'),
  9: l('Play ...c6 before anything else. It supports d5 and removes every ...Bf5 idea for now.', 'Juega ...c6 antes que nada. Apoya d5 y elimina por ahora toda idea de ...Af5.'),
  11: l('Develop the bishop to e7. It supports ...c5 plans and keeps your king sheltered.', 'Desarrolla el alfil a e7. Apoya tus planes de ...c5 y mantiene protegido a tu rey.'),
  13: l('Bring the queen knight to d7, eyeing the centre and freeing your c8 bishop’s square.', 'Lleva el caballo de dama a d7, mirando el centro y liberando la casilla de tu alfil de c8.'),
  15: l('Castle now. Your king is safe before the centre opens any further.', 'Enroca ahora. Tu rey está a salvo antes de que el centro se abra más.'),
  17: l('Put your rook on e8. Centralise every piece and trade when you can — that patience is your strategy here.', 'Coloca tu torre en e8. Centraliza todas tus piezas y cambia cuando puedas: esa paciencia es tu estrategia aquí.'),
}
const EXCH_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers the c4 pawn to pull your d5 pawn away.', 'Tu rival reclama d4 y ofrece el peón de c4 para alejar tu peón de d5.'),
  2: l('Your opponent advances c4, fixing your d5 pawn as the first target.', 'Tu rival avanza c4 y fija tu peón de d5 como primer objetivo.'),
  4: l('Your opponent develops Nc3, supporting d5 and eyeing your central pawns.', 'Tu rival desarrolla Cc3, apoyando d5 y mirando tus peones centrales.'),
  6: l('Your opponent exchanges on d5, trading the c pawn for your centre pawn.', 'Tu rival cambia en d5, entregando el peón de c por tu peón central.'),
  8: l('Your opponent pins your knight with Bg5. That pin never breaks d5 by itself.', 'Tu rival clava tu caballo con Ag5. Esa clavada nunca rompe d5 por sí sola.'),
  10: l('Your opponent supports d4 with e3, keeping the e4 idea in reserve.', 'Tu rival apoya d4 con e3 y guarda la idea de e4 en reserva.'),
  12: l('Your opponent develops Bd3, aiming at your kingside and keeping d4 guarded.', 'Tu rival desarrolla Ad3, apuntando a tu flanco de rey y guardando d4.'),
  14: l('Your opponent completes development with Nf3, still holding the extra centre pawn.', 'Tu rival completa su desarrollo con Cf3 y aún conserva el peón central de más.'),
  16: l('Your opponent castles. From here the only real breaks are e4 with f3, and the minority attack.', 'Tu rival enroca. Desde aquí las únicas rupturas reales son e4 con f3 y el ataque de minorías.'),
}

const EXCH_MIN = 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1 a5 a3 Bd6 Rfe1 Bg4'
const EXCH_MIN_NOTES = {
  1: l('Claim d5 first. This pawn is the anchor of your whole Carlsbad structure.', 'Reclama d5 primero. Este peón es el ancla de toda tu estructura Carlsbad.'),
  3: l('Play ...e6 to open your f8 bishop and solidify the centre you just claimed.', 'Juega ...e6 para liberar tu alfil de f8 y reforzar el centro que acabas de reclamar.'),
  5: l('Develop ...Nf6. You prepare to exchange on d5 with a recapture toward the centre next.', 'Desarrolla ...Cf6. Preparas cambiar en d5 con una recaptura hacia el centro después.'),
  7: l('Recapture toward the centre with ...exd5. Your pawns on c6 and d5 now face c3 and d4.', 'Recaptura hacia el centro con ...exd5. Tus peones en c6 y d5 ahora enfrentan a c3 y d4.'),
  9: l('Play ...c6 before anything else. It supports d5 and removes every ...Bf5 idea for now.', 'Juega ...c6 antes que nada. Apoya d5 y elimina por ahora toda idea de ...Af5.'),
  11: l('Develop the bishop to e7 first. It supports your centre and prepares castling before anything else.', 'Desarrolla primero el alfil a e7. Apoya tu centro y prepara el enroque antes que nada.'),
  13: l('Bring the queen knight to d7, eyeing the centre and clearing the c8 bishop’s diagonal.', 'Lleva el caballo de dama a d7, mirando el centro y liberando la diagonal de tu alfil de c8.'),
  15: l('Castle now, before your opponent’s minority pawns start rolling.', 'Enroca ahora, antes de que los peones minoritarios de tu rival empiecen a avanzar.'),
  17: l('Put your rook on e8. Centralise every piece and trade when you can.', 'Coloca tu torre en e8. Centraliza todas tus piezas y cambia cuando puedas.'),
  19: l('Retreat ...Nf8, the Game 7 tabiya move. Your knight frees d7 for the light bishop’s route to g4.', 'Retrocede ...Cf8, la jugada de tabiya del Game 7. Tu caballo libera d7 para la ruta de tu alfil claro a g4.'),
  21: l('Meet Rab1 with ...a5. You gain queenside space and prepare ...b5 counterplay against b4.', 'Responde a Tab1 con ...a5. Ganas espacio en el flanco de dama y preparas contrajuego ...b5 contra b4.'),
  23: l('Centralise with ...Bd6. Your bishop eyes the centre and supports your queenside counterplay.', 'Centraliza con ...Ad6. Tu alfil mira el centro y apoya tu contrajuego en el flanco de dama.'),
  25: l('Use the g4 hole: ...Bg4! Your bishop hits the f3 knight with tempo — after Nd2 your pieces are fully active.', 'Usa el hueco de g4: ¡...Ag4! Tu alfil golpea al caballo de f3 con tempo; tras Cd2 tus piezas están totalmente activas.'),
}
const EXCH_MIN_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers the c4 pawn to pull your d5 pawn away.', 'Tu rival reclama d4 y ofrece el peón de c4 para alejar tu peón de d5.'),
  2: l('Your opponent advances c4, fixing your d5 pawn as the first target.', 'Tu rival avanza c4 y fija tu peón de d5 como primer objetivo.'),
  4: l('Your opponent develops Nc3, supporting d5 and eyeing your central pawns.', 'Tu rival desarrolla Cc3, apoyando d5 y mirando tus peones centrales.'),
  6: l('Your opponent exchanges on d5, trading the c pawn for your centre pawn.', 'Tu rival cambia en d5, entregando el peón de c por tu peón central.'),
  8: l('Your opponent pins your knight with Bg5. That pin never breaks d5 by itself.', 'Tu rival clava tu caballo con Ag5. Esa clavada nunca rompe d5 por sí sola.'),
  10: l('Your opponent supports d4 with e3, keeping the e4 idea in reserve.', 'Tu rival apoya d4 con e3 y guarda la idea de e4 en reserva.'),
  12: l('Your opponent develops Bd3, aiming at your kingside and keeping d4 guarded.', 'Tu rival desarrolla Ad3, apuntando a tu flanco de rey y guardando d4.'),
  14: l('Your opponent plays Qc2, stopping ...Bf5 and quietly preparing the minority setup.', 'Tu rival juega Dc2, deteniendo ...Af5 y preparando en silencio la estructura de minorías.'),
  16: l('Your opponent completes development with Nf3, still holding the extra centre pawn.', 'Tu rival completa su desarrollo con Cf3 y aún conserva el peón central de más.'),
  18: l('Your opponent castles. From here only e4 and the minority attack are real breaks.', 'Tu rival enroca. Desde aquí solo e4 y el ataque de minorías son rupturas reales.'),
  20: l('Your opponent starts the minority attack: Rab1 protects b4 so the pawns can roll.', 'Tu rival inicia el ataque de minorías: Tab1 protege b4 para que los peones avancen.'),
  22: l('Your opponent plays a3, preparing b4 without hanging the pawn first.', 'Tu rival juega a3 y prepara b4 sin colgar primero el peón.'),
  24: l('Your opponent plays Rfe1, keeping the e4 idea alive while b4 is prepared.', 'Tu rival juega Tfe1, manteniendo viva la idea de e4 mientras prepara b4.'),
}

const SEMI_TAB1 = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5')
const SEMI_TAB1_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5')
const SEMI_TAB2 = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 g3 cxd4 Nxd5 exd5 Bg2 Bb4+')
const SEMI_TAB2_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 g3 cxd4 Nxd5 exd5 Bg2 Bb4+')
const VIENNA = 'd4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Qa4+ Nc6 Bg5 dxc4 e4 Bd7 Qc2 h6'
const VIENNA_NOTES = {
  1: l('Claim d5. In the Vienna you will exchange it soon — on your timing, not theirs.', 'Reclama d5. En la Viena lo cambiarás pronto, en tu momento, no en el suyo.'),
  3: l('Play ...e6, opening the f8 bishop for its route to b4.', 'Juega ...e6 y abre la ruta de tu alfil de f8 hacia b4.'),
  5: l('Develop ...Nf6 first. You wait for Nf3 before pinning with ...Bb4.', 'Desarrolla primero ...Cf6. Esperas Cf3 antes de clavar con ...Ab4.'),
  7: l('Pin the knight with ...Bb4 — the characteristic Ragozin/Vienna move. Your bishop disrupts White’s smooth development.', 'Clava el caballo con ...Ab4: la jugada característica Ragozin/Viena. Tu alfil perturba el desarrollo tranquilo de las blancas.'),
  9: l('Block the check with ...Nc6, developing with tempo and guarding your centre pawns.', 'Bloquea el jaque con ...Cc6, desarrollando con tempo y guardando tus peones centrales.'),
  11: l('Take on c4 now, before any ...c5. Capturing first avoids an isolated d5 pawn after cxd5.', 'Toma en c4 ahora, antes de cualquier ...c5. Capturar primero evita un peón aislado en d5 tras cxd5.'),
  13: l('Develop ...Bd7, the book Vienna move. Your light bishop prepares ...b5 expansion and guards the centre.', 'Desarrolla ...Ad7, la jugada de Viena del libro. Tu alfil claro prepara la expansión ...b5 y guarda el centro.'),
  15: l('Ask the bishop a question with ...h6. After Bd2 your plan is to expand ...b5 with tempo.', 'Pregunta al alfil con ...h6. Tras Ad2 tu plan es expandirte ...b5 con tempo.'),
}
const VIENNA_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers c4 to pull your centre apart.', 'Tu rival reclama d4 y ofrece c4 para desarmar tu centro.'),
  2: l('Your opponent advances c4, inviting a capture before ...c5.', 'Tu rival avanza c4 e invita a una captura antes de ...c5.'),
  4: l('Your opponent develops Nc3, pressing d5 — exactly the knight you pin next.', 'Tu rival desarrolla Cc3, presionando d5: exactamente el caballo que clavas después.'),
  6: l('Your opponent develops Nf3, the move that lets you pin with ...Bb4.', 'Tu rival desarrolla Cf3, la jugada que te permite clavar con ...Ab4.'),
  8: l('Your opponent checks with Qa4+, trying to force ...Nc6 and slow your ...c5 break.', 'Tu rival da jaque con Da4+, intentando forzar ...Cc6 y frenar tu ruptura ...c5.'),
  10: l('Your opponent pins your knight with Bg5, hoping ...dxc4 never comes cleanly.', 'Tu rival clava tu caballo con Ag5, esperando que ...dxc4 nunca llegue limpio.'),
  12: l('Your opponent grabs the centre with e4, the space the Vienna concedes you on the queenside.', 'Tu rival toma el centro con e4, el espacio que la Viena te concede en el flanco de dama.'),
  14: l('Your opponent defends the c4 pawn with Qc2, eying your queenside expansion.', 'Tu rival defiende el peón de c4 con Dc2 y mira tu expansión en el flanco de dama.'),
}


const TART = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7'
const TART_NOTES = {
  1: l('Claim d5. In the Tartakower you keep this pawn as a guardian while your bishops come out.', 'Reclama d5. En la Tartakower conservas este peón como guardián mientras salen tus alfiles.'),
  3: l('Play ...e6, freeing the f8 bishop. Development comes before any fianchetto here.', 'Juega ...e6 y libera el alfil de f8. El desarrollo va antes que cualquier fianchetto aquí.'),
  5: l('Develop ...Nf6. Your kingside pieces all come out before you touch the queenside.', 'Desarrolla ...Cf6. Todas tus piezas de rey salen antes de tocar el flanco de dama.'),
  7: l('Develop ...Be7, eyeing h4 later and keeping your king’s flight square ready.', 'Desarrolla ...Ae7, mirando h4 después y dejando lista la huida de tu rey.'),
  9: l('Castle ...O-O. Your king is safe before you ask questions of the centre.', 'Enroca ...O-O. Tu rey está a salvo antes de preguntar algo al centro.'),
  11: l('Ask the bishop a question with ...h6. If it retreats to h4, your ...b6 gains another tempo of freedom.', 'Pregunta al alfil con ...h6. Si retrocede a h4, tu ...b6 gana otro tiempo de libertad.'),
  13: l('Prepare the fianchetto with ...b6. Your c8 bishop now has its diagonal.', 'Prepara el fianchetto con ...b6. Tu alfil de c8 ahora tiene su diagonal.'),
  15: l('Fianchetto ...Bb7. Your bishop stays a light-square guardian behind the pawns until ...c5 or ...dxc4 dismantles the centre.', 'Fianchetta ...Ab7. Tu alfil se queda como guardián de casillas claras tras los peones hasta que ...c5 o ...dxc4 desarme el centro.'),
}
const TART_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers c4 to keep you busy in the centre.', 'Tu rival reclama d4 y ofrece c4 para mantenerte ocupado en el centro.'),
  2: l('Your opponent advances c4, fixing d5 as the pawn you must defend.', 'Tu rival avanza c4 y fija d5 como el peón que debes defender.'),
  4: l('Your opponent develops Nc3, pressing d5 before you finish developing.', 'Tu rival desarrolla Cc3 y presiona d5 antes de que termines de desarrollar.'),
  6: l('Your opponent pins your knight with Bg5. You answer by developing calmly, not by rushing the fianchetto.', 'Tu rival clava tu caballo con Ag5. Respondes desarrollando con calma, no apresurando el fianchetto.'),
  8: l('Your opponent supports d4 with e3, keeping the centre closed for now.', 'Tu rival apoya d4 con e3 y mantiene el centro cerrado por ahora.'),
  10: l('Your opponent develops Nf3. You now ask the g5 bishop where it wants to go.', 'Tu rival desarrolla Cf3. Ahora preguntas al alfil de g5 adónde quiere ir.'),
  12: l('Your opponent retreats Bh4. The bishop keeps an eye on e7 but no longer pins anything.', 'Tu rival retrocede Ah4. El alfil mira e7 pero ya no clava nada.'),
  14: l('Your opponent develops Bd3, aiming at your kingside while you finish the fianchetto.', 'Tu rival desarrolla Ad3, apuntando a tu flanco de rey mientras tú completas el fianchetto.'),
}

const QUEENS_GAMBIT_DECLINED_SETUP: Lesson = {
  id: 'queens-gambit-declined-setup',
  category: 'systems',
  system: 'queens-gambit-declined',
  level: 1,
  side: 'b',
  title: l('The Exchange: swallow the centre, meet the minority', 'El Cambio: traga el centro, responde a las minorías'),
  intro: l(
    'You trade c4 for d5, then defend the Carlsbad twin pawns with patience. Your opponent has the extra centre pawn — you have centralisation, trades, and one clean answer to the minority attack.',
    'Cambias c4 por d5 y luego defiendes los peones gemelos Carlsbad con paciencia. Tu rival tiene el peón central de más: tú tienes centralización, cambios y una respuesta limpia al ataque de minorías.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: EXCH_TABITA,
      before: EXCH_TABITA_LAST,
      text: l(
        'This is your Carlsbad tabiya: pawns on c6/d5 against c3/d4. Notice what you do not have — no ...e5 and no ...c5 pawn break exists in the pure Exchange, because your e and c pawns are gone. Your weapons are centralisation, trades, and waiting. Your opponent’s only real breaks are e4 with f3, and the minority attack b4-b5 against c6.',
        'Esta es tu tabiya Carlsbad: peones en c6/d5 contra c3/d4. Fíjate en lo que no tienes: en el Cambio puro no existe ruptura ...e5 ni ...c5, porque tus peones de e y c ya no están. Tus armas son centralizar, cambiar y esperar. Las únicas rupturas reales de tu rival son e4 con f3 y el ataque de minorías b4-b5 contra c6.',
      ),
      arrows: arrows('plan', 'b2b4 d4d5'),
      marks: [...marks('key', 'c6'), ...marks('key', 'd5'), ...marks('weak', 'd4')],
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'guided',
      line: EXCH,
      notes: EXCH_NOTES,
      theirNotes: EXCH_THEIR_NOTES,
      text: l('Play the Exchange tabiya by hand. ...c6 first, then centralise and castle.', 'Juega la tabiya del Cambio con tus manos. ...c6 primero, luego centraliza y enroca.'),
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'recall',
      line: EXCH,
      notes: EXCH_NOTES,
      theirNotes: EXCH_THEIR_NOTES,
      text: l('Now from memory. Same Carlsbad pair, same patience — no arrows.', 'Ahora de memoria. Mismo par Carlsbad, misma paciencia, sin flechas.'),
    },
    {
      kind: 'quiz',
      fen: EXCH_TABITA,
      before: EXCH_TABITA_LAST,
      text: l('In this pure Exchange structure, why do you have no ...e5 or ...c5 break?', 'En esta estructura de Cambio puro, ¿por qué no tienes ruptura ...e5 ni ...c5?'),
      options: [
        l('Because your e and c pawns are gone — the break pawns no longer exist', 'Porque tus peones de e y c ya no están: los peones de ruptura ya no existen'),
        l('Because ...c5 is illegal while your bishop sits on e7', 'Porque ...c5 es ilegal mientras tu alfil está en e7'),
        l('Because you must castle queenside before any pawn break is allowed', 'Porque debes enrocar largo antes de que se permita cualquier ruptura'),
      ],
      answer: 0,
      why: l(
        'After cxd5 exd5 your e pawn and c pawn have vanished into the exchange. You cannot break with pawns you do not have, so you centralise, trade pieces, and use holes like g4 — patience is the break.',
        'Tras cxd5 exd5 tus peones de e y c han desaparecido en el cambio. No puedes romper con peones que no tienes, así que centralizas, cambias piezas y usas huecos como g4: la paciencia es la ruptura.',
      ),
      arrows: [...arrows('plan', 'e8e4'), ...arrows('route', 'c8g4')],
      marks: [...marks('key', 'd4'), ...marks('weak', 'e4')],
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'guided',
      line: EXCH_MIN,
      notes: EXCH_MIN_NOTES,
      theirNotes: EXCH_MIN_THEIR_NOTES,
      text: l('The Game 7 tabiya goes via Qc2 and ...Nf8. Follow the antidote: ...a5, ...Bd6, then ...Bg4 with tempo.', 'La tabiya del Game 7 pasa por Dc2 y ...Cf8. Sigue el antídoto: ...a5, ...Ad6 y luego ...Ag4 con tempo.'),
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'recall',
      line: EXCH_MIN,
      notes: EXCH_MIN_NOTES,
      theirNotes: EXCH_MIN_THEIR_NOTES,
      text: l('The minority antidote from memory. ...a5 gains space, ...Bd6 centralises, ...Bg4 hits with tempo.', 'El antídoto contra las minorías de memoria. ...a5 gana espacio, ...Ad6 centraliza, ...Ag4 golpea con tempo.'),
    },
    {
      kind: 'quiz',
      fen: BLACKBURNE_QUIZ,
      before: BLACKBURNE_QUIZ_LAST,
      text: l('Your opponent chose Bf4 instead of Bg5. What changes for your ...c5 break?', 'Tu rival eligió Af4 en vez de Ag5. ¿Qué cambia para tu ruptura ...c5?'),
      options: [
        l('...c5 is free now — nothing pins from g5, so you strike at once', '...c5 ahora es libre: nada clava desde g5, así que golpeas de inmediato'),
        l('...c5 stays blocked until your opponent lets you play ...e5 first', '...c5 sigue bloqueada hasta que tu rival te deje jugar ...e5 primero'),
        l('...c5 loses a piece because the f4 bishop covers both c7 and d6', '...c5 pierde una pieza porque el alfil de f4 cubre c7 y d6 a la vez'),
      ],
      answer: 0,
      why: l(
        'One bishop square changes everything. With Bg5 the pin forbids the freeing break; with Bf4 nothing stops ...c5, dxc5 Bxc5, and your bishop lands in the centre for free.',
        'Una casilla del alfil lo cambia todo. Con Ag5 la clavada prohíbe la ruptura liberadora; con Af4 nada detiene ...c5, dxc5 Axc5 y tu alfil aterriza gratis en el centro.',
      ),
      arrows: arrows('plan', 'c7c5 e7c5'),
      marks: [...marks('key', 'c5'), ...marks('weak', 'd4')],
    },
    {
      kind: 'concept',
      fen: EXCH_TABITA,
      before: EXCH_TABITA_LAST,
      text: l(
        'Your Exchange recipe is patience with one sting: centralise everything, trade when offered, and meet Rab1/a3/b4 with ...a5, ...Bd6 and ...Bg4. Never waste a tempo on ...f5 before your pieces are out — and never reach for ...Bf5 before ...c6. You will see why in the traps lesson.',
        'Tu receta del Cambio es paciencia con un aguijón: centraliza todo, cambia cuando te lo ofrezcan y responde a Tab1/a3/b4 con ...a5, ...Ad6 y ...Ag4. Nunca pierdas un tiempo con ...f5 antes de sacar tus piezas, y nunca busques ...Af5 antes de ...c6. Verás por qué en la lección de trampas.',
      ),
      arrows: [...arrows('plan', 'b7b5'), ...arrows('route', 'c8g4 f8d6')],
      marks: [...marks('key', 'c6'), ...marks('key', 'd5')],
    },
  ],
}

const QUEENS_GAMBIT_DECLINED_PLANS: Lesson = {
  id: 'queens-gambit-declined-plans',
  category: 'systems',
  system: 'queens-gambit-declined',
  level: 2,
  side: 'b',
  title: l('Freeing your bishops: Vienna capture, Semi-Tarrasch break, Tartakower', 'Libera tus alfiles: captura en Viena, ruptura Semi-Tarrasch, Tartakower'),
  intro: l(
    'Three ways out of passivity. Capture c4 before ...c5 in the Vienna, strike ...c5 at once in the Semi-Tarrasch, or fianchetto first and expand ...c5 after in the Tartakower. The timing of the capture is the lesson.',
    'Tres salidas de la pasividad. Captura c4 antes de ...c5 en la Viena, golpea ...c5 de inmediato en la Semi-Tarrasch, o fianchetta primero y expándete ...c5 después en la Tartakower. El momento de la captura es la lección.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: VIENNA_TABITA,
      before: VIENNA_TABITA_LAST,
      text: l(
        'This is the book Vienna (Rizzitano, Game 10–12 lines): ...Bb4 pins Nc3, Qa4+ is met by ...Nc6, and you take ...dxc4 before any ...c5 — so no isolated d5 pawn. ...Bd7 develops the light bishop and ...h6 asks Bg5 where it is going; next comes ...b5 expansion.',
        'Esta es la Viena del libro (líneas de los Games 10–12 de Rizzitano): ...Ab4 clava Cc3, Da4+ recibe ...Cc6 y tomas ...dxc4 antes de cualquier ...c5, sin peón aislado en d5. ...Ad7 desarrolla tu alfil claro y ...h6 pregunta a Ag5 adónde va; después viene la expansión ...b5.',
      ),
      arrows: [...arrows('plan', 'b7b5'), ...arrows('route', 'f8b4 c8d7')],
      marks: [...marks('weak', 'c3'), ...marks('key', 'd5')],
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'guided',
      line: VIENNA,
      notes: VIENNA_NOTES,
      theirNotes: VIENNA_THEIR_NOTES,
      text: l('Play the book Vienna by hand: ...Bb4 pin, ...Nc6 block, ...dxc4 before ...c5, then ...Bd7 and ...h6.', 'Juega la Viena del libro con tus manos: clavada ...Ab4, bloqueo ...Cc6, ...dxc4 antes de ...c5, luego ...Ad7 y ...h6.'),
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'recall',
      line: VIENNA,
      notes: VIENNA_NOTES,
      theirNotes: VIENNA_THEIR_NOTES,
      text: l('The Vienna from memory. Pin first, capture c4 before ...c5, develop ...Bd7, ask with ...h6.', 'La Viena de memoria. Clava primero, captura c4 antes de ...c5, desarrolla ...Ad7, pregunta con ...h6.'),
    },
    {
      kind: 'concept',
      fen: RAGOZIN,
      before: RAGOZIN_LAST,
      text: l(
        'The Ragozin-flavoured Vienna, through 9.Qc2 — do not extend it from memory beyond the verified tabiya. You played ...dxc4 before ...c5, then ...c5, and ...Qa5 breaks the g5 pin while pressuring Nc3. From here your plan prose is simple: expand ...c4 and ...b5 on the queenside while your opponent finishes castling.',
        'La Viena con sabor Ragozin, hasta 9.Dc2: no la extiendas de memoria más allá de la tabiya verificada. Jugaste ...dxc4 antes de ...c5, luego ...c5, y ...Da5 rompe la clavada de g5 presionando a Cc3. Desde aquí tu plan en prosa es simple: expándete ...c4 y ...b5 en el flanco de dama mientras tu rival termina de enrocar.',
      ),
      arrows: [...arrows('route', 'd8a5'), ...arrows('plan', 'b7b5 c4c5')],
      marks: [...marks('key', 'c3'), ...marks('weak', 'd4')],
    },
    {
      kind: 'concept',
      fen: SEMI_TAB1,
      before: SEMI_TAB1_LAST,
      text: l(
        'This position is the Semi-Tarrasch: ...c5 the moment Nf3 appears, and the knight recaptures on d5. It is playable — but it commits your centre before you know where the bishops sit. Your repertoire answers Nf3 with the Vienna pin ...Bb4 instead, and keeps ...c5 in reserve. Remember the difference: ...c5 now is a system; ...c5 later is a weapon.',
        'Esta posición es la Semi-Tarrasch: ...c5 en cuanto aparece Cf3, y el caballo recaptura en d5. Es jugable, pero compromete tu centro antes de saber dónde están los alfiles. Tu repertorio responde a Cf3 con la clavada vienesa ...Ab4 y guarda ...c5 en reserva. Recuerda la diferencia: ...c5 ahora es un sistema; ...c5 después es un arma.',
      ),
      arrows: [...arrows('plan', 'c7c5'), ...arrows('route', 'f6d5')],
      marks: [...marks('key', 'd5'), ...marks('key', 'c5')],
    },
    {
      kind: 'concept',
      fen: SEMI_TAB2,
      before: SEMI_TAB2_LAST,
      text: l(
        'When the break does land, the knight recaptures on d5 — never the pawn. The isolated d5 pawn is the price Black pays in the Tarrasch proper, and your whole move order exists to avoid paying it. Then ...Bb4+ checks their coordination before you castle: the break frees your pieces first and asks questions second.',
        'Cuando la ruptura llega, el caballo recaptura en d5, nunca el peón. El peón aislado en d5 es el precio que las negras pagan en la Tarrasch propiamente dicha, y todo tu orden de jugadas existe para no pagarlo. Luego ...Ab4+ revisa su coordinación antes de enrocar: la ruptura libera primero tus piezas y pregunta después.',
      ),
      arrows: [...arrows('route', 'f8b4')],
      marks: [...marks('key', 'd5')],
    },
    {
      kind: 'concept',
      fen: TART_TABITA,
      before: TART_TABITA_LAST,
      text: l(
        'Your Tartakower tabiya: ...h6 asked the bishop, ...b6 opened the diagonal, ...Bb7 guards the centre from behind its pawns. Now your bishop waits for ...c5 or ...dxc4 to dismantle the centre. If you expand ...c5 and your opponent answers dxc5, you are left choosing between hanging pawns on c5/d5 and provoking ...dxc4 to reach an isolated d5 pawn instead. Name the choice before you push.',
        'Tu tabiya Tartakower: ...h6 preguntó al alfil, ...b6 abrió la diagonal, ...Ab7 guarda el centro tras sus peones. Ahora tu alfil espera a que ...c5 o ...dxc4 desarme el centro. Si te expandes ...c5 y tu rival responde dxc5, te quedas eligiendo entre peones colgantes en c5/d5 o provocar ...dxc4 para llegar a un peón aislado en d5. Nombra la elección antes de avanzar.',
      ),
      arrows: [...arrows('plan', 'c6c5 d5c4'), ...arrows('route', 'c8b7')],
      marks: [...marks('key', 'c5'), ...marks('key', 'd5'), ...marks('weak', 'd4')],
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'guided',
      line: TART,
      notes: TART_NOTES,
      theirNotes: TART_THEIR_NOTES,
      text: l('Build the Tartakower by hand: develop everything first, then ...h6, ...b6, ...Bb7.', 'Construye la Tartakower con tus manos: desarrolla todo primero, luego ...h6, ...b6, ...Ab7.'),
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'recall',
      line: TART,
      notes: TART_NOTES,
      theirNotes: TART_THEIR_NOTES,
      text: l('The Tartakower from memory. ...Be7 and ...O-O before ...b6 — order is everything here.', 'La Tartakower de memoria. ...Ae7 y ...O-O antes de ...b6: el orden lo es todo aquí.'),
    },
    {
      kind: 'quiz',
      fen: TART_TABITA,
      before: TART_TABITA_LAST,
      text: l('Why do you capture c4 before ...c5 in the Vienna, but expand ...c5 only after the fianchetto here?', '¿Por qué capturas c4 antes de ...c5 en la Viena, pero te expandes ...c5 solo tras el fianchetto aquí?'),
      options: [
        l('Capture first avoids an isolated d5 pawn; expand ...c5 after ...Bb7', 'Capturar primero evita un peón aislado en d5; expándete ...c5 tras ...Ab7'),
        l('Both orders are identical — the capture square never matters in the QGD', 'Ambos órdenes son idénticos: la casilla de captura nunca importa en el Gambito de Dama'),
        l('...dxc4 first only works when your opponent has already castled kingside', '...dxc4 primero solo funciona cuando tu rival ya enrocó corto'),
      ],
      answer: 0,
      why: l(
        'Timing is the whole system. In the Vienna, dxc4 before ...c5 prevents the isolated d5 pawn and buys the b5 expansion. In the Tartakower you finish development and castle first, so ...c5 lands with your bishops ready to profit from the opening centre.',
        'El momento es todo el sistema. En la Viena, dxc4 antes de ...c5 evita el peón aislado en d5 y compra la expansión b5. En la Tartakower terminas primero el desarrollo y el enroque, de modo que ...c5 llega con tus alfiles listos para aprovechar el centro abierto.',
      ),
      arrows: arrows('plan', 'c6c5 d5c4'),
      marks: [...marks('key', 'c5'), ...marks('weak', 'd4')],
    },
  ],
}

const QUEENS_GAMBIT_DECLINED_TRAPS: Lesson = {
  id: 'queens-gambit-declined-traps',
  category: 'systems',
  system: 'queens-gambit-declined',
  level: 3,
  side: 'b',
  title: l('Traps you fall into: early ...Bf5 and premature ...Bb7', 'Trampas en las que caes: ...Af5 temprano y ...Ab7 prematuro'),
  intro: l(
    'These two gifts are yours to refuse. One bishop rush loses a pawn on b7 and d5; the other shuts your own bishop out before the centre opens. Learn the punishments now, so you never pay them.',
    'Estos dos regalos son tuyos para rechazarlos. Una prisa de alfil pierde un peón en b7 y d5; la otra deja fuera a tu propio alfil antes de que se abra el centro. Aprende los castigos ahora para no pagarlos nunca.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: TRAP1_PUNISHED,
      before: TRAP1_PUNISHED_LAST,
      text: l(
        'You rushed ...Bf5 too early, before ...c6. After Bxf6 your opponent lands Qb3, hitting b7 down the open b file and d5 through the emptied c4 square — you cannot defend both. The moral is simple: play ...c6 first, every time.',
        'Apresuraste ...Af5 demasiado pronto, antes de ...c6. Tras Axf6 tu rival llega con Db3, golpeando b7 por la columna b abierta y d5 a través de la casilla vacía c4: no puedes defender ambas. La moraleja es simple: juega ...c6 primero, siempre.',
      ),
      arrows: [...arrows('threat', 'b3b7 b3d5'), ...arrows('route', 'g5f6')],
      marks: [...marks('weak', 'b7'), ...marks('weak', 'd5')],
    },
    {
      kind: 'puzzle',
      fen: TRAP1_BEFORE,
      before: TRAP1_BEFORE_LAST,
      text: l('It is your move instead of the fatal ...Bf5. Choose the safe antidote and meet Qc2 calmly.', 'Es tu turno en vez del fatal ...Af5. Elige el antídoto seguro y responde a Dc2 con calma.'),
      moves: uci(TRAP1_BEFORE, 'c6 Qc2 Bd6'),
      why: l(
        '...c6 first! Your pawn now supports d5, so ...Bf5 ideas can wait. After Qc2 — the anti-...Bf5 weapon — ...Bd6 centralises your bishop and keeps the Carlsbad solid. Refusing the rush is the whole trap avoided.',
        '¡...c6 primero! Tu peón ahora apoya d5, así que las ideas de ...Af5 pueden esperar. Tras Dc2 —el arma anti-...Af5— ...Ad6 centraliza tu alfil y mantiene sólida la Carlsbad. Rechazar la prisa es toda la trampa evitada.',
      ),
      arrows: [...arrows('plan', 'c7c6'), ...arrows('route', 'e7d6')],
      marks: [...marks('key', 'd5'), ...marks('key', 'c6')],
    },
    {
      kind: 'concept',
      fen: TRAP2_E4,
      before: TRAP2_E4_LAST,
      text: l(
        'You rushed ...b6 and ...Bb7 before ...Be7 and castling, and your opponent answers e4! at once. The centre opens against f7 while your b7 bishop stares at its own pawn chain — shut out of the a2-g8 diagonal you fianchettoed for. Develop the kingside first.',
        'Apresuraste ...b6 y ...Ab7 antes de ...Ae7 y el enroque, y tu rival responde e4! de inmediato. El centro se abre contra f7 mientras tu alfil de b7 mira su propia cadena de peones: fuera de la diagonal a2-g8 para la que fianchettaste. Desarrolla primero el flanco de rey.',
      ),
      arrows: [...arrows('threat', 'e4d5 e4f5'), ...arrows('route', 'b7g8')],
      marks: [...marks('weak', 'f7'), ...marks('weak', 'b7')],
    },
    {
      kind: 'concept',
      fen: TRAP2_FINAL,
      before: TRAP2_FINAL_LAST,
      text: l(
        'The punishment runs to 12...Qxe5 and your position is already gone wrong: king dragged to f8, pawns scattered, and your b7 bishop still watching nothing. The sequence to memorise is the warning — e4, Ne5, Qg4, Bc4 — all because you fianchettoed before developing.',
        'El castigo llega hasta 12...Dxe5 y tu posición ya se torció: rey arrastrado a f8, peones dispersos y tu alfil de b7 aún sin mirar nada. La secuencia para memorizar es la advertencia: e4, Ce5, Dg4, Ac4, todo porque fianchettaste antes de desarrollar.',
      ),
      arrows: [...arrows('threat', 'd4e5 g4g7'), ...arrows('plan', 'c6c5')],
      marks: [...marks('weak', 'e5'), ...marks('weak', 'f8'), ...marks('weak', 'g7')],
    },
    {
      kind: 'puzzle',
      fen: TRAP2_BEFORE,
      before: TRAP2_BEFORE_LAST,
      text: l('It is your move instead of the rushed ...Bb7. Develop the kingside first and castle next.', 'Es tu turno en vez del apresurado ...Ab7. Desarrolla primero el flanco de rey y enroca después.'),
      moves: uci(TRAP2_BEFORE, 'Be7 cxd5 exd5'),
      why: l(
        '...Be7 first! Your kingside bishop develops, castling comes next, and only then does ...b6/...Bb7 mean anything. After cxd5 exd5 your centre recaptures cleanly and no e4! ambush can drag your king to f8.',
        '¡...Ae7 primero! Tu alfil de rey se desarrolla, el enroque viene después, y solo entonces ...b6/...Ab7 significan algo. Tras cxd5 exd5 tu centro recaptura limpio y ninguna emboscada e4! puede arrastrar a tu rey a f8.',
      ),
      arrows: [...arrows('route', 'f8e7'), ...arrows('plan', 'e6d5')],
      marks: [...marks('key', 'd5'), ...marks('key', 'e7')],
    },
    {
      kind: 'quiz',
      fen: TRAP1_BEFORE,
      before: TRAP1_BEFORE_LAST,
      text: l('Before either ...Bf5 or ...Bb7, what comes first in your QGD development?', 'Antes de ...Af5 o de ...Ab7, ¿qué va primero en tu desarrollo del Gambito de Dama?'),
      options: [
        l('...c6 first in the Exchange; ...Be7/O-O before ...b6 in the Tartakower', '...c6 primero en el Cambio; ...Ae7/O-O antes de ...b6 en la Tartakower'),
        l('...Bf5 at once, because Qc2 is never really played against you these days', '...Af5 de inmediato, porque Dc2 nunca se juega realmente contra ti hoy en día'),
        l('...Bb7 at once, because the long diagonal defends itself with no support', '...Ab7 de inmediato, porque la diagonal larga se defiende sola sin apoyo'),
      ],
      answer: 0,
      why: l(
        'Both traps are the same mistake in different clothes: a bishop rush before its support exists. ...c6 supports d5 before ...Bf5; ...Be7 and castling support ...b6/...Bb7. Develop first, rush never.',
        'Ambas trampas son el mismo error con ropa distinta: la prisa de un alfil antes de que exista su apoyo. ...c6 apoya d5 antes de ...Af5; ...Ae7 y el enroque apoyan ...b6/...Ab7. Desarrolla primero, no apresures nunca.',
      ),
      arrows: [...arrows('plan', 'c7c6 f8e7'), ...arrows('route', 'e8g8')],
      marks: [...marks('key', 'd5'), ...marks('key', 'e7')],
    },
  ],
}

export const QUEENS_GAMBIT_DECLINED: Lesson[] = [
  QUEENS_GAMBIT_DECLINED_SETUP,
  QUEENS_GAMBIT_DECLINED_PLANS,
  QUEENS_GAMBIT_DECLINED_TRAPS,
]
