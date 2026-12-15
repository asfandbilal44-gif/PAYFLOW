import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const sections = [
  'Overview',
  'Transactions',
  'Customers',
  'Products',
  'Analytics',
  'Payouts',
  'Settings',
  'Help center',
]

const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]

test('capture all PAYFLOW pages for desktop and mobile visual audit', async ({ page }) => {
  const pageErrors = []

  page.on('pageerror', error => pageErrors.push(error.message))

  for (const viewport of viewports) {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    })

    const outputDir = `test-results/visual-audit/${viewport.name}`
    fs.mkdirSync(outputDir, { recursive: true })

    await page.goto('/')
    await expect(page.locator('header h1')).toHaveText('Overview')

    for (const section of sections) {
      if (section !== 'Overview') {
        if (viewport.width < 1024) {
          await page.locator('header button').first().click()
        }

        await page.locator('aside')
          .getByRole('button', { name: section, exact: true })
          .last()
          .click()
      }

      await expect(page.locator('header h1')).toHaveText(section)
      await expect(page.locator('main')).not.toBeEmpty()

      await page.screenshot({
        path: `${outputDir}/${section.toLowerCase().replaceAll(' ', '-')}.png`,
        fullPage: true,
        animations: 'disabled',
      })

      console.log(`CAPTURED: ${viewport.name} / ${section}`)
    }
  }

  expect(pageErrors).toEqual([])
})
