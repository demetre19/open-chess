import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: GothamChess "Slav Defense in 10 minutes" (transcript
// slav__cs54KXnGc-0), Levy Rozman "How to Win at Chess" volumes 1–2, and
// "Chess Openings for Beginners". All teaching text is original.

const SLAV_START = after('d4 d5 c4 c6')
const SLAV_START_LAST = lastMoveOf('d4 d5 c4 c6')
const SLAV_MAIN = after('d4 d5 c4 c6 Nf3 Nf6 Nc3')
const SLAV_MAIN_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3')
const SLAV_QUIET = after('d4 d5 c4 c6 Nf3 Nf6 e3')
const SLAV_QUIET_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 e3')
const SLAV_QUIET_BF5 = after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5')
const SLAV_QUIET_BF5_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5')
const SLAV_QB3 = after('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3')
const SLAV_QB3_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3')
const SLAV_EXCHANGE = after('d4 d5 c4 c6 cxd5 cxd5')
const SLAV_EXCHANGE_LAST = lastMoveOf('d4 d5 c4 c6 cxd5 cxd5')
const SLAV_OPEN = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4')
const SLAV_OPEN_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4')
const GELLER = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4')
const GELLER_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4')
const A4_REPLY = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4')
const A4_REPLY_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4')
const A4_MODEL = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4')
const A4_MODEL_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4')
const B4_POSITION = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4')
const B4_POSITION_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4')
const EXCHANGE_QB3 = after('d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3')
const EXCHANGE_QB3_LAST = lastMoveOf('d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3')
const NB1_POSITION = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1')
const NB1_POSITION_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1')
const GREEDY_BXC4 = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1 Ba6 Bxc4')
const GREEDY_BXC4_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 b5 a4 b4 Nb1 Ba6 Bxc4')
const CENTRAL_COMBO = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4')
const CENTRAL_COMBO_LAST = lastMoveOf('d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4')
const INITIAL = after('')
const INITIAL_LAST = lastMoveOf('')

const SLAV_MAIN_LINE = 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O'
const SLAV_MAIN_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Develop the knight and keep the central tension flexible.', 'Desarrolla el caballo y mantén flexible la tensión central.'),
  7: l('Release the tension when it costs White time to recover the pawn.', 'Libera la tensión cuando recuperar el peón cuesta tiempo a las blancas.'),
  9: l('The bishop escapes before …e6 closes the door.', 'El alfil escapa antes de que …e6 cierre la puerta.'),
  11: l('Now build the wall; the bishop is already active outside.', 'Ahora construye el muro; el alfil ya está activo fuera.'),
  13: l('Pin the knight and finish development with pressure, not greed.', 'Clava al caballo y termina el desarrollo con presión, no con avaricia.'),
  15: l('Castle: your king is safe and the queenside majority becomes a later plan.', 'Enroca: tu rey está seguro y la mayoría de dama será un plan posterior.'),
}
const SLAV_QUIET_LINE = 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Be2 Bd6 O-O O-O'
const SLAV_QUIET_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Develop the knight and keep the central tension flexible.', 'Desarrolla el caballo y mantén flexible la tensión central.'),
  7: l('Use White’s quiet move to bring the bishop outside first.', 'Usa la jugada tranquila blanca para sacar primero el alfil.'),
  9: l('Now close the wall; the bishop is already outside.', 'Ahora cierra el muro; el alfil ya está fuera.'),
  11: l('Develop the bishop actively, facing the centre instead of hiding on e7.', 'Desarrolla el alfil con actividad, mirando al centro en vez de esconderlo en e7.'),
  13: l('Castle, then choose …Nbd7 and a central break.', 'Enroca y luego elige …Cbd7 y una ruptura central.'),
}
const SLAV_EXCHANGE_LINE = 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Nf3 e6'
const SLAV_EXCHANGE_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Recapture with the pawn and keep a central foothold.', 'Recaptura con el peón y conserva una base central.'),
  7: l('Develop toward the centre; symmetry does not mean passivity.', 'Desarrolla hacia el centro; la simetría no significa pasividad.'),
  9: l('Add pressure to d4 while completing your queenside development.', 'Añade presión a d4 mientras completas el desarrollo de dama.'),
  11: l('The bishop still escapes before …e6.', 'El alfil sigue escapando antes de …e6.'),
  13: l('Only now close the wall and prepare …Bd6 or …Qb6.', 'Solo ahora cierra el muro y prepara …Ad6 o …Db6.'),
}
const SLAV_QC2_LINE = 'd4 d5 c4 c6 Nf3 Nf6 Qc2 dxc4 Qxc4 Bf5 e3 e6 Nc3 Be7 Be2 O-O'
const SLAV_QC2_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Develop the knight and keep the central tension flexible.', 'Desarrolla el caballo y mantén flexible la tensión central.'),
  7: l('Against Qc2, take when the queen must spend time recapturing.', 'Contra Dc2, toma cuando la dama debe gastar tiempo recapturando.'),
  9: l('Develop the bishop actively while the queen is offside.', 'Desarrolla el alfil con actividad mientras la dama está desplazada.'),
  11: l('Build the wall only after the bishop is out.', 'Construye el muro solo después de sacar el alfil.'),
  13: l('Choose safety: the queen on c4 makes …Bb4 less useful.', 'Elige seguridad: la dama en c4 hace menos útil …Ab4.'),
  15: l('Castle and use the open c-file for counterplay later.', 'Enroca y usa después la columna c para contrajuego.'),
}
const SLAV_NF3_LINE = 'd4 d5 Nf3 Nf6 e3 Bf5 c4 c6 Nc3 e6 Be2 Bd6 O-O O-O'
const SLAV_NF3_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Develop the knight when White postpones c4.', 'Desarrolla el caballo cuando las blancas posponen c4.'),
  5: l('Quiet e3 again gives you time to free the bishop.', 'La tranquila e3 otra vez te da tiempo para liberar el alfil.'),
  7: l('When c4 finally comes, answer with the Slav bodyguard.', 'Cuando por fin llega c4, responde con el guardaespaldas eslavo.'),
  9: l('Now close the wall with the bishop already active.', 'Ahora cierra el muro con el alfil ya activo.'),
  11: l('Develop the bishop actively toward the centre.', 'Desarrolla el alfil activamente hacia el centro.'),
  13: l('Castle and only then look for …Nbd7 and central breaks.', 'Enroca y solo después busca …Cbd7 y rupturas centrales.'),
}
const SLAV_QB3_WALK = 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3'
const SLAV_QB3_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Develop the knight and keep the central tension flexible.', 'Desarrolla el caballo y mantén flexible la tensión central.'),
  7: l('Use White’s quiet move to bring the bishop outside first.', 'Usa la jugada tranquila blanca para sacar primero el alfil.'),
}
const SLAV_GELLER_WALK = 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4'
const SLAV_GELLER_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Develop the knight and keep the central tension flexible.', 'Desarrolla el caballo y mantén flexible la tensión central.'),
  7: l('Release the tension when it costs White time to recover the pawn.', 'Libera la tensión cuando recuperar el peón cuesta tiempo a las blancas.'),
}
const SLAV_EXCHANGE_QB3_WALK = 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3'
const SLAV_EXCHANGE_QB3_NOTES = {
  1: l('Take the centre first; every Slav decision starts here.', 'Ocupa primero el centro; toda decisión eslava empieza aquí.'),
  3: l('Guard d5 without blocking your light bishop.', 'Defiende d5 sin bloquear tu alfil claro.'),
  5: l('Recapture with the pawn and keep a central foothold.', 'Recaptura con el peón y conserva una base central.'),
  7: l('Develop toward the centre; symmetry does not mean passivity.', 'Desarrolla hacia el centro; la simetría no significa pasividad.'),
  9: l('Add pressure to d4 while completing your queenside development.', 'Añade presión a d4 mientras completas el desarrollo de dama.'),
  11: l('The bishop still escapes before …e6.', 'El alfil sigue escapando antes de …e6.'),
}


