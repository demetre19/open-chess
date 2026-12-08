import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the French Defense", Rozman "How to Win at Chess"
// (building-block openings and the Advance structure), Silman "Reassess Your Chess"
// (pawn chains and bad bishops), and "Openings for Beginners". All teaching text is original.

const START = after('e4 e6 d4 d5')
const START_LAST = lastMoveOf('e4 e6 d4 d5')
const ADVANCE = after('e4 e6 d4 d5 e5')
const ADVANCE_LAST = lastMoveOf('e4 e6 d4 d5 e5')
const PRESSURE = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6')
const PRESSURE_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6')
const KNIGHT_ROUTE = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O Be7 Na3')
const KNIGHT_ROUTE_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O Be7 Na3')
const F6_BREAK = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O Be7 Re1 O-O Kh1')
const F6_BREAK_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O Be7 Re1 O-O Kh1')
const WINAWER = after('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7')
const WINAWER_LAST = lastMoveOf('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7')
const WINAWER_QG4 = after('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7')
const WINAWER_QG4_LAST = lastMoveOf('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7')
const EXCHANGE = after('e4 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bd3 Bd6 O-O Nge7')
const EXCHANGE_LAST = lastMoveOf('e4 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bd3 Bd6 O-O Nge7')
const ADVANCE_TRAP = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O')
const ADVANCE_TRAP_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O')
const TARRASCH_TRAP = after('e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4 Nxd4 dxe4 Nxe4 Nf6 Bg5')
const TARRASCH_TRAP_LAST = lastMoveOf('e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4 Nxd4 dxe4 Nxe4 Nf6 Bg5')
const WINAWER_MATE = after('e4 e6 d4 d5 Nc3 Bb4 Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 Qg4')
const WINAWER_MATE_LAST = lastMoveOf('e4 e6 d4 d5 Nc3 Bb4 Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 Qg4')
const RUBINSTEIN_MATE = after('e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nfg5 Be7 Nxf7 Kxf7 Ng5+ Kg8 Nxe6 Qe8 Nxc7')
const RUBINSTEIN_MATE_LAST = lastMoveOf('e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nfg5 Be7 Nxf7 Kxf7 Ng5+ Kg8 Nxe6 Qe8 Nxc7')
const GREEK = after('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3')
const GREEK_LAST = lastMoveOf('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3')
const INITIAL = after('')
const INITIAL_LAST = lastMoveOf('')
const FRENCH_QB6_CHOICE = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3')
const FRENCH_QB6_CHOICE_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3')
const FRENCH_NF5_CHOICE = after('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O')
const FRENCH_NF5_CHOICE_LAST = lastMoveOf('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O')

const FRENCH_WINAWER_LINE = 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O'
const FRENCH_WINAWER_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Pin the knight and increase the pressure on e4.', 'Clava al caballo y aumenta la presión sobre e4.'),
  7: l('Hit the base of the chain before White consolidates the space grab.', 'Golpea la base de la cadena antes de que las blancas consoliden su espacio.'),
  9: l('Double the c-pawns and remove a central defender; the bishop has done its job.', 'Dobla los peones c y elimina un defensor central; el alfil ya cumplió su misión.'),
  11: l('Develop the knight without blocking the pressure on the queenside.', 'Desarrolla el caballo sin bloquear la presión del ala de dama.'),
  13: l('Castle into the Winawer bargain: g7 is the price for counterplay.', 'Enroca dentro del trueque Winawer: g7 es el precio del contrajuego.'),
}
const FRENCH_ADVANCE_LINE = 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O Nf5'
const FRENCH_ADVANCE_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Attack d4 immediately — the base of White’s chain.', 'Ataca d4 de inmediato: la base de la cadena blanca.'),
  7: l('Add a second attacker to d4 while developing.', 'Añade un segundo atacante contra d4 mientras desarrollas.'),
  9: l('The queen joins the pressure on d4 and also eyes b2.', 'La dama se suma a la presión sobre d4 y también mira b2.'),
  11: l('Exchange the base when it makes White’s centre loosen.', 'Cambia la base cuando eso afloja el centro blanco.'),
  13: l('The edge is only a staircase: the knight is heading for f5.', 'El borde es solo una escalera: el caballo viaja a f5.'),
  15: l('Land on f5 and pile even more pressure on d4.', 'Instálate en f5 y acumula aún más presión sobre d4.'),
}
const FRENCH_TARRASCH_LINE = 'e4 e6 d4 d5 Nd2 c5 Ngf3 Nc6 exd5 exd5 Bb5 Bd6 dxc5 Bxc5 O-O Nge7 Nb3 Bd6'
const FRENCH_TARRASCH_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Challenge the centre at once; the Tarrasch knight does not defend e4.', 'Desafía el centro de inmediato; el caballo Tarrasch no defiende e4.'),
  7: l('Develop with pressure on d4 instead of passive defence.', 'Desarrolla con presión sobre d4 en vez de defensa pasiva.'),
  9: l('Recapture with the pawn and keep a healthy central presence.', 'Recaptura con el peón y conserva una presencia central sana.'),
  11: l('Develop the bishop actively and keep c5 flexible.', 'Desarrolla el alfil activamente y mantén flexible c5.'),
  13: l('Recapture toward the centre; your pieces become active, not greedy.', 'Recaptura hacia el centro; tus piezas se activan, no se vuelven avariciosas.'),
  15: l('Use the flexible knight route; f5 and g6 are both useful squares.', 'Usa la ruta flexible del caballo; f5 y g6 son casillas útiles.'),
  17: l('Drop back when attacked and keep the bishop pointing at the centre.', 'Retrocede cuando te ataquen y mantén el alfil apuntando al centro.'),
}
const FRENCH_EXCHANGE_LINE = 'e4 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bd3 Bd6 O-O Nge7 c3 O-O'
const FRENCH_EXCHANGE_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Recapture with the pawn and keep symmetry without passivity.', 'Recaptura con el peón y conserva simetría sin pasividad.'),
  7: l('Develop toward the centre; do not mirror forever.', 'Desarrolla hacia el centro; no copies para siempre.'),
  9: l('Choose the active bishop post, not automatic e7 development.', 'Elige el puesto activo del alfil, no el automático e7.'),
  11: l('Use the flexible knight route and keep f5 ideas alive.', 'Usa la ruta flexible del caballo y mantén vivas las ideas de f5.'),
  13: l('Castle, then break the symmetry with piece pressure.', 'Enroca y luego rompe la simetría con presión de piezas.'),
}
const FRENCH_NE2_LINE = 'e4 e6 d4 d5 Nc3 Bb4 Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6'
const FRENCH_NE2_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Pin the knight and increase the pressure on e4.', 'Clava al caballo y aumenta la presión sobre e4.'),
  7: l('The pinned knight cannot protect e4 properly; exchange it before White untangles.', 'El caballo clavado no protege bien e4; cámbialo antes de que las blancas se desenreden.'),
  9: l('When challenged, double the c-pawns and remove a central defender.', 'Cuando te desafíen, dobla los peones c y elimina un defensor central.'),
  11: l('Develop toward the centre; the structural gains matter more than the missing bishop.', 'Desarrolla hacia el centro; las ganancias estructurales importan más que el alfil entregado.'),
}
const FRENCH_PRESSURE_WALK = 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6'
const FRENCH_PRESSURE_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Attack d4 immediately — the base of White’s chain.', 'Ataca d4 de inmediato: la base de la cadena blanca.'),
  7: l('Add a second attacker to d4 while developing.', 'Añade un segundo atacante contra d4 mientras desarrollas.'),
  9: l('The queen joins the pressure on d4 and also eyes b2.', 'La dama se suma a la presión sobre d4 y también mira b2.'),
}
const FRENCH_ROUTE_WALK = 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6 O-O'
const FRENCH_ROUTE_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Attack d4 immediately — the base of White’s chain.', 'Ataca d4 de inmediato: la base de la cadena blanca.'),
  7: l('Add a second attacker to d4 while developing.', 'Añade un segundo atacante contra d4 mientras desarrollas.'),
  9: l('The queen joins the pressure on d4 and also eyes b2.', 'La dama se suma a la presión sobre d4 y también mira b2.'),
  11: l('Exchange the base when it makes White’s centre loosen.', 'Cambia la base cuando eso afloja el centro blanco.'),
  13: l('The edge is only a staircase: the knight is heading for f5.', 'El borde es solo una escalera: el caballo viaja a f5.'),
}
const FRENCH_GREEK_WALK = 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3'
const FRENCH_GREEK_NOTES = {
  1: l('Prepare …d5 first; the e-pawn is your central bodyguard.', 'Prepara primero …d5; el peón e es tu guardaespaldas central.'),
  3: l('Claim the centre while e6 keeps it protected.', 'Ocupa el centro mientras e6 lo mantiene protegido.'),
  5: l('Pin the knight and increase the pressure on e4.', 'Clava al caballo y aumenta la presión sobre e4.'),
  7: l('Hit the base of the chain before White consolidates the space grab.', 'Golpea la base de la cadena antes de que las blancas consoliden su espacio.'),
  9: l('Double the c-pawns and remove a central defender; the bishop has done its job.', 'Dobla los peones c y elimina un defensor central; el alfil ya cumplió su misión.'),
  11: l('Develop the knight without blocking the pressure on the queenside.', 'Desarrolla el caballo sin bloquear la presión del ala de dama.'),
  13: l('Castle into the Winawer bargain: g7 is the price for counterplay.', 'Enroca dentro del trueque Winawer: g7 es el precio del contrajuego.'),
}


