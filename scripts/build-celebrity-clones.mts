// Builds public/data/celebrity-clones.json: pre-built "celebrity" clones of famous players,
// learned offline from 100+ public games each (newest games first, up to CELEB_CAP_GAMES),
// plus an engine error pass over CELEB_ENGINE_GAMES games per player.
//   npm run data:celebrity-clones
//   CELEB_PLAYERS=nakamura CELEB_CAP_GAMES=20 CELEB_DEPTH=8 npm run data:celebrity-clones   (proof run)
//   CELEB_PLAYERS=nakamura,carlsen npm run data:celebrity-clones          (subset; argv keys also work)
// Re-running is resumable: players already complete in the output file are skipped
// (CELEB_FORCE=1 rebuilds them). Each finished player is written out atomically, so an
// interrupted bake keeps whatever finished.
//
// Reuse: the book, the error counting and the typical rating are the app's own
// (src/features/clone/clone.ts); the chess.com/Lichess fetchers and the PGN splitter are the
// app's import fetchers (src/features/import/sources.ts), imported directly. The engine is
// the npm `stockfish` package (lite-single WASM) run as a child node process per worker:
// several in-process instances are unreliable and would block the event loop during a
// search, while a child process per worker gives true parallelism and a clean kill.
// UCI score parsing mirrors src/engine/engine.ts `parseInfo` (white-perspective cp).
//
// Env: CELEB_CAP_GAMES (300) · CELEB_ENGINE_GAMES (100) · CELEB_DEPTH (12) ·
// CELEB_MOVETIME (400) · CELEB_WORKERS (6) · CELEB_MAX_MONTHS (36 chess.com months scanned) ·
// CELEB_OUT (public/data/celebrity-clones.json) · CELEB_PLAYERS (comma keys) ·
// CELEB_FORCE (1 rebuilds complete players) · CELEB_CACHE_DIR (.celebrity-cache)
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { inflateRawSync } from 'node:zlib'
import { Chess } from 'chess.js'
import {
  buildBook,
  emptyErrors,
  errorsFromEngine,
  sideOf,
  typicalElo,
  type CloneGame,
  type CloneErrors,
} from '../src/features/clone/clone'
import { parseInfo, type Engine, type PvLine, type SearchResult } from '../src/engine/engine'
import { START_FEN } from '../src/chess/util'
import {
  NotFoundError,
  RateLimitError,
  chesscomArchives,
  chesscomMonth,
  lichessGames,
  pgnDate,
  pgnIdentity,
  splitPgn,
  type RemoteGame,
} from '../src/features/import/sources'

const require_ = createRequire(import.meta.url)
const stockfish = require_('stockfish') as { findEngine: (kind: string) => string }
const ENGINE_BIN = stockfish.findEngine('lite-single')

const intEnv = (name: string, def: number) => {
  const v = Number(process.env[name])
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : def
}
const CAP_GAMES = intEnv('CELEB_CAP_GAMES', 300)
const ENGINE_GAMES = intEnv('CELEB_ENGINE_GAMES', 100)
const DEPTH = intEnv('CELEB_DEPTH', 12)
const MOVETIME = intEnv('CELEB_MOVETIME', 400)
const WORKERS = Math.min(16, intEnv('CELEB_WORKERS', 6))
const MAX_MONTHS = intEnv('CELEB_MAX_MONTHS', 36)
const OUT = process.env.CELEB_OUT ?? 'public/data/celebrity-clones.json'
const CACHE_DIR = process.env.CELEB_CACHE_DIR ?? '.celebrity-cache'
const FORCE = process.env.CELEB_FORCE === '1' || process.argv.includes('--force')
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const PHASES = ['opening', 'middlegame', 'endgame'] as const

// --- roster -------------------------------------------------------------------
// Source decision: PGN Mentor OTB zips (pgnmentor.com/players/<File>.zip) for every covered
// player — real classical style, not online blitz/bullet — and chess.com only for the two
// Turkish prodigies who have no PGN file. All handles/files verified Dec 2026 (chess.com
// titled-GM list + archives, pgnmentor index); naive look-alike usernames are often
// squatters, so do not "fix" these by guessing. Newest games first everywhere (PGN games
// are sorted by date descending before capping). `eloFallback` is a rounded career estimate
// used only when a player's games carry no WhiteElo/BlackElo ratings.

