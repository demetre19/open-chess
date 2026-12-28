import { test, expect } from '@playwright/test'

// The logic-learning screen (patterns A-D): predict the why, walk the idea line,
// compare the fork move against its alternative, and meet idea mastery with a transfer card.

test('logic screen: predict unlocks, line walker annotates, fork compares, mastery transfers @mobile', async ({ page }) => {
  await page.goto('/#/openings/logic')
  await expect(page.getByTestId('logic-panel')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('predict-why')).toBeVisible({ timeout: 15_000 })

  // A: a wrong reason is refuted, the right one unlocks and shows the move played
  const predict = page.getByTestId('predict-why')
  const wrong = predict.locator('button:not([data-why-correct="true"])').first()
  await wrong.click()
  await expect(page.getByTestId('predict-why-refuted')).toBeVisible()
  await predict.locator('[data-why-correct="true"]').click()
  await expect(page.getByTestId('logic-predict-done')).toBeVisible({ timeout: 15_000 })

  // B: idea-annotated line — clicking a move shows its idea, what it enables, the opponent plan
  await page.getByRole('radio', { name: /idea line/i }).click()
  await expect(page.getByTestId('logic-line')).toBeVisible()
  await page.getByTestId('logic-line').locator('button', { hasText: 'Bc4' }).first().click()
  await expect(page.getByTestId('logic-line-idea')).toBeVisible()
  await expect(page.getByTestId('logic-line-idea')).toContainText(/f7/i)

  // C: branch fork — two boards, gains and costs, one teachable sentence
  await page.getByRole('radio', { name: /branch fork/i }).click()
  await expect(page.getByTestId('logic-fork')).toBeVisible({ timeout: 5000 })
  await expect(page.getByTestId('fork-side')).toHaveCount(2)
  await expect(page.getByText(/teachable sentence/i)).toBeVisible()

  // D: idea mastery meters plus a due transfer card in a fresh position
  await page.getByRole('radio', { name: /idea mastery/i }).click()
  await expect(page.getByTestId('logic-mastery')).toBeVisible()
  await expect(page.getByTestId('logic-transfer')).toBeVisible()
  await page.getByTestId('logic-transfer').locator('[data-testid="predict-why"] [data-why-correct="true"]').click()
  await expect(page.getByTestId('logic-transfer')).toContainText(/mastered|due/i)
})
