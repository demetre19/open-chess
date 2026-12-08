import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Queen's Gambit" opening guide, Remote Chess Academy
// "Crash Course in the Queen's Gambit", Rozman "How to Win at Chess" (structures),
// Silman "Reassess Your Chess" (Carlsbad and the minority attack). All text is original.

const GAMBIT = after('d4 d5 c4')
const GAMBIT_LAST = lastMoveOf('d4 d5 c4')
const SETUP = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3')
const SETUP_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3')
const CENTER = after('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 O-O e4')
const CENTER_LAST = lastMoveOf('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 O-O e4')
const WAITING = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 dxc4')
const WAITING_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 dxc4')
const TARRASCH = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5')
const TARRASCH_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5')
const CARLSBAD = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O')
const CARLSBAD_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O')
const MINORITY = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6')
const MINORITY_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6')
const BLACK_E4 = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6 b4 Ne4')
const BLACK_E4_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6 a4 Ng6 b4 Ne4')
const IQP = after('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 e3 Nc6 cxd5 Nxd5 Bc4 cxd4 exd4 Be7 O-O O-O')
const IQP_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 e3 Nc6 cxd5 Nxd5 Bc4 cxd4 exd4 Be7 O-O O-O')
const E5_BREAK = after('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 a6 e4 b5 Bd3 Bb7 O-O Nbd7')
const E5_BREAK_LAST = lastMoveOf('d4 d5 c4 dxc4 e3 e6 Bxc4 Nf6 Nc3 Be7 Nf3 a6 e4 b5 Bd3 Bb7 O-O Nbd7')
const ELEPHANT_SETUP = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5')
const ELEPHANT_SETUP_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5')
const ELEPHANT_BLUNDER = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5')
const ELEPHANT_BLUNDER_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5')
const CAMBRIDGE = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5')
const CAMBRIDGE_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5')
const QGA_C6 = after('d4 d5 c4 dxc4 e3 b5 a4 c6')
const QGA_C6_LAST = lastMoveOf('d4 d5 c4 dxc4 e3 b5 a4 c6')
const ZIGZAG = after('d4 d5 c4 dxc4 e3 Nf6 Bxc4 Nc6 Nf3 Bg4')
const ZIGZAG_LAST = lastMoveOf('d4 d5 c4 dxc4 e3 Nf6 Bxc4 Nc6 Nf3 Bg4')

export const QUEENS_GAMBIT_INFO: SystemInfo = {
  id: 'queens-gambit',
  side: 'w',
  family: 'white-d4',
  name: { en: "Queen's Gambit", es: 'Gambito de Dama' },
  tagline: {
    en: 'Win the centre, then squeeze with Carlsbad plans',
    es: 'Gana el centro y luego ahoga con los planes de Carlsbad',
  },
}

const HOME = after('')
const HOME_LAST = lastMoveOf('')
const QG_MAIN_LINE = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 c6 O-O'
const QG_TARGET = after(QG_MAIN_LINE)
const QG_TARGET_LAST = lastMoveOf(QG_MAIN_LINE)
const QG_QGA_LINE = 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 Be7 Nc3 O-O O-O'
const QG_SLAV_LINE = 'd4 d5 c4 c6 Nc3 Nf6 cxd5 cxd5 Bg5 Nc6 e3 e6 Bd3 Be7 Nf3 O-O O-O'
const QG_TARRASCH_LINE = 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O'
const QG_NF6_LINE = 'd4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Bd3 c6 O-O'
const QG_CARLSBAD_LINE = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 c6 cxd5 exd5 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O'
const QG_WAIT_WALK = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 dxc4'
const QG_ELEPHANT_WALK = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5'
const QG_GREEDY = after('d4 d5 c4 dxc4 e3 b5')
const QG_GREEDY_LAST = lastMoveOf('d4 d5 c4 dxc4 e3 b5')
const QG_MINORITY_A4 = after('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6')
const QG_MINORITY_A4_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nf3 O-O O-O Re8 Qc2 Nf8 Rab1 a6')
const QG_ELEPHANT_CHECK = after('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8')
const QG_ELEPHANT_CHECK_LAST = lastMoveOf('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8')

