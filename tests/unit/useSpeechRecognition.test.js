import { describe, it, expect, vi, beforeEach } from 'vitest'
import { effectScope } from 'vue'
import { useSpeechRecognition } from '@/composables/useSpeechRecognition'
import { FakeRecognition } from '../helpers/FakeRecognition'

describe('useSpeechRecognition', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  it("comença sense escoltar i sense text", () => {
    const { isListening, transcript, error } = useSpeechRecognition({ Recognition: FakeRecognition })
    expect(isListening.value).toBe(false)
    expect(transcript.value).toBe('')
    expect(error.value).toBeNull()
  })

  it('configura el reconeixement en català', () => {
    useSpeechRecognition({ Recognition: FakeRecognition })
    expect(FakeRecognition.last.lang).toBe('ca-ES')
    expect(FakeRecognition.last.interimResults).toBe(true)
  })

  it('isListening passa a true en començar i a false en acabar', () => {
    const { isListening, start } = useSpeechRecognition({ Recognition: FakeRecognition })
    start()
    expect(isListening.value).toBe(true)
    FakeRecognition.last.speak('hola')
    expect(isListening.value).toBe(false)
  })

  it('mostra el text intermig i després el final', () => {
    const { transcript, interimTranscript, start } = useSpeechRecognition({ Recognition: FakeRecognition })
    start()
    FakeRecognition.last.speak('sal', { isFinal: false })
    expect(interimTranscript.value).toBe('sal')
    expect(transcript.value).toBe('')

    FakeRecognition.last.speak('saluda')
    expect(transcript.value).toBe('saluda')
    expect(interimTranscript.value).toBe('')
  })

  it('crida onFinalResult cada vegada, encara que el text es repeteixi', () => {
    const onFinalResult = vi.fn()
    const { start } = useSpeechRecognition({ Recognition: FakeRecognition, onFinalResult })
    start(); FakeRecognition.last.speak('saluda')
    start(); FakeRecognition.last.speak('saluda')
    expect(onFinalResult).toHaveBeenCalledTimes(2)
    expect(onFinalResult).toHaveBeenCalledWith('saluda')
  })

  it("guarda el codi d'error", () => {
    const { error, isListening, start } = useSpeechRecognition({ Recognition: FakeRecognition })
    start()
    FakeRecognition.last.fail('no-speech')
    expect(error.value).toBe('no-speech')
    expect(isListening.value).toBe(false)
  })

  it("indica que no està suportat si el navegador no té l'API", () => {
    const { isSupported, error } = useSpeechRecognition({ Recognition: undefined })
    expect(isSupported).toBe(false)
    expect(error.value).toBe('not-supported')
  })

  it("atura el micròfon quan es destrueix l'scope (p. ex. el component)", () => {
    const scope = effectScope()
    scope.run(() => useSpeechRecognition({ Recognition: FakeRecognition }))
    scope.stop()
    expect(FakeRecognition.last.aborted).toBe(true)
  })
})