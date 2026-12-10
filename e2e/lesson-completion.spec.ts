import { test, expect, type Page } from '@playwright/test'

const MOVES = ['d1d5', 'b3c5', 'c4f1', 'd7e8', 'e7f8', 'd6f8']
const BLACK = [false, false, true, false, false, false]

async function clickSquare(page: Page, sq: string, black: boolean) {
  const box = (await page.locator('cg-board').first().boundingBox())!
  const s = box.width / 8
  let file = 'abcdefgh'.indexOf(sq[0])
  let rank = 8 - Number(sq[1])
  if (black) {
    file = 7 - file
    rank = 7 - rank
  }
  await page.mouse.click(box.x + (file + 0.5) * s, box.y + (rank + 0.5) * s)
}

test('a finished system lesson persists as completed', async ({ page }) => {
  test.setTimeout(120_000)
  await page.goto('/#/lessons/hanging-pieces')
  await expect(page.getByText(/Step 1 of 6/)).toBeVisible()
  for (const [i, mv] of MOVES.entries()) {
    await clickSquare(page, mv.slice(0, 2), BLACK[i])
    await clickSquare(page, mv.slice(2, 4), BLACK[i])
    if (i < MOVES.length - 1) await expect(page.getByText(new RegExp(`Step ${i + 2} of 6`))).toBeVisible({ timeout: 10_000 })
  }
  await page.waitForURL(/practice\/lesson\/hanging-pieces/, { timeout: 10_000 })
  const row = await page.evaluate(async () => {
    const req = indexedDB.open('open-chess')
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    const tx = db.transaction('lessonProgress', 'readonly')
    const rows = await new Promise<any[]>((resolve, reject) => {
      const q = tx.objectStore('lessonProgress').getAll()
      q.onsuccess = () => resolve(q.result)
      q.onerror = () => reject(q.error)
    })
    return rows.find((r) => r.lessonId === 'hanging-pieces')
  })
  expect(row).toMatchObject({ lessonId: 'hanging-pieces', stepsDone: 6, completed: true })
})
