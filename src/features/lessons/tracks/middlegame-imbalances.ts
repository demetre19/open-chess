import type { Lesson } from '../lessonData'
import { after, arrows, l, marks, uci } from '../systems/build'

// Source: Jeremy Silman, "How to Reassess Your Chess" (4th ed.) — the imbalances method, with the
// book's own test positions (master games). Positions and moves are facts; all teaching text is
// original. Every puzzle move was checked with Stockfish.

// Part One / Nine — reading the imbalances
const SWIDERSKI = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 h4 h6 Bd3 Bxd3 Qxd3 e6 Be3 Ngf6 O-O-O Qc7 Kb1 Bd6 Ne2 Ng4 Rhf1 Nxe3 fxe3 O-O-O c4 Nf6 e4 e5 d5 Rhe8 Nd2 c5 Rf5 Ng8 Rdf1 f6 h5 Bf8 R5f2 Kb8 Qe3 Ne7') // Swiderski–Lee, Ostend 1907
const TAIMANOV = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Nf3 c5 O-O a6 Re1 Nfd7 d5 Ne5 Nxe5 Bxe5 Bh6 Re8 Qd2 Nd7 Bf1 Rb8 h3 Qa5 a4 Nb6 Qc2 Bd7 Bd2 Na8') // Taimanov–Shishov, Moscow 1959
const KOZUL = after('d4 d5 c4 dxc4 e3 Be6 Ne2 f6 Nd2 c5 Nf4 Bf7') // Kozul–Varga, Pula 2002
const ZAKHARTSOV = after('d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb4 Qc2 Bb7 a3 Bxc3 Qxc3 d6 e3 O-O Be2 Re8 O-O Nbd7 b4 Qe7 Bb2 e5 Rfd1 a5 Qb3 Qe6 Qc2 h6 d5 Qe7 Nd2 Rec8 e4 c6 dxc6 Bxc6 Qd3 Nf8 g3 Ne6 f3 Ba4 Rdc1 Bc6 Nf1 Nh5 Qd2 Rd8 Bc3 Kh7 Ne3 axb4 axb4 Nc7') // Zakhartsov–Sidorov 2007
const PORPER = after('d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O Bd7 Rb1 Qc7 Bd3 Rfd8 h3 Be8 d5 Ne5 c4 a6 Nc3') // Porper–Mikhalevski 2009

// Part Two — knights
const XIE_JUN = after('e4 g6 d4 Bg7 Nc3 c6 Nf3 d6 h3 Nf6 a4 O-O Be3 Nbd7 Be2 e5 dxe5 dxe5 O-O Qe7 Qd3 a5') // Xie Jun–Larsen 1994
const SZELAG = after('e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 a6 Be3 Qb6 Rb1 Nc6 Qd2 Qa7 Be2 cxd4 Nxd4 Bc5 Rd1 O-O O-O b5 Rf3 Bb7 Rg3 Rac8 a3 Nxd4 Bxd4 f6 exf6 Rxf6 Kh1 Bxd4 Qxd4 Qxd4 Rxd4 Rcf8 Rf3') // Szelag–Radjabov 1999
const SZELAG_2 = after('Nb8 Kg1 Nc6 Rd1', SZELAG)
const BENJAMIN = after('e4 c5 Nf3 Nc6 b3 e5 c3 Nf6 Bb5 Be7 O-O O-O d4 exd4 e5 Nd5 cxd4 cxd4 Bb2 Nc7 Bxc6 dxc6 Nxd4 c5 Nc2 Qxd1 Rxd1 Be6 Nc3 Rfd8 Ne3 f6 Ne4 fxe5 Bxe5 Nb5 f4 Nd4 Kf2 Nf5 Nxf5 Bxf5 Ke3 Rd7 Nd6 Bg6') // Benjamin–Silman 1979
const TAL = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Be3 d6 f3 e5 Nge2 c6 Qd2 Nbd7 O-O-O Qe7 Kb1 Re8 g4 a6 Ng3 Nf8') // Tal–Soloviev 1955
const TAL_D5 = after('d5', TAL)
const BUSLAEV = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2 Bb7 d5 Bc8 a4 Bd7 Nf1 c4 Ng3 g6 Nh2 bxa4 Bxa4 Bxa4 Rxa4') // Buslaev–Petrosian 1946
const JAKOVENKO = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O h3 Bb7 d3 d5 exd5 Nxd5 Nxe5 Nd4 Bd2 c5 Nc3 Nxb3 axb3 Nb4 Rc1 f6 Nf3 Qc7 Ne4 Rfe8 Bxb4 cxb4 c4 bxc3 bxc3 Ba3 Rc2 Rad8 Qa1 Bf8 Rce2 Re7 Nd4') // Jakovenko–Aronian 2007
const FISCHER_IBR = after('e4 c6 d3 d5 Nd2 g6 Ngf3 Bg7 g3 Nf6 Bg2 O-O O-O Bg4 h3 Bxf3 Qxf3 Nbd7 Qe2 dxe4 dxe4 Qc7 a4 Rad8 Nb3 b6 Be3 c5 a5 e5 Nd2 Ne8 axb6 axb6') // Fischer–Ibrahimoglu 1970

// Part Two — bishops and bishop vs knight
const SAKAEV = after('d4 d5 c4 c6 Nf3 Nf6 Nc3 a6 c5 Nbd7 Bf4 Nh5 Bd2 Nhf6 Bf4 Nh5 Bd2 Nhf6 Qc2 g6 g3 Bg7 Bg2 O-O O-O b6 b4 Bb7 Rab1 Re8 Rfd1 Qc8 Na4 b5 Nc3 e5 dxe5 Nxe5 Nxe5 Rxe5') // Sakaev–Malakhov 2007
const AVERBAKH = after('d4 Nf6 c4 e6 Nc3 c5 d5 exd5 cxd5 d6 e4 g6 Be2 Bg7 Nf3 O-O O-O Re8 Qc2 Na6 Bf4 Nb4 Qb1 Nxe4 Nxe4 Bf5 Nfd2 Nxd5 Bxd6 Nf6 Bf3 Nxe4 Nxe4 Bxe4 Bxe4 Qxd6 Qc2 Re7 Bf3 Rae8 Rad1') // Averbakh–Tal 1958
const AVERBAKH_2 = after('Bd4 a4 b6 b3 Re5 Rd2 h5 Re2 Rxe2 Bxe2 h4 Kh1 Qf4 g3 Qf6 Qd1 Rd8 Bg4', AVERBAKH)
const AVERBAKH_3 = after('Bxf2 Qe2', AVERBAKH_2)
const IVANCHUK = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O d4 Nxd4 Bxf7+ Rxf7 Nxe5 Rf8 Qxd4 c5 Qd1 Qc7 Ng4 Nxg4 Qxg4 d5 Qh5 dxe4 Qd5+ Kh8 Qxa8 Bb7 Qa7 Ra8 Bf4 Qc6 Qxa8+ Bxa8') // Ivanchuk–Leko 2008
const ARONIAN = after('d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Bh4 c5 cxd5 Nxc3 bxc3 Qxd5 e3 cxd4 Qxd4 Qxd4 cxd4 e6 Rb1 Be7 Bxe7 Kxe7 Bd3 Nc6 Nf3 b6 Ke2 Bb7 Rhc1 Rhc8') // Aronian–Svidler 2006
const RADJABOV_ANAND = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nh3 Nf6 Nf4 e5 Nxg6 hxg6 dxe5 Qa5+ Bd2 Qxe5+ Qe2 Qxe2+ Bxe2 Nbd7 O-O O-O-O Rad1 Nb6 Bc1 Bd6 Rfe1 Kc7 h3 Rhe8 Bd3') // Radjabov–Anand 2008
const VARGA = after('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 a6 Qd2 Qb6 O-O-O Nxd4 Qxd4 Qxd4 Rxd4 e6 f3 Bd7 Bc4 Bc6 Rdd1 Be7 Bb3 O-O Rd3 Rfe8 Bf4 e5 Be3 Bd7 g4 Be6 g5 Nd7 Nd5 Bd8 h4 Nc5') // Varga–Bakre 2001
const VARGA_2 = after('Bxc5 dxc5', VARGA)
const AMONATOV = after('e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4 c6 Ba2 b6 Qe2 a6 Rd1 Qc7 h3 Rb8 d5 cxd5 Bxd5 Bb7 Bxb7 Qxb7') // Amonatov–Zablotsky 2007
const HABA = after('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5 Qd2 f5 O-O-O Nd7 Bd3 Ndf6 Nge2 fxe4 Nxe4 Nxe4 Bxe4 Bf5 Nc3 Nf6') // Haba–Pachow 1996
const STAUNTON = after('c4 e5 Nc3 Nf6 e3 Bb4 Qb3 c5 Nd5 Nc6 Ne2 d6 Ng3 Be6 a3 Ba5 Qxb7 Bd7 Qb3 O-O Nxf6+ Qxf6 Be2 Qh4 Bf3 Rab8 Qd3 Bc7 Bxc6 Bxc6 e4') // Staunton–Loewenthal 1858
const CARLSEN_ANAND = after('d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2 Bd6 g4 Nxg4 Rg1 Qf6 Rxg4 Qxf3 Rxg7 Nf6 h3 Qf5 Qxf5 exf5 cxd5 cxd5 Nb5 Bb4+ Bd2 Bxd2+ Kxd2 Ke7 Bd3 Be6') // Carlsen–Anand 2009

// Part Five — pawn structure and target consciousness
const RIVES = after('e4 e5 c3 d5 exd5 Qxd5 Nf3 Nc6 d3 Bg4 Be2 Nf6 O-O Rd8 Qc2 Be7 Nbd2 O-O') // Rives–Staunton 1853
const KENNEDY_LOEWE = after('d4 c6 c4 d6 e4 e6 Bd3 e5 d5 Ne7 f4 exf4 Bxf4 Ng6 Bg3 Be7 Nf3 Bf6 Nc3 Na6 Qe2 O-O Rd1 Bg4 a3 Be5 Qf2 f6 Bb1 c5 Rd2 Bxc3 bxc3 Ne5 Qe2') // Kennedy–Loewe 1849
const LJUBOJEVIC = after('c4 c6 Nf3 d5 e3 Nf6 b3 Bf5 Bb2 Nbd7 Be2 h6 O-O e6 d4 Bd6 Ne5 Qc7 f4 Ne4 a3 O-O Nxd7 Qxd7 Nc3 Qe7 Bd3 Nxc3 Bxc3 a6 c5 Bc7 Qc2 Qf6 Rae1 Rad8 e4 dxe4 Bxe4') // Ljubojevic–Smeets 2007
const KID_TARGET = after('d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O Nc6 Nc3 Bg4 h3 Bxf3 Bxf3 Nd7 Bg2 Nxd4 Bxb7 Rb8 Bg2 Rb4 e3 Ne6 Qe2') // Yudovich position quoted by Fischer
const SHORT_NI = after('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Nb8 c4 Be7 Bd3 a6 Nc3 O-O O-O f5 f3 Nd7 Kh1 Bg5 b4 b6 a3 Kh8 Qc2 Qf6 g4 Bxc1 Raxc1') // Short–Ni Hua 2003

// Part Seven — space
const KARPOV_UNZICKER = after('d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 Nc3 Ne4 Bd2 Bf6 Qc2 Nxd2 Qxd2 d6') // Karpov–Unzicker 1974
const MARTINOVIC = after('Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O e4 d6 Be2 e5 Be3 Nc6 d5 Ne7 Nd2 Ne8 b4 f5 f3 a5 a3 Nf6 O-O axb4 axb4 Rxa1 Qxa1 fxe4 fxe4 Bd7') // Martinovic–Drazic 2011
const SPANISH_SPACE = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7 Bc2 Re8 a4 Bf8 b4 Nb6 a5 Nbd7 Bb2 Rb8 Rb1 h6 Ba1 Ba8 Re3 g6 Qe2 c6 c4') // Ruy Lopez space test position
const MARIN_SPACE = after('d4 e6 c4 Nf6 Nc3 Bb4 Qc2 c5 e3 O-O Bd2 cxd4 exd4 d5 Nf3 Nc6 c5') // Marin–Croatia 2008
const KINGS_INDIAN_SPACE = after('c4 Nf6 Nc3 g6 e4 d6 d4 Bg7 f3 O-O Nge2 c5 d5 e6 Bg5 h6 Be3 exd5 cxd5 Nbd7 Qd2 Ne5 Ng3 h5 Bg5 h4 Nge2 h3 Ng3 hxg2 Bxg2 b5 O-O Qb6 b3 Re8 Kh1 Nh7 Bh6 Bh8 Be3 Qa5 Rac1 Ba6 f4 Nd3 Rc2 c4 bxc4 bxc4') // Szymczak–Schmidt 1983

// Part Three — rooks, files and ranks
const FILE_INTERFERENCE = after('f4 d5 Nf3 e6 e3 c5 Bb5 Bd7 Bxd7 Nxd7 b3 Be7 Bb2 Ngf6 Nc3 a6 O-O O-O Ne2 Rc8 Ng3 c4 Qe2 Qc7 Kh1 Bd6 Rac1 Qa5 a3 Qb6 Nd4 Nc5 b4 Nce4 Rf3 c3 dxc3 Nxc3 Qe1 Nce4 Nxe4 Nxe4 Rh3 Be7 Qe2 f5 Rf1 Nf6 Rhf3 Ne4 Rc1 Bf6 Rff1 Nc3 Qd3 Ne4 Ba1 Bh4 g3 Bf6 Ne2 Bxa1 Rxa1 Rc4 Nd4 Rfc8 Kg2') // Part Three test position
const FILE_BATTERY = after('c4 Nf6 Nc3 e6 Nf3 c5 g3 b6 Bg2 Bb7 O-O Be7 b3 O-O Bb2 d5 e3 Nbd7 Qe2 Rc8 d3 dxc4 dxc4 Ne4 Nxe4 Bxe4 Rfd1 Qc7 Ne5 Nxe5 Bxe4 Bf6 Rd2 Rfd8 Rad1 Rxd2 Rxd2 Ng6 Bxf6 gxf6 Bxg6 hxg6') // Part Three test position
const BACKWARD_D_FILE = after('Nf3 Nf6 c4 g6 d4 Bg7 Nc3 O-O g3 d6 Bg2 Nbd7 O-O e5 h3 a6 e4 exd4 Nxd4 Re8 Re1 Rb8 a4 c5 Nc2 Ne5 b3 h6 Bf4 Nh5 Bd2 Nd3 Re3 Nb4 Nxb4 cxb4 Nd5 a5 Ra2 Be6 Be1 Bxd5 Qxd5 Nf6') // Part Three test position
const EIGHTH_RANK = after('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c3 Be7 d4 exd4 cxd4 O-O Nc3 b5 Bc2 Bg4 Be3 Bh5 O-O b4 Ne2 Bg6 Ng3 d5 e5 Ne4 Rc1 Na5 Nxe4 dxe4 Nd2 Qd5 Qg4 c5 Bxe4 Bxe4 Nxe4 h5 Qf3 Rfd8 Nxc5 Qxf3 gxf3 Rd5 Nd3 Rad8 Nf4 Rxd4 Bxd4 Rxd4 Nxh5 Rd2 Ng3 Rxb2 Nf5 Bf8 Rfd1 g6 Ne3 Rxa2') // Kurnosov–Dzhumaev 2008

