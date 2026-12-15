import { test, expect } from '@playwright/test'

test('payouts balance, validation, creation, filtering, search and CSV export work', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.evaluate(() => {
    localStorage.removeItem('payflow_payouts')
    localStorage.removeItem('payflow_balance')
  })
  await page.reload()

  await page.getByRole('button', { name: 'Payouts', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Payouts')

  await expect(page.getByText('$12,480.50').first()).toBeVisible()

  // Search
  const search = page.getByPlaceholder('Search payout or destination...')
  const rows = page.locator('tbody tr')
  await search.fill('PO-2048')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('PO-2048')
  await search.clear()

  // Status filter
  const filter = page.locator('section select').first()
  await filter.selectOption('Paid')
  await expect(rows).toHaveCount(3)
  await filter.selectOption('In transit')
  await expect(rows).toHaveCount(1)
  await filter.selectOption('All')
  await expect(rows).toHaveCount(4)

  // Create payout and verify balance deduction
  await page.getByRole('button', { name: 'Create payout' }).click()
  await expect(page.getByRole('heading', { name: 'Create a payout' })).toBeVisible()

  await page.getByRole('button', { name: 'Schedule demo payout' }).click()
  await expect(page.getByText('Enter a valid amount greater than zero.')).toBeVisible()

  await page.locator('form input[type="number"]').fill('2000')
  await page.getByRole('button', { name: 'Schedule demo payout' }).click()

  await expect(page.getByRole('heading', { name: 'Create a payout' })).toBeHidden()
  await expect(page.locator('tbody tr')).toHaveCount(5)
  await expect(page.locator('tbody tr').first()).toContainText('Scheduled')
  await expect(page.getByText('$10,480.50').first()).toBeVisible()

  // Persistence after reload
  await page.reload()
  await page.getByRole('button', { name: 'Payouts', exact: true }).click()
  await expect(page.locator('tbody tr')).toHaveCount(5)
  await expect(page.getByText('$10,480.50').first()).toBeVisible()

  // CSV export
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export CSV' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('payflow-payouts.csv')

  expect(errors).toEqual([])
})
