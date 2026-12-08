import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Learn the Sicilian Defense", Rozman "How to Win at Chess"
// (Najdorf, Alapin and attacking structures), Silman "Reassess Your Chess" (backward pawns
// and support points), and "Openings for Beginners". All teaching text is original.

const START = after('e4 c5')
const START_LAST = lastMoveOf('e4 c5')
const OPEN_OFFER = after('e4 c5 Nf3 d6 d4')
const OPEN_OFFER_LAST = lastMoveOf('e4 c5 Nf3 d6 d4')
const OPEN_TRADE = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4')
const OPEN_TRADE_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4')
const OPEN_DEVELOPED = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3')
const OPEN_DEVELOPED_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3')
const ALAPIN = after('e4 c5 c3')
const ALAPIN_LAST = lastMoveOf('e4 c5 c3')
const NAJDORF = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O')
const NAJDORF_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O')
const NAJDORF_E5 = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7')
const NAJDORF_E5_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7')
const DRAGON = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O')
const DRAGON_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O')
const D5_BREAK = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Kh1 Be6 f4 exf4 Bxf4 Nc6 Qd2')
const D5_BREAK_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Kh1 Be6 f4 exf4 Bxf4 Nc6 Qd2')
const QB6 = after('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4')
const QB6_LAST = lastMoveOf('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4')
const CLOSED = after('e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6')
const CLOSED_LAST = lastMoveOf('e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6')
const ALAPIN_TRAP = after('e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3')
const ALAPIN_TRAP_LAST = lastMoveOf('e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3')
const ROSSOLIMO = after('e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6 Nxe5')
const ROSSOLIMO_LAST = lastMoveOf('e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6 Nxe5')
const WING = after('e4 c5 b4 cxb4 a3')
const WING_LAST = lastMoveOf('e4 c5 b4 cxb4 a3')
const DRAGON_SAC = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O Qa5 Bb3 Rfc8 h4 Ne5 h5 Nc4 Bxc4 Rxc4 Kb1')
const DRAGON_SAC_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Bd7 O-O-O Qa5 Bb3 Rfc8 h4 Ne5 h5 Nc4 Bxc4 Rxc4 Kb1')
const QUEEN_TRAP = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5 b5 Bb3 O-O a3 h6 Bh4 Bb7 Re1 Qb6 Nf3 Nbd7 e5 dxe5 Bxf6')
const QUEEN_TRAP_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5 b5 Bb3 O-O a3 h6 Bh4 Bb7 Re1 Qb6 Nf3 Nbd7 e5 dxe5 Bxf6')

export const SICILIAN_INFO: SystemInfo = {
  id: 'sicilian',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Sicilian Defense', es: 'Defensa Siciliana' },
  tagline: {
    en: 'Trade a flank pawn for the centre — then strike back',
    es: 'Cambia un peón de flanco por el centro, y contraataca',
  },
}

const GAME_START = after('')
const GAME_START_LAST = lastMoveOf('')

const OPEN_LINE = 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O'
const ALAPIN_LINE = 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 e6 O-O Nf6'
const CLOSED_LINE = 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6'
const GRAND_PRIX_LINE = 'e4 c5 f4 Nc6 Nf3 g6 Bb5 Bg7 O-O d6'
const MORRA_LINE = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7'
const MOSCOW_LINE = 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 Re1 Nf6 c3 e6'
const LEVEL1_WALK = 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3'
const LEVEL2_WALK = 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Kh1 Be6 f4 exf4 Bxf4 Nc6 Qd2'
const LEVEL3_WALK = 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3'
const E5_CHOICE = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2')
const E5_CHOICE_LAST = lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2')

const C5_NOTE = l(
  'Attack d4 sideways instead of copying e4. Counterplay begins immediately.',
  'Atacas d4 desde el flanco en vez de copiar e4. El contrajuego empieza de inmediato.',
)
const D6_NOTE = l(
  'd6 guards e5 and keeps your position compact before you commit the central pawns.',
  'd6 protege e5 y mantiene tu posición compacta antes de comprometer los peones centrales.',
)