const FRENCH_WINAWER_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White defends e4 with the knight — but it can be pinned; your …Bb4 pins it and multiplies the pressure on e4.', 'Las blancas defienden e4 con el caballo, pero se puede clavar: tu …Ab4 lo clava y multiplica la presión sobre e4.'),
  6: l('White grabs space and cramping — but the chain’s base at d4 is exposed; your …c5 hits that base immediately.', 'Las blancas ganan espacio y ahogan, pero la base de la cadena en d4 queda expuesta: tu …c5 golpea esa base de inmediato.'),
  8: l('White spends a tempo questioning the bishop — but wins the bishop pair if you trade; your …Bxc3+ doubles the c-pawns on purpose.', 'Las blancas gastan un tiempo interrogando al alfil, pero ganan la pareja si cambias: tu …Axc3+ dobla los peones c a propósito.'),
  10: l('White recaptures toward the centre, accepting doubled pawns for the bishop pair — your …Ne7 develops without blocking anything.', 'Las blancas recapturan hacia el centro, aceptando peones doblados por la pareja de alfiles: tu …Ce7 desarrolla sin bloquear nada.'),
  12: l('White attacks g7 and starts the direct assault — an exposed, offside queen; your …O-O defends g7 with the king and dares White on.', 'Las blancas atacan g7 y empiezan el asalto directo; dama expuesta y desviada: tu …O-O defiende g7 con el rey y las reta a seguir.'),
}

const FRENCH_ADVANCE_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White grabs space and cramping — but the chain’s base at d4 is exposed; your …c5 hits that base immediately.', 'Las blancas ganan espacio y ahogan, pero la base de la cadena en d4 queda expuesta: tu …c5 golpea esa base de inmediato.'),
  6: l('White reinforces d4 — but it is slow and steals the knight’s best square; your …Nc6 develops straight onto d4.', 'Las blancas refuerzan d4, pero es lento y roba la mejor casilla del caballo: tu …Cc6 desarrolla directamente sobre d4.'),
  8: l('White develops, defending d4 once more — solid but passive; your …Qb6 piles onto d4 and eyes b2.', 'Las blancas desarrollan, defendiendo d4 otra vez; sólidas pero pasivas: tu …Db6 se amontona sobre d4 y mira b2.'),
  10: l('White develops modestly, heading for the castle — nothing aggressive; your …cxd4 loosens the centre while White is slow.', 'Las blancas desarrollan modestamente, camino del enroque; nada agresivo: tu …cxd4 afloja el centro mientras son lentas.'),
  12: l('White recaptures, keeping a central pawn — but d4 is now isolated and loose; your …Nh6 routes to f5 via the edge.', 'Las blancas recapturan y conservan un peón central, pero d4 ahora está aislado y flojo: tu …Ch6 se dirige a f5 por el borde.'),
  14: l('White castles to safety — no threats created; your …Nf5 lands with maximum pressure on d4.', 'Las blancas enrocan a salvo; sin crear amenazas: tu …Cf5 aterriza con máxima presión sobre d4.'),
}

