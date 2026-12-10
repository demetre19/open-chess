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
const VIENNA_TABITA = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 dxc4 e3 b5 Bxf6 Qxf6 Nf3 Bb7 Bd3 Be7')
const VIENNA_TABITA_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 dxc4 e3 b5 Bxf6 Qxf6 Nf3 Bb7 Bd3 Be7')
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

const EXCH_MIN = 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Rab1 a5 a3 Bd6 b4 c5 dxc5 Bxc5'
const EXCH_MIN_NOTES = {
  ...EXCH_NOTES,
  19: l('Meet Rab1 with ...a5. You gain queenside space and prepare to answer b4 with ...b5 counterplay.', 'Responde a Tab1 con ...a5. Ganas espacio en el flanco de dama y preparas responder a b4 con contrajuego ...b5.'),
  21: l('Support your coming ...c5 break with ...Bd6. Your bishop now eyes the centre from d6.', 'Apoya tu próxima ruptura ...c5 con ...Ad6. Tu alfil ahora mira el centro desde d6.'),
  23: l('Strike with ...c5 the moment b4 arrives. You hit d4 at the peak of your opponent’s minority rush.', 'Golpea con ...c5 en el momento en que llega b4. Presionas d4 en el punto máximo de la prisa minoritaria rival.'),
  25: l('Recapture ...Bxc5. Your bishop lands in the centre after trading the c5 pawn your opponent just took.', 'Recaptura ...Axc5. Tu alfil aterriza en el centro tras cambiar el peón de c5 que tu rival acaba de tomar.'),
}
const EXCH_MIN_THEIR_NOTES = {
  ...EXCH_THEIR_NOTES,
  18: l('Your opponent starts the minority attack: Rab1 protects b4 so the pawns can roll.', 'Tu rival inicia el ataque de minorías: Tab1 protege b4 para que los peones avancen.'),
  20: l('Your opponent plays a3, preparing b4 without hanging the pawn first.', 'Tu rival juega a3 y prepara b4 sin colgar primero el peón.'),
  22: l('Your opponent pushes b4, ready to open the c file against your c6 pawn with b5.', 'Tu rival avanza b4, listo para abrir la columna c contra tu peón de c6 con b5.'),
  24: l('Your opponent takes on c5. That capture opens lines — exactly the counterpressure you wanted.', 'Tu rival toma en c5. Esa captura abre líneas: exactamente la contrapresión que buscabas.'),
}

