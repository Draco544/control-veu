import { ref, getCurrentScope, onScopeDispose } from 'vue'

export function useSpeechRecognition(options = {}) {
  const {
    lang = 'ca-ES',
    onFinalResult = () => {},
    // Injecció de dependències: per defecte, l'API del navegador.
    // Als tests hi passarem una classe falsa.
    Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition
  } = options

  // 1. ESTAT REACTIU (cada crida al composable en crea un de nou)
  const isListening = ref(false)
  const transcript = ref('')
  const interimTranscript = ref('')
  const error = ref(null)
  const isSupported = Boolean(Recognition)

  if (!isSupported) {
    error.value = 'not-supported'
    return { isSupported, isListening, transcript, interimTranscript, error, start: () => {}, stop: () => {} }
  }

  // 2. RECURS EXTERN que encapsulem
  const recognition = new Recognition()
  recognition.lang = lang
  recognition.continuous = false // S'atura després d'una frase
  recognition.interimResults = true // Resultats parcials mentre parlem

  // 3. ESDEVENIMENTS -> ESTAT
  recognition.onstart = () => {
    isListening.value = true
    error.value = null
    interimTranscript.value = ''
    console.log('🎤 Micròfon obert. Comença a parlar...')
  }

  recognition.onaudiostart = () => console.log('🔊 Àudio detectat (hardware actiu)')
  recognition.onsoundstart = () => console.log('🔔 So detectat (soroll ambient o veu)')

  recognition.onend = () => {
    isListening.value = false
    interimTranscript.value = ''
    console.log('🛑 Escolta finalitzada.')
  }

  recognition.onerror = (event) => {
    isListening.value = false
    error.value = event.error
    console.error('❌ Error Speech API:', event.error)
  }

  recognition.onresult = (event) => {
    let finalChunk = ''
    let interimChunk = ''

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i]
      if (result.isFinal) finalChunk += result[0].transcript
      else interimChunk += result[0].transcript
    }

    interimTranscript.value = interimChunk
    if (finalChunk) {
      transcript.value = finalChunk
      // Avisem qui ens ha cridat (encara que el text sigui idèntic a l'anterior)
      onFinalResult(finalChunk)
    }
  }

  // 4. NETEJA: si el composable s'ha creat dins d'un component (o d'un effectScope),
  //    aturem el micròfon quan aquest es destrueixi.
  if (getCurrentScope()) {
    onScopeDispose(() => recognition.abort())
  }

  // 5. API PÚBLICA
  const start = () => recognition.start()
  const stop = () => recognition.stop()

  return { isSupported, isListening, transcript, interimTranscript, error, start, stop }
}