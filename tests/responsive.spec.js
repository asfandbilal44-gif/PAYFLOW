import { test, expect } from '@playwright/test'

const sections = [
  'Overview',
  'Transactions',
  'Customers',
  'Products',
  'Analytics',
  'Payouts',
  'Settings',
  'Help center',
]

const viewports = [
  { name: 'Mobile', width: 390, height: 844 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1280, height: 900 },
]

test('all dashboard sections render without horizontal overflow across screen sizes', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))

  for (const viewport of viewports) {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    })

    await page.goto('/')

    for (const section of sections) {
      if (viewport.width < 1024) {
        await page.locator('header button').first().click()
      }

      await page.getByRole('button', {
        name: section,
        exact: true,
      }).click()

      await expect(page.locator('header h1')).toHaveText(section)
      await expect(page.locator('main')).not.toBeEmpty()

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }))

      expect(
        dimensions.content,
        `${viewport.name} overflow on ${section}: ${JSON.stringify(dimensions)}`
      ).toBeLessThanOrEqual(dimensions.viewport)
    }
  }

  expect(pageErrors).toEqual([])
})