export type CelebSource = 'chesscom' | 'lichess' | 'pgn'

export interface CelebPlayer {
  key: string
  name: string
  source: CelebSource
  /** chess.com/Lichess handle, or the PGN file key for 'pgn' */
  username: string
  /** PGN collection (zip or text), for source 'pgn' */
  pgnUrl?: string
  /** canonical "First Last" names for matching PGN White/Black headers */
  pgnNames?: string[]
  eloFallback?: number
}

const pgn = (file: string, names: string[], eloFallback?: number): Pick<CelebPlayer, 'pgnUrl' | 'pgnNames' | 'eloFallback'> => ({
  pgnUrl: `https://www.pgnmentor.com/players/${file}.zip`,
  pgnNames: names,
  eloFallback,
})

export const ROSTER: CelebPlayer[] = [
  { key: 'carlsen', name: 'Magnus Carlsen', source: 'pgn', username: 'carlsen', ...pgn('Carlsen', ['Magnus Carlsen'], 2800) },
  { key: 'nakamura', name: 'Hikaru Nakamura', source: 'pgn', username: 'nakamura', ...pgn('Nakamura', ['Hikaru Nakamura'], 2750) },
  { key: 'caruana', name: 'Fabiano Caruana', source: 'pgn', username: 'caruana', ...pgn('Caruana', ['Fabiano Caruana'], 2750) },
  { key: 'firouzja', name: 'Alireza Firouzja', source: 'pgn', username: 'firouzja', ...pgn('Firouzja', ['Alireza Firouzja'], 2750) },
  { key: 'gukesh', name: 'Gukesh D', source: 'pgn', username: 'gukesh', ...pgn('Gukesh', ['Dommaraju Gukesh', 'Gukesh Dommaraju', 'Gukesh D'], 2700) },
  { key: 'pragg', name: 'Praggnanandhaa', source: 'pgn', username: 'pragg', ...pgn('Praggnanandhaa', ['Praggnanandhaa Rameshbabu', 'Rameshbabu Praggnanandhaa'], 2650) },
  { key: 'nepo', name: 'Ian Nepomniachtchi', source: 'pgn', username: 'nepo', ...pgn('Nepomniachtchi', ['Ian Nepomniachtchi'], 2700) },
  { key: 'ding', name: 'Ding Liren', source: 'pgn', username: 'ding', ...pgn('Ding', ['Liren Ding', 'Ding Liren'], 2700) },
  { key: 'sindarov', name: 'Javokhir Sindarov', source: 'pgn', username: 'sindarov', ...pgn('Sindarov', ['Javokhir Sindarov'], 2650) },
  { key: 'giri', name: 'Anish Giri', source: 'pgn', username: 'giri', ...pgn('Giri', ['Anish Giri'], 2700) },
  { key: 'so', name: 'Wesley So', source: 'pgn', username: 'so', ...pgn('So', ['Wesley So'], 2700) },
  { key: 'aronian', name: 'Levon Aronian', source: 'pgn', username: 'aronian', ...pgn('Aronian', ['Levon Aronian'], 2700) },
  { key: 'erigaisi', name: 'Arjun Erigaisi', source: 'pgn', username: 'erigaisi', ...pgn('Erigaisi', ['Arjun Erigaisi'], 2700) },
  { key: 'kasparov', name: 'Garry Kasparov', source: 'pgn', username: 'kasparov', ...pgn('Kasparov', ['Garry Kasparov'], 2800) },
  { key: 'karpov', name: 'Anatoly Karpov', source: 'pgn', username: 'karpov', ...pgn('Karpov', ['Anatoly Karpov'], 2750) },
  { key: 'fischer', name: 'Bobby Fischer', source: 'pgn', username: 'fischer', ...pgn('Fischer', ['Robert Fischer', 'Bobby Fischer'], 2750) },
  { key: 'tal', name: 'Mikhail Tal', source: 'pgn', username: 'tal', ...pgn('Tal', ['Mikhail Tal'], 2700) },
  { key: 'capablanca', name: 'José Raúl Capablanca', source: 'pgn', username: 'capablanca', ...pgn('Capablanca', ['Jose Raul Capablanca'], 2700) },
  { key: 'alekhine', name: 'Alexander Alekhine', source: 'pgn', username: 'alekhine', ...pgn('Alekhine', ['Alexander Alekhine'], 2700) },
  { key: 'anand', name: 'Viswanathan Anand', source: 'pgn', username: 'anand', ...pgn('Anand', ['Viswanathan Anand'], 2750) },
  { key: 'kramnik', name: 'Vladimir Kramnik', source: 'pgn', username: 'kramnik', ...pgn('Kramnik', ['Vladimir Kramnik'], 2750) },
  { key: 'polgar', name: 'Judit Polgar', source: 'pgn', username: 'polgar', ...pgn('PolgarJ', ['Judit Polgar'], 2650) },
  { key: 'morphy', name: 'Paul Morphy', source: 'pgn', username: 'morphy', ...pgn('Morphy', ['Paul Morphy'], 2600) },
  { key: 'erdogmus', name: 'Yağız Kaan Erdoğmuş', source: 'chesscom', username: 'legendisback1' },
  { key: 'gurel', name: 'Ediz Gürel', source: 'chesscom', username: 'gurelediz' },
]