const VIENNA = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 dxc4 e3 b5 Bxf6 Qxf6 Nf3 Bb7 Bd3 Be7'
const VIENNA_NOTES = {
  1: l('Claim d5. In the Vienna you will exchange it soon — on your timing, not theirs.', 'Reclama d5. En la Viena lo cambiarás pronto, en tu momento, no en el suyo.'),
  3: l('Play ...e6, opening the f8 bishop and keeping d5 solid for now.', 'Juega ...e6, liberando el alfil de f8 y manteniendo d5 firme por ahora.'),
  5: l('Develop ...Nf6. You wait for Bg5 before deciding how to exchange on c4 and d5.', 'Desarrolla ...Cf6. Esperas Ag5 antes de decidir cómo cambiar en c4 y d5.'),
  7: l('Take on c4 now, before ...c5. Capturing first avoids an isolated d5 pawn and wins queenside space.', 'Toma en c4 ahora, antes de ...c5. Capturar primero evita un peón aislado en d5 y gana espacio en el flanco de dama.'),
  9: l('Expand with ...b5. Your queenside majority and open lines are the whole point of dxc4 first.', 'Expándete con ...b5. Tu mayoría en el flanco de dama y las líneas abiertas son todo el sentido de dxc4 primero.'),
  11: l('Recapture ...Qxf6. Your queen happily takes the bishop after Bg5 is traded.', 'Recaptura ...Dxf6. Tu dama toma feliz el alfil tras el cambio en g5.'),
  13: l('Fianchetto with ...Bb7 once b5 is played. Your bishop guards the long diagonal from behind its pawns.', 'Fianchetta con ...Ab7 una vez jugado b5. Tu alfil guarda la diagonal larga tras sus peones.'),
  15: l('Develop ...Be7 and finish your kingside. You cannot castle while the f8 bishop still sits at home.', 'Desarrolla ...Ae7 y completa tu flanco de rey. No puedes enrocar mientras el alfil de f8 siga en casa.'),
}
const VIENNA_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers c4 to pull your centre apart.', 'Tu rival reclama d4 y ofrece c4 para desarmar tu centro.'),
  2: l('Your opponent fixes your d5 pawn with c4, inviting a capture before ...c5.', 'Tu rival fija tu peón de d5 con c4 e invita a una captura antes de ...c5.'),
  4: l('Your opponent develops Nc3, pressing d5 and preparing to grab the centre with e-pawns.', 'Tu rival desarrolla Cc3, presionando d5 y preparando tomar el centro con peones e.'),
  6: l('Your opponent pins your knight with Bg5, hoping ...dxc4 never comes cleanly.', 'Tu rival clava tu caballo con Ag5, esperando que ...dxc4 nunca llegue limpio.'),
  8: l('Your opponent plays e3, conceding you the queenside space after dxc4.', 'Tu rival juega e3 y te concede el espacio del flanco de dama tras dxc4.'),
  10: l('Your opponent trades bishops with Bxf6, opening your queen’s route to f6.', 'Tu rival cambia alfiles con Axf6 y abre el camino de tu dama a f6.'),
  12: l('Your opponent develops Nf3, ready to castle and support d4 again.', 'Tu rival desarrolla Cf3, listo para enrocar y apoyar d4 otra vez.'),
  14: l('Your opponent develops Bd3, aiming at your kingside while your bishop settles on b7.', 'Tu rival desarrolla Ad3, apuntando a tu flanco de rey mientras tu alfil se instala en b7.'),
}