const FRENCH_TARRASCH_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White defends e4 without blocking the c-pawn — but the knight is passive on d2; your …c5 challenges the centre at once.', 'Las blancas defienden e4 sin bloquear el peón c, pero el caballo queda pasivo en d2: tu …c5 desafía al centro de inmediato.'),
  6: l('White develops and reinforces e5 ideas — still no pressure on you; your …Nc6 develops with pressure on d4.', 'Las blancas desarrollan y refuerzan las ideas de e5; aún sin presión sobre ti: tu …Cc6 desarrolla con presión sobre d4.'),
  8: l('White exchanges, banking on piece activity — but it frees your game too; your …exd5 recaptures with a healthy centre.', 'Las blancas cambian, apostando por la actividad de piezas, pero también libera tu juego: tu …exd5 recaptura con un centro sano.'),
  10: l('White pins the knight and presses the centre — a tempo spent on a pin you can ignore; your …Bd6 develops actively.', 'Las blancas clavan al caballo y presionan el centro; un tiempo gastado en una clavada ignorable: tu …Ad6 desarrolla activo.'),
  12: l('White releases the central pawns, opening lines — it surrenders the d-pawn’s influence; your …Bxc5 develops with tempo.', 'Las blancas sueltan los peones centrales, abriendo líneas; renuncian a la influencia del peón d: tu …Axc5 desarrolla con tempo.'),
  14: l('White castles, trusting piece activity — no concrete threat; your …Nge7 uses the flexible route toward f5 and g6.', 'Las blancas enrocan, confiando en la actividad; sin amenaza concreta: tu …Cge7 usa la ruta flexible hacia f5 y g6.'),
  16: l('White chases the bishop and eyes weak squares — time spent for little; your …Bd6 drops back, still aiming at the centre.', 'Las blancas persiguen al alfil y miran casillas débiles; tiempo gastado por poco: tu …Ad6 retrocede, aún apuntando al centro.'),
}

const FRENCH_EXCHANGE_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White exchanges everything central for a quiet game — it frees your light bishop forever; your …exd5 keeps symmetry without passivity.', 'Las blancas cambian todo el centro por una partida tranquila; libera tu alfil claro para siempre: tu …exd5 mantiene simetría sin pasividad.'),
  6: l('White develops quietly — no pressure at all; your …Nc6 develops toward the centre, refusing to mirror forever.', 'Las blancas desarrollan en calma; sin presión alguna: tu …Cc6 desarrolla hacia el centro, negándose a copiar para siempre.'),
  8: l('White posts the bishop toward h7 — slow-burning ambition; your …Bd6 answers actively, challenging the same diagonal.', 'Las blancas colocan el alfil hacia h7; ambición lenta: tu …Ad6 responde activo, desafiando la misma diagonal.'),
  10: l('White castles, nothing forced in the symmetry — your …Nge7 keeps the flexible route and f5 ideas alive.', 'Las blancas enrocan, nada forzado en la simetría: tu …Cge7 mantiene la ruta flexible y las ideas de f5 vivas.'),
  12: l('White solidifies d4 for a quiet middlegame — unambitious; your …O-O castles, then breaks the symmetry with piece pressure.', 'Las blancas solidifican d4 para un medio juego tranquilo; sin ambición: tu …O-O enroca y luego rompe la simetría con presión de piezas.'),
}

const FRENCH_NE2_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White defends e4 with the knight — but it can be pinned; your …Bb4 pins it and multiplies the pressure on e4.', 'Las blancas defienden e4 con el caballo, pero se puede clavar: tu …Ab4 lo clava y multiplica la presión sobre e4.'),
  6: l('White sidesteps the pin, keeping pawns intact — but e4 is no longer properly defended; your …dxe4 removes it before White untangles.', 'Las blancas esquivan la clavada y conservan los peones intactos, pero e4 ya no está bien defendido: tu …dxe4 lo elimina antes de que se desenreden.'),
  8: l('White spends a tempo questioning the bishop — but the c-pawns will double; your …Bxc3+ removes a central defender.', 'Las blancas gastan un tiempo interrogando al alfil, pero los peones c se doblarán: tu …Axc3+ elimina un defensor central.'),
  10: l('White recaptures actively, knight back in play — but the structure is scarred forever; your …Nc6 develops, structure over bishops.', 'Las blancas recapturan activas, caballo de vuelta en juego, pero la estructura queda marcada para siempre: tu …Cc6 desarrolla; estructura sobre alfiles.'),
}

const FRENCH_PRESSURE_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White grabs space and cramping — but the chain’s base at d4 is exposed; your …c5 hits that base immediately.', 'Las blancas ganan espacio y ahogan, pero la base de la cadena en d4 queda expuesta: tu …c5 golpea esa base de inmediato.'),
  6: l('White reinforces d4 — but it is slow and steals the knight’s best square; your …Nc6 develops straight onto d4.', 'Las blancas refuerzan d4, pero es lento y roba la mejor casilla del caballo: tu …Cc6 desarrolla directamente sobre d4.'),
  8: l('White develops, defending d4 once more — solid but passive; your …Qb6 piles onto d4 and eyes b2.', 'Las blancas desarrollan, defendiendo d4 otra vez; sólidas pero pasivas: tu …Db6 se amontona sobre d4 y mira b2.'),
}

const FRENCH_ROUTE_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White grabs space and cramping — but the chain’s base at d4 is exposed; your …c5 hits that base immediately.', 'Las blancas ganan espacio y ahogan, pero la base de la cadena en d4 queda expuesta: tu …c5 golpea esa base de inmediato.'),
  6: l('White reinforces d4 — but it is slow and steals the knight’s best square; your …Nc6 develops straight onto d4.', 'Las blancas refuerzan d4, pero es lento y roba la mejor casilla del caballo: tu …Cc6 desarrolla directamente sobre d4.'),
  8: l('White develops, defending d4 once more — solid but passive; your …Qb6 piles onto d4 and eyes b2.', 'Las blancas desarrollan, defendiendo d4 otra vez; sólidas pero pasivas: tu …Db6 se amontona sobre d4 y mira b2.'),
  10: l('White develops modestly, heading for the castle — nothing aggressive; your …cxd4 loosens the centre while White is slow.', 'Las blancas desarrollan modestamente, camino del enroque; nada agresivo: tu …cxd4 afloja el centro mientras son lentas.'),
  12: l('White recaptures, keeping a central pawn — but d4 is now isolated and loose; your …Nh6 routes to f5 via the edge.', 'Las blancas recapturan y conservan un peón central, pero d4 ahora está aislado y flojo: tu …Ch6 se dirige a f5 por el borde.'),
  14: l('White castles to safety — no threats created; your …Nf5 lands with maximum pressure on d4.', 'Las blancas enrocan a salvo; sin crear amenazas: tu …Cf5 aterriza con máxima presión sobre d4.'),
}

