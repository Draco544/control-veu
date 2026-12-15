/**
 * Doble de test de SpeechRecognition.
 * Imita l'API real i ens permet "parlar" des del test.
 */
export class FakeRecognition {
  static last = null // última instància creada

  constructor() {
    this.started = false
    this.aborted = false
    FakeRecognition.last = this
  }

  start() {
    this.started = true
    this.onstart?.()
  }

  stop() {
    this.started = false
    this.onend?.()
  }

  abort() {
    this.aborted = true
    this.started = false
  }

  // --- Mètodes només per als tests ---
  speak(text, { isFinal = true } = {}) {
    const result = [{ transcript: text }]
    result.isFinal = isFinal
    this.onresult?.({ resultIndex: 0, results: [result] })
    if (isFinal) this.stop()
  }

  fail(errorCode) {
    this.onerror?.({ error: errorCode })
    this.onend?.()
  }
}