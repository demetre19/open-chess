import type { Lesson } from '../lessonData'
import type { SystemInfo } from './index'
import { after, lastMoveOf, arrows, l, marks, uci } from './build'

// Sources studied: Jouni Yrjölä & Jussi Tella, An Explosive Chess Opening Repertoire
// for Black (Pirc chapters, including the Austrian Attack with ...c5 and the 1.d4 d6 2.c4 e5 idea).
// All teaching text is original.

export const PIRC_INFO: SystemInfo = {
  id: 'pirc',
  side: 'b',
  family: 'vs-e4',
  name: { en: 'Pirc Defence', es: 'Defensa Pirc' },
  tagline: { en: 'Give White the centre — then burn it down', es: 'Cede el centro a las blancas y luego incéndialo' },
}

const PIRC_SETUP = after('e4 d6 d4 Nf6 Nc3 g6')
const PIRC_SETUP_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6')
const AUSTRIAN = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3')
const AUSTRIAN_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3')
const AUSTRIAN_B5 = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 d5 O-O Bc4')
const AUSTRIAN_B5_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 d5 O-O Bc4')
const AUSTRIAN_LINE = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6')
const AUSTRIAN_LINE_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6')
const AUSTRIAN_H3 = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3')
const AUSTRIAN_H3_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3')
const H3_BREAK = after('e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3 d5 e5 Ne4 Nxe4 dxe4 Ng5')
const H3_BREAK_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3 d5 e5 Ne4 Nxe4 dxe4 Ng5')
const AUSTRIAN_TRAP = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+ Bd7 e5 Ng4 e6 fxe6 Ng5')
const AUSTRIAN_TRAP_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+ Bd7 e5 Ng4 e6 fxe6 Ng5')
const OVERPUSH = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3 Bxf3 Qxf3 O-O e5')
const OVERPUSH_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6 h3 Bxf3 Qxf3 O-O e5')
const ENDGAME_TRICK = after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5')
const ENDGAME_TRICK_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5')
const BH6_TRAP = after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bh6')
const BH6_TRAP_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bh6')

const GAME_START = after('')
const GAME_START_LAST = lastMoveOf('')

const CLASSICAL_WALK = 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5'
const AUSTRIAN_WALK = 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4'
const FIANCHETTO_WALK = 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5'
const H3_WALK = 'e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3 d5'
const ATTACK150_WALK = 'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 f3 Bg7'
const LEVEL3_WALK = 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5 Nfd7 Nf3 c5'
const CLASSICAL_CHOICE = after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O')
const CLASSICAL_CHOICE_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O')
const AUSTRIAN_QA5 = after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5')
const AUSTRIAN_QA5_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5')
const H3_CHOICE = after('e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3')
const H3_CHOICE_LAST = lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 h3 Bg7 Be3 c6 a4 O-O Nf3')

const D6_NOTE = l(
  'Keep the first move flexible. You will counter White’s centre after it shows its shape.',
  'Mantén flexible la primera jugada. Contraatacarás el centro blanco cuando muestre su forma.',
)
const NF6_NOTE = l(
  'Attack e4 immediately and make White defend it before building freely.',
  'Ataca e4 de inmediato y obliga a las blancas a defenderlo antes de construir libremente.',
)
const G6_NOTE = l(
  'Prepare the fianchetto; your bishop will pressure the dark squares and the centre.',
  'Prepara el fianchetto; tu alfil presionará las casillas negras y el centro.',
)
const BG7_NOTE = l(
  'Put the bishop on the long diagonal before committing your central pawns.',
  'Coloca el alfil en la gran diagonal antes de comprometer tus peones centrales.',
)

const CLASSICAL_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: BG7_NOTE,
  9: l('Castle early in the Classical line; a safe king lets you strike the centre.', 'Enroca pronto en la línea clásica; un rey seguro te permite golpear el centro.'),
  11: l('Pin the knight and increase the pressure on d4.', 'Clava al caballo y aumenta la presión sobre d4.'),
  13: l('Add a second attacker to d4; the centre becomes a target, not a monument.', 'Añade un segundo atacante a d4; el centro se vuelve objetivo, no monumento.'),
  15: l('Challenge the centre now that your pieces are developed. This is the Pirc counterpunch.', 'Desafía el centro ahora que tus piezas están desarrolladas. Este es el contragolpe de la Pirc.'),
}
const AUSTRIAN_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: BG7_NOTE,
  9: l('Hit the base of the pawn chain before f4–f5 and e4–e5 become permanent.', 'Golpea la base de la cadena antes de que f4–f5 y e4–e5 se vuelvan permanentes.'),
  11: l('Attack c5 and pin the recapture; do not panic about the pawn.', 'Ataca c5 y clava la recaptura; no entres en pánico por el peón.'),
  13: l('Recover the pawn with activity; your queen is central but hard to chase.', 'Recupera el peón con actividad; tu dama está central pero es difícil de expulsar.'),
  15: l('Pin another defender of the centre and keep asking questions.', 'Clava otro defensor del centro y sigue haciendo preguntas.'),
}
const ATTACK150_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: l('Keep the centre flexible and prepare …b5 before committing the king.', 'Mantén flexible el centro y prepara …b5 antes de comprometer al rey.'),
  9: l('Expand with tempo ideas: …b4 will chase the knight defending e4.', 'Expándete con ideas de tempo: …b4 expulsará al caballo que defiende e4.'),
  11: l('Finish the fianchetto before castling into White’s attacking setup.', 'Completa el fianchetto antes de enrocar dentro del esquema de ataque blanco.'),
}
const FIANCHETTO_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: BG7_NOTE,
  9: l('Castle before counterplay; against a fianchetto, development speed matters most.', 'Enroca antes del contrajuego; contra un fianchetto, la velocidad de desarrollo es lo principal.'),
  11: l('Strike the centre while White’s knights lack their usual f3 square.', 'Golpea el centro mientras los caballos blancos carecen de su casilla habitual f3.'),
}
const H3_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: BG7_NOTE,
  9: l('Keep a foothold for …d5 or …b5 while White spends time on h3 and a4.', 'Mantén apoyo para …d5 o …b5 mientras las blancas gastan tiempos en h3 y a4.'),
  11: l('Castle first; the counterstrike is stronger when your king is safe.', 'Enroca primero; el contragolpe es más fuerte cuando tu rey está seguro.'),
  13: l('Challenge the centre before White’s quiet space advantage becomes permanent.', 'Desafía el centro antes de que la tranquila ventaja de espacio blanca se vuelva permanente.'),
}
const LEVEL2_NOTES = {
  1: AUSTRIAN_NOTES[1],
  3: AUSTRIAN_NOTES[3],
  5: AUSTRIAN_NOTES[5],
  7: AUSTRIAN_NOTES[7],
  9: AUSTRIAN_NOTES[9],
  11: AUSTRIAN_NOTES[11],
  13: AUSTRIAN_NOTES[13],
  15: AUSTRIAN_NOTES[15],
  17: l('Retreat with purpose: the queen stays active and keeps central pressure.', 'Retírate con propósito: la dama sigue activa y mantiene presión central.'),
  19: l('Attack d4 again and finish development; activity is your compensation.', 'Ataca d4 otra vez y termina el desarrollo; la actividad es tu compensación.'),
}
const LEVEL3_NOTES = {
  1: D6_NOTE,
  3: NF6_NOTE,
  5: G6_NOTE,
  7: BG7_NOTE,
  9: l('Retreat without shame; the advanced e-pawn is now a fixed target.', 'Retírate sin vergüenza; el peón e avanzado ahora es un objetivo fijo.'),
  11: l('Attack the base before White consolidates. The avalanche survives only while d4 is safe.', 'Ataca la base antes de que las blancas consoliden. La avalancha solo vive mientras d4 esté segura.'),
}

