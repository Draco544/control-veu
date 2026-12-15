// S'injecta a la pàgina ABANS que carregui l'app (page.addInitScript).
// Substitueix la Web Speech API per una versió controlable des del test.
class FakeSpeechRecognition {
  constructor() {
    window.__recognition = this
  }
  start() { this.onstart?.() }
  stop() { this.onend?.() }
  abort() {}
}

window.SpeechRecognition = FakeSpeechRecognition
window.webkitSpeechRecognition = FakeSpeechRecognition

// "Parlar" des del test: simula un resultat final i el final de l'escolta
window.__speak = (text) => {
  const result = [{ transcript: text }]
  result.isFinal = true
  window.__recognition.onresult?.({ resultIndex: 0, results: [result] })
  window.__recognition.onend?.()
}