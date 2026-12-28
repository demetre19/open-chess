import { test, expect, type Page } from '@playwright/test'

// The variation coach in a system drill: once the opponent's first branch reply lands, the chip
// names the variation, the card opens itself the first times, Show me draws the plan on the board,
// and a fresh profile stay quiet about what it has not met.

async function clickSq(page: Page, sq: string) {
  const box = (await page.locator('cg-board').boundingBox())!
  const size = box.width / 8
  await page.mouse.click(box.x + ('abcdefgh'.indexOf(sq[0]) + 0.5) * size, box.y + (8 - Number(sq[1]) + 0.5) * size)
  await page.waitForTimeout(250)
}

test('the coach names the variation in a drill, opens itself first time, draws arrows on demand', async ({ page }) => {
  await page.goto('/#/openings/trainer/w?system=london&part=full')
  await expect(page.locator('[data-drill-phase="user"]')).toBeVisible({ timeout: 10_000 })
  // pattern A gate: answer the why (d4 claims the centre) or the board stays locked
  const correct = page.getByTestId('predict-why').locator('[data-why-correct="true"]')
  if ((await correct.isVisible().catch(() => false)) && (await correct.isEnabled().catch(() => false))) {
    await correct.click()
    // the unlock re-renders the board movable; let chessground apply it before square clicks land
    await expect(page.getByTestId('predict-why-unlocked')).toBeVisible({ timeout: 3000 }).catch(() => {})
    await page.waitForTimeout(300)
  }
  // before any move the coach is silent: the game is in no variation yet
  await expect(page.getByTestId('variation-chip')).toHaveCount(0)
  // 1.d4 — the opponent's reply decides the variation
  await clickSq(page, 'd2')
  await clickSq(page, 'd4')
  await expect(page.getByTestId('variation-chip')).toBeVisible({ timeout: 10_000 })
  await expect(page.getByTestId('variation-card')).toBeVisible()
  // the card teaches in the second person
  const text = (await page.getByTestId('variation-card').textContent()) ?? ''
  expect(text).toMatch(/you|your/i)
  // Show me draws the plan on the board, and the toggle takes it away again
  const lines = () => page.locator('svg.cg-shapes > g line').count()
  const before = await lines()
  await page.getByTestId('variation-showme').click()
  await expect.poll(lines).toBeGreaterThan(before)
  await page.getByTestId('variation-showme').click()
  await expect.poll(lines).toBe(before)
  // the chip collapses to one quiet line
  await page.getByTestId('variation-chip').click()
  await expect(page.getByTestId('variation-card')).toHaveCount(0)
})
