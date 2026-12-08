import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Kiril Georgiev, Fighting the London System (primary); GothamChess
// "A Weapon Against the London System" and London-system videos for White's plans. Text is original.

export const ANTI_LONDON_INFO: SystemInfo = {
  id: 'anti-london',
  side: 'b',
  family: 'beat',
  counters: 'london',
  name: { en: 'Fighting the London', es: 'Contra el sistema Londres' },
  tagline: { en: 'Hit b2 and d4, hunt the bishop, keep …e5 alive', es: 'Presiona b2 y d4, caza el alfil y guarda …e5' },
}

const QB6 = after('d4 d5 Bf4 c5 e3 Nc6 Nf3 Nf6 c3 Qb6')
const QB6_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 Nf3 Nf6 c3 Qb6')
const C4TRICK = after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2')
const C4TRICK_LAST = lastMoveOf('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2')
const NH5_TIMING = after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O Nbd2')
const NH5_TIMING_LAST = lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O Nbd2')
const ACCEL_QD7 = after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3')
const ACCEL_QD7_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3')
const E4_BREAK = after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4')
const E4_BREAK_LAST = lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4')
const BD3_TRAP = after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Nh4 Be4 f3')
const BD3_TRAP_LAST = lastMoveOf('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Nh4 Be4 f3')
const LAZY_E5 = after('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6 Nd2')
const LAZY_E5_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6 Nd2')
const GREEDY_B4 = after('d4 d5 Nf3 Nf6 Bf4 c5 dxc5 Nc6 b4')
const GREEDY_B4_LAST = lastMoveOf('d4 d5 Nf3 Nf6 Bf4 c5 dxc5 Nc6 b4')
const ALBIN_E4 = after('d4 d5 Bf4 c5 e4')
const ALBIN_E4_LAST = lastMoveOf('d4 d5 Bf4 c5 e4')
const QUEEN_GREED = after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Ngf3 e6 Qa4 Nd7 Bb5 Rc8 Bxc6 Rxc6 Qxa7')
const QUEEN_GREED_LAST = lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Ngf3 e6 Qa4 Nd7 Bb5 Rc8 Bxc6 Rxc6 Qxa7')