function selectPlayers(): CelebPlayer[] {
  const argvKeys = process.argv.slice(2).filter((a) => !a.startsWith('--'))
  const envKeys = (process.env.CELEB_PLAYERS ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  const keys = argvKeys.length ? argvKeys : envKeys
  if (!keys.length) return ROSTER
  const byKey = new Map(ROSTER.map((p) => [p.key, p]))
  const unknown = keys.filter((k) => !byKey.has(k))
  if (unknown.length) {
    console.error(`unknown player key(s): ${unknown.join(', ')}`)
    console.error(`known keys: ${ROSTER.map((p) => p.key).join(', ')}`)
    process.exit(2)
  }
  return keys.map((k) => byKey.get(k)!)
}

// --- node engine --------------------------------------------------------------
// One child process per worker, speaking UCI over stdio (the same protocol the app's
// worker wrapper uses). `search` matches the app Engine contract, except that the depth
// and movetime are the bake's configured ones: errorsFromEngine's own quick pass asks for
// depth 10 / 150 ms, and the offline quality bar here is depth 12 / 400 ms (env-tunable).

interface Waiter {
  pred: (line: string) => boolean
  res: (line: string) => void
  rej: (err: Error) => void
  timer: ReturnType<typeof setTimeout>
}

class NodeEngine {
  searches = 0
  searchMs = 0
  private child!: ReturnType<typeof spawn>
  private buf = ''
  private waiters: Waiter[] = []
  private searchHook: ((line: string) => void) | null = null
  private queue: Promise<unknown> = Promise.resolve()
  private readyPromise: Promise<void>
  private alive = false

  constructor(private depth: number, private movetime: number) {
    this.spawnChild()
    this.readyPromise = this.handshake()
    // surfaced through search(); this only keeps an early death from being unhandled
    this.readyPromise.catch(() => undefined)
  }

  private spawnChild() {
    this.child = spawn(process.execPath, [ENGINE_BIN], { stdio: ['pipe', 'pipe', 'pipe'] })
    this.alive = true
    this.child.on('exit', () => {
      this.alive = false
    })
    this.child.stderr?.on('data', () => undefined)
    this.child.stdout.on('data', (d: Buffer) => {
      this.buf += d.toString()
      let i
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, i).trim()
        this.buf = this.buf.slice(i + 1)
        if (line) this.emit(line)
      }
    })
  }

  private emit(line: string) {
    this.searchHook?.(line)
    if (!this.waiters.length) return
    const rest: Waiter[] = []
    for (const w of this.waiters) {
      if (w.pred(line)) {
        clearTimeout(w.timer)
        w.res(line)
      } else {
        rest.push(w)
      }
    }
    this.waiters = rest
  }

  private send(cmd: string) {
    this.child.stdin.write(cmd + '\n')
  }

  private waitFor(pred: (l: string) => boolean, timeoutMs: number, label: string): Promise<string> {
    return new Promise((res, rej) => {
      const w: Waiter = {
        pred,
        res,
        rej,
        timer: setTimeout(() => {
          this.waiters = this.waiters.filter((x) => x !== w)
          rej(new Error(`engine ${label} timed out`))
        }, timeoutMs),
      }
      this.waiters.push(w)
    })
  }

  private async handshake(): Promise<void> {
    this.send('uci')
    await this.waitFor((l) => l === 'uciok', 15000, 'uci')
    this.send('setoption name Hash value 32')
    this.send('isready')
    await this.waitFor((l) => l === 'readyok', 15000, 'isready')
  }

  /** Resolves when this engine can search. */
  ready(): Promise<void> {
    return this.readyPromise
  }

  private restart() {
    this.searchHook = null
    try {
      this.child.kill('SIGKILL')
    } catch {
      // already gone
    }
    this.spawnChild()
    this.readyPromise = this.handshake()
    this.readyPromise.catch(() => undefined)
    return this.readyPromise
  }

  close() {
    this.searchHook = null
    try {
      this.send('quit')
    } catch {
      // already gone
    }
    try {
      this.child.kill()
    } catch {
      // already gone
    }
  }

  search(fen: string, _opts?: { depth?: number; movetime?: number }): Promise<SearchResult> {
    void _opts
    const job = this.queue.then(() => this.runSearch(fen))
    this.queue = job.catch(() => undefined)
    return job
  }

  private async runSearch(fen: string): Promise<SearchResult> {
    if (!this.alive) await this.restart()
    else await this.readyPromise
    try {
      return await this.attempt(fen)
    } catch (first) {
      console.warn(`  engine search failed (${first instanceof Error ? first.message : String(first)}); restarting and retrying once`)
      await this.restart()
      return this.attempt(fen)
    }
  }

  private async attempt(fen: string): Promise<SearchResult> {
    const t0 = Date.now()
    const whiteToMove = fen.split(' ')[1] !== 'b'
    const lines = new Map<number, PvLine>()
    let lastDepth = 0
    let bestmove: string | null = null
    const timeoutMs = this.movetime * 4 + 10000
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.searchHook = null
        try {
          this.send('stop')
        } catch {
          // already gone
        }
        reject(new Error(`search timed out after ${timeoutMs} ms`))
      }, timeoutMs)
      this.searchHook = (line) => {
        if (line.startsWith('info') && line.includes(' pv ')) {
          const parsed = parseInfo(line, whiteToMove)
          if (parsed) {
            lines.set(parsed.multipv, parsed)
            if (parsed.multipv === 1 && parsed.depth > lastDepth) lastDepth = parsed.depth
          }
        } else if (line.startsWith('bestmove')) {
          const bm = line.split(' ')[1]
          bestmove = bm && bm !== '(none)' ? bm : null
          clearTimeout(timer)
          this.searchHook = null
          resolve()
        }
      }
      this.send(`position fen ${fen}`)
      this.send(`go depth ${this.depth} movetime ${this.movetime}`)
    })
    this.searches++
    this.searchMs += Date.now() - t0
    return { bestmove, lines: [...lines.values()].sort((a, b) => a.multipv - b.multipv), depth: lastDepth }
  }
}

