import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'ruy-lopez',
  root: {
    you: l(
      'You play the Ruy Lopez to pressure e5 without rushing. Their third move chooses whether you build slowly, fight a gambit, or punish greed.',
      'Juegas la Ruy López para presionar e5 sin prisa. Su tercera jugada decide si construyes lento, luchas contra un gambito o castigas la codicia.',
    ),
    plan: l(
      'You develop with Nf3 and Bb5, castle early, preserve the bishop, then prepare c3–d4. Your knight often improves through d2–f1.',
      'Desarrollas con Cf3 y Ab5, enrocas pronto, conservas el alfil y preparas c3–d4. Tu caballo suele mejorar por d2–f1.',
    ),
    planArrows: 'e2e4 g1f3',
  },
  nodes: [
    {
      id: 'classical',
      line: 'e4 e5 Nf3 Nc6 Bb5 Bc5',
      name: l('…Bc5: Classical counterplay', '…Ac5: contrajuego clásico'),
      you: l(
        'They point the bishop at f2 and invite a central skirmish. Your solid Spanish setup can use the tempo they spend moving it again.',
        'Apuntan el alfil a f2 e invitan a una escaramuza central. Tu sólida estructura española puede usar el tiempo que gastan moviéndolo otra vez.',
      ),
      plan: l(
        'You play c3 and d4 before their bishop becomes annoying. If they grab e4, castle and open the centre against their loose pieces.',
        'Juegas c3 y d4 antes de que su alfil moleste. Si toman e4, enroca y abre el centro contra sus piezas sueltas.',
      ),
      planArrows: 'c2c3',
      watch: l(
        '…Nf6 and …exd4 create quick pressure on e4. Do not defend passively; your answer is central space and development.',
        '…Cf6 y …exd4 crean presión rápida sobre e4. No defiendas pasivamente; tu respuesta es espacio central y desarrollo.',
      ),
    },
    {
      id: 'morphy',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6',
      name: l('…a6: the Morphy question', '…a6: la pregunta de Morphy'),
      you: l(
        'They spend a tempo asking your bishop to decide. You keep the pin alive and make their queenside expansion a long-term hook.',
        'Gastan un tiempo preguntando a tu alfil. Mantienes viva la clavada y conviertes su expansión lateral en un gancho duradero.',
      ),
      plan: l(
        'You retreat Ba4, castle, then protect the bishop with Bb3 if chased. Your main lever remains c3 followed by d4.',
        'Te retiras con Aa4, enrocas y luego proteges el alfil con Ab3 si lo persiguen. Tu palanca principal sigue siendo c3 seguido de d4.',
      ),
      planArrows: 'b5a4',
      watch: l(
        '…b5 gains space but leaves a6 and b5 as hooks. Do not exchange on c6 merely because the pin looks tempting.',
        '…b5 gana espacio pero deja a6 y b5 como ganchos. No cambies en c6 solo porque la clavada parezca tentadora.',
      ),
    },
    {
      id: 'schliemann',
      line: 'e4 e5 Nf3 Nc6 Bb5 f5',
      name: l('…f5: the Schliemann gambit', '…f5: el gambito Schliemann'),
      you: l(
        'They offer a pawn for open lines and loosen their king shelter. Your calm development asks them to prove the sacrifice.',
        'Ofrecen un peón por líneas abiertas y aflojan la protección de su rey. Tu desarrollo calmado les pide demostrar el sacrificio.',
      ),
      plan: l(
        'You play Nc3, accept with exf5 when offered, centralize the knight on d4, and castle before attacking the advanced e-pawn.',
        'Juegas Cc3, aceptas con exf5 cuando lo ofrezcan, centralizas el caballo en d4 y enrocas antes de atacar el peón e avanzado.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…e4 drives your knight but overextends. If you chase pawns before king safety, their activity becomes real.',
        '…e4 expulsa a tu caballo pero se sobreextiende. Si persigues peones antes de la seguridad del rey, su actividad se vuelve real.',
      ),
    },
    {
      id: 'nf6',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6',
      name: l('…Nf6: pressure on e4', '…Cf6: presión sobre e4'),
      you: l(
        'They develop and attack your e-pawn before you choose the centre. You can castle first because e4 is not truly hanging.',
        'Desarrollan y atacan tu peón e antes de que elijas el centro. Puedes enrocar primero porque e4 no está realmente colgado.',
      ),
      plan: l(
        'You castle, then answer …Be7 with Re1 and build c3–d4. If they take e4 early, your open e-file becomes the weapon.',
        'Enrocas, respondes a …Ae7 con Te1 y construyes c3–d4. Si toman pronto e4, tu columna e abierta se vuelve el arma.',
      ),
      planArrows: 'e1g1',
      watch: l(
        '…Nxe4 is playable, not a blunder. Your win of time depends on quick central pressure, not on grabbing material back.',
        '…Cxe4 es jugable, no un error. Tu ganancia de tiempo depende de presión central rápida, no de recuperar material.',
      ),
    },
    {
      id: 'modern-steinitz',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6',
      name: l('…d6: Modern Steinitz', '…d6: Steinitz moderna'),
      you: l(
        'They reinforce e5 and keep the position compact, but the bishop on f8 stays passive. Your central break gains force.',
        'Refuerzan e5 y mantienen la posición compacta, pero el alfil de f8 sigue pasivo. Tu ruptura central gana fuerza.',
      ),
      plan: l(
        'You play d4, meet …b5 with Bb3, and use c3 to undermine any pawn on d4. Your development matters more than regaining material.',
        'Juegas d4, respondes a …b5 con Ab3 y usas c3 para socavar cualquier peón en d4. Tu desarrollo importa más que recuperar material.',
      ),
      planArrows: 'd2d4',
      watch: l(
        "…Nxd4 can lead to Noah's Ark ideas after careless queen captures. Keep your queen out of the pawn roller's road.",
        '…Cxd4 puede llevar a ideas del Arca de Noé tras capturas descuidadas de dama. Mantén tu dama fuera del camino de la avalancha.',
      ),
    },
    {
      id: 'closed',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7',
      name: l('…Be7: the Closed shell', '…Ae7: la coraza cerrada'),
      you: l(
        'They choose the solid Closed Defence and accept a passive bishop. You can strengthen e4 before opening the centre.',
        'Eligen la sólida Defensa Cerrada y aceptan un alfil pasivo. Puedes reforzar e4 antes de abrir el centro.',
      ),
      plan: l(
        'You play Re1, preserve the bishop after …b5, then prepare c3 and d4. Your squeeze is patient, not a rush for pawns.',
        'Juegas Te1, conservas el alfil tras …b5 y luego preparas c3 y d4. Tu estrangulación es paciente, no una carrera por peones.',
      ),
      planArrows: 'f1e1',
      watch: l(
        '…Na5 may chase your bishop later. Keep it with Bc2 or Bb3 and use the offside knight as a central target.',
        '…Ca5 puede perseguir luego tu alfil. Consérvalo con Ac2 o Ab3 y usa el caballo marginal como objetivo central.',
      ),
    },
    {
      id: 'open-spanish',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4',
      name: l('…Nxe4: the Open Spanish', '…Cxe4: la Española Abierta'),
      you: l(
        'They take e4 before finishing development. Your file and central levers matter more than immediately winning the pawn back.',
        'Toman e4 antes de completar el desarrollo. Tu columna y tus palancas centrales importan más que recuperar el peón ya.',
      ),
      plan: l(
        'You attack the knight with Re1, meet …d5 with d3, and ask again while their king is still in the centre.',
        'Atacas al caballo con Te1, respondes a …d5 con d3 y vuelves a preguntar mientras su rey sigue en el centro.',
      ),
      planArrows: 'f1e1',
      watch: l(
        '…d5 supports the knight. If you rush the regain, Black completes development and your initiative evaporates.',
        '…d5 apoya al caballo. Si recuperas apresuradamente, las negras completan el desarrollo y tu iniciativa se evapora.',
      ),
    },
    {
      id: 'na5-chase',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 Na5',
      name: l('…Na5: chasing the bishop', '…Ca5: persecución del alfil'),
      you: l(
        'They win a tempo on your bishop but park the knight far from the centre. Your best punishment is central, not queenside, action.',
        'Ganan un tiempo sobre tu alfil pero aparcan el caballo lejos del centro. Tu mejor castigo es acción central, no lateral.',
      ),
      plan: l(
        'You keep the bishop with Bc2, let …c5 come, then play d4. Your broad centre exposes the missing knight on a5.',
        'Conservas el alfil con Ac2, permites …c5 y luego juegas d4. Tu amplio centro expone al caballo ausente de a5.',
      ),
      planArrows: 'b3c2',
      watch: l(
        '…c5 supports their expansion but does not defend the centre. Do not waste your own tempi chasing b5 first.',
        '…c5 apoya su expansión pero no defiende el centro. No gastes tus propios tiempos persiguiendo primero b5.',
      ),
    },
    {
      id: 'castled-shell',
      line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O',
      name: l('…O-O: the main-line shell', '…O-O: la coraza principal'),
      you: l(
        'They castle into the classic Closed position. Your centre is ready, and both sides now fight over when the tension breaks.',
        'Enrocan hacia la posición clásica Cerrada. Tu centro está listo y ambos luchan ahora por cuándo se rompe la tensión.',
      ),
      plan: l(
        'You play d4, then improve the knight with Nbd2–f1. Your patience keeps e5 under pressure and frees c2 for the bishop.',
        'Juegas d4 y luego mejoras el caballo con Cbd2–f1. Tu paciencia mantiene e5 bajo presión y libera c2 para el alfil.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Re8 reinforces the e-file. Do not force the centre before your pieces improve; the Spanish squeeze rewards preparation.',
        '…Te8 refuerza la columna e. No fuerces el centro antes de mejorar tus piezas; la estrangulación española premia la preparación.',
      ),
    },
  ],
}
