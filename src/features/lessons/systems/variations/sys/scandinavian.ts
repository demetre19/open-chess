import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'scandinavian',
  root: {
    you: l(
      'You trade the central pawn on move one and never apologise. Your queen recaptures, develops fast, and your structures do the rest.',
      'Cambias el peón central en la primera jugada y nunca pides perdón. Tu dama recaptura, se desarrolla rápido, y tus estructuras hacen el resto.',
    ),
    plan: l(
      'You recapture …Qxd5, retreat …Qa5 against Nc3 or pin …Bg4 against Nf3, then build the c6/e6 triangle with …Nf6 and …Bf5.',
      'Recapturas …Qxd5, retrocedes …Qa5 contra Cc3 o clavas …Bg4 contra Cf3, y luego construyes el triángulo c6/e6 con …Cf6 y …Af5.',
    ),
    planArrows: 'd7d5 d8d5',
  },
  nodes: [
    {
      id: 'exd5-trade',
      line: 'e4 d5 exd5',
      name: l('2.exd5: the trade accepted', '2.exd5: el cambio aceptado'),
      you: l(
        'White accepts the central trade and expects a free development lead. Your queen recapture collects the pawn trade on your terms.',
        'Las blancas aceptan el cambio central y esperan ventaja de desarrollo gratis. Tu recaptura de dama cobra el cambio en tus términos.',
      ),
      plan: l(
        'You recapture …Qxd5. The queen looks exposed, but every tempo White spends chasing her develops your structure.',
        'Recapturas …Qxd5. La dama parece expuesta, pero cada tiempo que las blancas gastan persiguiéndola desarrolla tu estructura.',
      ),
      planArrows: 'd8d5',
      watch: l(
        'Never grab extra pawns early in the Scandi: queen safety and fast development are worth more than material you cannot hold.',
        'Nunca captures peones extra pronto en la Escandinava: la seguridad de la dama y el desarrollo rápido valen más que material que no puedes sostener.',
      ),
    },
    {
      id: 'nc3-qa5',
      line: 'e4 d5 exd5 Qxd5 Nc3',
      name: l('3.Nc3: the queen retreats', '3.Cc3: la dama retrocede'),
      you: l(
        'White develops with tempo and attacks your queen. Your retreat …Qa5 keeps the tension and eyes b4 and the queenside.',
        'Las blancas se desarrollan con tempo y atacan a tu dama. Tu retirada …Qa5 mantiene la tensión y apunta a b4 y al flanco de dama.',
      ),
      plan: l(
        'You play …Qa5, then …Nf6 and …c6: the standard centre where your bishop comes outside to f5 before …e6.',
        'Juegas …Da5, luego …Cf6 y …c6: el centro estándar donde tu alfil sale fuera a f5 antes de …e6.',
      ),
      planArrows: 'd5a5',
      watch: l(
        'The queen on a5 looks cornered but is safe: …c6 and …Qc7 always rescue her before White’s traps land.',
        'La dama en a5 parece arrinconada pero está segura: …c6 y …Dc7 siempre la rescatan antes de que caigan las trampas blancas.',
      ),
    },
    {
      id: 'nf3-pin',
      line: 'e4 d5 exd5 Qxd5 Nf3',
      name: l('3.Nf3: the pin answer', '3.Cf3: la respuesta de la clavada'),
      you: l(
        'White develops quietly instead of chasing your queen. Your pin …Bg4 asks what their centre is worth without defenders.',
        'Las blancas se desarrollan en silencio en vez de perseguir a tu dama. Tu clavada …Ag4 pregunta qué vale su centro sin defensores.',
      ),
      plan: l(
        'You pin …Bg4, develop …Nc6, and after d4 Nf6 your queen reaches a5 with …e6 following — pressure without risk.',
        'Clavas …Ag4, desarrollas …Cc6 y, tras d4 Cf6, tu dama llega a a5 con …e6 a continuación: presión sin riesgo.',
      ),
      planArrows: 'c8g4',
      watch: l(
        'h3 looks annoying but wins nothing: …Bxf3 trades into your preferred structures with tempo.',
        'h3 parece molesto pero no gana nada: …Bxf3 cambia hacia tus estructuras preferidas con tempo.',
      ),
    },
    {
      id: 'd4-gambit',
      line: 'e4 d5 exd5 Qxd5 d4',
      name: l('3.d4: your counter-gambit', '3.d4: tu contragambito'),
      you: l(
        'White builds the centre at once. Your reply …e5 gambits a pawn to seize the initiative before their centre settles.',
        'Las blancas construyen el centro enseguida. Tu respuesta …e5 gambitea un peón para tomar la iniciativa antes de que su centro se asiente.',
      ),
      plan: l(
        'You offer …e5. If dxe5, …Qxd1+ trades queens into your favourite endgame structure with active pieces.',
        'Ofreces …e5. Si dxe5, …Qxd1+ cambia damas hacia tu estructura de final favorita con piezas activas.',
      ),
      planArrows: 'e7e5',
      watch: l(
        'The pawn is real compensation you can prove: …Bb4 pins Nc3 and …Nge7 develops before White consolidates.',
        'El peón es compensación real que puedes probar: …Ab4 clava Cc3 y …Cge7 desarrolla antes de que las blancas consoliden.',
      ),
    },
    {
      id: 'standard-centre',
      line: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3',
      name: l('4.Nf3: the standard centre', '4.Cf3: el centro estándar'),
      you: l(
        'White completes development and asks about your dark-squared bishop. Your …c6 builds the triangle and frees …Bf5.',
        'Las blancas completan el desarrollo y preguntan por tu alfil de casillas oscuras. Tu …c6 construye el triángulo y libera …Af5.',
      ),
      plan: l(
        'You play …c6, develop …Bf5 outside the chain, and only then …e6 — the bishop first, pawn second, always in that order.',
        'Juegas …c6, desarrollas …Af5 fuera de la cadena y solo entonces …e6: primero el alfil, luego el peón, siempre en ese orden.',
      ),
      planArrows: 'c7c6',
      watch: l(
        'Playing …e6 before …Bf5 buries your bishop behind the chain — the one structural sin this system never forgives.',
        'Jugar …e6 antes de …Af5 entierra a tu alfil tras la cadena: el único pecado estructural que este sistema nunca perdona.',
      ),
    },
    {
      id: 'bc4-outside',
      line: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4',
      name: l('6.Bc4: the bishop provoked', '6.Ac4: el alfil provocado'),
      you: l(
        'White develops the bishop and eyes f7. Your …Bf5 develops outside the pawn chain and asks their bishop what it attacks.',
        'Las blancas desarrollan el alfil y apuntan a f7. Tu …Af5 desarrolla fuera de la cadena de peones y pregunta a su alfil qué ataca.',
      ),
      plan: l(
        'You play …Bf5. After Bd2 e6 your structure is complete: queen safe on a5/c7, bishops active, centre solid.',
        'Juegas …Af5. Tras Ad2 e6 tu estructura está completa: dama segura en a5/c7, alfiles activos y centro sólido.',
      ),
      planArrows: 'c8f5',
      watch: l(
        'Ng5 looks annoying but wins nothing against …e6: your king castles into safety while their knight wanders.',
        'Cg5 parece molesto pero no gana nada contra …e6: tu rey enroca a salvo mientras su caballo deambula.',
      ),
    },
    {
      id: 'queen-trade',
      line: 'e4 d5 exd5 Qxd5 d4 e5 dxe5',
      name: l('dxe5: queens come off', 'dxe5: salen las damas'),
      you: l(
        'White accepts your gambit pawn and trades queens next. Your endgame is the compensation: bishops, development, and targets.',
        'Las blancas aceptan tu peón gambito y cambian damas a continuación. Tu final es la compensación: alfiles, desarrollo y objetivos.',
      ),
      plan: l(
        'You trade …Qxd1+, develop …Nc6 and …Nge7, and castle into the position your pawn bought for you.',
        'Cambias …Qxd1+, desarrollas …Cc6 y …Cge7, y enrocas hacia la posición que tu peón te compró.',
      ),
      planArrows: 'd5d1',
      watch: l(
        'Kxd1 looks passive but is your whole point: every White piece must still earn its development squares.',
        'Kxd1 parece pasivo pero es todo tu punto: cada pieza blanca aún debe ganarse sus casillas de desarrollo.',
      ),
    },
    {
      id: 'bb4-pin',
      line: 'e4 d5 exd5 Qxd5 d4 e5 Nc3',
      name: l('Nc3 Bb4: the pin you bought', 'Cc3 Ab4: la clavada comprada'),
      you: l(
        'White defends the centre with Nc3 instead of taking. Your pin …Bb4 makes the e5 pawn untouchable and the knight miserable.',
        'Las blancas defienden el centro con Cc3 en vez de tomar. Tu clavada …Ab4 vuelve intocable el peón e5 y miserable al caballo.',
      ),
      plan: l(
        'You pin …Bb4 and retreat …Qa5 after Bd2, keeping the gambit pawn and the initiative for free.',
        'Clavas …Ab4 y retrocedes …Qa5 tras Ad2, conservando el peón gambito y la iniciativa gratis.',
      ),
      planArrows: 'f8b4',
      watch: l(
        'Count recaptures on b4 before grabbing: the pin only pays when your queen escapes with tempo, not into a corner.',
        'Cuenta las recapturas en b4 antes de capturar: la clavada solo paga cuando tu dama escapa con tempo, no hacia una esquina.',
      ),
    },
    {
      id: 'bc4-retreat',
      line: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bc4',
      name: l('Bc4: the bishop develops', 'Ac4: se desarrolla el alfil'),
      you: l(
        'White develops Bc4 instead of Nf3 and eyes f7. Your …Bf5 develops outside the chain and asks their bishop what it attacks.',
        'Las blancas desarrollan Ac4 en vez de Cf3 y apuntan a f7. Tu …Af5 desarrolla fuera de la cadena y pregunta a su alfil qué ataca.',
      ),
      plan: l(
        'You play …Bf5. After Bd2 e6 your structure is complete: queen safe, bishops active, centre solid on c6/e6.',
        'Juegas …Af5. Tras Ad2 e6 tu estructura está completa: dama segura, alfiles activos y centro sólido en c6/e6.',
      ),
      planArrows: 'c8f5',
      watch: l(
        'Ng5 looks annoying but wins nothing against …e6: your king castles into safety while their knight wanders.',
        'Cg5 parece molesto pero no gana nada contra …e6: tu rey enroca a salvo mientras su caballo deambula.',
      ),
    },
  ],
}