// --- fetching games -----------------------------------------------------------

async function withRateLimitRetry<T>(label: string, fn: () => Promise<T>): Promise<T> {
  let delay = 2000
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn()
    } catch (e) {
      if (!(e instanceof RateLimitError) || attempt >= 4) throw e
      console.warn(`  ${label}: rate limited, retrying in ${delay} ms`)
      await sleep(delay)
      delay *= 3
    }
  }
}

/** Standard chess only: no Variant tag but "Standard", and no set-up position (as in clone.ts replay). */
function standardHeaders(h: Record<string, string | undefined>): boolean {
  if (h.Variant && !/^standard$/i.test(h.Variant.trim())) return false
  if (h.FEN && h.FEN !== START_FEN) return false
  return true
}

function isStandardPgn(pgnText: string): boolean {
  try {
    const c = new Chess()
    c.loadPgn(pgnText)
    return standardHeaders(c.getHeaders() as Record<string, string | undefined>)
  } catch {
    return false
  }
}

function fromRemote(g: RemoteGame, username: string): CloneGame | null {
  const color = sideOf(g.white, g.black, username)
  if (!color) return null
  return { pgn: g.pgn, color, rating: color === 'w' ? g.whiteElo : g.blackElo, date: g.date }
}

/** The month an archive URL (…/games/YYYY/MM) covers, in ms (as in src/features/clone/build.ts). */
function archiveMonth(url: string): { from: number; to: number } | null {
  const m = /\/(\d{4})\/(\d{2})$/.exec(url)
  if (!m) return null
  return { from: Date.UTC(Number(m[1]), Number(m[2]) - 1, 1), to: Date.UTC(Number(m[1]), Number(m[2]), 1) }
}

