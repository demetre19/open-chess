import { test, expect, type Page } from '@playwright/test'
import { Chess } from 'chess.js'
import { readFileSync } from 'node:fs'

// A system drill (an opening system's lesson lines, drilled from move one) must replay a missed
// position on the very next walk and remember it across sessions — the Lotus loop. Part 2 starts
// mid-line, which is where a lost move history once broke the replay path.

const drills = JSON.parse(readFileSync('src/features/lessons/systems/drills.json', 'utf8')) as Record<string, { side: 'w' | 'b'; lines: string[] }>

/** the system's move at every position its side answers, keyed by piece placement */
function expected(system: string): Map<string, string> {
  const map = new Map<string, string>()
  for (const line of drills[system].lines) {
    const c = new Chess()
    for (const san of line.split(' ')) {
      const key = c.fen().split(' ')[0]
      const m = c.move(san)
      if (m.color === drills[system].side && !map.has(key)) map.set(key, m.from + m.to)
    }
  }
  return map
}

const phase = (page: Page) => page.evaluate(() => document.querySelector<HTMLElement>('[data-drill-phase]')?.dataset.drillPhase)

/** waits for the drill to hand the move to the user, and for the reply's animation to settle */
async function myTurn(page: Page) {
  await expect.poll(() => phase(page), { timeout: 15_000 }).toBe('user')
  await page.waitForTimeout(450)
  // pattern A gate: the board stays locked until the why is answered correctly
  const correct = page.getByTestId('predict-why').locator('[data-why-correct="true"]')
  if ((await correct.isVisible().catch(() => false)) && (await correct.isEnabled().catch(() => false))) {
    await correct.click()
    // the unlock re-renders the board movable; let chessground apply it before square clicks land
    await expect(page.getByTestId('predict-why-unlocked')).toBeVisible({ timeout: 3000 }).catch(() => {})
    await page.waitForTimeout(300)
  }
}

/** piece placement read off chessground's squares (white at the bottom) */
const placement = (page: Page) =>
  page.evaluate(() => {
    const board = document.querySelector('cg-board')!
    const w = board.getBoundingClientRect().width / 8
    const rows: (string | null)[][] = Array.from({ length: 8 }, () => Array(8).fill(null))
    for (const el of board.querySelectorAll<HTMLElement>('piece')) {
      if (el.classList.contains('ghost')) continue
      const m = el.style.transform.match(/translate\(([\d.]+)px, ([\d.]+)px\)/)
      if (!m) continue
      const [color, type] = el.className.split(' ')
      const letter = { king: 'k', queen: 'q', rook: 'r', bishop: 'b', knight: 'n', pawn: 'p' }[type]!
      rows[Math.round(+m[2] / w)][Math.round(+m[1] / w)] = color === 'white' ? letter.toUpperCase() : letter
    }
    return rows.map((r) => {
      let s = ''
      let n = 0
      for (const c of r) {
        if (c) {
          if (n) s += n
          n = 0
          s += c
        } else n++
      }
      return s + (n || '')
    }).join('/')
  })

async function play(page: Page, uci: string) {
  const box = (await page.locator('cg-board').boundingBox())!
  const size = box.width / 8
  const at = (sq: string) => [box.x + ('abcdefgh'.indexOf(sq[0]) + 0.5) * size, box.y + (8 - Number(sq[1]) + 0.5) * size] as const
  await page.mouse.click(...at(uci.slice(0, 2)))
  await page.waitForTimeout(250)
  await page.mouse.click(...at(uci.slice(2, 4)))
  await expect.poll(() => phase(page)).not.toBe('user')
}

/** any legal move but the right one */
function wrongMove(fen: string, right: string) {
  return new Chess(`${fen} w - - 0 1`).moves({ verbose: true }).map((m) => m.from + m.to).find((u) => u !== right)!
}

const storedMisses = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        const req = indexedDB.open('open-chess')
        req.onsuccess = () => {
          const q = req.result.transaction('kv').objectStore('kv').get('systemDrillMisses:london')
          q.onsuccess = () => resolve((q.result?.value ?? []).length)
        }
      }),
  )

test('a missed move in a system drill freezes with its reason, is replayed, and is remembered across sessions', async ({ page }) => {
  const want = expected('london')
  await page.goto('/#/openings/trainer/w?system=london&part=2')

  // walk 1: the drill starts mid-line; answer once, then miss
  await myTurn(page)
  await play(page, want.get(await placement(page))!)
  await myTurn(page)
  const missed = await placement(page)
  await play(page, wrongMove(missed, want.get(missed)!))
  await expect.poll(() => storedMisses(page)).toBe(1)
  // the board freezes on the mistake with its reason; the learner restarts the walk
  await expect(page.getByTestId('frozen-mistake')).toBeVisible()
  await page.getByTestId('frozen-retry').click()

  // walk 2: the opponent walks the same line back to the missed position
  await myTurn(page)
  await play(page, want.get(await placement(page))!)
  await myTurn(page)
  expect(await placement(page)).toBe(missed)
  // answered right now, it leaves the replay list
  await play(page, want.get(missed)!)
  await expect.poll(() => storedMisses(page)).toBe(0)

  // a miss, then a new session: the first walk goes straight back to it
  await myTurn(page)
  const missed2 = await placement(page)
  await play(page, wrongMove(missed2, want.get(missed2)!))
  await expect.poll(() => storedMisses(page)).toBe(1)
  await expect(page.getByTestId('frozen-mistake')).toBeVisible()
  await page.reload()
  for (let i = 0; i < 12; i++) {
    await myTurn(page)
    const here = await placement(page)
    if (here === missed2) return
    await play(page, want.get(here)!)
  }
  throw new Error('the stored miss was not replayed after a reload')
})

test('Cmd/Ctrl+Z takes back a frozen drill mistake to the same position', async ({ page }) => {
  const want = expected('london')
  await page.goto('/#/openings/trainer/w?system=london&part=2')
  await myTurn(page)
  const here = await placement(page)
  await play(page, wrongMove(here, want.get(here)!))
  await expect(page.getByTestId('frozen-mistake')).toBeVisible()
  await page.keyboard.press('ControlOrMeta+z')
  await expect(page.getByTestId('frozen-mistake')).toBeHidden()
  // the piece animates back: wait for the board to settle on the old position
  await expect.poll(() => placement(page)).toBe(here)
  await play(page, want.get(here)!)
  await myTurn(page)
  expect(await placement(page)).not.toBe(here)
})
