import { test, expect } from '@playwright/test'

test('dashboard finance workspace image loads correctly', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')

  const image = page.getByRole('img', {
    name: 'Professional finance workspace with laptop and business desk'
  })

  await expect(image).toBeVisible()
  await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)

  expect(errors).toEqual([])
})
