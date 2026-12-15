import { test, expect } from '@playwright/test'

test('settings profile, business preferences, toggles and persistence work', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.evaluate(() => localStorage.removeItem('payflow_settings'))
  await page.reload()

  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Settings')

  // Profile information
  const name = page.getByLabel('Full name')
  await name.fill('PAYFLOW Administrator')
  await expect(name).toHaveValue('PAYFLOW Administrator')

  const email = page.getByLabel('Email address')
  await email.fill('admin@test.payflow')
  await expect(email).toHaveValue('admin@test.payflow')

  // Business preferences
  await page.getByLabel('Business name').fill('PAYFLOW Test Workspace')
  await page.getByLabel('Default currency').selectOption('PKR')
  await page.getByLabel('Timezone').selectOption('UTC')

  // Notification preferences
  const emailAlerts = page.getByRole('checkbox').nth(0)
  const payoutAlerts = page.getByRole('checkbox').nth(1)
  const weeklyReport = page.getByRole('checkbox').nth(2)
  const twoFactor = page.getByRole('checkbox').nth(3)

  await emailAlerts.uncheck()
  await payoutAlerts.uncheck()
  await weeklyReport.check()
  await twoFactor.check()

  // Save
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(page.getByText('Preferences saved')).toBeVisible()

  // Persistence after reload
  await page.reload()
  await page.getByRole('button', { name: 'Settings', exact: true }).click()

  await expect(page.getByLabel('Full name')).toHaveValue('PAYFLOW Administrator')
  await expect(page.getByLabel('Email address')).toHaveValue('admin@test.payflow')
  await expect(page.getByLabel('Business name')).toHaveValue('PAYFLOW Test Workspace')
  await expect(page.getByLabel('Default currency')).toHaveValue('PKR')
  await expect(page.getByLabel('Timezone')).toHaveValue('UTC')

  await expect(page.getByRole('checkbox').nth(0)).not.toBeChecked()
  await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked()
  await expect(page.getByRole('checkbox').nth(2)).toBeChecked()
  await expect(page.getByRole('checkbox').nth(3)).toBeChecked()

  expect(errors).toEqual([])
})
