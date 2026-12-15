import { test, expect } from '@playwright/test'
import { openApp, say } from './helpers'

test.beforeEach(async ({ page }) => {
  await openApp(page)
})

test("mostra l'estat inicial", async ({ page }) => {
  await expect(page.getByText('Control per Veu')).toBeVisible()
  await expect(page.getByTestId('status')).toHaveText('En espera')
  await expect(page.getByTestId('listen-btn')).toBeEnabled()
})

test('saluda en dir "saluda"', async ({ page }) => {
  await say(page, 'Saluda')
  await expect(page.getByTestId('ui-message')).toHaveText("Hola! Benvingut a l'aplicació.")
})

test('es pot repetir la mateixa comanda', async ({ page }) => {
  await say(page, 'ajuda')
  await say(page, 'saluda')
  await say(page, 'saluda')
  await expect(page.getByTestId('ui-message')).toContainText('Hola!')
})

test('avisa si la comanda no es reconeix', async ({ page }) => {
  await say(page, 'fes un cafè')
  await expect(page.getByTestId('ui-message')).toContainText('fes un cafè')
})