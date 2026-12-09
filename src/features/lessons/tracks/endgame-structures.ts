import type { Lesson } from '../lessonData'
import { after, arrows, l, lastMoveOf, marks, uci } from '../systems/build'

// Endgames from your openings' structures: the queenless middlegames and endings that the
// pawn structures of the app's opening systems lead to. Positions come from classical games
// (Botvinnik–Tal 1961, Geller–Boleslavsky 1950, Alekhine–Tartakower, Bertok–Geller, Geller–Mecking,
// Botvinnik–Smyslov 1954, two Benko endings of Shereshevsky, Bannik–Averbakh); every solver move
// is checked with Stockfish and all teaching text is original.

const GAMES = {
  botvinnikTal:
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 dxe5 dxe5 Qxd8 Rxd8 Nd5 Nxd5 cxd5 c6 Bc4 b5 Bb3 Bb7 O-O-O c5 Bc2 Nd7 Ne2 Bf8 Nc3 a6 b3 Rac8 Bd3 Nb6 Be2 Rd6 Kb2 f5 Rc1 Rf6 a4 bxa4 bxa4 a5 Kc2 c4 Rb1 Bb4 Na2 Bc5 Bxc5 Rxc5 Nc3 Bc8 Rb2 Bd7 Rhb1 Bxa4+ Nxa4 Nxa4 Rb8+ Kg7 R1b7+ Rf7 d6 Rxb7 Rxb7+ Kf6 Rxh7 Rc8 d7 Rd8 Bxc4 Nc5 Rf7+ Kg5 Bb5 fxe4 fxe4',
  gellerBoleslavsky:
    'c4 Nf6 Nc3 g6 e4 d6 d4 Bg7 f3 O-O Be3 e5 Nge2 Nbd7 Qd2 c6 O-O-O Qa5 Kb1 a6 Nc1 Re8 Nb3 Qc7 dxe5 dxe5 c5 Nf8 Qd6 Ne6 Bc4 Bf8 Qxc7 Nxc7 Na5 Rb8 Na4 Be6 Bxe6 Nxe6 Nc4 Nc7 Nab6 Ne6 b4 Nf4 Rd2 Rbd8 Rhd1 Rxd2 Rxd2 Bg7 Na5 Rb8 Bxf4 exf4 Nd7 Rd8 Nxf6+ Bxf6 Rxd8+ Bxd8 Nxb7 Bc7 Kc2 Kf8 Nd6 Ke7 Nc4',
  alekhineTartakower:
    'd4 c5 d5 d6 e4 e5 Nc3 Be7 Bd3 Bg5 Nf3 Bxc1 Qxc1 Nh6 h3 f5 Qg5 O-O Qxd8 Rxd8 Ng5 g6 f4 exf4 O-O Na6 Rxf4',
  bertokGeller:
    'd4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 Nge2 O-O Ng3 Ne8 h4 g6 Bd3 a6 h5 Bg5 Bd2 Qf6 Qc1 Bxd2+ Qxd2 Qf4 Nge2 Qxd2+ Kxd2 Ng7 Ng3 Nd7 a3 Nf6 hxg6 fxg6 b4 Nd7 f3 Rb8 Rab1 Ne8 Rb2 Nc7 Rhb1 Ra8 Nge2 cxb4 axb4 a5 bxa5 Rxa5 Nc1 Kf7 Bc2 Nc5 Nb3 Nxb3+ Rxb3 Ke7 Rb6 Na6 Nb5 Rd8 g4 Ra4 g5 Rf8 Nc3 Ra3 Rh1 Rf7 Nb5 Ra2 Nxd6',
  gellerMecking:
    'Nf3 Nf6 c4 g6 g3 Bg7 Bg2 O-O O-O d6 d4 Nbd7 Nc3 e5 e4 c6 h3 Qa5 Re1 Re8 d5 cxd5 cxd5 b5 Bf1 b4 Na4 Ba6 Bxa6 Qxa6 b3 Nb6 Nxb6 Qxb6 Be3 Qa6 Nd2 Rec8 Qb1 Rc7 Nc4 Qc8 Kg2 Ne8 Bd2 Rb8 Qd3 f5 f3 Rf7 a3 bxa3 Rxa3 Qd8 Rea1 fxe4 fxe4 Qf6 Qe2 Nc7 Rf1 Qxf1+ Qxf1 Rxf1 Kxf1 Nb5 Ra6 Bf8 b4 Kf7 Na3 Nxa3 Rxa7+ Be7 Rxa3',
  botvinnikSmyslov:
    'd4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 e3 Nbd7 Nge2 e5 b3 Re8 Ba3 Rb8 O-O a6 dxe5 Nxe5 c5 dxc5 Bxc5 b6 Qxd8 Rxd8 Bd4 Re8 e4 Bb7 f4 Neg4 h3 c5 Bxf6 Nxf6 e5 Bxg2 Kxg2 Nd7 Rad1 Nf8 Rd6 Ne6 Ne4 Red8 Rfd1 Kf8 Rxd8+ Rxd8 Rxd8+ Nxd8 N2c3',
  podgayetsShereshevsky:
    'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 g6 Nf3 d6 e4 Bxf1 Kxf1 Nbd7 g3 Bg7 Kg2 O-O Qe2 Qc7 h3 Qb7 Rd1 Rfb8 Rb1 Ne8 Bd2 Nc7 a3 Qa6 Qxa6 Rxa6 Rdc1 Kf8',
  kuindzhiShereshevsky:
    'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 g6 f4 Bg7 Nf3 O-O e4 Bxf1 Rxf1 d6 Kf2 Qb6 Kg1 Na6 Qe2 Nc7 Kh1 Qa6 Qe1 Rfb8 Rb1 Nb5 Bd2 Nxc3 Bxc3 Qxa2 Nd2 Nd7 Bxg7 Kxg7 Qe3 Qa4 h3 Qd4 Qxd4 cxd4 Rf3 Rb4 Rb3 Rab8 Rxb4 Rxb4 b3 f5 exf5 gxf5 Ra1 Nf6',
  bannikAverbakh:
    'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 Qc7 cxd5 exd5 a4 Re8 Ba3 c4 Bc2 Ne4 Qe1 Qa5 Bxe4 Rxe4 Nd2 Re8 f3 Qa6 Bb2 b5 axb5 Qxb5 Ba3 Na5 Qe2 Bd7 Rfb1 Nb3 Nxb3 cxb3 Qxb5 Bxb5 Rxb3 Bc4 Rb7 Rxe3',
  vidmarRubinstein:
    'd4 d5 e3 Nf6 Nf3 c5 c4 e6 Nc3 a6 dxc5 Bxc5 a3 dxc4 Qxd8+ Kxd8 Bxc4 b5 Be2 Bb7 b4 Bd6 O-O Nbd7 Bb2 Ke7 Rfd1 Rhd8 Rd2 Nb6 Rad1 Rd7 Kf1 Rad8 h3 h6 Rd4 Rc8 R4d2 Bxf3 gxf3 Be5 Na4 Rxd2 Rxd2 Bxb2 Nxb2 Rc1+ Rd1 Rc2 Nd3 Ra2 Ne5',
  reshevskyKalme:
    'c4 Nf6 d4 g6 g3 Bg7 Bg2 O-O Nf3 c5 O-O d6 Nc3 Nc6 dxc5 dxc5 Be3 Qa5 Nd5 Bf5 Bd2 Qd8 Nh4 Bd7 Bc3 Ng4 Bxg7 Kxg7 h3 Nh6 Qd3 e6 Nc3 Qe7 Rfd1 Rfd8',
  botvinnikTal11:
    'd4 Nf6 c4 c6 Nc3 d5 cxd5 cxd5 Nf3 Nc6 Bf4 Bf5 e3 e6 Bb5 Bb4 Ne5 Qa5 Bxc6+ bxc6 O-O Bxc3 bxc3 Qxc3 Qc1 Qxc1 Rfxc1 O-O f3 h6 Nxc6 Rfe8 a4 Nd7 Bd6 Nb6 Bc5 Bd3 Nxa7 Rxa7 Bxb6 Ra6 a5 Bc4 Ra3 f6 e4 Kf7 Kf2 Raa8 Ke3 Reb8 Rac3 Rc8 g4 Rab8 h4 Rc6 h5 Rbc8',
  ivkovSmyslovSlav:
    'd4 d5 c4 c6 Nf3 Nf6 cxd5 cxd5 Nc3 Nc6 Bf4 e6 e3 Bd6 Bxd6 Qxd6 Bd3 O-O O-O Bd7 Rc1 Rac8 a3 a6 Bb1 Na5 Ne5 Nc4 Nxc4 Rxc4 e4 Qf4 g3 Qg4 f3 Qh5 e5 Ne8 Bd3 Rc8 f4 Qxd1 Rfxd1 Nc7 Kf2 f6 Ke3 fxe5 dxe5 Bb5 Bc2 Bc4 b3 Bb5 a4 Be8 Bd3 Bh5 Rg1 Rfd8 Kd4 Bg4 Rc2 Ne8 Rgc1 g6 a5 Kf7 Na4 Rxc2 Rxc2 Bf5 Nb6 Bxd3 Kxd3 g5 fxg5 Kg6 h4 Kf5 Kd4 Kg4 Rc8 Rxc8 Nxc8 Ng7 Nd6 Nf5+',
  rubinsteinSchlechter:
    'd4 d5 Nf3 Nf6 c4 e6 Nc3 c5 cxd5 Nxd5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Qa5 Rb1 Bxd2+ Qxd2 Qxd2+ Kxd2 O-O Bb5 a6 Bd3 Rd8 Rhc1 b5 Rc7 Nd7 Ke3 Nf6 Ne5 Bd7',
  taimanovUhlmann:
    'd4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Bh4 c5 cxd5 Nxc3 bxc3 Qxd5 e3 cxd4 Qxd4 Qxd4 cxd4 Nc6 Bb5 Bd7 Nf3 Bg7 O-O e6 Rab1 O-O Nd2 f5 Nb3 b6 Rfc1 Rac8 Ba6 Rce8 Bb7 Nd8 Rc7 Rf7 Ba6 Ba4 Rbc1 Bf8 R1c4 Rxc7 Rxc7 Nc6 Bc4 Bg7 Rc8 Rxc8 Bxe6+ Kf8 Bxc8 Nb4 Nc1 Kf7 Bg3 Bf8 Bb7 Ke6 Bb8 Kd7 Bf3 Bb5 Bd1 a5 a4 Bc4',
  gellerLarsenMaroczy:
    'Nf3 c5 c4 g6 d4 cxd4 Nxd4 Bg7 e4 Nc6 Be3 d6 Be2 Nh6 O-O O-O Qd2 Ng4 Bxg4 Bxg4 Nc3 Qa5 Rac1 Rfc8 b3 a6 Rc2 b5',
  karpovGheorghiu:
    'c4 c5 Nf3 Nf6 Nc3 e6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 b3 O-O Rd1 Nbd7 Bb2 a6 Qe3 Qb8 Nd4 Bxg2 Kxg2 Qb7+',
  larsenGheorghiuHedgehog:
    'd4 Nf6 Nf3 e6 g3 b6 Bg2 Bb7 O-O c5 c4 cxd4 Qxd4 d6 Nc3 a6 Rd1 Nbd7 Ng5 Bxg2 Kxg2 Qc7 Nge4 Nxe4 Nxe4 Ne5 b3 Rd8 Be3 b5',
  pflegerKarpov:
    'c4 Nf6 Nc3 e6 Nf3 c5 g3 b6 Bg2 Bb7 O-O a6 b3 d6 Bb2 Be7 d4 cxd4 Nxd4 Bxg2 Kxg2 O-O Qd3 Qc7 Qf3 Ra7 Rfd1 Rc8 Rac1 Qb7 Qxb7 Rxb7 f3 Nc6 Ba3 Na7 Nc2 d5 Bxe7 Rxe7 Ne3 Rec7 Na4 Rc6 Rb1 dxc4 bxc4',
  najdorfFischerIsolani:
    'd4 Nf6 c4 e6 Nf3 d5 Nc3 c5 cxd5 Nxd5 e3 Nc6 Bc4 cxd4 exd4 Be7 O-O a6 Re1 O-O a3 b5 Bd3 Bb7 Nxd5 Qxd5 Be4 Qd7 Bf4 Rfd8 Qc2 g6 Rad1 Rac8 Qe2 Bf6 Ne5 Bxe5 dxe5 Nd4 Qe3 Bxe4 Qxe4',
  liptayPortisch:
    'd4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 c5 O-O Be7 Nc3 cxd4 exd4 d5 cxd5 Nxd5 Bb5+ Bc6 Bxc6+ Nxc6 Qa4 Qd7 Bd2 O-O Rac1 Rac8 a3 Bf6 Ne4 Ne5 Qxd7 Nxd7 Nc3 Nxc3 Bxc3 Rc7 Bd2 Rfc8 Rxc7 Rxc7 Rc1 Rxc1+ Bxc1 Kf8 Kf1 Ke7 Bf4 b5 Ke2 Nb6 Kd3 Kd7 Ke4 Nc4 Bc1 Nd6+ Kd3 Kc6 Ne1 a5 Nc2 a4 Nb4+ Kd7 g3 Nc4 f4 Be7 Nc2 Kc6 Ne3',
  flohrVidmar:
    'c4 e6 Nc3 d5 d4 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Qc2 c5 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Bd3 g6 dxc5 Nxc5 O-O Bg4 Nd4 Rac8 Qd2 a6 Bc2 Qg5 f3 Bd7 Rfe1 Rfd8 Rad1 Qf6 Bb3 Ba4 Bxa4 Nxa4 Rc1 Nc5 Red1 Qb6 Ne2 Nd7 Qd4 Qxd4 Nxd4 Ne5 b3 Kf8 Kf1 Rxc1 Rxc1 Nc6 Nxc6 Rc8 Rc5 bxc6 Ke2 Ke7 Kd3 Kd6',
  petrosianBeliavsky:
    'c4 c5 b3 Nc6 Bb2 Nf6 e3 e6 Nf3 d5 cxd5 exd5 Be2 a6 d4 cxd4 Nxd4 Bb4+ Bc3 Bd6 Nd2 O-O O-O Bc7 Nxc6 bxc6 Qc2 Re8 Bd4 Qd6 g3 Bg4 Bxg4 Nxg4 Nf3 Qh6 Qf5 Qe6 Qxe6 Rxe6 Rac1 f6 Rc2 Ne5 Bxe5 Bxe5',
  kotovBarcza:
    'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 d5 Nf3 O-O Bb2 Qa5 Nd2 cxd4 cxd4 Nbd7 Qb3 Ne4 Qb4 Qxb4 axb4 Nxd2 Kxd2 dxc4 Bxc4 Nb6 Bd3 Bd7 b5 Rfc8 Rhc1 Rxc1 Bxc1 Nd5 Ba3 Nc7 Rb1 f6 Bd6 Ne8 Bg3 Kf7 Ra1 Ke7 Kc3 Nd6',
  alekhineFine:
    'd4 d5 c4 dxc4 Nf3 Nf6 Qa4+ Qd7 Qxc4 Qc6 Na3 Qxc4 Nxc4 e6 a3 c5 Bf4 Nc6 dxc5 Bxc5 b4 Be7 b5 Nb8 Nd6+ Bxd6 Bxd6 Ne4 Bc7 Nd7 Nd4 Nb6 f3 Nd5 Ba5 Nef6 Nc2 Bd7 e4 Rc8 Kd2 Nb6 Ne3 O-O a4 Rfd8 Bd3 e5 Rhc1 Be6 Rxc8 Rxc8 Bb4 Ne8 a5 Nd7 Nd5 Bxd5',
  gellerMilic:
    'c4 e6 g3 d5 Bg2 Nf6 Nf3 Be7 O-O O-O d4 Nbd7 Qc2 dxc4 Qxc4 c5 Rd1 Qb6 Nc3 Qb4 Qd3 cxd4 Qxd4 Qxd4 Nxd4 Nc5 Bf4 Ne8 Rac1 g5 Be3 Na6',
}