const SEMI = 'd4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 g3 cxd4 Nxd5 exd5 Bg2 Bb4+ Bd2 Bxd2+ Nxd2 Nc6'
const SEMI_NOTES = {
  1: l('Claim d5. The Semi-Tarrasch improves on the Tarrasch because you recapture that pawn with a knight, never leaving an isolated pawn.', 'Reclama d5. La Semi-Tarrasch mejora la Tarrasch porque recapturas ese peón con un caballo, sin dejar nunca un peón aislado.'),
  3: l('Play ...e6, opening the f8 bishop while keeping your structure flexible.', 'Juega ...e6, liberando el alfil de f8 y manteniendo tu estructura flexible.'),
  5: l('Develop ...Nf6 before striking. Your knight is the piece that recaptures on d5 later.', 'Desarrolla ...Cf6 antes de golpear. Tu caballo es la pieza que recapturará en d5 después.'),
  7: l('Strike with ...c5, the Semi-Tarrasch break. You hit c4 and d4 before your opponent consolidates.', 'Golpea con ...c5, la ruptura Semi-Tarrasch. Presionas c4 y d4 antes de que tu rival se consolide.'),
  9: l('Recapture ...Nxd5 with the knight. No isolated pawn — the improved Tarrasch idea in one move.', 'Recaptura ...Cxd5 con el caballo. Sin peón aislado: la idea de la Tarrasch mejorada en una jugada.'),
  11: l('Take ...cxd4 and open the centre on your terms. Your pawns now point at d5 and the queenside.', 'Toma ...cxd4 y abre el centro en tus condiciones. Tus peones ahora apuntan a d5 y al flanco de dama.'),
  13: l('Recapture ...exd5. Your centre pawn restores the d5 wedge every Semi-Tarrasch plan stands on.', 'Recaptura ...exd5. Tu peón central restablece la cuña de d5 sobre la que se apoya todo plan Semi-Tarrasch.'),
  15: l('Play ...Bb4+ with check. You force Bd2 and trade your way into a healthier structure.', 'Juega ...Ab4+. Fuerzas Ad2 y cambias para llegar a una estructura más sana.'),
  17: l('Trade ...Bxd2+. Your dark bishops come off and your knights keep the outposts.', 'Cambia ...Axd2+. Salen tus alfiles de casillas oscuras y tus caballos conservan los puestos avanzados.'),
  19: l('Complete development with ...Nc6, pressuring d4 and ready to expand ...b5 or break ...d4.', 'Completa tu desarrollo con ...Cc6, presionando d4 y listo para expandirte ...b5 o romper ...d4.'),
}
const SEMI_THEIR_NOTES = {
  0: l('Your opponent claims d4 and offers c4 to drag your centre off d5.', 'Tu rival reclama d4 y ofrece c4 para arrastrar tu centro fuera de d5.'),
  2: l('Your opponent advances c4, inviting your ...c5 break before the centre settles.', 'Tu rival avanza c4 e invita a tu ruptura ...c5 antes de que el centro se asiente.'),
  4: l('Your opponent develops Nc3, guarding d5 and the coming exchange.', 'Tu rival desarrolla Cc3, guardando d5 y el próximo cambio.'),
  6: l('Your opponent develops Nf3 instead of Bg5 — no pin, so your ...c5 comes free.', 'Tu rival desarrolla Cf3 en vez de Ag5: sin clavada, tu ...c5 llega gratis.'),
  8: l('Your opponent takes cxd5, handing your knight the d5 square.', 'Tu rival toma cxd5 y entrega la casilla d5 a tu caballo.'),
  10: l('Your opponent fianchettos with g3, eyeing your d5 wedge from afar.', 'Tu rival fianchetta con g3 y mira tu cuña de d5 desde lejos.'),
  12: l('Your opponent recaptures Nxd5. You answer by restoring the pawn chain.', 'Tu rival recaptura Cxd5. Respondes restableciendo la cadena de peones.'),
  14: l('Your opponent develops Bg2 behind the fianchetto, still under pressure on d4.', 'Tu rival desarrolla Ag2 tras el fianchetto, aún bajo presión en d4.'),
  16: l('Your opponent blocks the check with Bd2, offering the bishop trade you want.', 'Tu rival bloquea el jaque con Ad2 y ofrece el cambio de alfiles que deseas.'),
  18: l('Your opponent recaptures Nxd2, finishing development but surrendering the bishop pair battle.', 'Tu rival recaptura Cxd2, completando su desarrollo pero cediendo la batalla de la pareja de alfiles.'),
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
        'After cxd5 exd5 your e pawn and c pawn have vanished into the exchange. You cannot break with pawns you do not have, so you centralise, trade pieces, and wait for dxc5 or b5 to open lines for you.',
        'Tras cxd5 exd5 tus peones de e y c han desaparecido en el cambio. No puedes romper con peones que no tienes, así que centralizas, cambias piezas y esperas a que dxc5 o b5 te abran líneas.',
      ),
      arrows: arrows('plan', 'e8e4 f7f5'),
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
      text: l('Your opponent rolls Rab1, a3 and b4. Follow the modern antidote: ...a5, ...Bd6, then ...c5 at the peak.', 'Tu rival avanza Tab1, a3 y b4. Sigue el antídoto moderno: ...a5, ...Ad6 y luego ...c5 en el punto máximo.'),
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
      text: l('The minority antidote from memory. ...a5 gains space, ...Bd6 supports ...c5 — time it right.', 'El antídoto contra las minorías de memoria. ...a5 gana espacio, ...Ad6 apoya ...c5: busca el momento justo.'),
    },
    {
      kind: 'quiz',
      fen: BLACKBURNE_QUIZ,
      before: BLACKBURNE_QUIZ_LAST,
      text: l('Your opponent chose Bf4 instead of Bg5. What changes for your ...c5 break?', 'Tu rival eligió Af4 en vez de Ag5. ¿Qué cambia para tu ruptura ...c5?'),
      options: [
        l('...c5 is suddenly free — nothing pins or pressures from g5, so you play it now', '...c5 de pronto es libre: nada clava ni presiona desde g5, así que la juegas ahora'),
        l('...c5 stays impossible until your opponent plays e4 first', '...c5 sigue siendo imposible hasta que tu rival juegue e4 primero'),
        l('...c5 loses a piece because Bf4 covers the c7 square', '...c5 pierde una pieza porque Af4 cubre la casilla c7'),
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
        'Your Exchange recipe is patience with one sting: centralise everything, trade when offered, and answer b4-b5 with ...a5, ...Bd6 and ...c5. Never waste a tempo on ...f5 before your pieces are out — and never reach for ...Bf5 before ...c6. You will see why in the traps lesson.',
        'Tu receta del Cambio es paciencia con un aguijón: centraliza todo, cambia cuando te lo ofrezcan y responde a b4-b5 con ...a5, ...Ad6 y ...c5. Nunca pierdas un tiempo con ...f5 antes de sacar tus piezas, y nunca busques ...Af5 antes de ...c6. Verás por qué en la lección de trampas.',
      ),
      arrows: [...arrows('plan', 'b7b5 c7c5'), ...arrows('route', 'f8d6')],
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
        'This is the quiet Vienna: you took dxc4 before ...c5, then grabbed space with ...b5. Your opponent’s e3 concedes the queenside, your f8 bishop is still home — so you cannot castle yet. Develop ...Be7 first, castle second.',
        'Esta es la Viena tranquila: tomaste dxc4 antes de ...c5 y luego ganaste espacio con ...b5. El e3 rival concede el flanco de dama y tu alfil de f8 sigue en casa: aún no puedes enrocar. Desarrolla ...Ae7 primero, enroca después.',
      ),
      arrows: arrows('plan', 'b5b6 c8b7'),
      marks: [...marks('key', 'b5'), ...marks('key', 'b7')],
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
      text: l('Play the Vienna order by hand: ...dxc4 before ...c5, then ...b5 space.', 'Juega el orden de la Viena con tus manos: ...dxc4 antes de ...c5, luego espacio ...b5.'),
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
      text: l('The Vienna from memory. Capture first, expand second, develop ...Be7 before castling.', 'La Viena de memoria. Captura primero, expándete después, desarrolla ...Ae7 antes de enrocar.'),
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
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'guided',
      line: SEMI,
      notes: SEMI_NOTES,
      theirNotes: SEMI_THEIR_NOTES,
      text: l('Play the Semi-Tarrasch break tabiya: ...c5 at once, recapture with the knight, then ...Bb4+.', 'Juega la tabiya de ruptura Semi-Tarrasch: ...c5 de inmediato, recaptura con el caballo y luego ...Ab4+.'),
    },
    {
      kind: 'walk',
      fen: START,
      before: START_LAST,
      side: 'b',
      mode: 'recall',
      line: SEMI,
      notes: SEMI_NOTES,
      theirNotes: SEMI_THEIR_NOTES,
      text: l('The ...c5 break chapter from memory. Knight recaptures d5, never an isolated pawn.', 'El capítulo de la ruptura ...c5 de memoria. El caballo recaptura en d5, nunca un peón aislado.'),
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
        l('Capturing first avoids an isolated d5 pawn and wins queenside space; after ...Bb7 your ...c5 dismantles a centre your bishops already watch', 'Capturar primero evita un peón aislado en d5 y gana espacio en el flanco de dama; tras ...Ab7 tu ...c5 desarma un centro que tus alfiles ya vigilan'),
        l('Both orders are identical — the capture square never matters in the QGD', 'Ambos órdenes son idénticos: la casilla de captura nunca importa en el Gambito de Dama'),
        l('...dxc4 first is only correct when your opponent has already castled kingside', '...dxc4 primero solo es correcto cuando tu rival ya enrocó corto'),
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
        l('...c6 in the Exchange and ...Be7/...O-O in the Tartakower — support d5 and develop the kingside before rushing a bishop', '...c6 en el Cambio y ...Ae7/...O-O en la Tartakower: apoya d5 y desarrolla el flanco de rey antes de apresurar un alfil'),
        l('...Bf5 at once, because Qc2 is never played against you', '...Af5 de inmediato, porque Dc2 nunca se juega contra ti'),
        l('...Bb7 at once, because the long diagonal defends itself', '...Ab7 de inmediato, porque la diagonal larga se defiende sola'),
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