// Part Four — material and compensation
const TAKE_THE_PAWN = after('f4 Nf6 Nf3 g6 d3 d5 Nbd2 d4 c3 dxc3 bxc3 Nd5 Qa4 Nc6 Ne5 Bg7 Ne4 Nb6 Qb3 Nxe5 fxe5') // Part Four test position
const DONT_FEED_COUNTERPLAY = after('d4 d5 c4 c6 Nc3 Nf6 Nf3 a6 c5 Nbd7 Bf4 Nh5 e3 g6 h4 Nxf4 exf4 Bg7 Qd2 b6 cxb6 Qxb6 Rc1 O-O Na4 Qa7') // Kalod–Movsziszian 2003
const CARO_GREED = after('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6 gxf6 Be3 Bf5 Bd3 Nd7 Bxf5 Qa5 Qd2 Qxf5 O-O-O O-O-O Ne2 Nb6 Ng3 Qd5 Kb1 Qxg2 Qa5') // Part Four test position
const BACK_RANK_MATERIAL = after('d4 Nf6 c4 e6 Nc3 Bb4 Nf3 O-O Bg5 c5 e3 cxd4 exd4 h6 Bh4 d5 Rc1 dxc4 Bxc4 Nc6 O-O Be7 Re1 b6 a3 Bb7 Bg3 Rc8 Ba2 Bd6 d5 Nxd5 Nxd5 Bxg3 hxg3 exd5 Bxd5 Qf6 Qa4 Rfd8 Rcd1 Rd7 Qg4') // Part Four test position

// Development, initiative and central kings
const DYNAMIC_BREAK = after('e4 g6 d4 Bg7 Nc3 d6 Bg5 a6 Nf3 b5 Qd2 Bb7 Bd3 Nd7 a4 b4 Ne2 c5 c3 Ngf6 Ng3 O-O d5') // Part Four test position
const QUEENSIDE_INITIATIVE = after('d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Bg5 h6 Bxf6 Qxf6 e3 O-O Qb3 c5 cxd5 exd5 a3 Bxc3 Qxc3 Nd7 Be2 c4 b3') // Miles–De Firmian 1984
const OPEN_LINES_INITIATIVE = after('e4 c6 d4 d5 e5 c5 dxc5 Nc6 Nf3 Bg4 Bb5 e6 Bxc6 bxc6 b4 a5 c3 axb4 cxb4 Qb8 Qd4') // Part Nine test position
const DEVELOPMENT_ATTACK = after('e4 c5 Nf3 Nc6 Bb5 d6 O-O Bd7 Re1 Nf6 c3 a6 Bf1 Bg4 d3 e6 Nbd2 d5 exd5 Qxd5 h3 Bh5') // Part Nine test position
const CENTRAL_KING_ATTACK = after('e4 c6 d4 d5 exd5 cxd5 c3 Bf5 Qb3 Qd7 Nf3 f6 Bf4 Nc6 Nbd2 e6 Be2 a6 O-O b5 Rfe1 Na5 Qd1 Bd6 Bxd6 Qxd6') // Part Five test position
const CASTLE_INTO_IT = after('d4 d5 Bg5 f6 Bh4 Nh6 Nc3 Nf5 Bg3 h5 Qd3 h4 Bf4 g5 Bd2 Nc6') // Part Four test position
const CENTRAL_TACTIC = after('e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Bd3 c5 O-O Nxe4 Bxe4 Nf6 Bg5 cxd4 Nxd4 h6 Bxf6 Qxf6 Qd3 a6 Rad1 Be7') // van den Doel–Van der Werf 2002
const PIN_THE_KING = after('e4 c6 d4 d5 exd5 cxd5 c4 e6 Nf3 Nc6 Nc3 Nf6 cxd5 exd5 Bb5 Bd7 O-O Be7 Bg5 a6 Bxc6 Bxc6 Bxf6 Bxf6 Re1 Be7') // Part Five test position

// Part Six — statics against dynamics
const STATIC_CLAMP = after('d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 a3 Bxc3 bxc3 Nc6 Bd3 O-O Ne2 b6 e4 Ne8 Be3 d6 O-O Na5 Ng3 Ba6 Qe2 Qd7 f4') // Botvinnik–Reshevsky 1945
const SELL_THE_PAWN = after('d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3 bxc3 O-O f3 b6 e4 Ne8 Be3 Ba6 Bd3 Nc6 Ne2 Na5') // Spiller–Silman 1987
const BACKWARD_TO_DYNAMIC = after('d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 dxc4 Bxc4 b5 Bb3 b4 Na4 Ba6 Bd2') // Costa–Bagirov 1992
const SACRIFICE_FOR_TEMPO = after('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Bc4 Bf5 Bd2 Nf6 Nf3 e6 Nd5 Qd8 Nxf6 gxf6 Bb3 Nd7 Qe2 Qc7 Nh4 Bg6 O-O-O O-O-O g3 Kb8 Ng2 Bd6 h4') // Ponomariov–Papaioannou 2003

// Part Nine — target consciousness and prophylaxis
const MAKE_A_TARGET = after('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bd6 d4 exd4 Qxd4 f6 b3 Ne7 h3 Ng6 Ba3 Nh4 Qe3 Nxf3 Qxf3 O-O') // Rozentalis–Jones 2009
const STOP_THE_BREAK = after('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5 a4 bxa4 Rxa4 a5 Bc4 Rb8 b3 Kh8 Nce3 Bxe3 Nxe3 Ne7 O-O f5 exf5 Bxf5') // Leko–Radjabov 2008
const IQP_TRADE = after('d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3 d5 O-O Nc6 cxd5 exd5 dxc5 Bxc5 b3 Bg4 Bb2 a6 h3 Bh5 Be2 Re8') // Part Nine test position
const IQP_REROUTE = after('d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Qc2 O-O cxd5 exd5 Bg5 c5 dxc5 Qa5 e3 Nc6 Bb5 Nb4 Qa4 Qxa4 Bxa4 Nd3 Ke2 Nxc5 Bc2 Be6 Nd4 Rac8 Rac1 g6 Rhd1 Rfd8') // Bacrot–Bologan 2005