const START = after('')
const START_LAST = lastMoveOf('')
const AL_MAIN = 'd4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Bd3 O-O c3 c5 Nbd2 Nh5'
const AL_MAIN_NOTES = {
  1: l('Develop the knight first. You are ready for both Nf3 and the accelerated Bf4 without changing your plan.', 'Desarrolla primero el caballo. Estás listo tanto para Cf3 como para el acelerado Af4 sin cambiar tu plan.'),
  3: l('Claim d5 before White’s pyramid settles. The pawn gives your fianchetto a solid centre behind it.', 'Toma d5 antes de que la pirámide blanca se asiente. Ese peón da a tu fianchetto un centro sólido detrás.'),
  5: l('Fianchetto now. The g7 bishop will guard your king and pressure d4 after …c5.', 'Fianchetta ahora. El alfil de g7 protegerá a tu rey y presionará d4 tras …c5.'),
  7: l('The bishop completes the shield. You are not copying White; you are preparing a counterattack.', 'El alfil completa el escudo. No copias a las blancas; preparas un contraataque.'),
  9: l('Castle early. Your king must be safe before you open the centre with …c5.', 'Enroca pronto. Tu rey debe estar seguro antes de abrir el centro con …c5.'),
  11: l('Hit d4 now. The London bishop has left the queenside, so the centre pawn is no longer untouchable.', 'Golpea d4 ahora. El alfil londinense dejó el flanco de dama, así que el peón central ya no es intocable.'),
  13: l('White committed the knight to d2. Hunt the London bishop before it retreats or becomes protected.', 'Las blancas comprometieron el caballo en d2. Caza el alfil londinense antes de que retroceda o quede protegido.'),
}
const AL_MAIN_THEIR_NOTES = {
  0: l('White claims central space and prepares the London bishop, but gives you a fixed target; your …Nf6 stays flexible.', 'Las blancas toman espacio central y preparan el alfil londinense, pero te dan un objetivo fijo; tu …Cf6 sigue flexible.'),
  2: l('White develops and controls e5, but spends a tempo before the pyramid; your …d5 fixes a central target.', 'Las blancas desarrollan y controlan e5, pero gastan un tiempo antes de la pirámide; tu …d5 fija un objetivo central.'),
  4: l('White develops the bishop before e3, but abandons b2; your …g6 refuses a passive structure.', 'Las blancas sacan el alfil antes de e3, pero abandonan b2; tu …g6 rechaza una estructura pasiva.'),
  6: l('White supports d4 but narrows the bishop’s retreat; your …Bg7 finishes the kingside shell.', 'Las blancas apoyan d4 pero estrechan la retirada del alfil; tu …Ag7 completa la coraza de rey.'),
  8: l('White develops actively and aims toward h7, but does nothing for d4; your castling comes first.', 'Las blancas desarrollan activamente y apuntan a h7, pero no hacen nada por d4; tu enroque va primero.'),
  10: l('White completes the pyramid and protects d4, yet chooses a slow setup; your …c5 attacks the base.', 'Las blancas completan la pirámide y protegen d4, pero eligen una estructura lenta; tu …c5 ataca la base.'),
  12: l('White develops while backing e4 and f3, but commits before h3; your …Nh5 hunts the bishop.', 'Las blancas desarrollan apoyando e4 y f3, pero se comprometen antes de h3; tu …Ch5 caza al alfil.'),
}
const AL_ACCEL = 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 d5 c3 O-O Bd3 c5 Nbd2 Nh5'
const AL_ACCEL_NOTES = {
  1: l('Same first move. …Nf6 waits to see which London move order White chooses.', 'La misma primera jugada. …Cf6 espera ver qué orden del Londres eligen las blancas.'),
  3: l('The accelerated Bf4 does not change the recipe: fianchetto and keep the position compact.', 'El acelerado Af4 no cambia la receta: fianchetto y posición compacta.'),
  5: l('The bishop comes to g7 before …d5, so your kingside is already organised.', 'El alfil llega a g7 antes de …d5, así que tu flanco de rey ya está organizado.'),
  7: l('Now claim d5. White has spent two moves on Bf4 and e3, so your counterplay is on time.', 'Ahora toma d5. Las blancas gastaron dos tiempos en Af4 y e3, así que tu contrajuego llega a tiempo.'),
  9: l('Castle before touching the centre. Safety first, pressure second.', 'Enroca antes de tocar el centro. Primero seguridad, después presión.'),
  11: l('The same …c5 hit works here too. d4 is the London pawn you keep questioning.', 'El mismo golpe …c5 también funciona aquí. d4 es el peón londinense que sigues interrogando.'),
  13: l('Nbd2 is the signal. Your knight jumps to h5 and asks what White is doing with the bishop.', 'Cbd2 es la señal. Tu caballo salta a h5 y pregunta qué harán las blancas con el alfil.'),
}
const AL_ACCEL_THEIR_NOTES = {
  0: l('White claims central space and prepares the London bishop, but gives you a fixed target; your …Nf6 stays flexible.', 'Las blancas toman espacio central y preparan el alfil londinense, pero te dan un objetivo fijo; tu …Cf6 sigue flexible.'),
  2: l('White accelerates the bishop to stop …e5, but neglects b2 even earlier; your …g6 still builds the compact shell.', 'Las blancas aceleran el alfil para frenar …e5, pero descuidan b2 aún antes; tu …g6 igualmente construye la coraza compacta.'),
  4: l('White supports d4 but narrows the bishop’s retreat; your …Bg7 finishes the kingside shell.', 'Las blancas apoyan d4 pero estrechan la retirada del alfil; tu …Ag7 completa la coraza de rey.'),
  6: l('White develops and guards e5, but reveals the standard setup; your …d5 anchors the centre.', 'Las blancas desarrollan y vigilan e5, pero revelan la estructura estándar; tu …d5 ancla el centro.'),
  8: l('White completes the pyramid and protects d4, yet chooses a slow setup; you castle before touching it.', 'Las blancas completan la pirámide y protegen d4, pero eligen una estructura lenta; tú enrocas antes de tocarla.'),
  10: l('White aims at h7 and finishes development, but ignores queenside pressure; your …c5 questions d4.', 'Las blancas apuntan a h7 y completan el desarrollo, pero ignoran la presión lateral; tu …c5 interroga d4.'),
  12: l('White develops while backing e4 and f3, but commits before h3; your …Nh5 hunts the bishop.', 'Las blancas desarrollan apoyando e4 y f3, pero se comprometen antes de h3; tu …Ch5 caza al alfil.'),
}
const AL_H3 = 'd4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 h3 O-O Be2 c5 c3 b6 Nbd2 Bb7 O-O Nc6'
const AL_H3_NOTES = {
  1: l('Develop the knight and invite White to show the London setup.', 'Desarrolla el caballo e invita a las blancas a mostrar la estructura del Londres.'),
  3: l('Take your share of the centre with …d5.', 'Toma tu parte del centro con …d5.'),
  5: l('Choose the Grünfeld shell: the fianchetto fights the London without needing …e6.', 'Elige la coraza Grünfeld: el fianchetto combate el Londres sin necesitar …e6.'),
  7: l('The g7 bishop is your long-term defender and central spy.', 'El alfil de g7 es tu defensor a largo plazo y tu espía central.'),
  9: l('White spent a move on h3. Castle calmly; the bishop hunt is no longer urgent.', 'Las blancas gastaron un tiempo en h3. Enroca tranquilo; la caza del alfil ya no es urgente.'),
  11: l('Attack d4 with …c5 before White’s pieces coordinate around it.', 'Ataca d4 con …c5 antes de que las piezas blancas se coordinen alrededor.'),
  13: l('Use …b6 to keep c5 alive. Do not release the tension unless you gain something concrete.', 'Usa …b6 para mantener vivo c5. No sueltes la tensión sin ganar algo concreto.'),
  15: l('The second bishop joins from b7, pointing at the centre instead of sitting behind e6.', 'El segundo alfil entra desde b7, apuntando al centro en vez de quedarse detrás de e6.'),
  17: l('Finish development with …Nc6. Now d4 is under real, lasting pressure.', 'Completa el desarrollo con …Cc6. Ahora d4 sufre una presión real y duradera.'),
}
const AL_H3_THEIR_NOTES = {
  0: l('White claims central space and prepares the London bishop, but gives you a fixed target; your …Nf6 stays flexible.', 'Las blancas toman espacio central y preparan el alfil londinense, pero te dan un objetivo fijo; tu …Cf6 sigue flexible.'),
  2: l('White develops and controls e5, but spends a tempo before the pyramid; your …d5 fixes a central target.', 'Las blancas desarrollan y controlan e5, pero gastan un tiempo antes de la pirámide; tu …d5 fija un objetivo central.'),
  4: l('White develops the bishop before e3, but abandons b2; your …g6 refuses a passive structure.', 'Las blancas sacan el alfil antes de e3, pero abandonan b2; tu …g6 rechaza una estructura pasiva.'),
  6: l('White supports d4 but narrows the bishop’s retreat; your …Bg7 finishes the kingside shell.', 'Las blancas apoyan d4 pero estrechan la retirada del alfil; tu …Ag7 completa la coraza de rey.'),
  8: l('White spends a tempo preventing …Nh5 and preserving Bf4, but delays development; you castle calmly.', 'Las blancas gastan un tiempo evitando …Ch5 y conservando Af4, pero retrasan el desarrollo; tú enrocas tranquilo.'),
  10: l('White develops the bishop and prepares castling, but poses no immediate threat; your …c5 hits d4.', 'Las blancas desarrollan el alfil y preparan el enroque, pero no amenazan de inmediato; tu …c5 golpea d4.'),
  12: l('White reinforces the pyramid yet blocks the queen knight; your …b6 supports c5 without releasing tension.', 'Las blancas refuerzan la pirámide pero bloquean al caballo de dama; tu …b6 apoya c5 sin soltar tensión.'),
  14: l('White finally develops toward e4 and c4, but is a tempo slow; your …Bb7 joins the central pressure.', 'Las blancas por fin desarrollan hacia e4 y c4, pero van un tiempo lentas; tu …Ab7 se une a la presión central.'),
  16: l('White secures the king and connects rooks, but has not resolved the centre; your …Nc6 finishes development with pressure.', 'Las blancas aseguran al rey y conectan torres, pero no resuelven el centro; tu …Cc6 completa el desarrollo presionando.'),
}
const AL_QB6 = 'd4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5 Qb6 Qb3 c4'
const AL_QB6_NOTES = {
  1: l('Start with the knight. You still aim for the same compact Grünfeld shell.', 'Empieza con el caballo. Sigues apuntando a la misma coraza compacta Grünfeld.'),
  3: l('Build the d5 point first. Every later hit depends on this central anchor.', 'Construye primero el punto d5. Cada golpe posterior depende de este ancla central.'),
  5: l('The fianchetto keeps your king safe and avoids giving White a fixed target.', 'El fianchetto mantiene seguro a tu rey y evita dar a las blancas un objetivo fijo.'),
  7: l('The bishop belongs on g7 in this system, even when White chooses Be2.', 'El alfil pertenece a g7 en este sistema, aunque las blancas elijan Ae2.'),
  9: l('Castle before starting the counterplay. Never let the centre open with your king at home.', 'Enroca antes del contrajuego. Nunca dejes que el centro se abra con tu rey en casa.'),
  11: l('Challenge d4 immediately. White must now decide how to defend the centre.', 'Desafía d4 de inmediato. Las blancas deben decidir cómo defender el centro.'),
  13: l('Develop with pressure. …Nc6 attacks d4 and prepares the queen sortie.', 'Desarrolla con presión. …Cc6 ataca d4 y prepara la salida de dama.'),
  15: l('White still has no knight on d2. Hit b2 with …Qb6 before the defence is organised.', 'Las blancas aún no tienen caballo en d2. Golpea b2 con …Db6 antes de que organicen la defensa.'),
  17: l('When Qb3 appears, …c4 kicks the queen and wins space with tempo.', 'Cuando aparece Db3, …c4 expulsa a la dama y gana espacio con tempo.'),
}
const AL_QB6_THEIR_NOTES = {
  0: l('White claims central space and prepares the London bishop, but gives you a fixed target; your …Nf6 stays flexible.', 'Las blancas toman espacio central y preparan el alfil londinense, pero te dan un objetivo fijo; tu …Cf6 sigue flexible.'),
  2: l('White develops and controls e5, but spends a tempo before the pyramid; your …d5 fixes a central target.', 'Las blancas desarrollan y controlan e5, pero gastan un tiempo antes de la pirámide; tu …d5 fija un objetivo central.'),
  4: l('White develops the bishop before e3, but abandons b2; your …g6 refuses a passive structure.', 'Las blancas sacan el alfil antes de e3, pero abandonan b2; tu …g6 rechaza una estructura pasiva.'),
  6: l('White supports d4 but narrows the bishop’s retreat; your …Bg7 finishes the kingside shell.', 'Las blancas apoyan d4 pero estrechan la retirada del alfil; tu …Ag7 completa la coraza de rey.'),
  8: l('White develops the bishop and prepares castling, but poses no immediate threat; your castling comes first.', 'Las blancas desarrollan el alfil y preparan el enroque, pero no amenazan de inmediato; tu enroque va primero.'),
  10: l('White castles and completes the setup before defending b2; your …c5 starts the queenside questions.', 'Las blancas enrocan y completan la estructura antes de defender b2; tu …c5 inicia las preguntas laterales.'),
  12: l('White props up d4 but leaves the queen knight at home; your …Nc6 attacks the centre again.', 'Las blancas apuntalan d4 pero dejan en casa al caballo de dama; tu …Cc6 ataca otra vez el centro.'),
  14: l('White seizes the outpost before you can free yourself, but neglects b2; your …Qb6 strikes there.', 'Las blancas toman el puesto antes de que te liberes, pero descuidan b2; tu …Db6 golpea ahí.'),
  16: l('White covers b2 and offers a queen trade, but exposes the queen to your pawn; your …c4 kicks it with tempo.', 'Las blancas cubren b2 y ofrecen el cambio de damas, pero exponen la dama a tu peón; tu …c4 la expulsa con tiempo.'),
}
const AL_JOBAVA = 'd4 Nf6 Nc3 d5 Bf4 g6 e3 Bg7 Qd2 O-O O-O-O c5'
const AL_JOBAVA_NOTES = {
  1: l('The knight move is flexible. Against Nc3 you can still use the same central idea.', 'La jugada de caballo es flexible. Contra Cc3 aún puedes usar la misma idea central.'),
  3: l('Meet the Jobava knight with …d5. Do not let e4 arrive unchallenged.', 'Responde al caballo Jobava con …d5. No permitas que e4 llegue sin oposición.'),
  5: l('Fianchetto anyway. You need fast development because White is preparing a direct attack.', 'Fianchetta igualmente. Necesitas desarrollo rápido porque las blancas preparan un ataque directo.'),
  7: l('The bishop is a defender first here: White’s queen and bishop will aim at h6.', 'Aquí el alfil es primero un defensor: la dama y el alfil blancos apuntarán a h6.'),
  9: l('Castle at once. You cannot waste time when White is clearly going long.', 'Enroca de inmediato. No puedes perder tiempo cuando las blancas irán largo.'),
  11: l('Strike back with …c5 before the h-pawn starts running. Counterplay must come first.', 'Contraataca con …c5 antes de que el peón h empiece a correr. El contrajuego debe llegar primero.'),
}
const AL_JOBAVA_THEIR_NOTES = {
  0: l('White claims central space and prepares the London bishop, but gives you a fixed target; your …Nf6 stays flexible.', 'Las blancas toman espacio central y preparan el alfil londinense, pero te dan un objetivo fijo; tu …Cf6 sigue flexible.'),
  2: l('White chooses the Jobava knight and prepares e4, but blocks the c-pawn; your …d5 stops the centre rolling.', 'Las blancas eligen el caballo Jobava y preparan e4, pero bloquean el peón c; tu …d5 impide que el centro ruede.'),
  4: l('White develops the bishop before e3, but abandons b2; your …g6 refuses a passive structure.', 'Las blancas sacan el alfil antes de e3, pero abandonan b2; tu …g6 rechaza una estructura pasiva.'),
  6: l('White supports the centre before committing the queen, but spends another move inside; your …Bg7 races to safety.', 'Las blancas apoyan el centro antes de comprometer la dama, pero gastan otra jugada dentro; tu …Ag7 corre a seguridad.'),
  8: l('White connects queen and bishop for Bh6, but commits the queen early; your castling cannot wait.', 'Las blancas conectan dama y alfil para Ah6, pero comprometen pronto la dama; tu enroque no puede esperar.'),
  10: l('White declares a kingside pawn storm and invites a race; your …c5 counterpunches before h4 starts.', 'Las blancas anuncian una avalancha contra el rey e invitan a la carrera; tu …c5 contragolpea antes de h4.'),
}
const AL_NH5_QUIZ = after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Bd3 O-O c3 c5 Nbd2')
const AL_NH5_QUIZ_LAST = lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Bd3 O-O c3 c5 Nbd2')
const AL_QB6_QUIZ = after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5')
const AL_QB6_QUIZ_LAST = lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5')

