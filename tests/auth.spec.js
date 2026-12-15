import { test, expect } from '@playwright/test'

test('PAYFLOW authentication flow works', async ({ page }) => {
  await page.goto('http://localhost:5173/')

  // Open authentication screen
  await page.getByRole('button', { name: 'Open account sign in' }).click()
  await expect(page.getByRole('heading', { name: 'Sign in to PAYFLOW' })).toBeVisible()

  // Switch to Sign Up
  await page.getByRole('button', { name: 'Sign up' }).click()
  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible()

  await page.getByLabel('Full name').fill('Demo User')
  await page.getByLabel('Email address').fill('demo@example.com')
  await page.locator('#auth-password').fill('DemoPass123')

  await page.getByRole('button', { name: 'Create demo account' }).click()
  await expect(page.getByRole('heading', { name: 'Demo form submitted' })).toBeVisible()
  await expect(page.getByText(/does not create an account/i)).toBeVisible()

  // Return to form and test Sign In
  await page.getByRole('button', { name: 'Back to form' }).click()
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Sign in to PAYFLOW' })).toBeVisible()

  // Test password visibility
  await page.getByLabel('Email address').fill('demo@example.com')
  await page.locator('#auth-password').fill('DemoPass123')
  await page.getByRole('button', { name: 'Show password' }).click()
  await expect(page.locator('#auth-password')).toHaveAttribute('type', 'text')
  await page.getByRole('button', { name: 'Hide password' }).click()
  await expect(page.locator('#auth-password')).toHaveAttribute('type', 'password')

  await page.getByRole('button', { name: 'Sign in to demo' }).click()
  await expect(page.getByRole('heading', { name: 'Demo form submitted' })).toBeVisible()

  // Return to dashboard
  await page.getByRole('button', { name: 'Back to dashboard' }).click()
  await expect(page.getByRole('heading', { name: 'Overview', exact: true })).toBeVisible()
})