const SLAV_MAIN_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White develops and controls e5 — quiet, nothing threatened; your …Nf6 develops and keeps the central tension flexible.', 'Las blancas desarrollan y controlan e5; tranquilo, nada amenazado: tu …Cf6 desarrolla y mantiene flexible la tensión central.'),
  6: l('White adds pressure on d5 while developing — it invites the capture; your …dxc4 wins a pawn that costs White time to recover.', 'Las blancas añaden presión sobre d5 al desarrollar; invita a la captura: tu …dxc4 gana un peón que cuesta tiempo recuperar.'),
  8: l('White stops …b5 before it exists, spending a tempo instead of developing — your …Bf5 escapes before …e6 closes the door.', 'Las blancas impiden …b5 antes de que exista, gastando un tiempo en vez de desarrollar: tu …Af5 escapa antes de que …e6 cierre la puerta.'),
  10: l('White prepares to recover c4 and solidifies — passive, though; your …e6 builds the wall with the bishop already active outside.', 'Las blancas preparan recuperar c4 y se solidifican; pasivas, eso sí: tu …e6 construye el muro con el alfil ya activo fuera.'),
  12: l('White recovers the pawn with the bishop developed — but b4 and the c-file invite counterplay; your …Bb4 pins with pressure.', 'Las blancas recuperan el peón con el alfil desarrollado, pero b4 y la columna c invitan al contrajuego: tu …Ab4 clava con presión.'),
  14: l('White castles, compact and safe — no concrete threat; your …O-O matches it, the queenside majority your later plan.', 'Las blancas enrocan, compactas y seguras; sin amenaza concreta: tu …O-O las iguala, con la mayoría de dama como plan futuro.'),
}

const SLAV_QUIET_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White develops and controls e5 — quiet, nothing threatened; your …Nf6 develops and keeps the central tension flexible.', 'Las blancas desarrollan y controlan e5; tranquilo, nada amenazado: tu …Cf6 desarrolla y mantiene flexible la tensión central.'),
  6: l('White chooses a quiet wall instead of pressure on d5 — slow; your …Bf5 brings the bishop outside first.', 'Las blancas eligen un muro tranquilo en vez de presión sobre d5; lento: tu …Af5 saca primero al alfil.'),
  8: l('White develops toward the centre — no threat to d5 yet; your …e6 closes the wall with the bishop already outside.', 'Las blancas desarrollan hacia el centro; aún sin amenaza sobre d5: tu …e6 cierra el muro con el alfil ya fuera.'),
  10: l('White develops modestly, preparing to castle — passive; your …Bd6 posts the bishop actively, facing the centre.', 'Las blancas desarrollan modestamente, preparando el enroque; pasivas: tu …Ad6 coloca al alfil activo, mirando al centro.'),
  12: l('White castles into a slow maneuvering game — nothing forced; your …O-O castles too, then …Nbd7 and a central break.', 'Las blancas enrocan hacia una partida lenta de maniobras; nada forzado: tu …O-O enroca también, luego …Cbd7 y una ruptura central.'),
}

const SLAV_EXCHANGE_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White exchanges, heading for a quiet symmetrical squeeze — it releases all central tension; your …cxd5 keeps a foothold.', 'Las blancas cambian, buscando una presión simétrica tranquila; liberan toda la tensión central: tu …cxd5 mantiene un punto de apoyo.'),
  6: l('White develops, pressuring d5 mildly — symmetry needs activity, not copying; your …Nf6 develops toward the centre.', 'Las blancas desarrollan, presionando d5 levemente; la simetría exige actividad, no copia: tu …Cf6 desarrolla hacia el centro.'),
  8: l('White posts the bishop actively outside the chain — slow-burn pressure; your …Nc6 piles onto d4 and completes queenside development.', 'Las blancas colocan el alfil activo fuera de la cadena; presión lenta: tu …Cc6 se amontona sobre d4 y completa el desarrollo de dama.'),
  10: l('White solidifies quietly — no bite in it; your …Bf5 still escapes before …e6 shuts it in.', 'Las blancas se solidifican en calma; sin mordida: tu …Af5 aún escapa antes de que …e6 lo encierre.'),
  12: l('White develops the last knight, controlling e5 — still no threat; your …e6 closes the wall and prepares …Bd6 or …Qb6.', 'Las blancas desarrollan el último caballo, controlando e5; aún sin amenazas: tu …e6 cierra el muro y prepara …Ad6 o …Db6.'),
}