const PIRC_OPENING_THEIR_NOTES = {
  0: l(
    'White takes the centre and opens lines for development, but the pawn can be attacked. You answer …d6 and stay flexible.',
    'Las blancas toman el centro y abren líneas para el desarrollo, pero el peón puede ser atacado. Respondes …d6 y mantienes la flexibilidad.',
  ),
  2: l(
    'White builds a two-pawn centre and craves space, but both pawns are fixed targets. You answer …Nf6, attacking e4.',
    'Las blancas construyen un centro de dos peones y ansían espacio, pero ambos peones son objetivos fijos. Respondes …Nf6, atacando e4.',
  ),
  4: l(
    'White defends e4 and develops, but blocks the c-pawn while the knight remains. You answer …g6, keeping the centre fluid.',
    'Las blancas defienden e4 y desarrollan, pero bloquean el peón c mientras el caballo permanece. Respondes …g6, manteniendo el centro fluido.',
  ),
}

const CLASSICAL_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White develops and guards d4, but commits the knight before choosing a pawn break. You answer …Bg7 and finish the fianchetto.',
    'Las blancas desarrollan y protegen d4, pero comprometen el caballo antes de elegir una ruptura de peones. Respondes …Bg7 y completas el fianchetto.',
  ),
  8: l(
    'White prepares safe castling and keeps options flexible, but the setup is slow. You castle before central tension explodes.',
    'Las blancas preparan un enroque seguro y mantienen opciones flexibles, pero la formación es lenta. Te enrocas antes de que estalle la tensión central.',
  ),
  10: l(
    'White secures the king and connects the rooks, but spends a tempo not expanding. You answer …Bg4, increasing pressure on d4.',
    'Las blancas aseguran al rey y conectan las torres, pero gastan un tiempo sin expandirse. Respondes …Bg4, aumentando la presión sobre d4.',
  ),
  12: l(
    'White reinforces d4 and connects the pieces, but blocks the e-pawn’s advance. You answer …Nc6 and attack d4 again.',
    'Las blancas refuerzan d4 y conectan las piezas, pero bloquean el avance del peón e. Respondes …Nc6 y atacas d4 de nuevo.',
  ),
  14: l(
    'White connects the rooks and supports Bh6 ideas, but leaves d4 statically defended. You answer …e5, the central counterpunch.',
    'Las blancas conectan las torres y apoyan ideas de Bh6, pero dejan d4 defendida estáticamente. Respondes …e5, el contragolpe central.',
  ),
}

const AUSTRIAN_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White grabs maximum space and prepares e5, but the advanced chain becomes a target. You answer …Bg7 and aim at its base.',
    'Las blancas toman el máximo espacio y preparan e5, pero la cadena avanzada se convierte en objetivo. Respondes …Bg7 y apuntas a su base.',
  ),
  8: l(
    'White develops and supports e5, but leaves d4 dependent on pieces. You answer …c5 before the chain hardens.',
    'Las blancas desarrollan y apoyan e5, pero dejan d4 dependiendo de las piezas. Respondes …c5 antes de que la cadena se endurezca.',
  ),
  10: l(
    'White releases central tension and wins a temporary pawn, but opens lines into the centre. You answer …Qa5 and attack c5.',
    'Las blancas liberan la tensión central y ganan un peón temporal, pero abren líneas hacia el centro. Respondes …Qa5 y atacas c5.',
  ),
  12: l(
    'White develops actively and shelters the king, but leaves the extra pawn undefended. You answer …Qxc5 and recover it.',
    'Las blancas desarrollan activamente y resguardan al rey, pero dejan el peón extra indefenso. Respondes …Qxc5 y lo recuperas.',
  ),
  14: l(
    'White overprotects e4 and prepares to castle, but passes the initiative back. You answer …Bg4 and pin another defender.',
    'Las blancas sobreprotegen e4 y preparan el enroque, pero devuelven la iniciativa. Respondes …Bg4 y clavas a otro defensor.',
  ),
}

