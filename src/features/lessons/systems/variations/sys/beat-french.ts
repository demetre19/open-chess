import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'beat-french',
  root: {
    you: l(
      'You answer the French with the Tarrasch: your knight supports e4, your c-pawn stays free and their …Bb4 pin never happens.',
      'Respondes a la Francesa con el Tarrasch: tu caballo apoya e4, tu peón c queda libre y su clavada …Ab4 nunca ocurre.',
    ),
    plan: l(
      'You play e4, d4 and Nd2. Against …c5 trade on d5 and pressure the isolated pawn; against …Nf6 push e5; against …dxe4 recapture.',
      'Juegas e4, d4 y Cd2. Contra …c5 cambia en d5 y presiona el peón aislado; contra …Cf6 empuja e5; contra …dxe4 recaptura.',
    ),
    planArrows: 'e2e4 d2d4',
  },
  nodes: [
    {
      id: 'nf6',
      line: 'e4 e6 d4 d5 Nd2 Nf6',
      name: l('…Nf6: the chain', '…Cf6: la cadena'),
      you: l(
        'They develop and attack your e4 pawn, inviting you to advance. Accept: the space grab cramps their whole kingside.',
        'Desarrollan y atacan tu peón de e4, invitándote a avanzar. Acepta: ganar espacio encoge todo su flanco de rey.',
      ),
      plan: l(
        'You push e5, then build behind the chain with Bd3, c3 and Ne2. When …f6 comes, open the e-file for your pieces.',
        'Empujas e5 y construyes tras la cadena con Ad3, c3 y Ce2. Cuando llegue …f6, abre la columna e para tus piezas.',
      ),
      planArrows: 'e4e5',
      watch: l(
        '…c5 hits the base of your chain. Support d4 with c3 and answer …cxd4 with cxd4, keeping the centre whole.',
        '…c5 golpea la base de tu cadena. Apoya d4 con c3 y responde a …cxd4 con cxd4, manteniendo entero el centro.',
      ),
    },
    {
      id: 'c5',
      line: 'e4 e6 d4 d5 Nd2 c5',
      name: l('…c5: the instant break', '…c5: la ruptura inmediata'),
      you: l(
        'They hit the base of your centre before it is even finished. No panic: your knights develop and hold it together.',
        'Golpean la base de tu centro antes de que exista. Sin pánico: tus caballos se desarrollan y lo sostienen.',
      ),
      plan: l(
        'You play Ngf3, supporting d4. When they add pressure you trade on d5, and their isolated pawn becomes your target.',
        'Juegas Cgf3 apoyando d4. Cuando sumen presión cambias en d5, y su peón aislado se convierte en tu objetivo.',
      ),
      planArrows: 'g1f3',
      watch: l(
        '…cxd4 and …Nc6 both probe d4. Your whole plan rests on that pawn, so never let it fall or freeze.',
        '…cxd4 y …Cc6 tantean d4. Todo tu plan descansa en ese peón, así que nunca lo dejes caer ni congelarse.',
      ),
    },
    {
      id: 'dxe4',
      line: 'e4 e6 d4 d5 Nd2 dxe4',
      name: l('…dxe4: the central trade', '…dxe4: el cambio central'),
      you: l(
        'They trade the centre and free your knight with tempo. Their position stays solid but passive; yours gets the good squares.',
        'Cambian el centro y liberan a tu caballo con tempo. Su posición queda sólida pero pasiva; la tuya gana las buenas casillas.',
      ),
      plan: l(
        'You recapture Nxe4, then Nf3 and Bd3. When …Ngf6 challenges your knight, trade on f6 and keep the e-file pressure.',
        'Recapturas Cxe4, luego Cf3 y Ad3. Cuando …Cgf6 desafíe a tu caballo, cambia en f6 y mantén la presión en la columna e.',
      ),
      planArrows: 'd2e4',
      watch: l(
        'Their wall is intact, so slow moves let them equalize. Develop with threats before they untangle and castle.',
        'Su muro sigue intacto y las jugadas lentas les dejan igualar. Desarrolla con amenazas antes de que se desenreden y enroquen.',
      ),
    },
    {
      id: 'nc6',
      line: 'e4 e6 d4 d5 Nd2 c5 Ngf3 Nc6',
      name: l('…Nc6: the Euwe-Keres', '…Cc6: la Euwe-Keres'),
      you: l(
        'They add a second attacker to your d4 and dare you to release the tension. Trading on d5 is exactly what you want.',
        'Añaden un segundo atacante a tu d4 y te retan a soltar la tensión. Cambiar en d5 es exactamente lo que quieres.',
      ),
      plan: l(
        'You play exd5. After …exd5 your bishop lands on b5, and their isolated d5 pawn becomes the target of your whole army.',
        'Juegas exd5. Tras …exd5 tu alfil cae en b5, y su peón aislado de d5 se vuelve el objetivo de todo tu ejército.',
      ),
      planArrows: 'e4d5',
      watch: l(
        'Move-order tricks like …Bb4+ or …Qxd5 change nothing important: trade, then pressure the pawn on d5.',
        'Los trucos de orden como …Ab4+ o …Dxd5 no cambian nada importante: cambia y luego presiona el peón de d5.',
      ),
    },
    {
      id: 'cxd4',
      line: 'e4 e6 d4 d5 Nd2 c5 Ngf3 cxd4',
      name: l('…cxd4: the early trade', '…cxd4: el cambio temprano'),
      you: l(
        'They open the c-file and hope your recapture leaves d4 loose. Instead your knight becomes a rock in the centre.',
        'Abren la columna c y esperan que tu recaptura deje flojo d4. En cambio tu caballo se vuelve una roca en el centro.',
      ),
      plan: l(
        'You recapture Nxd4. If they grab …dxe4, retake with your knight and trade on f6 before their queen finds a home.',
        'Recapturas Cxd4. Si toman …dxe4, recaptura con tu caballo y cambia en f6 antes de que su dama encuentre casa.',
      ),
      planArrows: 'f3d4',
      watch: l(
        'The …Qa5+ fork appears the moment you sleep. When their queen recaptures on f6, your knight hops to b5.',
        'La horquilla …Da5+ aparece en cuanto te duermes. Cuando su dama recapture en f6, tu caballo salta a b5.',
      ),
    },
  ],
}