const SLAV_QC2_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White develops and controls e5 — quiet, nothing threatened; your …Nf6 develops and keeps the central tension flexible.', 'Las blancas desarrollan y controlan e5; tranquilo, nada amenazado: tu …Cf6 desarrolla y mantiene flexible la tensión central.'),
  6: l('White defends c4 with the queen to recapture actively — early queen moves cost time; your …dxc4 makes the idea prove itself.', 'Las blancas defienden c4 con la dama para recapturar activas; las salidas tempranas de dama cuestan tiempo: tu …dxc4 obliga a demostrar la idea.'),
  8: l('White recaptures with the queen, centralised but exposed — your …Bf5 develops actively while the queen sits offside.', 'Las blancas recapturan con la dama, centralizada pero expuesta: tu …Af5 desarrolla activo mientras la dama está fuera de juego.'),
  10: l('White solidifies and prepares the bishops — passive; your …e6 builds the wall, the bishop already out.', 'Las blancas se solidifican y preparan los alfiles; pasivas: tu …e6 construye el muro, con el alfil ya fuera.'),
  12: l('White finally develops and pressures d5 — no real threat; your …Be7 chooses safety, since the queen makes …Bb4 pointless.', 'Las blancas por fin desarrollan y presionan d5; sin amenaza real: tu …Ae7 elige seguridad, pues la dama hace inútil …Ab4.'),
  14: l('White completes development quietly — nothing forced; your …O-O castles and eyes the c-file for counterplay.', 'Las blancas completan el desarrollo en calma; nada forzado: tu …O-O enroca y mira la columna c para el contrajuego.'),
}

const SLAV_NF3_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White develops flexibly, postponing c4 — less immediate pressure; your …Nf6 develops and waits for White to commit.', 'Las blancas desarrollan flexible, posponiendo c4; menos presión inmediata: tu …Cf6 desarrolla y espera a que se comprometan.'),
  4: l('White chooses a quiet wall instead of pressure on d5 — slow; your …Bf5 brings the bishop outside first.', 'Las blancas eligen un muro tranquilo en vez de presión sobre d5; lento: tu …Af5 saca primero al alfil.'),
  6: l('White finally challenges d5 — but your bishop already escaped; your …c6 guards d5, the Slav bodyguard.', 'Las blancas por fin desafían d5, pero tu alfil ya escapó: tu …c6 guarda d5, el guardaespaldas eslavo.'),
  8: l('White develops toward the centre — no threat to d5 yet; your …e6 closes the wall with the bishop already outside.', 'Las blancas desarrollan hacia el centro; aún sin amenaza sobre d5: tu …e6 cierra el muro con el alfil ya fuera.'),
  10: l('White develops modestly, preparing to castle — passive; your …Bd6 posts the bishop actively, facing the centre.', 'Las blancas desarrollan modestamente, preparando el enroque; pasivas: tu …Ad6 coloca al alfil activo, mirando al centro.'),
  12: l('White castles into a slow maneuvering game — nothing forced; your …O-O castles too, then …Nbd7 and a central break.', 'Las blancas enrocan hacia una partida lenta de maniobras; nada forzado: tu …O-O enroca también, luego …Cbd7 y una ruptura central.'),
}

const SLAV_QB3_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White develops and controls e5 — quiet, nothing threatened; your …Nf6 develops and keeps the central tension flexible.', 'Las blancas desarrollan y controlan e5; tranquilo, nada amenazado: tu …Cf6 desarrolla y mantiene flexible la tensión central.'),
  6: l('White chooses a quiet wall instead of pressure on d5 — slow; your …Bf5 brings the bishop outside first.', 'Las blancas eligen un muro tranquilo en vez de presión sobre d5; lento: tu …Af5 saca primero al alfil.'),
  8: l('White attacks b7 with an early queen sortie — development neglected; your answer hits back with counterpressure, never passive defence.', 'Las blancas atacan b7 con una salida temprana de dama; desarrollo descuidado: tu respuesta contraataca con contrapresión, nunca defensa pasiva.'),
}

const SLAV_GELLER_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White develops and controls e5 — quiet, nothing threatened; your …Nf6 develops and keeps the central tension flexible.', 'Las blancas desarrollan y controlan e5; tranquilo, nada amenazado: tu …Cf6 desarrolla y mantiene flexible la tensión central.'),
  6: l('White adds pressure on d5 while developing — it invites the capture; your …dxc4 wins a pawn that costs White time to recover.', 'Las blancas añaden presión sobre d5 al desarrollar; invita a la captura: tu …dxc4 gana un peón que cuesta tiempo recuperar.'),
  8: l('White seizes the whole centre at once — the Geller dream, but overextended; your …b5 shield asks it to prove itself.', 'Las blancas toman todo el centro de golpe; el sueño Geller, pero sobreextendido: tu escudo …b5 le exige demostrarse.'),
}