/** the position after `ply` half-moves of a game, and the move that led there */
function at(game: string, ply: number): { fen: string; before: [string, string] | null } {
  const line = game.split(' ').slice(0, ply).join(' ')
  return { fen: after(line), before: lastMoveOf(line) }
}

// ── King's Indian: the dxe5 queen trade ───────────────────────────────────────────────────
const BT_ND5 = at(GAMES.botvinnikTal, 17)
const BT_A4 = at(GAMES.botvinnikTal, 42)
const BT_D6 = at(GAMES.botvinnikTal, 66)
const GB_TRADE = at(GAMES.gellerBoleslavsky, 32)
const GB_CLAMP = at(GAMES.gellerBoleslavsky, 34)
const GB_B4 = at(GAMES.gellerBoleslavsky, 44)
const GB_BXF4 = at(GAMES.gellerBoleslavsky, 54)

// ── the d5 wedge (Benoni, Czech Benoni, King's Indian with d5) ─────────────────────────────
const BG_WEDGE = at(GAMES.bertokGeller, 29)
const BG_NB5 = at(GAMES.bertokGeller, 62)
const BG_RH1 = at(GAMES.bertokGeller, 70)
const AT_F4 = at(GAMES.alekhineTartakower, 22)
const GM_TARGETS = at(GAMES.gellerMecking, 67)
const GM_NXB6 = at(GAMES.gellerMecking, 32)
const GM_NA3 = at(GAMES.gellerMecking, 70)

// ── the conceded centre ───────────────────────────────────────────────────────────────────
const BS_CENTRE = at(GAMES.botvinnikSmyslov, 31)
const BS_FILE = at(GAMES.botvinnikSmyslov, 42)
const BS_F4 = at(GAMES.botvinnikSmyslov, 32)
const BS_H3 = at(GAMES.botvinnikSmyslov, 34)
const BS_E5 = at(GAMES.botvinnikSmyslov, 38)
const BS_RFD1 = at(GAMES.botvinnikSmyslov, 48)
const BS_TRADE = at(GAMES.botvinnikSmyslov, 50)

// ── the Benko ending ──────────────────────────────────────────────────────────────────────
const PS_FILES = at(GAMES.podgayetsShereshevsky, 36)
const PS_RFB8 = at(GAMES.podgayetsShereshevsky, 27)
const PS_QA6 = at(GAMES.podgayetsShereshevsky, 33)
const KS_NXC3 = at(GAMES.kuindzhiShereshevsky, 33)
const KS_QD4 = at(GAMES.kuindzhiShereshevsky, 43)
const KS_F5 = at(GAMES.kuindzhiShereshevsky, 53)

// ── Nimzo-Indian: the light squares ───────────────────────────────────────────────────────
const BA_LIGHT = at(GAMES.bannikAverbakh, 30)
const BA_RXE4 = at(GAMES.bannikAverbakh, 29)
const BA_QXB5 = at(GAMES.bannikAverbakh, 37)
const BA_NB3 = at(GAMES.bannikAverbakh, 43)
const BA_BC4 = at(GAMES.bannikAverbakh, 49)

// ── open-centre symmetry and the King's Indian dxc5 ending ────────────────────────────────
const VR_OPEN = at(GAMES.vidmarRubinstein, 16)
const VR_BXF3 = at(GAMES.vidmarRubinstein, 39)
const VR_BXB2 = at(GAMES.vidmarRubinstein, 45)
const VR_NFD5 = at(GAMES.vidmarRubinstein, 53)
const RK_SYMM = at(GAMES.reshevskyKalme, 15)
const RK_BE6 = at(GAMES.reshevskyKalme, 23)
const RK_QD6 = at(GAMES.reshevskyKalme, 36)

// ── Slav Exchange symmetry ────────────────────────────────────────────────────────────────
const BT_COPY = at(GAMES.botvinnikTal11, 16)
const BT_BXC6 = at(GAMES.botvinnikTal11, 18)
const BT_E5 = at(GAMES.botvinnikTal11, 60)
const IVK_FRENCH = at(GAMES.ivkovSmyslovSlav, 48)
const IVK_RECAPTURE = at(GAMES.ivkovSmyslovSlav, 48)
const IVK_A5 = at(GAMES.ivkovSmyslovSlav, 66)
const IVK_KC5 = at(GAMES.ivkovSmyslovSlav, 88)

// ── central majority against queenside majority ───────────────────────────────────────────
const RS_MAJORITY = at(GAMES.rubinsteinSchlechter, 23)
const RS_KXD2 = at(GAMES.rubinsteinSchlechter, 22)
const RS_NE5 = at(GAMES.rubinsteinSchlechter, 34)
const RS_G4 = at(GAMES.rubinsteinSchlechter, 36)
const TU_MAJORITY = at(GAMES.taimanovUhlmann, 19)
const TU_BG3 = at(GAMES.taimanovUhlmann, 50)
const TU_G4 = at(GAMES.taimanovUhlmann, 70)

// ── Maroczy Bind and Hedgehog ─────────────────────────────────────────────────────────────
const GL_BIND = at(GAMES.gellerLarsenMaroczy, 27)
const GL_ND5 = at(GAMES.gellerLarsenMaroczy, 28)
const KG_QF3 = at(GAMES.karpovGheorghiu, 28)
const LG_HEDGEHOG = at(GAMES.larsenGheorghiuHedgehog, 16)
const LG_NG5 = at(GAMES.larsenGheorghiuHedgehog, 18)
const LG_QB6 = at(GAMES.larsenGheorghiuHedgehog, 30)
const PK_B5 = at(GAMES.pflegerKarpov, 47)

// ── isolani and hanging pawns ─────────────────────────────────────────────────────────────
const LP_ISOLANI = at(GAMES.liptayPortisch, 32)
const NF_QD5 = at(GAMES.najdorfFischerIsolani, 43)
const LP_NXE3 = at(GAMES.liptayPortisch, 73)
const FV_HANGING = at(GAMES.flohrVidmar, 62)
const FV_NXC6 = at(GAMES.flohrVidmar, 58)
const FV_RA5 = at(GAMES.flohrVidmar, 66)
const PB_BXE5 = at(GAMES.petrosianBeliavsky, 44)

// ── two bishops and the Catalan bishop ────────────────────────────────────────────────────
const KB_BISHOPS = at(GAMES.kotovBarcza, 28)
const KB_QB4 = at(GAMES.kotovBarcza, 22)
const KB_B5 = at(GAMES.kotovBarcza, 32)
const KB_KB4 = at(GAMES.kotovBarcza, 50)
const AF_EXD5 = at(GAMES.alekhineFine, 58)
const GM_CATALAN = at(GAMES.gellerMilic, 25)
const GM_BE3 = at(GAMES.gellerMilic, 30)