/** Newest chess.com months first, until the cap is met or MAX_MONTHS months were scanned. */
async function fetchChesscom(player: CelebPlayer): Promise<CloneGame[]> {
  const out: CloneGame[] = []
  const archives = await withRateLimitRetry(`${player.key} archives`, () => chesscomArchives(player.username))
  let scanned = 0
  for (const url of archives) {
    if (!archiveMonth(url)) continue
    if (scanned >= MAX_MONTHS || out.length >= CAP_GAMES) break
    scanned++
    // chess.com lists some months that 404 when fetched: a gap in their archive, not a reason to drop the player
    const games = await withRateLimitRetry(`${player.key} ${url}`, () => chesscomMonth(url)).catch((e) => {
      if (e instanceof NotFoundError) return []
      throw e
    })
    for (const g of games) {
      const game = fromRemote(g, player.username)
      if (game && isStandardPgn(game.pgn)) out.push(game)
      if (out.length >= CAP_GAMES) return out
    }
    console.log(`  ${player.key}: ${out.length} games (${scanned}/${MAX_MONTHS} months scanned)`)
  }
  return out
}

/** Newest Lichess pages first, until the cap is met or the pages run out. */
async function fetchLichess(player: CelebPlayer): Promise<CloneGame[]> {
  const out: CloneGame[] = []
  let until: number | undefined
  for (;;) {
    const page = await withRateLimitRetry(`${player.key} lichess`, () => lichessGames(player.username, until, undefined, 50))
    if (page.next !== undefined && until !== undefined && page.next >= until) break
    for (const g of page.games) {
      const game = fromRemote(g, player.username)
      if (game && isStandardPgn(game.pgn)) out.push(game)
      if (out.length >= CAP_GAMES) return out
    }
    console.log(`  ${player.key}: ${out.length} games`)
    if (page.next === undefined) break
    until = page.next
  }
  return out
}

// --- PGN collections (zip or plain text, cached under CACHE_DIR) --------------

function unzipToText(buf: Buffer): string {
  // minimal reader: central directory, stored (0) or deflated (8) entries, no zip64
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error('not a zip file (no end-of-central-directory record)')
  const total = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)
  const entries: { name: string; text: string }[] = []
  for (let n = 0; n < total; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('corrupt zip central directory')
    const method = buf.readUInt16LE(off + 10)
    const compSize = buf.readUInt32LE(off + 20)
    const nameLen = buf.readUInt16LE(off + 28)
    const extraLen = buf.readUInt16LE(off + 30)
    const commentLen = buf.readUInt16LE(off + 32)
    const localOff = buf.readUInt32LE(off + 42)
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen)
    if (compSize === 0xffffffff) throw new Error(`zip64 entry not supported: ${name}`)
    if (!name.endsWith('/')) {
      const lNameLen = buf.readUInt16LE(localOff + 26)
      const lExtraLen = buf.readUInt16LE(localOff + 28)
      const start = localOff + 30 + lNameLen + lExtraLen
      const raw = buf.subarray(start, start + compSize)
      const data = method === 0 ? raw : method === 8 ? inflateRawSync(raw) : null
      if (!data) throw new Error(`unsupported zip method ${method} for ${name}`)
      entries.push({ name, text: data.toString('utf8') })
    }
    off += 46 + nameLen + extraLen + commentLen
  }
  const pgns = entries.filter((e) => /\.pgn$/i.test(e.name))
  return (pgns.length ? pgns : entries).map((e) => e.text).join('\n')
}