const SLAV_EXCHANGE_QB3_THEIR_NOTES = {
  0: l('White claims the centre and opens the dark bishop — solid but slow to attack; your …d5 meets it head-on.', 'Las blancas toman el centro y abren el alfil negro; sólido pero lento para atacar: tu …d5 le hace frente.'),
  2: l('White attacks d5 with the queen’s gambit — but the c-pawn itself becomes a target; your …c6 guards d5 without blocking the bishop.', 'Las blancas atacan d5 con el gambito de dama, pero el propio peón c se vuelve objetivo: tu …c6 guarda d5 sin bloquear al alfil.'),
  4: l('White exchanges, heading for a quiet symmetrical squeeze — it releases all central tension; your …cxd5 keeps a foothold.', 'Las blancas cambian, buscando una presión simétrica tranquila; liberan toda la tensión central: tu …cxd5 mantiene un punto de apoyo.'),
  6: l('White develops, pressuring d5 mildly — symmetry needs activity, not copying; your …Nf6 develops toward the centre.', 'Las blancas desarrollan, presionando d5 levemente; la simetría exige actividad, no copia: tu …Cf6 desarrolla hacia el centro.'),
  8: l('White posts the bishop actively outside the chain — slow-burn pressure; your …Nc6 piles onto d4 and completes queenside development.', 'Las blancas colocan el alfil activo fuera de la cadena; presión lenta: tu …Cc6 se amontona sobre d4 y completa el desarrollo de dama.'),
  10: l('White solidifies quietly — no bite in it; your …Bf5 still escapes before …e6 shuts it in.', 'Las blancas se solidifican en calma; sin mordida: tu …Af5 aún escapa antes de que …e6 lo encierre.'),
  12: l('White attacks soft b7, stepping onto the c6 knight’s hunting ground — your …Na5 jumps at the queen before the pressure starts.', 'Las blancas atacan el blando b7, pisando el terreno de caza del caballo c6: tu …Ca5 salta sobre la dama antes de que empiece la presión.'),
}

export const SLAV_INFO: SystemInfo = {
  id: 'slav',
  side: 'b',
  family: 'vs-d4',
  name: { en: 'Slav Defence', es: 'Defensa Eslava' },
  tagline: {
    en: 'Hold d5, free the bishop — then counterpunch',
    es: 'Sostén d5, libera el alfil y contraataca',
  },
}

