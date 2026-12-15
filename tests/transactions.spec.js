import { test, expect } from '@playwright/test'

test('transactions search, filters, sorting, details and CSV export work', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.getByRole('button', { name: 'Transactions', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Transactions')

  const rows = page.locator('tbody tr')
  const search = page.getByPlaceholder('Search transactions...')
  const selects = page.locator('section select')

  // Search
  await search.fill('TXN-82941')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Olivia Rhye')
  await search.clear()

  // Status filter
  await selects.nth(0).selectOption('Failed')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Candice Wu')
  await selects.nth(0).selectOption('All')

  // Highest amount sorting
  await selects.nth(1).selectOption('highest')
  await expect(rows.first()).toContainText('TXN-82939')
  await expect(rows.first()).toContainText('Lana Steiner')

  // Transaction details modal
  await page.getByRole('button', { name: 'View TXN-82939' }).click()
  await expect(page.getByRole('heading', { name: 'Transaction details' })).toBeVisible()
  await expect(page.locator('strong').filter({ hasText: 'Lana Steiner' })).toBeVisible()
  await page.getByRole('button', { name: 'Close details' }).click()

  // CSV export
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export CSV' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('payflow-demo-transactions.csv')

  expect(errors).toEqual([])
})
