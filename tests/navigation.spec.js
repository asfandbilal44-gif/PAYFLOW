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

test('all eight dashboard sections navigate correctly', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))

  await page.goto('/')
  await expect(page.locator('header h1')).toHaveText('Overview')

  for (const section of sections.slice(1)) {
    await page.getByRole('button', { name: section, exact: true }).click()
    await expect(page.locator('header h1')).toHaveText(section)
    await expect(page.locator('main')).not.toBeEmpty()
  }

  expect(pageErrors).toEqual([])
})
