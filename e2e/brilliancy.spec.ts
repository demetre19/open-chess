import { readFileSync } from 'node:fs'
import { test, expect, type Page } from '@playwright/test'

async function clickSquare(page: Page, sq: string, orientation: 'white' | 'black' = 'white') {
  const box = (await page.locator('cg-board').first().boundingBox())!
  const f = 'abcdefgh'.indexOf(sq[0])
  const r = Number(sq[1]) - 1
  const col = orientation === 'white' ? f : 7 - f
  const row = orientation === 'white' ? 7 - r : r
  const size = box.width / 8
  await page.mouse.click(box.x + size * (col + 0.5), box.y + size * (row + 0.5))
}

async function move(page: Page, from: string, to: string) {
  await clickSquare(page, from)
  await clickSquare(page, to)
}

test('hub card opens the trainer @mobile @webkit', { tag: ['@mobile', '@webkit'] }, async ({ page }) => {
  await page.goto('/#/puzzles')
  await page.getByText('Brilliancy trainer', { exact: true }).click()
  await expect(page.locator('cg-board').first()).toBeVisible()
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible()
})

test('trainer heals itself when its chunk fails to load once', async ({ page }) => {
  let failed = false
  await page.route('**/BrilliancyTrainer-*.js', async (route) => {
    if (!failed) {
      failed = true
      await route.abort()
    } else {
      await route.continue()
    }
  })
  await page.goto('/#/puzzles/brilliancy')
  // the app drops its service worker/caches and reloads onto the current build instead of erroring
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible({ timeout: 15000 })
})

test('trainer heals itself when its chunk hangs (tap looks dead)', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/#/puzzles')
  // wait until the service worker precache actually holds the chunk, then drop it like a stale install would
  await expect
    .poll(
      async () =>
        page.evaluate(async () => {
          for (const name of await caches.keys()) {
            const c = await caches.open(name)
            for (const k of await c.keys()) if (k.url.includes('BrilliancyTrainer-')) return true
          }
          return false
        }),
      { timeout: 15000 },
    )
    .toBe(true)
  await page.evaluate(async () => {
    for (const name of await caches.keys()) {
      const c = await caches.open(name)
      for (const k of await c.keys()) if (k.url.includes('BrilliancyTrainer-')) await c.delete(k)
    }
  })
  let hung = false
  await page.route('**/BrilliancyTrainer-*.js', async (route) => {
    if (!hung) {
      hung = true
      // never settle: the stale-worker hang that leaves the previous screen up and taps looking dead
      await Promise.withResolvers<never>().promise
    } else {
      await route.continue()
    }
  })
  await page.goto('/#/puzzles/brilliancy')
  // after the chunk timeout the boundary drops the worker/caches and reloads onto a working chunk
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible({ timeout: 45_000 })
})

test('unknown route shows Page not found instead of looping', async ({ page }) => {
  await page.goto('/#/no-such-screen')
  await expect(page.getByText('Page not found')).toBeVisible({ timeout: 20000 })
})

test('judge: verdict reveal shows the line, next case advances', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await expect(page.locator('cg-board').first()).toBeVisible()
  await page.getByTestId('judge-option-brilliant').click()
  await expect(page.getByTestId('judge-reveal')).toBeVisible()
  await expect(page.getByTestId('judge-line')).toContainText('Bxh7+')
  // the line steps on the board: picking puts the candidate up as move 1 of 15
  await expect(page.getByTestId('judge-line-step')).toHaveText('1/15')
  await page.getByTestId('judge-line-next').click()
  await expect(page.getByTestId('judge-line-step')).toHaveText('2/15')
  await expect(page.getByTestId('judge-line')).toContainText('Kxh7')
  await page.getByTestId('judge-line-prev').click()
  await expect(page.getByTestId('judge-line-step')).toHaveText('1/15')
  await expect(page.getByTestId('judge-line')).not.toContainText('Kxh7')
  await page.getByTestId('judge-next').click()
  await expect(page.getByTestId('judge-option-brilliant')).toBeEnabled()
  // second case is the guarded blunder: picking brilliant must not be marked correct path again is covered by reveal text
  await page.getByTestId('judge-option-blunder').click()
  await expect(page.getByTestId('judge-reveal')).toContainText('guards hold')
  // third case: the sound-but-already-winning sacrifice is great, not brilliant
  await page.getByTestId('judge-next').click()
  await page.getByTestId('judge-option-sound').click()
  await expect(page.getByTestId('judge-reveal')).toContainText('already winning')
})