const OPEN_NOTES = {
  1: C5_NOTE,
  3: D6_NOTE,
  5: l('Trade the flank pawn for White’s centre pawn. That bargain is the Sicilian.', 'Cambia el peón lateral por el peón central blanco. Ese trueque es la Siciliana.'),
  7: l('Develop with tempo: the knight attacks e4 and forces White to defend it.', 'Desarrolla con tempo: el caballo ataca e4 y obliga a las blancas a defenderlo.'),
  9: l('a6 keeps pieces off b5 and prepares …b5. This is the Najdorf move.', 'a6 aleja las piezas de b5 y prepara …b5. Esta es la jugada de la Najdorf.'),
  11: l('Kick the d4 knight now. You accept the d5 hole because your pieces become active.', 'Expulsa ya al caballo de d4. Aceptas el hueco de d5 porque tus piezas se activan.'),
  13: l('Develop the bishop and prepare castling; the king must leave the centre.', 'Desarrolla el alfil y prepara el enroque; el rey debe salir del centro.'),
  15: l('Castle before opening tactics. Your rook is ready for the c- or e-file.', 'Enroca antes de abrir la táctica. Tu torre queda lista para la columna c o e.'),
}
const ALAPIN_NOTES = {
  1: C5_NOTE,
  3: l('Strike the centre before c3 and d4 become White’s ideal pawn pair.', 'Golpea el centro antes de que c3 y d4 se conviertan en la pareja ideal blanca.'),
  5: l('Recapture centrally. Your queen is exposed, but White must first develop around it.', 'Recaptura en el centro. Tu dama queda expuesta, pero las blancas primero deben desarrollarse alrededor.'),
  7: l('Remove White’s central pawn before it gives White a space clamp.', 'Elimina el peón central blanco antes de que dé a las blancas una pinza de espacio.'),
  9: l('Develop toward d4 and e5; pressure, not passivity, answers the Alapin.', 'Desarrolla hacia d4 y e5; la respuesta a la Alapin es presión, no pasividad.'),
  11: l('Pin the knight that defends d4. Every piece joins the central fight.', 'Clava al caballo que defiende d4. Cada pieza se une a la lucha central.'),
  13: l('Open the bishop and solidify the centre; your compact structure is healthy.', 'Abre el alfil y solidifica el centro; tu estructura compacta está sana.'),
  15: l('Finish development and add another attacker to the central squares.', 'Termina el desarrollo y añade otro atacante a las casillas centrales.'),
}
const CLOSED_NOTES = {
  1: C5_NOTE,
  3: l('Develop naturally. Without an open c-file yet, piece pressure comes first.', 'Desarrolla con naturalidad. Sin columna c abierta todavía, primero manda la presión de piezas.'),
  5: l('Fianchetto: the bishop will pressure the centre along the long diagonal.', 'Fianchetta: el alfil presionará el centro por la gran diagonal.'),
  7: l('Complete the dark-square setup before choosing a pawn break.', 'Completa la estructura de casillas negras antes de elegir una ruptura de peones.'),
  9: l('Keep the centre compact and prepare …e6, …Nge7 or queenside expansion.', 'Mantén el centro compacto y prepara …e6, …Cge7 o expansión en el flanco de dama.'),
}
const GRAND_PRIX_NOTES = {
  1: C5_NOTE,
  3: l('Develop naturally and cover d4; do not panic because f4 looks aggressive.', 'Desarrolla con naturalidad y controla d4; no entres en pánico porque f4 parezca agresiva.'),
  5: l('Fianchetto before the attack starts. The bishop becomes your defensive backbone.', 'Fianchetta antes de que empiece el ataque. El alfil se vuelve tu columna defensiva.'),
  7: l('Finish the dark-square wall. White’s bishop pin cannot hurt your king yet.', 'Completa el muro de casillas negras. La clavada del alfil aún no daña a tu rey.'),
  9: l('Keep e5 guarded and the centre compact before choosing counterplay.', 'Mantén e5 defendida y el centro compacto antes de elegir el contrajuego.'),
}
const MORRA_NOTES = {
  1: C5_NOTE,
  3: l('Trade the flank pawn for White’s centre pawn. That bargain is the Sicilian.', 'Cambia el peón lateral por el peón central blanco. Ese trueque es la Siciliana.'),
  5: l('Take the pawn, but remember the price: your next moves must be disciplined defence.', 'Toma el peón, pero recuerda el precio: tus próximas jugadas deben ser defensa disciplinada.'),
  7: l('Develop and cover e5; never grab more pawns while White leads in development.', 'Desarrolla y cubre e5; nunca tomes más peones mientras las blancas lideran el desarrollo.'),
  9: l('Build a small centre wall: d6 and …e6 keep White’s pieces out.', 'Construye una pequeña muralla central: d6 y …e6 mantienen fuera a las piezas blancas.'),
  11: l('Complete the wall and open the bishop; development beats greed.', 'Completa la muralla y abre el alfil; el desarrollo vence a la avaricia.'),
  13: l('Attack e4 and bring the king one step closer to castling.', 'Ataca e4 y acerca al rey un paso más al enroque.'),
  15: l('Prepare to castle. Once your king is safe, the extra pawn can matter.', 'Prepara el enroque. Cuando tu rey esté seguro, el peón extra puede importar.'),
}
const MOSCOW_NOTES = {
  1: C5_NOTE,
  3: D6_NOTE,
  5: l('Block the check and invite the bishop trade; development matters more than keeping both bishops.', 'Bloquea el jaque e invita al cambio de alfiles; el desarrollo importa más que conservar ambos alfiles.'),
  7: l('Recapture with the queen: it stays active and does not block your pieces.', 'Recaptura con la dama: queda activa y no bloquea a tus piezas.'),
  9: l('Develop toward d4; the open Sicilian may still arrive on your terms.', 'Desarrolla hacia d4; la Siciliana abierta aún puede llegar en tus términos.'),
  11: l('Attack e4 and finish kingside development before opening the game.', 'Ataca e4 y completa el desarrollo de rey antes de abrir la partida.'),
  13: l('Support a later …d5 and keep the position compact.', 'Apoya un posterior …d5 y mantén la posición compacta.'),
}
const LEVEL2_NOTES = {
  1: OPEN_NOTES[1],
  3: OPEN_NOTES[3],
  5: OPEN_NOTES[5],
  7: OPEN_NOTES[7],
  9: OPEN_NOTES[9],
  11: OPEN_NOTES[11],
  13: OPEN_NOTES[13],
  15: OPEN_NOTES[15],
  17: l('Develop the last bishop and connect the rooks; every piece must join before the break.', 'Desarrolla el último alfil y conecta las torres; cada pieza debe participar antes de la ruptura.'),
  19: l('Trade when it opens your pieces; central squares matter more than symmetry.', 'Cambia cuando abra tus piezas; las casillas centrales importan más que la simetría.'),
  21: l('Add pressure to d4 and e5. Now …d5 is a real threat, not a hope.', 'Añade presión a d4 y e5. Ahora …d5 es una amenaza real, no una esperanza.'),
}
const LEVEL3_NOTES = {
  1: ALAPIN_NOTES[1],
  3: ALAPIN_NOTES[3],
  5: ALAPIN_NOTES[5],
  7: ALAPIN_NOTES[7],
  9: ALAPIN_NOTES[9],
  11: ALAPIN_NOTES[11],
}

const OPEN_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White develops, preparing d4 to open the centre — your …d6 guards e5 and keeps everything compact.', 'Las blancas desarrollan, preparando d4 para abrir el centro: tu …d6 guarda e5 y mantiene todo compacto.'),
  4: l('White opens the centre while ahead in development — it costs the centre pawn; your …cxd4 makes the Sicilian bargain.', 'Las blancas abren el centro con ventaja de desarrollo; cuesta el peón central: tu …cxd4 firma el trueque siciliano.'),
  6: l('White recaptures, centralising the knight — dominant but kickable; your …Nf6 develops attacking the e4 pawn.', 'Las blancas recapturan, centralizando el caballo; dominante pero expulsable: tu …Cf6 desarrolla atacando el peón e4.'),
  8: l('White defends e4 and develops — solid, unambitious; your …a6 keeps pieces off b5 and prepares …b5.', 'Las blancas defienden e4 y desarrollan; sólidas, sin ambición: tu …a6 aleja las piezas de b5 y prepara …b5.'),
  10: l('White develops modestly, preparing to castle — no aggression; your …e5 kicks the knight before it settles forever.', 'Las blancas desarrollan modestamente, preparando el enroque; sin agresión: tu …e5 expulsa al caballo antes de que se instale para siempre.'),
  12: l('White retreats the knight, conceding central influence — tempo lost; your …Be7 develops and prepares castling.', 'Las blancas retiran el caballo, cediendo influencia central; tiempo perdido: tu …Ae7 desarrolla y prepara el enroque.'),
  14: l('White castles into a balanced middlegame — nothing immediate; your …O-O castles before the tactics begin.', 'Las blancas enrocan hacia un medio juego equilibrado; nada inmediato: tu …O-O enroca antes de que empiece la táctica.'),
}

