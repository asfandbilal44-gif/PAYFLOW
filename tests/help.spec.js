import { test, expect } from '@playwright/test'

test('help center search, FAQ accordion and support message work', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.evaluate(() => localStorage.removeItem('payflow_support_messages'))
  await page.reload()

  await page.getByRole('button', { name: 'Help center', exact: true }).click()

  await expect(page.getByRole('heading', { name: 'How can we help?' })).toBeVisible()

  // FAQ accordion
  const paymentQuestion = page.getByRole('button', {
    name: 'Is PAYFLOW connected to a real payment processor?'
  })

  await expect(paymentQuestion).toBeVisible()
  await expect(page.getByText(/does not process real payments/i)).toBeVisible()

  await paymentQuestion.click()
  await expect(page.getByText(/does not process real payments/i)).toBeHidden()

  await paymentQuestion.click()
  await expect(page.getByText(/does not process real payments/i)).toBeVisible()

  // Search
  const search = page.getByPlaceholder('Search help articles...')
  await search.fill('payout')

  await expect(page.getByRole('button', {
    name: 'Can I create a payout?'
  })).toBeVisible()

  await expect(page.getByRole('button', {
    name: 'Can I add or edit customers?'
  })).toHaveCount(0)

  // No results state
  await search.fill('unknown help topic')
  await expect(page.getByText('No matching articles found. Try another search.')).toBeVisible()

  // Support message validation and submission
  const message = 'Please explain how demo support works.'

  const textarea = page.getByPlaceholder('Describe what you need help with...')
  const submit = page.getByRole('button', { name: 'Submit message' })

  await expect(submit).toBeDisabled()
  await textarea.fill(message)
  await expect(submit).toBeEnabled()
  await submit.click()

  await expect(page.getByText('Your demo support message was saved in this browser.')).toBeVisible()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('payflow_support_messages') || '[]'))

  expect(saved).toHaveLength(1)
  expect(saved[0].message).toBe(message)
  expect(errors).toEqual([])
})
