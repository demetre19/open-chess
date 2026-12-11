import { test, expect } from '@playwright/test'

test('the trophy button opens the journey dashboard with today’s steps', async ({ page }) => {
  await page.goto('/#/')
  await page.getByTestId('home-journey').click()
  await expect(page.getByRole('heading', { name: /your journey/i })).toBeVisible()
  await expect(page.getByTestId('journey-steps')).toBeVisible()
  // even a brand-new player gets a first step rather than an empty dashboard
  await expect(page.getByTestId('journey-steps').locator('a').first()).toBeVisible()
  await expect(page.getByTestId('journey-steps')).toContainText(/puzzle/i)
  await expect(page.getByTestId('mastery-atlas')).toBeVisible()
})