const QG_MAIN_NOTES = {
  0: l('d4 takes a central square before asking Black the gambit question.', 'd4 toma una casilla central antes de plantear la pregunta del gambito.'),
  2: l('c4 attacks d5 from the flank. It is pressure, not a pawn you expect to lose.', 'c4 ataca d5 desde el flanco. Es presión, no un peón que esperas perder.'),
  4: l('The queen’s knight adds a second attacker to d5 and guards e4.', 'El caballo de dama añade un segundo atacante a d5 y protege e4.'),
  6: l('The bishop leaves before e3 closes its diagonal, and it pins the f6 knight.', 'El alfil sale antes de que e3 cierre su diagonal, y clava al caballo f6.'),
  8: l('e3 supports the centre and opens the light-squared bishop.', 'e3 sostiene el centro y abre al alfil de casillas blancas.'),
  10: l('Nf3 develops naturally and keeps both central breaks under control.', 'Cf3 desarrolla naturalmente y controla ambas rupturas centrales.'),
  12: l('The bishop chooses d3: active, centralised, and ready to recover on c4 if needed.', 'El alfil elige d3: activo, centralizado y listo para recuperar en c4 si hace falta.'),
  14: l('Castle before opening anything. The centre is strong only when your king is safe.', 'Enroca antes de abrir nada. El centro es fuerte solo cuando tu rey está seguro.'),
}
const QG_QGA_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: l('Not automatic Nc3: recovering the loan comes first, so e3 opens the bishop for immediate Bxc4.', 'No el automático Cc3: recuperar el préstamo va primero, así que e3 abre el alfil para Axc4 inmediato.'),
  6: l('Take back at once. Never chase the pawn while ignoring development.', 'Recupera enseguida. Nunca persigas el peón olvidando el desarrollo.'),
  8: l('Nf3 controls e5 and develops before the central expansion.', 'Cf3 controla e5 y desarrolla antes de la expansión central.'),
  10: l('The knight supports e4, the pawn break that turns space into pressure.', 'El caballo apoya e4, la ruptura que convierte espacio en presión.'),
  12: l('Castle, then use the half-open files instead of forcing the issue.', 'Enroca y luego usa las columnas semiabiertas en vez de forzar.'),
}
const QG_SLAV_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: QG_MAIN_NOTES[4],
  6: l('Not automatic Bg5: against …c6 the exchange is cleaner, so cxd5 makes Black declare a static centre.', 'No el automático Ag5: contra …c6 el cambio es más limpio, así que cxd5 obliga a las negras a declarar un centro estático.'),
  8: l('Develop outside the coming e3 chain and eye the kingside.', 'Desarrolla fuera de la futura cadena e3 y mira al flanco de rey.'),
  10: l('e3 builds the solid base behind d4.', 'e3 construye la base sólida detrás de d4.'),
  12: l('The bishop belongs on d3, watching h7 and the centre.', 'El alfil pertenece a d3, vigilando h7 y el centro.'),
  14: l('Nf3 completes development without blocking the c-file.', 'Cf3 completa el desarrollo sin bloquear la columna c.'),
  16: l('Castle, then use the Carlsbad pawn map to choose a side.', 'Enroca y luego usa el mapa de peones Carlsbad para elegir un flanco.'),
}
const QG_TARRASCH_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: QG_MAIN_NOTES[4],
  6: l('Not quiet development: …c5 attacks d4 now, so cxd5 fixes an isolated-pawn target before pieces move.', 'No desarrollo tranquilo: …c5 ataca d4 ahora, así que cxd5 fija un peón aislado como objetivo antes de mover piezas.'),
  8: l('Nf3 guards d4 and prevents the centre from becoming a free lunch.', 'Cf3 protege d4 y evita que el centro sea un regalo.'),
  10: l('Fianchetto only after the centre is fixed: the bishop will watch d5.', 'Fianchetta solo cuando el centro está fijo: el alfil vigilará d5.'),
  12: l('The bishop completes the pressure system against the isolated pawn.', 'El alfil completa el sistema de presión contra el peón aislado.'),
  14: l('Castle, then attack the d5 pawn with pieces rather than pawn moves.', 'Enroca y luego ataca el peón d5 con piezas, no con peones.'),
}
const QG_NF6_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: l('Not automatic Nc3: without …d5 there is nothing to attack, so Nf3 develops and waits for the transposition.', 'No el automático Cc3: sin …d5 no hay nada que atacar, así que Cf3 desarrolla y espera la transposición.'),
  6: QG_MAIN_NOTES[4],
  8: QG_MAIN_NOTES[6],
  10: QG_MAIN_NOTES[8],
  12: QG_MAIN_NOTES[12],
  14: QG_MAIN_NOTES[14],
}
const QG_WAIT_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: QG_MAIN_NOTES[4],
  6: QG_MAIN_NOTES[6],
  8: QG_MAIN_NOTES[8],
  10: QG_MAIN_NOTES[10],
  12: QG_MAIN_NOTES[12],
}
const QG_CARLSBAD_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: QG_MAIN_NOTES[4],
  6: QG_MAIN_NOTES[6],
  8: l('Not routine development: …c6 has fixed d5, so cxd5 now creates the Carlsbad pawn map.', 'No desarrollo rutinario: …c6 ha fijado d5, así que cxd5 crea ahora el mapa de peones Carlsbad.'),
  10: l('e3 supports d4 and opens the bishop before the slow minority plan.', 'e3 sostiene d4 y abre al alfil antes del lento plan de minoría.'),
  12: l('Bd3 points at the kingside while the queenside pawns prepare their march.', 'Ad3 apunta al flanco de rey mientras los peones de dama preparan su marcha.'),
  14: l('Nf3 controls e5 and keeps Black’s freeing break difficult.', 'Cf3 controla e5 y dificulta la ruptura liberadora negra.'),
  16: l('Castle first; the minority attack needs safe king and connected rooks.', 'Enroca primero: el ataque de minoría necesita rey seguro y torres conectadas.'),
}
const QG_ELEPHANT_NOTES = {
  0: QG_MAIN_NOTES[0],
  2: QG_MAIN_NOTES[2],
  4: QG_MAIN_NOTES[4],
  6: QG_MAIN_NOTES[6],
  8: l('Not automatic e3: the exchange tests the pin first — but remember, the f6 pin can be a mirage.', 'No el automático e3: el cambio prueba primero la clavada, pero recuerda que la clavada en f6 puede ser un espejismo.'),
}
const QG_MAIN_THEIRS = {
  1: l('Black claims the centre and accepts a target on d5; c4 immediately uses that pawn as your leverage point.', 'Las negras toman el centro y aceptan un objetivo en d5; c4 usa enseguida ese peón como tu punto de apoyo.'),
  3: l('Black reinforces d5 and opens the f8-bishop; the c8-bishop is locked inside, while Nc3 adds more pressure.', 'Las negras refuerzan d5 y abren el alfil f8; el alfil c8 queda encerrado, mientras Cc3 añade más presión.'),
  5: l('Black develops, controls e4 and prepares castling; it does not solve c8, so Bg5 pins the defender before e3.', 'Las negras desarrollan, controlan e4 y preparan el enroque; no solucionan c8, así que Ag5 clava al defensor antes de e3.'),
  7: l('Black unpins the knight and prepares castling; the bishop stays passive, while e3 opens your own bishop.', 'Las negras desclavan al caballo y preparan el enroque; el alfil queda pasivo, mientras e3 abre tu propio alfil.'),
  9: l('Black secures the king before striking back; it gives you a tempo, and Nf3 develops while watching central breaks.', 'Las negras ponen seguro al rey antes de golpear; te regalan un tiempo, y Cf3 desarrolla vigilando las rupturas centrales.'),
  11: l('Black completes development and supports central breaks; it keeps c8 shut, while Bd3 finishes your active setup.', 'Las negras completan el desarrollo y apoyan rupturas centrales; mantienen cerrado c8, mientras Ad3 termina tu estructura activa.'),
  13: l('Black reinforces the centre and waits; it is passive, so castling keeps your lead in development.', 'Las negras refuerzan el centro y esperan; es pasivo, así que el enroque conserva tu ventaja de desarrollo.'),
}
const QG_QGA_THEIRS = {
  1: QG_MAIN_THEIRS[1],
  3: l('Black grabs the pawn and hopes you will chase it; the centre disappears, so e3 opens the bishop and reclaims it.', 'Las negras toman el peón y esperan que lo persigas; el centro desaparece, así que e3 abre el alfil y lo recupera.'),
  5: l('Black develops and controls e4 before you expand; it abandons c4’s defence, so Bxc4 restores material with development.', 'Las negras desarrollan y controlan e4 antes de tu expansión; abandonan la defensa de c4, así que Axc4 recupera material desarrollando.'),
  7: l('Black solidifies and frees the f8-bishop; it locks in c8, while Nf3 keeps your development lead.', 'Las negras consolidan y liberan el alfil f8; encierran c8, mientras Cf3 conserva tu ventaja de desarrollo.'),
  9: l('Black prepares castling and stays compact; it concedes the centre, so Nc3 builds toward e4.', 'Las negras preparan el enroque y se mantienen compactas; ceden el centro, así que Cc3 construye hacia e4.'),
  11: l('Black gets safe before counterplay; it allows your central majority, and castling connects your rooks for e4.', 'Las negras se ponen seguras antes del contrajuego; permiten tu mayoría central, y el enroque conecta tus torres para e4.'),
}
const QG_SLAV_THEIRS = {
  1: QG_MAIN_THEIRS[1],
  3: l('Black supports d5 without blocking c8; it costs a tempo and cedes the initiative, so Nc3 keeps development simple.', 'Las negras apoyan d5 sin bloquear c8; cuesta un tiempo y ceden la iniciativa, así que Cc3 mantiene simple el desarrollo.'),
  5: l('Black develops and controls e4; it allows the exchange structure, so cxd5 makes Black declare the centre.', 'Las negras desarrollan y controlan e4; permiten la estructura de cambio, así que cxd5 obliga a declarar el centro.'),
  7: l('Black recaptures symmetrically and avoids structural damage; the position becomes static, and Bg5 develops outside your chain.', 'Las negras recapturan simétricamente y evitan daño estructural; la posición se vuelve estática, y Ag5 desarrolla fuera de tu cadena.'),
  9: l('Black develops actively and pressures d4; it delays kingside completion, while e3 keeps your centre safe.', 'Las negras desarrollan activamente y presionan d4; retrasan completar el flanco de rey, mientras e3 mantiene seguro tu centro.'),
  11: l('Black solidifies d5 and frees the f8-bishop; c8 still has little scope, so Bd3 takes the active diagonal.', 'Las negras afirman d5 y liberan el alfil f8; c8 sigue con poco alcance, así que Ad3 toma la diagonal activa.'),
  13: l('Black prepares castling without counterplay; the setup is passive, and Nf3 completes your harmonious development.', 'Las negras preparan el enroque sin contrajuego; la estructura es pasiva, y Cf3 completa tu desarrollo armonioso.'),
  15: l('Black reaches safety but accepts a quiet position; castling too connects your rooks for the Carlsbad minority plan.', 'Las negras alcanzan seguridad pero aceptan una posición tranquila; enrocar también conecta tus torres para el plan de minoría Carlsbad.'),
}
const QG_TARRASCH_THEIRS = {
  1: QG_MAIN_THEIRS[1],
  3: QG_MAIN_THEIRS[3],
  5: l('Black challenges your centre immediately for active piece play; it accepts an isolated pawn, so cxd5 fixes that target.', 'Las negras desafían tu centro enseguida por juego activo; aceptan un peón aislado, así que cxd5 fija ese objetivo.'),
  7: l('Black recaptures toward the centre and keeps pieces active; the isolated d5-pawn remains, while Nf3 attacks and defends.', 'Las negras recapturan hacia el centro y mantienen piezas activas; el peón aislado d5 permanece, mientras Cf3 ataca y defiende.'),
  9: l('Black develops and defends d5; it ties pieces to the pawn, so g3 prepares long-diagonal pressure.', 'Las negras desarrollan y defienden d5; atan piezas al peón, así que g3 prepara presión de gran diagonal.'),
  11: l('Black develops and protects d5 again; it uses time on defence, while Bg2 adds another attacker.', 'Las negras desarrollan y protegen otra vez d5; usan tiempo en defensa, mientras Ag2 añade otro atacante.'),
  13: l('Black finishes kingside development without solving d5; castling first keeps your pressure safe and permanent.', 'Las negras terminan el desarrollo de rey sin resolver d5; enrocar primero mantiene tu presión segura y permanente.'),
  15: l('Black reaches safety, yet the isolated pawn remains a lifelong target; your pieces already surround it.', 'Las negras alcanzan seguridad, pero el peón aislado sigue siendo un objetivo permanente; tus piezas ya lo rodean.'),
}
const QG_NF6_THEIRS = {
  1: l('Black develops flexibly and delays ...d5; it concedes a central tempo, so c4 claims space immediately.', 'Las negras desarrollan con flexibilidad y retrasan ...d5; ceden un tiempo central, así que c4 reclama espacio enseguida.'),
  3: l('Black keeps a compact centre and opens the bishop; it locks c8 inside, while Nf3 develops without commitment.', 'Las negras mantienen un centro compacto y abren el alfil; encierran c8, mientras Cf3 desarrolla sin compromiso.'),
  5: l('Black finally occupies the centre and transposes to the Queen’s Gambit; the delay costs flexibility, and Nc3 increases the pressure.', 'Las negras por fin ocupan el centro y transponen al Gambito; la demora cuesta flexibilidad, y Cc3 aumenta la presión.'),
  7: l('Black prepares castling with a solid bishop; it stays passive, and Bg5 pins the key defender outside your chain.', 'Las negras preparan el enroque con un alfil sólido; siguen pasivas, y Ag5 clava al defensor clave fuera de tu cadena.'),
  9: l('Black reaches safety before central counterplay; the position stays passive, and e3 opens your bishop while supporting d4.', 'Las negras alcanzan seguridad antes del contrajuego central; la posición sigue pasiva, y e3 abre tu alfil mientras apoya d4.'),
  11: l('Black finishes development but buries c8 behind e6 and d7; Bd3 takes the active square unopposed.', 'Las negras terminan el desarrollo pero entierran c8 tras e6 y d7; Ad3 toma sin oposición la casilla activa.'),
  13: QG_MAIN_THEIRS[13],
}
const QG_CARLSBAD_THEIRS = {
  1: QG_MAIN_THEIRS[1],
  3: QG_MAIN_THEIRS[3],
  5: QG_MAIN_THEIRS[5],
  7: l('Black reinforces d5 before developing; it spends a tempo and telegraphs passivity, so cxd5 creates your Carlsbad map.', 'Las negras refuerzan d5 antes de desarrollar; gastan un tiempo y anuncian pasividad, así que cxd5 crea tu mapa Carlsbad.'),
  9: l('Black recaptures toward the centre and opens c8; the queenside majority becomes fixed, while e3 secures your base.', 'Las negras recapturan hacia el centro y abren c8; la mayoría de dama queda fijada, mientras e3 asegura tu base.'),
  11: l('Black develops solidly and prepares castling; it accepts passivity, so Bd3 points at the kingside.', 'Las negras desarrollan sólidamente y preparan el enroque; aceptan pasividad, así que Ad3 apunta al flanco de rey.'),
  13: l('Black develops the last knight and supports central breaks; it remains passive, while Nf3 controls e5 and finishes development.', 'Las negras desarrollan el último caballo y apoyan rupturas centrales; siguen pasivas, mientras Cf3 controla e5 y termina el desarrollo.'),
  15: l('Black castles into a stable but passive structure; castling yourself connects rooks for the minority attack.', 'Las negras enrocan en una estructura estable pero pasiva; enrocar tú conecta las torres para el ataque de minoría.'),
}
const QG_WAIT_THEIRS = {
  ...QG_MAIN_THEIRS,
  13: l('Black waits for Bd3, then wins a tempo by capturing; it surrenders the centre, so your bishop recaptures actively next.', 'Las negras esperan Ad3 y luego ganan un tiempo capturando; entregan el centro, así que tu alfil recuperará activamente.'),
}
const QG_ELEPHANT_THEIRS = {
  1: QG_MAIN_THEIRS[1],
  3: QG_MAIN_THEIRS[3],
  5: QG_MAIN_THEIRS[5],
  7: l('Black reinforces f6 while hiding a queen trap; it relies on your greed, but cxd5 tests the pin safely.', 'Las negras refuerzan f6 mientras esconden una trampa de dama; depende de tu codicia, pero cxd5 prueba la clavada con seguridad.'),
  9: l('Black recaptures and leaves the knight as bait; the centre opens, yet calm development answers instead of greedy Nxd5.', 'Las negras recapturan y dejan el caballo como cebo; el centro se abre, pero el desarrollo tranquilo responde mejor que el codicioso Cxd5.'),
}