const ALAPIN_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White prepares d4 for the ideal pawn centre — it costs a tempo and blocks the knight; your …d5 strikes before it exists.', 'Las blancas preparan d4 para el centro ideal de peones; cuesta un tiempo y bloquea al caballo: tu …d5 golpea antes de que exista.'),
  4: l('White exchanges, luring your queen out early — but nothing is developed to attack it; your …Qxd5 recaptures centrally.', 'Las blancas cambian, atrayendo a tu dama temprano, pero nada está desarrollado para atacarla: tu …Dxd5 recaptura en el centro.'),
  6: l('White finally builds the centre — but behind in development; your …cxd4 removes it before the clamp appears.', 'Las blancas por fin construyen el centro, pero van detrás en desarrollo: tu …cxd4 lo elimina antes de que aparezca la pinza.'),
  8: l('White recaptures, keeping one central pawn — but d4 becomes a target; your …Nc6 develops attacking it.', 'Las blancas recapturan, conservando un peón central, pero d4 se vuelve objetivo: tu …Cc6 desarrolla atacándolo.'),
  10: l('White develops, forced to defend d4 — passive necessity; your …Bg4 pins the defender.', 'Las blancas desarrollan, obligadas a defender d4; necesidad pasiva: tu …Ag4 clava al defensor.'),
  12: l('White develops quietly, still nursing d4 — slow; your …e6 opens the bishop and solidifies your compact centre.', 'Las blancas desarrollan en calma, aún cuidando d4; lentas: tu …e6 abre el alfil y solidifica tu centro compacto.'),
  14: l('White castles, development nearly level — no attack exists; your …Nf6 finishes development with central pressure.', 'Las blancas enrocan, desarrollo casi igualado; no existe ataque: tu …Cf6 completa el desarrollo con presión central.'),
}

const CLOSED_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White refuses the open fight, keeping the centre closed — it concedes the initiative; your …Nc6 develops naturally, unbothered.', 'Las blancas rechazan la lucha abierta y mantienen el centro cerrado; ceden la iniciativa: tu …Cc6 desarrolla natural, sin molestias.'),
  4: l('White prepares a slow fianchetto — zero central pressure; your …g6 mirrors it, pressuring the centre long-term.', 'Las blancas preparan un fianchetto lento; cero presión central: tu …g6 lo copia, presionando el centro a largo plazo.'),
  6: l('White completes the fianchetto, eyeing the long diagonal — still nothing in the centre; your …Bg7 finishes the dark-square setup.', 'Las blancas completan el fianchetto, mirando la gran diagonal; aún nada en el centro: tu …Ag7 completa la estructura de casillas negras.'),
  8: l('White solidifies behind a house of pawns — passive; your …d6 keeps the centre compact before choosing a break.', 'Las blancas se solidifican tras una casita de peones; pasivas: tu …d6 mantiene el centro compacto antes de elegir una ruptura.'),
}

const GRAND_PRIX_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White announces a kingside pawn storm — but weakens the king and ignores the centre; your …Nc6 develops calmly, covering d4.', 'Las blancas anuncian una tormenta de peones en el rey, pero debilitan su rey e ignoran el centro: tu …Cc6 desarrolla tranquilo, cubriendo d4.'),
  4: l('White develops, preparing the attack — nothing immediate; your …g6 builds the fianchetto wall before the storm.', 'Las blancas desarrollan, preparando el ataque; nada inmediato: tu …g6 construye el muro del fianchetto antes de la tormenta.'),
  6: l('White pins the knight, planning to wreck your structure — the pin cannot hurt yet; your …Bg7 completes the dark-square wall.', 'Las blancas clavan al caballo, planeando arruinar tu estructura; la clavada aún no puede dañar: tu …Ag7 completa el muro de casillas negras.'),
  8: l('White castles before launching the pawn storm — still slow; your …d6 keeps e5 guarded and the centre compact.', 'Las blancas enrocan antes de lanzar la tormenta de peones; aún lento: tu …d6 mantiene e5 guardada y el centro compacto.'),
}

const MORRA_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White offers a pawn for rapid development — the Morra gamble; your …cxd4 accepts, knowing defence must be disciplined.', 'Las blancas ofrecen un peón por desarrollo rápido; la apuesta Morra: tu …cxd4 acepta, sabiendo que la defensa exige disciplina.'),
  4: l('White offers a second pawn for a huge development lead — pure gambling; your …dxc3 takes it and accepts the defensive duty.', 'Las blancas ofrecen un segundo peón por una gran ventaja de desarrollo; puro juego: tu …dxc3 lo toma y acepta el deber defensivo.'),
  6: l('White recaptures, knights flying out — the compensation is real; your …Nc6 develops and covers the e5 square.', 'Las blancas recapturan, caballos volando; la compensación es real: tu …Cc6 desarrolla y cubre la casilla e5.'),
  8: l('White develops both knights, the lead growing — dangerous if you sleep; your …d6 builds the small centre wall.', 'Las blancas desarrollan ambos caballos, la ventaja crece; peligroso si duermes: tu …d6 construye la pequeña muralla central.'),
  10: l('White aims the bishop at f7, the classic gambit threat — your …e6 completes the wall and blocks the diagonal.', 'Las blancas apuntan el alfil a f7, la clásica amenaza de gambito: tu …e6 completa la muralla y bloquea la diagonal.'),
  12: l('White castles, fully mobilised — threats everywhere; your …Nf6 attacks e4 and brings the king nearer castling.', 'Las blancas enrocan, totalmente movilizadas; amenazas por todas partes: tu …Cf6 ataca e4 y acerca al rey al enroque.'),
  14: l('White masses pieces for central pressure — but the attack is running out of steam; your …Be7 prepares to castle into safety.', 'Las blancas amontonan piezas para presión central, pero el ataque se queda sin fuelle: tu …Ae7 prepara enrocar hacia la seguridad.'),
}

const MOSCOW_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White develops, preparing d4 to open the centre — your …d6 guards e5 and keeps everything compact.', 'Las blancas desarrollan, preparando d4 para abrir el centro: tu …d6 guarda e5 y mantiene todo compacto.'),
  4: l('White checks, forcing a response — but offers a bishop trade instead of a fight; your …Bd7 blocks and invites the exchange.', 'Las blancas dan jaque, forzando respuesta, pero ofrecen cambio de alfiles en vez de lucha: tu …Ad7 tapa e invita al cambio.'),
  6: l('White exchanges, surrendering the bishop pair for speed — your …Qxd7 recaptures actively, unblocking your pieces.', 'Las blancas cambian, entregando la pareja de alfiles por velocidad: tu …Dxd7 recaptura activa, desbloqueando tus piezas.'),
  8: l('White castles fast, ahead in development — but with no targets; your …Nc6 develops toward the centre.', 'Las blancas enrocan rápido, por delante en desarrollo, pero sin objetivos: tu …Cc6 desarrolla hacia el centro.'),
  10: l('White overprotects e4, preparing central play — slow; your …Nf6 attacks e4 and finishes kingside development.', 'Las blancas sobreprotegen e4, preparando juego central; lentas: tu …Cf6 ataca e4 y completa el desarrollo de rey.'),
  12: l('White prepares d4 with pawn support — a tempo spent quietly; your …e6 keeps it compact, backing a later …d5.', 'Las blancas preparan d4 con apoyo de peón; un tiempo gastado en calma: tu …e6 lo mantiene compacto, apoyando un …d5 posterior.'),
}

