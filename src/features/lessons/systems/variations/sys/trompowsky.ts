import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'trompowsky',
  root: {
    you: l(
      'You pin the f6 knight on move two and ask Black uncomfortable questions from the start. Your bishop trade damages their structure.',
      'Clavas el caballo de f6 en la segunda jugada y haces preguntas incómodas desde el inicio. Tu cambio de alfil daña su estructura.',
    ),
    plan: l(
      'You play Bg5 at once, meet …Ne4 with Bf4, and build with f3 plus e3/e4 — the pin stays useful long after the trade.',
      'Juegas Ag5 enseguida, respondes a …Ce4 con Af4 y construyes con f3 más e3/e4: la clavada sigue útil mucho después del cambio.',
    ),
    planArrows: 'd2d4 c1g5',
  },
  nodes: [
    {
      id: 'ne4-main',
      line: 'd4 Nf6 Bg5 Ne4',
      name: l('Bg5 Ne4: the knight kicks', 'Ag5 Ce4: el caballo patea'),
      you: l(
        'Black kicks your bishop with …Ne4 and grabs the centre square. Your retreat Bf4 keeps the pin’s spirit and develops with tempo.',
        'Las negras patean tu alfil con …Ce4 y toman el centro. Tu retirada Af4 conserva el espíritu de la clavada y desarrolla con tempo.',
      ),
      plan: l(
        'You retreat Bf4. After …d5 f3 expels the knight, and e3 completes the shell around your favourite outposts.',
        'Retrocedés Af4. Tras …d5 f3 expulsa al caballo, y e3 completa la coraza alrededor de tus puestos favoritos.',
      ),
      planArrows: 'c1f4',
      watch: l(
        'Bxf6 gxf6 looks tempting but hands Black the bishop pair for free — Bf4 keeps the tension Black hates.',
        'Bxf6 gxf6 parece tentador pero regala la pareja de alfiles: Af4 conserva la tensión que las negras odian.',
      ),
    },
    {
      id: 'd5-trade',
      line: 'd4 Nf6 Bg5 d5',
      name: l('Bg5 d5: trade the pin', 'Ag5 d5: cambia la clavada'),
      you: l(
        'Black challenges the centre and invites the trade. Your Bxf6 damages their pawn structure before it forms.',
        'Las negras desafían el centro e invitan al cambio. Tu Bxf6 daña su estructura de peones antes de que se forme.',
      ),
      plan: l(
        'You trade Bxf6. After gxf6 e3, your central pawns and lead in development are worth more than their bishops.',
        'Cambias Bxf6. Tras gxf6 e3, tus peones centrales y ventaja de desarrollo valen más que sus alfiles.',
      ),
      planArrows: 'g5f6',
      watch: l(
        'e4 at once walks into …dxe4: build e3 first, and the centre break comes when their structure cannot answer.',
        'e4 enseguida entra en …dxe4: primero construye e3, y la ruptura central llega cuando su estructura no puede responder.',
      ),
    },
    {
      id: 'g6-trade',
      line: 'd4 Nf6 Bg5 g6',
      name: l('Bg5 g6: the fianchetto invite', 'Ag5 g6: la invitación al fianchetto'),
      you: l(
        'Black fianchettos and dares you to trade. Your Bxf6 accepts: …exf6 damages the kingside every bit as much.',
        'Las negras fianchettean y te retan a cambiar. Tu Bxf6 acepta: …exf6 daña el flanco de rey igual de mucho.',
      ),
      plan: l(
        'You trade Bxf6 and play e3 next: after …exf6 their king’s shelter has holes your pieces will visit all game.',
        'Cambias Bxf6 y juegas e3 a continuación: tras …exf6 el refugio de su rey tiene agujeros que tus piezas visitarán toda la partida.',
      ),
      planArrows: 'g5f6',
      watch: l(
        'The f8-bishop does not attack f6 after …g6 — Bxf6 is safe here, unlike the …d5 order where …gxf6 follows.',
        'El alfil de f8 no ataca f6 tras …g6: Bxf6 es seguro aquí, a diferencia del orden …d5 donde sigue …gxf6.',
      ),
    },
    {
      id: 'd5-structure',
      line: 'd4 Nf6 Bg5 d5 Bxf6 gxf6',
      name: l('gxf6: the damaged kingside', 'gxf6: el flanco de rey dañado'),
      you: l(
        'Black recaptures with the g-pawn and opens the g-file against their own king. Your e3 consolidates the centre you won.',
        'Las negras recapturan con el peón g y abren la columna g contra su propio rey. Tu e3 consolida el centro que ganaste.',
      ),
      plan: l(
        'You play e3, castle next, and let the doubled f-pawns become permanent weaknesses your pieces sit on.',
        'Juegas e3, enrocas a continuación y dejas que los peones doblados de f se vuelvan debilidades permanentes donde se sientan tus piezas.',
      ),
      planArrows: 'e2e3',
      watch: l(
        'Their bishop pair needs open lines you control: keep the centre closed with pawns and they stay decorative.',
        'Su pareja de alfiles necesita líneas abiertas que tú controlas: mantén cerrado el centro con peones y quedarán decorativos.',
      ),
    },
    {
      id: 'f3-expel',
      line: 'd4 Nf6 Bg5 Ne4 Bf4 d5',
      name: l('f3: expelling the knight', 'f3: expulsando al caballo'),
      you: l(
        'Black grabs the centre with …d5 and the knight sits proudly on e4. Your f3 asks both questions at once.',
        'Las negras toman el centro con …d5 y el caballo se sienta orgulloso en e4. Tu f3 hace ambas preguntas a la vez.',
      ),
      plan: l(
        'You play f3. After …Nf6 e3, your centre is built, their knight is homeless, and the pin’s work is done.',
        'Juegas f3. Tras …Cf6 e3, tu centro está construido, su caballo no tiene hogar y el trabajo de la clavada está hecho.',
      ),
      planArrows: 'f2f3',
      watch: l(
        'fxe4 dxe4 gifts them the centre: expel the knight first, capture nothing, and keep every pawn lever yours.',
        'fxe4 dxe4 les regala el centro: primero expulsa al caballo, no captures nada, y conserva todas las palancas de peón.',
      ),
    },
    {
      id: 'exf6-structure',
      line: 'd4 Nf6 Bg5 g6 Bxf6 exf6',
      name: l('exf6: the other damage', 'exf6: el otro daño'),
      you: l(
        'Black recaptures with the e-pawn and the centre opens toward their king. Your e3 welcomes the position they chose.',
        'Las negras recapturan con el peón e y el centro se abre hacia su rey. Tu e3 recibe la posición que ellos eligieron.',
      ),
      plan: l(
        'You play e3 and castle: the doubled f-pawns plus the open e-file are targets your rooks will collect all game.',
        'Juegas e3 y enrocas: los peones doblados de f más la columna e abierta son objetivos que tus torres cobrarán toda la partida.',
      ),
      planArrows: 'e2e3',
      watch: l(
        'Their fianchetto bishop now sits behind wrecked pawns: …Bg7 defends less every time you trade queenside pieces.',
        'Su alfil fianchettado ahora está tras peones rotos: …Ag7 defiende menos cada vez que cambias piezas de dama.',
      ),
    },
    {
      id: 'c5-break',
      line: 'd4 Nf6 Bg5 c5',
      name: l('Bg5 c5: the central push', 'Ag5 c5: el empuje central'),
      you: l(
        'Black pushes …c5 against your pin and grabs the centre race. Your d4 keeps the tension and your bishop stays useful.',
        'Las negras empujan …c5 contra tu clavada y toman la delantera central. Tu d4 conserva la tensión y tu alfil sigue útil.',
      ),
      plan: l(
        'You keep d4 played and build e3/c4 next: the pin on f6 still asks questions every single move.',
        'Mantienes d4 jugado y construyes e3/c4 a continuación: la clavada en f6 sigue haciendo preguntas cada jugada.',
      ),
      planArrows: 'd2d4',
      watch: l(
        'cxd5 cxd5 trades your centre for nothing: keep d4 and let e3/c4 decide the central fight in your favour.',
        'cxd5 cxd5 cambia tu centro por nada: conserva d4 y deja que e3/c4 decidan la lucha central a tu favor.',
      ),
    },
    {
      id: 'e6-pin',
      line: 'd4 Nf6 Bg5 e6',
      name: l('Bg5 e6: the solid answer', 'Ag5 e6: la respuesta sólida'),
      you: l(
        'Black supports the centre solidly with …e6 instead of kicking. Your e4 break seizes the space before …d5 arrives.',
        'Las negras apoyan el centro sólidamente con …e6 en vez de patear. Tu ruptura e4 toma el espacio antes de que llegue …d5.',
      ),
      plan: l(
        'You push e4. After …Nxe4 dxe4 your pawns own the centre and the pin bishop retreats with tempo to spare.',
        'Avanzas e4. Tras …Cxe4 dxe4 tus peones dominan el centro y el alfil clavado retrocede con tempo de sobra.',
      ),
      planArrows: 'e2e4',
      watch: l(
        '…d5 next is met by exd5: never let Black equalise the centre for free after your e4 break.',
        '…d5 a continuación se encuentra con exd5: nunca permitas que las negras igualen el centro gratis tras tu ruptura e4.',
      ),
    },
    {
      id: 'bf5-after',
      line: 'd4 Nf6 Bg5 d5 Bxf6 gxf6 e3 Bf5',
      name: l('e3 Bf5: the bishop wakes', 'e3 Af5: despierta el alfil'),
      you: l(
        'Black develops the bishop to f5 after the trade structure. Your Nc3 develops with tempo and eyes e4.',
        'Las negras desarrollan el alfil a f5 tras la estructura cambiada. Tu Cc3 desarrolla con tempo y apunta a e4.',
      ),
      plan: l(
        'You play Nc3, then c4: the centre break comes while their bishops still coordinate around damaged pawns.',
        'Juegas Cc3, luego c4: la ruptura central llega mientras sus alfiles aún coordinan alrededor de peones dañados.',
      ),
      planArrows: 'b1c3',
      watch: l(
        'Bd3 Bxf3 trades into their favourite structure: keep bishops on and let c4 decide the centre.',
        'Ad3 Axf3 cambia hacia su estructura favorita: conserva los alfiles y deja que c4 decida el centro.',
      ),
    },
    {
      id: 'e6-after',
      line: 'd4 Nf6 Bg5 d5 Bxf6 gxf6 e3 e6',
      name: l('e3 e6: the quiet recapture', 'e3 e6: la recaptura tranquila'),
      you: l(
        'Black plays the quiet …e6 and completes the shell. Your c4 break challenges the centre Black just built calmly.',
        'Las negras juegan el tranquilo …e6 y completan la coraza. Tu ruptura c4 desafía el centro que las negras acaban de construir con calma.',
      ),
      plan: l(
        'You push c4. After …c6 cxd5 exd5 your pawns keep the grip and their damaged kingside stays a target.',
        'Avanzas c4. Tras …c6 cxd5 exd5 tus peones conservan el agarre y su flanco de rey dañado sigue siendo un objetivo.',
      ),
      planArrows: 'c2c4',
      watch: l(
        '…c5 next is met by dxc5: never let Black’s quiet shell become a free …c5 centre break.',
        '…c5 a continuación se encuentra con dxc5: nunca permitas que la coraza tranquila negra se vuelva una ruptura central …c5 gratis.',
      ),
    },
    {
      id: 'nxe4-take',
      line: 'd4 Nf6 Bg5 e6 e4 Nxe4',
      name: l('e4 Nxe4: the central trade', 'e4 Cxe4: el cambio central'),
      you: l(
        'Black captures your e4 break with the knight. Your dxe4 recapture owns the centre the trade was fought over.',
        'Las negras capturan tu ruptura e4 con el caballo. Tu recaptura dxe4 domina el centro por el que se luchó el cambio.',
      ),
      plan: l(
        'You recapture dxe4, then Nf3 and c4: the pawns Black traded into become your permanent central advantage.',
        'Recapturas dxe4, luego Cf3 y c4: los peones que las negras cambiaron se vuelven tu ventaja central permanente.',
      ),
      planArrows: 'd4e4',
      watch: l(
        'Bxf6 Bxf6 next trades into their bishop pair: keep the pin bishop and let the pawn centre talk.',
        'Bxf6 Bxf6 a continuación cambia hacia su pareja de alfiles: conserva el alfil clavado y deja hablar al centro de peones.',
      ),
    },
    {
      id: 'h6-retreat',
      line: 'd4 Nf6 Bg5 e6 e4 h6',
      name: l('e4 h6: the bishop retreats', 'e4 h6: retrocede el alfil'),
      you: l(
        'Black chases your bishop with …h6 instead of trading. Your Bxf6 trade accepts the challenge and keeps the centre yours.',
        'Las negras persiguen tu alfil con …h6 en vez de cambiar. Tu cambio Bxf6 acepta el desafío y conserva el centro tuyo.',
      ),
      plan: l(
        'You trade Bxf6 at once. After …exf6 the centre is yours and their kingside is wrecked — Bh4 retreats only lose time.',
        'Cambias Bxf6 enseguida. Tras …exf6 el centro es tuyo y su flanco de rey está roto: retroceder a h4 solo pierde tiempo.',
      ),
      planArrows: 'g5f6',
      watch: l(
        'Bh4 retreats lose time while …g5 comes free: trade on f6 and make every …h6 pawn a weakness you visit later.',
        'Retroceder a h4 pierde tiempo mientras …g5 llega gratis: cambia en f6 y convierte cada peón …h6 en una debilidad que visitarás después.',
      ),
    },
  ],
}