const ATTACK150_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White develops toward Bh6 and supports the centre, but reveals the attacking plan early. You answer …c6 and stay flexible.',
    'Las blancas desarrollan hacia Bh6 y apoyan el centro, pero revelan el plan de ataque pronto. Respondes …c6 y mantienes la flexibilidad.',
  ),
  8: l(
    'White connects queen and bishop for Bh6, but leaves the queenside short of defenders. You answer …b5 and expand.',
    'Las blancas conectan dama y alfil para Bh6, pero dejan el flanco de dama con pocos defensores. Respondes …b5 y te expandes.',
  ),
  10: l(
    'White reinforces e4 and restricts …Ng4, but weakens dark squares and delays development. You answer …Bg7 and complete your shell.',
    'Las blancas refuerzan e4 y restringen …Ng4, pero debilitan las casillas negras y retrasan el desarrollo. Respondes …Bg7 y completas tu coraza.',
  ),
}

const FIANCHETTO_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White copies the fianchetto and aims for a solid shell, but cedes time and central ambition. You answer …Bg7 symmetrically.',
    'Las blancas copian el fianchetto y buscan una coraza sólida, pero ceden tiempo y ambición central. Respondes …Bg7 simétricamente.',
  ),
  8: l(
    'White puts the bishop on the long diagonal and controls e4, but does not pressure you. You castle before striking.',
    'Las blancas colocan el alfil en la gran diagonal y controlan e4, pero no te presionan. Te enrocas antes de golpear.',
  ),
  10: l(
    'White develops while keeping the f-pawn flexible, but the knight cannot fight hard for the centre. You answer …e5 before White consolidates.',
    'Las blancas desarrollan manteniendo flexible el peón f, pero el caballo no puede luchar fuerte por el centro. Respondes …e5 antes de que las blancas se consoliden.',
  ),
}

const H3_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White spends a tempo preventing …Bg4, but neither develops nor claims space. You answer …Bg7 and continue the setup.',
    'Las blancas gastan un tiempo evitando …Bg4, pero ni desarrollan ni reclaman espacio. Respondes …Bg7 y continúas la formación.',
  ),
  8: l(
    'White develops and eyes dark squares, but without Nf3 the centre is loosely held. You answer …c6 and prepare …d5.',
    'Las blancas desarrollan y apuntan a las casillas oscuras, pero sin Nf3 el centro queda mal controlado. Respondes …c6 y preparas …d5.',
  ),
  10: l(
    'White restrains …b5 and grabs queenside space, but spends another tempo away from the centre. You castle first.',
    'Las blancas frenan …b5 y ganan espacio en el flanco de dama, pero gastan otro tiempo lejos del centro. Te enrocas primero.',
  ),
  12: l(
    'White finally develops and stabilises e4, but the flank investments remain. You answer …d5 before the centre hardens.',
    'Las blancas por fin desarrollan y estabilizan e4, pero las inversiones en el flanco permanecen. Respondes …d5 antes de que el centro se endurezca.',
  ),
}

const AUSTRIAN_DEEP_THEIR_NOTES = {
  ...AUSTRIAN_THEIR_NOTES,
  16: l(
    'White challenges the pin and reinforces d4, but gives your queen a useful retreat. You answer …Qa5 and keep the pressure.',
    'Las blancas desafían la clavada y refuerzan d4, pero le dan a tu dama una retirada útil. Respondes …Qa5 y mantienes la presión.',
  ),
  18: l(
    'White finally removes the king from the centre, but leaves d4 tied down by pieces. You answer …Nc6 and add the final attacker.',
    'Las blancas por fin sacan el rey del centro, pero dejan d4 atado por las piezas. Respondes …Nc6 y añades el último atacante.',
  ),
}

const LEVEL3_THEIR_NOTES = {
  ...PIRC_OPENING_THEIR_NOTES,
  6: l(
    'White grabs maximum space and prepares e5, but the advanced chain becomes a target. You answer …Bg7 and aim at its base.',
    'Las blancas toman el máximo espacio y preparan e5, pero la cadena avanzada se convierte en objetivo. Respondes …Bg7 y apuntas a su base.',
  ),
  8: l(
    'White gains space and attacks your knight, but advances the chain into a fixed target. You retreat …Nfd7 and preserve counterplay.',
    'Las blancas ganan espacio y atacan tu caballo, pero avanzan la cadena hasta convertirla en un objetivo fijo. Te retiras con …Nfd7 y conservas el contrajuego.',
  ),
  10: l(
    'White develops and protects d4, but cannot erase the overextended e5 pawn. You answer …c5 against the chain’s base.',
    'Las blancas desarrollan y protegen d4, pero no pueden borrar el peón e5 demasiado avanzado. Respondes …c5 contra la base de la cadena.',
  ),
}