const QUEENS_GAMBIT_SETUP: Lesson = {
  id: 'queens-gambit-setup',
  category: 'systems',
  system: 'queens-gambit',
  level: 1,
  side: 'w',
  title: l('Build the Queen’s Gambit from move one', 'Construye el Gambito de Dama desde la primera jugada'),
  intro: l(
    'The Queen’s Gambit is a question asked move by move. Build the answer with your own hands: guided first, then from memory, then against the main ways Black replies.',
    'El Gambito de Dama es una pregunta hecha jugada a jugada. Construye la respuesta con tus propias manos: primero guiado, luego de memoria y después contra las respuestas principales negras.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: QG_TARGET,
          before: QG_TARGET_LAST,
      text: l(
        'This is the target Queen’s Gambit setup: c4 pressure, both knights developed, bishop outside the chain, king castled. Build it yourself now.',
        'Esta es la estructura objetivo del Gambito: presión de c4, ambos caballos desarrollados, alfil fuera de la cadena y rey enrocado. Constrúyela tú ahora.',
      ),
      arrows: arrows('key', 'c4d5 g5f6'),
      marks: marks('key', 'd5 e4'),
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: QG_MAIN_LINE, notes: QG_MAIN_NOTES, theirNotes: QG_MAIN_THEIRS, text: l('Play the classical Queen’s Gambit setup — every move has a reason.', 'Juega la estructura clásica del Gambito: cada jugada tiene una razón.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: QG_MAIN_LINE, notes: QG_MAIN_NOTES, theirNotes: QG_MAIN_THEIRS, text: l('Now from memory. Same question, same development, no arrows.', 'Ahora de memoria. La misma pregunta y el mismo desarrollo, sin flechas.') },
    {
      kind: 'quiz',
      fen: after('d4 d5 c4 e6 Nc3 Nf6'),
          before: lastMoveOf('d4 d5 c4 e6 Nc3 Nf6'),
      text: l('Why does Bg5 usually come before e3?', '¿Por qué Ag5 suele venir antes que e3?'),
      options: [
        l('The bishop must escape before e3 closes its diagonal', 'El alfil debe salir antes de que e3 cierre su diagonal'),
        l('Bg5 forces Black to play ...h6 and weaken the kingside', 'Ag5 obliga a las negras a jugar ...h6 y debilitar el flanco de rey'),
        l('Playing e3 first would allow ...Bb4, pinning the c3-knight', 'Jugar e3 primero permitiría ...Ab4, clavando el caballo de c3'),
      ],
      answer: 0,
      why: l(
        'The pawn chain c4–d4–e3 is strong, but it locks in the c1-bishop. Develop that bishop first, pin f6, then close the chain voluntarily.',
        'La cadena c4-d4-e3 es fuerte, pero encierra al alfil de c1. Desarrolla primero ese alfil, clava f6 y luego cierra la cadena voluntariamente.',
      ),
      arrows: arrows('route', 'c1g5'),
      marks: marks('key', 'f6'),
    },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'guided', line: QG_QGA_LINE, notes: QG_QGA_NOTES, theirNotes: QG_QGA_THEIRS, text: l('Black accepts with …dxc4. Follow the arrows: recover the loan without losing time.', 'Las negras aceptan con …dxc4. Sigue las flechas: recupera el préstamo sin perder tiempo.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: QG_QGA_LINE, notes: QG_QGA_NOTES, theirNotes: QG_QGA_THEIRS, text: l('The Queen’s Gambit Accepted line from memory.', 'La línea del Gambito Aceptado de memoria.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: QG_SLAV_LINE, notes: QG_SLAV_NOTES, theirNotes: QG_SLAV_THEIRS, text: l('Black chooses the Slav …c6. From memory — use the clean exchange setup.', 'Las negras eligen el eslavo …c6. De memoria: usa la estructura limpia del cambio.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: QG_TARRASCH_LINE, notes: QG_TARRASCH_NOTES, theirNotes: QG_TARRASCH_THEIRS, text: l('Black strikes with the Tarrasch …c5. From memory — exchange, then pressure d5.', 'Las negras golpean con el Tarrasch …c5. De memoria: cambia y luego presiona d5.') },
    { kind: 'walk', fen: HOME,
          before: HOME_LAST, side: 'w', mode: 'recall', line: QG_NF6_LINE, notes: QG_NF6_NOTES, theirNotes: QG_NF6_THEIRS, text: l('Black starts with …Nf6 and transposes later. From memory — recognise the same setup.', 'Las negras empiezan con …Cf6 y transponen después. De memoria: reconoce la misma estructura.') },
    {
      kind: 'concept',
      fen: QG_TARGET,
          before: QG_TARGET_LAST,
      text: l(
        'You have met five different replies. The question is always c4; the answer changes only when Black accepts, chooses the Slav, strikes with …c5, or delays …d5. Next: the strategic pawn maps.',
        'Has visto cinco respuestas distintas. La pregunta siempre es c4; la respuesta cambia solo si las negras aceptan, juegan el eslavo, golpean con …c5 o retrasan …d5. Siguiente: los mapas estratégicos.',
      ),
      marks: marks('key', 'c4 d4 e4'),
    },
  ],
}

export const QUEENS_GAMBIT: Lesson[] = [
  QUEENS_GAMBIT_SETUP,
  {
    id: 'queens-gambit-1',
    category: 'systems',
    system: 'queens-gambit',
    level: 2,
    side: 'w',
    title: l("Queen's Gambit: the real point", 'Gambito de Dama: la verdadera idea'),
    intro: l(
      'Learn why 2.c4 is pressure rather than a real pawn sacrifice, how to punish greedy pawn-grabbing, and which central breaks decide the Queen’s Gambit.',
      'Aprende por qué 2.c4 es presión y no un verdadero sacrificio, cómo castigar la avaricia y qué rupturas centrales deciden el Gambito de Dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: GAMBIT,
          before: GAMBIT_LAST,
        text: l(
          'White attacks Black’s central pawn with a wing pawn. If Black captures, the d-pawn leaves the centre; if Black declines, the pressure on d5 keeps asking a question.',
          'Las blancas atacan el peón central negro con un peón de flanco. Si las negras capturan, su peón d abandona el centro; si declinan, la presión sobre d5 sigue preguntando.',
        ),
        arrows: arrows('threat', 'c4d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 c4 dxc4 e3'),
          before: lastMoveOf('d4 d5 c4 dxc4 e3'),
        text: l(
          'This is why it is not a true gambit. e3 opens the bishop, the c4 pawn is usually recovered at once, and Black’s d-pawn has already abandoned the centre.',
          'Por eso no es un verdadero gambito. e3 abre el alfil, el peón de c4 suele recuperarse enseguida y el peón d negro ya abandonó el centro.',
        ),
        arrows: [...arrows('route', 'f1c4'), ...arrows('key', 'e3d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: CENTER,
          before: CENTER_LAST,
        text: l(
          'The dream position: pawns on d4 and e4 own the middle. Black’s pieces get fewer squares, while White can choose e5, d5 or slow piece pressure next.',
          'La posición soñada: los peones en d4 y e4 dominan el centro. Las piezas negras tienen menos casillas, mientras las blancas pueden elegir e5, d5 o presión lenta.',
        ),
        marks: marks('key', 'd4 e4'),
        arrows: arrows('plan', 'e4e5 d4d5'),
      },
      {
        kind: 'quiz',
        fen: GAMBIT,
          before: GAMBIT_LAST,
        text: l('Why is the Queen’s Gambit not really a gambit?', '¿Por qué el Gambito de Dama no es realmente un gambito?'),
        options: [
          l('Black cannot keep the extra pawn without wrecking their position', 'Las negras no pueden conservar el peón extra sin arruinar su posición'),
          l('White simply regains the pawn immediately with an early Qa4+ check', 'Las blancas recuperan el peón de inmediato con un temprano jaque Da4+'),
          l('Black must return the pawn at once or face an immediate mating attack', 'Las negras deben devolver el peón enseguida o sufrir un ataque de mate inmediato'),
        ],
        answer: 0,
        why: l(
          'After e3 the bishop recovers c4. Holding it with ...b5 costs tempi and creates targets on a6, b5 and c6, so the “gift” is only a temporary loan.',
          'Tras e3 el alfil recupera c4. Defenderlo con ...b5 cuesta tiempos y crea objetivos en a6, b5 y c6; el “regalo” es solo un préstamo temporal.',
        ),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'concept',
        fen: SETUP,
          before: SETUP_LAST,
        text: l(
          'Against ...e6, develop naturally: Nc3, Nf3, Bg5 and e3. Notice the order — the dark-squared bishop escapes before the e-pawn closes the diagonal.',
          'Contra ...e6, desarrolla natural: Cc3, Cf3, Ag5 y e3. Fíjate en el orden: el alfil de casillas oscuras sale antes de que el peón e cierre la diagonal.',
        ),
        arrows: [...arrows('route', 'c1g5 g1f3 b1c3'), ...arrows('plan', 'f1d3')],
      },
      {
        kind: 'quiz',
        fen: SETUP,
          before: SETUP_LAST,
        text: l('Why does Bg5 usually come before e3?', '¿Por qué Ag5 suele venir antes de e3?'),
        options: [
          l('It pins a knight and keeps the bishop outside the pawn chain', 'Clava un caballo y mantiene el alfil fuera de la cadena de peones'),
          l('It provokes ...h6 so White can gain a tempo later with Bh4', 'Provoca ...h6 para que las blancas ganen un tiempo después con Ah4'),
          l('It prepares Bxf6 at once to double Black’s kingside pawns', 'Prepara Axf6 de inmediato para doblar los peones del flanco de rey negro'),
        ],
        answer: 0,
        why: l(
          'Once e3 is played, the c1-bishop is behind the wall. Bg5 first develops it actively and pins f6, making Black think twice about central breaks.',
          'Una vez jugado e3, el alfil de c1 queda tras la muralla. Ag5 primero lo desarrolla activo y clava f6, haciendo pensar dos veces las rupturas negras.',
        ),
        arrows: arrows('key', 'g5f6'),
      },
      {
        kind: 'concept',
        fen: TARRASCH,
          before: TARRASCH_LAST,
        text: l(
          'Black’s freeing idea is ...c5. If that break never arrives, the c8-bishop stays sleepy and White’s centre keeps squeezing. Your pieces should watch d4 and c5.',
          'La idea liberadora negra es ...c5. Si esa ruptura nunca llega, el alfil de c8 queda dormido y el centro blanco sigue ahogando. Tus piezas deben vigilar d4 y c5.',
        ),
        arrows: arrows('threat', 'c5d4'),
        marks: marks('key', 'c5 d4'),
      },
      {
        kind: 'puzzle',
        fen: WAITING,
          before: WAITING_LAST,
        text: l('Black waited for your bishop to move, then took on c4. Recover it cleanly.', 'Las negras esperaron a que movieras el alfil y luego tomaron en c4. Recupéralo limpiamente.'),
        moves: uci(WAITING, 'Bxc4'),
        why: l(
          'Bxc4 restores material equality and keeps development flowing. Black’s point was tempo: your bishop moved twice, so next you must use your active pieces rather than drift.',
          'Axc4 restaura la igualdad material y mantiene fluido el desarrollo. La idea negra fue ganar tiempo: tu alfil se movió dos veces, así que ahora debes usar tus piezas activas.',
        ),
        arrows: arrows('key', 'd3c4'),
      },
      {
        kind: 'quiz',
        fen: CENTER,
          before: CENTER_LAST,
        text: l('What is White’s main strategic reward after Black gives up the centre?', '¿Cuál es la principal recompensa estratégica blanca cuando las negras abandonan el centro?'),
        options: [
          l('More space, easier development and central pawn breaks', 'Más espacio, desarrollo más fácil y rupturas centrales'),
          l('A healthy extra pawn that Black can never win back', 'Un peón de más sano que las negras nunca podrán recuperar'),
          l('An easier endgame, since Black’s queenside majority is weak', 'Un final más fácil, ya que la mayoría negra en el flanco de dama es débil'),
        ],
        answer: 0,
        why: l(
          'Two central pawns restrict Black and can advance at the right moment. That advantage is real, but it still needs accurate piece play — no mate is gifted.',
          'Dos peones centrales restringen a las negras y pueden avanzar en el momento justo. Esa ventaja es real, pero exige juego preciso; ningún mate viene regalado.',
        ),
        marks: marks('key', 'd4 e4'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: QG_WAIT_WALK,
        notes: QG_WAIT_NOTES,
        theirNotes: QG_WAIT_THEIRS,
        text: l('Get there yourself: reach the moment when Black waits for Bd3 and wins a tempo with …dxc4.', 'Llega tú mismo: alcanza el momento en que las negras esperan Ad3 y ganan tiempo con …dxc4.'),
      },
      {
        kind: 'puzzle',
        fen: QG_GREEDY,
          before: QG_GREEDY_LAST,
        text: l('Black grabbed c4 and immediately protected it with …b5. Punish the greed before it consolidates.', 'Las negras tomaron c4 y lo protegieron enseguida con …b5. Castiga la avaricia antes de que se consolide.'),
        moves: uci(QG_GREEDY, 'a4'),
        why: l(
          'a4! saws at the pawn that protects c4. Black must weaken the queenside or hand the pawn back, which is why the gambit pawn is only a loan.',
          '¡a4! sierra el peón que protege c4. Las negras deben debilitar el flanco de dama o devolver el peón; por eso el peón del gambito es solo un préstamo.',
        ),
        arrows: arrows('key', 'a2a4'),
        marks: marks('weak', 'b5 c4'),
      },
    ],
  },
  {
    id: 'queens-gambit-2',
    category: 'systems',
    system: 'queens-gambit',
    level: 3,
    side: 'w',
    title: l('Carlsbad plans and pawn breaks', 'Planes de Carlsbad y rupturas'),
    intro: l(
      'The Queen’s Gambit becomes dangerous when you know the structure: minority attack on the queenside, central breaks, and the isolated-pawn trade-off.',
      'El Gambito de Dama se vuelve peligroso cuando conoces la estructura: ataque de minoría, rupturas centrales y el equilibrio del peón aislado.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CARLSBAD,
          before: CARLSBAD_LAST,
        text: l(
          'After cxd5 exd5 you have the Carlsbad structure. White owns the half-open c-file; Black owns e-file counterplay. This pawn map tells you where both sides must play.',
          'Tras cxd5 exd5 aparece la estructura Carlsbad. Las blancas poseen la columna c semiabierta; las negras contraatacan en la columna e. Este mapa de peones indica dónde jugar.',
        ),
        arrows: [...arrows('plan', 'c1c7'), ...arrows('threat', 'e8e1')],
        marks: marks('key', 'c6 d5'),
      },
      {
        kind: 'concept',
        fen: MINORITY,
          before: MINORITY_LAST,
        text: l(
          'The minority attack sounds backwards: two pawns attack three. Rooks swing to b1/c1, a4 fixes ...a6, then b4–b5 softens c6 and opens lines.',
          'El ataque de minoría suena al revés: dos peones atacan a tres. Las torres van a b1/c1, a4 fija ...a6 y luego b4-b5 ablanda c6 y abre líneas.',
        ),
        arrows: [...arrows('plan', 'b2b4 a4a5'), ...arrows('route', 'b1b5')],
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'puzzle',
        fen: MINORITY,
          before: MINORITY_LAST,
        text: l('Start the minority attack before Black’s knights settle.', 'Inicia el ataque de minoría antes de que los caballos negros se instalen.'),
        moves: uci(MINORITY, 'b4'),
        why: l(
          'b4 begins the march to b5. If Black exchanges there, a backward c6-pawn or an open queenside file remains as a long-term target.',
          'b4 inicia la marcha hasta b5. Si las negras cambian allí, queda un peón c6 retrasado o una columna abierta como objetivo a largo plazo.',
        ),
        arrows: arrows('plan', 'b4b5'),
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'quiz',
        fen: MINORITY,
          before: MINORITY_LAST,
        text: l('Why can two pawns successfully attack three?', '¿Por qué dos peones pueden atacar con éxito a tres?'),
        options: [
          l('They force exchanges that leave one isolated weakness behind', 'Provocan cambios que dejan atrás una debilidad aislada'),
          l('They win the race because Black’s majority cannot advance', 'Ganan la carrera porque la mayoría negra no puede avanzar'),
          l('They create a passed b-pawn that White’s rooks can escort', 'Crean un peón b pasado que las torres blancas pueden escoltar'),
        ],
        answer: 0,
        why: l(
          'You do not need to win the majority race. After bxc6 ...bxc6, c6 becomes fixed, backward and attackable by rooks, queen and knight.',
          'No necesitas ganar una carrera de mayorías. Tras bxc6 ...bxc6, c6 queda fijo, retrasado y atacable por torres, dama y caballo.',
        ),
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'concept',
        fen: BLACK_E4,
          before: BLACK_E4_LAST,
        text: l(
          'Black’s answer is piece activity: a knight lands on e4 and pieces slide toward your king. Do not panic at shadows — challenge the outpost and keep defending real threats.',
          'La respuesta negra es actividad: un caballo entra en e4 y las piezas se acercan a tu rey. No entres en pánico: desafía el puesto avanzado y defiende amenazas reales.',
        ),
        arrows: [...arrows('threat', 'e4c3 e4g5'), ...arrows('key', 'd3e4')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'concept',
        fen: IQP,
          before: IQP_LAST,
        text: l(
          'When Black exchanges on d4, recapturing with the e-pawn accepts an isolated queen pawn. The bargain: more active pieces, open c- and e-files, and a possible d5 break.',
          'Cuando las negras cambian en d4, retomar con el peón e acepta un peón dama aislado. El trato: piezas activas, columnas c y e abiertas y una posible ruptura d5.',
        ),
        arrows: arrows('plan', 'd4d5 c1c7 e1e7'),
      },
      {
        kind: 'quiz',
        fen: IQP,
          before: IQP_LAST,
        text: l('Why would White willingly accept an isolated d-pawn?', '¿Por qué aceptarían las blancas un peón d aislado?'),
        options: [
          l('It buys activity, open files and central space', 'Compra actividad, columnas abiertas y espacio central'),
          l('The d4-pawn is strongest once the queens are traded', 'El peón de d4 es más fuerte una vez cambiadas las damas'),
          l('It lets White blockade d5 with a knight for good', 'Permite a las blancas bloquear d5 con un caballo para siempre'),
        ],
        answer: 0,
        why: l(
          'The pawn is weak in a quiet endgame, so you must use its dynamic benefits now: piece activity, pressure on c- and e-files, and central breaks before simplification.',
          'El peón es débil en un final tranquilo, así que debes usar sus beneficios dinámicos ahora: actividad, presión en columnas c y e, y rupturas antes de simplificar.',
        ),
        arrows: arrows('plan', 'd4d5'),
      },
      {
        kind: 'puzzle',
        fen: E5_BREAK,
          before: E5_BREAK_LAST,
        text: l('Black’s king is still central and your centre is ready. Strike first.', 'El rey negro sigue en el centro y tu centro está listo. Golpea primero.'),
        moves: uci(E5_BREAK, 'e5'),
        why: l(
          'e5 drives the f6-knight away before Black castles or strikes with ...c5. Opening the centre while the king sits on e8 makes every developed white piece stronger.',
          'e5 expulsa al caballo de f6 antes de que las negras enroquen o golpeen con ...c5. Abrir el centro con el rey en e8 fortalece cada pieza blanca desarrollada.',
        ),
        arrows: arrows('plan', 'e4e5'),
        marks: marks('key', 'e8'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: QG_CARLSBAD_LINE,
        notes: QG_CARLSBAD_NOTES,
        theirNotes: QG_CARLSBAD_THEIRS,
        text: l('Get there yourself: reach the Carlsbad structure from move one and feel when the exchange belongs.', 'Llega tú mismo: alcanza la estructura Carlsbad desde la primera jugada y siente cuándo corresponde el cambio.'),
      },
      {
        kind: 'puzzle',
        fen: QG_MINORITY_A4,
          before: QG_MINORITY_A4_LAST,
        text: l('The minority attack is ready and Black has played …a6. Fix the target before advancing b4.', 'El ataque de minoría está listo y las negras jugaron …a6. Fija el objetivo antes de avanzar b4.'),
        moves: uci(QG_MINORITY_A4, 'a4'),
        why: l(
          'a4! stops …b5 and prepares b4–b5 under your control. The minority attack succeeds because Black’s queenside is fixed before the pawn contact.',
          '¡a4! impide …b5 y prepara b4-b5 bajo tu control. El ataque de minoría funciona porque el flanco de dama negro queda fijado antes del contacto.',
        ),
        arrows: arrows('plan', 'a2a4 b2b4 b4b5'),
        marks: marks('weak', 'c6 b6'),
      },
    ],
  },
  {
    id: 'queens-gambit-3',
    category: 'systems',
    system: 'queens-gambit',
    level: 4,
    side: 'w',
    title: l('Traps, greed and punishment', 'Trampas, codicia y castigo'),
    intro: l(
      'The Queen’s Gambit punishes players who grab pawns or believe pins blindly. Learn the Elephant Trap, the Cambridge Springs warning, and White’s fastest counterattacks.',
      'El Gambito de Dama castiga a quienes toman peones o creen ciegamente en las clavadas. Aprende la trampa del Elefante, la advertencia de Cambridge Springs y los contrataques más rápidos.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ELEPHANT_SETUP,
          before: ELEPHANT_SETUP_LAST,
        text: l(
          'The pin on f6 looks absolute, so the d5 pawn seems free. It is a mirage: Black’s knight is allowed to move because the queen is ready to be “sacrificed”.',
          'La clavada en f6 parece absoluta, así que d5 parece gratis. Es un espejismo: el caballo negro puede moverse porque la dama está lista para “sacrificarse”.',
        ),
        arrows: [...arrows('threat', 'c3d5'), ...arrows('key', 'g5d8')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: ELEPHANT_SETUP,
          before: ELEPHANT_SETUP_LAST,
        text: l('Why must White not grab on d5 with the knight?', '¿Por qué no deben las blancas tomar en d5 con el caballo?'),
        options: [
          l('The pin is a trap: ...Nxd5 exposes White to a losing queen-and-bishop sequence', 'La clavada es trampa: ...Cxd5 expone a las blancas a una secuencia perdedora de dama y alfil'),
          l('After ...Nxd5 Black merely regains the pawn and equalises comfortably', 'Tras ...Cxd5 las negras solo recuperan el peón e igualan cómodamente'),
          l('Black’s ...Nxd5 removes a key defender and leaves White’s king stuck in the centre', '...Cxd5 de las negras elimina un defensor clave y deja al rey blanco atrapado en el centro'),
        ],
        answer: 0,
        why: l(
          'After ...Nxd5! Bxd8, Black plays ...Bb4+, wins the queen on d2 and then recaptures the bishop on d8. The “pinned” knight was never really paralysed.',
          'Tras ...Cxd5! Axd8, las negras juegan ...Ab4+, ganan la dama en d2 y luego recapturan el alfil en d8. El caballo “clavado” nunca estuvo paralizado.',
        ),
        arrows: arrows('threat', 'f6d5 f8b4'),
      },
      {
        kind: 'puzzle',
        fen: ELEPHANT_BLUNDER,
          before: ELEPHANT_BLUNDER_LAST,
        text: l('White has fallen for the Elephant Trap. Play Black’s punishment once so you never forget it.', 'Las blancas cayeron en la trampa del Elefante. Ejecuta una vez el castigo negro para no olvidarlo.'),
        moves: uci(ELEPHANT_BLUNDER, 'Nxd5'),
        why: l(
          'Nxd5! offers the queen. If Bxd8, then ...Bb4+ forces Qd2, ...Bxd2+ and only after Kxd2 does Black play ...Kxd8 — Black wins a piece.',
          '¡Cxd5! ofrece la dama. Si Axd8, entonces ...Ab4+ obliga Dd2, ...Axd2+ y solo tras Rxd2 las negras juegan ...Rxd8: ganan una pieza.',
        ),
        arrows: arrows('key', 'f6d5 f8b4'),
      },
      {
        kind: 'concept',
        fen: CAMBRIDGE,
          before: CAMBRIDGE_LAST,
        text: l(
          'Cambridge Springs: ...Qa5 unpins the f6-knight, pins your c3-knight and prepares ...Ne4 or ...Bb4. Respect the pressure; do not pretend nothing changed.',
          'Cambridge Springs: ...Da5 desclava el caballo f6, clava tu caballo c3 y prepara ...Ce4 o ...Ab4. Respeta la presión; no finjas que nada cambió.',
        ),
        arrows: [...arrows('threat', 'a5c3 f6e4 f8b4'), ...arrows('key', 'd8a5')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: CAMBRIDGE,
          before: CAMBRIDGE_LAST,
        text: l('What is White’s healthiest attitude to ...Qa5?', '¿Cuál es la actitud más sana ante ...Da5?'),
        options: [
          l('Unpin calmly, defend c3 and keep developing rather than panicking', 'Desclavar con calma, defender c3 y seguir desarrollando sin entrar en pánico'),
          l('Play Bxf6 immediately to remove the pinning threat at its source', 'Jugar Axf6 de inmediato para eliminar la amenaza de clavada de raíz'),
          l('Gain time by chasing the queen with b4 and a3 pawn advances', 'Ganar tiempos persiguiendo a la dama con los avances de peón b4 y a3'),
        ],
        answer: 0,
        why: l(
          'Moves such as Nd2 or Qc2 meet the real threat: pressure on c3. Once the pin is neutralised, Black’s early queen sortie can become a target instead of a problem.',
          'Jugadas como Cd2 o Dc2 responden a la amenaza real: la presión sobre c3. Neutralizada la clavada, la salida temprana de dama puede convertirse en objetivo.',
        ),
        arrows: arrows('route', 'f3d2 d1c2'),
        marks: marks('key', 'c3'),
      },
      {
        kind: 'puzzle',
        fen: QGA_C6,
          before: QGA_C6_LAST,
        text: l('Black has chained the queenside pawns to keep the loot. Break the chain.', 'Las negras encadenaron los peones del flanco de dama para conservar el botín. Rompe la cadena.'),
        moves: uci(QGA_C6, 'axb5'),
        why: l(
          'axb5 tears the support away. If Black recaptures, both b7 and c6 leave the long diagonal, so Qf3 ideas can spear the rook on a8 — greed becomes a structural disaster.',
          'axb5 arranca el soporte. Si las negras retoman, b7 y c6 abandonan la gran diagonal, y las ideas con Df3 pueden ensartar la torre a8; la codicia se vuelve un desastre estructural.',
        ),
        arrows: arrows('key', 'a4b5'),
        marks: marks('weak', 'a8 c6'),
      },
      {
        kind: 'puzzle',
        fen: ZIGZAG,
          before: ZIGZAG_LAST,
        text: l('Black’s bishop rushed to g4 for a pin. Zigzag to the weaknesses it abandoned.', 'El alfil negro corrió a g4 para clavar. Zigzaguea hacia las debilidades que abandonó.'),
        moves: uci(ZIGZAG, 'Qb3'),
        why: l(
          'Qb3! hits b7 and f7 while the bishop is away from the queenside. Black cannot chase the queen and defend both soft points at once.',
          '¡Db3! golpea b7 y f7 mientras el alfil está lejos del flanco de dama. Las negras no pueden expulsar la dama y defender ambos puntos blandos a la vez.',
        ),
        arrows: arrows('threat', 'b3b7 b3f7'),
        marks: marks('weak', 'b7 f7'),
      },
      {
        kind: 'walk',
        fen: HOME,
          before: HOME_LAST,
        side: 'w',
        mode: 'recall',
        line: QG_ELEPHANT_WALK,
        notes: QG_ELEPHANT_NOTES,
        theirNotes: QG_ELEPHANT_THEIRS,
        text: l('Get there yourself: reach the Elephant Trap position and remember what the pin really means.', 'Llega tú mismo: alcanza la posición de la trampa del Elefante y recuerda qué significa realmente la clavada.'),
      },
      {
        kind: 'puzzle',
        fen: QG_ELEPHANT_CHECK,
          before: QG_ELEPHANT_CHECK_LAST,
        text: l('White has taken the “free” queen. Play the check that makes the Elephant Trap work.', 'Las blancas tomaron la dama “gratis”. Juega el jaque que hace funcionar la trampa del Elefante.'),
        moves: uci(QG_ELEPHANT_CHECK, 'Bb4+'),
        why: l(
          'Bb4+! is the point. The check forces a block or capture sequence in which Black wins the queen back with interest before recapturing on d8.',
          '¡Ab4+! es la clave. El jaque obliga una secuencia de interposición o captura en la que las negras recuperan la dama con intereses antes de retomar en d8.',
        ),
        arrows: arrows('key', 'f8b4'),
        marks: marks('weak', 'd2 d8'),
      },
    ],
  },
]
