import { test, expect } from '@playwright/test'

test('customer add, edit, delete and persistence work correctly', async ({ page }) => {
  const email = 'customer.qa@payflow.test'

  await page.goto('/')
  await page.getByRole('button', { name: 'Customers', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Customers')

  // Add customer
  await page.getByRole('button', { name: 'Add customer', exact: true }).first().click()

  const form = page.locator('form')
  await form.getByLabel('Full name').fill('QA Test Customer')
  await form.getByLabel('Email address').fill(email)
  await form.getByLabel('Company').fill('PAYFLOW QA')
  await form.getByRole('button', { name: 'Add customer' }).click()

  let customerRow = page.locator('tbody tr').filter({ hasText: email })
  await expect(customerRow).toContainText('QA Test Customer')
  await expect(customerRow).toContainText('PAYFLOW QA')

  // Edit customer
  await customerRow.getByRole('button').first().click()
  await page.getByRole('button', { name: 'Edit' }).click()

  const editForm = page.locator('form')
  await editForm.getByLabel('Full name').fill('QA Updated Customer')
  await editForm.getByRole('button', { name: 'Save changes' }).click()

  customerRow = page.locator('tbody tr').filter({ hasText: email })
  await expect(customerRow).toContainText('QA Updated Customer')

  // Verify localStorage persistence
  await page.reload()
  await page.getByRole('button', { name: 'Customers', exact: true }).click()
  customerRow = page.locator('tbody tr').filter({ hasText: email })
  await expect(customerRow).toContainText('QA Updated Customer')

  // Delete customer
  page.once('dialog', dialog => dialog.accept())
  await customerRow.getByRole('button').first().click()
  await page.getByRole('button', { name: 'Delete' }).click()
  await expect(page.locator('tbody tr').filter({ hasText: email })).toHaveCount(0)
})