async function fetchPgnText(player: CelebPlayer): Promise<string> {
  if (!player.pgnUrl) throw new Error(`${player.key}: no pgnUrl in roster`)
  mkdirSync(CACHE_DIR, { recursive: true })
  const isZip = /\.zip(\?.*)?$/i.test(player.pgnUrl)
  const dest = join(CACHE_DIR, `${player.key}${isZip ? '.zip' : '.pgn'}`)
  let buf: Buffer
  if (existsSync(dest)) {
    buf = readFileSync(dest)
  } else {
    const res = await fetch(player.pgnUrl, {
      headers: { 'user-agent': 'Mozilla/5.0 (open-chess celebrity-clones data script)' },
    })
    if (!res.ok) throw new Error(`${player.key}: ${player.pgnUrl} -> HTTP ${res.status}`)
    buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(dest, buf)
  }
  return isZip ? unzipToText(buf) : buf.toString('utf8')
}

function nameParts(full: string): { surname: string; initial: string } {
  const clean = full
    .normalize('NFD')
    .split('')
    .filter((ch) => (ch.codePointAt(0) ?? 0) < 128)
    .join('')
    .toLowerCase()
  if (clean.includes(',')) {
    const [last, rest] = clean.split(',').map((s) => s.trim())
    const surname = (last.split(/\s+/).pop() ?? last).replace(/[^a-z-]/g, '')
    return { surname, initial: (rest?.replace(/[^a-z]/g, '')[0] ?? '') }
  }
  const toks = clean.replace(/[^a-z\s-]/g, ' ').split(/\s+/).filter(Boolean)
  return { surname: toks[toks.length - 1] ?? '', initial: toks[0]?.[0] ?? '' }
}

/** The player's side in a PGN, matching "Last, First", "First Last" and surname-only headers. */
function pgnSide(white: string, black: string, names: string[]): 'w' | 'b' | undefined {
  const wanted = names.map(nameParts)
  const mine = (header: string) => {
    const p = nameParts(header)
    return wanted.some((w) => p.surname === w.surname && (!p.initial || !w.initial || p.initial === w.initial))
  }
  const w = mine(white)
  const b = mine(black)
  return w === b ? undefined : w ? 'w' : 'b'
}

const eloHeader = (v: string | undefined): number | undefined => {
  const n = v && /^\d+$/.test(v.trim()) ? Number(v.trim()) : undefined
  return n ? n : undefined
}

/** Standard games where the player has a side, deduped, newest first, capped. */
function parsePgnGames(text: string, player: CelebPlayer): CloneGame[] {
  const names = player.pgnNames ?? [player.name]
  const seen = new Set<string>()
  const out: CloneGame[] = []
  for (const block of splitPgn(text)) {
    let c: Chess
    try {
      c = new Chess()
      c.loadPgn(block)
    } catch {
      continue
    }
    const h = c.getHeaders() as Record<string, string | undefined>
    if (!standardHeaders(h)) continue
    const color = pgnSide(h.White ?? '?', h.Black ?? '?', names)
    if (!color) continue
    const moves = c.history()
    if (!moves.length) continue
    const id = pgnIdentity(h, moves)
    if (seen.has(id)) continue
    seen.add(id)
    out.push({
      pgn: block,
      color,
      rating: color === 'w' ? eloHeader(h.WhiteElo) : eloHeader(h.BlackElo),
      date: pgnDate(h) ?? 0,
    })
  }
  out.sort((a, b) => b.date - a.date)
  return out.slice(0, CAP_GAMES)
}

function fetchGamesFor(player: CelebPlayer): Promise<CloneGame[]> {
  if (player.source === 'chesscom') return fetchChesscom(player)
  if (player.source === 'lichess') return fetchLichess(player)
  return fetchPgnText(player).then((text) => parsePgnGames(text, player))
}

// --- building one player ------------------------------------------------------

export interface CelebEntry {
  key: string
  name: string
  source: CelebSource
  username: string
  games: number
  analysedGames: number
  elo: number
  book: Record<string, Record<string, number>>
  errors: CloneErrors
}