export const MIDDLEGAME_IMBALANCES: Lesson[] = [
  {
    id: 'middlegame-imbalances-read',
    category: 'strategy',
    title: l('Read the imbalances, then plan', 'Lee los desequilibrios y luego planifica'),
    intro: l(
      'An imbalance is any real difference between the two positions: minor pieces, pawns, space, files, squares, material, development, king safety. List them first — the plan falls out of the list, not out of your mood.',
      'Un desequilibrio es cualquier diferencia real entre las dos posiciones: piezas menores, peones, espacio, columnas, casillas, material, desarrollo, seguridad del rey. Haz primero la lista: el plan sale de ella, no de tu estado de ánimo.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SWIDERSKI,
        text: l(
          'Make the list. White: more space, a protected passed d5-pawn, Black has no counterplay. Black: hopes to park the knight on d6, the ideal blockade square. And Black’s f8-bishop is hemmed in by its own pawns. Three imbalances, one plan: fight for d6 and f5.',
          'Haz la lista. Blancas: más espacio, un peón pasado protegido en d5 y nada de contrajuego negro. Negras: quieren aparcar el caballo en d6, la casilla ideal de bloqueo. Y el alfil de f8 está encerrado por sus propios peones. Tres desequilibrios, un plan: luchar por d6 y f5.',
        ),
        arrows: [...arrows('route', 'e7c8 c8d6'), ...arrows('plan', 'e2g3 g3f5')],
        marks: [...marks('key', 'd6 f5'), ...marks('weak', 'f8')],
      },
      {
        kind: 'puzzle',
        fen: SWIDERSKI,
        text: l('White to move. Find the knight move that serves the plan from the list.', 'Juegan blancas. Encuentra la jugada de caballo que sirve al plan de la lista.'),
        moves: uci(SWIDERSKI, 'Ng3'),
        also: uci(SWIDERSKI, 'Nc3'),
        why: l(
          'Ng3 heads for f5, a permanent post no black pawn can ever attack. From f5 the knight eyes d6, so the blockader that arrives there can be traded off — leaving White’s knight against the boxed-in bishop. Pushing pawns first (g4) only creates holes.',
          'Cg3 se dirige a f5, un puesto permanente que ningún peón negro puede atacar. Desde f5 el caballo vigila d6, así que el bloqueador que llegue allí podrá cambiarse, y quedará el caballo blanco contra el alfil encerrado. Empujar peones primero (g4) solo crea agujeros.',
        ),
        arrows: arrows('route', 'e2g3 g3f5'),
        marks: marks('key', 'f5 d6'),
      },
      {
        kind: 'concept',
        fen: TAIMANOV,
        text: l(
          'Pawns point the way. White’s chain d5-e4 aims at e5: that is White’s break. Black’s chain d6-c5 aims at the queenside, so Black wants …b5 — but a4 has stopped it, leaving only …e6 or …f5. Know both sides’ breaks before you move.',
          'Los peones señalan el camino. La cadena blanca d5-e4 apunta a e5: esa es la ruptura blanca. La cadena negra d6-c5 apunta al flanco de dama, así que las negras quieren …b5, pero a4 lo impidió y solo quedan …e6 o …f5. Conoce las rupturas de ambos antes de mover.',
        ),
        arrows: [...arrows('plan', 'e4e5'), ...arrows('threat', 'b7b5')],
        marks: marks('key', 'e5 b5'),
      },
      {
        kind: 'quiz',
        fen: TAIMANOV,
        text: l('What is the main reason a2-a4 was useful for White here?', '¿Cuál es la razón principal por la que a2-a4 fue útil para las blancas aquí?'),
        options: [
          l('It takes away Black’s natural queenside break …b5', 'Quita a las negras su ruptura natural …b5 en el flanco de dama'),
          l('It prepares a quick a4-a5 pawn storm against the king', 'Prepara un rápido ataque a4-a5 de peones contra el rey'),
          l('It opens the a-file for the rook on a1 right away', 'Abre de inmediato la columna a para la torre de a1'),
        ],
        answer: 0,
        why: l(
          'Black’s pawns (c5, d6) point at the queenside, so …b5 is Black’s best source of play. a4 kills it before it starts. That is prophylaxis guided by structure: you take away the plan the pawns were asking for.',
          'Los peones negros (c5, d6) apuntan al flanco de dama, así que …b5 es su mejor fuente de juego. a4 lo elimina antes de que empiece. Es profilaxis guiada por la estructura: quitas el plan que pedían los peones.',
        ),
        arrows: arrows('threat', 'b7b5'),
        marks: marks('key', 'b5'),
      },
      {
        kind: 'puzzle',
        fen: KOZUL,
        text: l('White to move. List: lead in development, a hole on e6, a pawn to regain. One natural move serves all three.', 'Juegan blancas. Lista: ventaja de desarrollo, agujero en e6 y un peón por recuperar. Una jugada natural sirve a las tres.'),
        moves: uci(KOZUL, 'Bxc4'),
        why: l(
          'Bxc4 wins the pawn back, develops, prepares castling and aims straight at e6, weakened by …f6. In the game White played the fancy 7.d5?, and after 7…Bxd5 8.Nxd5 Qxd5 most of the edge was gone. When every imbalance agrees, play the simple move.',
          'Axc4 recupera el peón, desarrolla, prepara el enroque y apunta directamente a e6, debilitada por …f6. En la partida las blancas jugaron el rebuscado 7.d5?, y tras 7…Axd5 8.Cxd5 Dxd5 casi toda la ventaja desapareció. Cuando todos los desequilibrios coinciden, juega lo simple.',
        ),
        arrows: [...arrows('key', 'f1c4'), ...arrows('plan', 'c4e6')],
        marks: marks('weak', 'e6'),
      },
      {
        kind: 'puzzle',
        fen: ZAKHARTSOV,
        text: l('White to move. Black has weak pawns on b6 and d6. Which knight jump keeps them as targets?', 'Juegan blancas. Las negras tienen peones débiles en b6 y d6. ¿Qué salto de caballo los mantiene como objetivos?'),
        moves: uci(ZAKHARTSOV, 'Nf5'),
        why: l(
          'Nf5 hits d6 at once and also eyes h6 and the black king. The tempting Nd5? Nxd5 cxd5 hands Black a new pawn on d5 that shields d6 — you would be covering your own target. In the game Nf5 soon won the d6-pawn.',
          'Cf5 ataca d6 de inmediato y también vigila h6 y al rey negro. El tentador Cd5? Cxd5 cxd5 deja un peón blanco en d5 que protege d6: estarías tapando tu propio objetivo. En la partida Cf5 ganó pronto el peón de d6.',
        ),
        arrows: [...arrows('key', 'e3f5'), ...arrows('threat', 'f5d6')],
        marks: marks('weak', 'd6 b6'),
      },
      {
        kind: 'quiz',
        fen: PORPER,
        text: l('Black to move. In one sentence, what is this position about?', 'Juegan negras. En una frase, ¿de qué trata esta posición?'),
        options: [
          l('Black must chip at the big centre with …b5 or …e6 before f2-f4', 'Las negras deben minar el gran centro con …b5 o …e6 antes de f2-f4'),
          l('Black should keep everything back and wait for White to overreach', 'Las negras deben mantenerse atrás y esperar a que las blancas se excedan'),
          l('Black should open the h-file with …h5-h4 against the white king', 'Las negras deben abrir la columna h con …h5-h4 contra el rey blanco'),
        ],
        answer: 0,
        why: l(
          'White owns more central space and is ready for f2-f4, gaining even more. Black’s only answer is pawn breaks that hit the centre (…b5, …e6, sometimes …f5). Waiting lets the centre grow until it crushes; in the game Black was too slow and was rolled over.',
          'Las blancas tienen más espacio central y preparan f2-f4 para ganar aún más. La única respuesta negra son rupturas que golpeen el centro (…b5, …e6, a veces …f5). Esperar deja crecer el centro hasta aplastar; en la partida las negras fueron lentas y acabaron arrolladas.',
        ),
        arrows: [...arrows('plan', 'b7b5 e7e6'), ...arrows('threat', 'f2f4')],
        marks: marks('key', 'd5 c4'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-knights',
    category: 'strategy',
    title: l('Knights: posts, routes, retreats', 'Caballos: puestos, rutas y retiradas'),
    intro: l(
      'A knight is only as good as its square. It wants an advanced post that no enemy pawn can attack, and it will happily walk backwards to get there. Learn to ask: where does this knight belong, and how does it get there?',
      'Un caballo vale lo que vale su casilla. Quiere un puesto avanzado que ningún peón rival pueda atacar, y retrocederá con gusto para llegar allí. Aprende a preguntar: ¿dónde debe estar este caballo y cómo llega?',
    ),
    steps: [
      {
        kind: 'concept',
        fen: XIE_JUN,
        text: l(
          'Black’s pawns on c6 and e5 left holes on b6 and d6 — squares no black pawn can ever guard again. A knight on c4 would reach both. The route is Nf3-d2-c4. Holes are homes for horses.',
          'Los peones negros de c6 y e5 dejaron agujeros en b6 y d6: casillas que ningún peón negro podrá volver a defender. Un caballo en c4 llegaría a ambas. La ruta es Cf3-d2-c4. Los agujeros son casas para caballos.',
        ),
        arrows: arrows('route', 'f3d2 d2c4 c4b6 c4d6'),
        marks: marks('weak', 'b6 d6'),
      },
      {
        kind: 'puzzle',
        fen: SZELAG,
        text: l('Black to move. f4 is guarded by two rooks. Which knight move chases one of the defenders?', 'Juegan negras. f4 está defendido por dos torres. ¿Qué jugada de caballo ahuyenta a uno de los defensores?'),
        moves: uci(SZELAG, 'Nb8'),
        why: l(
          'Nb8! is heading for c6, where it hits the d4-rook. Once that rook must move, f4 drops. Pushing first with …e5 or …g5 achieves nothing: White just takes the pawn. A retreat can be the strongest attacking move on the board.',
          '¡Cb8! va hacia c6, desde donde ataca la torre de d4. Cuando esa torre tenga que moverse, f4 caerá. Empujar primero con …e5 o …g5 no logra nada: las blancas simplemente capturan. Una retirada puede ser la jugada más agresiva del tablero.',
        ),
        arrows: [...arrows('route', 'd7b8 b8c6'), ...arrows('threat', 'c6d4')],
        marks: marks('weak', 'f4'),
      },
      {
        kind: 'puzzle',
        fen: SZELAG_2,
        text: l('Black to move. The knight arrived and the rook left d4. Collect.', 'Juegan negras. El caballo llegó y la torre abandonó d4. Cobra.'),
        moves: uci(SZELAG_2, 'Rxf4'),
        why: l(
          'Rxf4 wins a clean pawn: after Rxf4 Rxf4 the f-file belongs to Black and the knight can jump to d4. Radjabov converted the extra pawn. The plan was simple — pressure a target, then remove its defender.',
          'Txf4 gana un peón limpio: tras Txf4 Txf4 la columna f es negra y el caballo puede saltar a d4. Radjabov convirtió el peón de más. El plan era simple: presionar un objetivo y luego eliminar su defensor.',
        ),
        arrows: arrows('key', 'f6f4'),
        marks: marks('weak', 'f4'),
      },
      {
        kind: 'puzzle',
        fen: BENJAMIN,
        text: l('White to move. Black’s rook on d7 is undefended. Find the surprising knight jump.', 'Juegan blancas. La torre negra de d7 está indefensa. Encuentra el sorprendente salto de caballo.'),
        moves: uci(BENJAMIN, 'Nc8'),
        why: l(
          'Nc8! hits the e7-bishop while White’s rook eyes the loose d7-rook. After 24…Rxd1 25.Nxe7+ Kf7 26.Rxd1 Kxe7 White owns the d-file and has the better ending. The natural Nf5? fails to …Bxf5. Knights rarely go to the eighth rank — unless a loose piece invites them.',
          '¡Cc8! ataca el alfil de e7 mientras la torre blanca apunta a la torre suelta de d7. Tras 24…Txd1 25.Cxe7+ Rf7 26.Txd1 Rxe7 las blancas dominan la columna d y tienen el mejor final. El natural Cf5? falla por …Axf5. Los caballos rara vez van a la octava, salvo que una pieza suelta los invite.',
        ),
        arrows: [...arrows('key', 'd6c8'), ...arrows('threat', 'c8e7 d1d7')],
        marks: marks('weak', 'd7 e7'),
      },
      {
        kind: 'puzzle',
        fen: TAL,
        text: l('White to move. Black’s knight on f8 wants e6, then d4 or f4. Take that dream away with one pawn move.', 'Juegan blancas. El caballo negro de f8 quiere ir a e6 y luego a d4 o f4. Quítale ese sueño con una jugada de peón.'),
        moves: uci(TAL, 'd5'),
        why: l(
          'd5 closes the centre, gains space and shuts e6 off for the knight: now it has no good square at all. A closed centre also makes White’s h2-h4-h5 attack safe. Starting h4 first lets …Ne6 arrive and jump to d4.',
          'd5 cierra el centro, gana espacio y le quita e6 al caballo: ahora no tiene ninguna buena casilla. Un centro cerrado además hace seguro el ataque h2-h4-h5. Empezar con h4 permite …Ce6 y el salto a d4.',
        ),
        arrows: [...arrows('key', 'd4d5'), ...arrows('threat', 'f8e6')],
        marks: marks('key', 'e6 d4 f4'),
      },
      {
        kind: 'concept',
        fen: TAL_D5,
        text: l(
          'After d5 the f8-knight is a prisoner: e6 is covered, d7 is its best square, and it only defends. Dominating a knight is about squares — take away its advanced posts and it shrinks to a pawn-sized piece.',
          'Tras d5 el caballo de f8 es un prisionero: e6 está cubierta, d7 es su mejor casilla y solo defiende. Dominar a un caballo es cuestión de casillas: quítale sus puestos avanzados y se reduce a algo del tamaño de un peón.',
        ),
        arrows: arrows('plan', 'h2h4 h4h5'),
        marks: marks('weak', 'e6 f8'),
      },
      {
        kind: 'puzzle',
        fen: BUSLAEV,
        text: l('Black to move. White’s d4-d5 gave up control of c5 — and with it b3 and d3. Put a knight to work.', 'Juegan negras. El avance d4-d5 de las blancas cedió el control de c5, y con él b3 y d3. Pon un caballo a trabajar.'),
        moves: uci(BUSLAEV, 'Nb3'),
        why: l(
          'Nb3 lands on a hole that no white pawn can ever attack and hits the c1-bishop. The other knight can follow via d7-c5 toward d3. Space gains always leave squares behind; Petrosian’s knights fed on them.',
          'Cb3 cae en un agujero que ningún peón blanco puede atacar y ataca el alfil de c1. El otro caballo puede seguir por d7-c5 hacia d3. Ganar espacio siempre deja casillas atrás; los caballos de Petrosian vivieron de ellas.',
        ),
        arrows: [...arrows('key', 'a5b3'), ...arrows('route', 'f6d7 d7c5 c5d3')],
        marks: marks('key', 'b3 c5 d3'),
      },
      {
        kind: 'quiz',
        fen: JAKOVENKO,
        text: l('Black is a pawn down. Why is …b5-b4 the thematic move here?', 'Las negras tienen un peón menos. ¿Por qué …b5-b4 es la jugada temática aquí?'),
        options: [
          l('It undermines c3, so the d4-knight loses its permanent support', 'Socava c3, así el caballo de d4 pierde su apoyo permanente'),
          l('It wins the b3-pawn by force in a couple of moves', 'Gana por la fuerza el peón de b3 en un par de jugadas'),
          l('It opens the b-file so the rooks can attack the white king', 'Abre la columna b para que las torres ataquen al rey blanco'),
        ],
        answer: 0,
        why: l(
          'White’s knights are superb on d4 and e4 — that matters more than the pawn. …b4 attacks the c3-pawn that props up d4. Anti-knight strategy: take away the pawn support and the post stops being permanent.',
          'Los caballos blancos son magníficos en d4 y e4, y eso importa más que el peón. …b4 ataca el peón de c3 que sostiene d4. Estrategia anticaballo: quita el apoyo de peón y el puesto deja de ser permanente.',
        ),
        arrows: arrows('threat', 'b5b4 b4c3'),
        marks: marks('key', 'd4 c3'),
      },
      {
        kind: 'quiz',
        fen: FISCHER_IBR,
        text: l('Fischer played 18.Nb1!, retreating the d2-knight. What is it after?', 'Fischer jugó 18.Cb1!, retirando el caballo de d2. ¿Qué busca?'),
        options: [
          l('The c3-square, eyeing the holes on b5 and d5', 'La casilla c3, desde donde vigila los agujeros de b5 y d5'),
          l('The a3-square, to defend the b2-pawn for good', 'La casilla a3, para defender para siempre el peón de b2'),
          l('Clearing d2 so the queen can join a kingside attack', 'Despejar d2 para que la dama se una a un ataque en el rey'),
        ],
        answer: 0,
        why: l(
          'd5 is a gaping hole (no black c- or e-pawn can cover it) and b5 is weak too. From c3 the knight reaches both. Fischer later jumped to b5, traded knights and his two bishops took over. Backward is fine when the target square is better.',
          'd5 es un agujero enorme (ningún peón negro de c o e puede cubrirlo) y b5 también es débil. Desde c3 el caballo llega a ambos. Fischer luego saltó a b5, cambió caballos y sus dos alfiles dominaron. Retroceder está bien si la casilla destino es mejor.',
        ),
        arrows: arrows('route', 'd2b1 b1c3 c3d5 c3b5'),
        marks: marks('weak', 'd5 b5'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-bishops',
    category: 'strategy',
    title: l('Bishops: active, bad, opposite', 'Alfiles: activos, malos, de distinto color'),
    intro: l(
      'A bishop is judged by its diagonals. Pawns on its own colour turn it into a “tall pawn”; open lines turn it into a missile. Bishops rarely wake up by themselves — you have to open their roads.',
      'Un alfil se juzga por sus diagonales. Los peones de su propio color lo convierten en un “peón alto”; las líneas abiertas, en un misil. Los alfiles casi nunca despiertan solos: hay que abrirles el camino.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SAKAEV,
        text: l(
          'Black’s b7-bishop stares at its own pawns on c6 and d5: a tall pawn. White’s g2-bishop also hits the wall on d5. Same problem, but White can fix it — a pawn break that opens the long diagonal for his bishop and not for Black’s.',
          'El alfil negro de b7 mira a sus propios peones de c6 y d5: un peón alto. El alfil blanco de g2 también choca contra d5. Mismo problema, pero las blancas pueden arreglarlo: una ruptura que abra la gran diagonal para su alfil y no para el negro.',
        ),
        arrows: [...arrows('plan', 'e2e4'), ...arrows('route', 'g2d5')],
        marks: [...marks('weak', 'b7'), ...marks('key', 'd5')],
      },
      {
        kind: 'puzzle',
        fen: SAKAEV,
        text: l('White to move. Wake up the g2-bishop.', 'Juegan blancas. Despierta al alfil de g2.'),
        moves: uci(SAKAEV, 'e4'),
        also: uci(SAKAEV, 'Bf4'),
        why: l(
          'e4! After …dxe4 Nxe4 Nxe4 Bxe4 the g2-bishop is free, the d-file opens for the d1-rook and the hole on d6 becomes reachable. 21…d4? is worse: 22.Ne2 and the cut-off d-pawn falls. Bf4 first is fine too, but the real job is the dead g2-bishop, not the active one.',
          '¡e4! Tras …dxe4 Cxe4 Cxe4 Axe4 el alfil de g2 queda libre, la columna d se abre para la torre de d1 y el agujero de d6 queda a tiro. 21…d4? es peor: 22.Ce2 y el peón d, aislado del resto, cae. Af4 primero también sirve, pero la tarea real es el alfil muerto de g2, no el activo.',
        ),
        arrows: [...arrows('key', 'e2e4'), ...arrows('route', 'g2c6')],
        marks: marks('key', 'd6'),
      },
      {
        kind: 'concept',
        fen: AVERBAKH,
        text: l(
          'Bishops of opposite colours: Black is a pawn up, but the real point is that Black’s dark bishop can attack things White’s light bishop can never defend. With queens and rooks on, opposite bishops favour the attacker. Black’s target square: d4, eyeing f2.',
          'Alfiles de distinto color: las negras tienen un peón de más, pero lo importante es que su alfil de casillas oscuras puede atacar lo que el alfil claro blanco nunca podrá defender. Con damas y torres, los alfiles opuestos favorecen al atacante. La casilla clave negra: d4, apuntando a f2.',
        ),
        arrows: arrows('route', 'g7d4 d4f2'),
        marks: [...marks('key', 'd4'), ...marks('weak', 'f2')],
      },
      {
        kind: 'puzzle',
        fen: AVERBAKH,
        text: l('Black to move. Put the bishop on its best square.', 'Juegan negras. Pon el alfil en su mejor casilla.'),
        moves: uci(AVERBAKH, 'Bd4'),
        why: l(
          'Bd4 blocks the d-file against White’s rooks and aims at f2. The extra pawn on c5 keeps the bishop safe there; White’s bishop can never challenge it. Now Black can calmly tighten up (…b6, …h5) while White has nothing to attack.',
          'Ad4 bloquea la columna d frente a las torres blancas y apunta a f2. El peón extra de c5 sostiene allí al alfil; el alfil blanco nunca podrá discutirlo. Ahora las negras pueden reforzarse con calma (…b6, …h5) mientras las blancas no tienen nada que atacar.',
        ),
        arrows: [...arrows('key', 'g7d4'), ...arrows('threat', 'd4f2')],
        marks: marks('weak', 'f2'),
      },
      {
        kind: 'puzzle',
        fen: AVERBAKH_2,
        text: l('Black to move. White just played Bg4?. The f2-pawn has been under the bishop’s eye for ten moves.', 'Juegan negras. Las blancas acaban de jugar Ag4?. El peón de f2 lleva diez jugadas bajo la mirada del alfil.'),
        moves: uci(AVERBAKH_2, 'Bxf2'),
        why: l(
          'Bxf2 grabs the pawn and strips the king. White’s light bishop cannot help on the dark squares, and Black’s queen and rook join in. The long squeeze on d4 was the preparation; the capture is the payoff.',
          'Axf2 se lleva el peón y desnuda al rey. El alfil claro blanco no puede ayudar en las casillas oscuras, y la dama y la torre negras se suman. La larga presión desde d4 fue la preparación; la captura es el premio.',
        ),
        arrows: arrows('key', 'd4f2'),
        marks: marks('weak', 'f2 g3'),
      },
      {
        kind: 'puzzle',
        fen: AVERBAKH_3,
        text: l('Black to move. White’s queen attacks the bishop on f2. Finish the attack.', 'Juegan negras. La dama blanca ataca al alfil de f2. Remata el ataque.'),
        moves: uci(AVERBAKH_3, 'Rd2'),
        why: l(
          'Rd2! hits the queen. If 32.Qxd2, then …Qc6+ 33.Qd5 Qxd5+ 34.Bf3 Qxf3 is mate — the long light diagonal is open now. Opposite bishops plus heavy pieces: the attacker effectively plays with an extra piece.',
          '¡Td2! ataca a la dama. Si 32.Dxd2, entonces …Dc6+ 33.Dd5 Dxd5+ 34.Af3 Dxf3 es mate: la gran diagonal clara ya está abierta. Alfiles opuestos con piezas pesadas: el atacante juega casi con una pieza de más.',
        ),
        arrows: [...arrows('key', 'd8d2'), ...arrows('threat', 'f6c6')],
        marks: marks('weak', 'h1'),
      },
      {
        kind: 'quiz',
        fen: IVANCHUK,
        text: l('Ivanchuk has two rooks against queen and pawn and played 21.Be3!. What is the main idea?', 'Ivanchuk tiene dos torres contra dama y peón y jugó 21.Ae3!. ¿Cuál es la idea principal?'),
        options: [
          l('Stop …e3, which would open the long diagonal for the a8-bishop', 'Frenar …e3, que abriría la gran diagonal al alfil de a8'),
          l('Trade bishops on d4 and reach an easy rook endgame quickly', 'Cambiar alfiles en d4 y llegar rápido a un final de torres fácil'),
          l('Prepare Bxc5 next, winning a pawn against Black’s queenside', 'Preparar Axc5 enseguida, ganando un peón en el flanco de dama'),
        ],
        answer: 0,
        why: l(
          'Black’s a8-bishop and queen dream of the long diagonal toward g2, and …e4-e3 would open it. Be3 plants a piece in front of the pawn. Kill the enemy bishop’s diagonal first; the rooks can take over later.',
          'El alfil de a8 y la dama negra sueñan con la gran diagonal hacia g2, y …e4-e3 la abriría. Ae3 planta una pieza delante del peón. Primero mata la diagonal del alfil rival; las torres tomarán el mando después.',
        ),
        arrows: [...arrows('threat', 'a8g2'), ...arrows('key', 'f4e3')],
        marks: marks('key', 'e3'),
      },
      {
        kind: 'quiz',
        fen: ARONIAN,
        text: l('Aronian played 17.g4!. Black’s pawns sit on e6, f7, g6 and h7. Why g4?', 'Aronian jugó 17.g4!. Los peones negros están en e6, f7, g6 y h7. ¿Por qué g4?'),
        options: [
          l('To freeze Black’s pawns on light squares as targets', 'Fijar los peones negros en casillas claras como objetivos'),
          l('To start a mating attack on the black king with g5 and h4-h5', 'Empezar un ataque de mate al rey negro con g5 y h4-h5'),
          l('To make room for the king on g3 before the rook endgame', 'Hacer sitio al rey en g3 antes del final de torres'),
        ],
        answer: 0,
        why: l(
          'White’s bishop is light-squared; Black’s kingside pawns stand on light squares. g4 stops …f5 and …h5 from changing that, so those pawns stay targets forever. Fixing enemy pawns on your bishop’s colour makes a good bishop even better.',
          'El alfil blanco es de casillas claras y los peones negros del flanco de rey están en casillas claras. g4 impide que …f5 y …h5 cambien eso, así que esos peones siguen siendo objetivos para siempre. Fijar los peones rivales en el color de tu alfil mejora aún más un buen alfil.',
        ),
        arrows: arrows('key', 'g2g4'),
        marks: marks('weak', 'e6 f7 h7'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-bishop-knight',
    category: 'strategy',
    title: l('Bishop against knight', 'Alfil contra caballo'),
    intro: l(
      'Which minor piece is better is decided by pawns and squares. Open lines favour bishops; fixed pawns and permanent posts favour knights. The skill is steering the trades so you keep the better one.',
      'Qué pieza menor es mejor lo deciden los peones y las casillas. Las líneas abiertas favorecen a los alfiles; los peones fijos y los puestos permanentes, a los caballos. La habilidad está en dirigir los cambios para quedarte con la mejor.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: RADJABOV_ANAND,
        text: l(
          'White has the two bishops in an open position — normally a plus. The antidote is simple: trade one of them. Here …Nfd5 followed by …Bf4 offers the swap of dark bishops, and White’s edge disappears. The game was agreed drawn right here.',
          'Las blancas tienen la pareja de alfiles en posición abierta, normalmente una ventaja. El antídoto es simple: cambiar uno. Aquí …Cfd5 seguido de …Af4 ofrece el cambio de alfiles oscuros y la ventaja blanca desaparece. La partida se entabló justo aquí.',
        ),
        arrows: arrows('route', 'f6d5 d6f4'),
        marks: marks('key', 'f4'),
      },
      {
        kind: 'puzzle',
        fen: VARGA,
        text: l('White to move. Play for a great knight against a poor bishop.', 'Juegan blancas. Juega por un gran caballo contra un mal alfil.'),
        moves: uci(VARGA, 'Bxc5'),
        why: l(
          'Bxc5! dxc5 removes Black’s best minor piece and puts Black’s pawns on c5 and e5 — dark squares, right where Black’s remaining dark bishop wants to work. The d5-knight now rules the light squares. Keeping the bishop (Rd2) leaves Black’s knight a fine life.',
          '¡Axc5! dxc5 elimina la mejor pieza menor negra y deja los peones negros en c5 y e5, casillas oscuras, justo donde quiere trabajar el alfil oscuro que le queda. El caballo de d5 domina ahora las casillas claras. Conservar el alfil (Td2) le da una buena vida al caballo negro.',
        ),
        arrows: arrows('key', 'e3c5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: VARGA_2,
        text: l('White to move. Offer the trade that leaves knight against bad bishop.', 'Juegan blancas. Ofrece el cambio que deja caballo contra alfil malo.'),
        moves: uci(VARGA_2, 'Ne3'),
        why: l(
          'Black’s e6-bishop was eyeing d5: …Bxd5 Bxd5 would leave opposite bishops and drawing chances. Ne3 sidesteps and keeps the knight. If …Bxb3 axb3, only the knight (bound for f5, d5 or c4) faces the d8-bishop, hemmed in by its own pawns on c5 and e5.',
          'El alfil de e6 apuntaba a d5: …Axd5 Axd5 dejaría alfiles de distinto color y opciones de tablas. Ce3 se aparta y conserva el caballo. Si …Axb3 axb3, solo queda el caballo (rumbo a f5, d5 o c4) frente al alfil de d8, encerrado por sus propios peones de c5 y e5.',
        ),
        arrows: [...arrows('key', 'd5e3'), ...arrows('route', 'e3f5 e3c4')],
        marks: marks('weak', 'd8'),
      },
      {
        kind: 'puzzle',
        fen: AMONATOV,
        text: l('White to move. Black’s knights are the only guards of d5. Remove them.', 'Juegan blancas. Los caballos negros son los únicos guardianes de d5. Elimínalos.'),
        moves: uci(AMONATOV, 'Bg5'),
        why: l(
          'Bg5 heads for Bxf6, removing a defender of d5. White’s dark bishop can never touch d5 itself, so trading it for a d5-guard costs nothing. The dream: a white knight on d5 against Black’s bishop, with the backward d6-pawn behind it.',
          'Ag5 busca Axf6, eliminando un defensor de d5. El alfil oscuro blanco nunca puede tocar d5, así que cambiarlo por un guardián de d5 no cuesta nada. El sueño: un caballo blanco en d5 contra el alfil negro, con el peón retrasado de d6 detrás.',
        ),
        arrows: [...arrows('key', 'c1g5'), ...arrows('threat', 'g5f6')],
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        fen: HABA,
        text: l('White to move. Win the fight for e4 — and keep the better minor piece.', 'Juegan blancas. Gana la lucha por e4 y quédate con la mejor pieza menor.'),
        moves: uci(HABA, 'Bg5 Bxe4 Bxf6'),
        also: uci(after('Bg5 Bxe4', HABA), 'fxe4'),
        why: l(
          'Bg5! Bxe4 Bxf6! removes the knight first; after …Qxf6 Nxe4 White’s knight sits on e4 for good (no black pawn can touch it) against the g7-bishop, blocked by its own e5-pawn. The careless 16.Nxe4? Nxe4 17.fxe4 trades off White’s knight, and that dream is gone.',
          '¡Ag5! Axe4 ¡Axf6! elimina primero el caballo; tras …Dxf6 Cxe4 el caballo blanco se instala en e4 para siempre (ningún peón negro puede tocarlo) frente al alfil de g7, bloqueado por su peón de e5. El descuidado 16.Cxe4? Cxe4 17.fxe4 cambia el caballo blanco y ese sueño desaparece.',
        ),
        arrows: [...arrows('key', 'g5f6'), ...arrows('route', 'c3e4')],
        marks: marks('key', 'e4'),
      },
      {
        kind: 'puzzle',
        fen: STAUNTON,
        text: l('Black to move. White just gave you the two bishops but closed the centre with e4. Open it before White castles.', 'Juegan negras. Las blancas te dieron la pareja de alfiles pero cerraron el centro con e4. Ábrelo antes de que enroquen.'),
        moves: uci(STAUNTON, 'f5'),
        why: l(
          '…f5! rips the position open while White’s king is still in the centre, and the bishops suddenly have diagonals. Staunton hoped for d3, f4 and calm castling — Black never allowed it. If you hand over the bishop pair, be sure the position stays closed.',
          '¡…f5! abre la posición mientras el rey blanco sigue en el centro, y los alfiles de repente tienen diagonales. Staunton esperaba d3, f4 y enrocar con calma; las negras nunca lo permitieron. Si entregas la pareja de alfiles, asegúrate de que la posición siga cerrada.',
        ),
        arrows: [...arrows('key', 'f7f5'), ...arrows('route', 'c6e4')],
        marks: marks('weak', 'e1'),
      },
      {
        kind: 'quiz',
        fen: CARLSEN_ANAND,
        text: l('Carlsen played 18.Nc7!?, trading his good knight for Black’s ugly e6-bishop. Why?', 'Carlsen jugó 18.Cc7!?, cambiando su buen caballo por el feo alfil de e6. ¿Por qué?'),
        options: [
          l('The ugly bishop was a good defender of d5 and f5', 'El feo alfil era un buen defensor de d5 y f5'),
          l('The knight on b5 was trapped and had to be cashed in', 'El caballo de b5 estaba atrapado y había que cobrarlo'),
          l('It wins the d5-pawn by force after the recapture', 'Gana por la fuerza el peón de d5 tras la recaptura'),
        ],
        answer: 0,
        why: l(
          'A bad bishop can still be a useful one. Black’s e6-bishop was passive but it held d5 and f5 together. Once it is gone, the king and knight must take over those jobs, and White’s rook and bishop press the weak pawns.',
          'Un alfil malo puede seguir siendo útil. El alfil de e6 era pasivo pero sostenía d5 y f5. Al desaparecer, el rey y el caballo deben asumir esas tareas, y la torre y el alfil blancos presionan los peones débiles.',
        ),
        arrows: arrows('route', 'b5c7 c7e6'),
        marks: marks('weak', 'd5 f5'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-pawns',
    category: 'strategy',
    title: l('Pawn structure: make targets, not holes', 'Estructura de peones: crea objetivos, no agujeros'),
    intro: l(
      'Pawns cannot move backwards. Every push gives away squares forever, and every fixed weakness is a future target. Read the pawn skeleton first: it tells you what to attack, what to preserve, and which lever changes the position.',
      'Los peones no retroceden. Cada avance entrega casillas para siempre, y cada debilidad fija es un objetivo futuro. Lee primero el esqueleto de peones: te dice qué atacar, qué conservar y qué palanca cambia la posición.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: RIVES,
        text: l(
          'Every pawn move is permanent. If White plays c3-c4 here, the pawn no longer guards d4 — and since White’s e-pawn is gone, no white pawn ever will. Black’s knights gain a free home. Never create a hole for a one-move threat.',
          'Todo movimiento de peón es permanente. Si las blancas juegan c3-c4 aquí, el peón ya no defiende d4 y, como el peón e blanco desapareció, ningún peón blanco lo hará. Los caballos negros ganan una casa gratis. Nunca crees un agujero por una amenaza de una jugada.',
        ),
        arrows: arrows('threat', 'c3c4'),
        marks: marks('weak', 'd4'),
      },
      {
        kind: 'puzzle',
        fen: KENNEDY_LOEWE,
        text: l('Black to move. White’s doubled c-pawns are loose. Start eating them.', 'Juegan negras. Los peones doblados de las blancas están sueltos. Empieza a comértelos.'),
        moves: uci(KENNEDY_LOEWE, 'Qa5'),
        why: l(
          'Qa5 attacks a3 and c3 at once, while the e5-knight already presses c4. White cannot cover everything and must lose material. The automatic …Rfd8 centralizes, but it lets White castle and glue the weaknesses together.',
          'Da5 ataca a3 y c3 a la vez, mientras el caballo de e5 ya presiona c4. Las blancas no pueden defenderlo todo y perderán material. La automática …Tfd8 centraliza, pero permite enrocar y pegar las debilidades.',
        ),
        arrows: [...arrows('key', 'd8a5'), ...arrows('threat', 'a5a3 a5c3 e5c4')],
        marks: marks('weak', 'a3 c3 c4'),
      },
      {
        kind: 'concept',
        fen: LJUBOJEVIC,
        text: l(
          'A backward pawn on a half-open file is a prisoner if it cannot advance. The method: trade the minor pieces that give counterplay, put a piece in front of the pawn, then pile up with queen and rooks. Here d4 is the prisoner.',
          'Un peón retrasado en columna semiabierta es un prisionero si no puede avanzar. El método: cambia las piezas menores que dan contrajuego, pon una pieza delante del peón y luego amontona dama y torres. Aquí d4 es el prisionero.',
        ),
        arrows: [...arrows('route', 'f5e4 d8d5'), ...arrows('threat', 'f6d4')],
        marks: [...marks('weak', 'd4'), ...marks('key', 'd5')],
      },
      {
        kind: 'puzzle',
        fen: LJUBOJEVIC,
        text: l('Black to move. First remove the defender, then freeze the backward pawn.', 'Juegan negras. Primero elimina al defensor y luego congela el peón retrasado.'),
        moves: uci(LJUBOJEVIC, 'Bxe4 Qxe4 Rd5'),
        why: l(
          'Bxe4 removes a minor piece that could defend or create counterplay; after Qxe4, …Rd5 blocks d4 for good. The immediate …Rd5 is the tempting mistake: White keeps the useful bishop and the backward pawn still has a guardian.',
          'Axe4 elimina una pieza menor que podía defender o crear contrajuego; tras Dxe4, …Td5 bloquea d4 para siempre. La inmediata …Td5 es el error tentador: las blancas conservan el alfil útil y el peón retrasado aún tiene guardián.',
        ),
        arrows: [...arrows('key', 'f5e4 d8d5'), ...arrows('threat', 'f6d4')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'd4')],
      },
      {
        kind: 'puzzle',
        fen: KID_TARGET,
        text: l('Black to move. White’s queenside looks healthy. Damage it permanently.', 'Juegan negras. El flanco de dama blanco parece sano. Dañarlo de forma permanente.'),
        moves: uci(KID_TARGET, 'Bxc3'),
        why: l(
          'Bxc3! gives up the fianchettoed bishop on purpose: after bxc3 White has doubled isolated c-pawns and the a- and c-files stop being safe. …Ra4 then fixes them as targets. The natural …Rc8 develops, but leaves White’s structure untouched.',
          '¡Axc3! entrega el alfil fiancheteado a propósito: tras bxc3 las blancas tienen peones doblados aislados en c y las columnas a y c dejan de ser seguras. …Ta4 los fija como objetivos. La natural …Tc8 desarrolla, pero no toca la estructura blanca.',
        ),
        arrows: [...arrows('key', 'g7c3'), ...arrows('route', 'b4a4')],
        marks: marks('weak', 'c3 c4 a2'),
      },
      {
        kind: 'puzzle',
        fen: SHORT_NI,
        text: l('Black to move. White’s g4 wants the e4-square. Refuse the gift and make a hole of your own.', 'Juegan negras. El avance g4 blanco quiere la casilla e4. Rechaza el regalo y crea tu propio agujero.'),
        moves: uci(SHORT_NI, 'e4'),
        why: l(
          '…e4! offers a pawn to change the structure. After fxe4 Black plays …f4, owns the e5-post and attacks the loose kingside; the extra white pawn even blocks White’s own pieces. …fxg4 is what White wants — the knight lands on e4.',
          '¡…e4! ofrece un peón para cambiar la estructura. Tras fxe4 las negras juegan …f4, dominan e5 y atacan el rey expuesto; el peón blanco de más incluso bloquea a sus propias piezas. …fxg4 es lo que quieren las blancas: el caballo cae en e4.',
        ),
        arrows: [...arrows('key', 'e5e4'), ...arrows('route', 'd7e5 f5f4')],
        marks: [...marks('key', 'e5 f4'), ...marks('weak', 'g4')],
      },
      {
        kind: 'quiz',
        fen: SHORT_NI,
        text: l('Why is Black happy to offer the e-pawn with …e4?', '¿Por qué las negras aceptan ofrecer el peón e con …e4?'),
        options: [
          l('It buys the e5-post and open lines; the extra white pawn self-blocks', 'Compra el puesto e5 y líneas abiertas; el peón blanco extra se autobloquea'),
          l('It wins the sacrificed pawn back at once and leaves White passive', 'Recupera de inmediato el peón sacrificado y deja pasivas a las blancas'),
          l('It forces White to accept weak doubled pawns on the e-file', 'Obliga a las blancas a aceptar peones doblados débiles en la columna e'),
        ],
        answer: 0,
        why: l(
          'Structure is about the future, not the next capture. The pawn sacrifice opens the f-file, fixes e5 as a permanent knight home and leaves White’s extra central pawn in the way of White’s bishop and knight.',
          'La estructura trata del futuro, no de la próxima captura. El sacrificio abre la columna f, fija e5 como hogar permanente del caballo y deja el peón central blanco de más estorbando a su alfil y a su caballo.',
        ),
        arrows: arrows('route', 'd7e5 f8f4'),
        marks: marks('key', 'e5 f4'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-space',
    category: 'strategy',
    title: l('Space: seize it, then fight it', 'Espacio: gánalo y luego lucha contra él'),
    intro: l(
      'Space is freedom of movement for your pieces. More space is useful only when it restricts enemy pieces or supports a plan; when you are cramped, pawn breaks are the emergency exits.',
      'El espacio es libertad de movimiento para tus piezas. Tener más espacio solo sirve si restringe al enemigo o apoya un plan; cuando estás apretado, las rupturas de peones son las salidas de emergencia.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: SPANISH_SPACE,
        text: l(
          'White’s pawns on a5, b4, c4, d4 and e4 form a space wall. Black’s bishops and knights have few squares, while White can shift pieces behind the wall. Yet the wall is not indestructible: Black must hit it with …exd4 and …c5.',
          'Los peones blancos en a5, b4, c4, d4 y e4 forman un muro de espacio. Los alfiles y caballos negros tienen pocas casillas, mientras las blancas cambian piezas detrás del muro. Pero no es indestructible: las negras deben golpearlo con …exd4 y …c5.',
        ),
        arrows: arrows('route', 'e5d4 c6c5'),
        marks: marks('weak', 'a5 b4 c4 d4 e4'),
      },
      {
        kind: 'puzzle',
        fen: KARPOV_UNZICKER,
        text: l('White to move. Black is flexible but cramped. Take more room before …d5 equalizes.', 'Juegan blancas. Las negras son flexibles pero están apretadas. Toma más espacio antes de que …d5 iguale.'),
        moves: uci(KARPOV_UNZICKER, 'd5'),
        why: l(
          'd5! gains space, fixes the d6-pawn and restricts both black bishops. The natural Rad1 only centralizes: after …d5 Black liquidates the center and the space advantage disappears. Karpov first put the clamp on, then maneuvered behind it.',
          '¡d5! gana espacio, fija el peón d6 y restringe ambos alfiles negros. La natural Tad1 solo centraliza: tras …d5 las negras liquidan el centro y la ventaja de espacio desaparece. Karpov primero aplicó la pinza y luego maniobró detrás de ella.',
        ),
        arrows: [...arrows('key', 'd4d5'), ...arrows('threat', 'c1g5')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'd6')],
      },
      {
        kind: 'concept',
        fen: MARIN_SPACE,
        text: l(
          'The side with less space should welcome central contact. Every pawn exchange removes part of the clamp and opens lines for cramped pieces. If Black waits here, White’s c5-d4 chain will dictate the whole game.',
          'El bando con menos espacio debe buscar contacto central. Cada cambio de peones elimina parte de la pinza y abre líneas para las piezas apretadas. Si las negras esperan, la cadena c5-d4 dictará toda la partida.',
        ),
        arrows: arrows('route', 'e6e5 c6e5'),
        marks: marks('weak', 'c5 d4'),
      },
      {
        kind: 'puzzle',
        fen: MARIN_SPACE,
        text: l('Black to move. Break the space chain before it becomes permanent.', 'Juegan negras. Rompe la cadena espacial antes de que sea permanente.'),
        moves: uci(MARIN_SPACE, 'e5'),
        why: l(
          '…e5! challenges d4 at once. If White captures, Black develops with …exd4 and active piece play; if White does not, the proud center disappears anyway. A quiet move such as …Be7 leaves the c5-d4 chain untouched and Black permanently cramped.',
          '¡…e5! desafía d4 de inmediato. Si las blancas capturan, las negras desarrollan con …exd4 y juego activo; si no, el orgulloso centro desaparece igualmente. Una jugada tranquila como …Ae7 deja intacta la cadena c5-d4 y a las negras apretadas para siempre.',
        ),
        arrows: [...arrows('key', 'e6e5'), ...arrows('threat', 'e5d4 b4c3')],
        marks: marks('weak', 'd4 c5'),
      },
      {
        kind: 'puzzle',
        fen: MARTINOVIC,
        text: l('White to move. Black’s only real lever is the c-pawn. Clamp it.', 'Juegan blancas. La única palanca real de las negras es el peón c. Ponle la pinza.'),
        moves: uci(MARTINOVIC, 'c5'),
        why: l(
          'c5! takes more queenside space and stops …c5 before it starts. Black’s pieces remain behind the d6-e5 wall while White improves the knights at leisure. The thematic Nf1 is slow: …c6 gives Black contact and a way to breathe.',
          '¡c5! toma más espacio en el flanco de dama y evita …c5 antes de que empiece. Las piezas negras quedan detrás del muro d6-e5 mientras las blancas mejoran los caballos con calma. La temática Cf1 es lenta: …c6 da contacto y aire a las negras.',
        ),
        arrows: [...arrows('key', 'c4c5'), ...arrows('route', 'd2f1 d2b3')],
        marks: [...marks('key', 'c5'), ...marks('weak', 'd6')],
      },
      {
        kind: 'puzzle',
        fen: KINGS_INDIAN_SPACE,
        text: l('White to move. Black’s pieces are stepping on each other. Make the traffic jam permanent.', 'Juegan blancas. Las piezas negras se estorban entre sí. Haz permanente el atasco.'),
        moves: uci(KINGS_INDIAN_SPACE, 'e5'),
        why: l(
          'e5! seizes central space and cuts the h7-knight and h8-bishop out of the game. White then attacks on the kingside with f5. Simply preparing with Rcf2 gives Black time to untangle with …Nf6 or …Bd7-e8.',
          '¡e5! toma espacio central y deja fuera de juego al caballo h7 y al alfil h8. Luego las blancas atacan en el flanco de rey con f5. Prepararse con Tcf2 da tiempo a las negras para desenredarse con …Cf6 o …Ad7-e8.',
        ),
        arrows: [...arrows('key', 'e4e5'), ...arrows('threat', 'f4f5')],
        marks: [...marks('key', 'e5 f5'), ...marks('weak', 'h7 h8')],
      },
      {
        kind: 'quiz',
        fen: SPANISH_SPACE,
        text: l('Black to move after 21.c4. Why is the central exchange …exd4 the right spirit?', 'Juegan negras tras 21.c4. ¿Por qué el cambio central …exd4 tiene el espíritu correcto?'),
        options: [
          l('It liquidates White’s pawn mass and gives cramped pieces working squares', 'Liquida la masa de peones blanca y da casillas útiles a las piezas apretadas'),
          l('It wins the d4-pawn at once because White cannot recapture safely', 'Gana de inmediato el peón d4 porque las blancas no pueden recapturar'),
          l('It keeps the center closed so Black can attack on the queenside', 'Mantiene cerrado el centro para que las negras ataquen el flanco de dama'),
        ],
        answer: 0,
        why: l(
          'After …exd4 cxd4, the follow-up …c5 can liquidate the whole center. The cramped side does not need to win a pawn immediately; it needs exchanges, open lines and room for its pieces.',
          'Tras …exd4 cxd4, la continuación …c5 puede liquidar todo el centro. El bando apretado no necesita ganar un peón de inmediato; necesita cambios, líneas abiertas y espacio para sus piezas.',
        ),
        arrows: arrows('route', 'e5d4 c6c5'),
        marks: marks('weak', 'c4 d4 e4'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-files',
    category: 'strategy',
    title: l('Rooks: files, entry squares and targets', 'Torres: columnas, casillas de entrada y objetivos'),
    intro: l(
      'A rook without a file is only a spectator. But an open file is not a prize by itself: it matters when your rook can penetrate, pressure a weakness, or tie enemy pieces to defense.',
      'Una torre sin columna es solo espectadora. Pero una columna abierta no es un premio en sí misma: importa cuando tu torre puede penetrar, presionar una debilidad o atar piezas enemigas a la defensa.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: BACKWARD_D_FILE,
        text: l(
          'An open file is a road; a target gives the road a destination. Black’s backward d6-pawn cannot be guarded by a pawn and cannot advance safely. White’s dream is to triple heavy pieces on the d-file, with the queen behind the rooks.',
          'Una columna abierta es una carretera; un objetivo le da destino. El peón retrasado d6 no puede ser defendido por otro peón ni avanzar con seguridad. El sueño blanco es triplicar piezas pesadas en la columna d, con la dama detrás de las torres.',
        ),
        arrows: arrows('route', 'a2d2 e3d3 d5d1'),
        marks: [...marks('weak', 'd6'), ...marks('key', 'd5 d3 d2 d1')],
      },
      {
        kind: 'puzzle',
        fen: BACKWARD_D_FILE,
        text: l('White to move. Begin the correct heavy-piece construction against d6.', 'Juegan blancas. Empieza la construcción correcta de piezas pesadas contra d6.'),
        moves: uci(BACKWARD_D_FILE, 'Qd1'),
        why: l(
          'Qd1! is not a retreat: the queen makes room for the rooks and will stand behind them, where it supports the invasion without blocking it. Keeping the queen on d5 looks central, but the rooks cannot join the d-file behind their own queen.',
          '¡Dd1! no es una retirada: la dama deja espacio a las torres y se colocará detrás de ellas, donde apoya la invasión sin bloquearla. Mantener la dama en d5 parece central, pero las torres no pueden entrar en la columna d detrás de su propia dama.',
        ),
        arrows: [...arrows('key', 'd5d1'), ...arrows('route', 'a2d2 e3d3')],
        marks: marks('weak', 'd6'),
      },
      {
        kind: 'concept',
        fen: FILE_BATTERY,
        text: l(
          'Once a file is yours, put the strongest piece at the back. The rook should penetrate first because it is cheaper; the queen supports from behind and turns every rook move into a threat. Penetration still needs a target or an entry square.',
          'Cuando la columna es tuya, pon la pieza más fuerte detrás. La torre debe penetrar primero porque cuesta menos; la dama apoya desde atrás y convierte cada movimiento de torre en amenaza. La penetración aún necesita un objetivo o una casilla de entrada.',
        ),
        arrows: arrows('route', 'e2d1 d2d7 d2d8'),
        marks: marks('key', 'd1 d7 d8'),
      },
      {
        kind: 'puzzle',
        fen: FILE_BATTERY,
        text: l('White to move. Arrange the queen and rook for a real invasion of the d-file.', 'Juegan blancas. Ordena dama y torre para una invasión real de la columna d.'),
        moves: uci(FILE_BATTERY, 'Qd1'),
        why: l(
          'Qd1! puts the queen behind the rook. Then Rd7 or Rd8 becomes a genuine invasion instead of a one-piece visit. The active-looking Qe4 centralizes the queen, but it blocks no target and leaves the file exactly as it was.',
          '¡Dd1! coloca la dama detrás de la torre. Entonces Td7 o Td8 se convierte en una invasión real y no en una visita de una sola pieza. La activa De4 centraliza la dama, pero no bloquea ningún objetivo ni aumenta la presión en la columna.',
        ),
        arrows: [...arrows('key', 'e2d1'), ...arrows('threat', 'd2d7 d2d8')],
        marks: marks('key', 'd1 d7 d8'),
      },
      {
        kind: 'puzzle',
        fen: EIGHTH_RANK,
        text: l('White to move. The d-file is open and Black’s back rank is soft. Penetrate.', 'Juegan blancas. La columna d está abierta y la última fila negra está blanda. Penetra.'),
        moves: uci(EIGHTH_RANK, 'Rd8'),
        why: l(
          'Rd8! invades the eighth rank, attacks the bishop on f8 and prepares to double with Rc8. Rc8 is the same idea. The slower Rd7 grabs the seventh rank, but Black’s rook and bishop can challenge it before White doubles.',
          '¡Td8! invade la octava fila, ataca el alfil de f8 y prepara doblar con Tc8. Tc8 es la misma idea. La más lenta Td7 toma la séptima fila, pero la torre y el alfil negros pueden expulsarla antes de que las blancas doblen.',
        ),
        arrows: [...arrows('key', 'd1d8'), ...arrows('threat', 'c1c8 d8f8')],
        marks: [...marks('key', 'c8 d8'), ...marks('weak', 'f7 f8')],
      },
      {
        kind: 'puzzle',
        fen: FILE_INTERFERENCE,
        text: l('Black to move. White wants a quiet pile-up against d5. Answer with activity, not passive defense.', 'Juegan negras. Las blancas quieren acumular piezas con calma contra d5. Responde con actividad, no con defensa pasiva.'),
        moves: uci(FILE_INTERFERENCE, 'Nc3'),
        why: l(
          '…Nc3! plants the knight deep inside White’s position and creates counterplay before the file pressure becomes fatal. The defensive …Qd6 only watches d5; White then improves the heavy pieces at leisure. When a file binds you, active interference can matter more than passive coverage.',
          '¡…Cc3! planta el caballo en lo profundo de la posición blanca y crea contrajuego antes de que la presión en la columna sea fatal. La defensiva …Dd6 solo vigila d5; las blancas mejoran entonces sus piezas pesadas con calma. Cuando una columna te ata, la interferencia activa puede importar más que la cobertura pasiva.',
        ),
        arrows: [...arrows('key', 'e4c3'), ...arrows('threat', 'c3a2 c3d1')],
        marks: [...marks('key', 'c3'), ...marks('weak', 'd5')],
      },
      {
        kind: 'quiz',
        fen: EIGHTH_RANK,
        text: l('When does an open file become a real asset?', '¿Cuándo se convierte una columna abierta en una ventaja real?'),
        options: [
          l('When a rook can enter it and attack something the defender cannot cover', 'Cuando una torre puede entrar y atacar algo que el defensor no cubre'),
          l('Whenever no pawn blocks it, even if every enemy square is covered', 'Siempre que ningún peón la bloquee, aunque todas las casillas estén cubiertas'),
          l('When you can double on it, regardless of whether any entry square exists', 'Cuando puedes doblar en ella, aunque no exista ninguna casilla de entrada'),
        ],
        answer: 0,
        why: l(
          'A file is a road, not the destination. Control becomes an advantage when it leads to penetration, a fixed target or paralysis. Otherwise the rooks stare down the highway while the rest of the position decides nothing.',
          'Una columna es una carretera, no el destino. El control se convierte en ventaja cuando lleva a penetración, un objetivo fijo o parálisis. Si no, las torres miran la autopista mientras el resto de la posición no decide nada.',
        ),
        arrows: arrows('threat', 'd1d8 c1c8'),
        marks: marks('key', 'c8 d8'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-material',
    category: 'strategy',
    title: l('Material and its compensation', 'Material y su compensación'),
    intro: l(
      'Material is powerful, but it is only one imbalance. A pawn or piece is worth taking when the opponent’s activity can be contained — and worth declining when the capture gives the other army a new life.',
      'El material es poderoso, pero solo es un desequilibrio. Vale la pena tomar un peón o una pieza cuando la actividad rival puede contenerse, y rechazarlo cuando la captura da nueva vida al otro ejército.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: TAKE_THE_PAWN,
        text: l(
          'Material is the loudest imbalance, but not the only one. Before grabbing, ask what the opponent receives: development, open lines, king attack, structure or initiative. If that compensation is vague and you can consolidate, take the material.',
          'El material es el desequilibrio más ruidoso, pero no el único. Antes de capturar, pregunta qué recibe el rival: desarrollo, líneas abiertas, ataque al rey, estructura o iniciativa. Si esa compensación es vaga y puedes consolidar, toma el material.',
        ),
        arrows: arrows('threat', 'g7e5'),
        marks: marks('weak', 'e5 e4'),
      },
      {
        kind: 'puzzle',
        fen: TAKE_THE_PAWN,
        text: l('Black to move. White’s central pawns look impressive, but the compensation is thin. Eat.', 'Juegan negras. Los peones centrales blancos impresionan, pero la compensación es escasa. Come.'),
        moves: uci(TAKE_THE_PAWN, 'Bxe5'),
        why: l(
          'Bxe5! removes the advanced pawn and leaves White without enough development or attack for it. The careful-looking …Be6 keeps every pawn, but lets White’s center and knights dictate the game. Unproven compensation should not scare you off free material.',
          '¡Axe5! elimina el peón avanzado y deja a las blancas sin suficiente desarrollo o ataque como compensación. La prudente …Ae6 conserva todos los peones, pero permite que el centro y los caballos blancos manden. La compensación no demostrada no debe asustarte ante material gratis.',
        ),
        arrows: [...arrows('key', 'g7e5'), ...arrows('threat', 'e5c3')],
        marks: marks('weak', 'e5 c3 e4'),
      },
      {
        kind: 'concept',
        fen: DONT_FEED_COUNTERPLAY,
        text: l(
          'The reverse discipline is just as important: do not cash in a positional advantage if the capture gives the opponent open lines and activity. Compare what you win with what their pieces gain. A pawn is not worth waking a sleeping army.',
          'La disciplina inversa es igual de importante: no conviertas una ventaja posicional en material si la captura da líneas abiertas y actividad al rival. Compara lo que ganas con lo que ganan sus piezas. Un peón no vale despertar a un ejército dormido.',
        ),
        arrows: arrows('threat', 'c1c6 h4h5'),
        marks: marks('weak', 'c6 g6'),
      },
      {
        kind: 'puzzle',
        fen: DONT_FEED_COUNTERPLAY,
        text: l('White to move. Rxc6 is available, but it feeds Black’s central counterplay. Keep the clamp.', 'Juegan blancas. Txc6 está disponible, pero alimenta el contrajuego central negro. Mantén la pinza.'),
        moves: uci(DONT_FEED_COUNTERPLAY, 'h5'),
        why: l(
          'h5! keeps squeezing the kingside and preserves every positional advantage. Rxc6 is the tempting cash-in: White wins a pawn, but Black gets …e5, active rooks and a center to attack with. Kalod correctly valued Black’s passivity more than the pawn.',
          '¡h5! sigue apretando el flanco de rey y conserva todas las ventajas posicionales. Txc6 es la tentadora conversión en material: las blancas ganan un peón, pero las negras obtienen …e5, torres activas y un centro para atacar. Kalod valoró correctamente la pasividad negra más que el peón.',
        ),
        arrows: [...arrows('key', 'h4h5'), ...arrows('threat', 'h5g6 c1c6')],
        marks: [...marks('weak', 'g6'), ...marks('key', 'h5')],
      },
      {
        kind: 'puzzle',
        fen: CARO_GREED,
        text: l('Black to move. You have captured on g2. White’s queen and bishop are aiming at your king. Prove the greed was justified.', 'Juegan negras. Has capturado en g2. La dama y el alfil blancos apuntan a tu rey. Demuestra que la avaricia estaba justificada.'),
        moves: uci(CARO_GREED, 'Kb8 Bf4+ Ka8 Bc7 Rd5'),
        why: l(
          'First …Kb8 defends the a7-pawn. After Bf4+ Ka8 Bc7, the counterattacking …Rd5! hits White’s queen and leaves no time for the mating setup. Another greedy move such as …Qxh2 would ignore the attack entirely; defenders of extra material must still calculate.',
          'Primero …Rb8 defiende el peón a7. Tras Af4+ Ra8 Ac7, la contraactiva …Td5! golpea a la dama blanca y no deja tiempo para la construcción de mate. Otra captura avariciosa como …Dxh2 ignoraría por completo el ataque; quien defiende material de más también debe calcular.',
        ),
        arrows: [...arrows('key', 'c8b8 d8d5'), ...arrows('threat', 'd5a5')],
        marks: [...marks('weak', 'a7 c6'), ...marks('key', 'b8 d5')],
      },
      {
        kind: 'puzzle',
        fen: BACK_RANK_MATERIAL,
        text: l('Black to move. You are a pawn up, but White’s queen is eyeing d7. Do not hand the advantage back.', 'Juegan negras. Tienes un peón de más, pero la dama blanca mira d7. No devuelvas la ventaja.'),
        moves: uci(BACK_RANK_MATERIAL, 'Rd6'),
        why: l(
          '…Rd6! steps out of the queen’s line and removes the tactical justification for White’s pressure. The natural …Rcd8 walks into Qxd7 ideas based on the back rank. When ahead, the first task is not more greed — it is removing the opponent’s tricks.',
          '¡…Td6! sale de la línea de la dama y elimina la justificación táctica de la presión blanca. La natural …Tcd8 entra en ideas de Dxd7 basadas en la última fila. Cuando vas ganando, la primera tarea no es más avaricia, sino eliminar los trucos rivales.',
        ),
        arrows: [...arrows('key', 'd7d6'), ...arrows('threat', 'g4d7')],
        marks: [...marks('weak', 'd7 h6'), ...marks('key', 'd6')],
      },
      {
        kind: 'quiz',
        fen: TAKE_THE_PAWN,
        text: l('When is a material grab justified?', '¿Cuándo está justificado capturar material?'),
        options: [
          l('When you can neutralize the opponent’s activity and keep the extra material', 'Cuando puedes neutralizar la actividad rival y conservar el material extra'),
          l('When the pawn is free; development and king safety never repay a pawn', 'Cuando el peón está gratis; desarrollo y seguridad nunca compensan un peón'),
          l('Never; even one pawn is worth more than any positional factor', 'Nunca; incluso un peón vale más que cualquier factor posicional'),
        ],
        answer: 0,
        why: l(
          'Material and compensation are a transaction. Take when the price is only temporary discomfort; decline when the purchase pays for the opponent’s development, open lines or attack.',
          'Material y compensación son una transacción. Toma cuando el precio sea solo incomodidad temporal; rechaza cuando la compra pague el desarrollo, las líneas abiertas o el ataque del rival.',
        ),
        arrows: arrows('threat', 'g7e5'),
        marks: marks('weak', 'e5'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-development',
    category: 'strategy',
    title: l('Development and the initiative', 'Desarrollo e iniciativa'),
    intro: l(
      'A lead in development evaporates when the opponent finishes developing. The initiative is the art of spending that temporary lead on forcing moves, open lines and problems the defender has no time to solve.',
      'La ventaja de desarrollo se evapora cuando el rival termina de desarrollarse. La iniciativa es el arte de gastar esa ventaja temporal en jugadas forzadas, líneas abiertas y problemas que el defensor no tiene tiempo de resolver.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: DEVELOPMENT_ATTACK,
        text: l(
          'A development lead is perishable. If the opponent needs two moves to castle and connect the rooks, every quiet move you make donates one of those moves back. The initiative means using the lead to force replies before the position becomes static.',
          'La ventaja de desarrollo es perecedera. Si el rival necesita dos jugadas para enrocar y conectar torres, cada jugada tranquila tuya le devuelve una de esas jugadas. La iniciativa significa usar la ventaja para forzar respuestas antes de que la posición se vuelva estática.',
        ),
        arrows: arrows('route', 'g2g4 d2c4 e1e8'),
        marks: [...marks('weak', 'e8'), ...marks('key', 'c4 g4')],
      },
      {
        kind: 'puzzle',
        fen: DEVELOPMENT_ATTACK,
        text: l('White to move. Black’s king is still in the center. Start making concrete threats now.', 'Juegan blancas. El rey negro sigue en el centro. Empieza a crear amenazas concretas ahora.'),
        moves: uci(DEVELOPMENT_ATTACK, 'g4'),
        why: l(
          'g4! attacks the bishop and creates immediate problems while Black is uncastled. After …Bg6 White can jump into c4 and build pressure before …Be7 and …O-O. A quiet pawn move such as a4 donates Black the exact time needed to finish development.',
          '¡g4! ataca el alfil y crea problemas inmediatos mientras las negras no se han enrocado. Tras …Ag6 las blancas pueden saltar a c4 y acumular presión antes de …Ae7 y …O-O. Una jugada tranquila de peón como a4 regala a las negras el tiempo exacto para completar el desarrollo.',
        ),
        arrows: [...arrows('key', 'g2g4'), ...arrows('route', 'h5g6 d2c4')],
        marks: [...marks('key', 'g4 c4'), ...marks('weak', 'e8')],
      },
      {
        kind: 'concept',
        fen: DYNAMIC_BREAK,
        text: l(
          'The initiative is not only a king hunt. It is the right to make the position ask questions. Dynamic pawn breaks may cost structure or material, but they open lines before the opponent can coordinate. Judge what will be true in two moves, not only now.',
          'La iniciativa no es solo cazar al rey. Es el derecho a hacer que la posición plantee preguntas. Las rupturas dinámicas pueden costar estructura o material, pero abren líneas antes de que el rival se coordine. Juzga lo que será verdad en dos jugadas, no solo ahora.',
        ),
        arrows: arrows('route', 'c5c4 d7c5 b7e4'),
        marks: [...marks('key', 'c4 c5'), ...marks('weak', 'e4')],
      },
      {
        kind: 'puzzle',
        fen: DYNAMIC_BREAK,
        text: l('Black to move. White is still uncastled. Spend a pawn if necessary to make your pieces dance.', 'Juegan negras. Las blancas aún no se han enrocado. Gasta un peón si es necesario para hacer bailar a tus piezas.'),
        moves: uci(DYNAMIC_BREAK, 'c4'),
        why: l(
          '…c4! offers the pawn because Bxc4 can be met by …Qc7 and …Nc5: every black piece becomes active while White still needs time for development. Playing …Qc7 first is the cautious version, but it gives White a tempo to organize the center and castle.',
          '¡…c4! ofrece el peón porque Axc4 puede responderse con …Dc7 y …Cc5: todas las piezas negras se activan mientras las blancas aún necesitan tiempo para desarrollarse. Jugar antes …Dc7 es la versión cautelosa, pero da a las blancas un tiempo para organizar el centro y enrocar.',
        ),
        arrows: [...arrows('key', 'c5c4'), ...arrows('route', 'd7c5 d8c7')],
        marks: [...marks('key', 'c4 c5'), ...marks('weak', 'e4 b2')],
      },
      {
        kind: 'puzzle',
        fen: QUEENSIDE_INITIATIVE,
        text: l('Black to move. White has just challenged your advanced c4-pawn with b3. Keep the initiative alive.', 'Juegan negras. Las blancas acaban de desafiar tu peón avanzado c4 con b3. Mantén viva la iniciativa.'),
        moves: uci(QUEENSIDE_INITIATIVE, 'b5'),
        why: l(
          '…b5! supports the c4-spearhead, gains queenside space and forces White to solve immediate problems before completing development. …cxb3 is the tempting release: it trades away your most advanced pawn and lets White recapture toward the center.',
          '¡…b5! apoya la avanzada c4, gana espacio en el flanco de dama y obliga a las blancas a resolver problemas inmediatos antes de completar el desarrollo. …cxb3 es la tentadora liberación: cambia tu peón más avanzado y permite recapturar hacia el centro.',
        ),
        arrows: [...arrows('key', 'b7b5'), ...arrows('threat', 'b5b4')],
        marks: [...marks('key', 'b5 c4'), ...marks('weak', 'b3')],
      },
      {
        kind: 'puzzle',
        fen: OPEN_LINES_INITIATIVE,
        text: l('Black to move. You are a pawn down and White’s king is still central. Open the position before White consolidates.', 'Juegan negras. Tienes un peón menos y el rey blanco sigue central. Abre la posición antes de que las blancas consoliden.'),
        moves: uci(OPEN_LINES_INITIATIVE, 'Bxf3'),
        why: l(
          '…Bxf3! removes the knight that defends e5 and supports casting preparations; after gxf3, …Ne7-f5 gives Black active play against White’s damaged king position. The quiet …Be7 lets White consolidate with Nbd2, when the extra pawn becomes a real asset.',
          '¡…Axf3! elimina el caballo que defiende e5 y apoya los preparativos de enroque; tras gxf3, …Ce7-f5 da a las negras juego activo contra la dañada posición del rey blanco. La tranquila …Ae7 permite consolidar con Cbd2, cuando el peón de más se convierte en ventaja real.',
        ),
        arrows: [...arrows('key', 'g4f3'), ...arrows('route', 'g8e7 e7f5')],
        marks: [...marks('key', 'f3 f5'), ...marks('weak', 'e5 e1')],
      },
      {
        kind: 'quiz',
        fen: DEVELOPMENT_ATTACK,
        text: l('What does a lead in development demand?', '¿Qué exige una ventaja de desarrollo?'),
        options: [
          l('Open lines and create threats now, before the defender finishes developing', 'Abrir líneas y crear amenazas ahora, antes de que el defensor termine el desarrollo'),
          l('Complete development first, then use the extra time to win a pawn', 'Completar primero el desarrollo y luego usar el tiempo extra para ganar un peón'),
          l('Trade pieces into an endgame, where a lead in development lasts longest', 'Cambiar piezas hacia un final, donde la ventaja de desarrollo dura más'),
        ],
        answer: 0,
        why: l(
          'Development is time. Time cannot be stored: if you do not convert it into pressure, open lines or structural damage, the opponent castles and the advantage disappears.',
          'El desarrollo es tiempo. El tiempo no se puede almacenar: si no lo conviertes en presión, líneas abiertas o daño estructural, el rival se enroca y la ventaja desaparece.',
        ),
        arrows: arrows('route', 'f8e7 e8g8'),
        marks: marks('weak', 'e8'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-king-safety',
    category: 'strategy',
    title: l('King safety: concrete, not automatic', 'Seguridad del rey: concreta, no automática'),
    intro: l(
      'King safety is not a checklist slogan. It is a concrete comparison of attacking force and escape time: can the king be reached, can it run, and what happens if the center opens?',
      'La seguridad del rey no es un eslogan de lista. Es una comparación concreta entre fuerza atacante y tiempo de escape: ¿se puede llegar al rey, puede huir y qué ocurre si el centro se abre?',
    ),
    steps: [
      {
        kind: 'concept',
        fen: CASTLE_INTO_IT,
        text: l(
          'King safety is concrete, not obedience to slogans. Black’s advanced pawns look frightening, but the black queen, rooks and bishops are asleep. Ask which king can actually be attacked, not which position merely looks hairy.',
          'La seguridad del rey es concreta, no obediencia a eslóganes. Los peones avanzados negros asustan, pero la dama, las torres y los alfiles negros duermen. Pregunta qué rey puede ser atacado realmente, no qué posición solo parece peligrosa.',
        ),
        arrows: arrows('route', 'e1c1 a1d1'),
        marks: [...marks('key', 'c1 d1'), ...marks('weak', 'e8')],
      },
      {
        kind: 'puzzle',
        fen: CASTLE_INTO_IT,
        text: l('White to move. Get your king out of the center and connect the rooks.', 'Juegan blancas. Saca tu rey del centro y conecta las torres.'),
        moves: uci(CASTLE_INTO_IT, 'O-O-O'),
        why: l(
          'O-O-O! is safe because Black’s pawn storm has no pieces behind it. The king leaves the center, the rook lands on d1 and Black’s own king becomes the more vulnerable one. Be2 is natural, but it leaves White’s king exactly where a central explosion can hit it.',
          '¡O-O-O! es segura porque el avance de peones negro no tiene piezas detrás. El rey sale del centro, la torre llega a d1 y el rey negro se convierte en el más vulnerable. Ae2 es natural, pero deja al rey blanco exactamente donde una explosión central puede golpearlo.',
        ),
        arrows: [...arrows('key', 'e1c1 a1d1'), ...arrows('threat', 'd3d8')],
        marks: [...marks('key', 'c1 d1'), ...marks('weak', 'e8')],
      },
      {
        kind: 'concept',
        fen: PIN_THE_KING,
        text: l(
          'An uncastled king is not weak by itself. It becomes a target when the center can open or a key defender can be pinned. Here the e-file and the bishop on e7 matter: if Black castles carelessly, the bishop can be left undefended.',
          'Un rey no enrocado no es débil por sí mismo. Se convierte en objetivo cuando el centro puede abrirse o un defensor clave puede quedar clavado. Aquí importan la columna e y el alfil e7: si las negras enrocan sin cuidado, el alfil puede quedar indefenso.',
        ),
        arrows: arrows('route', 'd1e2 e2e7 e1e7'),
        marks: [...marks('weak', 'e7 e8'), ...marks('key', 'e2')],
      },
      {
        kind: 'puzzle',
        fen: PIN_THE_KING,
        text: l('White to move. Use the e-file to make Black’s king evacuation awkward.', 'Juegan blancas. Usa la columna e para hacer incómoda la evacuación del rey negro.'),
        moves: uci(PIN_THE_KING, 'Qe2'),
        why: l(
          'Qe2! lines up with the bishop on e7. If Black simply castles, the king stops defending the bishop and White can take it. Developing with Bf4 is tempting but lets Black solve every problem with …O-O. The pin buys time and keeps the central king relevant.',
          '¡De2! se alinea con el alfil e7. Si las negras simplemente enrocan, el rey deja de defender al alfil y las blancas pueden tomarlo. Desarrollar con Af4 es tentador, pero permite resolver todos los problemas con …O-O. La clavada gana tiempo y mantiene relevante al rey central.',
        ),
        arrows: [...arrows('key', 'd1e2'), ...arrows('threat', 'e2e7 e1e7')],
        marks: [...marks('key', 'e2'), ...marks('weak', 'e7 e8')],
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_KING_ATTACK,
        text: l('White to move. Black’s king is uncastled and the a5-knight is exposed. Make the position move fast.', 'Juegan blancas. El rey negro no está enrocado y el caballo a5 está expuesto. Haz que la posición se mueva rápido.'),
        moves: uci(CENTRAL_KING_ATTACK, 'b4'),
        why: l(
          'b4! attacks the a5-knight and prepares a4, tearing open the queenside before Black can play …Ne7 and …O-O. Nb3 is also strong, but b4 is the most forcing version. A quiet move like Re2 gives Black the two tempi needed to evacuate the king.',
          '¡b4! ataca el caballo a5 y prepara a4, abriendo el flanco de dama antes de que las negras jueguen …Ce7 y …O-O. Cb3 también es fuerte, pero b4 es la versión más forzada. Una jugada tranquila como Te2 regala a las negras los dos tiempos necesarios para evacuar al rey.',
        ),
        arrows: [...arrows('key', 'b2b4'), ...arrows('threat', 'a2a4')],
        marks: [...marks('key', 'b4 a4'), ...marks('weak', 'e8 b5')],
      },
      {
        kind: 'puzzle',
        fen: CENTRAL_TACTIC,
        text: l('White to move. Black’s king is central and its pieces are loose. Strike before …O-O.', 'Juegan blancas. El rey negro está central y sus piezas están sueltas. Golpea antes de …O-O.'),
        moves: uci(CENTRAL_TACTIC, 'Nc6'),
        why: l(
          'Nc6! hits e7 and exploits the king’s inability to castle safely. If …bxc6, White has Qd8+! Bxd8 Rxd8+ with a decisive central invasion. A retreat such as Nf3 preserves the piece but hands Black the tempo needed for …O-O.',
          '¡Cc6! golpea e7 y explota que el rey no puede enrocar con seguridad. Si …bxc6, las blancas tienen ¡Dd8+! Axd8 Txd8+ con invasión central decisiva. Una retirada como Cf3 conserva la pieza, pero entrega a las negras el tiempo necesario para …O-O.',
        ),
        arrows: [...arrows('key', 'd4c6'), ...arrows('threat', 'c6e7 d3d8 d1d8')],
        marks: [...marks('key', 'c6'), ...marks('weak', 'e7 e8')],
      },
      {
        kind: 'quiz',
        fen: CENTRAL_TACTIC,
        text: l('When does a central king become a real target?', '¿Cuándo se convierte un rey central en un objetivo real?'),
        options: [
          l('When central lines and active pieces can reach it before it escapes', 'Cuando líneas centrales y piezas activas pueden alcanzarlo antes de que escape'),
          l('Whenever the king stands in the center, even if every line is closed', 'Siempre que el rey esté en el centro, aunque todas las líneas estén cerradas'),
          l('Only when you already have a forced mate; otherwise ignore the king', 'Solo cuando ya hay mate forzado; si no, ignora al rey'),
        ],
        answer: 0,
        why: l(
          'A central king is a dynamic imbalance. It matters when open files, loose defenders or a development lead can create concrete threats before castling solves them.',
          'Un rey central es un desequilibrio dinámico. Importa cuando columnas abiertas, defensores sueltos o una ventaja de desarrollo pueden crear amenazas concretas antes de que el enroque las resuelva.',
        ),
        arrows: arrows('threat', 'd1d8 e4c6'),
        marks: marks('weak', 'e8 e7'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-statics',
    category: 'strategy',
    title: l('Statics against dynamics', 'Estática contra dinámica'),
    intro: l(
      'Static advantages — structure, weak squares, superior minor pieces — tend to last. Dynamic advantages — development, activity, attacking chances — evaporate. The strategic battle is often a fight over whose clock runs faster.',
      'Las ventajas estáticas —estructura, casillas débiles, mejores piezas menores— suelen durar. Las dinámicas —desarrollo, actividad, ataque— se evaporan. La batalla estratégica suele ser una lucha por ver qué reloj corre más rápido.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: STATIC_CLAMP,
        text: l(
          'First identify who owns each kind of advantage. Black has lasting pressure against c4; White has temporary central and kingside energy. The static side wants to slow the game. The dynamic side wants to speed it up.',
          'Primero identifica quién posee cada tipo de ventaja. Las negras tienen presión duradera contra c4; las blancas tienen energía temporal en el centro y el flanco de rey. El bando estático quiere frenar el juego. El dinámico quiere acelerarlo.',
        ),
        arrows: arrows('route', 'a5c4 a6c4 f4f5'),
        marks: [...marks('weak', 'c4'), ...marks('key', 'f5')],
      },
      {
        kind: 'puzzle',
        fen: STATIC_CLAMP,
        text: l('Black to move. White threatens f5 and a kingside explosion. Protect your long-term pressure by stopping the dynamic plan.', 'Juegan negras. Las blancas amenazan f5 y una explosión en el flanco de rey. Protege tu presión a largo plazo deteniendo el plan dinámico.'),
        moves: uci(STATIC_CLAMP, 'f5'),
        why: l(
          '…f5! freezes White’s f-pawn, blocks the e3-bishop and denies e4 to White’s minor pieces. The static target on c4 will still be there tomorrow. …Qa4 is tempting because it attacks c4 at once, but f5 unleashes White’s rooks, bishop and knight exactly when they come alive.',
          '¡…f5! congela el peón f blanco, bloquea el alfil e3 y niega e4 a las piezas menores blancas. El objetivo estático c4 seguirá ahí mañana. …Da4 es tentador porque ataca c4 de inmediato, pero f5 desata torres, alfil y caballo blancos justo cuando cobran vida.',
        ),
        arrows: [...arrows('key', 'f7f5'), ...arrows('threat', 'f4f5')],
        marks: [...marks('key', 'f5'), ...marks('weak', 'c4 e4')],
      },
      {
        kind: 'concept',
        fen: SELL_THE_PAWN,
        text: l(
          'When a structural weakness is doomed, do not donate it. Sell it. White’s c4-pawn cannot be defended, so it advances and buys space, time and central energy in exchange for structural scars. Dynamic compensation is a decision, not an accident.',
          'Cuando una debilidad estructural está condenada, no la regales. Véndela. El peón c4 no puede defenderse, así que avanza y compra espacio, tiempo y energía central a cambio de cicatrices estructurales. La compensación dinámica es una decisión, no un accidente.',
        ),
        arrows: arrows('route', 'c4c5 c5b6 e4e5'),
        marks: [...marks('weak', 'c4 c3'), ...marks('key', 'c5')],
      },
      {
        kind: 'puzzle',
        fen: SELL_THE_PAWN,
        text: l('White to move. The c4-pawn is attacked by both black minor pieces. Get the best possible price for it.', 'Juegan blancas. El peón c4 está atacado por ambas piezas menores negras. Obtén el mejor precio posible por él.'),
        moves: uci(SELL_THE_PAWN, 'c5'),
        why: l(
          'c5! accepts doubled or isolated c-pawns only because the move gains space and gives the center dynamic possibilities. Qa4 is the passive defense that fails: the pawn falls anyway and White has spent a tempo achieving nothing. If a weakness must die, make the opponent pay for the funeral.',
          '¡c5! acepta peones c doblados o aislados solo porque gana espacio y da posibilidades dinámicas al centro. Da4 es la defensa pasiva que fracasa: el peón cae igualmente y las blancas han gastado un tiempo sin lograr nada. Si una debilidad debe morir, haz que el rival pague el funeral.',
        ),
        arrows: [...arrows('key', 'c4c5'), ...arrows('threat', 'c5b6')],
        marks: [...marks('key', 'c5'), ...marks('weak', 'c3 c4')],
      },
      {
        kind: 'puzzle',
        fen: BACKWARD_TO_DYNAMIC,
        text: l('Black to move. White wants a slow technical grind against the backward c6-pawn — but White’s king is still central.', 'Juegan negras. Las blancas quieren un desgaste técnico lento contra el peón retrasado c6, pero su rey sigue central.'),
        moves: uci(BACKWARD_TO_DYNAMIC, 'c5'),
        why: l(
          '…c5! turns the backward pawn into a dynamic trooper and hits d4 before White can pile up slowly. …Be7 is the static solution: solid, but it accepts the long-term weakness while White organizes Rc1 and pressure. Here the central king demands speed.',
          '¡…c5! convierte el peón retrasado en un soldado dinámico y golpea d4 antes de que las blancas acumulen piezas con calma. …Ae7 es la solución estática: sólida, pero acepta la debilidad a largo plazo mientras las blancas organizan Tc1 y presión. Aquí el rey central exige velocidad.',
        ),
        arrows: [...arrows('key', 'c6c5'), ...arrows('threat', 'c5d4')],
        marks: [...marks('key', 'c5'), ...marks('weak', 'c6 d4 e1')],
      },
      {
        kind: 'puzzle',
        fen: SACRIFICE_FOR_TEMPO,
        text: l('Black to move. White wants h5, a fixed target on h6 and a slow technical grind. Choose the dynamic solution.', 'Juegan negras. Las blancas quieren h5, un objetivo fijo en h6 y un desgaste técnico lento. Elige la solución dinámica.'),
        moves: uci(SACRIFICE_FOR_TEMPO, 'h5'),
        why: l(
          '…h5! stops h4-h5, controls g4 and prepares …c5. White can spend time winning the pawn with Nf4xh5, but then Black’s central break and active pieces take over. …h6 is the static answer and fails to h5, when the pawn becomes exactly the target White wanted.',
          '¡…h5! detiene h4-h5, controla g4 y prepara …c5. Las blancas pueden gastar tiempo ganando el peón con Cf4xh5, pero entonces la ruptura central y las piezas activas negras toman el mando. …h6 es la respuesta estática y fracasa ante h5, cuando el peón se convierte exactamente en el objetivo buscado.',
        ),
        arrows: [...arrows('key', 'h7h5'), ...arrows('route', 'c6c5 h8g8 g2f4')],
        marks: [...marks('key', 'h5 c5'), ...marks('weak', 'h6')],
      },
      {
        kind: 'quiz',
        fen: STATIC_CLAMP,
        text: l('What is the core difference between static and dynamic advantages?', '¿Cuál es la diferencia esencial entre ventajas estáticas y dinámicas?'),
        options: [
          l('Static advantages last; dynamic advantages must be converted before they evaporate', 'Las estáticas duran; las dinámicas deben convertirse antes de evaporarse'),
          l('Static advantages always win because weaknesses matter more than activity', 'Las estáticas siempre ganan porque las debilidades importan más que la actividad'),
          l('Dynamic advantages always win because initiative matters more than structure', 'Las dinámicas siempre ganan porque la iniciativa importa más que la estructura'),
        ],
        answer: 0,
        why: l(
          'Neither family is morally better. Static advantages give you time but may never become active; dynamic advantages demand immediate use. Strong players ask which kind they own before choosing a plan.',
          'Ninguna familia es moralmente mejor. Las ventajas estáticas dan tiempo, pero pueden no activarse nunca; las dinámicas exigen uso inmediato. Los jugadores fuertes preguntan cuál poseen antes de elegir un plan.',
        ),
        arrows: arrows('route', 'f7f5 f4f5'),
        marks: marks('key', 'f5'),
      },
    ],
  },
  {
    id: 'middlegame-imbalances-targets',
    category: 'strategy',
    title: l('Targets and prophylaxis', 'Objetivos y profilaxis'),
    intro: l(
      'Every imbalance ends in a question: what will I attack, and what does my opponent want? Strong plans name a target you can actually reach and first switch off the opponent’s best counterplay.',
      'Todo desequilibrio termina en una pregunta: ¿qué voy a atacar y qué quiere mi rival? Los planes fuertes nombran un objetivo que de verdad se puede alcanzar y primero apagan el mejor contrajuego rival.',
    ),
    steps: [
      {
        kind: 'concept',
        fen: MAKE_A_TARGET,
        text: l(
          'A plus that offers no play is only a promise. White’s healthy kingside majority will not move for a long time, while Black’s bishops wait for …f5. Silman’s advice: change the structure so that Black gets a target White can reach today.',
          'Una ventaja que no da juego es solo una promesa. La sana mayoría blanca no se moverá en mucho tiempo, mientras los alfiles negros esperan …f5. El consejo de Silman: cambia la estructura para que las negras tengan un objetivo alcanzable hoy.',
        ),
        arrows: arrows('route', 'f1d1 a3d6'),
        marks: [...marks('key', 'd6'), ...marks('weak', 'c7')],
      },
      {
        kind: 'puzzle',
        fen: MAKE_A_TARGET,
        text: l('White to move. Prepare the exchange that gives Black a pawn on d6 to defend.', 'Juegan blancas. Prepara el cambio que deja a las negras un peón en d6 que defender.'),
        moves: uci(MAKE_A_TARGET, 'Rd1'),
        why: l(
          'Rd1! prepares Bxd6: after …cxd6 Black’s pawns are undoubled, but d6 is a backward target on an open file and c4 will add space. White gives up the abstract majority for a concrete plan. Nc3 develops normally and leaves Black free to play …f5.',
          '¡Td1! prepara Axd6: tras …cxd6 los peones negros quedan sin doblar, pero d6 es un objetivo retrasado en columna abierta y c4 añadirá espacio. Las blancas renuncian a la mayoría abstracta por un plan concreto. Cc3 desarrolla con normalidad y deja libre …f5.',
        ),
        arrows: [...arrows('key', 'f1d1'), ...arrows('route', 'a3d6 c2c4')],
        marks: [...marks('weak', 'd6'), ...marks('key', 'c4')],
      },
      {
        kind: 'concept',
        fen: STOP_THE_BREAK,
        text: l(
          'Prophylaxis starts by asking what the opponent wants. Black dreams of …d5, which would turn the backward d6-pawn into a mobile center. If White first stops that break, d6 stays a static weakness for the rest of the game.',
          'La profilaxis empieza preguntando qué quiere el rival. Las negras sueñan con …d5, que convertiría el peón retrasado d6 en un centro móvil. Si las blancas detienen primero esa ruptura, d6 sigue siendo una debilidad estática para toda la partida.',
        ),
        arrows: [...arrows('threat', 'd6d5'), ...arrows('route', 'a4a2 a2d2')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'd6')],
      },
      {
        kind: 'puzzle',
        fen: STOP_THE_BREAK,
        text: l('White to move. Stop …d5 and start hitting d6 with one move.', 'Juegan blancas. Detén …d5 y empieza a atacar d6 con una sola jugada.'),
        moves: uci(STOP_THE_BREAK, 'Ra2'),
        why: l(
          'Ra2! heads for d2: the rook controls the d-file against …d5 and joins the pressure on d6. Leko followed with Re1-d1 and Qa3. Qa1 attacks a5 at once, but it takes pressure off the center and Black frees himself with …d5.',
          '¡Ta2! se dirige a d2: la torre controla la columna d contra …d5 y se suma a la presión sobre d6. Leko siguió con Te1-d1 y Da3. Da1 ataca a5 enseguida, pero quita presión al centro y las negras se liberan con …d5.',
        ),
        arrows: [...arrows('key', 'a4a2'), ...arrows('route', 'a2d2'), ...arrows('threat', 'd6d5')],
        marks: [...marks('key', 'd5'), ...marks('weak', 'd6')],
      },
      {
        kind: 'puzzle',
        fen: IQP_TRADE,
        text: l('White to move. Black has an isolated d-pawn. Trade one of the pieces that keeps it active.', 'Juegan blancas. Las negras tienen un peón d aislado. Cambia una de las piezas que lo mantienen activo.'),
        moves: uci(IQP_TRADE, 'Nh4'),
        why: l(
          'Nh4! forces the exchange of light-squared bishops. Against an isolated pawn, every minor-piece trade removes some of its owner’s activity and leaves the pawn looking more like a pure weakness. Rc1 is useful, but it lets Black keep the active h5-bishop.',
          '¡Ch4! fuerza el cambio de alfiles de casillas claras. Contra un peón aislado, cada cambio de piezas menores quita actividad a su dueño y deja el peón más cerca de ser una debilidad pura. Tc1 es útil, pero permite conservar el activo alfil h5.',
        ),
        arrows: [...arrows('key', 'f3h4'), ...arrows('threat', 'h4h5')],
        marks: [...marks('weak', 'd5'), ...marks('key', 'd4')],
      },
      {
        kind: 'puzzle',
        fen: IQP_REROUTE,
        text: l('White to move. The isolated d5-pawn is the target, but the c2-bishop does not hit it yet. Bring another piece.', 'Juegan blancas. El peón aislado d5 es el objetivo, pero el alfil de c2 aún no lo ataca. Trae otra pieza.'),
        moves: uci(IQP_REROUTE, 'Bb1'),
        why: l(
          'Bb1! starts the route a3 and Ba2, where the bishop joins the attack on d5. Bb3 runs into …Nxb3, and b4 loosens the c-file after …Na6. A quiet retreat can be the most aggressive move when it brings a piece to the target.',
          '¡Ab1! inicia la ruta a3 y Aa2, donde el alfil se une al ataque contra d5. Ab3 choca con …Cxb3, y b4 debilita la columna c tras …Ca6. Una retirada tranquila puede ser la jugada más agresiva cuando lleva una pieza al objetivo.',
        ),
        arrows: [...arrows('key', 'c2b1'), ...arrows('route', 'b1a2 a2d5')],
        marks: [...marks('weak', 'd5'), ...marks('key', 'a2')],
      },
      {
        kind: 'quiz',
        fen: STOP_THE_BREAK,
        text: l('What makes a plan strong?', '¿Qué hace fuerte a un plan?'),
        options: [
          l('It aims at a reachable target and first stops the opponent’s best idea', 'Apunta a un objetivo alcanzable y primero frena la mejor idea rival'),
          l('It keeps every favorable imbalance, even when none of them gives play', 'Conserva cada desequilibrio favorable, aunque ninguno dé juego'),
          l('It attacks wherever the most pieces can be moved quickly', 'Ataca allí donde más piezas puedan moverse rápido'),
        ],
        answer: 0,
        why: l(
          'The imbalances tell you where to look; a target tells you what to do. Prophylaxis keeps that target fixed by removing the opponent’s freeing break before you pile up.',
          'Los desequilibrios te dicen dónde mirar; un objetivo te dice qué hacer. La profilaxis mantiene fijo ese objetivo al quitar la ruptura liberadora rival antes de acumular piezas.',
        ),
        arrows: arrows('route', 'a2d2 d1d2'),
        marks: [...marks('key', 'd5'), ...marks('weak', 'd6')],
      },
    ],
  },
]