const PIRC_SETUP_LESSON: Lesson = {
  id: 'pirc-setup',
  category: 'systems',
  system: 'pirc',
  level: 1,
  side: 'b',
  title: l('Build the Pirc from move one', 'Construye la Pirc desde la primera jugada'),
  intro: l(
    'The Pirc only works when the setup is automatic. Play one consistent …d6, …Nf6 and …g6 repertoire by hand: guided first, then from memory, then against White’s five main attacking frames.',
    'La Pirc solo funciona cuando la estructura es automática. Juega a mano un repertorio coherente con …d6, …Cf6 y …g6: primero guiado, luego de memoria y después contra los cinco marcos principales de ataque blancos.',
  ),
  steps: [
    {
      kind: 'concept',
      fen: after(CLASSICAL_WALK),
          before: lastMoveOf(CLASSICAL_WALK),
      text: l(
        'This is the Pirc machine: bishop on g7, king safe, pieces pressuring d4, then …e5 challenging the centre. Build the machine yourself.',
        'Esta es la máquina de la Pirc: alfil en g7, rey seguro, piezas presionando d4 y luego …e5 desafiando el centro. Construye la máquina tú mismo.',
      ),
      marks: marks('key', 'g7 d4 e5'),
    },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'guided', line: CLASSICAL_WALK, notes: CLASSICAL_NOTES, theirNotes: CLASSICAL_THEIR_NOTES, text: l('Play the Classical setup — follow the arrows and read why every black move matters.', 'Juega la estructura clásica: sigue las flechas y lee por qué importa cada jugada negra.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: CLASSICAL_WALK, notes: CLASSICAL_NOTES, theirNotes: CLASSICAL_THEIR_NOTES, text: l('Now build the Classical Pirc from memory.', 'Ahora construye la Pirc clásica de memoria.') },
    {
      kind: 'quiz',
      fen: after('e4 d6 d4'),
          before: lastMoveOf('e4 d6 d4'),
      text: l('Why must …Nf6 come before …g6 in this repertoire?', '¿Por qué …Cf6 debe ir antes que …g6 en este repertorio?'),
      options: [
        l('It attacks e4 and usually provokes Nc3, blocking White’s c-pawn', 'Ataca e4 y normalmente provoca Cc3, bloqueando el peón c blanco'),
        l('It develops a piece first so Black can castle kingside faster', 'Desarrolla primero una pieza para que las negras enroquen corto más rápido'),
        l('It stops White from playing f4 and building an Austrian Attack', 'Impide que las blancas jueguen f4 y monten el Ataque Austriaco'),
      ],
      answer: 0,
      why: l(
        'The move order is the trick. …Nf6 forces White to spend a move defending e4; after Nc3 the c-pawn is blocked, so the most suffocating c4 structures disappear.',
        'El orden es el truco. …Cf6 obliga a las blancas a gastar una jugada defendiendo e4; tras Cc3 el peón c queda bloqueado y desaparecen las estructuras más sofocantes con c4.',
      ),
      arrows: arrows('key', 'g8f6'),
    },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'guided', line: AUSTRIAN_WALK, notes: AUSTRIAN_NOTES, theirNotes: AUSTRIAN_THEIR_NOTES, text: l('White chooses the Austrian Attack. Follow the arrows: strike the chain with …c5.', 'Las blancas eligen el Ataque Austriaco. Sigue las flechas: golpea la cadena con …c5.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: AUSTRIAN_WALK, notes: AUSTRIAN_NOTES, theirNotes: AUSTRIAN_THEIR_NOTES, text: l('The Austrian counterstrike from memory.', 'El contragolpe contra la Austriaca de memoria.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: ATTACK150_WALK, notes: ATTACK150_NOTES, theirNotes: ATTACK150_THEIR_NOTES, text: l('White builds the 150 Attack with Be3 and Qd2. From memory: use …c6 and …b5.', 'Las blancas construyen el Ataque 150 con Ae3 y Dd2. De memoria: usa …c6 y …b5.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: FIANCHETTO_WALK, notes: FIANCHETTO_NOTES, theirNotes: FIANCHETTO_THEIR_NOTES, text: l('White fianchettoes too. From memory: finish development, then hit with …e5.', 'Las blancas también fianchettan. De memoria: termina el desarrollo y golpea con …e5.') },
    { kind: 'walk', fen: GAME_START,
          before: GAME_START_LAST, side: 'b', mode: 'recall', line: H3_WALK, notes: H3_NOTES, theirNotes: H3_THEIR_NOTES, text: l('White spends time on h3 and a4. From memory: stay compact, then strike …d5.', 'Las blancas gastan tiempo en h3 y a4. De memoria: mantén la compactitud y golpea …d5.') },
    {
      kind: 'concept',
      fen: after(CLASSICAL_WALK),
          before: lastMoveOf(CLASSICAL_WALK),
      text: l(
        'You have met five White frames. The first three moves never change; after that, attack the exact centre White built. Space is only strong while it cannot be hit.',
        'Enfrentaste cinco marcos blancos. Las tres primeras jugadas no cambian; después ataca exactamente el centro que construyeron. El espacio solo es fuerte mientras no pueda golpearse.',
      ),
      marks: marks('key', 'g7 d4 e5'),
    },
  ],
}

export const PIRC: Lesson[] = [
  PIRC_SETUP_LESSON,
  {
    id: 'pirc-1',
    category: 'systems',
    system: 'pirc',
    level: 2,
    side: 'b',
    title: l('The Pirc dare', 'El desafío de la Pirc'),
    intro: l(
      'The Pirc lets White build a broad centre, then attacks it with piece pressure, …c5 or …e5, and queenside counterplay. Space is only strength if it survives.',
      'La Pirc permite a las blancas construir un centro amplio y luego lo ataca con presión de piezas, …c5 o …e5 y contrajuego en el flanco de dama. El espacio solo es fuerza si sobrevive.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 d6'),
          before: lastMoveOf('e4 d6'),
        text: l(
          '…d6 looks modest, but it is a flexible first move. You do not occupy the centre yet; you watch which pawn structure White commits to before choosing your counterattack.',
          '…d6 parece modesta, pero es una primera jugada flexible. Aún no ocupas el centro; observas qué estructura de peones eligen las blancas antes de escoger tu contraataque.',
        ),
        arrows: arrows('key', 'd7d6'),
        marks: [marks('key', 'e5')[0], marks('key', 'c5')[0]],
      },
      {
        kind: 'concept',
        fen: PIRC_SETUP,
          before: PIRC_SETUP_LAST,
        text: l(
          '…Nf6 attacks e4 and usually forces Nc3. That is a small victory: the knight blocks White’s c-pawn, so the most suffocating King’s Indian structures are off the board. Then …g6 completes the dark-square net.',
          '…Cf6 ataca e4 y normalmente fuerza Cc3. Es una pequeña victoria: el caballo bloquea el peón c blanco, así que las estructuras más sofocantes de la India de Rey desaparecen. Luego …g6 completa la red de casillas negras.',
        ),
        arrows: [...arrows('threat', 'f6e4'), ...arrows('route', 'f8g7')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4'),
          before: lastMoveOf('e4 d6 d4'),
        text: l('Why does this repertoire choose 2…Nf6 before …g6?', '¿Por qué este repertorio elige 2…Cf6 antes de …g6?'),
        options: [
          l('It attacks e4 and lures Nc3, blocking White’s c-pawn', 'Ataca e4 y provoca Cc3, bloqueando el peón c blanco'),
          l('It prepares …e5 at once, striking the centre first', 'Prepara …e5 de inmediato, golpeando primero el centro'),
          l('It rules out the aggressive Austrian Attack with f4', 'Descarta el agresivo Ataque Austriaco con f4'),
        ],
        answer: 0,
        why: l(
          'The move order matters. After …Nf6 White must defend e4, and Nc3 blocks c2-c4. A quick …g6 without …Nf6 can allow c4, when White chooses a completely different space advantage.',
          'El orden importa. Tras …Cf6 las blancas deben defender e4, y Cc3 bloquea c2-c4. Un …g6 rápido sin …Cf6 puede permitir c4, cuando las blancas eligen una ventaja de espacio completamente distinta.',
        ),
        arrows: arrows('key', 'g8f6'),
      },
      {
        kind: 'concept',
        fen: AUSTRIAN,
          before: AUSTRIAN_LAST,
        text: l(
          'This is the Austrian Attack: White’s most dangerous answer. pawns on e4, d4 and f4 want e4-e5, a kingside avalanche and a cramp. You must hit the chain now, not after castling.',
          'Este es el Ataque Austriaco: la respuesta más peligrosa de las blancas. Los peones e4, d4 y f4 quieren e4-e5, una avalancha en el flanco de rey y ahogarte. Debes golpear la cadena ahora, no después de enrocar.',
        ),
        arrows: [...arrows('threat', 'e4e5 f4f5'), ...arrows('plan', 'c7c5')],
        marks: [marks('key', 'd4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5'),
        text: l(
          'Yrjölä and Tella choose 5…c5. It attacks the base of the Austrian centre while White’s king is still central. The line is narrow, forcing and easier to control than the main …O-O jungle.',
          'Yrjölä y Tella eligen 5…c5. Ataca la base del centro austriaco mientras el rey blanco sigue en el centro. La línea es estrecha, forzada y más controlable que la selva principal de …O-O.',
        ),
        arrows: [...arrows('plan', 'c7c5'), ...arrows('threat', 'c5d4 g7d4')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_B5,
          before: AUSTRIAN_B5_LAST,
        text: l('White put the bishop on c4 as if Black had no punch left. Detonate the centre.', 'Las blancas pusieron el alfil en c4 como si a las negras no les quedara golpe. Detona el centro.'),
        moves: uci(AUSTRIAN_B5, 'b5 Bxb5 Nxe4 Nxe4 Qa5+ Nc3 Bxc3+ bxc3 Qxb5'),
        why: l(
          '…b5! is the Austrian trick. …Nxe4 destroys the central pawn, …Qa5+ attacks b5 with check, and …Bxc3+ followed by …Qxb5 completes the liquidation. Material is level, but White’s broad centre is gone.',
          '¡…b5! es el truco austriaco. …Cxe4 destruye el peón central, …Da5+ ataca b5 con jaque, y …Axc3+ seguido de …Dxb5 completa la liquidación. El material queda igualado, pero el amplio centro blanco ha desaparecido.',
        ),
        arrows: [...arrows('key', 'b7b5 f6e4 d8a5'), ...arrows('threat', 'a5b5')],
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5'),
        text: l(
          'Against quiet classical play, …Bg4 and …Nc6 pressure d4; then …e5 is the central counter. You are never trying to hold the centre forever — you are choosing the moment to break it.',
          'Contra el juego clásico tranquilo, …Ag4 y …Cc6 presionan d4; luego …e5 es el contragolpe central. Nunca intentas aguantar el centro eternamente: eliges el momento de romperlo.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('threat', 'g4f3 c6d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5'),
        text: l(
          'When White plays Be3 and Qd2, the c8 bishop can wait. …c6 and …b5 prepare …b4, hitting the knight on c3, and start queenside counterplay before White’s Bh6 exchange plan even begins.',
          'Cuando las blancas juegan Ae3 y Dd2, el alfil de c8 puede esperar. …c6 y …b5 preparan …b4, golpeando al caballo de c3, e inician el contrajuego antes de que empiece el plan de cambio con Ah6.',
        ),
        arrows: [...arrows('plan', 'c7c6 b7b5 b5b4'), ...arrows('threat', 'h6h7')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: PIRC_SETUP,
          before: PIRC_SETUP_LAST,
        text: l('What is the Pirc’s central bargain?', '¿Cuál es el trato central de la Pirc?'),
        options: [
          l('Black gives White space temporarily, then attacks the centre as a target', 'Las negras ceden espacio temporalmente y luego atacan el centro como objetivo'),
          l('Black keeps a solid shell and waits for White to overextend alone', 'Las negras mantienen un caparazón sólido y esperan a que las blancas se sobreextiendan solas'),
          l('Black gambits a central pawn early for rapid kingside development', 'Las negras entregan pronto un peón central a cambio de un rápido desarrollo en el flanco de rey'),
        ],
        answer: 0,
        why: l(
          'The Pirc is a counterpunching opening. If White keeps the broad centre healthy, White is better; your whole job is to make that centre move, loosen and become a target before it crushes you.',
          'La Pirc es una apertura de contragolpe. Si las blancas mantienen sano su centro amplio, son mejores; tu trabajo es obligarlo a moverse, aflojarlo y convertirlo en objetivo antes de que te aplaste.',
        ),
        marks: [marks('key', 'd4')[0], marks('key', 'e4')[0]],
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: CLASSICAL_WALK,
        notes: CLASSICAL_NOTES,
        theirNotes: CLASSICAL_THEIR_NOTES,
        text: l('Rebuild the Classical Pirc until the …e5 counterpunch. Say each reason as you play.', 'Reconstruye la Pirc clásica hasta el contragolpe …e5. Di cada razón mientras juegas.'),
      },
      {
        kind: 'puzzle',
        fen: CLASSICAL_CHOICE,
          before: CLASSICAL_CHOICE_LAST,
        text: l('White is calmly developed. Start the pressure on d4 with your bishop.', 'Las blancas están desarrolladas con calma. Inicia la presión sobre d4 con tu alfil.'),
        moves: uci(CLASSICAL_CHOICE, 'Bg4'),
        why: l(
          '…Bg4! pins the knight on f3. Together with …Nc6, it turns White’s solid d4 pawn into the target the whole Pirc is built around.',
          '¡…Ag4! clava al caballo de f3. Junto con …Cc6, convierte el sólido peón d4 blanco en el objetivo alrededor del cual se construye toda la Pirc.',
        ),
        arrows: arrows('key', 'c8g4'),
        marks: marks('key', 'd4'),
      },
    ],
  },
  {
    id: 'pirc-2',
    category: 'systems',
    system: 'pirc',
    level: 3,
    side: 'b',
    title: l('Counterplay blueprints', 'Planos de contrajuego'),
    intro: l(
      'Learn the three engines of the Pirc: the …c5 Austrian counterstrike, the flexible …e5 break, and the …c6/…b5 queenside expansion.',
      'Aprende los tres motores de la Pirc: el contragolpe …c5 contra la Austriaca, la ruptura flexible …e5 y la expansión …c6/…b5 en el flanco de dama.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: AUSTRIAN_LINE,
          before: AUSTRIAN_LINE_LAST,
        text: l(
          'After dxc5, do not panic about the pawn. …Qa5 attacks and recovers it, then …Bg4 and …Nc6 pile onto d4. Black’s pieces become active while White still has the big centre to defend.',
          'Tras dxc5, no entres en pánico por el peón. …Da5 lo ataca y lo recupera; luego …Ag4 y …Cc6 cargan contra d4. Las piezas negras se activan mientras las blancas aún deben defender su gran centro.',
        ),
        arrows: [...arrows('route', 'd8a5 a5c5'), ...arrows('threat', 'g4f3 c6d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_H3,
          before: AUSTRIAN_H3_LAST,
        text: l('White asks your bishop a question. Give the answer that keeps the dark squares alive.', 'Las blancas hacen una pregunta a tu alfil. Da la respuesta que mantiene vivas las casillas negras.'),
        moves: uci(AUSTRIAN_H3, 'Bxf3 Rxf3 O-O'),
        why: l(
          '…Bxf3! is not giving up the “good” bishop for nothing. It removes a defender of d4 and e5 before g4 traps it, then Black castles with pressure intact. The Pirc is about control, not piece worship.',
          '¡…Axf3! no regala el “buen” alfil sin motivo. Elimina un defensor de d4 y e5 antes de que g4 lo encierre, y luego las negras enrocan con presión intacta. La Pirc trata de control, no de adorar piezas.',
        ),
        arrows: [...arrows('key', 'g4f3'), ...arrows('plan', 'e8g8')],
        marks: [marks('key', 'd4')[0], marks('key', 'e5')[0]],
      },
      {
        kind: 'quiz',
        fen: AUSTRIAN_H3,
          before: AUSTRIAN_H3_LAST,
        text: l('Why can Black happily trade the bishop on f3 here?', '¿Por qué pueden las negras cambiar felizmente el alfil en f3 aquí?'),
        options: [
          l('The knight was a key defender of the centre, and the bishop had no good retreat', 'El caballo era un defensor clave del centro y el alfil no tenía buena retirada'),
          l('It forces White to recapture with the g-pawn, wrecking the kingside structure', 'Obliga a las blancas a recapturar con el peón g, destrozando su estructura del flanco de rey'),
          l('Black’s light-squared bishop is a bad piece here, so any trade improves Black', 'El alfil de casillas claras negro es una pieza mala aquí, así que cualquier cambio mejora a las negras'),
        ],
        answer: 0,
        why: l(
          'The bishop is not bad, but it is vulnerable to g4 and less important than the knight holding White’s centre together. Trade the piece White needs, not the piece you are emotionally attached to.',
          'El alfil no es malo, pero es vulnerable a g4 y menos importante que el caballo que sostiene el centro blanco. Cambia la pieza que las blancas necesitan, no la pieza a la que te encariñas.',
        ),
        arrows: arrows('key', 'g4f3'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 e5 Nfd7'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 e5 Nfd7'),
        text: l(
          'If White lunges e5, the knight steps back without shame. The advanced pawn becomes a hook: …c5 attacks d4, and …dxe5 or …f6 can make the whole Austrian chain disappear.',
          'Si las blancas se lanzan con e5, el caballo retrocede sin vergüenza. El peón avanzado se convierte en gancho: …c5 ataca d4, y …dxe5 o …f6 puede hacer desaparecer toda la cadena austriaca.',
        ),
        arrows: [...arrows('route', 'f6d7'), ...arrows('plan', 'c5d4 d6e5 f7f6')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: H3_BREAK,
          before: H3_BREAK_LAST,
        text: l('White chased the knight and advanced everything. Find the counterpunch that keeps Black alive.', 'Las blancas expulsaron al caballo y avanzaron todo. Encuentra el contragolpe que mantiene vivas a las negras.'),
        moves: uci(H3_BREAK, 'c5'),
        why: l(
          '…c5! attacks d4 before White consolidates e5. Passive moves leave the e4 pawn and White’s space untouched; this strike turns White’s centre into the battlefield instead.',
          '¡…c5! ataca d4 antes de que las blancas consoliden e5. Las jugadas pasivas dejan intactos el peón e4 y el espacio blanco; este golpe convierte el centro blanco en el campo de batalla.',
        ),
        arrows: [...arrows('key', 'c6c5'), ...arrows('threat', 'c5d4')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bd3 Bg4'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bd3 Bg4'),
        text: l(
          'The …c6/…b5 plan is not random flank pushing. It threatens …b4, challenging the c3 knight, gains room for …Nbd7 and …Qc7, and asks White whether the centre or the queenside is the real target.',
          'El plan …c6/…b5 no es un avance lateral al azar. Amenaza …b4, desafiando al caballo de c3, da espacio para …Cbd7 y …Dc7, y pregunta si el verdadero objetivo es el centro o el flanco de dama.',
        ),
        arrows: [...arrows('plan', 'b5b4 b8d7 d8c7'), ...arrows('route', 'c8g4')],
        marks: marks('key', 'c3'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2'),
        text: l('Why is …b5 timely in this position?', '¿Por qué es oportuna …b5 en esta posición?'),
        options: [
          l('It threatens …b4, driving away the defender of e4 before White is coordinated', 'Amenaza …b4, expulsando al defensor de e4 antes de que las blancas estén coordinadas'),
          l('It gains queenside space and prepares to castle long behind the pawns', 'Gana espacio en el flanco de dama y prepara el enroque largo tras los peones'),
          l('It prepares …Bb7 to pressure e4 along the long light-squared diagonal', 'Prepara …Ab7 para presionar e4 por la gran diagonal de casillas claras'),
        ],
        answer: 0,
        why: l(
          '…b5 threatens b4, driving the c3 knight away from e4’s defence. The move works because Black remains flexible: the king is uncommitted and the dark-squared bishop can still choose its post.',
          '…b5 amenaza b4, alejando al caballo de c3 de la defensa de e4. Funciona porque las negras siguen flexibles: el rey no está comprometido y el alfil de casillas negras aún puede elegir su puesto.',
        ),
        arrows: arrows('plan', 'b7b5 b5b4'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5 d5 Ne7'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5 d5 Ne7'),
        text: l(
          'When White closes with d5, the game changes shape. Now …c6, …f5 or queenside …b5 counterplay matter more than the pawn itself. A closed centre gives you time to regroup.',
          'Cuando las blancas cierran con d5, la partida cambia de forma. Ahora importan más …c6, …f5 o el contrajuego con …b5 que el peón mismo. Un centro cerrado te da tiempo para reagruparte.',
        ),
        arrows: [...arrows('route', 'c6e7'), ...arrows('plan', 'c7c6 f7f5 b7b5')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('d4 d6 c4 e5'),
          before: lastMoveOf('d4 d6 c4 e5'),
        text: l(
          'The same 1…d6 brain works after 1.d4. If White claims the centre with c4 and d4, …e5 is the direct question. You may transpose to independent English-type play instead of passive defence.',
          'El mismo cerebro de 1…d6 funciona tras 1.d4. Si las blancas reclaman el centro con c4 y d4, …e5 es la pregunta directa. Puedes transponer a juego independiente tipo Inglesa en vez de una defensa pasiva.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('threat', 'e5d4')],
        marks: marks('key', 'd4'),
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Bg4 Be3 Qa5 O-O Nc6',
        notes: LEVEL2_NOTES,
        theirNotes: AUSTRIAN_DEEP_THEIR_NOTES,
        text: l('Replay the Austrian counterstrike until every black piece joins the pressure on d4.', 'Repite el contragolpe contra la Austriaca hasta que cada pieza negra se una a la presión sobre d4.'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_QA5,
          before: AUSTRIAN_QA5_LAST,
        text: l('White captured your c-pawn. Recover it with activity instead of panic.', 'Las blancas capturaron tu peón c. Recupéralo con actividad en vez de pánico.'),
        moves: uci(AUSTRIAN_QA5, 'Qa5'),
        why: l(
          '…Qa5! attacks the c5 pawn and keeps the queen active. The Pirc often returns material immediately in exchange for piece pressure.',
          '¡…Da5! ataca el peón de c5 y mantiene activa a la dama. La Pirc suele recuperar material de inmediato a cambio de presión de piezas.',
        ),
        arrows: arrows('key', 'd8a5'),
        marks: marks('weak', 'c5'),
      },
    ],
  },
  {
    id: 'pirc-3',
    category: 'systems',
    system: 'pirc',
    level: 4,
    side: 'b',
    title: l('Burn the big center', 'Incendia el gran centro'),
    intro: l(
      'Pirc tactics punish greed and overextension. Learn to retreat in time, strike the base, and grab the material White leaves behind.',
      'Las tácticas de la Pirc castigan la codicia y la sobreextensión. Aprende a retirarte a tiempo, golpear la base y capturar el material que las blancas dejan atrás.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5 Nfd7 Nf3 c5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5 Nfd7 Nf3 c5'),
        text: l(
          'The Austrian centre looks terrifying, but every advanced pawn is also a hook. Once Black lands …c5, White must calculate every capture; “more space” has become “more targets.”',
          'El centro austriaco parece aterrador, pero cada peón avanzado también es un gancho. Cuando las negras logran …c5, las blancas deben calcular cada captura; “más espacio” se convirtió en “más objetivos”.',
        ),
        arrows: [...arrows('threat', 'c5d4 d6e5'), ...arrows('route', 'f6d7')],
        marks: [marks('weak', 'd4')[0], marks('weak', 'e5')[0]],
      },
      {
        kind: 'puzzle',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5'),
        text: l('White pushes before development. Save the knight, then hit the pawn chain immediately.', 'Las blancas avanzan antes de desarrollar. Salva el caballo y golpea la cadena de inmediato.'),
        moves: uci(after('e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 e5'), 'Nfd7 Nf3 c5'),
        why: l(
          '…Nfd7! is a retreat with a purpose. …c5! follows at once because the e5 pawn is only strong while d4 is protected. Never let White’s avalanche become permanent.',
          '¡…Cfd7! es una retirada con propósito. ¡…c5! llega de inmediato porque el peón e5 solo es fuerte mientras d4 esté protegido. Nunca permitas que la avalancha blanca se vuelva permanente.',
        ),
        arrows: [...arrows('route', 'f6d7'), ...arrows('plan', 'c7c5')],
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: AUSTRIAN_TRAP,
          before: AUSTRIAN_TRAP_LAST,
        text: l('White’s pieces are swarming, but the bishop on b5 is loose. Start a forcing sequence.', 'Las piezas blancas pululan, pero el alfil de b5 está suelto. Inicia una secuencia forzada.'),
        moves: uci(AUSTRIAN_TRAP, 'Bxb5 Nxb5 Qa5+ c3 Qxb5'),
        why: l(
          '…Bxb5! lures the knight onto b5, where …Qa5+ attacks it with check. After c3, …Qxb5 collects the piece. Black still must respect White’s knights, but the first point is material.',
          '¡…Axb5! atrae al caballo a b5, donde …Da5+ lo ataca con jaque. Tras c3, …Dxb5 cobra la pieza. Las negras aún deben respetar los caballos blancos, pero el primer punto es material.',
        ),
        arrows: [...arrows('key', 'd7b5 d8a5 a5b5'), ...arrows('threat', 'g4e5')],
        marks: marks('weak', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: OVERPUSH,
          before: OVERPUSH_LAST,
        text: l('White has just pushed e5 one move too late. Remove the chain and collect what falls.', 'Las blancas acaban de avanzar e5 una jugada demasiado tarde. Elimina la cadena y cobra lo que cae.'),
        moves: uci(OVERPUSH, 'dxe5 fxe5 Qxe5'),
        why: l(
          '…dxe5! first removes the advanced pawn. After fxe5, the queen picks up the loose pawn on e5. White pushed the centre without enough defenders — the Austrian avalanche evaporates.',
          '¡…dxe5! primero elimina el peón avanzado. Tras fxe5, la dama recoge el peón suelto de e5. Las blancas empujaron el centro sin suficientes defensores: la avalancha austriaca se evapora.',
        ),
        arrows: [...arrows('key', 'd6e5 a5e5'), ...arrows('threat', 'e5e4')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'concept',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
        text: l(
          'Sometimes the …e5 break liquidates everything. Do not measure the position by pawn structure alone: Black’s rook, bishop and knight activity can fully compensate a slightly loose formation.',
          'A veces la ruptura …e5 lo liquida todo. No midas la posición solo por la estructura: la actividad de torre, alfil y caballo negros puede compensar por completo una formación algo suelta.',
        ),
        arrows: [...arrows('key', 'e7e5'), ...arrows('plan', 'd8d2 g7b2')],
        marks: marks('key', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: ENDGAME_TRICK,
          before: ENDGAME_TRICK_LAST,
        text: l('White just grabbed on e5 in the queenless middlegame. Use the pinwheel capture.', 'Las blancas acaban de capturar en e5 en el medio juego sin damas. Usa la captura giratoria.'),
        moves: uci(ENDGAME_TRICK, 'Nxe4 Nxe4 Bxe5'),
        why: l(
          '…Nxe4! takes the centre pawn. If White recaptures the knight, …Bxe5 wins the knight on e5. The sequence trades knight for knight but leaves Black a clean pawn ahead.',
          '¡…Cxe4! toma el peón central. Si las blancas recapturan el caballo, …Axe5 gana el caballo de e5. La secuencia cambia caballo por caballo pero deja a las negras con un peón limpio de más.',
        ),
        arrows: [...arrows('key', 'f6e4 g7e5'), ...arrows('threat', 'e5d6')],
        marks: marks('weak', 'e5'),
      },
      {
        kind: 'puzzle',
        fen: BH6_TRAP,
          before: BH6_TRAP_LAST,
        text: l('White rushed Bh6 before securing the c3 knight. Drive it away, then take what it guarded.', 'Las blancas apuraron Ah6 antes de asegurar el caballo de c3. Expúlsalo y toma lo que defendía.'),
        moves: uci(BH6_TRAP, 'b4 Nd1 Nxe4'),
        why: l(
          '…b4! hits the only defender of e4. After Nd1, …Nxe4 wins the pawn because the knight that guarded it has been driven away. The queenside push was tactical, not merely positional.',
          '¡…b4! golpea al único defensor de e4. Tras Cd1, …Cxe4 gana el peón porque el caballo que lo defendía fue expulsado. El avance de flanco de dama era táctico, no solo posicional.',
        ),
        arrows: [...arrows('key', 'b5b4 f6e4'), ...arrows('route', 'c3d1')],
        marks: marks('weak', 'e4'),
      },
      {
        kind: 'quiz',
        fen: after('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
          before: lastMoveOf('e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be3 O-O Qd2 e5 dxe5 dxe5'),
        text: l('White can now exchange queens. Why is Black not automatically worse?', 'Las blancas ahora pueden cambiar damas. ¿Por qué las negras no están automáticamente peor?'),
        options: [
          l('A rook can recapture, and Black’s active pieces matter more than the loosened structure', 'Una torre puede recapturar, y las piezas activas negras importan más que la estructura suelta'),
          l('After the queen trade, Black simply wins the e4 pawn by force with …Nxe4 immediately', 'Tras el cambio de damas, las negras ganan sin más el peón e4 por la fuerza con …Cxe4 de inmediato'),
          l('White has not castled yet, so the queen trade leaves White’s king exposed in the centre', 'Las blancas aún no han enrocado, así que el cambio de damas deja a su rey expuesto en el centro'),
        ],
        answer: 0,
        why: l(
          'After Qxd8, Black can recapture with a rook and keep playing actively. The real danger is not the queen exchange itself but grabbing material lazily — as the …Nxe4/…Bxe5 trick shows.',
          'Tras Dxd8, las negras pueden recapturar con una torre y seguir jugando activamente. El verdadero peligro no es el cambio de damas, sino capturar material con pereza, como muestra el truco …Cxe4/…Axe5.',
        ),
        arrows: arrows('key', 'f8d8'),
      },
      {
        kind: 'walk',
        fen: GAME_START,
          before: GAME_START_LAST,
        side: 'b',
        mode: 'recall',
        line: LEVEL3_WALK,
        theirNotes: LEVEL3_THEIR_NOTES,
        notes: LEVEL3_NOTES,
        text: l('Rebuild the Austrian retreat: save the knight, then hit the base with …c5.', 'Reconstruye la retirada contra la Austriaca: salva el caballo y golpea la base con …c5.'),
      },
      {
        kind: 'puzzle',
        fen: H3_CHOICE,
          before: H3_CHOICE_LAST,
        text: l('White has spent moves on the flanks. Challenge the centre before it hardens.', 'Las blancas gastaron jugadas en los flancos. Desafía el centro antes de que se endurezca.'),
        moves: uci(H3_CHOICE, 'd5'),
        why: l(
          '…d5! is the direct question. Because White invested in h3 and a4, the centre is less supported than it looks.',
          '¡…d5! es la pregunta directa. Como las blancas invirtieron en h3 y a4, el centro está menos apoyado de lo que parece.',
        ),
        arrows: arrows('key', 'd6d5'),
        marks: marks('key', 'd5'),
      },
    ],
  },
]
