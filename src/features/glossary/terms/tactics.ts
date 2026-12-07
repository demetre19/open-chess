import type { Term } from '../terms'

/** Tactical motifs, combinations and named mating patterns. */
export const TACTICS_TERMS: Term[] = [
  {
    id: 'pin',
    topic: 'tactics',
    term: { en: 'Pin', es: 'Clavada' },
    what: { en: 'A piece cannot move (or should not) because a more valuable piece stands behind it on the same line.', es: 'Una pieza no puede (o no debe) moverse porque detrás, en la misma línea, hay una pieza más valiosa.' },
    why: { en: 'A pinned piece is half a defender: attack it again and it falls, because it cannot step away.', es: 'Una pieza clavada es medio defensor: atácala otra vez y cae, porque no puede apartarse.' },
    match: { en: ['pin', 'pins', 'pinned', 'pinning'], es: ['clavada', 'clavadas', 'clava', 'clavado', 'clavar'] },
  },
]
