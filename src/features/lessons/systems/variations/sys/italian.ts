import { l } from '../../build'
import type { SystemVariations } from '../types'

export const variations: SystemVariations = {
  system: 'italian',
  root: {
    you: l(
      'Your bishop on c4 stares at f7, the softest square in their camp. Every move you make develops a piece or hits the centre.',
      'Tu alfil de c4 mira a f7, la casilla más débil de su campo. Cada jugada tuya desarrolla una pieza o golpea el centro.',
    ),
    plan: l(
      'e4, Nf3, Bc4, then c3 and d4 to take the centre. Castle early; if they play …Nf6, your Ng5 hits f7.',
      'e4, Cf3, Ac4, luego c3 y d4 para tomar el centro. Enroca pronto; si juegan …Cf6, tu Cg5 golpea f7.',
    ),
    planArrows: 'e2e4 g1f3 f1c4',
  },
  nodes: [
    {
      id: 'bc5',
      line: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
      name: l('…Bc5: they mirror your bishop', '…Ac5: copian tu alfil'),
      you: l(
        'Their bishop eyes f2 as yours eyes f7. But it stands where a pawn on d4 can hit it: your centre gains time.',
        'Su alfil mira a f2 como el tuyo a f7. Pero está donde un peón en d4 puede atacarlo: tu centro gana tiempo.',
      ),
      plan: l(
        'c3, then d4: your pawn hits e5 and the c5 bishop at once. After …exd4 cxd4 …Bb4+, Nc3 and castle.',
        'c3 y luego d4: tu peón ataca e5 y al alfil de c5 a la vez. Tras …exd4 cxd4 …Ab4+, Cc3 y enroque.',
      ),
      planArrows: 'c2c3',
      watch: l(
        '…Nf6 hitting your e4 pawn while you build. Do not defend it passively: d4 comes first.',
        '…Cf6 atacando tu peón de e4 mientras construyes. No lo defiendas pasivamente: primero va d4.',
      ),
      watchArrows: 'g8f6',
      example: {
        moves: 'c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3',
        caption: l(
          'Your pawns take the centre with tempo. After …Bb4+, Nc3 offers a pawn so you can finish developing fast.',
          'Tus peones toman el centro con tiempo. Tras …Ab4+, Cc3 ofrece un peón para que termines tu desarrollo rápido.',
        ),
      },
    },
    {
      id: 'be7',
      line: 'e4 e5 Nf3 Nc6 Bc4 Be7',
      name: l('…Be7: they play it safe', '…Ae7: juegan a lo seguro'),
      you: l(
        'Their bishop hides on e7: no pressure on f2, no fight for d4. The centre is free for you to take.',
        'Su alfil se esconde en e7: sin presión sobre f2 ni lucha por d4. El centro está libre para que lo tomes.',
      ),
      plan: l(
        'd4 at once. After …exd4, Nxd4, Nc3 and castle: your pieces get the space, theirs stay cramped.',
        'd4 de inmediato. Tras …exd4, Cxd4, Cc3 y enroque: tus piezas ganan espacio, las suyas siguen apretadas.',
      ),
      planArrows: 'd2d4',
      watch: l(
        '…Nf6 hitting e4 once the centre opens. Nc3 guards it before you castle.',
        '…Cf6 atacando e4 cuando se abre el centro. Cc3 lo defiende antes de enrocar.',
      ),
      example: {
        moves: 'd4 exd4 Nxd4 Nf6 Nc3 O-O O-O',
        caption: l(
          'Your knight sits on d4, you develop and castle. You have more space; they have to find a plan.',
          'Tu caballo se instala en d4, desarrollas y enrocas. Tienes más espacio; ellos tienen que buscar un plan.',
        ),
      },
    },
    {
      id: 'd6',
      line: 'e4 e5 Nf3 Nc6 Bc4 d6',
      name: l('…d6: they shut their own bishop', '…d6: encierran su propio alfil'),
      you: l(
        '…d6 locks their dark bishop behind its own pawn. They are solid but slow: you can open the centre now.',
        '…d6 encierra a su alfil de casillas oscuras tras su propio peón. Son sólidos pero lentos: puedes abrir el centro ya.',
      ),
      plan: l(
        'd4! After …exd4, Nxd4, Nc3 and castle. Your pieces come out fast; theirs stay cramped behind d6.',
        '¡d4! Tras …exd4, Cxd4, Cc3 y enroque. Tus piezas salen rápido; las suyas siguen apretadas tras d6.',
      ),
      planArrows: 'd2d4',
      example: {
        moves: 'd4 exd4 Nxd4 Nf6 Nc3 Be7 O-O',
        caption: l(
          'Same plan as against …Be7: knight to d4, Nc3, castle. You have more space and the easier game.',
          'El mismo plan que contra …Ae7: caballo a d4, Cc3 y enroque. Tienes más espacio y el juego más fácil.',
        ),
      },
    },
    {
      id: 'g6',
      line: 'e4 e5 Nf3 Nc6 Bc4 g6',
      name: l('…g6: they fianchetto', '…g6: fianchetan'),
      you: l(
        'They want …Bg7 to hit your centre from afar, but …g6 spent a move off-centre. Use that time to grab the middle.',
        'Quieren …Ag7 para atacar tu centro desde lejos, pero …g6 gastó una jugada lejos del centro. Usa ese tiempo para tomarlo.',
      ),
      plan: l(
        'c3 and d4. If they take, recapture cxd4: your pawns stand side by side on d4 and e4. Then Nc3 and castle.',
        'c3 y d4. Si capturan, recaptura cxd4: tus peones quedan lado a lado en d4 y e4. Luego Cc3 y enroque.',
      ),
      planArrows: 'c2c3 d2d4',
      watch: l(
        '…Bg7 aims straight at d4. Recapture with your c-pawn so d4 always has a defender.',
        '…Ag7 apunta directo a d4. Recaptura con tu peón c para que d4 siempre tenga defensor.',
      ),
      watchArrows: 'f8g7',
      example: {
        moves: 'c3 Bg7 d4 exd4 cxd4 d6 Nc3',
        caption: l(
          'Two pawns side by side on d4 and e4: their g7 bishop bites on granite. Nc3 finishes your development.',
          'Dos peones lado a lado en d4 y e4: su alfil de g7 choca contra un muro. Cc3 completa tu desarrollo.',
        ),
      },
    },
    {
      id: 'bxc3',
      line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3',
      name: l('…Bxc3: they grab your knight', '…Axc3: capturan tu caballo'),
      you: l(
        'They took your c3 knight, but their e4 knight and c3 bishop both hang in the air. Hit them before they regroup.',
        'Capturaron tu caballo de c3, pero su caballo de e4 y su alfil de c3 quedan en el aire. Golpéalos antes de que se reagrupen.',
      ),
      plan: l(
        'd5! hits the c6 knight. If …Bf6, Re1 and Rxe4: your rook wins back the piece on the open e-file.',
        '¡d5! ataca al caballo de c6. Si …Af6, Te1 y Txe4: tu torre recupera la pieza por la columna e abierta.',
      ),
      planArrows: 'd4d5',
      watch: l(
        'Do not recapture on c3 by reflex: …d5 would then shut your bishop and their pieces untangle.',
        'No recaptures en c3 por reflejo: …d5 cerraría entonces tu alfil y sus piezas se desenredarían.',
      ),
      watchArrows: 'd7d5',
      example: {
        moves: 'd5 Bf6 Re1 Ne7 Rxe4 d6 Bg5',
        caption: l(
          'Your rook takes back the piece on e4 and Bg5 piles on the pin. Their king is still in the centre.',
          'Tu torre recupera la pieza en e4 y Ag5 refuerza la clavada. Su rey sigue en el centro.',
        ),
      },
    },
    {
      id: 'nxc3',
      line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3',
      name: l('…Nxc3: they trade on c3', '…Cxc3: cambian en c3'),
      you: l(
        'They took your knight; bxc3 now attacks their b4 bishop. If they grab your a1 rook too, their king stays in the centre.',
        'Capturaron tu caballo; bxc3 ataca ahora a su alfil de b4. Si además toman tu torre de a1, su rey se queda en el centro.',
      ),
      plan: l(
        'bxc3. If …Bxc3, Ba3! stops them castling, then Re1+: your rook and bishops hunt the king.',
        'bxc3. Si …Axc3, ¡Aa3! les impide enrocar, luego Te1+: tu torre y tus alfiles cazan al rey.',
      ),
      planArrows: 'b2c3',
      watch: l(
        '…d5 is their best answer: it hits your c4 bishop. Take the b4 bishop first with cxb4, then check on e1.',
        '…d5 es su mejor respuesta: ataca tu alfil de c4. Toma primero el alfil de b4 con cxb4 y luego da jaque en e1.',
      ),
      watchArrows: 'd7d5',
      example: {
        moves: 'bxc3 Bxc3 Ba3 Bxa1 Re1+ Ne7 Bxe7',
        caption: l(
          'They grabbed a rook, but Ba3 kept their king in the centre. Re1+ and Bxe7 tear it open: you win much more back.',
          'Se llevaron una torre, pero Aa3 dejó a su rey en el centro. Te1+ y Axe7 lo abren: recuperas mucho más.',
        ),
      },
    },
    {
      id: 'two-knights',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6',
      name: l('…Nf6: the Two Knights', '…Cf6: el Dos Caballos'),
      you: l(
        'They hit your e4 pawn instead of copying you. But only their king guards f7, and it has not castled yet.',
        'Atacan tu peón de e4 en vez de copiarte. Pero solo su rey defiende f7, y todavía no se ha enrocado.',
      ),
      plan: l(
        'Ng5! Your knight and bishop both hit f7. Their best answer is …d5, giving you a pawn.',
        '¡Cg5! Tu caballo y tu alfil atacan f7 a la vez. Su mejor respuesta es …d5, que te entrega un peón.',
      ),
      planArrows: 'f3g5',
      watch: l(
        '…Nxe4 if you drift: your e4 pawn has no defender yet.',
        '…Cxe4 si te despistas: tu peón de e4 aún no tiene defensor.',
      ),
      watchArrows: 'f6e4',
    },
    {
      id: 'd5',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5',
      name: l('…d5: they block your bishop', '…d5: tapan tu alfil'),
      you: l(
        'They give you a pawn to cut the c4–f7 line. Take it: exd5 keeps lines open while their king sits in the centre.',
        'Te dan un peón para cortar la línea c4–f7. Tómalo: exd5 mantiene las líneas abiertas mientras su rey sigue en el centro.',
      ),
      plan: l(
        'exd5. If …Na5, check with Bb5+; if …Nxd5, your knight takes on f7.',
        'exd5. Si …Ca5, da jaque con Ab5+; si …Cxd5, tu caballo captura en f7.',
      ),
      planArrows: 'e4d5',
    },
    {
      id: 'na5',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5',
      name: l('…Na5: they chase your bishop', '…Ca5: persiguen tu alfil'),
      you: l(
        'Their knight left the centre to hit your bishop. You are a pawn up: keep the bishop and the extra pawn safe.',
        'Su caballo dejó el centro para atacar tu alfil. Tienes un peón de más: conserva el alfil y el peón extra.',
      ),
      plan: l(
        'Bb5+ c6, dxc6 bxc6, then Be2: your bishop is safe and your pieces come out before they strike.',
        'Ab5+ c6, dxc6 bxc6 y luego Ae2: tu alfil está a salvo y tus piezas salen antes de que ataquen.',
      ),
      planArrows: 'c4b5',
      watch: l(
        '…h6 and …e4 chase your g5 knight. It drops back to f3, then hops on to e5.',
        '…h6 y …e4 persiguen tu caballo de g5. Vuelve a f3 y luego salta a e5.',
      ),
      watchArrows: 'h7h6',
      example: {
        moves: 'Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5',
        caption: l(
          'You keep the extra pawn. They chase your knight, but it lands on e5, a strong central post.',
          'Conservas el peón extra. Persiguen tu caballo, pero aterriza en e5, un fuerte puesto central.',
        ),
      },
    },
    {
      id: 'traxler',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5',
      kind: 'trap',
      name: l('…Bc5: the Traxler gamble', '…Ac5: la apuesta Traxler'),
      you: l(
        'They ignore f7 and aim at your f2 instead. Your bishop takes on f7 with check before their attack starts.',
        'Ignoran f7 y apuntan a tu f2. Tu alfil captura en f7 con jaque antes de que empiece su ataque.',
      ),
      plan: l(
        'Bxf7+! After …Ke7, Bc4 back: your king is safe, you are a pawn up and their king can never castle.',
        '¡Axf7+! Tras …Re7, Ac4 de vuelta: tu rey está a salvo, tienes un peón de más y su rey ya no puede enrocar.',
      ),
      planArrows: 'c4f7',
      watch: l(
        'Nxf7 looks tempting but walks into …Bxf2+ and a wild attack on your king. Take with the bishop.',
        'Cxf7 tienta, pero cae en …Axf2+ y un ataque salvaje contra tu rey. Captura con el alfil.',
      ),
      watchArrows: 'c5f2',
      example: {
        moves: 'Bxf7+ Ke7 Bc4 Qe8 Nc3 h6 Nf3',
        caption: l(
          'Their king is stuck on e7 and can never castle. You are a clean pawn up with every piece safe.',
          'Su rey está atascado en e7 y nunca podrá enrocar. Tienes un peón limpio de más y todas tus piezas a salvo.',
        ),
      },
    },
    {
      id: 'fried-liver',
      line: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5',
      kind: 'trap',
      name: l('…Nxd5: into the Fried Liver', '…Cxd5: al Hígado Frito'),
      you: l(
        'Their knight took back on d5, leaving f7 guarded only by the king. Sacrifice your knight and drag that king out.',
        'Su caballo recapturó en d5 y dejó f7 defendido solo por el rey. Sacrifica tu caballo y saca a ese rey al descubierto.',
      ),
      plan: l(
        'Nxf7! Kxf7, then Qf3+ hits the king and the d5 knight. Nc3 adds your third attacker on d5.',
        '¡Cxf7! Rxf7, luego Df3+ ataca al rey y al caballo de d5. Cc3 suma tu tercer atacante sobre d5.',
      ),
      planArrows: 'g5f7',
      watch: l(
        '…Ke6 to hold d5: their king stays in the middle. Keep adding attackers on d5, not trading them off.',
        '…Re6 para sostener d5: su rey se queda en medio. Sigue sumando atacantes sobre d5, no los cambies.',
      ),
      example: {
        moves: 'Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O',
        caption: l(
          'Their king is stuck on e6 guarding d5. Nc3 piles on, you castle, and your rook joins the hunt.',
          'Su rey está atascado en e6 defendiendo d5. Cc3 presiona, enrocas y tu torre se suma a la caza.',
        ),
      },
    },
  ],
}
