import { test, expect } from '@playwright/test'
import { openApp, say } from './helpers'

// TESTS D'ACCEPTACIÓ DEL REPTE
// Ara fallen. La teva implementació els ha de posar en verd.

test.beforeEach(async ({ page }) => {
  await openApp(page)
})

test('Tasca 1: "esborra" torna a l\'estat inicial', async ({ page }) => {
  await say(page, 'saluda')
  await say(page, 'esborra')
  await expect(page.getByTestId('ui-message')).toHaveText('Prem el botó per començar...')
  await expect(page.getByTestId('card')).toHaveClass(/text-primary/)
})

test('Tasca 1: "borrar" també funciona', async ({ page }) => {
  await say(page, 'ajuda')
  await say(page, 'borrar')
  await expect(page.getByTestId('ui-message')).toHaveText('Prem el botó per començar...')
})

test('Tasca 2: "mode fosc" i "mode clar" canvien el tema', async ({ page }) => {
  const app = page.locator('.v-application')
  await expect(app).toHaveClass(/v-theme--light/)

  await say(page, 'mode fosc')
  await expect(app).toHaveClass(/v-theme--dark/)
  await page.screenshot({ path: 'test-results/mode-fosc.png' })

  await say(page, 'mode clar')
  await expect(app).toHaveClass(/v-theme--light/)
})

test('Tasca 3: snackbar vermell amb el text no reconegut, que desapareix als 3 s', async ({ page }) => {
  await say(page, 'obre la finestra')

  const snackbar = page.getByTestId('error-snackbar')
  await expect(snackbar).toBeVisible()
  await expect(snackbar).toContainText('obre la finestra')
  await expect(snackbar.locator('.v-snackbar__wrapper')).toHaveClass(/bg-error/)

  await expect(snackbar).toBeHidden({ timeout: 4000 })
})