test('find: playing the solution solves, next puzzle advances', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await page.getByRole('radio', { name: 'Find it' }).click()
  await move(page, 'f3', 'g5')
  await expect(page.getByTestId('find-next')).toBeVisible()
  await page.getByTestId('find-next').click()
  await move(page, 'e5', 'f7')
  await expect(page.getByTestId('find-next')).toBeVisible()
})

test('find: the mined pool extends the drill after the curated puzzles', async ({ page }) => {
  // the generated data file ships with the app: row order is the rating ladder the drill follows
  const rows = JSON.parse(readFileSync('public/data/brilliancy/find.json', 'utf8')) as [string, string, string, string, number, number, number | null][]
  // the drill drops rows whose margin is too small to be fair — find the first it keeps
  const kept = rows.find((r) => r[6] === null || r[6] >= 8)!
  const [id, fen, solution] = kept
  const orientation = fen.split(' ')[1] === 'b' ? 'black' : 'white'
  await page.goto('/#/puzzles/brilliancy')
  await page.getByRole('radio', { name: 'Find it' }).click()
  await move(page, 'f3', 'g5')
  await expect(page.getByTestId('find-next')).toBeVisible()
  await page.getByTestId('find-next').click()
  await move(page, 'e5', 'f7')
  await expect(page.getByTestId('find-next')).toBeVisible()
  await page.getByTestId('find-next').click()
  // puzzle three is the first mined row: solve it and the explanation names the conjunction
  await clickSquare(page, solution.slice(0, 2), orientation)
  await clickSquare(page, solution.slice(2, 4), orientation)
  await expect(page.getByTestId('find-next')).toBeVisible()
  await expect(page.locator('body')).toContainText('real sacrifice')
  expect(id).toBeTruthy()
})

test('judge: after the curated cases the mined rotation serves all three verdicts', async ({ page }) => {
  // deterministic-ish rotation: the mocked rolls cycle brilliant -> sound -> blunder whatever the phase,
  // and classifying by the candidate SAN makes the test immune to phase shifts from other random consumers
  await page.addInitScript(() => {
    const rs = [0.01, 0.5, 0.99]
    let i = 0
    Math.random = () => rs[i++ % rs.length]
  })
  const { Chess } = await import('chess.js')
  const sanOf = (fen: string, uci: string) => new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san
  const findRows = JSON.parse(readFileSync('public/data/brilliancy/find.json', 'utf8')) as [string, string, string, string, number, number, number | null][]
  const judgeRows = JSON.parse(readFileSync('public/data/brilliancy/judge.json', 'utf8')) as [string, string, string, 's' | 'b', string, number, number, number | null][]
  const classOf = new Map<string, 'brilliant' | 'sound' | 'blunder'>()
  for (const r of findRows.filter((r) => r[6] === null || r[6] >= 8).slice(0, 6)) classOf.set(sanOf(r[1], r[2]), 'brilliant')
  for (const r of judgeRows.filter((r) => r[3] === 's').slice(0, 6)) classOf.set(sanOf(r[1], r[2]), 'sound')
  for (const r of judgeRows.filter((r) => r[3] === 'b').slice(0, 6)) classOf.set(sanOf(r[1], r[2]), 'blunder')
  const expectedText = { brilliant: 'real sacrifice', sound: 'already winning', blunder: 'does not work' } as const
  await page.goto('/#/puzzles/brilliancy')
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible()
  const seen = new Set<string>()
  // the walk is timing-independent: while the mined files are still loading the drill wraps the curated
  // cases, so keep advancing until a candidate matches a mined row, then verify each verdict class once
  for (let iter = 0; iter < 14 && seen.size < 3; iter++) {
    const body = await page.locator('body').innerText()
    const candidate = body.match(/Candidate: (\S+?)!\?/)?.[1]
    const cls = candidate ? classOf.get(candidate) : undefined
    if (!cls) {
      await page.getByTestId('judge-option-brilliant').click()
      await page.getByTestId('judge-next').click()
      continue
    }
    await page.getByTestId(`judge-option-${cls}`).click()
    await expect(page.getByTestId('judge-reveal')).toContainText(expectedText[cls])
    seen.add(cls)
    if (seen.size < 3) await page.getByTestId('judge-next').click()
  }
  expect([...seen].sort()).toEqual(['blunder', 'brilliant', 'sound'])
})

