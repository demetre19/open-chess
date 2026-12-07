import { test, expect, type Page } from '@playwright/test'
import { Chess } from 'chess.js'

// The setup lesson is played by hand from move one, and every lesson ends with a fix round that
// replays only the mistakes, requeueing a wrong redo — the Lotus loop. Driven on london-setup:
// a missed walk move and a wrong quiz answer must come back, and only they.

const MAIN = 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2'
const G6 = 'd4 Nf6 Bf4 g6 Nc3 Bg7 e4 d6 Qd2 O-O O-O-O'
const C5 = 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3'
const BF5 = 'd4 d5 Bf4 Bf5 c4'

async function click(page: Page, sq: string) {
  const box = (await page.locator('cg-board').boundingBox())!
  const size = box.width / 8
  await page.mouse.click(box.x + ('abcdefgh'.indexOf(sq[0]) + 0.5) * size, box.y + (8 - Number(sq[1]) + 0.5) * size)
  await page.waitForTimeout(200)
}

/** plays White's moves of a line; the scripted Black replies come by themselves */
async function walk(page: Page, line: string, missAt = -1) {
  const c = new Chess()
  let mine = 0
  for (const san of line.split(' ')) {
    const m = c.move(san)
    if (m.color !== 'w') {
      await page.waitForTimeout(520)
      continue
    }
    if (mine === missAt) {
      await click(page, 'a2')
      await click(page, 'a3')
      await page.waitForTimeout(600)
    }
    await click(page, m.from)
    await click(page, m.to)
    await page.waitForTimeout(300)
    mine++
  }
  await expect(page.getByText('Well done!')).toBeVisible()
}

const next = async (page: Page) => {
  await page.getByRole('button', { name: /^Next/ }).click()
  await page.waitForTimeout(500)
}

test('the setup is played by hand and the fix round replays only the mistakes', async ({ page }) => {
  await page.goto('/#/lessons/london-setup')
  await expect(page.getByText('Step 1 of 9')).toBeVisible()
  await next(page)
  // guided: the arrow and the reason come before each move
  await expect(page.getByTestId('walk-note')).toBeVisible()
  await walk(page, MAIN)
  await next(page)
  // recall, with one miss on the third move (e3)
  await walk(page, MAIN, 2)
  await next(page)
  // the move-order quiz, answered wrong
  await page.getByRole('button', { name: /Bf4 attacks/ }).click()
  await expect(page.getByText('Wrong')).toBeVisible()
  await next(page)
  for (const line of [G6, G6, C5, BF5]) {
    await walk(page, line)
    await next(page)
  }
  await next(page) // the closing concept

  // the fix round: exactly the two mistakes, the walk position first
  await expect(page.getByTestId('fix-banner')).toContainText('2 left')
  await expect(page.getByText('You missed this move')).toBeVisible()
  await click(page, 'e2')
  await click(page, 'e3')
  await expect(page.getByText('Well done!')).toBeVisible()
  await next(page)
  await expect(page.getByTestId('fix-banner')).toContainText('1 left')
  // a wrong redo goes back in the queue
  await page.getByRole('button', { name: /Bf4 attacks/ }).click()
  await next(page)
  await expect(page.getByTestId('fix-banner')).toContainText('1 left')
  await page.getByRole('button', { name: /locked behind/ }).click()
  await next(page)
  await expect(page.getByText('Lesson complete!')).toBeVisible()
  await expect(page.getByTestId('fix-again')).toHaveCount(0)
})
