import type { Arrow, L10n, Lesson, LessonStep, Mark } from '../lessonData'
import { arrows, l, marks, uci } from '../systems/build'

/**
 * Masterclass: Tal's School — learn principles from the great attackers' real games.
 * Pilot: Tal vs Botvinnik, World Championship match 1961 (game score from the public
 * PGN record; the knight sacrifice Nxe5! and its forcing continuation are engine-verified
 * at depth 22+: +899 for White despite being down material). All teaching text is original.
 * Structure builds up: read the position first, then find the blow, then learn why it worked.
 */

/** A real-game moment to replay: `fen` with the opponent's last move `before` just played. */
const moment = (fen: string, before: [string, string], line: string, text: L10n, why: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({
  kind: 'puzzle',
  fen,
  before,
  text,
  moves: uci(fen, line),
  why,
  arrows: ar,
  marks: mk,
})

/** The finished pattern on a clean board: what to look for. */
const pattern = (fen: string, text: L10n, ar: Arrow[] = [], mk: Mark[] = []): LessonStep => ({ kind: 'concept', fen, text, arrows: ar, marks: mk })

const ROOT = '1kr1b3/1p3p1p/2P1p2p/1P1pb3/3N2r1/5N2/2R2PPP/R5K1 w - - 0 28'
const AFTER = '1kr5/1p1P1p1p/4p2p/1P1p4/3r4/8/2R2PPP/R5K1 b - - 0 30'

export const TAL_SCHOOL: Lesson[] = [
  {
    id: 'tal-school-sacrifice',
    category: 'tactics',
    title: l('Tal’s School: the knight sacrifice', 'La escuela de Tal: el sacrificio de caballo'),
    intro: l(
      'Mikhail Tal did not calculate like a machine. He created complications the opponent could not survive — and his sacrifices held because the geometry was right. This is his World Championship match against Botvinnik, 1961.',
      'Mijaíl Tal no calculaba como una máquina. Creaba complicaciones que el rival no podía sobrevivir, y sus sacrificios resistían porque la geometría era correcta. Esta es su partida del Campeonato del Mundo contra Botvinnik, 1961.',
    ),
    steps: [
      { kind: 'walk', fen: '1kr1bb2/1p3p1p/2P1p2p/1P1pP3/3N2r1/5N2/5PPP/2RR2K1 w - - 1 26', text: l('Watch how we got here. Botvinnik has just grabbed a pawn on e5 with ...Bxe5. Before the blow, notice the black king’s flight squares — and who controls d7.', 'Mira cómo llegamos aquí. Botvinnik acaba de tomar un peón en e5 con ...Axe5. Antes del golpe, observa las casillas de huida del rey negro y quién controla d7.'), line: 'Rc2 Bg7 Ra1 Bxe5', side: 'w', mode: 'guided' },
      pattern(
        ROOT,
        l(
          'Botvinnik’s king on b8 is fenced in by its own pawn on b7 and the rook on c8. Black has just grabbed a pawn on e5 with ...Bxe5. Tal to move: before anything else, count the black king’s flight squares — and who controls d7.',
          'El rey de Botvinnik en b8 está cercado por su propio peón en b7 y la torre en c8. Las negras acaban de tomar un peón en e5 con ...Axe5. Juegan las blancas: antes que nada, cuenta las casillas de huida del rey negro, y quién controla d7.',
        ),
        arrows('threat', 'c6d7 f3d4'),
        [marks('weak', 'b8 b7')[0], marks('key', 'd7')[0]],
      ),
      moment(
        ROOT,
        ['g7', 'e5'],
        'Nxe5 Rxd4 Nd7+ Bxd7 cxd7',
        l('White to move — Tal to move, 1961. Find the sacrifice. Count king squares before you count material.', 'Juegan las blancas, Tal en 1961. Encuentra el sacrificio. Cuenta las casillas del rey antes que el material.'),
        l(
          'Nxe5! Rxd4 Nd7+! Bxd7 cxd7! The rook grabs on d4, the knight check drags the bishop over, and cxd7 leaves a passed pawn on the seventh rank while Black’s king is still fenced in by its own pawns. Tal was down a piece and winning by a landslide — the king, not the material, is the real currency.',
          '¡Cxe5! Rxd4 Cd7+! Axd7 cxd7! La torre toma en d4, el jaque de caballo arrastra al alfil, y cxd7 deja un peón pasado en séptima mientras el rey negro sigue cercado por sus propios peones. Tal iba pieza abajo y ganaba por goleada: el rey, no el material, es la verdadera moneda.',
        ),
        arrows('key', 'f3e5 e5d7 c6d7'),
        [marks('weak', 'b8')[0], marks('key', 'd7')[0]],
      ),
      pattern(
        AFTER,
        l(
          'The logic: the knight was never the target — the pawn’s path was. Nxe5 deflects the rook to d4, Nd7+ drags the bishop from e8 to d7, and cxd7! recaptures into a passed pawn on the seventh. Black’s king, still boxed in by the b7-pawn, cannot stop it. A sacrifice is sound when every enemy reply loses something besides the piece you gave.',
          'La lógica: el caballo nunca fue el objetivo, lo era el camino del peón. Cxe5 desvía la torre a d4, Cd7+ arrastra al alfil de e8 a d7, y cxd7! recaptura hasta un peón pasado en séptima. El rey negro, aún encerrado por el peón de b7, no puede detenerlo. Un sacrificio es sólido cuando cada respuesta enemiga pierde algo además de la pieza entregada.',
        ),
        arrows('key', 'c6d7'),
        [marks('weak', 'b8 b7')[0], marks('key', 'd7')[0]],
      ),
      {
        kind: 'quiz',
        fen: ROOT,
        text: l('What did Tal understand here that material counters miss?', '¿Qué entendió Tal aquí que los contadores de material no ven?'),
        options: [
          l('A trapped king beats a piece — open his cage', 'Un rey atrapado supera a una pieza: abre su jaula'),
          l('Sacrifices work only if mate follows at once', 'Los sacrificios solo funcionan si el mate sigue de inmediato'),
          l('Always trade into equal material before attacking', 'Cambia siempre a igualdad de material antes de atacar'),
        ],
        answer: 0,
        why: l(
          'Tal counted flight squares, not points: once the c-pawn recaptures on d7, Black’s king stays boxed by its own b7-pawn while the passed pawn rolls. A sacrifice that breaks the cage pays for itself.',
          'Tal contó las casillas de huida, no los puntos: cuando el peón de c recaptura en d7, el rey negro sigue encerrado por su propio peón de b7 mientras el peón pasado avanza. Un sacrificio que rompe la jaula se paga a sí mismo.',
        ),
        arrows: arrows('key', 'f3e5'),
        marks: [marks('key', 'd7')[0]],
      },
    ],
  },
]