const LEVEL2_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White develops, preparing d4 to open the centre — your …d6 guards e5 and keeps everything compact.', 'Las blancas desarrollan, preparando d4 para abrir el centro: tu …d6 guarda e5 y mantiene todo compacto.'),
  4: l('White opens the centre while ahead in development — it costs the centre pawn; your …cxd4 makes the Sicilian bargain.', 'Las blancas abren el centro con ventaja de desarrollo; cuesta el peón central: tu …cxd4 firma el trueque siciliano.'),
  6: l('White recaptures, centralising the knight — dominant but kickable; your …Nf6 develops attacking the e4 pawn.', 'Las blancas recapturan, centralizando el caballo; dominante pero expulsable: tu …Cf6 desarrolla atacando el peón e4.'),
  8: l('White defends e4 and develops — solid, unambitious; your …a6 keeps pieces off b5 and prepares …b5.', 'Las blancas defienden e4 y desarrollan; sólidas, sin ambición: tu …a6 aleja las piezas de b5 y prepara …b5.'),
  10: l('White develops modestly, preparing to castle — no aggression; your …e5 kicks the knight before it settles forever.', 'Las blancas desarrollan modestamente, preparando el enroque; sin agresión: tu …e5 expulsa al caballo antes de que se instale para siempre.'),
  12: l('White retreats the knight, conceding central influence — tempo lost; your …Be7 develops and prepares castling.', 'Las blancas retiran el caballo, cediendo influencia central; tiempo perdido: tu …Ae7 desarrolla y prepara el enroque.'),
  14: l('White castles into a balanced middlegame — nothing immediate; your …O-O castles before the tactics begin.', 'Las blancas enrocan hacia un medio juego equilibrado; nada inmediato: tu …O-O enroca antes de que empiece la táctica.'),
  16: l('White sidesteps the long diagonal, preparing f4 — slow attacking buildup; your …Be6 develops the last piece and connects your rooks.', 'Las blancas se apartan de la gran diagonal, preparando f4; preparación lenta: tu …Ae6 desarrolla la última pieza y conecta tus torres.'),
  18: l('White launches the pawn storm — but it tears open the centre you control; your …exf4 trades and opens your pieces.', 'Las blancas lanzan la tormenta de peones, pero abren el centro que tú controlas: tu …exf4 cambia y abre tus piezas.'),
  20: l('White recaptures, bishop active — but the centre now belongs to your pieces; your …Nc6 pressures d4 and e5, threatening …d5.', 'Las blancas recapturan, alfil activo, pero el centro ahora es de tus piezas: tu …Cc6 presiona d4 y e5, amenazando …d5.'),
  22: l('White connects the rooks and eyes your king — too slow; your rehearsed …d5 break is ready to strike back.', 'Las blancas conectan las torres y miran a tu rey; demasiado lento: tu ensayada ruptura …d5 está lista para contraatacar.'),
}

const LEVEL3_THEIR_NOTES = {
  0: l('White claims the centre, freeing queen and bishop — your …c5 attacks the centre sideways instead of copying it.', 'Las blancas toman el centro y liberan dama y alfil: tu …c5 ataca el centro de lado en vez de copiarlo.'),
  2: l('White prepares d4 for the ideal pawn centre — it costs a tempo and blocks the knight; your …d5 strikes before it exists.', 'Las blancas preparan d4 para el centro ideal de peones; cuesta un tiempo y bloquea al caballo: tu …d5 golpea antes de que exista.'),
  4: l('White exchanges, luring your queen out early — but nothing is developed to attack it; your …Qxd5 recaptures centrally.', 'Las blancas cambian, atrayendo a tu dama temprano, pero nada está desarrollado para atacarla: tu …Dxd5 recaptura en el centro.'),
  6: l('White finally builds the centre — but behind in development; your …cxd4 removes it before the clamp appears.', 'Las blancas por fin construyen el centro, pero van detrás en desarrollo: tu …cxd4 lo elimina antes de que aparezca la pinza.'),
  8: l('White recaptures, keeping one central pawn — but d4 becomes a target; your …Nc6 develops attacking it.', 'Las blancas recapturan, conservando un peón central, pero d4 se vuelve objetivo: tu …Cc6 desarrolla atacándolo.'),
  10: l('White develops, forced to defend d4 — passive necessity; your …Bg4 pins the defender.', 'Las blancas desarrollan, obligadas a defender d4; necesidad pasiva: tu …Ag4 clava al defensor.'),
  12: l('White attacks your queen with tempo, developing — but the knights are stepping on each other; your …Bxf3 exchange starts the trap.', 'Las blancas atacan tu dama con tempo, desarrollando, pero los caballos se estorban entre sí: tu cambio …Axf3 inicia la trampa.'),
}