export const ENDGAME_STRUCTURES: Lesson[] = [
  {
    id: 'endgame-structures-kid-dxe5',
    category: 'endgames',
    side: 'w',
    title: l('King’s Indian: the dxe5 queen trade', 'India de Rey: el cambio de damas con dxe5'),
    intro: l(
      'In the King’s Indian Defence and Beat the King’s Indian, White can answer ...e5 with dxe5 dxe5 and swap queens. It looks drawish, but the fight is for d5 and d6, and Black’s g7 bishop bites on its own e5 pawn.',
      'En la Defensa India de Rey y en Contra la India de Rey, las blancas pueden responder a ...e5 con dxe5 dxe5 y cambiar damas. Parece tablas, pero la lucha es por d5 y d6, y el alfil negro de g7 choca con su propio peón de e5.',
    ),
    steps: [
      {
        kind: 'concept',
        ...BT_ND5,
        text: l(
          'After dxe5 dxe5 Qxd8 Rxd8, Nd5 jumps in and hits c7. If Black takes, cxd5 gives White a d-pawn protected by e4 and a space edge on the queenside. Black’s g7 bishop stares at its own e5 pawn: a bad bishop.',
          'Tras dxe5 dxe5 Dxd8 Txd8, Cd5 salta adentro y ataca c7. Si las negras capturan, cxd5 deja a las blancas un peón d protegido por e4 y ventaja de espacio en el flanco de dama. El alfil de g7 mira a su propio peón de e5: un alfil malo.',
        ),
        arrows: arrows('threat', 'd5c7').concat(arrows('plan', 'c4c5')),
        marks: marks('key', 'd5').concat(marks('weak', 'd6 c7')),
      },
      {
        kind: 'concept',
        ...GB_CLAMP,
        text: l(
          'Same family, other plan: the pawn on c5 takes b6 and d6 away from Black for good. With queens gone, nothing chases White’s knights from those holes. Route them Nb3–a5/Nc3–a4–b6 and the king stays safe on b1.',
          'Misma familia, otro plan: el peón de c5 le quita para siempre b6 y d6 a las negras. Sin damas, nada expulsa a los caballos blancos de esos agujeros. Llévalos por Cb3–a5 y Cc3–a4–b6; el rey sigue seguro en b1.',
        ),
        arrows: arrows('route', 'b3a5 c3a4 a4b6'),
        marks: marks('key', 'b6 d6'),
      },
      {
        kind: 'puzzle',
        ...GB_TRADE,
        text: l('White to move. Pick the moment to trade queens.', 'Juegan las blancas. Elige el momento de cambiar damas.'),
        moves: uci(GB_TRADE.fen, 'Qxc7'),
        why: l(
          'The f8 bishop attacks your queen. Qxc7 Nxc7 trades into an ending where no black pawn can ever cover b6 or d6; Na5 and Na4 then head for b6 while c5 holds the clamp. Qd2? keeps queens on and gives Black time to regroup and break with ...b6.',
          'El alfil de f8 ataca a tu dama. Dxc7 Cxc7 lleva a un final donde ningún peón negro podrá cubrir b6 ni d6; después Ca5 y Ca4 van hacia b6 mientras c5 mantiene la tenaza. ¿Dd2? conserva las damas y da tiempo a las negras para reagruparse y romper con ...b6.',
        ),
        arrows: arrows('route', 'c3a4 a4b6'),
        marks: marks('key', 'b6 d6'),
      },
      {
        kind: 'puzzle',
        ...GB_B4,
        text: l('White to move. The c5 pawn is the whole clamp. Look after it.', 'Juegan las blancas. El peón de c5 es toda la tenaza. Cuídalo.'),
        moves: uci(GB_B4.fen, 'b4'),
        why: l(
          'The e6 knight and f8 bishop both eye c5. b4 guards it with a pawn, so the b6 knight and the d6 square stay White’s for the rest of the game. Na4?! keeps pieces busy defending c5 instead of attacking.',
          'El caballo de e6 y el alfil de f8 apuntan a c5. b4 lo protege con un peón, así que el caballo de b6 y la casilla d6 siguen siendo blancos el resto de la partida. ¿Ca4?! deja a las piezas defendiendo c5 en vez de atacar.',
        ),
        arrows: arrows('key', 'b2b4'),
        marks: marks('key', 'c5'),
      },
      {
        kind: 'puzzle',
        ...GB_BXF4,
        text: l('White to move. Black’s knight on f4 is his only active piece.', 'Juegan las blancas. El caballo negro de f4 es su única pieza activa.'),
        moves: uci(GB_BXF4.fen, 'Bxf4 exf4 Nd7'),
        why: l(
          'Bxf4 exf4 gives up the bishop to kill Black’s best piece, and the knight on b6 gets d7 at once: Nd7 forks f6 and b8. Kc2?! is natural but lets the f4 knight keep pressing g2 and d3.',
          'Axf4 exf4 entrega el alfil para eliminar la mejor pieza negra, y el caballo de b6 obtiene d7 de inmediato: Cd7 ataca f6 y b8 a la vez. ¿Rc2?! es natural, pero deja al caballo de f4 presionando g2 y d3.',
        ),
        arrows: arrows('threat', 'd7f6 d7b8'),
      },
      {
        kind: 'puzzle',
        ...BT_A4,
        text: l('White to move. Open a file on the queenside, where Black’s pawns are loose.', 'Juegan las blancas. Abre una columna en el flanco de dama, donde los peones negros están flojos.'),
        moves: uci(BT_A4.fen, 'a4'),
        why: l(
          'a4 attacks b5, the prop of Black’s c5 pawn. After ...bxa4 bxa4 the b-file opens for White’s rooks and c5 and a6 become targets. g4?! starts play on the wrong wing, where Black’s pawns are solid.',
          'a4 ataca b5, el apoyo del peón negro de c5. Tras ...bxa4 bxa4 la columna b se abre para las torres blancas y c5 y a6 se convierten en objetivos. ¿g4?! juega en el flanco equivocado, donde los peones negros son sólidos.',
        ),
        arrows: arrows('plan', 'a2a4').concat(arrows('threat', 'a4b5')),
      },
      {
        kind: 'puzzle',
        ...BT_D6,
        text: l(
          'White to move. The d5 knight trade on move 9 left White a passed d-pawn. Push it, then win material.',
          'Juegan las blancas. El cambio en d5 de la jugada 9 dejó a las blancas un peón d pasado. Avánzalo y gana material.',
        ),
        moves: uci(BT_D6.fen, 'd6 Rxb7 Rxb7+ Kf6 Rxh7'),
        why: l(
          'd6 threatens d7, so Black must trade a pair of rooks; Rxb7+ and Rxh7 then put the last rook on the seventh, eating h7 and guarding the pawn from the side. h4?! is too slow: Black brings the rook to d7 and blockades.',
          'd6 amenaza d7, así que las negras deben cambiar un par de torres; Txb7+ y Txh7 llevan la última torre a la séptima, comen h7 y protegen el peón de lado. ¿h4?! es demasiado lento: las negras llevan la torre a d7 y bloquean.',
        ),
        arrows: arrows('plan', 'd6d7'),
        marks: marks('key', 'd8'),
      },
      {
        kind: 'quiz',
        ...BT_ND5,
        text: l(
          'Queens are off and the pawns look symmetrical. Why does White still have the easier game?',
          'No hay damas y los peones parecen simétricos. ¿Por qué las blancas siguen teniendo el juego más fácil?',
        ),
        options: [
          l('The g7 bishop is blocked by e5, and d5 is a strong post', 'El alfil de g7 choca con e5, y d5 es un puesto fuerte'),
          l('White’s king can castle long and attack the h7 pawn', 'El rey blanco enroca largo y ataca el peón de h7'),
          l('Black’s rooks can never challenge the open d-file', 'Las torres negras nunca disputan la columna d abierta'),
        ],
        answer: 0,
        why: l(
          'Black’s e5 pawn sits on a dark square and shuts in his own bishop, and the knight on d5 hits c7; chasing it with ...c6 leaves d6 for good. Black’s rooks can fight for the d-file, and without queens there is no attack on h7.',
          'El peón de e5 está en casilla oscura y encierra a su propio alfil, y el caballo de d5 ataca c7; expulsarlo con ...c6 cede d6 para siempre. Las torres negras sí pueden disputar la columna d, y sin damas no hay ataque a h7.',
        ),
        marks: marks('key', 'd5').concat(marks('weak', 'e5')),
      },
    ],
  },
  {
    id: 'endgame-structures-d5-wedge',
    category: 'endgames',
    side: 'w',
    title: l('The d5 wedge without queens', 'La cuña de d5 sin damas'),
    intro: l(
      'When White answers ...c5 or ...e5 with d5, a pawn wedge splits the board: the Benoni and Czech Benoni you meet in Beat the King’s Indian, and the King’s Indian Defence lines with d5. With queens off, Black loses his kingside attack and keeps the weak d6 pawn.',
      'Cuando las blancas responden a ...c5 o ...e5 con d5, una cuña de peones parte el tablero: la Benoni y la Benoni checa que ves en Contra la India de Rey, y las líneas con d5 de la Defensa India de Rey. Sin damas, las negras pierden su ataque en el flanco de rey y conservan el peón débil de d6.',
    ),
    steps: [
      {
        kind: 'concept',
        ...BG_WEDGE,
        text: l(
          'The Czech Benoni wedge after the queen trade. White’s king walks to d2 safely. The plan is a3 and b4: open the queenside, where White has space, and land a knight on b5. Black’s counter is the ...f5 lever, so keep e4 well guarded.',
          'La cuña de la Benoni checa tras el cambio de damas. El rey blanco va a d2 con seguridad. El plan es a3 y b4: abrir el flanco de dama, donde las blancas tienen espacio, y colocar un caballo en b5. La réplica negra es la palanca ...f5, así que vigila bien e4.',
        ),
        arrows: arrows('plan', 'a2a3 b2b4').concat(arrows('threat', 'f7f5')),
        marks: marks('key', 'b5').concat(marks('weak', 'd6')),
      },
      {
        kind: 'concept',
        ...GM_TARGETS,
        text: l(
          'What the wedge leaves Black in the ending: d6 stuck behind e5, and a lonely a-pawn. Nc4 hits d6 from a square no pawn can touch, and the rook on the open a-file hits a7. Two targets stretch one defender.',
          'Lo que la cuña deja a las negras en el final: d6 atrapado detrás de e5 y un peón a aislado. Cc4 ataca d6 desde una casilla que ningún peón puede tocar, y la torre en la columna a abierta ataca a7. Dos objetivos estiran a un solo defensor.',
        ),
        arrows: arrows('threat', 'c4d6 a6a7'),
        marks: marks('weak', 'd6 a7').concat(marks('key', 'c4')),
      },
      {
        kind: 'puzzle',
        ...AT_F4,
        text: l('White to move. Black’s queenside is still asleep. Strike at the chain.', 'Juegan las blancas. El flanco de dama negro sigue dormido. Golpea la cadena.'),
        moves: uci(AT_F4.fen, 'f4'),
        why: l(
          'f4 hits e5, the base of Black’s chain, before the b8 knight and c8 bishop join in. After ...exf4 and castling, Rxf4 hits f5 and can swing to h4 against the h6 knight. h4 is also decent, but it leaves Black’s chain untouched.',
          'f4 ataca e5, la base de la cadena negra, antes de que el caballo de b8 y el alfil de c8 entren en juego. Tras ...exf4 y el enroque, Txf4 ataca f5 y puede pasar a h4 contra el caballo de h6. h4 también es correcta, pero deja la cadena negra intacta.',
        ),
        arrows: arrows('plan', 'f2f4').concat(arrows('threat', 'f4e5')),
      },
      {
        kind: 'puzzle',
        ...GM_NXB6,
        text: l('White to move. The a4 knight is offside. Swap it for something useful.', 'Juegan las blancas. El caballo de a4 está fuera de juego. Cámbialo por algo útil.'),
        moves: uci(GM_NXB6.fen, 'Nxb6'),
        why: l(
          'Nxb6 Qxb6 swaps the stranded knight for Black’s best guard of c4. Next Be3 gains a tempo on the queen and Nd2–c4 plants a knight in front of d6. Nb2?! keeps a passive knight and leaves Black’s knight on b6 in control of c4.',
          'Cxb6 Dxb6 cambia el caballo perdido por el mejor defensor negro de c4. Después Ae3 gana un tiempo sobre la dama y Cd2–c4 planta un caballo delante de d6. ¿Cb2?! conserva un caballo pasivo y deja que el caballo negro de b6 controle c4.',
        ),
        arrows: arrows('route', 'f3d2 d2c4'),
        marks: marks('key', 'c4').concat(marks('weak', 'd6')),
      },
      {
        kind: 'puzzle',
        ...BG_NB5,
        text: l('White to move. The a-file trades left a hole. Use it.', 'Juegan las blancas. Los cambios en la columna a dejaron un agujero. Aprovéchalo.'),
        moves: uci(BG_NB5.fen, 'Nb5'),
        why: l(
          'Nb5 lands on the hole created by the queenside trades: it hits d6 and c7, and no black pawn can drive it away. Rxb7+? grabs a pawn, but after ...Bxb7 Rxb7+ White has given a rook for a bishop and a pawn.',
          'Cb5 cae en el agujero creado por los cambios en el flanco de dama: ataca d6 y c7, y ningún peón negro puede expulsarlo. ¿Txb7+? gana un peón, pero tras ...Axb7 Txb7+ las blancas han dado una torre por un alfil y un peón.',
        ),
        arrows: arrows('threat', 'b5d6'),
        marks: marks('key', 'b5').concat(marks('weak', 'd6')),
      },
      {
        kind: 'puzzle',
        ...BG_RH1,
        text: l(
          'White to move. g5 has fixed h7. Bring the spare rook and then the knight.',
          'Juegan las blancas. g5 ha fijado h7. Trae la torre libre y luego el caballo.',
        ),
        moves: uci(BG_RH1.fen, 'Rh1 Rf7 Nb5'),
        why: l(
          'Rh1 swings the idle rook to the h-file against h7, and after ...Rf7 Nb5 hits d6 again: two fronts for one black king. Bd1?! only guards f3 and lets the black rook keep roaming on the third rank.',
          'Th1 lleva la torre ociosa a la columna h contra h7, y tras ...Tf7 Cb5 vuelve a atacar d6: dos frentes para un solo rey negro. ¿Ad1?! solo defiende f3 y deja a la torre negra pasear por la tercera fila.',
        ),
        arrows: arrows('route', 'b1h1').concat(arrows('threat', 'b5d6')),
        marks: marks('weak', 'h7 d6'),
      },
      {
        kind: 'puzzle',
        ...GM_NA3,
        text: l('White to move. Win the a7 pawn with a knight offer.', 'Juegan las blancas. Gana el peón de a7 ofreciendo el caballo.'),
        moves: uci(GM_NA3.fen, 'Na3 Nxa3 Rxa7+ Be7 Rxa3'),
        why: l(
          'Na3 challenges the b5 knight, Black’s only active piece. After ...Nxa3 Rxa7+ and Rxa3, White is a clean pawn up with a passed b-pawn. Na5?! aims at c6 but lets the b5 knight stay and hold a7.',
          'Ca3 desafía al caballo de b5, la única pieza activa negra. Tras ...Cxa3 Txa7+ y Txa3, las blancas tienen un peón más limpio y un peón b pasado. ¿Ca5?! apunta a c6, pero deja que el caballo de b5 siga defendiendo a7.',
        ),
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'quiz',
        ...BG_WEDGE,
        text: l('Queens are off in the wedge. Which black pawn is White’s long-term target?', 'No hay damas en la cuña. ¿Qué peón negro es el objetivo a largo plazo de las blancas?'),
        options: [
          l('d6: stuck behind e5, it can be hit from c4 and b5', 'd6: atrapado tras e5, se ataca desde c4 y b5'),
          l('e5: f4 attacks it and wins it outright later', 'e5: f4 lo ataca y lo gana más adelante sin más'),
          l('h7: the h-file opens and the rook simply eats it', 'h7: la columna h se abre y la torre se lo come'),
        ],
        answer: 0,
        why: l(
          'd6 can never advance while e5 and d5 block it, and no black pawn can cover c4 or b5. e5 is guarded by d6, so f4 only trades it. h7 becomes a target only once White has fixed it with g5.',
          'd6 nunca puede avanzar mientras e5 y d5 lo bloquean, y ningún peón negro puede cubrir c4 ni b5. e5 está defendido por d6, así que f4 solo lo cambia. h7 solo es objetivo cuando las blancas lo fijan con g5.',
        ),
        marks: marks('weak', 'd6').concat(marks('key', 'c4 b5')),
      },
    ],
  },
  {
    id: 'endgame-structures-conceded-centre',
    category: 'endgames',
    side: 'w',
    title: l('When Black gives up the centre', 'Cuando las negras ceden el centro'),
    intro: l(
      'In the fianchetto King’s Indian (King’s Indian Defence, Beat the King’s Indian) Black sometimes trades his centre pawns away. White keeps the e-pawn, and with the f-pawn beside it gets a mobile majority: f4 and e5 gain space and shut in the g7 bishop.',
      'En la India de Rey con fianchetto (Defensa India de Rey, Contra la India de Rey) las negras a veces cambian sus peones centrales. Las blancas conservan el peón e y, con el peón f a su lado, tienen una mayoría móvil: f4 y e5 ganan espacio y encierran al alfil de g7.',
    ),
    steps: [
      {
        kind: 'concept',
        ...BS_CENTRE,
        text: l(
          'Black has no d- or e-pawn left. White’s e4 and f-pawn form the only central majority: f4, then e5, gains space and kicks Black’s knights. Black’s queenside majority is slow and his g7 bishop will hit a wall on e5.',
          'Las negras ya no tienen peón d ni e. El e4 y el peón f blancos forman la única mayoría central: f4 y luego e5 ganan espacio y expulsan a los caballos negros. La mayoría negra del flanco de dama es lenta y el alfil de g7 chocará contra un muro en e5.',
        ),
        arrows: arrows('plan', 'f2f4 e4e5'),
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'concept',
        ...BS_FILE,
        text: l(
          'Once e5 is in, d6 is the entry square: no black pawn can cover it. Rooks double on the d-file and a knight heads for d6 via e4. Trades help White, because Black’s bishop stays locked out.',
          'Con el peón en e5, d6 es la casilla de entrada: ningún peón negro puede cubrirla. Las torres se doblan en la columna d y un caballo va a d6 por e4. Los cambios ayudan a las blancas, porque el alfil negro sigue encerrado.',
        ),
        arrows: arrows('route', 'a1d1 d1d6 c3e4'),
        marks: marks('key', 'd6'),
      },
      {
        kind: 'puzzle',
        ...BS_F4,
        text: l('White to move. The e5 knight is Black’s best piece.', 'Juegan las blancas. El caballo de e5 es la mejor pieza negra.'),
        moves: uci(BS_F4.fen, 'f4'),
        why: l(
          'f4 drives the knight off e5 and lines up e4 and f4 for the e5 push. f3?! guards e4 but leaves the knight on its central post for good.',
          'f4 expulsa al caballo de e5 y alinea e4 y f4 para el avance e5. ¿f3?! defiende e4, pero deja al caballo en su puesto central para siempre.',
        ),
        arrows: arrows('threat', 'f4e5'),
      },
      {
        kind: 'puzzle',
        ...BS_H3,
        text: l('White to move. A knight has jumped to g4. Gain time on it.', 'Juegan las blancas. Un caballo ha saltado a g4. Gana tiempo contra él.'),
        moves: uci(BS_H3.fen, 'h3'),
        why: l(
          'h3 asks the knight to leave at once: ...Nh6 puts it on the rim, so Black played ...c5, and after Bxf6 Nxf6 e5 the pawns roll with tempo. e5? straight away leaves the g4 knight in place, hitting e3 and f2.',
          'h3 obliga al caballo a irse ya: ...Ch6 lo deja en la banda, así que las negras jugaron ...c5, y tras Axf6 Cxf6 e5 los peones avanzan ganando tiempos. ¿e5? de inmediato deja al caballo en g4, atacando e3 y f2.',
        ),
        arrows: arrows('threat', 'h3g4'),
      },
      {
        kind: 'puzzle',
        ...BS_E5,
        text: l('White to move. e4 is attacked twice.', 'Juegan las blancas. e4 está atacado dos veces.'),
        moves: uci(BS_E5.fen, 'e5'),
        why: l(
          'e5 saves the pawn with tempo on the f6 knight, gains space and opens the long diagonal so the light bishops come off. Rad1? lets Black take on e4 for free.',
          'e5 salva el peón atacando al caballo de f6, gana espacio y abre la gran diagonal para que se cambien los alfiles de casillas blancas. ¿Tad1? permite a las negras tomar en e4 gratis.',
        ),
        arrows: arrows('plan', 'e4e5').concat(arrows('threat', 'e5f6')),
        marks: marks('weak', 'g7'),
      },
      {
        kind: 'puzzle',
        ...BS_RFD1,
        text: l('White to move. Your rook already sits on d6. Back it up.', 'Juegan las blancas. Tu torre ya está en d6. Respáldala.'),
        moves: uci(BS_RFD1.fen, 'Rfd1'),
        why: l(
          'Rfd1 doubles on the file: if Black trades on d6, a white rook takes back and still owns it. Rc6?! grabs at c5 but hands Black the d-file.',
          'Tfd1 dobla en la columna: si las negras cambian en d6, una torre blanca recaptura y sigue dominándola. ¿Tc6?! va por c5, pero entrega la columna d a las negras.',
        ),
        arrows: arrows('route', 'f1d1'),
        marks: marks('key', 'd6'),
      },
      {
        kind: 'puzzle',
        ...BS_TRADE,
        text: l(
          'White to move. Trade into a minor-piece ending, then bring the second knight.',
          'Juegan las blancas. Cambia hacia un final de piezas menores y trae el segundo caballo.',
        ),
        moves: uci(BS_TRADE.fen, 'Rxd8+ Rxd8 Rxd8+ Nxd8 N2c3'),
        why: l(
          'Both rook trades leave two knights against knight and a bishop that bites on e5. N2c3 heads for d5, eyeing b6 and c7. Kf2?! keeps rooks on and lets Black contest the d-file.',
          'Los dos cambios de torres dejan dos caballos contra caballo y un alfil que choca con e5. C2c3 va hacia d5, apuntando a b6 y c7. ¿Rf2?! conserva las torres y deja que las negras disputen la columna d.',
        ),
        arrows: arrows('route', 'c3d5'),
        marks: marks('weak', 'b6 g7'),
      },
      {
        kind: 'quiz',
        ...BS_CENTRE,
        text: l('Black has no centre pawns left. What is White’s main trump?', 'Las negras ya no tienen peones centrales. ¿Cuál es la principal baza blanca?'),
        options: [
          l('The e- and f-pawns: they advance and gain space', 'Los peones e y f: avanzan y ganan espacio'),
          l('The a- and b-pawns: they will soon make a passer', 'Los peones a y b: pronto harán un peón pasado'),
          l('The g2 bishop: Black can never trade it off', 'El alfil de g2: las negras nunca pueden cambiarlo'),
        ],
        answer: 0,
        why: l(
          'White’s only majority is in the centre and kingside: f4 and e5 gain space, kick the knights and blunt the g7 bishop. On the queenside Black has three pawns against two, so no white passer is coming, and ...Bb7 can trade the bishop.',
          'La única mayoría blanca está en el centro y el flanco de rey: f4 y e5 ganan espacio, expulsan a los caballos y anulan al alfil de g7. En el flanco de dama las negras tienen tres peones contra dos, así que no habrá peón pasado blanco, y ...Ab7 puede cambiar el alfil.',
        ),
        arrows: arrows('plan', 'f2f4 e4e5'),
      },
    ],
  },
  {
    id: 'endgame-structures-benko',
    category: 'endgames',
    side: 'b',
    title: l('The Benko ending: a pawn down, files open', 'El final Benko: un peón menos, columnas abiertas'),
    intro: l(
      'After 1.d4 Nf6 2.c4 c5 3.d5 b5, Black gives a pawn for the open a- and b-files: the Benko Gambit, met from the ...c5 lines of Beat the King’s Indian. Its secret: the pressure survives the queen trade, so Black is happy to swap queens.',
      'Tras 1.d4 Cf6 2.c4 c5 3.d5 b5, las negras dan un peón a cambio de las columnas a y b abiertas: el Gambito Benko, que surge de las líneas con ...c5 de Contra la India de Rey. Su secreto: la presión sobrevive al cambio de damas, así que las negras cambian damas con gusto.',
    ),
    steps: [
      {
        kind: 'concept',
        ...PS_FILES,
        text: l(
          'Queens are gone and Black is a pawn down, yet White is the one suffering. Rooks on the a- and b-files hit a3 and b2, the g7 bishop rakes the long diagonal at c3, and Black’s king will step to f8 to cover the centre.',
          'Ya no hay damas y las negras tienen un peón menos, pero quien sufre es el blanco. Las torres en las columnas a y b atacan a3 y b2, el alfil de g7 barre la gran diagonal hasta c3, y el rey negro irá a f8 para cubrir el centro.',
        ),
        arrows: arrows('threat', 'a6a3 b8b2 g7c3'),
        marks: marks('weak', 'a3 b2'),
      },
      {
        kind: 'puzzle',
        ...PS_RFB8,
        text: l('You play Black. Put your rooks where the gambit pawn opened lines.', 'Juegas con negras. Coloca tus torres donde el peón del gambito abrió líneas.'),
        moves: uci(PS_RFB8.fen, 'Rfb8'),
        why: l(
          '...Rfb8 builds a battery: queen and rook together on the b-file aim at b2, and the a8 rook eyes a2. ...Nb6?! puts the knight on the b-file in front of the queen and blocks Black’s own pressure.',
          '...Tfb8 forma una batería: dama y torre juntas en la columna b apuntan a b2, y la torre de a8 vigila a2. ¿...Cb6?! coloca el caballo en la columna b delante de la dama y tapa la propia presión negra.',
        ),
        arrows: arrows('route', 'f8b8').concat(arrows('threat', 'b8b2')),
      },
      {
        kind: 'puzzle',
        ...PS_QA6,
        text: l('You play Black. Offer the trade that White would rather avoid.', 'Juegas con negras. Ofrece el cambio que las blancas preferirían evitar.'),
        moves: uci(PS_QA6.fen, 'Qa6'),
        why: l(
          '...Qa6 offers queens on a6. After Qxa6 Rxa6 the rook stands on the open file anyway, and White’s queenside stays under fire with no chance of a kingside attack. ...Qc8?! keeps queens but gives up the pressure on the a-file.',
          '...Da6 ofrece las damas en a6. Tras Dxa6 Txa6 la torre queda en la columna abierta de todos modos, y el flanco de dama blanco sigue bajo fuego sin opciones de ataque al rey. ¿...Dc8?! conserva las damas, pero renuncia a la presión en la columna a.',
        ),
        arrows: arrows('plan', 'b7a6'),
      },
      {
        kind: 'puzzle',
        ...KS_NXC3,
        text: l('You play Black. Win back the gambit pawn.', 'Juegas con negras. Recupera el peón del gambito.'),
        moves: uci(KS_NXC3.fen, 'Nxc3 Bxc3 Qxa2'),
        why: l(
          '...Nxc3 removes the knight that guarded a2, and after Bxc3 the queen takes a2: material is level and the a- and b-files stay open. A slow move such as ...Rb7 is playable, but White keeps the extra pawn for now.',
          '...Cxc3 elimina el caballo que defendía a2, y tras Axc3 la dama toma en a2: el material se iguala y las columnas a y b siguen abiertas. Una jugada lenta como ...Tb7 es jugable, pero las blancas conservan por ahora el peón de más.',
        ),
        marks: marks('weak', 'a2'),
      },
      {
        kind: 'puzzle',
        ...KS_QD4,
        text: l('You play Black. Force the queen trade on your terms.', 'Juegas con negras. Fuerza el cambio de damas en tus términos.'),
        moves: uci(KS_QD4.fen, 'Qd4 Qxd4+ cxd4'),
        why: l(
          '...Qd4 offers the trade on a central square. After Qxd4+ cxd4 Black has a passed d-pawn, and the b-file still hits b2. ...Nf6?! keeps queens on, and White can start to untangle with Nf3 and his extra pawn stays.',
          '...Dd4 ofrece el cambio en una casilla central. Tras Dxd4+ cxd4 las negras tienen un peón d pasado, y la columna b sigue atacando b2. ¿...Cf6?! conserva las damas, las blancas se desenredan con Cf3 y el peón de más sigue ahí.',
        ),
        arrows: arrows('plan', 'a4d4'),
        marks: marks('weak', 'b2'),
      },
      {
        kind: 'puzzle',
        ...KS_F5,
        text: l('You play Black. Undermine the pawn that props up d5.', 'Juegas con negras. Socava el peón que sostiene d5.'),
        moves: uci(KS_F5.fen, 'f5 exf5 gxf5'),
        why: l(
          '...f5 hits e4, the only guard of d5. After exf5 gxf5 the d5 pawn stands alone and the d4 pawn is passed: the knight heads for b6 or c5 to win d5 and hit b3, while ...d3 is a constant threat. ...Nc5?! instead hits b3 at once but leaves the e4–d5 chain intact.',
          '...f5 ataca e4, el único defensor de d5. Tras exf5 gxf5 el peón de d5 queda solo y el peón d4 es pasado: el caballo va hacia b6 o c5 para ganar d5 y atacar b3, mientras ...d3 es una amenaza constante. ¿...Cc5? en cambio ataca b3 de inmediato, pero deja intacta la cadena e4–d5.',
        ),
        arrows: arrows('threat', 'f5e4'),
        marks: marks('weak', 'd5'),
      },
      {
        kind: 'quiz',
        ...PS_FILES,
        text: l('Black is a pawn down after the queen trade. What gives him enough play?', 'Las negras tienen un peón menos tras el cambio de damas. ¿Qué les da suficiente juego?'),
        options: [
          l('Rooks on the a- and b-files press on a3 and b2', 'Las torres en las columnas a y b presionan a3 y b2'),
          l('His central majority: ...e6 and ...d5 roll on', 'Su mayoría central: ...e6 y ...d5 avanzan solos'),
          l('White’s king on g2 is too far from the queenside', 'El rey blanco en g2 está lejos del flanco de dama'),
        ],
        answer: 0,
        why: l(
          'The gambit bought open files, and files do not need a queen: the rooks and the g7 bishop tie White’s pieces to a3 and b2. Black has no central majority, since d5 blocks his d-pawn, and White’s king reaches the queenside in time.',
          'El gambito compró columnas abiertas, y las columnas no necesitan dama: las torres y el alfil de g7 atan las piezas blancas a a3 y b2. Las negras no tienen mayoría central, porque d5 bloquea su peón d, y el rey blanco llega a tiempo al flanco de dama.',
        ),
        arrows: arrows('threat', 'a6a3 b8b2'),
      },
    ],
  },
  {
    id: 'endgame-structures-nimzo-light-squares',
    category: 'endgames',
    side: 'b',
    title: l('Nimzo-Indian: owning the light squares', 'Nimzoindia: dueño de las casillas blancas'),
    intro: l(
      'In the Nimzo-Indian Defence (and Beat the Nimzo-Indian, seen from the other side) Black gives up the b4 bishop for the c3 knight. White gets the bishop pair and doubled c-pawns. After ...c4, the light squares b3, c4 and e4 belong to Black, and in the ending they decide.',
      'En la Defensa Nimzoindia (y en Contra la Nimzoindia, vista desde el otro lado) las negras entregan el alfil de b4 por el caballo de c3. Las blancas obtienen la pareja de alfiles y peones c doblados. Tras ...c4, las casillas blancas b3, c4 y e4 son de las negras, y en el final deciden.',
    ),
    steps: [
      {
        kind: 'concept',
        ...BA_LIGHT,
        text: l(
          'The ...c4 push fixed White’s pawns on dark squares: c3, d4, e3. Now b3 is a hole no white pawn can ever touch. Black’s plan: ...b5 to open the b-file, ...Na5–b3, and trade queens so White’s bishop pair has nothing to attack.',
          'El avance ...c4 fijó los peones blancos en casillas oscuras: c3, d4, e3. Ahora b3 es un agujero que ningún peón blanco puede tocar. El plan negro: ...b5 para abrir la columna b, ...Ca5–b3, y cambiar damas para que la pareja de alfiles blanca no tenga nada que atacar.',
        ),
        arrows: arrows('route', 'c6a5 a5b3').concat(arrows('plan', 'b7b5')),
        marks: marks('key', 'b3 e4').concat(marks('weak', 'c3')),
      },
      {
        kind: 'puzzle',
        ...BA_RXE4,
        text: l('You play Black. White took on e4. Recapture the right way.', 'Juegas con negras. Las blancas tomaron en e4. Recaptura bien.'),
        moves: uci(BA_RXE4.fen, 'Rxe4'),
        why: l(
          '...Rxe4 keeps the d5 pawn, so the c4–d5 chain still controls b3 and e4, and the rook is active on the fourth rank. ...dxe4?! gives up the d5 anchor and the pawn on e4 becomes a target for Nd2.',
          '...Txe4 conserva el peón de d5, así que la cadena c4–d5 sigue controlando b3 y e4, y la torre queda activa en la cuarta fila. ¿...dxe4?! renuncia al ancla de d5 y el peón de e4 se convierte en objetivo para Cd2.',
        ),
        marks: marks('key', 'd5 e4'),
      },
      {
        kind: 'puzzle',
        ...BA_QXB5,
        text: l('You play Black. Your ...b5 lever was taken. Choose the recapture.', 'Juegas con negras. Tomaron tu palanca ...b5. Elige la recaptura.'),
        moves: uci(BA_QXB5.fen, 'Qxb5'),
        why: l(
          '...Qxb5 regains the pawn and lines up on the b-file toward b2 and b3, backing the c4 pawn. ...Qb6? leaves Black a pawn down with nothing to show for it.',
          '...Dxb5 recupera el peón y se alinea en la columna b hacia b2 y b3, apoyando el peón de c4. ¿...Db6? deja a las negras con un peón menos sin compensación.',
        ),
        arrows: arrows('threat', 'b5b2'),
        marks: marks('key', 'b3'),
      },
      {
        kind: 'puzzle',
        ...BA_NB3,
        text: l('You play Black. Jump into the hole.', 'Juegas con negras. Salta al agujero.'),
        moves: uci(BA_NB3.fen, 'Nb3 Nxb3 cxb3'),
        why: l(
          '...Nb3 hits the a1 rook and the d2 knight from the hole. After Nxb3 cxb3 Black has a passed pawn on b3, and the queen trade that follows leaves White’s dark bishop with no targets. A quiet move like ...Qc6 holds, but leaves the knight idle on the rim.',
          '...Cb3 ataca la torre de a1 y el caballo de d2 desde el agujero. Tras Cxb3 cxb3 las negras tienen un peón pasado en b3, y el cambio de damas que sigue deja al alfil oscuro blanco sin objetivos. Una jugada tranquila como ...Dc6 aguanta, pero deja el caballo ocioso en la banda.',
        ),
        arrows: arrows('route', 'a5b3'),
        marks: marks('key', 'b3'),
      },
      {
        kind: 'puzzle',
        ...BA_BC4,
        text: l('You play Black. Queens are off. Put the bishop on its best square.', 'Juegas con negras. No hay damas. Pon el alfil en su mejor casilla.'),
        moves: uci(BA_BC4.fen, 'Bc4 Rb7 Rxe3'),
        why: l(
          '...Bc4 settles on a light square no white pawn can attack and hits b3 with tempo. When the rook goes to b7, ...Rxe3 collects the e3 pawn, fixed on a dark square by the structure. ...a6?! is passive and lets White regroup.',
          '...Ac4 se instala en una casilla blanca que ningún peón blanco puede atacar y ataca b3 ganando tiempo. Cuando la torre va a b7, ...Txe3 se lleva el peón de e3, fijado en casilla oscura por la estructura. ¿...a6?! es pasiva y deja que las blancas se reagrupen.',
        ),
        marks: marks('key', 'c4').concat(marks('weak', 'e3')),
      },
      {
        kind: 'quiz',
        ...BA_LIGHT,
        text: l('Which square is Black’s dream post in this structure?', '¿Qué casilla es el puesto soñado de las negras en esta estructura?'),
        options: [
          l('b3: no white pawn can ever chase a piece away', 'b3: ningún peón blanco puede expulsar a una pieza'),
          l('e5: from there a knight hits c4, d3 and f3', 'e5: desde ahí un caballo ataca c4, d3 y f3'),
          l('f5: a bishop there rules the b1–h7 diagonal', 'f5: un alfil ahí domina la diagonal b1–h7'),
        ],
        answer: 0,
        why: l(
          'White’s a-pawn has passed b3 and his c-pawn sits on c3, so nothing can ever hit b3. e5 is covered by the d4 pawn and is no post at all, and a bishop on f5 can be chased by g4.',
          'El peón a blanco ya ha pasado b3 y su peón c está en c3, así que nada puede atacar b3. e5 está cubierta por el peón de d4 y no es un puesto, y un alfil en f5 puede ser hostigado con g4.',
        ),
        marks: marks('key', 'b3'),
      },
    ],
  },
  {
    id: 'endgame-structures-open-centre',
    category: 'endgames',
    title: l('Open centre: symmetry is not a draw', 'Centro abierto: la simetría no es tablas'),
    intro: l(
      'In the Queen’s Gambit and Beat the Queen’s Gambit, an early ...dxc4 or dxc5 can open the centre; in the King’s Indian Defence and Beat the King’s Indian, dxc5 dxc5 creates the same symmetry. When no central pawns block the files, activity, entry squares and the king matter more than the pawn count.',
      'En el Gambito de Dama y en Contra el Gambito de Dama, ...dxc4 o dxc5 temprano puede abrir el centro; en la Defensa India de Rey y en Contra la India de Rey, dxc5 dxc5 crea la misma simetría. Cuando ningún peón central bloquea las columnas, la actividad, las casillas de entrada y el rey pesan más que el número de peones.',
    ),
    steps: [
      {
        kind: 'concept',
        ...VR_OPEN,
        text: l(
          'The queens are gone and the pawn skeleton is symmetrical, but Black still has a plan: ...b5 and ...Bb7 for queenside space, ...Ke7 towards the centre, then ...Nbd7-b6 and pressure on the c-file. This “extended fianchetto” is active development, not decoration.',
          'Las damas se han ido y el esqueleto de peones es simétrico, pero las negras aún tienen plan: ...b5 y ...Ab7 para ganar espacio en el flanco de dama, ...Re7 hacia el centro y después ...Cbd7-b6 con presión en la columna c. Este “fianchetto extendido” es desarrollo activo, no decoración.',
        ),
        arrows: arrows('plan', 'b7b5 c8b7 e8e7'),
        marks: marks('key', 'c4'),
      },
      {
        kind: 'concept',
        ...RK_SYMM,
        text: l(
          'The King’s Indian dxc5 structure is just as symmetrical, yet White moves first. Be3, Nd5 or Nh4, and rooks to d1 create the initial pressure. Black must contest the d-file and free the pieces with ...Be6, ...Qe7, ...Rfd8 and sometimes ...e5; passive copying hands White d6 and the file.',
          'La estructura dxc5 de la India de Rey es igual de simétrica, pero las blancas mueven primero. Ae3, Cd5 o Ch4 y las torres a d1 crean la presión inicial. Las negras deben disputar la columna d y liberar sus piezas con ...Ae6, ...De7, ...Tfd8 y a veces ...e5; copiar pasivamente entrega d6 y la columna.',
        ),
        arrows: arrows('plan', 'c1e3 c3d5 a1d1'),
        marks: marks('key', 'd5 d6'),
      },
      {
        kind: 'puzzle',
        ...VR_BXF3,
        text: l('Black to play. Which exchange makes White’s static position worse?', 'Juegan negras. ¿Qué cambio empeora la posición estática blanca?'),
        moves: uci(VR_BXF3.fen, 'Bxf3 gxf3 Be5'),
        why: l(
          'Bxf3 is the correct exchange: White must recapture with the g-pawn, the f-pawns are doubled and the king loses cover. The remaining bishop then sits on e5, central and unchallenged.',
          'Axf3 es el cambio correcto: las blancas deben recapturar con el peón g, los peones f quedan doblados y el rey pierde cobertura. El otro alfil se instala después en e5, centralizado y sin opositor.',
        ),
        arrows: arrows('key', 'b7f3 d6e5'),
        marks: marks('weak', 'f2 f3'),
      },
      {
        kind: 'puzzle',
        ...VR_BXB2,
        text: l('Black to play. Remove the defender and find the follow-up invasion.', 'Juegan negras. Elimina al defensor y encuentra la invasión posterior.'),
        moves: uci(VR_BXB2.fen, 'Bxb2 Nxb2 Rc3'),
        why: l(
          'Bxb2 is not a random bishop exchange. After Nxb2 the knight is passive and a3 and e3 are both loose: Rc3 hits them along the third rank, and if White defends with Rd3 the rook stays active and returns to c1 later. Rc1+? grabs the file with check, but Rd1 blocks and dominates the rook on the first rank.',
          'Axb2 no es un cambio de alfiles gratuito. Tras Cxb2 el caballo queda pasivo y a3 y e3 están sueltas: Tc3 las ataca por la tercera fila y, si las blancas defienden con Td3, la torre sigue activa y volverá luego a c1. ¿Tc1+? toma la columna con jaque, pero Td1 bloquea y domina la torre en la primera fila.',
        ),
        arrows: arrows('key', 'e5b2 c8c3'),
        marks: marks('weak', 'a3 e3'),
      },
      {
        kind: 'puzzle',
        ...VR_NFD5,
        text: l('Black to play. Centralize the knight and meet the check.', 'Juegan negras. Centraliza el caballo y responde al jaque.'),
        moves: uci(VR_NFD5.fen, 'Nfd5 Nc6+ Kf6'),
        why: l(
          'The knight on d5 dominates the centre and supports the rook invasion. After Nc6+ the king steps to f6: in this ending it is a fighting piece, not a piece to hide.',
          'El caballo de d5 domina el centro y apoya la invasión de la torre. Tras Cc6+ el rey avanza a f6: en este final es una pieza combativa, no una pieza que haya que esconder.',
        ),
        arrows: arrows('key', 'f6d5 e7f6'),
        marks: marks('key', 'd5 f6'),
      },
      {
        kind: 'puzzle',
        ...RK_BE6,
        text: l('Black to play. The knight attacks your bishop: choose the retreat that keeps the defence elastic.', 'Juegan negras. El caballo ataca tu alfil: elige la retirada que mantiene la defensa elástica.'),
        moves: uci(RK_BE6.fen, 'Be6 Bc3'),
        why: l(
          'Be6 keeps the bishop influential and leaves d7 free for the knight or queen. Hanging on with an irrelevant square or losing time let White’s lead in development become permanent.',
          'Ae6 mantiene influyente al alfil y deja d7 libre para el caballo o la dama. Aferrarse a una casilla irrelevante o perder tiempo permite que la ventaja de desarrollo blanca se vuelva permanente.',
        ),
        arrows: arrows('key', 'f5e6'),
        marks: marks('key', 'd7 e6'),
      },
      {
        kind: 'puzzle',
        ...RK_QD6,
        text: l('White to play. Black is close to equality: how do you keep the d-file?', 'Juegan blancas. Las negras están cerca de igualar: ¿cómo conservas la columna d?'),
        moves: uci(RK_QD6.fen, 'Qd6 Qxd6 Rxd6'),
        why: l(
          'White offers the queen exchange because Black cannot keep the queen on the file. After Qxd6 Rxd6 the rook stays on d6, the knight h6 is far away and the ending is easier for White to play.',
          'Las blancas ofrecen el cambio de damas porque las negras no pueden mantener la dama en la columna. Tras Dxd6 Txd6 la torre permanece en d6, el caballo de h6 está lejos y el final es más fácil de jugar para las blancas.',
        ),
        arrows: arrows('key', 'd3d6 d1d6'),
        marks: marks('key', 'd6 d8'),
      },
      {
        kind: 'quiz',
        ...RK_SYMM,
        text: l('In a symmetrical open-centre ending, what usually decides the game?', 'En un final simétrico de centro abierto, ¿qué suele decidir la partida?'),
        options: [
          l('Activity: open files, entry squares and the active king', 'La actividad: columnas abiertas, casillas de entrada y el rey activo'),
          l('Nothing: once the queens disappear the position is a draw', 'Nada: cuando desaparecen las damas la posición es tabla'),
          l('Whoever first pushes a flank pawn, regardless of piece placement', 'Quien primero avance un peón de flanco, sin importar la colocación de las piezas'),
        ],
        answer: 0,
        why: l(
          'Symmetry is only pawn symmetry. The player who first occupies the open file, centralizes the king and creates an outpost can still squeeze; passive play loses even when the pawn count is identical.',
          'La simetría es solo de peones. Quien ocupe primero la columna abierta, centralice el rey y cree un puesto avanzado puede seguir apretando; el juego pasivo pierde incluso con el mismo número de peones.',
        ),
        marks: marks('key', 'd4 d5 d6'),
      },
    ],
  },
  {
    id: 'endgame-structures-slav-exchange',
    category: 'endgames',
    side: 'w',
    title: l('Slav Exchange: use the extra tempo', 'Eslava de los Cambios: usa el tempo de más'),
    intro: l(
      'In the Slav Defence and Beat the Slav, cxd5 cxd5 gives a perfectly symmetrical pawn structure. It is not automatically lifeless: White can strike first on the c-file or in the centre, while Black must stop copying and create a freeing imbalance.',
      'En la Defensa Eslava y en Contra la Eslava, cxd5 cxd5 produce una estructura de peones perfectamente simétrica. No es automáticamente inerte: las blancas pueden golpear primero en la columna c o en el centro, y las negras deben dejar de copiar y crear un desequilibrio liberador.',
    ),
    steps: [
      {
        kind: 'concept',
        ...BT_COPY,
        text: l(
          'Black has copied with ...Bf5 and ...Bb4, but symmetry cannot be kept forever: White moves first and therefore creates the first concrete threat. The c-file and the c6 square are the natural targets. Black’s sound antidote is development with ...Bd7, ...Rc8 and a timely ...e5 or ...c5 structure, not mirror play.',
          'Las negras han copiado con ...Af5 y ...Ab4, pero la simetría no puede mantenerse siempre: las blancas mueven primero y por eso crean la primera amenaza concreta. La columna c y la casilla c6 son los objetivos naturales. El antídoto sano negro es desarrollar con ...Ad7, ...Tc8 y una estructura con ...e5 o ...c5 a tiempo, no imitar.',
        ),
        arrows: arrows('plan', 'c1c6 d1c1'),
        marks: marks('weak', 'c6 c7'),
      },
      {
        kind: 'concept',
        ...IVK_FRENCH,
        text: l(
          'After e4-e5 the Exchange Slav can even resemble a French structure: White has space, Black has little room to manoeuvre and piece exchanges relieve the defender. With space, keep pieces on the board when you can; the white king often enters through d4 and c5.',
          'Tras e4-e5, la Eslava de los Cambios puede incluso parecer una estructura de Francesa: las blancas tienen espacio, las negras poco sitio para maniobrar y los cambios de piezas alivian al defensor. Con espacio, conserva piezas cuando puedas; el rey blanco suele entrar por d4 y c5.',
        ),
        arrows: arrows('route', 'e2d3 d3d4 d4c5'),
        marks: marks('key', 'd4 c5 e5'),
      },
      {
        kind: 'puzzle',
        ...BT_BXC6,
        text: l('White to play. Force a structural imbalance before Black completes development.', 'Juegan blancas. Obliga a un desequilibrio estructural antes de que las negras completen el desarrollo.'),
        moves: uci(BT_BXC6.fen, 'Bxc6+ bxc6'),
        why: l(
          'Bxc6+ concedes the bishop pair for a concrete reason: Black’s b-pawn has to leave the b-file, and the pawn on c6 sits on the open c-file as a permanent pressure point, with White ahead in the race to use it.',
          'Axc6+ concede la pareja de alfiles por una razón concreta: el peón b negro tiene que abandonar la columna b, y el peón de c6 queda sobre la columna c abierta como un punto de presión permanente, con las blancas ganando la carrera para explotarlo.',
        ),
        arrows: arrows('key', 'b5c6'),
        marks: marks('weak', 'c6 c7'),
      },
      {
        kind: 'puzzle',
        ...BT_E5,
        text: l('White to play. Create the second weakness with a central break.', 'Juegan blancas. Crea la segunda debilidad con una ruptura central.'),
        moves: uci(BT_E5.fen, 'e5 fxe5 dxe5'),
        why: l(
          'The passed a-pawn is already one weakness. e5 opens the kingside and fixes or removes the f6 pawn, so Black must defend on both wings instead of blockading one pawn.',
          'El peón pasado de a ya es una debilidad. e5 abre el flanco de rey y fija o elimina el peón f6, de modo que las negras deben defender ambos flancos en vez de bloquear un solo peón.',
        ),
        arrows: arrows('key', 'e4e5 d4e5'),
        marks: marks('weak', 'f6 h6'),
      },
      {
        kind: 'puzzle',
        ...IVK_RECAPTURE,
        text: l('White to play. Black has just exchanged on e5: choose the recapture that fits the space advantage.', 'Juegan blancas. Las negras acaban de cambiar en e5: elige la recaptura acorde con la ventaja de espacio.'),
        moves: uci(IVK_RECAPTURE.fen, 'dxe5 Bb5'),
        why: l(
          'dxe5 keeps the f-file closed and denies Black cheap rook exchanges. With more space, fewer open files favor the stronger side; the king gains the d4-c5 route instead.',
          'dxe5 mantiene cerrada la columna f y niega cambios baratos de torres. Con más espacio, menos columnas abiertas favorecen al bando superior; además el rey gana la ruta d4-c5.',
        ),
        arrows: arrows('key', 'd4e5 e3d4'),
        marks: marks('key', 'd4 c5'),
      },
      {
        kind: 'puzzle',
        ...IVK_A5,
        text: l('White to play. Improve the queenside clamp before invading.', 'Juegan blancas. Mejora la tenaza en el flanco de dama antes de invadir.'),
        moves: uci(IVK_A5.fen, 'a5 Kf7'),
        why: l(
          'a5 fixes b6 and c5 as invasion squares and takes more space exactly where Black has no counterplay. Only then do the knight and king penetrate.',
          'a5 fija b6 y c5 como casillas de invasión y gana más espacio justo donde las negras no tienen contrajuego. Solo después penetran el caballo y el rey.',
        ),
        arrows: arrows('key', 'a4a5'),
        marks: marks('key', 'b6 c5'),
      },
      {
        kind: 'puzzle',
        ...IVK_KC5,
        text: l('White to play. Where does the king go in this ending?', 'Juegan blancas. ¿Adónde va el rey en este final?'),
        moves: uci(IVK_KC5.fen, 'Kc5 Nxg3'),
        why: l(
          'The king belongs in front of the pieces, on c5 and then b6, attacking the queenside weaknesses. Material count matters less than entry squares: Black’s knight can win a pawn and still be too late.',
          'El rey pertenece delante de las piezas, a c5 y luego b6, atacando las debilidades del flanco de dama. El material importa menos que las casillas de entrada: el caballo negro puede ganar un peón y aun así llegar tarde.',
        ),
        arrows: arrows('key', 'd4c5 c5b6'),
        marks: marks('key', 'c5 b6'),
      },
      {
        kind: 'quiz',
        ...BT_COPY,
        text: l('What is Black’s healthiest endgame plan against the Exchange Slav?', '¿Cuál es el plan de final más sano de las negras contra la Eslava de los Cambios?'),
        options: [
          l('Contest the c-file and use a central break at the right moment', 'Disputar la columna c y usar una ruptura central en el momento justo'),
          l('Copy White’s moves for as long as possible; symmetry must be safe', 'Copiar las jugadas blancas el mayor tiempo posible; la simetría debe ser segura'),
          l('Exchange every piece immediately, even if White enters c6 first', 'Cambiar todas las piezas de inmediato, aunque las blancas entren antes en c6'),
        ],
        answer: 0,
        why: l(
          'The defender needs an imbalance, not imitation. ...Bd7 and ...Rc8 contest the file, while ...e5 at the right moment changes the pawn structure before White’s extra tempo becomes a permanent bind.',
          'El defensor necesita un desequilibrio, no imitación. ...Ad7 y ...Tc8 disputan la columna, mientras que ...e5 en el momento justo cambia la estructura antes de que el tempo extra blanco se vuelva una tenaza permanente.',
        ),
        marks: marks('key', 'c8 e5'),
      },
    ],
  },
  {
    id: 'endgame-structures-central-majority',
    category: 'endgames',
    side: 'w',
    title: l('Central majority against queenside majority', 'Mayoría central contra mayoría de flanco de dama'),
    intro: l(
      'Queen’s Gambit, Grünfeld and Catalan endings often leave White with central pawns against Black’s queenside majority. The central mass is powerful while pieces remain, but the outside majority is a long-term asset if play simplifies too far.',
      'Los finales del Gambito de Dama, la Grünfeld y la Catalana suelen dejar peones centrales blancos contra una mayoría de flanco de dama negra. La masa central es poderosa mientras quedan piezas, pero la mayoría exterior es un valor a largo plazo si la posición se simplifica demasiado.',
    ),
    steps: [
      {
        kind: 'concept',
        ...RS_MAJORITY,
        text: l(
          'White’s d- and e-pawns control the centre; Black’s a- and b-pawns are the queenside majority. The central majority supports piece play, e4-e5 and a kingside pawn storm. Black must make the queenside majority move before White’s king and pawns dominate the centre.',
          'Los peones d y e blancos controlan el centro; los peones a y b negros forman la mayoría del flanco de dama. La mayoría central apoya el juego de piezas, e4-e5 y el avance de peones del flanco de rey. Las negras deben poner en marcha su mayoría antes de que el rey y los peones blancos dominen el centro.',
        ),
        arrows: arrows('plan', 'e4e5 f2f4 g2g4'),
        marks: marks('key', 'd4 e4'),
      },
      {
        kind: 'concept',
        ...TU_MAJORITY,
        text: l(
          'The Grünfeld version is sharper: Black’s a- and b-pawns can become a real passed-pawn machine after the pieces disappear. White must use piece pressure and the central majority first. Winning a pawn too early can cost the initiative and let the outside majority start running.',
          'La versión Grünfeld es más aguda: los peones a y b negros pueden convertirse en una máquina de peones pasados si desaparecen las piezas. Las blancas deben usar primero la presión de piezas y la mayoría central. Ganar un peón demasiado pronto puede costar la iniciativa y dejar rodar la mayoría exterior.',
        ),
        arrows: arrows('plan', 'd4d5 e3e4'),
        marks: marks('weak', 'd6 f6'),
      },
      {
        kind: 'puzzle',
        ...RS_KXD2,
        text: l('White to play. Queens have just been exchanged: how should you recapture?', 'Juegan blancas. Las damas acaban de cambiarse: ¿cómo recapturas?'),
        moves: uci(RS_KXD2.fen, 'Kxd2 O-O'),
        why: l(
          'Kxd2 is exactly where the king belongs in this ending: near the centre, defending c3/e3 and ready for e3 or c2. Nxd2? keeps a castling option, but castling would only send the king away from the real battlefield.',
          'Rxd2 es exactamente donde pertenece el rey en este final: cerca del centro, defendiendo c3/e3 y listo para e3 o c2. ¿Cxd2? conserva la opción de enrocar, pero enrocar solo lo alejaría del verdadero campo de batalla.',
        ),
        arrows: arrows('key', 'e1d2 d2e3'),
        marks: marks('key', 'd2 e3'),
      },
      {
        kind: 'puzzle',
        ...RS_NE5,
        text: l('White to play. Find the central piece move that prepares the pawn storm.', 'Juegan blancas. Encuentra la jugada central de pieza que prepara el avance de peones.'),
        moves: uci(RS_NE5.fen, 'Ne5 Bd7'),
        why: l(
          'Ne5 dominates the centre, eyes c6 and f7 and clears the way for f4, g4 and g5. The majority becomes dangerous when pieces force Black to react first.',
          'Ce5 domina el centro, apunta a c6 y f7 y despeja el camino para f4, g4 y g5. La mayoría se vuelve peligrosa cuando las piezas obligan primero a las negras a reaccionar.',
        ),
        arrows: arrows('key', 'f3e5 g2g4'),
        marks: marks('key', 'e5 f7'),
      },
      {
        kind: 'puzzle',
        ...RS_G4,
        text: l('White to play. Black’s pieces are tied up on the queenside: start the other wing.', 'Juegan blancas. Las piezas negras están atadas al flanco de dama: activa el otro flanco.'),
        moves: uci(RS_G4.fen, 'g4 h6 f4'),
        why: l(
          'g4 and f4 use the central/kingside majority directly. The pawn storm drives the knight away, opens files and creates a second weakness while Black is still defending the queenside.',
          'g4 y f4 usan directamente la mayoría central y de rey. El avance expulsa al caballo, abre columnas y crea una segunda debilidad mientras las negras aún defienden el flanco de dama.',
        ),
        arrows: arrows('key', 'g2g4 f2f4 g4g5'),
        marks: marks('weak', 'h6 f7'),
      },
      {
        kind: 'puzzle',
        ...TU_BG3,
        text: l('White to play. You can win material, but the pressure is worth more: choose the quiet improvement.', 'Juegan blancas. Puedes ganar material, pero la presión vale más: elige la mejora silenciosa.'),
        moves: uci(TU_BG3.fen, 'Bg3'),
        why: l(
          'Bg3 keeps every piece active and leaves Black tied to the weak dark squares. Grabbing material releases the pressure and gives the queenside majority time to become counterplay.',
          'Ag3 mantiene activas todas las piezas y deja a las negras atadas a las casillas negras débiles. Capturar material libera la presión y da tiempo a que la mayoría de flanco de dama se convierta en contrajuego.',
        ),
        arrows: arrows('key', 'h4g3'),
        marks: marks('weak', 'd6 f6'),
      },
      {
        kind: 'puzzle',
        ...TU_G4,
        text: l('White to play. Put the central majority in motion.', 'Juegan blancas. Pon en marcha la mayoría central.'),
        moves: uci(TU_G4.fen, 'g4 b5 gxf5'),
        why: l(
          'White cannot stop Black’s queenside majority forever, so the centre must move. g4 and gxf5 open lines and create connected central passed pawns before the outside pawns decide the race.',
          'Las blancas no pueden frenar para siempre la mayoría de flanco de dama, así que el centro debe moverse. g4 y gxf5 abren líneas y crean peones pasados centrales ligados antes de que los peones exteriores decidan la carrera.',
        ),
        arrows: arrows('key', 'g2g4 g4f5 d4d5'),
        marks: marks('key', 'd4 e3'),
      },
      {
        kind: 'quiz',
        ...RS_MAJORITY,
        text: l('With a central majority against a queenside majority, what is the correct endgame plan?', 'Con mayoría central contra mayoría de flanco de dama, ¿cuál es el plan correcto de final?'),
        options: [
          l('Centralize, keep pieces active and move the central pawns in time', 'Centralizar, mantener piezas activas y mover a tiempo los peones centrales'),
          l('Exchange every piece: the central majority always wins a pure pawn ending', 'Cambiar todas las piezas: la mayoría central siempre gana el final de peones'),
          l('Ignore the centre and rush the king to the a-file', 'Ignorar el centro y correr con el rey a la columna a'),
        ],
        answer: 0,
        why: l(
          'The central majority is dynamic: it needs pieces, space and timely pawn advances. If everything disappears, the far-advanced outside majority often becomes the decisive asset instead.',
          'La mayoría central es dinámica: necesita piezas, espacio y avances de peones a tiempo. Si todo desaparece, la mayoría exterior alejada suele convertirse en el factor decisivo.',
        ),
        marks: marks('key', 'd4 e4'),
      },
    ],
  },
  {
    id: 'endgame-structures-maroczy-hedgehog',
    category: 'endgames',
    title: l('Maroczy Bind and Hedgehog: when the small centre bites back', 'Maroczy y Erizo: cuándo contraataca el centro pequeño'),
    intro: l(
      'The Sicilian Defence, Beat the Sicilian, the English Opening and Beat the English all produce Maroczy and Hedgehog structures. White’s c4-e4 bind restricts ...d5 and ...b5; Black’s small centre is passive only until one of those breaks lands.',
      'La Defensa Siciliana, Contra la Siciliana, la Apertura Inglesa y Contra la Inglesa producen estructuras Maroczy y de Erizo. La tenaza c4-e4 blanca restringe ...d5 y ...b5; el centro pequeño negro solo es pasivo hasta que una de esas rupturas funciona.',
    ),
    steps: [
      {
        kind: 'concept',
        ...GL_BIND,
        text: l(
          'The pawns on c4 and e4 are the bind: c4 controls b5 and d5, e4 controls d5 and f5. Black must prepare a break with pieces, not with wishful thinking: pressure on the c-file, ...a6 and only then ...b5, or sometimes ...f5. If White exchanges queens, the space advantage usually survives the ending.',
          'Los peones de c4 y e4 forman la tenaza: c4 controla b5 y d5, y e4 controla d5 y f5. Las negras deben preparar una ruptura con piezas, no con ilusiones: presión en la columna c, ...a6 y solo entonces ...b5, o a veces ...f5. Si las blancas cambian damas, la ventaja de espacio suele sobrevivir al final.',
        ),
        arrows: arrows('plan', 'b7b5 f7f5'),
        marks: marks('key', 'd5 b5 c4 e4'),
      },
      {
        kind: 'concept',
        ...LG_HEDGEHOG,
        text: l(
          'The Hedgehog adds black pawns on a6, b6, d6 and e6. White attacks the smallest target, d6, quickly: Rd1, Ng5-e4, Be3 and sometimes Qb6. Black should not move the spines without a reason; the equalizing moment is a concrete ...b5 or ...d5 break.',
          'El Erizo añade peones negros en a6, b6, d6 y e6. Las blancas atacan rápido el objetivo más pequeño, d6: Td1, Cg5-e4, Ae3 y a veces Db6. Las negras no deben mover las púas sin motivo; el momento de igualar es una ruptura concreta ...b5 o ...d5.',
        ),
        arrows: arrows('plan', 'f1d1 f3g5 g5e4'),
        marks: marks('weak', 'd6 b6'),
      },
      {
        kind: 'puzzle',
        ...GL_ND5,
        text: l('White to play. Use the bind’s key square before Black’s break gathers speed.', 'Juegan blancas. Usa la casilla clave de la tenaza antes de que la ruptura negra gane velocidad.'),
        moves: uci(GL_ND5.fen, 'Nd5 Qxd2 Rxd2'),
        why: l(
          'Nd5 attacks the queen and welcomes the queenless position. The c4-e4 bind does not disappear with the queens: Black still has less space and both ...b5 and ...d5 remain difficult.',
          'Cd5 ataca a la dama y acepta la posición sin damas. La tenaza c4-e4 no desaparece con las damas: las negras siguen con menos espacio y tanto ...b5 como ...d5 siguen siendo difíciles.',
        ),
        arrows: arrows('key', 'c3d5'),
        marks: marks('key', 'd5 b5'),
      },
      {
        kind: 'puzzle',
        ...KG_QF3,
        text: l('White to play. Challenge Black’s active queen without fearing the endgame.', 'Juegan blancas. Desafía a la dama negra activa sin temer el final.'),
        moves: uci(KG_QF3.fen, 'Qf3 Qxf3+ Nxf3'),
        why: l(
          'Qf3 forces Black to decide. After Qxf3+ Nxf3 White loses the queens but keeps the space, the better minor pieces and the pressure against d6; that is why the exchange is acceptable.',
          'Df3 obliga a las negras a decidir. Tras Dxf3+ Cxf3 las blancas pierden las damas, pero conservan el espacio, las mejores piezas menores y la presión contra d6; por eso el cambio es aceptable.',
        ),
        arrows: arrows('key', 'e3f3 d4f3'),
        marks: marks('weak', 'd6'),
      },
      {
        kind: 'puzzle',
        ...LG_NG5,
        text: l('White to play. Hit the Hedgehog before it finishes coordinating.', 'Juegan blancas. Golpea al Erizo antes de que termine de coordinarse.'),
        moves: uci(LG_NG5.fen, 'Ng5 Bxg2 Kxg2'),
        why: l(
          'Ng5 starts the fast route to e4 and puts immediate pressure on the dark squares. The Hedgehog is resilient when fully developed, so White must create concrete targets before ...Qc7, ...Nbd7 and ...Rfd8 are all in place.',
          'Cg5 inicia la ruta rápida a e4 y presiona de inmediato las casillas negras. El Erizo es resistente cuando está desarrollado, así que las blancas deben crear objetivos concretos antes de que ...Dc7, ...Cbd7 y ...Tfd8 estén listos.',
        ),
        arrows: arrows('key', 'f3g5 g5e4'),
        marks: marks('weak', 'd6 e6'),
      },
      {
        kind: 'puzzle',
        ...LG_QB6,
        text: l('White to play. Invade the square Black’s Hedgehog pawn structure cannot cover.', 'Juegan blancas. Invade la casilla que la estructura de Erizo no puede cubrir.'),
        moves: uci(LG_QB6.fen, 'Qb6 Qxb6 Bxb6'),
        why: l(
          'Qb6 exploits the holes left by ...b6 and ...b5. Even after the queen exchange, Bxb6 keeps black tied to d6 and the queenside rather than allowing a comfortable regrouping.',
          'Db6 explota los huecos dejados por ...b6 y ...b5. Incluso tras el cambio de damas, Axb6 mantiene a las negras atadas a d6 y al flanco de dama en vez de permitirles reagruparse cómodamente.',
        ),
        arrows: arrows('key', 'd4b6 e3b6'),
        marks: marks('weak', 'b6 d6'),
      },
      {
        kind: 'puzzle',
        ...PK_B5,
        text: l('Black to play. The pieces are ready: choose the Hedgehog break.', 'Juegan negras. Las piezas están listas: elige la ruptura del Erizo.'),
        moves: uci(PK_B5.fen, 'b5 cxb5 Nxb5'),
        why: l(
          'Now ...b5 works because Black has pressure on the c-file and can recapture with a piece. Nxb5 activates the knight, opens the position for the rooks and turns the small centre into counterplay rather than a passive target.',
          'Ahora ...b5 funciona porque las negras presionan la columna c y pueden recapturar con pieza. Cxb5 activa el caballo, abre la posición para las torres y convierte el centro pequeño en contrajuego en lugar de un objetivo pasivo.',
        ),
        arrows: arrows('key', 'b6b5 a7b5'),
        marks: marks('key', 'b5 c4'),
      },
      {
        kind: 'quiz',
        ...LG_HEDGEHOG,
        text: l('When should Black play ...b5 or ...d5 in a Hedgehog or Maroczy structure?', '¿Cuándo deben las negras jugar ...b5 o ...d5 en una estructura de Erizo o Maroczy?'),
        options: [
          l('When the pieces make the recapture concrete', 'Cuando las piezas hacen concreta la recaptura'),
          l('As soon as possible, even if every piece is still on the back rank', 'Lo antes posible, aunque todas las piezas sigan en la última fila'),
          l('Never: the bind means both breaks are permanently impossible', 'Nunca: la tenaza hace que ambas rupturas sean imposibles para siempre'),
        ],
        answer: 0,
        why: l(
          'The bind makes premature breaks lose material or structure. The whole point of the Hedgehog is to stay solid until piece pressure makes ...b5 or ...d5 tactically justified.',
          'La tenaza hace que una ruptura prematura pierda material o estructura. La idea del Erizo es mantenerse sólido hasta que la presión de piezas justifique tácticamente ...b5 o ...d5.',
        ),
        marks: marks('key', 'b5 d5'),
      },
    ],
  },
  {
    id: 'endgame-structures-isolani-hanging',
    category: 'endgames',
    title: l('Isolani and hanging pawns in the endgame', 'Peón aislado y peones colgantes en el final'),
    intro: l(
      'The Queen’s Gambit, Beat the Queen’s Gambit, the English Opening and Beat the English often produce an isolated d-pawn or hanging c- and d-pawns. In the middlegame they give space; in the endgame their owner usually wants pieces on, while the defender wants them off.',
      'El Gambito de Dama, Contra el Gambito de Dama, la Apertura Inglesa y Contra la Inglesa producen a menudo un peón d aislado o peones colgantes c y d. En el medio juego dan espacio; en el final su dueño suele querer conservar piezas, mientras el defensor quiere cambiarlas.',
    ),
    steps: [
      {
        kind: 'concept',
        ...LP_ISOLANI,
        text: l(
          'White’s isolated d4 pawn controls c5 and e5 and supports active pieces. In an endgame those squares matter less than the pawn’s lack of pawn protection. The defender blockades on d5 and exchanges pieces; the isolani’s owner keeps pieces, uses the outposts or looks for a timely d4-d5 break.',
          'El peón aislado blanco de d4 controla c5 y e5 y apoya piezas activas. En un final esas casillas importan menos que la falta de protección por peones. El defensor bloquea en d5 y cambia piezas; el dueño del aislado conserva piezas, usa los puestos o busca una ruptura d4-d5 a tiempo.',
        ),
        arrows: arrows('route', 'd7d5 d4d5'),
        marks: marks('weak', 'd4').concat(marks('key', 'd5 c4 e4')),
      },
      {
        kind: 'concept',
        ...FV_HANGING,
        text: l(
          'Now Black has hanging pawns on c6 and d5. They are strong when mobile because they control central squares, but weak once fixed because neither pawn protects the other. Attack them, force one to advance, then occupy the blockade squares in front of them.',
          'Ahora las negras tienen peones colgantes en c6 y d5. Son fuertes cuando son móviles porque controlan casillas centrales, pero débiles cuando quedan fijos porque ninguno protege al otro. Atácalos, obliga a uno a avanzar y ocupa después las casillas de bloqueo delante de ellos.',
        ),
        arrows: arrows('route', 'e2d3 d3d4'),
        marks: marks('weak', 'c6 d5').concat(marks('key', 'c5 d4')),
      },
      {
        kind: 'puzzle',
        ...NF_QD5,
        text: l('Black to play. Neutralize White’s central pawn by choosing the right exchange.', 'Juegan negras. Neutraliza el peón central blanco eligiendo el cambio correcto.'),
        moves: uci(NF_QD5.fen, 'Qd5 Qxd5 Rxd5'),
        why: l(
          'Qd5 centralizes and forces the queens off. Without queens White has fewer ways to use the advanced central pawn dynamically, while Black’s rook and minor pieces can blockade and attack it.',
          'Dd5 centraliza y obliga a cambiar damas. Sin damas las blancas tienen menos maneras de usar dinámicamente el peón central avanzado, mientras la torre y las piezas menores negras pueden bloquearlo y atacarlo.',
        ),
        arrows: arrows('key', 'd7d5 d8d5'),
        marks: marks('key', 'd5'),
      },
      {
        kind: 'puzzle',
        ...LP_NXE3,
        text: l('Black to play. Which piece exchange leaves the isolani undefended in practice?', 'Juegan negras. ¿Qué cambio de piezas deja el peón aislado indefendible en la práctica?'),
        moves: uci(LP_NXE3.fen, 'Nxe3 Bxe3 Kd5'),
        why: l(
          'Nxe3 removes the knight, the piece that could best fight for c4, e4 and the queenside. After Bxe3 the black king reaches d5, directly in front of the isolated pawn, and White is left passive.',
          'Cxe3 elimina el caballo, la pieza que mejor luchaba por c4, e4 y el flanco de dama. Tras Axe3 el rey negro llega a d5, justo delante del peón aislado, y las blancas quedan pasivas.',
        ),
        arrows: arrows('key', 'c4e3 c6d5'),
        marks: marks('key', 'd5').concat(marks('weak', 'd4')),
      },
      {
        kind: 'puzzle',
        ...FV_NXC6,
        text: l('White to play. Transform the black pawn structure into a fixed target.', 'Juegan blancas. Transforma la estructura de peones negra en un objetivo fijo.'),
        moves: uci(FV_NXC6.fen, 'Nxc6 Rc8 Rc5'),
        why: l(
          'Nxc6 starts the transformation. After Rc8 Rc5 the recapture ...bxc6 leaves Black with hanging pawns on c6 and d5, fixed in place and pressured along the c-file.',
          'Cxc6 inicia la transformación. Tras Tc8 Tc5, la recaptura ...bxc6 deja a las negras con peones colgantes en c6 y d5, fijos y presionados en la columna c.',
        ),
        arrows: arrows('key', 'd4c6 c1c5'),
        marks: marks('weak', 'c6 d5'),
      },
      {
        kind: 'puzzle',
        ...FV_RA5,
        text: l('White to play. Tie Black down before bringing your own king forward.', 'Juegan blancas. Ata a las negras antes de sacar adelante tu propio rey.'),
        moves: uci(FV_RA5.fen, 'Ra5 Ra8 Kd4'),
        why: l(
          'Ra5 attacks the a6 pawn and forces Black’s rook into passive defence. Only after fixing that weakness does the king walk to d4, where it blockades and attacks the hanging pawns.',
          'Ta5 ataca el peón a6 y obliga a la torre negra a defender pasivamente. Solo después de fijar esa debilidad el rey camina a d4, donde bloquea y ataca los peones colgantes.',
        ),
        arrows: arrows('key', 'c5a5 d3d4'),
        marks: marks('weak', 'a6 c6 d5'),
      },
      {
        kind: 'puzzle',
        ...PB_BXE5,
        text: l('White to play. Reduce the defenders of the hanging pawns, then hit them on the file.', 'Juegan blancas. Reduce los defensores de los peones colgantes y luego atácales en la columna.'),
        moves: uci(PB_BXE5.fen, 'Bxe5 Bxe5 Rfc1'),
        why: l(
          'Bxe5 removes one pair of minor pieces. The fewer pieces Black has, the less dynamic the hanging pawns become; Rfc1 immediately puts the c6 pawn under lasting pressure.',
          'Axe5 elimina un par de piezas menores. Cuantas menos piezas tengan las negras, menos dinámicos son los peones colgantes; Tfc1 presiona de inmediato y de forma duradera el peón c6.',
        ),
        arrows: arrows('key', 'd4e5 f1c1'),
        marks: marks('weak', 'c6 d5'),
      },
      {
        kind: 'quiz',
        ...FV_HANGING,
        text: l('What is the usual endgame rule when playing against an isolani or hanging pawns?', '¿Cuál es la regla habitual de final cuando juegas contra un peón aislado o peones colgantes?'),
        options: [
          l('Welcome piece exchanges, then blockade and attack the fixed pawns', 'Aceptar los cambios de piezas, luego bloquear y atacar los peones fijos'),
          l('Keep every piece on the board so the pawns gain more support', 'Conservar todas las piezas para que esos peones tengan más apoyo'),
          l('Let them advance automatically; advanced pawns are always weaker', 'Dejar que avancen automáticamente; los peones avanzados siempre son más débiles'),
        ],
        answer: 0,
        why: l(
          'These pawns are dynamic while pieces give them activity. Simplification exposes the fact that they cannot be protected by other pawns; then a blockade and direct pressure decide.',
          'Estos peones son dinámicos mientras las piezas les dan actividad. La simplificación expone que no pueden ser protegidos por otros peones; después deciden el bloqueo y la presión directa.',
        ),
        marks: marks('weak', 'c6 d5'),
      },
    ],
  },
  {
    id: 'endgame-structures-two-bishops-catalan',
    category: 'endgames',
    side: 'w',
    title: l('Two bishops and the Catalan bishop', 'La pareja de alfiles y el alfil catalán'),
    intro: l(
      'Nimzo-Indian, Queen’s Gambit and Catalan endings often revolve around the bishop pair. In the Catalan Opening and Beat the Catalan, the g2 bishop is the system’s long-term asset: it keeps pressing the queenside even after the queens disappear.',
      'Los finales de la Nimzoindia, el Gambito de Dama y la Catalana giran a menudo en torno a la pareja de alfiles. En la Apertura Catalana y en Contra la Catalana, el alfil de g2 es el valor a largo plazo del sistema: sigue presionando el flanco de dama incluso cuando desaparecen las damas.',
    ),
    steps: [
      {
        kind: 'concept',
        ...KB_BISHOPS,
        text: l(
          'The queens are gone, yet White’s two bishops are a real endgame advantage because the position is open and both wings matter. The method is restriction first: fix a7, limit Black’s bishop, centralize the king and only then advance the pawns.',
          'Las damas se han ido, pero la pareja de alfiles blanca es una ventaja real de final porque la posición es abierta y ambos flancos importan. El método es primero restringir: fijar a7, limitar el alfil negro, centralizar el rey y solo después avanzar los peones.',
        ),
        arrows: arrows('plan', 'b4b5 d2c3 c3b4'),
        marks: marks('weak', 'a7').concat(marks('key', 'c4 d3')),
      },
      {
        kind: 'concept',
        ...GM_CATALAN,
        text: l(
          'The Catalan bishop on g2 is not just an opening piece. With the queens off it still looks at b7 and c6 down the long diagonal, so every Black queenside move creates holes, and it backs the knight jumps to b5. Do not exchange it casually unless the concrete gain is clear.',
          'El alfil catalán de g2 no es solo una pieza de apertura. Sin damas sigue mirando b7 y c6 por la gran diagonal, de modo que cada avance negro del flanco de dama crea huecos, y apoya los saltos del caballo a b5. No lo cambies a la ligera salvo que la ganancia concreta sea clara.',
        ),
        arrows: arrows('plan', 'g2b7 d4b5'),
        marks: marks('weak', 'b7 c6'),
      },
      {
        kind: 'puzzle',
        ...KB_QB4,
        text: l('White to play. Choose the transition into the ending that suits the bishop pair.', 'Juegan blancas. Elige la transición al final que conviene a la pareja de alfiles.'),
        moves: uci(KB_QB4.fen, 'Qb4 Qxb4 axb4'),
        why: l(
          'Qb4 invites the queen exchange. With fewer pieces to attack or defend dynamically, Black’s structural defects and White’s two bishops become more important.',
          'Db4 invita al cambio de damas. Con menos piezas para atacar o defender dinámicamente, los defectos estructurales negros y la pareja de alfiles blanca pesan más.',
        ),
        arrows: arrows('key', 'b3b4 a3b4'),
        marks: marks('key', 'b4 c4'),
      },
      {
        kind: 'puzzle',
        ...KB_B5,
        text: l('White to play. Fix the queenside weakness before manoeuvring further.', 'Juegan blancas. Fija la debilidad del flanco de dama antes de seguir maniobrando.'),
        moves: uci(KB_B5.fen, 'b5 Rfc8 Rhc1'),
        why: l(
          'b5 prevents ...a6, fixes a7 backward and restricts the black bishop. The bishops need stable targets; this pawn move creates one before the rooks dispute the c-file.',
          'b5 impide ...a6, fija a7 como peón retrasado y restringe el alfil negro. Los alfiles necesitan objetivos estables; este avance crea uno antes de que las torres disputen la columna c.',
        ),
        arrows: arrows('key', 'b4b5 h1c1'),
        marks: marks('weak', 'a7'),
      },
      {
        kind: 'puzzle',
        ...KB_KB4,
        text: l('White to play. Where does the king belong in this bishop-pair ending?', 'Juegan blancas. ¿Dónde pertenece el rey en este final con pareja de alfiles?'),
        moves: uci(KB_KB4.fen, 'Kb4 h6'),
        why: l(
          'The king is an active piece. Kb4 supports the queenside pawn mass, attacks the dark squares and frees the bishops to switch wings; hiding it would concede the centre to Black.',
          'El rey es una pieza activa. Rb4 apoya la masa de peones del flanco de dama, ataca las casillas negras y libera a los alfiles para cambiar de flanco; esconderlo concedería el centro a las negras.',
        ),
        arrows: arrows('key', 'c3b4'),
        marks: marks('key', 'b4 c5'),
      },
      {
        kind: 'puzzle',
        ...AF_EXD5,
        text: l('White to play. Transform the centre so the bishops gain scope.', 'Juegan blancas. Transforma el centro para que los alfiles ganen alcance.'),
        moves: uci(AF_EXD5.fen, 'exd5 Nc5 Bf5'),
        why: l(
          'exd5 is more than a recapture: it creates a passed d-pawn, clears the e-file and opens long diagonals. Bishops become stronger when the centre stops blocking them.',
          'exd5 es más que una recaptura: crea un peón pasado de d, limpia la columna e y abre grandes diagonales. Los alfiles ganan fuerza cuando el centro deja de bloquearlos.',
        ),
        arrows: arrows('key', 'e4d5 d3f5'),
        marks: marks('key', 'd5 f5'),
      },
      {
        kind: 'puzzle',
        ...GM_BE3,
        text: l('White to play. Preserve the bishop pair, then exploit the queenside holes.', 'Juegan blancas. Conserva la pareja de alfiles y explota después los huecos del flanco de dama.'),
        moves: uci(GM_BE3.fen, 'Be3 Na6 Ndb5'),
        why: l(
          'Be3 keeps both bishops instead of letting ...g5 force a concession. Once Black’s queenside pieces have moved, Ndb5 uses the b5 outpost with the Catalan bishop watching from g2.',
          'Ae3 conserva ambos alfiles en vez de permitir que ...g5 fuerce una concesión. Cuando las piezas negras del flanco de dama se han movido, Cdb5 usa el puesto b5 con el alfil catalán vigilando desde g2.',
        ),
        arrows: arrows('key', 'f4e3 d4b5'),
        marks: marks('key', 'b5 g2'),
      },
      {
        kind: 'quiz',
        ...KB_BISHOPS,
        text: l('With the bishop pair in an endgame, which exchange policy is normally correct?', 'Con la pareja de alfiles en un final, ¿qué política de cambios suele ser correcta?'),
        options: [
          l('Keep your bishops; trade heavy pieces or their remaining bishop', 'Conserva tus alfiles; cambia piezas pesadas o su alfil restante'),
          l('Trade one bishop for a knight automatically; two knights are easier to calculate', 'Cambiar automáticamente un alfil por un caballo; dos caballos son más fáciles de calcular'),
          l('Avoid every exchange, even a clearly winning bishop trade', 'Evitar todos los cambios, incluso un cambio de alfiles claramente ganador'),
        ],
        answer: 0,
        why: l(
          'The bishop pair grows with open diagonals and fewer opposing minor pieces. But it is not a religion: a concrete bishop exchange is good when it wins material or removes the defender of a decisive target.',
          'La pareja de alfiles crece con diagonales abiertas y menos piezas menores rivales. Pero no es una religión: un cambio concreto de alfil es bueno si gana material o elimina al defensor de un objetivo decisivo.',
        ),
        marks: marks('key', 'c4 d3'),
      },
    ],
  },
]