const ANTI_LONDON_SETUP: Lesson = {
  id: 'anti-london-setup',
  category: 'systems',
  system: 'anti-london',
  level: 1,
  side: 'b',
  title: l('Build the anti-London from move one', 'Construye el anti-Londres desde la primera jugada'),
  intro: l(
    'Do not just recognise the anti-London — play it. Build the Grünfeld shell by hand, then repeat it against the move orders London players actually choose.',
    'No reconozcas solo el anti-Londres: juégalo. Construye la coraza Grünfeld con tus manos y repítela contra los órdenes que realmente eligen los jugadores del Londres.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(AL_MAIN),
          before: lastMoveOf(AL_MAIN),
      text: l(
        'This is Black’s anti-London shell: knight on f6, pawn on d5, bishop on g7, king safe, and …c5 pressuring d4. If White commits Nbd2 without h3, …Nh5 hunts the bishop. Now build it yourself.',
        'Esta es la coraza negra anti-Londres: caballo en f6, peón en d5, alfil en g7, rey seguro y …c5 presionando d4. Si las blancas juegan Cbd2 sin h3, …Ch5 caza al alfil. Ahora constrúyela tú.',
      ),
      arrows: [...arrows('plan', 'c7c5 f6h5'), ...arrows('route', 'f8g7')],
      marks: [marks('key', 'd4')[0], marks('key', 'f4')[0]],
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: AL_MAIN, notes: AL_MAIN_NOTES, theirNotes: AL_MAIN_THEIR_NOTES, text: l('Play the whole anti-London against the standard setup — follow the arrows and the reasons.', 'Juega todo el anti-Londres contra la estructura estándar: sigue las flechas y las razones.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_MAIN, notes: AL_MAIN_NOTES, theirNotes: AL_MAIN_THEIR_NOTES, text: l('Now from memory. Same shell, same timing, no arrows.', 'Ahora de memoria. Misma coraza, misma sincronización, sin flechas.') },
    {
      kind: 'quiz',
      fen: AL_QB6_QUIZ,
          before: AL_QB6_QUIZ_LAST,
      text: l('White has delayed Nbd2. Why are …c5 and …Qb6 the correct early punches?', 'Las blancas han retrasado Cbd2. ¿Por qué …c5 y …Db6 son los golpes tempranos correctos?'),
      options: [
        l('They hit d4 and b2 before White’s queen knight can shield them', 'Golpean d4 y b2 antes de que el caballo de dama pueda protegerlos'),
        l('They prepare …c4, gaining space and fixing White’s queenside pawns', 'Preparan …c4, ganando espacio y fijando los peones blancos del flanco de dama'),
        l('They invite Qb3 and a queen trade, giving Black a calm, equal endgame', 'Invitan a Db3 y a un cambio de damas, dando a las negras un final tranquilo e igualado'),
      ],
      answer: 0,
      why: l(
        'Move orders matter. …c5 attacks the centre, and …Qb6 hits b2 exactly while Nb1-d2 is unavailable. When White covers the square earlier, you choose the slower …b6 shell instead.',
        'El orden importa. …c5 ataca el centro y …Db6 golpea b2 justo cuando Cb1-d2 no está disponible. Cuando las blancas cubren antes la casilla, eliges la coraza más lenta con …b6.',
      ),
      arrows: [...arrows('threat', 'b6b2 c6d4'), ...arrows('route', 'd8b6')],
      marks: [marks('weak', 'b2')[0], marks('key', 'd4')[0]],
    },
    {
      kind: 'quiz',
      fen: AL_NH5_QUIZ,
          before: AL_NH5_QUIZ_LAST,
      text: l('Why is …Nh5 correct only after White has committed pieces like Nbd2?', '¿Por qué …Ch5 es correcta solo después de que las blancas comprometan piezas como Cbd2?'),
      options: [
        l('Because after Nbd2 the f4 bishop has no retreat squares and is simply trapped', 'Porque tras Cbd2 el alfil de f4 no tiene casillas de retirada y queda atrapado'),
        l('Because White is less flexible now, and the bishop hunt no longer costs the centre', 'Porque las blancas son menos flexibles y cazar el alfil ya no cuesta el centro'),
        l('Because it clears the long diagonal for the g7 bishop and prepares a quick …e5', 'Porque despeja la gran diagonal para el alfil de g7 y prepara un rápido …e5'),
      ],
      answer: 1,
      why: l(
        'Too early, Be5 or a quick central hit can embarrass the knight. Once White commits Nbd2 or c3, your centre is secure and the hunt for the London bishop is much harder to stop.',
        'Demasiado pronto, Ae5 o un golpe central rápido puede avergonzar al caballo. Cuando las blancas ya jugaron Cbd2 o c3, tu centro está seguro y la caza del alfil es mucho más difícil de frenar.',
      ),
      arrows: [...arrows('route', 'f6h5'), ...arrows('threat', 'h5f4')],
      marks: marks('key', 'f4'),
    },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'guided', line: AL_ACCEL, notes: AL_ACCEL_NOTES, theirNotes: AL_ACCEL_THEIR_NOTES, text: l('White uses the accelerated 2.Bf4 order. Follow the arrows — the recipe survives.', 'Las blancas usan el orden acelerado 2.Af4. Sigue las flechas: la receta sobrevive.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_ACCEL, notes: AL_ACCEL_NOTES, theirNotes: AL_ACCEL_THEIR_NOTES, text: l('The accelerated London from memory. Same shell, different order.', 'El Londres acelerado de memoria. Misma coraza, orden distinto.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_H3, notes: AL_H3_NOTES, theirNotes: AL_H3_THEIR_NOTES, text: l('White spends h3. From memory: keep c5 alive with …b6 and finish development.', 'Las blancas gastan h3. De memoria: mantén vivo c5 con …b6 y completa el desarrollo.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_QB6, notes: AL_QB6_NOTES, theirNotes: AL_QB6_THEIR_NOTES, text: l('White delays Nbd2. From memory: use the …Qb6 timing, then …c4.', 'Las blancas retrasan Cbd2. De memoria: usa el momento de …Db6 y luego …c4.') },
    { kind: 'walk', fen: START,
          before: START_LAST, side: 'b', mode: 'recall', line: AL_JOBAVA, notes: AL_JOBAVA_NOTES, theirNotes: AL_JOBAVA_THEIR_NOTES, text: l('The Jobava knight appears. From memory: develop fast, castle, and hit back with …c5.', 'Aparece el caballo Jobava. De memoria: desarrolla rápido, enroca y contraataca con …c5.') },
    {
      kind: 'concept',
      fen: after(AL_MAIN),
          before: lastMoveOf(AL_MAIN),
      text: l(
        'You have rebuilt the same defence five ways. The setup is …Nf6, …d5, …g6, …Bg7, castling and …c5; the timing is the lesson: …Nh5 when White commits, …Qb6 when d2 is empty, …b6 when h3 is spent.',
        'Reconstruiste la misma defensa de cinco maneras. La estructura es …Cf6, …d5, …g6, …Ag7, enroque y …c5; la sincronización es la lección: …Ch5 si se comprometen, …Db6 si d2 está vacía, …b6 si gastaron h3.',
      ),
      marks: [marks('key', 'g7')[0], marks('key', 'c5')[0], marks('key', 'd5')[0]],
      arrows: arrows('plan', 'f6h5 d8b6 b7b6'),
    },
  ],
}

export const ANTI_LONDON: Lesson[] = [
  ANTI_LONDON_SETUP,
  {
    id: 'anti-london-1',
    category: 'systems',
    system: 'anti-london',
    level: 2,
    side: 'b',
    title: l('Hit the London center', 'Golpea el centro del Londres'),
    intro: l(
      'The London wants a quiet pyramid. Do not admire it: attack d4 with …c5, attack loose b2 with …Qb6, and keep a central break ready.',
      'El Londres quiere una pirámide tranquila. No la admires: ataca d4 con …c5, presiona el vulnerable b2 con …Db6 y guarda una ruptura central.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5'),
          before: lastMoveOf('d4 d5 Bf4 c5'),
        text: l(
          'Meet the bishop sortie with …c5 at once. The London bishop has left the queenside, so d4 is no longer a quiet rock: it is your first target.',
          'Responde a la salida del alfil con …c5 de inmediato. El alfil del Londres dejó el flanco de dama, así que d4 ya no es una roca tranquila: es tu primer objetivo.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: QB6,
          before: QB6_LAST,
        text: l(
          '…Nc6, …Nf6 and …Qb6 create a crossfire. The queen hits b2, while the knight and c-pawn keep asking questions about d4. White must defend before finishing the pyramid.',
          '…Cc6, …Cf6 y …Db6 crean un fuego cruzado. La dama ataca b2, mientras el caballo y el peón c siguen preguntando por d4. Las blancas deben defender antes de cerrar la pirámide.',
        ),
        arrows: [...arrows('threat', 'b6b2 b6d4 c6d4'), ...arrows('route', 'd8b6')],
        marks: [marks('weak', 'b2')[0], marks('key', 'd4')[0]],
      },
      {
        kind: 'quiz',
        fen: QB6,
          before: QB6_LAST,
        text: l('Why is …Qb6 so annoying here?', '¿Por qué es tan molesta …Db6 aquí?'),
        options: [
          l('It piles on d4 with the c6 knight, forcing White to release the centre with dxc5', 'Presiona d4 junto al caballo de c6, obligando a las blancas a soltar el centro con dxc5'),
          l('It attacks the square the London bishop abandoned and slows White’s setup', 'Ataca la casilla que el alfil del Londres abandonó y frena la estructura blanca'),
          l('It frees the d8 square, preparing …Bg4 and …e6 before White can castle', 'Libera la casilla d8, preparando …Ag4 y …e6 antes de que las blancas enroquen'),
        ],
        answer: 1,
        why: l(
          'The bishop on f4 no longer guards b2, so White must spend a tempo on Qb3, Rb1 or a knight move. You are not automatically grabbing b2; you are making White’s “automatic” moves impossible.',
          'El alfil de f4 ya no defiende b2, así que las blancas deben gastar un tiempo en Db3, Tb1 o una jugada de caballo. No vas a capturar b2 automáticamente; haces imposibles las jugadas “automáticas” blancas.',
        ),
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'concept',
        fen: C4TRICK,
          before: C4TRICK_LAST,
        text: l(
          'When Qb3 appears, …c4 can kick the queen and fix the queenside. Then …Bf5 is the trick — but only when your knight on f6 guards d5. Timing beats habit.',
          'Cuando aparece Db3, …c4 puede expulsar a la dama y fijar el flanco de dama. Luego …Af5 es el truco, pero solo cuando tu caballo de f6 defiende d5. La sincronización vence a la costumbre.',
        ),
        arrows: [...arrows('plan', 'c5c4 c8f5'), ...arrows('key', 'f6d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: C4TRICK,
          before: C4TRICK_LAST,
        text: l('Use the exact move order. Develop the bishop, then start hunting White’s bishop.', 'Usa el orden exacto. Desarrolla el alfil y luego empieza a cazar el alfil blanco.'),
        moves: uci(C4TRICK, 'Bf5 Qc1 Nh5'),
        why: l(
          '…Bf5! works because Qxd5 is met by …Nxd5. After White retreats, …Nh5 attacks the f4 bishop. White must either surrender it or retreat again — the London loses its favourite piece.',
          '¡…Af5! funciona porque Dxd5 recibe …Cxd5. Tras la retirada blanca, …Ch5 ataca el alfil de f4. Las blancas deben entregarlo o retroceder otra vez: el Londres pierde su pieza favorita.',
        ),
        arrows: arrows('route', 'f6h5 f5e4'),
        marks: marks('key', 'f4'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6'),
          before: lastMoveOf('d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 f6'),
        text: l(
          'A sharper move order delays …Nf6 and plays …f6. The point is not the pawn itself: it keeps …e5 alive, so Black can seize the centre instead of begging for equality.',
          'Un orden más agudo retrasa …Cf6 y juega …f6. La clave no es el peón mismo: mantiene viva …e5, para que las negras conquisten el centro en vez de pedir tablas.',
        ),
        arrows: [...arrows('plan', 'f7f6 e7e5'), ...arrows('key', 'c6d4')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O'),
          before: lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O'),
        text: l(
          'The fianchetto is the calm antidote. The g7 bishop protects the king and eyes the centre; …c5, …b6 and …Nc6 follow. You give White no easy attacking target.',
          'El fianchetto es el antídoto tranquilo. El alfil de g7 protege al rey y mira el centro; siguen …c5, …b6 y …Cc6. No regalas a las blancas un objetivo fácil de ataque.',
        ),
        arrows: [...arrows('route', 'f8g7'), ...arrows('plan', 'c7c5 b7b6')],
        marks: marks('key', 'g7'),
      },
      {
        kind: 'quiz',
        fen: NH5_TIMING,
          before: NH5_TIMING_LAST,
        text: l('White has just committed the knight to d2. Why is …Nh5 attractive now?', 'Las blancas acaban de comprometer el caballo en d2. ¿Por qué es atractiva …Ch5 ahora?'),
        options: [
          l('It clears the long diagonal for the g7 bishop and prepares a quick …e5 break', 'Despeja la gran diagonal para el alfil de g7 y prepara una rápida ruptura …e5'),
          l('White can no longer use the knight actively, so the bishop hunt costs little time', 'Las blancas ya no pueden usar ese caballo activamente, así que cazar el alfil cuesta poco tiempo'),
          l('The f6 knight was misplaced anyway, so rerouting it via h5 to f4 is the real aim', 'El caballo de f6 estaba mal situado, así que el verdadero objetivo es llevarlo a f4 vía h5'),
        ],
        answer: 1,
        why: l(
          '…Nh5 is a timing move. Too early, Be5 can be annoying and White’s pieces stay flexible. Once Nbd2 or c3 is committed, the knight hunt is much harder to meet and often removes White’s best minor piece.',
          '…Ch5 es una jugada de sincronización. Demasiado pronto, Ae5 puede ser molesto y las piezas blancas siguen flexibles. Cuando Cbd2 o c3 ya están jugados, la caza es mucho más difícil de responder y suele eliminar el mejor alfil blanco.',
        ),
        arrows: [...arrows('route', 'f6h5'), ...arrows('threat', 'h5f4')],
        marks: marks('key', 'f4'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O'),
          before: lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O'),
        text: l(
          'Offer the dark-bishop trade with …Bd6, but do not rush …Bxg3. Taking too early opens the h-file for White. Make White decide whether to retreat, trade, or live with the tension.',
          'Ofrece el cambio de alfiles de casillas negras con …Ad6, pero no te apures con …Axg3. Cambiar demasiado pronto abre la columna h para las blancas. Haz que ellas decidan retirarse, cambiar o vivir con la tensión.',
        ),
        arrows: [...arrows('key', 'd6g3'), ...arrows('threat', 'h2h4')],
        marks: marks('key', 'd6'),
      },
    ],
  },
  {
    id: 'anti-london-2',
    category: 'systems',
    system: 'anti-london',
    level: 3,
    side: 'b',
    title: l('Pressure, tension, counterplay', 'Presión, tensión y contrajuego'),
    intro: l(
      'Now turn the opening hits into middlegame plans: when to use …Qb6, when to choose …Qd7, how the …c4 clamp works, and how to answer White’s central breaks.',
      'Ahora convierte los golpes de apertura en planes de medio juego: cuándo usar …Db6, cuándo elegir …Dd7, cómo funciona la pinza de …c4 y cómo responder a las rupturas blancas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Be2 O-O h3 Rfc8'),
          before: lastMoveOf('d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1 e6 Nbd2 Be7 Be2 O-O h3 Rfc8'),
        text: l(
          'The classical setup: queen safe, bishops out, rook on c8. Your next layer is …Qd8, …Bd6 and …b5. White has a pretty pyramid, but no free attack.',
          'La estructura clásica: dama segura, alfiles fuera y torre en c8. Tu siguiente capa es …Dd8, …Ad6 y …b5. Las blancas tienen una pirámide bonita, pero ningún ataque gratis.',
        ),
        arrows: [...arrows('plan', 'b6d8 f8d6 b7b5'), ...arrows('route', 'f8c8')],
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        fen: ACCEL_QD7,
          before: ACCEL_QD7_LAST,
        text: l(
          'Against the accelerated London, the rule changes. …Qd7 or …Qc8 protects b7 while keeping the c5 pawn alive. A premature …Qb6 can become a target instead of a weapon.',
          'Contra el Londres acelerado, la regla cambia. …Dd7 o …Dc8 protege b7 manteniendo vivo el peón c5. Una …Db6 prematura puede convertirse en objetivo en vez de arma.',
        ),
        arrows: [...arrows('key', 'd8d7'), ...arrows('plan', 'c5c4')],
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'quiz',
        fen: ACCEL_QD7,
          before: ACCEL_QD7_LAST,
        text: l('Why does Georgiev prefer …Qd7 here instead of copying …Qb6?', '¿Por qué prefiere Georgiev …Dd7 aquí en vez de copiar …Db6?'),
        options: [
          l('It defends b7 without releasing the queenside tension', 'Defiende b7 sin soltar la tensión del flanco de dama'),
          l('It connects the rooks so Black can castle queenside', 'Conecta las torres para que las negras enroquen largo'),
          l('It guards the f5 bishop, preparing …e6 and quick castling', 'Protege el alfil de f5, preparando …e6 y un enroque rápido'),
        ],
        answer: 0,
        why: l(
          'The queen is a defender and a waiting piece on d7. You keep …c4 in reserve and avoid lines where Qxb6 plus Bc7 or dxc5 turns your queen sortie into a structural problem.',
          'La dama es defensora y pieza de espera en d7. Guardas …c4 en reserva y evitas líneas donde Dxb6 seguido de Ac7 o dxc5 convierte tu salida de dama en un problema estructural.',
        ),
        marks: marks('weak', 'b7'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3 Qd7 Ngf3 c4 Qd1 e6'),
          before: lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Bf5 Qb3 Qd7 Ngf3 c4 Qd1 e6'),
        text: l(
          'The …c4 clamp does not win by itself. It buys space and fixes b2, then …b5-b4 becomes the follow-up. Often …Bd6 first is right: trade the piece that would attack your king.',
          'La pinza de …c4 no gana por sí sola. Compra espacio y fija b2; luego …b5-b4 es la continuación. A menudo conviene primero …Ad6: cambia la pieza que atacaría a tu rey.',
        ),
        arrows: [...arrows('plan', 'b7b5 b5b4'), ...arrows('route', 'f8d6')],
        marks: [marks('key', 'c4')[0], marks('weak', 'b2')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Ne5 Qc7 f4 cxd4 exd4 g6 Bd3'),
          before: lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Ne5 Qc7 f4 cxd4 exd4 g6 Bd3'),
        text: l('White jumped to e5 too early. Start the counterattack against both knight and bishop.', 'Las blancas saltaron a e5 demasiado pronto. Inicia el contraataque contra caballo y alfil.'),
        moves: uci(after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Ne5 Qc7 f4 cxd4 exd4 g6 Bd3'), 'Nh5 Qf3 f6'),
        why: l(
          '…Nh5! attacks the London bishop, and …f6 kicks the knight from e5. White’s “strong” outpost was only strong if Black slept. Undermine it before it becomes permanent.',
          '¡…Ch5! ataca el alfil del Londres y …f6 expulsa al caballo de e5. El puesto “fuerte” blanco solo lo era si las negras dormían. Socávalo antes de que sea permanente.',
        ),
        arrows: [...arrows('threat', 'h5g3 f7f6'), ...arrows('plan', 'e6e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4 Be7 e5 Nh5 a3 a5 Qe2 Bb7'),
          before: lastMoveOf('d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Ngf3 c5 c3 Nc6 Bd3 b6 e4 Be7 e5 Nh5 a3 a5 Qe2 Bb7'),
        text: l(
          'When White closes with e4-e5, your bad bishop becomes a hero: …Bb7, …Qc8 and …Ba6 trade it. Only then think about …c4 or opening the f-file with …f6.',
          'Cuando las blancas cierran con e4-e5, tu mal alfil se vuelve héroe: …Ab7, …Dc8 y …Aa6 lo cambian. Solo entonces piensa en …c4 o en abrir la columna f con …f6.',
        ),
        arrows: [...arrows('route', 'c8b7 d8c8 b7a6'), ...arrows('plan', 'f7f6')],
        marks: marks('key', 'a6'),
      },
      {
        kind: 'quiz',
        fen: E4_BREAK,
          before: E4_BREAK_LAST,
        text: l('White has just broken with e4. Choose Black’s accurate response.', 'Las blancas acaban de romper con e4. Elige la respuesta precisa de las negras.'),
        options: [
          l('Be7 — keep the tension', 'Ae7 — mantener la tensión'),
          l('dxe4 — release the centre', 'dxe4 — soltar el centro'),
          l('cxd4 — grab space first', 'cxd4 — ganar espacio primero'),
        ],
        answer: 0,
        why: l(
          '…Be7! looks passive but is the modern antidote. It keeps the central tension and prepares …Nh5 after e5. Taking early lets White’s pieces flood into the centre for free.',
          '¡…Ae7! parece pasiva, pero es el antídoto moderno. Mantiene la tensión central y prepara …Ch5 tras e5. Cambiar pronto permite que las piezas blancas inunden el centro gratis.',
        ),
        arrows: arrows('key', 'd6e7'),
      },
      {
        kind: 'puzzle',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5'),
          before: lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5'),
        text: l('White delayed Nbd2. Hit the unprotected queenside, then drive the queen back.', 'Las blancas retrasaron Cbd2. Golpea el flanco de dama desprotegido y luego empuja a la dama atrás.'),
        moves: uci(after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 Be2 O-O O-O c5 c3 Nc6 Ne5'), 'Qb6 Qb3 c4'),
        why: l(
          '…Qb6! hits b2 at the exact moment White lacks Nb1-d2. After Qb3, …c4! gains space with tempo. The same queen move is powerful only because White’s move order made it so.',
          '¡…Db6! golpea b2 justo cuando las blancas carecen de Cb1-d2. Tras Db3, ¡…c4! gana espacio con tempo. La misma salida de dama es fuerte solo porque el orden blanco la permitió.',
        ),
        arrows: [...arrows('threat', 'b6b2'), ...arrows('plan', 'c5c4')],
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'concept',
        fen: after('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 h3 O-O Be2 c5 c3 b6 Nbd2 Bb7 O-O Nc6'),
          before: lastMoveOf('d4 Nf6 Nf3 d5 Bf4 g6 e3 Bg7 h3 O-O Be2 c5 c3 b6 Nbd2 Bb7 O-O Nc6'),
        text: l(
          'In the fianchetto, defend c5 with …b6 and keep the tension. Do not slam …c4 without a reason. If White drifts or weakens the kingside, …Nd7 and …e5 can suddenly take the centre.',
          'En el fianchetto, defiende c5 con …b6 y mantén la tensión. No cierres con …c4 sin razón. Si las blancas divagan o debilitan su rey, …Cd7 y …e5 pueden tomar el centro de repente.',
        ),
        arrows: [...arrows('key', 'b7b6'), ...arrows('plan', 'f6d7 e7e5')],
        marks: [marks('key', 'c5')[0], marks('key', 'e5')[0]],
      },
    ],
  },
  {
    id: 'anti-london-3',
    category: 'systems',
    system: 'anti-london',
    level: 4,
    side: 'b',
    title: l('Punish London autopilot', 'Castiga el piloto automático'),
    intro: l(
      'London players often repeat moves without reading the board. These traps punish greedy pawns, premature queen hunts and move-order laziness.',
      'Los jugadores del Londres repiten jugadas sin leer el tablero. Estas trampas castigan peones codiciosos, cazas prematuras y pereza en el orden de jugadas.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: C4TRICK,
          before: C4TRICK_LAST,
        text: l(
          'The …c4, …Bf5 idea has one hidden battery: the knight on f6 must already guard d5. Without that detail, White can simply take on f5 and then capture d5.',
          'La idea …c4, …Af5 tiene una batería oculta: el caballo de f6 ya debe defender d5. Sin ese detalle, las blancas pueden tomar en f5 y luego capturar d5.',
        ),
        arrows: [...arrows('key', 'f6d5'), ...arrows('threat', 'c2f5 f5d5')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'quiz',
        fen: after('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2'),
          before: lastMoveOf('d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2'),
        text: l('No knight guards d5 yet. What should Black play first?', 'Ningún caballo defiende aún d5. ¿Qué deben jugar primero las negras?'),
        options: [
          l('Nf6 — prepare the trick properly', 'Cf6 — preparar el truco correctamente'),
          l('Bf5 — play the trick anyway', 'Af5 — jugar el truco igualmente'),
          l('g5 — chase the bishop immediately', 'g5 — perseguir el alfil de inmediato'),
        ],
        answer: 0,
        why: l(
          '…Nf6! first. Then …Bf5 is safe because Qxd5 can be met by …Nxd5. Playing …Bf5 immediately is the classic move-order blunder, while …g5 only weakens your own king before the tactic is ready.',
          '¡Primero …Cf6! Entonces …Af5 es segura porque Dxd5 recibe …Cxd5. Jugar …Af5 de inmediato es el error clásico de orden, mientras …g5 solo debilita a tu propio rey antes de que la táctica esté lista.',
        ),
        arrows: arrows('key', 'g8f6'),
      },
      {
        kind: 'puzzle',
        fen: BD3_TRAP,
          before: BD3_TRAP_LAST,
        text: l('White kicked your bishop with f3, but the h4 knight has nowhere to retreat. Exploit it.', 'Las blancas expulsaron tu alfil con f3, pero el caballo de h4 no tiene retirada. Aprovéchalo.'),
        moves: uci(BD3_TRAP, 'Bd3 Bxd3 cxd3'),
        why: l(
          '…Bd3! is a deflection. After Bxd3, …cxd3 buries a pawn in White’s camp while the h4 knight is trapped in a shoebox: f3 stole its retreat and …g5 is coming.',
          '¡…Ad3! es una desviación. Tras Axd3, …cxd3 entierra un peón en el campo blanco mientras el caballo de h4 queda atrapado: f3 le robó la retirada y viene …g5.',
        ),
        arrows: [...arrows('key', 'e4d3'), ...arrows('threat', 'c4d3')],
        marks: marks('weak', 'h4'),
      },
      {
        kind: 'puzzle',
        fen: LAZY_E5,
          before: LAZY_E5_LAST,
        text: l('White played c3 and Nd2 like a robot. Take the centre, then start the pawn roller.', 'Las blancas jugaron c3 y Cd2 como un robot. Toma el centro y luego arranca la avalancha.'),
        moves: uci(LAZY_E5, 'e5 Bg3 h5'),
        why: l(
          '…e5! is protected by the knight on c6, so Bxe5 fails. …h5 follows with …g5 or …h4 ideas: the London bishop is being hunted by pawns while Black owns the centre.',
          '¡…e5! está protegida por el caballo de c6, así que Axe5 falla. Luego …h5 prepara …g5 o …h4: el alfil del Londres es cazado por peones mientras las negras dominan el centro.',
        ),
        arrows: [...arrows('plan', 'e7e5 h7h5 g7g5'), ...arrows('key', 'c6e5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: GREEDY_B4,
          before: GREEDY_B4_LAST,
        text: l('White grabbed c5 and tried to keep it with b4. Punish the overextended pawn.', 'Las blancas tomaron c5 e intentaron conservarlo con b4. Castiga el peón sobreextendido.'),
        moves: uci(GREEDY_B4, 'Nb4'),
        why: l(
          '…Nb4! exploits the holes behind b4. The knight eyes c2 and d5, and chasing it with a3 can walk into a fork. Greed created dark-square holes before White developed.',
          '¡…Cb4! explota los huecos detrás de b4. El caballo apunta a c2 y d5, y expulsarlo con a3 puede caer en una horquilla. La codicia creó huecos de casillas negras antes del desarrollo.',
        ),
        arrows: [...arrows('key', 'c6b4'), ...arrows('threat', 'b4c2 b4d5')],
        marks: [marks('weak', 'b4')[0], marks('key', 'c2')[0]],
      },
      {
        kind: 'puzzle',
        fen: ALBIN_E4,
          before: ALBIN_E4_LAST,
        text: l('White copied an Albin idea with e4. Accept the challenge and finish development.', 'Las blancas copiaron una idea Albin con e4. Acepta el desafío y completa el desarrollo.'),
        moves: uci(ALBIN_E4, 'dxe4 d5 Nf6'),
        why: l(
          '…dxe4! takes the pawn without fear. After d5, …Nf6 develops while attacking the advanced pawn. White has space, but also a target; Black has not fallen behind in development.',
          '¡…dxe4! toma el peón sin miedo. Tras d5, …Cf6 desarrolla atacando el peón avanzado. Las blancas tienen espacio, pero también un objetivo; las negras no van atrasadas en desarrollo.',
        ),
        arrows: [...arrows('key', 'd5e4'), ...arrows('threat', 'f6d5')],
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: QUEEN_GREED,
          before: QUEEN_GREED_LAST,
        text: l('White’s queen just ate a7 while the king is still central. Punish the raid at once.', 'La dama blanca acaba de comer a7 con el rey aún central. Castiga la incursión de inmediato.'),
        moves: uci(QUEEN_GREED, 'Bd3'),
        why: l(
          '…Bd3! plants the bishop in the centre while White’s queen is far from home. The white king cannot castle, the queen must spend time escaping, and Black’s pieces gain the initiative.',
          '¡…Ad3! planta el alfil en el centro mientras la dama blanca está lejos de casa. El rey blanco no puede enrocar, la dama debe gastar tiempo en escapar y las piezas negras toman la iniciativa.',
        ),
        arrows: [...arrows('key', 'f5d3'), ...arrows('threat', 'd8a8 c6c8')],
        marks: marks('weak', 'a7'),
      },
    ],
  },
]