const FRENCH_GREEK_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …e6 prepares …d5 to challenge it at once.', 'Las blancas toman el centro y liberan dama y alfil: tu …e6 prepara …d5 para desafiarlo de inmediato.'),
  2: l('White builds the ideal two-pawn centre — and the whole French exists to attack it; your …d5 strikes e4 immediately.', 'Las blancas construyen el centro ideal de dos peones, y toda la Francesa existe para atacarlo: tu …d5 golpea e4 de inmediato.'),
  4: l('White defends e4 with the knight — but it can be pinned; your …Bb4 pins it and multiplies the pressure on e4.', 'Las blancas defienden e4 con el caballo, pero se puede clavar: tu …Ab4 lo clava y multiplica la presión sobre e4.'),
  6: l('White grabs space and cramping — but the chain’s base at d4 is exposed; your …c5 hits that base immediately.', 'Las blancas ganan espacio y ahogan, pero la base de la cadena en d4 queda expuesta: tu …c5 golpea esa base de inmediato.'),
  8: l('White spends a tempo questioning the bishop — but wins the bishop pair if you trade; your …Bxc3+ doubles the c-pawns on purpose.', 'Las blancas gastan un tiempo interrogando al alfil, pero ganan la pareja si cambias: tu …Axc3+ dobla los peones c a propósito.'),
  10: l('White recaptures toward the centre, accepting doubled pawns for the bishop pair — your …Ne7 develops without blocking anything.', 'Las blancas recapturan hacia el centro, aceptando peones doblados por la pareja de alfiles: tu …Ce7 desarrolla sin bloquear nada.'),
  12: l('White attacks g7 and starts the direct assault — an exposed, offside queen; your …O-O defends g7 with the king and dares White on.', 'Las blancas atacan g7 y empiezan el asalto directo; dama expuesta y desviada: tu …O-O defiende g7 con el rey y las reta a seguir.'),
  14: l('White posts the bishop on the h7 diagonal — the Greek gift looms; it only works if you blink, so the firewall …f5 matters.', 'Las blancas colocan el alfil en la diagonal de h7; el regalo griego acecha: solo funciona si parpadeas, por eso importa el cortafuegos …f5.'),
}

export const FRENCH_INFO: SystemInfo = {
  id: 'french',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'French Defense', es: 'Defensa Francesa' },
  tagline: {
    en: 'A solid chain, a bad bishop — and two freeing breaks',
    es: 'Una cadena sólida, un alfil malo y dos rupturas liberadoras',
  },
}

