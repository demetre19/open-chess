import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-slav',
  root: {
    you: l(
      'You meet the Slav with e3: solid, low-theory development. Their reply decides whether you trade on d5, recapture on c4 or break with e4.',
      'Enfrentas la Eslava con e3: desarrollo sólido y de poca teoría. Su respuesta decide si cambias en d5, recapturas en c4 o rompes con e4.',
    ),
    plan: l(
      'You play d4, c4, Nf3 and e3. Trade when the bishop leaves, recapture cleanly after …dxc4, and prepare e4 against slow setups.',
      'Juegas d4, c4, Cf3 y e3. Cambia cuando salga el alfil, recaptura limpio tras …dxc4 y prepara e4 contra esquemas lentos.',
    ),
    planArrows: 'd2d4 c2c4 g1f3 e2e3',
  },
  nodes: [
    {
      id: 'bishop-outside',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5',
      name: l('…Bf5: the early bishop', '…Af5: el alfil temprano'),
      you: l(
        'They free the bishop before locking it with …e6, but b7 and d5 become loose. Your trade on d5 opens the c-file and starts the pressure.',
        'Liberan el alfil antes de encerrarlo con …e6, pero b7 y d5 quedan sueltos. Tu cambio en d5 abre la columna c e inicia la presión.',
      ),
      plan: l(
        'You capture cxd5, then use Qb3 against b7 and d5. If queens come off, your rook and knight enjoy the c-file and e5.',
        'Capturas cxd5 y luego usas Db3 contra b7 y d5. Si las damas se cambian, tu torre y tu caballo disfrutan de la columna c y e5.',
      ),
      planArrows: 'c4d5',
      watch: l(
        '…Qb6 challenges your queen and eyes b2. Trade on b6 when it leaves them with doubled b-pawns, not because it feels automatic.',
        '…Db6 desafía a tu dama y mira a b2. Cambia en b6 cuando les deje peones b doblados, no porque parezca automático.',
      ),
    },
    {
      id: 'open-capture',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 dxc4',
      name: l('…dxc4: the open Slav', '…dxc4: la Eslava abierta'),
      you: l(
        'They take before you are ready and hand your bishop a free development. In return you must prove that the extra space in the centre matters.',
        'Toman antes de que estés listo y regalan a tu alfil un desarrollo gratis. A cambio debes probar que el espacio extra en el centro importa.',
      ),
      plan: l(
        'You recapture Bxc4, castle, then use Qe2, Rd1 and Nc3 to support e4. The break comes before their queenside pawns settle.',
        'Recapturas Axc4, enrocas y luego usas De2, Td1 y Cc3 para apoyar e4. La ruptura llega antes de que sus peones de dama se asienten.',
      ),
      planArrows: 'f1c4',
      watch: l(
        '…c5 and …b5 gain space while attacking your pieces. Keep the bishop on the a2–g8 diagonal and answer wing expansion in the centre.',
        '…c5 y …b5 ganan espacio mientras atacan tus piezas. Conserva el alfil en la diagonal a2–g8 y responde al avance de flanco en el centro.',
      ),
    },
    {
      id: 'solid-triangle',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 e6',
      name: l('…e6: the solid triangle', '…e6: el triángulo sólido'),
      you: l(
        'They keep everything compact and accept a blocked light bishop. Your reward is time: develop naturally and prepare e4 before …c5 equalises.',
        'Mantienen todo compacto y aceptan un alfil claro bloqueado. Tu premio es tiempo: desarrolla natural y prepara e4 antes de que …c5 iguale.',
      ),
      plan: l(
        'You play Nc3, then Bd3. If they capture on c4, recapture with the bishop and strike e4 once …b5 and …Bb7 appear.',
        'Juegas Cc3 y luego Ad3. Si capturan en c4, recaptura con el alfil y golpea e4 cuando aparezcan …b5 y …Ab7.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…dxc4 followed by …b5 is their freeing idea. Do not chase the pawn; your central break is worth more than keeping c4.',
        '…dxc4 seguido de …b5 es su idea liberadora. No persigas el peón; tu ruptura central vale más que conservar c4.',
      ),
    },
    {
      id: 'fianchetto',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 g6',
      name: l('…g6: the fianchetto', '…g6: el fianchetto'),
      you: l(
        'They point the bishop at d4 but spend a tempo before touching the centre. Your development stays flexible against …Bf5 and …dxc4.',
        'Apuntan el alfil a d4, pero gastan un tiempo antes de tocar el centro. Tu desarrollo sigue flexible contra …Af5 y …dxc4.',
      ),
      plan: l(
        'You play Nc3 and Be2, castle, then choose cxd5 when their bishop appears. Qb3 uses the opened c-file against b7 and d5.',
        'Juegas Cc3 y Ae2, enrocas y eliges cxd5 cuando aparezca su alfil. Db3 usa la columna c abierta contra b7 y d5.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…Bg7 and …O-O make their king safe, so quiet pressure beats direct aggression. Watch the moment …cxd5 opens the c-file.',
        '…Ag7 y …O-O ponen seguro a su rey, así que la presión tranquila supera a la agresión directa. Vigila cuándo …cxd5 abre la columna c.',
      ),
    },
    {
      id: 'open-bb7',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 Bb7',
      name: l('…Bb7: the long diagonal', '…Ab7: la gran diagonal'),
      you: l(
        'They finish the queenside expansion and eye e4. Your development is faster, so the central break matters more than their extra space.',
        'Completan la expansión de dama y miran a e4. Tu desarrollo es más rápido, así que la ruptura central importa más que su espacio extra.',
      ),
      plan: l(
        'You play Nc3, then break with e4. If …b4 chases the knight, e5 hits their knight and opens the diagonal toward their king.',
        'Juegas Cc3 y luego rompes con e4. Si …b4 expulsa al caballo, e5 golpea a su caballo y abre la diagonal hacia su rey.',
      ),
      planArrows: 'b1c3',
      watch: l(
        '…b4 is not just a kick: it attacks your knight while defending their centre. Meet it with e5 and keep calculating the opened diagonal.',
        '…b4 no es solo un golpe: ataca a tu caballo mientras defiende su centro. Respóndelo con e5 y sigue calculando la diagonal abierta.',
      ),
    },
    {
      id: 'c4-kick',
      line: 'd4 d5 c4 c6 Nf3 Nf6 e3 dxc4 Bxc4 e6 O-O c5 Qe2 a6 Rd1 b5 Bb3 c4',
      name: l('…c4: the bishop trap', '…c4: la trampa del alfil'),
      you: l(
        'They try to trap your bishop and freeze the queenside. You saw it coming because …b5 was the warning sign, so calm is enough.',
        'Intentan atrapar tu alfil y congelar el flanco de dama. Lo viste venir porque …b5 era la señal de alarma, así que basta la calma.',
      ),
      plan: l(
        'You retreat Bc2 and keep the bishop alive on b1–h7. Then central play with Nc3 and e4 makes their broad queenside a target.',
        'Retrocedes Ac2 y mantienes vivo al alfil en b1–h7. Luego el juego central con Cc3 y e4 convierte su amplio flanco de dama en objetivo.',
      ),
      planArrows: 'b3c2',
      watch: l(
        'The pawn chain looks impressive but bites no central pieces. Do not panic or exchange blindly; your central break is the answer.',
        'La cadena de peones impresiona, pero no muerde piezas centrales. No entres en pánico ni cambies a ciegas; tu ruptura central es la respuesta.',
      ),
    },
  ],
}