function mergeErrors(dst: CloneErrors, src: CloneErrors) {
  for (const phase of PHASES) {
    dst[phase].moves += src[phase].moves
    dst[phase].inaccuracy += src[phase].inaccuracy
    dst[phase].mistake += src[phase].mistake
    dst[phase].blunder += src[phase].blunder
  }
}

async function buildPlayer(player: CelebPlayer, engines: NodeEngine[]): Promise<CelebEntry> {
  const t0 = Date.now()
  console.log(`\n== ${player.key} (${player.name}, ${player.source} ${player.username})`)
  const games = await fetchGamesFor(player)
  const fetchMs = Date.now() - t0
  if (!games.length) throw new Error(`no standard games fetched for ${player.key}`)
  console.log(`  fetched ${games.length} standard games in ${((fetchMs) / 1000).toFixed(1)}s`)

  const book = buildBook(games)
  const bookPositions = Object.keys(book).length
  if (!bookPositions) throw new Error(`empty opening book for ${player.key} (${games.length} games)`)
  console.log(`  book: ${bookPositions} positions`)

  const typical = typicalElo(games, player.source === 'lichess' ? 'lichess' : 'chesscom')
  const elo = typical ?? player.eloFallback ?? 2000
  if (typical === null) {
    console.log(`  elo: no ratings in games, using ${player.eloFallback ? 'roster estimate' : 'default'} ${elo}`)
  } else {
    console.log(`  elo: ${elo}`)
  }

  const target = Math.min(ENGINE_GAMES, games.length)
  const todo = games.slice(0, target)
  const errors = emptyErrors()
  let analysed = 0
  let failed = 0
  let next = 0
  const engineT0 = Date.now()
  const searches0 = engines.reduce((s, e) => s + e.searches, 0)
  const searchMs0 = engines.reduce((s, e) => s + e.searchMs, 0)
  await Promise.all(
    engines.map(async (engine) => {
      for (;;) {
        const i = next++
        if (i >= todo.length) return
        // counted into a scratch tally first, so a game that dies mid-pass never half-counts
        const scratch = emptyErrors()
        try {
          const ok = await errorsFromEngine(scratch, engine as unknown as Engine, todo[i], () => true)
          if (ok) {
            mergeErrors(errors, scratch)
            analysed++
          } else {
            failed++
          }
        } catch (e) {
          failed++
          console.warn(`  ${player.key}: engine pass failed on game ${i + 1}/${todo.length}: ${e instanceof Error ? e.message : String(e)}`)
        }
        const done = analysed + failed
        console.log(`  ${player.key}: analysed ${done}/${todo.length} (failed ${failed}, ${((Date.now() - engineT0) / 1000).toFixed(0)}s)`)
      }
    }),
  )
  const engineMs = Date.now() - engineT0
  const searches = engines.reduce((s, e) => s + e.searches, 0) - searches0
  const searchMs = engines.reduce((s, e) => s + e.searchMs, 0) - searchMs0
  console.log(
    `  engine pass: ${analysed} games in ${(engineMs / 1000).toFixed(1)}s · ${searches} searches, ` +
      `${(searchMs / 1000).toFixed(1)}s searching (avg ${(searches ? searchMs / searches : 0).toFixed(0)} ms/search, ` +
      `${(engineMs / Math.max(1, analysed)).toFixed(0)} ms/game wall)`,
  )
  if (!analysed) throw new Error(`no games engine-analysed for ${player.key}`)

  return {
    key: player.key,
    name: player.name,
    source: player.source,
    username: player.username,
    games: games.length,
    analysedGames: analysed,
    elo,
    book,
    errors,
  }
}

// --- output file (resumable) --------------------------------------------------

interface CelebOutput {
  version: 1
  built: string
  players: CelebEntry[]
}

function loadOutput(): CelebOutput {
  if (!existsSync(OUT)) return { version: 1, built: new Date().toISOString(), players: [] }
  try {
    const parsed = JSON.parse(readFileSync(OUT, 'utf8')) as CelebOutput
    if (Array.isArray(parsed.players)) return { version: 1, built: parsed.built ?? new Date().toISOString(), players: parsed.players }
  } catch (e) {
    console.warn(`warning: existing ${OUT} unreadable (${e instanceof Error ? e.message : String(e)}); starting empty`)
  }
  return { version: 1, built: new Date().toISOString(), players: [] }
}

