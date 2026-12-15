import { test, expect } from '@playwright/test'

test('Create Payment modal opens and creates a demo payment', async ({ page }) => {
  await page.goto('http://localhost:5173/')

  await page.getByRole('button', { name: /create payment/i }).click()

  await expect(page.getByRole('heading', { name: 'Create a payment' })).toBeVisible()

  await page.getByLabel('Customer name').fill('Test Customer')
  await page.getByLabel('Customer email').fill('test@example.com')
  await page.getByLabel('Amount (USD)').fill('250')
  await page.getByLabel('Description (optional)').fill('Test payment')

  await page.getByRole('button', { name: 'Create demo payment' }).click()

  await expect(page.getByText('Demo payment created').first()).toBeVisible()
  await expect(page.getByText('$250.00')).toBeVisible()
  await expect(page.getByText('Test Customer')).toBeVisible()
  await expect(page.getByText('No real payment was processed.')).toBeVisible()
})
