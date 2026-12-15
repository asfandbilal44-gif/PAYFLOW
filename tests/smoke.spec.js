import { test, expect } from '@playwright/test'

test('PAYFLOW homepage loads successfully', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))

  const response = await page.goto('/')

  expect(response.status()).toBe(200)
  await expect(page).toHaveTitle(/payflow/i)
  await expect(page.locator('body')).not.toBeEmpty()

  await page.screenshot({
    path: 'test-results/payflow-homepage.png',
    fullPage: true,
  })

  expect(pageErrors).toEqual([])
})