export const FRENCH: Lesson[] = [
  {
    id: 'french-setup',
    category: 'systems',
    system: 'french',
    level: 1,
    side: 'b',
    title: l('Build the French from move one', 'Construye la Francesa desde la primera jugada'),
    intro: l(
      'You will build the French with your own hands: guided first, then from memory, then against the five White tries you actually meet.',
      'Construirás la Francesa con tus propias manos: primero guiado, luego de memoria y después contra las cinco opciones blancas que realmente verás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(FRENCH_WINAWER_LINE),
          before: lastMoveOf(FRENCH_WINAWER_LINE),
        text: l(
          'This is the French fight: …e6 and …d5 make the wall, then …c5 attacks its base. Against Nc3 the pin becomes doubled pawns and dark-square counterplay. Build it now.',
          'Esta es la lucha francesa: …e6 y …d5 forman el muro, luego …c5 ataca su base. Contra Cc3 la clavada se convierte en peones doblados y contrajuego oscuro. Constrúyela ahora.',
        ),
        arrows: [...arrows('key', 'c7c5'), ...arrows('threat', 'b4c3')],
        marks: marks('weak', 'c3 d4'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'guided', line: FRENCH_WINAWER_LINE, notes: FRENCH_WINAWER_NOTES, theirNotes: FRENCH_WINAWER_THEIR_NOTES, text: l('Against the main Nc3 line, follow the arrows into the Winawer bargain.', 'Contra la línea principal de Cc3, sigue las flechas hasta el trueque Winawer.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_WINAWER_LINE, notes: FRENCH_WINAWER_NOTES, theirNotes: FRENCH_WINAWER_THEIR_NOTES, text: l('Now rebuild the Winawer setup from memory.', 'Ahora reconstruye la estructura Winawer de memoria.') },
      {
        kind: 'quiz',
        fen: ADVANCE,
          before: ADVANCE_LAST,
        text: l('Why should …c5 come immediately after White advances e5?', '¿Por qué …c5 debe venir inmediatamente después de que las blancas avancen e5?'),
        options: [
          l('It attacks d4, the base feeding the e5 pawn', 'Ataca d4, la base que alimenta al peón e5'),
          l('It aims at the e5 head, which is the chain’s weakest link', 'Apunta a la cabeza en e5, que es el eslabón más débil de la cadena'),
          l('It gains queenside space before White can play c4 themselves', 'Gana espacio en el flanco de dama antes de que las blancas jueguen c4'),
        ],
        answer: 0,
        why: l(
          'A pawn chain is only as strong as its base. Hit d4 before c3, Nc3 and Qd2 make it comfortable; slow development lets White enjoy space for free.',
          'Una cadena solo es tan fuerte como su base. Golpea d4 antes de que c3, Cc3 y Dd2 la hagan cómoda; el desarrollo lento regala el espacio a las blancas.',
        ),
        arrows: arrows('key', 'c7c5 c5d4'),
        marks: marks('weak', 'd4 e5'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'guided', line: FRENCH_TARRASCH_LINE, notes: FRENCH_TARRASCH_NOTES, theirNotes: FRENCH_TARRASCH_THEIR_NOTES, text: l('White chooses the Tarrasch. Follow the arrows: challenge, recapture, active pieces.', 'Las blancas eligen la Tarrasch. Sigue las flechas: desafía, recaptura y activa las piezas.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_TARRASCH_LINE, notes: FRENCH_TARRASCH_NOTES, theirNotes: FRENCH_TARRASCH_THEIR_NOTES, text: l('The Tarrasch setup from memory.', 'La estructura contra la Tarrasch, de memoria.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_ADVANCE_LINE, notes: FRENCH_ADVANCE_NOTES, theirNotes: FRENCH_ADVANCE_THEIR_NOTES, text: l('White grabs space with the Advance. From memory: attack d4 and bring the knight to f5.', 'Las blancas ganan espacio con el Avance. De memoria: ataca d4 y lleva el caballo a f5.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_EXCHANGE_LINE, notes: FRENCH_EXCHANGE_NOTES, theirNotes: FRENCH_EXCHANGE_THEIR_NOTES, text: l('White exchanges. From memory: symmetry does not mean passivity.', 'Las blancas cambian. De memoria: la simetría no significa pasividad.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_NE2_LINE, notes: FRENCH_NE2_NOTES, theirNotes: FRENCH_NE2_THEIR_NOTES, text: l('White tries the Ne2 Winawer. From memory: take e4, double the c-pawns, develop.', 'Las blancas prueban la Winawer con Ce2. De memoria: toma e4, dobla los peones c y desarrolla.') },
      {
        kind: 'concept',
        fen: after(FRENCH_WINAWER_LINE),
          before: lastMoveOf(FRENCH_WINAWER_LINE),
        text: l(
          'You have built the French five ways. …e6 and …d5 are the wall; …c5 is the crowbar. Against Nc3 you pin after both e5 and Ne2, against Nd2 you challenge, against e5 you pressure d4, and against exchanges you develop actively.',
          'Construiste la Francesa de cinco maneras. …e6 y …d5 son el muro; …c5 es la palanca. Contra Cc3 clavas tanto tras e5 como tras Ce2, contra Cd2 desafías, contra e5 presionas d4 y contra los cambios desarrollas activo.',
        ),
        marks: marks('key', 'd5 c5 e6'),
      },
    ],
  },
  {
    id: 'french-1',
    category: 'systems',
    system: 'french',
    level: 2,
    side: 'b',
    title: l('French: solid but cramped', 'Francesa: sólida pero estrecha'),
    intro: l(
      'The French builds a hard central wall, then attacks the base of White’s chain. Learn the wall, the breaks, and the price Black pays: the famous bad bishop.',
      'La Francesa construye un muro central duro y luego ataca la base de la cadena blanca. Aprende el muro, las rupturas y el precio que pagan las negras: el famoso alfil malo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
          before: START_LAST,
        text: l(
          '…e6 looks quiet, but it is a building block: the e-pawn guards d5 before Black puts a pawn there. You accept less space now for a centre that does not collapse.',
          '…e6 parece tranquilo, pero es un bloque de construcción: el peón e defiende d5 antes de que las negras pongan ahí un peón. Aceptas menos espacio por un centro que no se derrumba.',
        ),
        arrows: arrows('key', 'e6d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: START,
          before: START_LAST,
        text: l('Why support …d5 with the e-pawn instead of copying …e5?', '¿Por qué apoyar …d5 con el peón e en vez de copiar …e5?'),
        options: [
          l('Black keeps a central presence while preparing counterattack instead of mirroring White', 'Las negras mantienen presencia central y preparan contragolpe en vez de copiar a las blancas'),
          l('…e6 mainly opens the f8-bishop’s diagonal, which matters more than any central fight', '…e6 sobre todo abre la diagonal del alfil de f8, lo cual importa más que la lucha central'),
          l('Black wants to keep the e-file closed so White can never build a kingside attack', 'Las negras quieren mantener cerrada la columna e para que las blancas nunca ataquen en el flanco de rey'),
        ],
        answer: 0,
        why: l(
          'The French is a building-block defence: first support, then occupy. It is solid, but the diagonal c8-h3 closes, so the counterattack must start quickly.',
          'La Francesa es una defensa de bloques: primero apoya, luego ocupa. Es sólida, pero la diagonal c8-h3 se cierra, así que el contragolpe debe empezar rápido.',
        ),
      },
      {
        kind: 'concept',
        fen: ADVANCE,
          before: ADVANCE_LAST,
        text: l(
          'The Advance variation. White’s e5-pawn is a spear in your position, but every pawn chain has a base. Here d4 feeds e5 — attack d4 and the spear starts starving.',
          'La variante de avance. El peón e5 blanco es una lanza en tu posición, pero toda cadena tiene una base. Aquí d4 alimenta e5: ataca d4 y la lanza empieza a debilitarse.',
        ),
        marks: [...marks('weak', 'd4'), ...marks('key', 'e5')],
        arrows: arrows('threat', 'c7c5'),
      },
      {
        kind: 'puzzle',
        fen: ADVANCE,
          before: ADVANCE_LAST,
        text: l('White has grabbed space. Hit the base of the chain immediately.', 'Las blancas han ganado espacio. Golpea la base de la cadena de inmediato.'),
        moves: uci(ADVANCE, 'c5'),
        why: l(
          '…c5! attacks d4, the pawn feeding e5. If the base disappears or becomes weak, White’s space advantage turns into a target.',
          '¡…c5! ataca d4, el peón que alimenta e5. Si la base desaparece o se debilita, la ventaja de espacio blanca se convierte en un objetivo.',
        ),
        arrows: arrows('key', 'c7c5'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: PRESSURE,
          before: PRESSURE_LAST,
        text: l(
          'Pressure comes in layers: …c5 attacks the pawn, …Nc6 attacks it again, and …Qb6 adds the queen while also eyeing b2. This is why White usually spends a tempo defending d4.',
          'La presión llega por capas: …c5 ataca el peón, …Cc6 lo ataca otra vez y …Db6 suma la dama mientras mira b2. Por eso las blancas suelen gastar un tiempo defendiendo d4.',
        ),
        arrows: arrows('threat', 'c5d4 c6d4 b6d4 b6b2'),
        marks: marks('weak', 'd4 b2'),
      },
      {
        kind: 'quiz',
        fen: PRESSURE,
          before: PRESSURE_LAST,
        text: l('Why attack d4 before worrying about the e5-pawn itself?', '¿Por qué atacar d4 antes de preocuparse por el propio peón e5?'),
        options: [
          l('d4 is the base; remove its support and e5 becomes weak or overextended', 'd4 es la base; sin ese apoyo, e5 queda débil o demasiado avanzado'),
          l('Hitting e5 first with …f6 is better, since the head is the weakest link', 'Golpear e5 primero con …f6 es mejor, porque la cabeza es el eslabón más débil'),
          l('Attacking d4 mainly serves to open the c-file for Black’s rooks later', 'Atacar d4 sirve sobre todo para abrir la columna c a las torres negras más tarde'),
        ],
        answer: 0,
        why: l(
          'Attack the bottom of a pawn chain, not only the head. The e5-pawn is strong because d4 protects it; undermine the foundation and the whole structure shakes.',
          'Ataca la base de una cadena, no solo la cabeza. El peón e5 es fuerte porque d4 lo protege; socava los cimientos y toda la estructura tiembla.',
        ),
        arrows: arrows('key', 'd4e5'),
      },
      {
        kind: 'concept',
        fen: PRESSURE,
          before: PRESSURE_LAST,
        text: l(
          'The cost of the French is the bishop on c8. Your own e6- and d5-pawns block its diagonal. If it stays behind the chain forever, Black is almost playing without a piece.',
          'El coste de la Francesa es el alfil de c8. Tus propios peones e6 y d5 bloquean su diagonal. Si se queda detrás de la cadena para siempre, las negras casi juegan sin una pieza.',
        ),
        marks: marks('weak', 'c8'),
        arrows: arrows('route', 'c8d7 d7e8 e8g6'),
      },
      {
        kind: 'quiz',
        fen: PRESSURE,
          before: PRESSURE_LAST,
        text: l('What is the correct attitude toward the “bad” French bishop?', '¿Cuál es la actitud correcta hacia el alfil francés “malo”?'),
        options: [
          l('Trade it, bring it outside the chain, or reroute it — never accept it as a permanent spectator', 'Cámbialo, sácalo de la cadena o reencamínalo; nunca lo aceptes como espectador permanente'),
          l('Keep it on c8 behind the pawns, since it defends e6 and the light squares near the king', 'Mantenerlo en c8 detrás de los peones, ya que defiende e6 y las casillas claras cerca del rey'),
          l('Free it at once with an early …f6, even if this leaves e6 weak and the king exposed', 'Liberarlo enseguida con un …f6 temprano, aunque deje e6 débil y el rey expuesto'),
        ],
        answer: 0,
        why: l(
          'A bad piece needs a repair plan. In the French that means a bishop trade, …b6 and …Bb7, or the long route …Bd7-e8-g6. Passive pieces lose otherwise equal positions.',
          'Una pieza mala necesita un plan de reparación. En la Francesa eso significa cambiar el alfil, jugar …b6 y …Ab7, o la ruta larga …Ad7-e8-g6. Las piezas pasivas pierden posiciones por lo demás iguales.',
        ),
        arrows: arrows('route', 'c8d7 d7e8 e8g6'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_PRESSURE_WALK, notes: FRENCH_PRESSURE_NOTES, theirNotes: FRENCH_PRESSURE_THEIR_NOTES, text: l('Rebuild the Advance pressure setup from the first move, without arrows.', 'Reconstruye la estructura de presión contra el Avance desde la primera jugada, sin flechas.') },
      {
        kind: 'puzzle',
        fen: FRENCH_QB6_CHOICE,
          before: FRENCH_QB6_CHOICE_LAST,
        text: l('White has just defended the centre with Nf3. Add the queen to the pressure before continuing development.', 'Las blancas acaban de defender el centro con Cf3. Añade la dama a la presión antes de seguir desarrollando.'),
        moves: uci(FRENCH_QB6_CHOICE, 'Qb6'),
        why: l(
          '…Qb6! attacks d4 and b2 at once. The queen is not wandering: it is joining a concrete siege of the pawn chain’s base.',
          '¡…Db6! ataca d4 y b2 a la vez. La dama no está paseando: se une a un asedio concreto de la base de la cadena.',
        ),
        arrows: arrows('threat', 'b6d4 b6b2'),
        marks: marks('weak', 'd4 b2'),
      },
    ],
  },
  {
    id: 'french-2',
    category: 'systems',
    system: 'french',
    level: 3,
    side: 'b',
    title: l('French: pressure and repair', 'Francesa: presión y reparación'),
    intro: l(
      'The French is not passive defence. Learn the knight route that strangles d4, the second break …f6, and how the Winawer and Exchange structures change the fight.',
      'La Francesa no es defensa pasiva. Aprende la ruta del caballo que estrangula d4, la segunda ruptura …f6 y cómo las estructuras Winawer y de cambio transforman la lucha.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: KNIGHT_ROUTE,
          before: KNIGHT_ROUTE_LAST,
        text: l(
          'The knight on h6 is not lost on the rim. It is travelling to f5, where it joins the attack on d4 and blocks White’s central space. French pieces work as a team.',
          'El caballo de h6 no está perdido en el borde. Viaja a f5, donde se suma al ataque contra d4 y bloquea el espacio central blanco. Las piezas francesas trabajan en equipo.',
        ),
        arrows: arrows('route', 'h6f5'),
        marks: marks('key', 'f5 d4'),
      },
      {
        kind: 'puzzle',
        fen: KNIGHT_ROUTE,
          before: KNIGHT_ROUTE_LAST,
        text: l('Send the edge knight to its real workplace.', 'Envía el caballo del borde a su verdadero lugar de trabajo.'),
        moves: uci(KNIGHT_ROUTE, 'Nf5'),
        why: l(
          '…Nf5! adds a third attacker to d4 and points at e3 and h4. The knight was not decorating h6 — it was using a staircase.',
          '¡…Cf5! añade un tercer atacante contra d4 y apunta a e3 y h4. El caballo no decoraba h6: estaba usando una escalera.',
        ),
        arrows: arrows('key', 'h6f5 f5d4'),
      },
      {
        kind: 'quiz',
        fen: KNIGHT_ROUTE,
          before: KNIGHT_ROUTE_LAST,
        text: l('Why can Black accept Bxh6 doubling the h-pawns in some French positions?', '¿Por qué pueden las negras aceptar que Axh6 doble los peones h en algunas posiciones francesas?'),
        options: [
          l('White spends time and gives up the dark bishop, while the open g-file and pressure on dark squares can compensate', 'Las blancas gastan tiempo y entregan el alfil de casillas negras, mientras la columna g abierta y la presión en casillas oscuras compensan'),
          l('The h6-knight was misplaced anyway, so losing it for a bishop is pure gain regardless of the pawn structure', 'El caballo de h6 estaba mal situado de todos modos, así que cambiarlo por un alfil es pura ganancia sea cual sea la estructura'),
          l('The doubled h-pawns cover g5 and g6, and that alone is enough to stop any White kingside attack for good', 'Los peones h doblados controlan g5 y g6, y eso basta por sí solo para frenar cualquier ataque blanco en el flanco de rey'),
        ],
        answer: 0,
        why: l(
          'Doubled pawns are a cost, not an automatic disaster. If White spends a bishop and two tempos while your pressure and open lines grow, the trade can favour Black.',
          'Los peones doblados cuestan, pero no son un desastre automático. Si las blancas gastan un alfil y dos tiempos mientras crecen tu presión y tus líneas abiertas, el cambio puede favorecer a las negras.',
        ),
      },
      {
        kind: 'puzzle',
        fen: F6_BREAK,
          before: F6_BREAK_LAST,
        text: l('The base is under pressure. Now pry off the spearhead of the chain.', 'La base está bajo presión. Ahora desprende la punta de lanza de la cadena.'),
        moves: uci(F6_BREAK, 'f6'),
        why: l(
          '…f6! attacks e5 directly. Even if White captures, Black’s cramped pieces gain air, the f-file opens, and the proud space advantage starts evaporating.',
          '¡…f6! ataca e5 directamente. Aunque las blancas capturen, tus piezas estrechas respiran, la columna f se abre y la orgullosa ventaja espacial empieza a evaporarse.',
        ),
        arrows: arrows('key', 'f7f6'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: F6_BREAK,
          before: F6_BREAK_LAST,
        text: l(
          'The French chain break is a two-pronged plan: …c5 saws at the base d4, then …f6 attacks the head e5. Use both only when your pieces are ready — looseness cuts both ways.',
          'La ruptura francesa es un plan de dos puntas: …c5 serrucha la base d4 y luego …f6 ataca la cabeza e5. Usa ambas solo cuando tus piezas están listas: la apertura corta en ambos sentidos.',
        ),
        arrows: arrows('key', 'c5d4 f7f6'),
        marks: marks('weak', 'd4 e5'),
      },
      {
        kind: 'quiz',
        fen: WINAWER,
          before: WINAWER_LAST,
        text: l('In the Winawer, why does Black exchange the bishop on c3?', 'En la Winawer, ¿por qué cambian las negras el alfil en c3?'),
        options: [
          l('It doubles White’s c-pawns and creates fixed targets, while the remaining pieces attack dark squares', 'Dobla los peones c blancos y crea objetivos fijos, mientras las piezas restantes atacan casillas oscuras'),
          l('It saves time, since the b4-bishop was attacked by a3 and any retreat would simply lose tempi', 'Ahorra tiempo, ya que el alfil de b4 estaba atacado por a3 y cualquier retirada solo perdería tiempos'),
          l('It gives Black the bishop pair in return, so the light squares around White’s king become weak', 'A cambio le da a las negras la pareja de alfiles, de modo que las casillas claras del rey blanco se debilitan'),
        ],
        answer: 0,
        why: l(
          'The Winawer is a bargain: Black gives up the bishop pair and often leaves g7 exposed, while White is left with doubled c-pawns, dark-square holes, and no knight controlling e4 or d5.',
          'La Winawer es un trato: las negras ceden la pareja de alfiles y a menudo dejan g7 expuesto, mientras las blancas quedan con peones c doblados, huecos oscuros y ningún caballo que controle e4 o d5.',
        ),
        marks: marks('weak', 'c3 c2'),
      },
      {
        kind: 'concept',
        fen: WINAWER_QG4,
          before: WINAWER_QG4_LAST,
        text: l(
          'The Winawer is a split battlefield. White attacks g7 and the kingside; Black attacks c3, c-file squares and the centre. Your plan is counterpressure, not passive pawn counting.',
          'La Winawer divide el campo de batalla. Las blancas atacan g7 y el flanco de rey; las negras atacan c3, la columna c y el centro. Tu plan es contrapresión, no contar peones pasivamente.',
        ),
        arrows: [...arrows('threat', 'g4g7'), ...arrows('plan', 'c7c3 d8a5')],
        marks: marks('weak', 'g7 c3'),
      },
      {
        kind: 'concept',
        fen: EXCHANGE,
          before: EXCHANGE_LAST,
        text: l(
          'In the Exchange French the pawns mirror each other, but plans do not have to. Develop actively, choose the opposite wing for your king, or use piece pressure — never mirror forever.',
          'En la Francesa de cambio los peones se reflejan, pero los planes no tienen que hacerlo. Desarrolla activamente, elige el flanco opuesto para tu rey o usa presión de piezas: nunca copies para siempre.',
        ),
        arrows: arrows('plan', 'e8c8 h7h5 g7g5'),
        marks: marks('key', 'd4 d5'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_ROUTE_WALK, notes: FRENCH_ROUTE_NOTES, theirNotes: FRENCH_ROUTE_THEIR_NOTES, text: l('Rebuild the Advance pressure until the knight is ready to leave h6.', 'Reconstruye la presión contra el Avance hasta que el caballo esté listo para salir de h6.') },
      {
        kind: 'puzzle',
        fen: FRENCH_NF5_CHOICE,
          before: FRENCH_NF5_CHOICE_LAST,
        text: l('White has just castled. Send the edge knight to the square where it strangles d4.', 'Las blancas acaban de enrocar. Envía el caballo del borde a la casilla donde estrangula d4.'),
        moves: uci(FRENCH_NF5_CHOICE, 'Nf5'),
        why: l(
          '…Nf5! is the destination of the whole route. From f5 the knight attacks d4, coordinates with …Qb6, and turns space into pressure.',
          '¡…Cf5! es el destino de toda la ruta. Desde f5 el caballo ataca d4, se coordina con …Db6 y convierte el espacio en presión.',
        ),
        arrows: arrows('key', 'h6f5 f5d4'),
        marks: marks('key', 'f5 d4'),
      },
    ],
  },
  {
    id: 'french-3',
    category: 'systems',
    system: 'french',
    level: 4,
    side: 'b',
    title: l('French traps and tactics', 'Trampas y táctica francesas'),
    intro: l(
      'French tactics punish players who grab pawns, attack the king too early, or leave pieces loose inside the chain tension. Calculate first; then the solid wall bites back.',
      'La táctica francesa castiga a quienes toman peones, atacan al rey demasiado pronto o dejan piezas flojas dentro de la tensión de la cadena. Calcula primero; luego el muro sólido muerde.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: ADVANCE_TRAP,
          before: ADVANCE_TRAP_LAST,
        text: l(
          'French traps usually come from the same tension you create. White’s centre looks strong, but every defender has a job. When one piece forgets its job, the chain collapses.',
          'Las trampas francesas suelen nacer de la misma tensión que creas. El centro blanco parece fuerte, pero cada defensor tiene un trabajo. Cuando una pieza lo olvida, la cadena se derrumba.',
        ),
        marks: marks('weak', 'd4 e5'),
        arrows: arrows('threat', 'c6d4 b6d4'),
      },
      {
        kind: 'puzzle',
        fen: ADVANCE_TRAP,
          before: ADVANCE_TRAP_LAST,
        text: l('Black is ready and the dark bishop cannot save d4. Win the centre pawn.', 'Las negras están listas y el alfil de casillas oscuras no puede salvar d4. Gana el peón central.'),
        moves: uci(ADVANCE_TRAP, 'Nxd4 Nxd4 Qxd4'),
        why: l(
          'Nxd4! works because …Bd7 prevents the Bb5+ trick. If White recaptures, Qxd4 leaves Black a clean pawn up — the reward for pressuring the base first.',
          '¡Cxd4! funciona porque …Ad7 evita el truco de Ab5+. Si las blancas recapturan, Dxd4 deja a las negras con un peón limpio de más: premio por presionar primero la base.',
        ),
        arrows: arrows('key', 'c6d4 b6d4'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: TARRASCH_TRAP,
          before: TARRASCH_TRAP_LAST,
        text: l('White’s two central knights are loose. Use your queen with tempo, then hit both.', 'Los dos caballos centrales blancos están flojos. Usa tu dama con tiempo y luego golpea ambos.'),
        moves: uci(TARRASCH_TRAP, 'Qa5+ Bd2 Qe5'),
        why: l(
          'Qa5+ forces the bishop to retreat, then Qe5! attacks both knights. White’s centre looked big, but it was made of pieces without enough defenders.',
          '¡Da5+! obliga al alfil a retroceder y luego ¡De5! ataca ambos caballos. El centro blanco parecía grande, pero estaba hecho de piezas sin suficientes defensores.',
        ),
        arrows: arrows('key', 'd8a5 a5e5'),
        marks: marks('weak', 'd4 e4'),
      },
      {
        kind: 'puzzle',
        fen: WINAWER_MATE,
          before: WINAWER_MATE_LAST,
        text: l('White’s queen is about to raid g7 while the king sits in the centre. Punish the greed.', 'La dama blanca está a punto de saquear g7 con el rey en el centro. Castiga la avaricia.'),
        moves: uci(WINAWER_MATE, 'Nxd4 Qxg7 Nxc2+ Ke2 Qd3'),
        why: l(
          'Nxd4! wins the pawn and lands the knight on c2 with check. While White’s queen eats g7, Qd3 is mate because the king never escaped the centre.',
          '¡Cxd4! gana el peón y coloca el caballo en c2 con jaque. Mientras la dama blanca se come g7, Dd3 es mate porque el rey nunca escapó del centro.',
        ),
        arrows: arrows('key', 'c6d4 d4c2 d8d3'),
        marks: marks('weak', 'e1 c2'),
      },
      {
        kind: 'puzzle',
        fen: RUBINSTEIN_MATE,
          before: RUBINSTEIN_MATE_LAST,
        text: l('White’s knight has wandered deep into your position. Deliver the mate the pin created.', 'El caballo blanco se internó en tu posición. Da el mate que creó la clavada.'),
        moves: uci(RUBINSTEIN_MATE, 'Bb4'),
        why: l(
          'Bb4 is mate. White grabbed pawns and pieces with the knights while the king stayed undeveloped; the bishop check cannot be blocked or met.',
          'Ab4 es mate. Las blancas tomaron peones y piezas con los caballos mientras el rey seguía sin desarrollar; el jaque del alfil no puede taparse ni responderse.',
        ),
        arrows: arrows('key', 'e7b4'),
      },
      {
        kind: 'concept',
        fen: GREEK,
          before: GREEK_LAST,
        text: l(
          'This is the Greek gift danger. Bishop d3 already sees h7; if White adds Qh5 and Ng5, Bxh7+ can tear open your king. Never let that battery build for free.',
          'Este es el peligro del regalo griego. El alfil de d3 ya ve h7; si las blancas añaden Dh5 y Cg5, Axh7+ puede abrir a tu rey. Nunca dejes construir gratis esa batería.',
        ),
        arrows: [...arrows('threat', 'd3h7 g4h5'), ...arrows('threat', 'g1f3')],
        marks: marks('weak', 'h7'),
      },
      {
        kind: 'puzzle',
        fen: GREEK,
          before: GREEK_LAST,
        text: l('Build the firewall before White’s kingside attack starts.', 'Construye el cortafuegos antes de que empiece el ataque blanco.'),
        moves: uci(GREEK, 'f5'),
        why: l(
          '…f5! blocks the bishop’s road to h7 and attacks e5. Even after en passant, Black opens lines for the cramped pieces and keeps enough cover around the king.',
          '¡…f5! bloquea el camino del alfil a h7 y ataca e5. Incluso tras la captura al paso, las negras abren líneas para sus piezas estrechas y mantienen suficiente cobertura alrededor del rey.',
        ),
        arrows: arrows('key', 'f7f5'),
        marks: marks('key', 'f5 h7'),
      },
      {
        kind: 'quiz',
        fen: GREEK,
          before: GREEK_LAST,
        text: l('What is the common thread in French traps?', '¿Cuál es el hilo común de las trampas francesas?'),
        options: [
          l('White grabs or attacks before development, and the chain tension turns into loose pieces and open lines', 'Las blancas toman o atacan antes del desarrollo, y la tensión de la cadena se convierte en piezas flojas y líneas abiertas'),
          l('Black wins by keeping every pawn fixed and waiting, since White’s space edge collapses by itself', 'Las negras ganan manteniendo fijos todos los peones y esperando, pues la ventaja de espacio blanca se derrumba sola'),
          l('The traps all rely on Black’s light-squared bishop breaking out onto the long diagonal early on', 'Todas las trampas dependen de que el alfil de casillas claras negro salga pronto a la gran diagonal'),
        ],
        answer: 0,
        why: l(
          'The French wall is not passive. It creates tension; when White spends tempos grabbing, your pressure on d4, e5, c3 and h7 suddenly becomes tactical.',
          'El muro francés no es pasivo. Crea tensión; cuando las blancas gastan tiempos tomando, tu presión sobre d4, e5, c3 y h7 se vuelve táctica de repente.',
        ),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: FRENCH_GREEK_WALK, notes: FRENCH_GREEK_NOTES, theirNotes: FRENCH_GREEK_THEIR_NOTES, text: l('Rebuild the Winawer until White’s bishop lands on d3 and the Greek gift looms.', 'Reconstruye la Winawer hasta que el alfil blanco llegue a d3 y aparezca el regalo griego.') },
      {
        kind: 'puzzle',
        fen: GREEK,
          before: GREEK_LAST,
        text: l('Build the firewall, then recapture actively if White accepts the pawn.', 'Construye el cortafuegos y luego recaptura activamente si las blancas aceptan el peón.'),
        moves: uci(GREEK, 'f5 exf6 Rxf6'),
        why: l(
          '…f5! blocks h7 and challenges e5. After exf6, …Rxf6 activates the rook and keeps the king covered — the practical defence, not just the first move.',
          '¡…f5! bloquea h7 y desafía e5. Tras exf6, …Txf6 activa la torre y mantiene cubierto al rey: la defensa práctica completa, no solo la primera jugada.',
        ),
        arrows: [...arrows('key', 'f7f5'), ...arrows('route', 'f8f6')],
        marks: marks('key', 'f5 f6 h7'),
      },
    ],
  },
]