const SICILIAN_SETUP: Lesson = {
  id: 'sicilian-setup',
  category: 'systems',
  system: 'sicilian',
  level: 1,
  side: 'b',
  title: l('Build the Sicilian from move one', 'Construye la Siciliana desde la primera jugada'),
  intro: l(
    'The Sicilian is not one memorised branch. You will play one consistent …d6 and Najdorf-flavoured repertoire by hand: first guided, then from memory, then against every common anti-Sicilian.',
    'La Siciliana no es una sola variante memorizada. Jugarás a mano un repertorio coherente con …d6 y sabor Najdorf: primero guiado, luego de memoria y después contra cada antisiciliana común.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(OPEN_LINE),
          before: lastMoveOf(OPEN_LINE),
      text: l(
        'This is your Open Sicilian home: compact centre, knight on f6, bishop on e7, king safe, and the half-open c-file waiting. Build it yourself first.',
        'Esta es tu casa en la Siciliana abierta: centro compacto, caballo en f6, alfil en e7, rey seguro y la columna c semiabierta esperando. Primero constrúyela tú.',
      ),
      marks: marks('key', 'd6 e5 c5'),
    },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'guided', line: OPEN_LINE, notes: OPEN_NOTES, theirNotes: OPEN_THEIR_NOTES, text: l('Play the Open Sicilian setup — follow the arrows and read why Black’s moves work.', 'Juega la estructura de la Siciliana abierta: sigue las flechas y lee por qué funcionan las jugadas negras.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: OPEN_LINE, notes: OPEN_NOTES, theirNotes: OPEN_THEIR_NOTES, text: l('Now the same Open Sicilian from memory.', 'Ahora la misma Siciliana abierta de memoria.') },
    {
      kind: 'quiz',
      fen: after('e4 c5 Nf3'),
          before: lastMoveOf('e4 c5 Nf3'),
      text: l('Why does this repertoire choose 2…d6 before …a6 or …g6?', '¿Por qué este repertorio elige 2…d6 antes que …a6 o …g6?'),
      options: [
        l('It keeps the centre compact, guards e5, and leaves every flavour available for one more move', 'Mantiene el centro compacto, protege e5 y deja todos los sabores disponibles una jugada más'),
        l('It prepares an early …e5 to grab space at once, accepting a weak d5-square before White commits', 'Prepara un …e5 temprano para ganar espacio de inmediato, aceptando una casilla d5 débil antes de que las blancas se definan'),
        l('It frees the c8-bishop for an early …Bg4 pin, which is the main reason to delay …a6 and …g6', 'Libera el alfil de c8 para una clavada temprana con …Ag4, que es la razón principal para retrasar …a6 y …g6'),
      ],
      answer: 0,
      why: l(
        '…d6 is the flexible backbone. White must declare a plan first; then you can choose the Najdorf structure here without giving away extra information.',
        '…d6 es la espina dorsal flexible. Las blancas deben declarar primero un plan; luego puedes elegir aquí la estructura Najdorf sin revelar información extra.',
      ),
      arrows: arrows('key', 'd7d6'),
    },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'guided', line: ALAPIN_LINE, notes: ALAPIN_NOTES, theirNotes: ALAPIN_THEIR_NOTES, text: l('White chooses the Alapin. Follow the arrows: hit the centre before c3–d4 appears.', 'Las blancas eligen la Alapin. Sigue las flechas: golpea el centro antes de que aparezca c3–d4.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: ALAPIN_LINE, notes: ALAPIN_NOTES, theirNotes: ALAPIN_THEIR_NOTES, text: l('The Alapin answer from memory.', 'La respuesta a la Alapin de memoria.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: CLOSED_LINE, notes: CLOSED_NOTES, theirNotes: CLOSED_THEIR_NOTES, text: l('White closes the Sicilian with 2.Nc3. From memory: develop, fianchetto, stay compact.', 'Las blancas cierran la Siciliana con 2.Cc3. De memoria: desarrolla, fianchetta y mantén la compactitud.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: GRAND_PRIX_LINE, notes: GRAND_PRIX_NOTES, theirNotes: GRAND_PRIX_THEIR_NOTES, text: l('White plays the Grand Prix with f4. From memory: build the dark-square wall.', 'Las blancas juegan el Gran Prix con f4. De memoria: construye el muro de casillas negras.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: MORRA_LINE, notes: MORRA_NOTES, theirNotes: MORRA_THEIR_NOTES, text: l('White gambits a pawn with the Smith-Morra. From memory: accept carefully, then build the wall.', 'Las blancas gambetan un peón con la Smith-Morra. De memoria: acepta con cuidado y construye la muralla.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: MOSCOW_LINE, notes: MOSCOW_NOTES, theirNotes: MOSCOW_THEIR_NOTES, text: l('White checks with the Moscow. From memory: trade the bishop, develop, stay solid.', 'Las blancas dan jaque con la Moscú. De memoria: cambia el alfil, desarrolla y mantén la solidez.') },
    {
      kind: 'concept',
      fen: after(OPEN_LINE),
          before: lastMoveOf(OPEN_LINE),
      text: l(
        'You have answered six White tries. The core never changes: compact centre, fast development, pressure on d4, and no greedy pawn hunting before your king is safe.',
        'Respondiste a seis intentos blancos. El núcleo no cambia: centro compacto, desarrollo rápido, presión sobre d4 y nada de cazar peones con avaricia antes de poner seguro al rey.',
      ),
      marks: marks('key', 'd6 e5 c5'),
    },
  ],
}

export const SICILIAN: Lesson[] = [
  SICILIAN_SETUP,
  {
    id: 'sicilian-1',
    category: 'systems',
    system: 'sicilian',
    level: 2,
    side: 'b',
    title: l('Sicilian: fight without copying', 'Siciliana: luchar sin copiar'),
    intro: l(
      'The Sicilian starts an uneven fight on move one. Learn what the c-pawn really buys, what the Open Sicilian means, and how to answer White’s quieter anti-Sicilians.',
      'La Siciliana empieza una lucha desigual desde la primera jugada. Aprende qué compra realmente el peón c, qué significa la Siciliana abierta y cómo responder a las antisicilianas tranquilas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: START,
          before: START_LAST,
        text: l(
          '…c5 does not copy White. It attacks d4 from the side and announces an unbalanced game: you are not defending passively, you are selling symmetry for counterplay.',
          '…c5 no copia a las blancas. Ataca d4 desde el flanco y anuncia una partida desequilibrada: no defiendes pasivamente, vendes la simetría a cambio de contrajuego.',
        ),
        arrows: arrows('threat', 'c5d4'),
        marks: marks('key', 'd4'),
      },
      {
        kind: 'quiz',
        fen: START,
          before: START_LAST,
        text: l('Why is a flank pawn such a strong fighting weapon here?', '¿Por qué un peón de flanco es un arma tan fuerte aquí?'),
        options: [
          l('It stops White from playing d4 at all, so White can never build the classical two-pawn centre', 'Impide por completo que las blancas jueguen d4, así que nunca podrán formar el centro clásico de dos peones'),
          l('If it trades for White’s d-pawn, a side pawn has removed a centre pawn and opened the c-file', 'Si se cambia por el peón d blanco, un peón lateral eliminó un peón central y abrió la columna c'),
          l('It gains queenside space at once, so Black can follow with …b5 and …b4 before White develops', 'Gana espacio en el flanco de dama de inmediato, para seguir con …b5 y …b4 antes de que las blancas se desarrollen'),
        ],
        answer: 1,
        why: l(
          'The Sicilian bargain is asymmetry. Your c-pawn is less central than White’s d-pawn, so when they trade you keep more central influence and gain a half-open file.',
          'El trato siciliano es la asimetría. Tu peón c es menos central que el peón d blanco, así que cuando se cambian conservas más influencia central y ganas una columna semiabierta.',
        ),
        arrows: arrows('key', 'c5d4'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_OFFER,
          before: OPEN_OFFER_LAST,
        text: l('White offers the central trade that defines the Open Sicilian. Take it.', 'Las blancas ofrecen el cambio central que define la Siciliana abierta. Acéptalo.'),
        moves: uci(OPEN_OFFER, 'cxd4'),
        why: l(
          'This is the bargain: your c-pawn disappears, but so does White’s d-pawn. You get a half-open c-file and keep two central pawns against White’s one.',
          'Este es el trato: tu peón c desaparece, pero también el peón d blanco. Obtienes la columna c semiabierta y conservas dos peones centrales contra uno.',
        ),
        arrows: arrows('key', 'c5d4'),
        marks: marks('key', 'c5 d4'),
      },
      {
        kind: 'concept',
        fen: OPEN_TRADE,
          before: OPEN_TRADE_LAST,
        text: l(
          'Look at the centre after the trade. Black still has the d- and e-pawns; White only has the e-pawn. The cost is time: White develops faster and the knight on d4 is active.',
          'Mira el centro tras el cambio. Las negras aún tienen los peones d y e; las blancas solo el peón e. El coste es tiempo: las blancas desarrollan más rápido y el caballo de d4 está activo.',
        ),
        marks: marks('key', 'd6 e7 c5'),
        arrows: arrows('route', 'd4f5'),
      },
      {
        kind: 'concept',
        fen: OPEN_DEVELOPED,
          before: OPEN_DEVELOPED_LAST,
        text: l(
          'White’s reward is piece activity. The knight sits in the middle and Black is behind in development. Your answer is not panic: …Nf6 attacks e4 and makes White spend time defending it.',
          'La recompensa blanca es la actividad. El caballo está en el centro y las negras van retrasadas en desarrollo. Tu respuesta no es pánico: …Cf6 ataca e4 y obliga a las blancas a defenderlo.',
        ),
        arrows: arrows('threat', 'f6e4'),
        marks: marks('key', 'e4 d4'),
      },
      {
        kind: 'quiz',
        fen: OPEN_TRADE,
          before: OPEN_TRADE_LAST,
        text: l('What makes the half-open c-file valuable?', '¿Qué hace valiosa a la columna c semiabierta?'),
        options: [
          l('It gives your queen and rooks a road toward White’s queenside and the c3-square', 'Da a tu dama y torres un camino hacia el flanco de dama blanco y la casilla c3'),
          l('It lets the c8-bishop develop freely, since the c-pawn no longer blocks its diagonal', 'Permite que el alfil de c8 se desarrolle libremente, ya que el peón c ya no bloquea su diagonal'),
          l('It lets Black trade rooks quickly on the c-file and steer toward a safe, simplified endgame', 'Permite a las negras cambiar torres rápidamente en la columna c y dirigirse a un final seguro y simplificado'),
        ],
        answer: 0,
        why: l(
          'Your rook and queen later live on c8, c7 or b6. If White castles long, the same file becomes a battering ram aimed at c3 and the king behind it.',
          'Tu torre y tu dama luego viven en c8, c7 o b6. Si las blancas enrocan largo, esa misma columna se convierte en ariete contra c3 y el rey detrás.',
        ),
        arrows: arrows('route', 'a8c8 c8c3'),
      },
      {
        kind: 'concept',
        fen: ALAPIN,
          before: ALAPIN_LAST,
        text: l(
          '2.c3 is the Alapin: White wants d4 with a pawn recapture, avoiding your open Sicilian. But c3 does not develop a piece and blocks the knight’s best square.',
          '2.c3 es la Alapin: las blancas quieren d4 con recaptura de peón, evitando tu Siciliana abierta. Pero c3 no desarrolla una pieza y bloquea la mejor casilla del caballo.',
        ),
        arrows: arrows('plan', 'd2d4'),
        marks: marks('weak', 'c3'),
      },
      {
        kind: 'quiz',
        fen: ALAPIN,
          before: ALAPIN_LAST,
        text: l('Why answer the Alapin with a quick …d5?', '¿Por qué responder a la Alapin con un rápido …d5?'),
        options: [
          l('White spent a tempo on c3, so Black can fight for the centre before the ideal pawn pair appears', 'Las blancas gastaron un tiempo en c3, así que las negras pueden luchar por el centro antes de que aparezca la pareja ideal de peones'),
          l('It reaches a symmetrical structure where Black can simply copy White’s moves and equalise without risk', 'Lleva a una estructura simétrica en la que las negras pueden copiar las jugadas blancas e igualar sin riesgo'),
          l('It prevents White from ever playing d4, so the c3-pawn becomes a permanently wasted move', 'Impide que las blancas jueguen d4 alguna vez, así que el peón de c3 queda como una jugada perdida para siempre'),
        ],
        answer: 0,
        why: l(
          'Anti-Sicilians are not magic. If White spends time arranging pawns instead of developing, you must use that tempo to strike the centre yourself.',
          'Las antisicilianas no son magia. Si las blancas pierden tiempo ordenando peones en vez de desarrollar, debes usar ese tiempo para golpear tú el centro.',
        ),
        arrows: arrows('key', 'd7d5'),
      },
      {
        kind: 'concept',
        fen: OPEN_DEVELOPED,
          before: OPEN_DEVELOPED_LAST,
        text: l(
          'Now choose a flavour. …a6 is the flexible Najdorf, …g6 is the Dragon with a long-diagonal bishop, and …Nc6 is the Classical path. The first moves are shared; the plans are not.',
          'Ahora elige un sabor. …a6 es la flexible Najdorf, …g6 es la Dragón con un alfil de gran diagonal y …Cc6 es el camino clásico. Las primeras jugadas se comparten; los planes no.',
        ),
        arrows: arrows('plan', 'a7a6 g7g6 b8c6'),
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: LEVEL1_WALK,
        notes: {
          1: OPEN_NOTES[1],
          3: OPEN_NOTES[3],
          5: OPEN_NOTES[5],
          7: OPEN_NOTES[7],
        },
        theirNotes: {
          0: OPEN_THEIR_NOTES[0],
          2: OPEN_THEIR_NOTES[2],
          4: OPEN_THEIR_NOTES[4],
          6: OPEN_THEIR_NOTES[6],
          8: OPEN_THEIR_NOTES[8],
        },
        text: l('Rebuild the Open Sicilian from move one, stopping when White has developed the knight.', 'Reconstruye la Siciliana abierta desde la primera jugada, hasta que las blancas desarrollan el caballo.'),
      },
      {
        kind: 'puzzle',
        fen: OPEN_TRADE,
          before: OPEN_TRADE_LAST,
        text: l('Develop with tempo. Attack the pawn White must now defend.', 'Desarrolla con tempo. Ataca el peón que las blancas ahora deben defender.'),
        moves: uci(OPEN_TRADE, 'Nf6'),
        why: l(
          '…Nf6! develops a piece and attacks e4. White’s lead in development shrinks because the next move is spent defending, not attacking.',
          '¡…Cf6! desarrolla una pieza y ataca e4. La ventaja de desarrollo blanca se reduce porque la próxima jugada se gasta defendiendo, no atacando.',
        ),
        arrows: arrows('threat', 'f6e4'),
        marks: marks('key', 'e4'),
      },
    ],
  },
  {
    id: 'sicilian-2',
    category: 'systems',
    system: 'sicilian',
    level: 3,
    side: 'b',
    title: l('Sicilian: the freeing break', 'Siciliana: la ruptura liberadora'),
    intro: l(
      'Sicilian middlegames are about timing. Learn what …a6 and …e5 really do, why the c-file becomes a race weapon, and when the …d5 break changes everything.',
      'Los medios juegos sicilianos dependen del momento. Aprende qué hacen realmente …a6 y …e5, por qué la columna c se vuelve un arma de carrera y cuándo la ruptura …d5 lo cambia todo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: NAJDORF,
          before: NAJDORF_LAST,
        text: l(
          'The Najdorf’s little …a6 looks slow. It controls b5, prepares …b5, and keeps knights and bishops away from the backward d6-pawn. Small pawn, huge job.',
          'El pequeño …a6 de la Najdorf parece lento. Controla b5, prepara …b5 y mantiene caballos y alfiles lejos del peón atrasado d6. Peón pequeño, trabajo enorme.',
        ),
        marks: marks('key', 'a6 b5'),
        arrows: arrows('plan', 'b7b5'),
      },
      {
        kind: 'quiz',
        fen: NAJDORF,
          before: NAJDORF_LAST,
        text: l('What is the real point of …a6?', '¿Cuál es el verdadero objetivo de …a6?'),
        options: [
          l('It controls b5 and prepares queenside expansion', 'Controla b5 y prepara la expansión en el flanco de dama'),
          l('It prepares …a5–a4, gaining space to cramp White’s queenside', 'Prepara …a5–a4, ganando espacio para asfixiar el flanco de dama blanco'),
          l('It is purely defensive, covering b5 with no attacking follow-up planned', 'Es puramente defensiva: cubre b5 sin ningún plan de ataque posterior'),
        ],
        answer: 0,
        why: l(
          '…a6 is both shield and spear. White pieces cannot use b5 easily, while …b5 can gain space and chase the knight that defends White’s centre.',
          '…a6 es escudo y lanza. Las piezas blancas no pueden usar b5 fácilmente, mientras …b5 gana espacio y expulsa al caballo que defiende el centro blanco.',
        ),
        arrows: arrows('key', 'a6b5'),
      },
      {
        kind: 'concept',
        fen: NAJDORF_E5,
          before: NAJDORF_E5_LAST,
        text: l(
          '…e5 kicks the strong knight, but it leaves the d5-square behind. Sicilian players accept that hole when active pieces and a later …d5 break can erase the damage.',
          '…e5 expulsa al caballo fuerte, pero deja atrás la casilla d5. Los sicilianos aceptan ese hueco cuando las piezas activas y una posterior ruptura …d5 pueden borrar el daño.',
        ),
        marks: [...marks('weak', 'd5'), ...marks('key', 'e5')],
        arrows: arrows('plan', 'd6d5'),
      },
      {
        kind: 'concept',
        fen: DRAGON,
          before: DRAGON_LAST,
        text: l(
          'White has castled long in the Dragon. This is a race, not a siege: your queen and rooks swarm the c-file while White throws pawns at your king. Counterplay is survival.',
          'Las blancas enrocaron largo en la Dragón. Es una carrera, no un asedio: tu dama y torres invaden la columna c mientras las blancas lanzan peones contra tu rey. El contrajuego es supervivencia.',
        ),
        arrows: [...arrows('route', 'd8a5'), ...arrows('plan', 'b7b5 a7a6')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: DRAGON,
          before: DRAGON_LAST,
        text: l('Why is passive defence usually losing in opposite-side castling?', '¿Por qué la defensa pasiva suele perder con enroques opuestos?'),
        options: [
          l('The attacks are pawn races; the side that only defends arrives too late', 'Los ataques son carreras de peones; quien solo defiende llega demasiado tarde'),
          l('Black’s king is safer, so slow manoeuvring gives White no real attacking chances', 'El rey negro está más seguro, así que maniobrar lentamente no da a las blancas verdaderas opciones de ataque'),
          l('Trading pieces early stops the attack, so Black should simply exchange everything', 'Cambiar piezas pronto detiene el ataque, así que las negras deberían cambiarlo todo sin más'),
        ],
        answer: 0,
        why: l(
          'You cannot build a wall against a pawn storm forever. You need your own threats on the c-file and in the centre so White must spend moves defending too.',
          'No puedes construir un muro eterno contra una avalancha de peones. Necesitas tus propias amenazas en la columna c y el centro para que las blancas también gasten tiempos defendiendo.',
        ),
        arrows: arrows('threat', 'h2h4 g2g4'),
      },
      {
        kind: 'puzzle',
        fen: D5_BREAK,
          before: D5_BREAK_LAST,
        text: l('Your pieces are developed and the backward pawn is ready to vanish. Find the jailbreak.', 'Tus piezas están desarrolladas y el peón atrasado está listo para desaparecer. Encuentra la fuga.'),
        moves: uci(D5_BREAK, 'd5'),
        why: l(
          '…d5! erases the backward pawn, opens your bishops, and challenges e4 before White can clamp d5. Timing is everything: too early, the same move just loses a pawn.',
          '¡…d5! borra el peón atrasado, abre tus alfiles y desafía e4 antes de que las blancas controlen d5. El momento lo es todo: demasiado pronto, la misma jugada solo pierde un peón.',
        ),
        arrows: arrows('key', 'd6d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QB6,
          before: QB6_LAST,
        text: l('White’s knight and b-pawn are both loose. Use the queen to attack both.', 'El caballo y el peón b blancos están flojos. Usa la dama para atacar ambos.'),
        moves: uci(QB6, 'Qb6'),
        why: l(
          '…Qb6! attacks d4 and b2. This is not a cheap trick by itself: it forces White to solve two problems and often costs the move Nb3 or another tempo.',
          '¡…Db6! ataca d4 y b2. No es un truco barato por sí solo: obliga a las blancas a resolver dos problemas y a menudo cuesta la jugada Cb3 u otro tiempo.',
        ),
        arrows: arrows('threat', 'b6d4 b6b2'),
        marks: marks('weak', 'b2 d4'),
      },
      {
        kind: 'concept',
        fen: CLOSED,
          before: CLOSED_LAST,
        text: l(
          'If White refuses d4 with the Closed Sicilian, do not play by rote. There is no open c-file yet. Expand with …a6 and …b5, or prepare a central …d5 strike.',
          'Si las blancas rechazan d4 con la Siciliana cerrada, no juegues por inercia. Aún no hay columna c abierta. Expándete con …a6 y …b5, o prepara el golpe central …d5.',
        ),
        arrows: arrows('plan', 'a7a6 b7b5 d7d5'),
        marks: marks('key', 'd5 b5'),
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: LEVEL2_WALK,
        notes: LEVEL2_NOTES,
        theirNotes: LEVEL2_THEIR_NOTES,
        text: l('Replay the whole Najdorf road until the …d5 break is ready. Stop and look at the key position.', 'Repite todo el camino Najdorf hasta que la ruptura …d5 esté lista. Detente y observa la posición clave.'),
      },
      {
        kind: 'puzzle',
        fen: E5_CHOICE,
          before: E5_CHOICE_LAST,
        text: l('The knight dominates the centre. Kick it before it settles forever.', 'El caballo domina el centro. Expúlsalo antes de que se instale para siempre.'),
        moves: uci(E5_CHOICE, 'e5'),
        why: l(
          '…e5! drives the knight away and gives your pieces room. The d5 hole is real, but active play and the later …d5 break are the compensation.',
          '¡…e5! expulsa al caballo y da espacio a tus piezas. El hueco de d5 es real, pero el juego activo y la posterior ruptura …d5 son la compensación.',
        ),
        arrows: arrows('key', 'e7e5'),
        marks: marks('weak', 'd5'),
      },
    ],
  },
  {
    id: 'sicilian-3',
    category: 'systems',
    system: 'sicilian',
    level: 4,
    side: 'b',
    title: l('Sicilian traps and counterpunches', 'Trampas y contragolpes sicilianos'),
    intro: l(
      'The Sicilian punishes greed at speed. These tactics come straight from its structures: loose knights, the e4-pawn, the c-file, and White’s king behind c3.',
      'La Siciliana castiga la avaricia a toda velocidad. Estas tácticas nacen de sus estructuras: caballos flojos, el peón e4, la columna c y el rey blanco detrás de c3.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DRAGON_SAC,
          before: DRAGON_SAC_LAST,
        text: l(
          'Most Sicilian traps punish greed. White grabs a pawn, queen or piece before finishing development, and your open lines suddenly matter. Look for loose knights and the king behind c3.',
          'La mayoría de las trampas sicilianas castigan la avaricia. Las blancas toman un peón, dama o pieza antes de terminar el desarrollo, y tus líneas abiertas cobran importancia. Busca caballos flojos y al rey detrás de c3.',
        ),
        marks: marks('weak', 'c3 b2'),
        arrows: arrows('route', 'a5c3 c4c3'),
      },
      {
        kind: 'puzzle',
        fen: ALAPIN_TRAP,
          before: ALAPIN_TRAP_LAST,
        text: l('White attacks your queen but forgets the pin. Take the loose knight first.', 'Las blancas atacan tu dama pero olvidan la clavada. Toma primero el caballo flojo.'),
        moves: uci(ALAPIN_TRAP, 'Bxf3 Nxd5 Bxd1'),
        why: l(
          'Bxf3! removes the knight. If White greedily takes your queen, Bxd1 takes theirs first; Black emerges with an extra minor piece. Loose queens need loose-piece awareness.',
          '¡Axf3! elimina el caballo. Si las blancas toman tu dama con avaricia, Axd1 toma primero la suya; las negras quedan con pieza menor de más. Las damas flojas exigen vigilar piezas flojas.',
        ),
        arrows: arrows('key', 'g4f3 f3d1'),
      },
      {
        kind: 'puzzle',
        fen: ROSSOLIMO,
          before: ROSSOLIMO_LAST,
        text: l('White just grabbed the e5-pawn with the knight. Show why greed loses.', 'Las blancas acaban de tomar el peón e5 con el caballo. Muestra por qué la avaricia pierde.'),
        moves: uci(ROSSOLIMO, 'Bxe5'),
        why: l(
          'The fianchetto bishop was already watching e5. White’s knight captured a pawn but had no defender, so Black simply wins a piece.',
          'El alfil fianchettado ya vigilaba e5. El caballo blanco capturó un peón pero no tenía defensor, así que las negras simplemente ganan una pieza.',
        ),
        arrows: arrows('key', 'g7e5'),
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: WING,
          before: WING_LAST,
        text: l('The wing gambit pulls your pawn sideways. Answer flank play with the centre.', 'El gambito de ala desvía tu peón hacia el flanco. Responde al juego lateral con el centro.'),
        moves: uci(WING, 'd5'),
        why: l(
          '…d5! is the punishment. White is spending moves on the rim, so you open the centre before the queenside pawns become a real attack.',
          '¡…d5! es el castigo. Las blancas gastan tiempos en el borde, así que abres el centro antes de que los peones de dama se vuelvan un ataque real.',
        ),
        arrows: arrows('key', 'd7d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: DRAGON_SAC,
          before: DRAGON_SAC_LAST,
        text: l('White’s king hides behind the c3-knight. Rip the wall open with the Dragon exchange sacrifice.', 'El rey blanco se esconde detrás del caballo de c3. Rompe el muro con el sacrificio de calidad de la Dragón.'),
        moves: uci(DRAGON_SAC, 'Rxc3'),
        why: l(
          'Rxc3! gives rook for knight, but bxc3 leaves White’s king facing your queen and rooks on broken pawns. In the Dragon this is a plan, not a random sacrifice.',
          '¡Txc3! entrega torre por caballo, pero bxc3 deja al rey blanco frente a tu dama y torres con peones rotos. En la Dragón es un plan, no un sacrificio aleatorio.',
        ),
        arrows: arrows('key', 'c4c3'),
        marks: marks('weak', 'c3 b2 a3'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_TRAP,
          before: QUEEN_TRAP_LAST,
        text: l('White can take your knight on d7. First take the bishop, then chase the greedy queen.', 'Las blancas pueden tomar tu caballo de d7. Toma primero el alfil y luego persigue a la dama avara.'),
        moves: uci(QUEEN_TRAP, 'Bxf6 Qxd7 Rfd8'),
        why: l(
          'Bxf6! is a queen trap. If Qxd7, Rfd8 pins the queen to the d-file; the escape squares are covered by Black’s pieces, and White must pay heavily to save her.',
          '¡Axf6! es una trampa de dama. Si Dxd7, Tfd8 clava a la dama en la columna d; las casillas de escape están cubiertas por las piezas negras y salvarla cuesta muy caro.',
        ),
        arrows: arrows('key', 'e7f6 f8d8'),
        marks: marks('weak', 'd7'),
      },
      {
        kind: 'quiz',
        fen: QUEEN_TRAP,
          before: QUEEN_TRAP_LAST,
        text: l('What do these Sicilian traps have in common?', '¿Qué tienen en común estas trampas sicilianas?'),
        options: [
          l('White grabs material or space before development, and Black answers through open lines', 'Las blancas toman material o espacio antes del desarrollo, y las negras responden por líneas abiertas'),
          l('White’s king is stuck in the centre, so Black’s attack always lands on an uncastled king', 'El rey blanco queda atrapado en el centro, así que el ataque negro siempre cae sobre un rey sin enrocar'),
          l('Black traps a piece on the queenside after White ignores the …b5–b4 pawn advance', 'Las negras atrapan una pieza en el flanco de dama después de que las blancas ignoran el avance …b5–b4'),
        ],
        answer: 0,
        why: l(
          'The Sicilian’s imbalance is fuel. When White spends time grabbing, your half-open files, active bishops and central breaks become tactical weapons.',
          'El desequilibrio siciliano es combustible. Cuando las blancas gastan tiempo tomando, tus columnas semiabiertas, alfiles activos y rupturas centrales se vuelven armas tácticas.',
        ),
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: LEVEL3_WALK,
        notes: LEVEL3_NOTES,
        theirNotes: LEVEL3_THEIR_NOTES,
        text: l('Rebuild the Alapin line until White attacks your queen. This is where the loose-piece trap begins.', 'Reconstruye la línea Alapin hasta que las blancas atacan tu dama. Aquí empieza la trampa de la pieza floja.'),
      },
      {
        kind: 'puzzle',
        fen: after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5'),
          before: lastMoveOf('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5'),
        text: l('White’s bishop on c4 is exposed. Expand with tempo before castling.', 'El alfil blanco de c4 está expuesto. Expándete con tempo antes de enrocar.'),
        moves: uci(after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 O-O Be7 Bg5'), 'b5'),
        why: l(
          '…b5! gains space and hits the bishop before White completes the attacking setup. In the Sicilian, queenside expansion is often a tactical move.',
          '¡…b5! gana espacio y golpea al alfil antes de que las blancas completen el ataque. En la Siciliana, la expansión de dama suele ser una jugada táctica.',
        ),
        arrows: arrows('key', 'b7b5'),
        marks: marks('key', 'b5'),
      },
    ],
  },
]
