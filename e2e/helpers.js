import path from 'node:path'

export async function openApp(page) {
  await page.addInitScript({ path: path.resolve('e2e/fake-speech.js') })
  await page.goto('/')
}

export async function say(page, text) {
  await page.getByTestId('listen-btn').click()
  await page.evaluate((t) => window.__speak(t), text)
}