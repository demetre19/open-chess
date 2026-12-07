import type { Term } from '../terms'

/** Strategy, pawn structures, piece play and opening principles. */
export const STRATEGY_TERMS: Term[] = [
  {
    id: 'outpost',
    topic: 'strategy',
    term: { en: 'Outpost', es: 'Puesto avanzado' },
    what: { en: 'A square in or near the enemy camp that no enemy pawn can attack any more, usually supported by your own pawn.', es: 'Una casilla en o cerca del campo rival que ya ningún peón enemigo puede atacar, normalmente apoyada por un peón propio.' },
    why: { en: 'A knight on an outpost cannot be chased away — it attacks deep into the enemy position for the rest of the game.', es: 'Un caballo en un puesto avanzado no puede ser expulsado: ataca en lo profundo de la posición rival el resto de la partida.' },
    match: { en: ['outpost', 'outposts'], es: ['puesto avanzado', 'puestos avanzados'] },
  },
  {
    id: 'fianchetto',
    topic: 'opening',
    term: { en: 'Fianchetto', es: 'Fianchetto' },
    what: { en: 'Developing a bishop to the long diagonal by moving the knight\'s pawn one square (g3/Bg2, b3/Bb2, …g6/…Bg7).', es: 'Desarrollar un alfil en la gran diagonal moviendo una casilla el peón de caballo (g3/Ag2, b3/Ab2, …g6/…Ag7).' },
    why: { en: 'The bishop rakes the whole long diagonal and guards its king; but the pawn move leaves holes (f3/h3 or f6/h6) — trade that bishop and those squares get weak.', es: 'El alfil barre toda la gran diagonal y protege a su rey; pero la jugada de peón deja huecos (f3/h3 o f6/h6): si se cambia ese alfil, esas casillas se debilitan.' },
    match: { en: ['fianchetto', 'fianchettoes', 'fianchettoed', 'fianchettoing', 'fianchettos'], es: ['fianchetto', 'fianchettos', 'fianchetta', 'fianchettan', 'fianchettado'] },
    fen: 'rnbqk2r/ppppppbp/5np1/8/8/5NP1/PPPPPPBP/RNBQK2R w KQkq - 2 4',
  },
]