export const SLAV: Lesson[] = [
  {
    id: 'slav-setup',
    category: 'systems',
    system: 'slav',
    level: 1,
    side: 'b',
    title: l('Build the Slav from move one', 'Construye la Eslava desde la primera jugada'),
    intro: l(
      'You will build the Slav with your own hands: guided first, then from memory, then against the five White setups you actually meet.',
      'Construirás la Eslava con tus propias manos: primero guiado, luego de memoria y después contra las cinco estructuras blancas que realmente verás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after(SLAV_MAIN_LINE),
          before: lastMoveOf(SLAV_MAIN_LINE),
        text: l(
          'This is the Slav setup: d5 protected by c6, the light bishop outside, the c4 capture timed, pieces developed and the king safe. Now build it yourself.',
          'Esta es la estructura Eslava: d5 protegido por c6, alfil claro fuera, captura en c4 en el momento justo, piezas desarrolladas y rey seguro. Ahora constrúyela tú.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('key', 'd5c4')],
        marks: marks('key', 'c6 d5 f5 c4'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'guided', line: SLAV_MAIN_LINE, notes: SLAV_MAIN_NOTES, theirNotes: SLAV_MAIN_THEIR_NOTES, text: l('Against the main Nc3 line, follow the arrows and build the Open Slav.', 'Contra la línea principal de Cc3, sigue las flechas y construye la Eslava Abierta.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_MAIN_LINE, notes: SLAV_MAIN_NOTES, theirNotes: SLAV_MAIN_THEIR_NOTES, text: l('Now rebuild the main Open Slav from memory.', 'Ahora reconstruye la Eslava Abierta principal de memoria.') },
      {
        kind: 'quiz',
        fen: SLAV_QUIET,
          before: SLAV_QUIET_LAST,
        text: l('Why does …Bf5 come before …e6 in the Slav?', '¿Por qué …Af5 viene antes que …e6 en la Eslava?'),
        options: [
          l('Because …e6 would trap the bishop behind its own pawns', 'Porque …e6 atraparía al alfil detrás de sus propios peones'),
          l('Because …Bf5 first is needed to stop White’s Qb3 idea', 'Porque …Af5 primero es necesario para frenar la idea Db3 de las blancas'),
          l('Because …Bf5 controls e4, and that alone settles the centre', 'Porque …Af5 controla e4, y eso por sí solo resuelve el centro'),
        ],
        answer: 0,
        why: l(
          'This move order is the Slav’s reward. Develop the bishop actively first, then play …e6; reverse it and your best minor piece becomes a spectator.',
          'Este orden es el premio de la Eslava. Desarrolla primero el alfil activo y luego juega …e6; inviértelo y tu mejor pieza menor se vuelve espectadora.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('threat', 'e7e6')],
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'guided', line: SLAV_QUIET_LINE, notes: SLAV_QUIET_NOTES, theirNotes: SLAV_QUIET_THEIR_NOTES, text: l('White chooses quiet e3. Follow the arrows: bishop outside, wall, active development.', 'Las blancas eligen la tranquila e3. Sigue las flechas: alfil fuera, muro y desarrollo activo.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_QUIET_LINE, notes: SLAV_QUIET_NOTES, theirNotes: SLAV_QUIET_THEIR_NOTES, text: l('The quiet e3 setup from memory.', 'La estructura contra la tranquila e3, de memoria.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_EXCHANGE_LINE, notes: SLAV_EXCHANGE_NOTES, theirNotes: SLAV_EXCHANGE_THEIR_NOTES, text: l('White exchanges early. From memory: symmetry, but never passive.', 'Las blancas cambian pronto. De memoria: simetría, pero nunca pasividad.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_QC2_LINE, notes: SLAV_QC2_NOTES, theirNotes: SLAV_QC2_THEIR_NOTES, text: l('White tries Qc2. From memory: make the queen spend time, then develop actively.', 'Las blancas prueban Dc2. De memoria: haz que la dama gaste tiempo y desarrolla activo.') },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_NF3_LINE, notes: SLAV_NF3_NOTES, theirNotes: SLAV_NF3_THEIR_NOTES, text: l('White postpones c4. From memory: free the bishop, then answer c4 with …c6.', 'Las blancas posponen c4. De memoria: libera el alfil y responde a c4 con …c6.') },
      {
        kind: 'concept',
        fen: after(SLAV_MAIN_LINE),
          before: lastMoveOf(SLAV_MAIN_LINE),
        text: l(
          'You have built the Slav five ways. The constants are …d5, the c6 bodyguard and the bishop outside before …e6; the skill is choosing when …dxc4 is a timing weapon rather than greed.',
          'Construiste la Eslava de cinco maneras. Las constantes son …d5, el guardaespaldas c6 y el alfil fuera antes de …e6; la habilidad es elegir cuándo …dxc4 es arma de tiempo y no avaricia.',
        ),
        marks: marks('key', 'c6 d5 f5'),
      },
    ],
  },
  {
    id: 'slav-1',
    category: 'systems',
    system: 'slav',
    level: 2,
    side: 'b',
    title: l('Slav: hold the centre', 'Eslava: sostén el centro'),
    intro: l(
      'The Slav is the Caro-Kann’s sister against 1.d4: …c6 supports …d5 without locking in the light bishop. Learn the setup, its freedom, and its one loose pawn.',
      'La Eslava es la hermana de la Caro-Kann contra 1.d4: …c6 sostiene …d5 sin encerrar al alfil claro. Aprende la estructura, su libertad y su único peón flojo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SLAV_START,
          before: SLAV_START_LAST,
        text: l(
          'White’s c4 attacks your d5 pawn. …c6 answers with a bodyguard: if cxd5 comes, you recapture with a pawn and keep a central strongpoint instead of drifting backwards.',
          'El c4 blanco ataca tu peón de d5. …c6 responde con un guardaespaldas: si viene cxd5, recapturas con un peón y conservas un punto fuerte central en vez de retroceder.',
        ),
        arrows: [...arrows('threat', 'c4d5'), ...arrows('key', 'c6d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: SLAV_START,
          before: SLAV_START_LAST,
        text: l('Why is …c6 usually the Slav player’s choice rather than …e6?', '¿Por qué …c6 suele ser la elección de la Eslava en lugar de …e6?'),
        options: [
          l('It defends d5 while keeping the c8 bishop outside the pawn chain', 'Defiende d5 manteniendo al alfil de c8 fuera de la cadena'),
          l('It prepares an immediate …dxc4 and holding the pawn with …b5', 'Prepara un …dxc4 inmediato y mantener el peón con …b5'),
          l('It stops White’s Bb5 pins and keeps the e-file closed for safety', 'Impide las clavadas con Ab5 y mantiene cerrada la columna e por seguridad'),
        ],
        answer: 0,
        why: l(
          '…c6 and …e6 both defend d5, but …e6 walls in the light-squared bishop. The Slav’s whole luxury is to develop that bishop actively first. The cost: …c6 uses the b8 knight’s natural square and does not develop a piece.',
          '…c6 y …e6 defienden d5, pero …e6 encierra al alfil de casillas claras. Todo el lujo de la Eslava es desarrollar primero ese alfil con actividad. El coste: …c6 ocupa la casilla natural del caballo de b8 y no desarrolla una pieza.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'e7e6')],
        marks: marks('weak', 'c6'),
      },
      {
        kind: 'concept',
        fen: SLAV_MAIN,
          before: SLAV_MAIN_LAST,
        text: l(
          'The main crossroads. Black can hold with …e6, take with …dxc4, prepare …b5 with …a6, or fianchetto with …g6. This path focuses on the two most system-like ideas: active bishop and well-timed capture.',
          'La encrucijada principal. Las negras pueden sostener con …e6, capturar con …dxc4, preparar …b5 con …a6 o fianchettar con …g6. Esta ruta se centra en las dos ideas más sistemáticas: alfil activo y captura en el momento justo.',
        ),
        arrows: arrows('plan', 'd5c4 e7e6 a7a6'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'concept',
        fen: SLAV_QUIET_BF5,
          before: SLAV_QUIET_BF5_LAST,
        text: l(
          'When White chooses quiet e3, use the free move for …Bf5. After that the bishop lives outside your chain, so …e6 becomes solid development instead of a life sentence.',
          'Cuando las blancas eligen la tranquila e3, usa la jugada libre para …Af5. Después el alfil vive fuera de tu cadena, así que …e6 se convierte en desarrollo sólido y no en una condena perpetua.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'e7e6')],
        marks: marks('key', 'f5'),
      },
      {
        kind: 'puzzle',
        fen: SLAV_QUIET,
          before: SLAV_QUIET_LAST,
        text: l('White has just played the quiet e3. Take the bishop outside before you close the chain.', 'Las blancas acaban de jugar la tranquila e3. Saca el alfil antes de cerrar la cadena.'),
        moves: uci(SLAV_QUIET, 'Bf5'),
        why: l(
          '…Bf5! is the Slav move in its purest form. Because …e6 has not been played, the bishop reaches an active post; only then do you lock the structure with …e6.',
          '¡…Af5! es la jugada eslava en estado puro. Como …e6 aún no se ha jugado, el alfil llega a un puesto activo; solo después cierras la estructura con …e6.',
        ),
        arrows: arrows('key', 'c8f5'),
        marks: marks('key', 'f5'),
      },
      {
        kind: 'concept',
        fen: SLAV_QB3,
          before: SLAV_QB3_LAST,
        text: l(
          'The bishop’s freedom has a price: it no longer guards b7. White’s queen on b3 hits that pawn while c4 presses d5. This is the Slav player’s alarm bell, not a reason to panic.',
          'La libertad del alfil tiene un precio: ya no defiende b7. La dama blanca en b3 golpea ese peón mientras c4 presiona d5. Esta es la alarma del jugador de la Eslava, no un motivo de pánico.',
        ),
        arrows: [...arrows('threat', 'b3b7'), ...arrows('key', 'c4d5')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'quiz',
        fen: SLAV_QB3,
          before: SLAV_QB3_LAST,
        text: l('White asks a double question with Qb3. What is the cleanest answer?', 'Las blancas plantean una doble pregunta con Db3. ¿Cuál es la respuesta más limpia?'),
        options: [
          l('Qb6 — meet the queen and defend b7', 'Qb6 — enfrentar a la dama y defender b7'),
          l('Nbd7 — develop while leaving b7 loose', 'Nbd7 — desarrollar dejando b7 flojo'),
          l('e6 — close the position and ignore the queen', 'e6 — cerrar la posición e ignorar a la dama'),
        ],
        answer: 0,
        why: l(
          '…Qb6! defends b7, contests White’s queen and keeps the central tension. Passive developing moves can lose b7 or concede the initiative. Sometimes the best defence is to challenge the attacker head-on.',
          '¡…Db6! defiende b7, enfrenta a la dama blanca y mantiene la tensión central. Las jugadas pasivas de desarrollo pueden perder b7 o ceder la iniciativa. A veces la mejor defensa es desafiar de frente al atacante.',
        ),
        arrows: arrows('key', 'd8b6'),
        marks: marks('key', 'b6'),
      },
      {
        kind: 'concept',
        fen: SLAV_EXCHANGE,
          before: SLAV_EXCHANGE_LAST,
        text: l(
          'If White exchanges early, do not call it boring and fall asleep. The symmetry hides a race: active knights, bishops outside the chains, and pressure on b2 and b7 decide who gets the initiative.',
          'Si las blancas cambian pronto, no lo llames aburrido ni te duermas. La simetría esconde una carrera: caballos activos, alfiles fuera de las cadenas y presión sobre b2 y b7 deciden quién toma la iniciativa.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('threat', 'd8b6')],
        marks: marks('weak', 'b2 b7'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_QB3_WALK, notes: SLAV_QB3_NOTES, theirNotes: SLAV_QB3_THEIR_NOTES, text: l('Rebuild the quiet Slav until White’s queen steps to b3.', 'Reconstruye la Eslava tranquila hasta que la dama blanca llegue a b3.') },
      {
        kind: 'puzzle',
        fen: SLAV_QB3,
          before: SLAV_QB3_LAST,
        text: l('White’s queen attacks b7 and central tension remains. Play the active defence by hand.', 'La dama blanca ataca b7 y la tensión central sigue. Juega la defensa activa con tu mano.'),
        moves: uci(SLAV_QB3, 'Qb6'),
        why: l(
          '…Qb6! defends b7, challenges White’s queen and keeps d5 firm. The Slav answers pressure with counterpressure, not passivity.',
          '¡…Db6! defiende b7, desafía a la dama blanca y mantiene firme d5. La Eslava responde a la presión con contrapresión, no con pasividad.',
        ),
        arrows: arrows('key', 'd8b6'),
        marks: marks('key', 'b6'),
      },
    ],
  },
  {
    id: 'slav-2',
    category: 'systems',
    system: 'slav',
    level: 3,
    side: 'b',
    title: l('Slav pawn-break plans', 'Planes de ruptura Eslava'),
    intro: l(
      'The Open Slav is not greed: …dxc4 is a timed release of tension. Learn when …b5 is a real resource, why a4 is White’s answer, and how to develop without losing the thread.',
      'La Eslava Abierta no es avaricia: …dxc4 es una liberación medida de la tensión. Aprende cuándo …b5 es un recurso real, por qué a4 es la respuesta blanca y cómo desarrollarte sin perder el hilo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SLAV_OPEN,
          before: SLAV_OPEN_LAST,
        text: l(
          '…dxc4 does not “win a pawn” yet. It releases the central tension, makes White spend time recovering the pawn, and gives Black a queenside majority to use after development catches up.',
          '…dxc4 todavía no “gana un peón”. Libera la tensión central, obliga a las blancas a gastar tiempo recuperándolo y da a las negras una mayoría de dama para usar cuando terminen el desarrollo.',
        ),
        arrows: arrows('key', 'd5c4'),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        fen: GELLER,
          before: GELLER_LAST,
        text: l(
          'The Geller thrust e4 is White’s dream: a broad centre plus easy recovery of the c4 pawn. The antidote is immediate queenside resistance — Black must not admire White’s centre for even one move.',
          'El avance Geller e4 es el sueño blanco: centro amplio y recuperación fácil del peón de c4. El antídoto es resistencia inmediata en el ala de dama: las negras no deben admirar ese centro ni una jugada.',
        ),
        arrows: [...arrows('threat', 'e4e5'), ...arrows('plan', 'b7b5')],
        marks: marks('key', 'b5 c4'),
      },
      {
        kind: 'puzzle',
        fen: GELLER,
          before: GELLER_LAST,
        text: l('White has just seized the centre with e4. Use the c4 pawn as a battering ram’s shield.', 'Las blancas acaban de tomar el centro con e4. Usa el peón de c4 como escudo de tu ariete.'),
        moves: uci(GELLER, 'b5'),
        why: l(
          '…b5! supports c4 and forces White to calculate every advance. e5 can be met by …Nd5, when Black’s queenside mass and central knight compensate for White’s space.',
          '¡…b5! sostiene c4 y obliga a las blancas a calcular cada avance. e5 puede responderse con …Cd5, cuando la masa de dama negra y el caballo central compensan el espacio blanco.',
        ),
        arrows: [...arrows('key', 'b7b5'), ...arrows('route', 'f6d5')],
        marks: marks('key', 'c4 d5'),
      },
      {
        kind: 'quiz',
        fen: A4_REPLY,
          before: A4_REPLY_LAST,
        text: l('White answers …dxc4 with a4. What is the move designed to stop?', 'Las blancas responden a …dxc4 con a4. ¿Qué intenta impedir esa jugada?'),
        options: [
          l('…b5, the pawn move that would protect c4', '…b5, el avance que protegería c4'),
          l('…Bf5, because the bishop no longer has a path', '…Af5, porque el alfil ya no tiene camino'),
          l('Castling, by controlling the eighth rank', 'El enroque, controlando la octava fila'),
        ],
        answer: 0,
        why: l(
          'a4 controls b5 and prepares to challenge it. Black can still develop normally, but should usually treat c4 as temporary: forcing White to spend time is already a success.',
          'a4 controla b5 y prepara atacarlo. Las negras aún pueden desarrollarse normalmente, pero normalmente deben tratar c4 como temporal: obligar a las blancas a gastar tiempo ya es un éxito.',
        ),
        arrows: arrows('threat', 'a4b5'),
        marks: marks('key', 'b5 c4'),
      },
      {
        kind: 'concept',
        fen: A4_MODEL,
          before: A4_MODEL_LAST,
        text: l(
          'The correct a4 script: bishop out first, then …e6, and when White recaptures you have not lost anything. Develop …Bb4 or …Nbd7, castle, and use the half-open queenside files later.',
          'El guion correcto contra a4: primero sale el alfil, luego …e6, y cuando las blancas recapturan no has perdido nada. Desarrolla …Ab4 o …Cbd7, enrócate y usa después las columnas semiabiertas del ala de dama.',
        ),
        arrows: [...arrows('route', 'c8f5'), ...arrows('plan', 'f8b4 b8d7')],
        marks: marks('key', 'f5 c4'),
      },
      {
        kind: 'quiz',
        fen: A4_MODEL,
          before: A4_MODEL_LAST,
        text: l('In the Open Slav, what is the real achievement of …dxc4?', 'En la Eslava Abierta, ¿cuál es el verdadero logro de …dxc4?'),
        options: [
          l('Making White spend time recovering the pawn while Black develops actively', 'Hacer que las blancas gasten tiempo recuperándolo mientras las negras se desarrollan activas'),
          l('Holding the extra c4 pawn with …b5 so White never regains material', 'Mantener el peón extra de c4 con …b5 para que las blancas nunca recuperen material'),
          l('Opening the d-file so the black queen can start pressuring d4 at once', 'Abrir la columna d para que la dama negra presione d4 de inmediato'),
        ],
        answer: 0,
        why: l(
          'Greedy pawn-holding hands White a crushing centre. The strong Slav player uses …dxc4 as a timing weapon: White loses tempi, Black gets the bishop out, castles, then fights for the centre again.',
          'Conservar el peón por avaricia regala a las blancas un centro aplastante. La Eslava fuerte usa …dxc4 como arma de tiempo: las blancas pierden tiempos, las negras sacan el alfil, enrocan y vuelven a luchar por el centro.',
        ),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: B4_POSITION,
          before: B4_POSITION_LAST,
        text: l('White attacks your b5 pawn with a4. Push the chain forward and drive the knight away.', 'Las blancas atacan tu peón de b5 con a4. Empuja la cadena hacia adelante y expulsa al caballo.'),
        moves: uci(B4_POSITION, 'b4'),
        why: l(
          '…b4! is the resource that turns defence into counterplay. White’s knight must retreat, Black gains queenside space, and …Ba6 can next protect the c4 pawn from afar.',
          '¡…b4! es el recurso que convierte defensa en contrajuego. El caballo blanco debe retroceder, las negras ganan espacio en el ala de dama y …Aa6 puede proteger después el peón de c4 desde lejos.',
        ),
        arrows: [...arrows('key', 'b5b4'), ...arrows('route', 'c3b1')],
        marks: marks('key', 'b4 c4'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_GELLER_WALK, notes: SLAV_GELLER_NOTES, theirNotes: SLAV_GELLER_THEIR_NOTES, text: l('Rebuild the Open Slav until White’s Geller centre appears.', 'Reconstruye la Eslava Abierta hasta que aparezca el centro Geller blanco.') },
      {
        kind: 'puzzle',
        fen: GELLER,
          before: GELLER_LAST,
        text: l('White has just built the dream centre. Answer with the pawn shield you rehearsed.', 'Las blancas acaban de construir el centro soñado. Responde con el escudo de peones que ensayaste.'),
        moves: uci(GELLER, 'b5'),
        why: l(
          '…b5! protects c4 and asks White to prove the centre. You are not grabbing material; you are buying time and queenside space.',
          '¡…b5! protege c4 y exige a las blancas demostrar su centro. No estás acumulando material; compras tiempo y espacio en el ala de dama.',
        ),
        arrows: [...arrows('key', 'b7b5'), ...arrows('route', 'f6d5')],
        marks: marks('key', 'b5 c4'),
      },
    ],
  },
  {
    id: 'slav-3',
    category: 'systems',
    system: 'slav',
    level: 4,
    side: 'b',
    title: l('Slav traps and tactics', 'Trampas y táctica Eslava'),
    intro: l(
      'Slav tactics grow from loose queensides and overextended centres. Learn the knight jump that hunts White’s queen, the quiet bishop resource, and the central sacrifice that rips open e4.',
      'La táctica eslava nace de flancos de dama flojos y centros sobreextendidos. Aprende el salto de caballo que caza la dama blanca, el discreto recurso del alfil y el sacrificio central que rompe e4.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: EXCHANGE_QB3,
          before: EXCHANGE_QB3_LAST,
        text: l(
          'In the Exchange Slav, Qb3 looks annoying because b7 is soft. But the queen has stepped onto the c-file knight’s hunting ground. Meet early queen raids actively; do not defend passively forever.',
          'En la Eslava de Cambio, Db3 parece molesta porque b7 está blando. Pero la dama entró en el territorio de caza del caballo de c6. Responde activamente a las salidas tempranas de dama; no defiendas pasivamente siempre.',
        ),
        arrows: [...arrows('threat', 'b3b7'), ...arrows('key', 'c6a5')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'puzzle',
        fen: EXCHANGE_QB3,
          before: EXCHANGE_QB3_LAST,
        text: l('White’s queen is eyeing b7. Jump at the queen before the pressure even starts.', 'La dama blanca mira b7. Salta sobre ella antes de que empiece la presión.'),
        moves: uci(EXCHANGE_QB3, 'Na5'),
        why: l(
          '…Na5! attacks the queen and eyes c4. White must spend a move rescuing the queen, and the pressure on b7 disappears before it becomes real.',
          '¡…Ca5! ataca a la dama y apunta a c4. Las blancas deben gastar una jugada en rescatarla, y la presión sobre b7 desaparece antes de volverse real.',
        ),
        arrows: arrows('key', 'c6a5'),
        marks: marks('key', 'a5 c4'),
      },
      {
        kind: 'concept',
        fen: NB1_POSITION,
          before: NB1_POSITION_LAST,
        text: l(
          'White has driven the knight all the way home, yet c4 still looks doomed because the bishop on f1 can take it. The hidden resource is distant protection: a bishop can guard the pawn without touching it.',
          'Las blancas han obligado al caballo a volver a casa, pero c4 parece condenado porque el alfil de f1 puede tomarlo. El recurso oculto es la protección a distancia: un alfil puede defender el peón sin tocarlo.',
        ),
        arrows: [...arrows('route', 'c8a6'), ...arrows('threat', 'f1c4')],
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: NB1_POSITION,
          before: NB1_POSITION_LAST,
        text: l('Protect your advanced pawn with a quiet bishop move.', 'Protege tu peón avanzado con una jugada tranquila de alfil.'),
        moves: uci(NB1_POSITION, 'Ba6'),
        why: l(
          '…Ba6! guards c4 along the long diagonal. Now Bxc4 simply loses the bishop to …Bxc4, so White must spend even more time untangling.',
          '¡…Aa6! defiende c4 en la gran diagonal. Ahora Axc4 simplemente pierde el alfil tras …Axc4, así que las blancas deben gastar aún más tiempo en desenredarse.',
        ),
        arrows: arrows('key', 'c8a6 a6c4'),
        marks: marks('key', 'a6 c4'),
      },
      {
        kind: 'puzzle',
        fen: GREEDY_BXC4,
          before: GREEDY_BXC4_LAST,
        text: l('White grabbed c4 anyway. Show why your distant guard mattered.', 'Las blancas capturaron c4 de todos modos. Muestra por qué importaba tu guardia a distancia.'),
        moves: uci(GREEDY_BXC4, 'Bxc4'),
        why: l(
          '…Bxc4 wins the bishop. The pawn was never really loose: it was bait on a long diagonal. This is how the Open Slav punishes opponents who grab first and calculate later.',
          '…Axc4 gana el alfil. El peón nunca estuvo realmente indefenso: era cebo en una gran diagonal. Así castiga la Eslava Abierta a quienes capturan primero y calculan después.',
        ),
        arrows: arrows('key', 'a6c4'),
        marks: marks('weak', 'c4'),
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_COMBO,
          before: CENTRAL_COMBO_LAST,
        text: l('White has grabbed a broad centre with e4 while the king is still in the centre. Use the tactical sequence that tears it open.', 'Las blancas han formado un centro amplio con e4 mientras su rey sigue en el centro. Usa la secuencia táctica que lo rompe.'),
        moves: uci(CENTRAL_COMBO, 'Bxe4 fxe4 Nxe4 Bd2 Qxd4 Nxe4 Qxe4+'),
        why: l(
          'The sacrifice is temporary. …Bxe4, …Nxe4 and …Qxd4 strip away the centre; if White carelessly recaptures the knight, …Qxe4+ wins it back with check. The point is destruction and activity, not a free piece.',
          'El sacrificio es temporal. …Axe4, …Cxe4 y …Dxd4 desmantelan el centro; si las blancas recapturan descuidadas el caballo, …Dxe4+ lo recupera con jaque. La clave es destrucción y actividad, no una pieza gratis.',
        ),
        arrows: arrows('key', 'f5e4 f6e4 d8d4'),
        marks: marks('weak', 'e4 d4 e1'),
      },
      {
        kind: 'quiz',
        fen: SLAV_QB3,
          before: SLAV_QB3_LAST,
        text: l('What tactical lesson connects Qb3, a4 and White’s e4 pawn grabs?', '¿Qué lección táctica conecta Db3, a4 y las capturas blancas con e4?'),
        options: [
          l('Every gain of space or material costs time and leaves a square loose', 'Toda ganancia de espacio o material cuesta tiempo y deja una casilla floja'),
          l('Qb3 and a4 mainly target b7, so Black should defend it passively', 'Db3 y a4 apuntan sobre todo a b7, así que las negras deben defenderlo pasivamente'),
          l('White’s extra space always outweighs the tempi spent gaining it', 'El espacio extra de las blancas siempre compensa los tiempos gastados en ganarlo'),
        ],
        answer: 0,
        why: l(
          'The Slav is a counterpunching defence. When White spends moves on Qb3, a4 or a broad pawn centre, ask what became loose: b2, the knight on c3, the c4 square, or the king in the centre.',
          'La Eslava es una defensa de contragolpe. Cuando las blancas gastan jugadas en Db3, a4 o un centro amplio, pregunta qué quedó flojo: b2, el caballo de c3, la casilla c4 o el rey en el centro.',
        ),
        arrows: arrows('threat', 'b3b7 c4d5'),
        marks: marks('weak', 'b2 c3 c4'),
      },
      { kind: 'walk', fen: INITIAL,
          before: INITIAL_LAST, side: 'b', mode: 'recall', line: SLAV_EXCHANGE_QB3_WALK, notes: SLAV_EXCHANGE_QB3_NOTES, theirNotes: SLAV_EXCHANGE_QB3_THEIR_NOTES, text: l('Rebuild the Exchange Slav until Qb3 appears, then remember the counterpunch.', 'Reconstruye la Eslava de Cambio hasta que aparezca Db3 y recuerda el contragolpe.') },
      {
        kind: 'puzzle',
        fen: EXCHANGE_QB3,
          before: EXCHANGE_QB3_LAST,
        text: l('The queen has just stepped onto b3 again. Practice the knight jump until it is automatic.', 'La dama acaba de pisar b3 otra vez. Practica el salto de caballo hasta que sea automático.'),
        moves: uci(EXCHANGE_QB3, 'Na5'),
        why: l(
          '…Na5! is the active answer: hit the queen before b7 becomes a real problem. Counterpunching early is how the Slav punishes queen raids.',
          '¡…Ca5! es la respuesta activa: golpea a la dama antes de que b7 sea un problema real. Contragolpear pronto es como la Eslava castiga las salidas de dama.',
        ),
        arrows: arrows('key', 'c6a5'),
        marks: marks('key', 'a5 c4'),
      },
    ],
  },
]
