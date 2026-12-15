import { test, expect } from '@playwright/test'

test('mobile dashboard menu and layout work correctly', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const menuButton = page.locator('header button').first()
  await expect(menuButton).toBeVisible()
  await menuButton.click()

  const customersButton = page.getByRole('button', { name: 'Customers', exact: true })
  await expect(customersButton).toBeVisible()
  await customersButton.click()

  await expect(page.locator('header h1')).toHaveText('Customers')

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))

  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport)
  expect(pageErrors).toEqual([])
})
