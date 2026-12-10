import type { L10n } from '../lessons/lessonData'
import type { Lang } from '../../settings'
import { localize } from '../../i18n/content'

/**
 * Hand-written answers to meta questions about the app itself ("what should I learn first?",
 * "how do paths work?", "how do I skip a lesson?"). English and Spanish live here, like the
 * glossary terms; the other languages come from the `askAnswers` overlays. The answer text may
 * contain **bold** segments, rendered by Ask's MetaAnswerCard.
 */
export interface MetaAnswer {
  id: string
  match: { en: string[]; es: string[] }
  q: L10n
  a: L10n
  links?: { label: L10n; to: string }[]
}

export const META_ANSWERS: MetaAnswer[] = [
  {
    id: 'learn-first',
    match: {
      en: ['learn first', 'what should i learn first', 'where should i start', 'start learning', 'where to start'],
      es: ['aprender primero', 'qué debería aprender primero', 'dónde empiezo', 'por dónde empiezo', 'empezar a aprender'],
    },
    q: { en: 'What should I learn first?', es: '¿Qué debería aprender primero?' },
    a: {
      en: 'Start in the **Learn hub**: open the **basics** first, then follow the road it lays out — basics, checkmates, tactics and endgames — before you pick an opening system path. A good first lesson is **Capture undefended pieces**: before every move, look for enemy pieces nobody defends and take them for free.',
      es: 'Empieza en el **centro de aprendizaje**: abre primero los **fundamentos** y sigue el camino que propone — fundamentos, mates, táctica y finales — antes de elegir una ruta de sistema de apertura. Una buena primera lección es **Captura piezas indefensas**: antes de cada jugada, busca piezas rivales que nadie defiende y cómelas gratis.',
    },
    links: [
      { label: { en: 'Open the Learn hub', es: 'Abrir el centro de aprendizaje' }, to: '/lessons' },
      { label: { en: 'Start: Capture undefended pieces', es: 'Empieza: Captura piezas indefensas' }, to: '/lessons/hanging-pieces' },
    ],
  },
  {
    id: 'paths',
    match: {
      en: ['how do paths work', 'paths work', 'what is a path', 'opening path', 'learning path'],
      es: ['cómo funcionan las rutas', 'funcionan las rutas', 'qué es una ruta', 'ruta de aprendizaje', 'ruta de apertura'],
    },
    q: { en: 'How do paths work?', es: '¿Cómo funcionan las rutas?' },
    a: {
      en: 'A **path** is one opening system learned step by step: finish a level to **unlock the next**, play its moves by hand, drill them until they feel easy, then take the final exam. Follow a path **end to end** instead of jumping between systems — depth you can recall beats lines you only recognise.',
      es: 'Una **ruta** es un sistema de apertura aprendido paso a paso: termina un nivel para **desbloquear el siguiente**, juega sus jugadas con la mano, practícalas hasta que te resulten fáciles y haz el examen final. Sigue una ruta **de principio a fin** en vez de saltar entre sistemas: la profundidad que recuerdas vale más que las líneas que solo reconoces.',
    },
    links: [
      { label: { en: 'See the paths in Learn', es: 'Ver las rutas en Aprender' }, to: '/lessons' },
      { label: { en: 'Example path: the London, level 1', es: 'Ruta de ejemplo: Londres, nivel 1' }, to: '/lessons/london-1' },
    ],
  },
  {
    id: 'exam',
    match: {
      en: ['what is the final exam', 'final exam', 'what is the exam', 'practice exam', 'system exam'],
      es: ['qué es el examen final', 'examen final', 'qué es el examen', 'examen de práctica', 'examen del sistema'],
    },
    q: { en: 'What is the final exam?', es: '¿Qué es el examen final?' },
    a: {
      en: 'The **final exam** belongs to one opening system: after its lessons and drills, it asks the whole system **once, shuffled, with no second chances** — and you need **85%** to pass. Find it on the system’s card in Learn; retake it after a week to check what stuck.',
      es: 'El **examen final** pertenece a un sistema de apertura: tras sus lecciones y ejercicios, pregunta todo el sistema **una vez, mezclado y sin segundas oportunidades**, y necesitas un **85 %** para aprobar. Lo encuentras en la tarjeta del sistema en Aprender; repítelo una semana después para ver qué se quedó.',
    },
    links: [
      { label: { en: 'Exams live in Learn', es: 'Los exámenes están en Aprender' }, to: '/lessons' },
      { label: { en: 'Example: the London exam', es: 'Ejemplo: el examen de Londres' }, to: '/practice/exam/london' },
    ],
  },
  {
    id: 'daily-puzzle',
    match: {
      en: ['what is the daily puzzle', 'daily puzzle', 'puzzle a day', 'rated puzzle a day'],
      es: ['qué es el puzzle del día', 'puzzle del día', 'puzzle diario', 'un puzzle al día'],
    },
    q: { en: 'What is the daily puzzle?', es: '¿Qué es el puzzle del día?' },
    a: {
      en: 'The **daily puzzle** is one **rated puzzle a day** — the same for everyone that day. It counts **once**: coming back later is practice, not a new attempt. Find it under **Puzzles → Daily puzzle**.',
      es: 'El **puzzle del día** es un **puzzle puntuado al día**: el mismo para todo el mundo ese día. Cuenta **una sola vez**: volver más tarde es práctica, no un intento nuevo. Lo encuentras en **Puzles → Puzzle del día**.',
    },
    links: [
      { label: { en: 'Play today’s daily puzzle', es: 'Jugar el puzzle de hoy' }, to: '/puzzles/daily' },
      { label: { en: 'All puzzles', es: 'Todos los puzzles' }, to: '/puzzles' },
    ],
  },
  {
    id: 'skip-lesson',
    match: {
      en: ['skip a lesson', 'skip lesson', 'skip this lesson', 'already know this lesson'],
      es: ['saltar una lección', 'salto una lección', 'saltar lección', 'saltar esta lección', 'ya sé esta lección'],
    },
    q: { en: 'How do I skip a lesson I already know?', es: '¿Cómo salto una lección que ya sé?' },
    a: {
      en: 'Open the lesson and tap **Skip lesson**: it **marks the lesson done without stars** and opens the next one — or takes you back to Learn if it was the last. Use it when you already know the idea; skipping keeps the path moving past what you have mastered.',
      es: 'Abre la lección y toca **Saltar lección**: **marca la lección como hecha, sin estrellas**, y abre la siguiente, o te lleva de vuelta a Aprender si era la última. Úsala cuando ya sabes la idea; saltar hace que la ruta avance más allá de lo que ya dominas.',
    },
    links: [{ label: { en: 'Open Learn to pick a lesson', es: 'Abrir Aprender y elegir una lección' }, to: '/lessons' }],
  },
  {
    id: 'turn-chat-on',
    match: {
      en: ['turn the ask chat on', 'turn chat on', 'ask chat assistant', 'enable the chat', 'chat in settings'],
      es: ['encender el chat de ayuda', 'enciendo el chat', 'activar el chat', 'activar el asistente', 'chat en ajustes', 'encender el chat'],
    },
    q: { en: 'How do I turn the Ask chat on?', es: '¿Cómo enciendo el chat de ayuda?' },
    a: {
      en: 'Go to **Settings → Ask chat assistant** and switch it on. The floating chat button then appears everywhere — press and hold it to drag it somewhere better. Switch it off in the same place to hide it again.',
      es: 'Ve a **Ajustes → Asistente de chat** y actívalo. El botón flotante del chat aparecerá en todas partes: mantenlo pulsado para arrastrarlo a un sitio mejor. Desactívalo en el mismo lugar para ocultarlo de nuevo.',
    },
    links: [{ label: { en: 'Open Settings', es: 'Abrir Ajustes' }, to: '/settings' }],
  },
  {
    id: 'glossary',
    match: {
      en: ['what is the glossary', 'glossary', 'chess dictionary', 'term definitions'],
      es: ['qué es el glosario', 'glosario', 'diccionario de ajedrez', 'definiciones de términos'],
    },
    q: { en: 'What is the glossary?', es: '¿Qué es el glosario?' },
    a: {
      en: 'The **glossary** is the app’s chess dictionary: every term the lessons use, **A–Z**, each with what it means and why it matters. In lessons the words are **underlined** — tap one to see its card without leaving the lesson.',
      es: 'El **glosario** es el diccionario de ajedrez de la app: todos los términos que usan las lecciones, **de la A a la Z**, cada uno con qué significa y por qué importa. En las lecciones las palabras están **subrayadas**: toca una para ver su tarjeta sin salir de la lección.',
    },
    links: [{ label: { en: 'Open the glossary', es: 'Abrir el glosario' }, to: '/lessons/glossary' }],
  },
  {
    id: 'puzzles-drills',
    match: {
      en: ['opening drills', 'puzzles and openings', 'what are puzzles', 'opening practice'],
      es: ['ejercicios de apertura', 'puzzles y aperturas', 'qué son los puzzles', 'practicar aperturas'],
    },
    q: { en: 'What are puzzles and opening drills?', es: '¿Qué son los puzzles y los ejercicios de apertura?' },
    a: {
      en: '**Puzzles** train you to spot tactics in one position: find the winning move, move by move. **Opening drills** live under Openings: you replay a system’s setup by hand until the moves are yours. Puzzles sharpen your eye; drills make your repertoire automatic.',
      es: 'Los **puzzles** entrenan para ver la táctica en una posición: encuentra la jugada ganadora, jugada a jugada. Los **ejercicios de apertura** están en Aperturas: repites la puesta en escena de un sistema con la mano hasta que las jugadas sean tuyas. Los puzzles afilan la vista; los ejercicios hacen automático tu repertorio.',
    },
    links: [
      { label: { en: 'Play puzzles', es: 'Jugar a los puzzles' }, to: '/puzzles' },
      { label: { en: 'Open opening drills', es: 'Abrir los ejercicios de apertura' }, to: '/openings' },
    ],
  },
]

export const META_BY_ID = new Map(META_ANSWERS.map((a) => [a.id, a]))

/** Localized question, answer and link labels for a meta answer (overlay keys `askAnswers.<id>.*`). */
export const metaText = (a: MetaAnswer, lang: Lang) => ({
  q: localize(a.q, lang, `askAnswers.${a.id}.q`),
  a: localize(a.a, lang, `askAnswers.${a.id}.a`),
  links: (a.links ?? []).map((l, i) => ({
    to: l.to,
    label: localize(l.label, lang, `askAnswers.${a.id}.links.${i}.label`),
  })),
})
