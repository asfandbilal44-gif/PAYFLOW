import { test, expect } from '@playwright/test'

test('products add, edit, search, category filter, delete and persistence work', async ({ page }) => {
  const productName = 'PAYFLOW QA Product'

  await page.goto('/')
  await page.getByRole('button', { name: 'Products', exact: true }).click()
  await expect(page.locator('header h1')).toHaveText('Products')

  // Add product
  await page.getByRole('button', { name: 'Add product', exact: true }).first().click()

  let form = page.locator('form')
  await form.getByLabel('Product name').fill(productName)
  await form.getByLabel('Category').selectOption('Digital')
  await form.getByLabel('Price ($)').fill('59')
  await form.getByLabel('Stock').fill('25')
  await form.getByLabel('Status').selectOption('Active')
  await form.getByRole('button', { name: 'Add product' }).click()

  let productRow = page.locator('tbody tr').filter({ hasText: productName })
  await expect(productRow).toContainText('Digital')
  await expect(productRow).toContainText('59')
  await expect(productRow).toContainText('25')

  // Search
  await page.getByPlaceholder('Search products...').fill(productName)
  await expect(productRow).toHaveCount(1)
  await page.getByPlaceholder('Search products...').clear()

  // Category filter
  await page.locator('section select').selectOption('Digital')
  await expect(productRow).toHaveCount(1)
  await page.locator('section select').selectOption('All')

  // Edit product
  await productRow.getByRole('button').first().click()
  await page.getByRole('button', { name: 'Edit' }).click()

  form = page.locator('form')
  await form.getByLabel('Product name').fill('PAYFLOW QA Updated Product')
  await form.getByLabel('Price ($)').fill('79')
  await form.getByRole('button', { name: 'Save changes' }).click()

  productRow = page.locator('tbody tr').filter({ hasText: 'PAYFLOW QA Updated Product' })
  await expect(productRow).toContainText('79')

  // Persistence after reload
  await page.reload()
  await page.getByRole('button', { name: 'Products', exact: true }).click()
  productRow = page.locator('tbody tr').filter({ hasText: 'PAYFLOW QA Updated Product' })
  await expect(productRow).toHaveCount(1)

  // Delete product
  page.once('dialog', dialog => dialog.accept())
  await productRow.getByRole('button').first().click()
  await page.getByRole('button', { name: 'Delete' }).click()
  await expect(page.locator('tbody tr').filter({ hasText: 'PAYFLOW QA Updated Product' })).toHaveCount(0)
})
