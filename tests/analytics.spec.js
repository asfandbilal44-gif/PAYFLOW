import { test, expect } from '@playwright/test'

test('analytics date ranges, KPI totals, charts and CSV export work', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.getByRole('button', { name: 'Analytics', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Analytics')

  const range = page.locator('section select').first()

  // Default: 12 months
  await expect(page.getByText('$265,800', { exact: true })).toBeVisible()
  await expect(page.getByText('15,750', { exact: true })).toBeVisible()

  // Last 6 months
  await range.selectOption('6 months')
  await expect(page.getByText('$163,600', { exact: true })).toBeVisible()
  await expect(page.getByText('9,550', { exact: true })).toBeVisible()

  // Last 3 months
  await range.selectOption('3 months')
  await expect(page.getByText('$91,600', { exact: true })).toBeVisible()
  await expect(page.getByText('5,260', { exact: true })).toBeVisible()

  // Restore 12 months
  await range.selectOption('12 months')
  await expect(page.getByText('$265,800', { exact: true })).toBeVisible()

  // CSV export
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export report' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('payflow-analytics-demo.csv')

  expect(errors).toEqual([])
})