test('judge: the line stepper sits under the board and swipe right/left steps it', async ({ page }) => {
  const swipeBoard = async (dx: number, dy: number) => {
    await page.locator('cg-board').first().evaluate((el, [ddx, ddy]) => {
      const r = el.getBoundingClientRect()
      const x0 = r.left + r.width / 2
      const y0 = r.top + r.height / 2
      const mk = (x: number, y: number) => new Touch({ identifier: 1, target: el, clientX: x, clientY: y })
      el.dispatchEvent(new TouchEvent('touchstart', { touches: [mk(x0, y0)], changedTouches: [mk(x0, y0)], bubbles: true }))
      el.dispatchEvent(new TouchEvent('touchend', { touches: [], changedTouches: [mk(x0 + ddx, y0 + ddy)], bubbles: true }))
    }, [dx, dy])
  }
  await page.goto('/#/puzzles/brilliancy')
  await page.getByTestId('judge-option-brilliant').click()
  await expect(page.getByTestId('judge-line-step')).toHaveText(/^1\//)
  // directly below the board: stepping is watched on the board without scrolling to it
  const boardBox = await page.locator('cg-board').first().boundingBox()
  const stepBox = await page.getByTestId('judge-line-step').boundingBox()
  expect(stepBox!.y - (boardBox!.y + boardBox!.height)).toBeLessThan(160)
  // swipe right steps forward, swipe left steps back
  await swipeBoard(90, 0)
  await expect(page.getByTestId('judge-line-step')).toHaveText(/^2\//)
  await swipeBoard(-90, 0)
  await expect(page.getByTestId('judge-line-step')).toHaveText(/^1\//)
  // vertical swipes are scrolling, not stepping
  await swipeBoard(10, 90)
  await expect(page.getByTestId('judge-line-step')).toHaveText(/^1\//)
})

test('the drills surface how deep the pools are', async ({ page }) => {
  const findRows = JSON.parse(readFileSync('public/data/brilliancy/find.json', 'utf8')) as [string, string, string, string, number, number, number | null][]
  const judgeRows = JSON.parse(readFileSync('public/data/brilliancy/judge.json', 'utf8')) as [string, string, string, 's' | 'b', string, number, number, number | null][]
  const keptFind = findRows.filter((r) => r[6] === null || r[6] >= 8).length
  const sound = judgeRows.filter((r) => r[3] === 's').length
  const blunder = judgeRows.filter((r) => r[3] === 'b').length
  await page.goto('/#/puzzles/brilliancy')
  await expect(page.getByTestId('judge-pool')).toHaveText(`${3 + keptFind + sound + blunder} positions`)
  await page.getByRole('radio', { name: 'Find it' }).click()
  await expect(page.getByTestId('find-position')).toHaveText(`Puzzle 1 of ${2 + keptFind}`)
})

test('find: a wrong move shows feedback and does not solve', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await page.getByRole('radio', { name: 'Find it' }).click()
  await move(page, 'f3', 'd4')
  await expect(page.getByTestId('find-feedback')).toContainText('does not work')
  await expect(page.getByTestId('find-next')).toHaveCount(0)
})

test('engineer: removing the guard makes it brilliant and playable', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await page.getByRole('radio', { name: 'Engineer it' }).click()
  const verdict = page.getByTestId('engineer-verdict')
  await expect(verdict).toContainText('Great')
  await page.locator('[data-testid="engineer-toggle-knight"] [role="switch"]').click()
  await expect(verdict).toContainText('Brilliant')
  await page.getByTestId('engineer-play').click()
  await expect(verdict).toContainText('Played')
  // tapping the toggle LABEL TEXT (as a finger would) must toggle too
  await page.locator('[data-testid="engineer-toggle-pawn"]').getByText('Pawn on h7').click()
  await expect(verdict).toContainText('No target')
  await expect(page.getByTestId('engineer-play')).toBeDisabled()
  await page.locator('[data-testid="engineer-toggle-pawn"]').getByText('Pawn on h7').click()
  await expect(verdict).toContainText('Brilliant')
})

test('judge: the line can be drilled move by move, with replies automatic', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/#/puzzles/brilliancy')
  // the first case is the curated Greek Gift: the verdict, then drilling its 15-ply line
  await page.getByTestId('judge-option-brilliant').click()
  await page.getByTestId('judge-practice').click()
  const step = page.getByTestId('practice-step')
  const feedback = page.getByTestId('practice-feedback')
  await expect(step).toHaveText('0/15')
  // the board becomes interactive one effect after mount — faster-than-human clicks would be swallowed
  await page.waitForTimeout(300)
  // a correct move advances, then the opponent reply lands on its own
  await move(page, 'd3', 'h7')
  await expect(step).toHaveText('2/15')
  // a wrong move is rejected: feedback, no progress, the piece snaps back
  await move(page, 'a2', 'a3')
  await expect(feedback).toHaveText('Not the move — try again')
  await expect(step).toHaveText('2/15')
  await expect(feedback).toHaveText('')
  // the rest of the combination, each pair of plies confirmed before the next move
  const rest: [string, string, string][] = [
    ['f3', 'g5', '4/15'],
    ['d1', 'h5', '6/15'],
    ['h5', 'f7', '8/15'],
    ['f7', 'h5', '10/15'],
    ['h5', 'h7', '12/15'],
    ['h7', 'h8', '14/15'],
  ]
  for (const [from, to, expected] of rest) {
    await move(page, from, to)
    await expect(step).toHaveText(expected)
  }
  await move(page, 'h8', 'g7')
  await expect(step).toHaveText('15/15')
  await expect(feedback).toHaveText('Line complete — well done')
  // stopping returns to the passive stepping controls
  await page.getByTestId('practice-stop').click()
  await expect(page.getByTestId('judge-line-step')).toBeVisible()
})

test('find: drilling is offered after the solve and restarts the line', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await page.getByRole('radio', { name: 'Find it' }).click()
  await move(page, 'f3', 'g5')
  await page.getByTestId('find-practice').click()
  const step = page.getByTestId('practice-step')
  await expect(step).toHaveText('0/5')
  // the board becomes interactive one effect after mount — faster-than-human clicks would be swallowed
  await page.waitForTimeout(300)
  // the solution move itself is played again: drilling is the whole line, start to end
  await move(page, 'f3', 'g5')
  await expect(step).toHaveText('2/5')
})

test('trainer opens from a service-worker cached session', async ({ page }) => {
  await page.goto('/#/puzzles/brilliancy')
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible()
  await page.reload()
  await expect(page.getByTestId('judge-option-brilliant')).toBeVisible()
})