function saveOutput(out: CelebOutput) {
  out.built = new Date().toISOString()
  mkdirSync(dirname(resolve(OUT)), { recursive: true })
  const tmp = `${OUT}.tmp`
  writeFileSync(tmp, JSON.stringify(out) + '\n')
  renameSync(tmp, OUT)
}

/** Complete at the current caps: a proof-sized entry never blocks a full bake, and vice versa. */
function isComplete(entry: CelebEntry | undefined): boolean {
  if (!entry || FORCE) return false
  return entry.games >= CAP_GAMES || entry.analysedGames >= ENGINE_GAMES
}

async function main() {
  const selected = selectPlayers()
  console.log(`celebrity clones: ${selected.length} player(s), up to ${CAP_GAMES} games each, engine pass ${ENGINE_GAMES} games at depth ${DEPTH} / ${MOVETIME} ms, ${WORKERS} workers`)
  console.log(`output: ${OUT}`)

  const out = loadOutput()
  const byKey = new Map(out.players.map((p) => [p.key, p]))
  const todo: CelebPlayer[] = []
  for (const p of selected) {
    const existing = byKey.get(p.key)
    if (isComplete(existing)) {
      console.log(`skip ${p.key}: already complete (games ${existing!.games}, analysed ${existing!.analysedGames})`)
    } else {
      if (existing) console.log(`rebuild ${p.key}: existing entry is below the current caps (games ${existing.games}, analysed ${existing.analysedGames})`)
      todo.push(p)
    }
  }
  if (!todo.length) {
    console.log('nothing to do')
    return
  }

  const t0 = Date.now()
  const engines: NodeEngine[] = []
  for (let i = 0; i < WORKERS; i++) engines.push(new NodeEngine(DEPTH, MOVETIME))
  const onSigint = () => {
    console.log('\ninterrupted: finished players are already saved; closing engines')
    engines.forEach((e) => e.close())
    process.exit(130)
  }
  process.on('SIGINT', onSigint)
  process.on('SIGTERM', onSigint)
  try {
    await Promise.all(engines.map((e) => e.ready()))
    console.log(`engines ready (${((Date.now() - t0) / 1000).toFixed(1)}s)`)

    const failures: string[] = []
    let built = 0
    for (const player of todo) {
      try {
        const entry = await buildPlayer(player, engines)
        byKey.set(player.key, entry)
        // roster order first, then anything carried over from earlier runs
        out.players = [
          ...ROSTER.map((p) => byKey.get(p.key)).filter((e): e is CelebEntry => !!e),
          ...[...byKey.values()].filter((e) => !ROSTER.some((p) => p.key === e.key)),
        ]
        saveOutput(out)
        built++
        console.log(`saved ${player.key}: games ${entry.games}, analysed ${entry.analysedGames}, elo ${entry.elo}, book ${Object.keys(entry.book).length} positions -> ${OUT}`)
      } catch (e) {
        failures.push(player.key)
        console.error(`FAILED ${player.key}: ${e instanceof Error ? e.message : String(e)}`)
      }
    }

    const searches = engines.reduce((s, e) => s + e.searches, 0)
    const searchMs = engines.reduce((s, e) => s + e.searchMs, 0)
    console.log(`\ndone in ${((Date.now() - t0) / 1000).toFixed(1)}s: ${built} built, ${todo.length - built} failed${failures.length ? ` (${failures.join(', ')})` : ''}`)
    console.log(`engine totals: ${searches} searches, ${(searchMs / 1000).toFixed(1)}s searching, avg ${searches ? (searchMs / searches).toFixed(0) : 0} ms/search`)
    if (failures.length) process.exitCode = 1
  } finally {
    process.removeListener('SIGINT', onSigint)
    process.removeListener('SIGTERM', onSigint)
    engines.forEach((e) => e.close())
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.stack ?? e.message : String(e))
  process.exit(1)
})
