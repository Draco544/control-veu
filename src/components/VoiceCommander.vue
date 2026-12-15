<script setup>
import { ref } from 'vue'
import { useSpeechRecognition } from '@/composables/useSpeechRecognition'
import { parseCommand } from '@/utils/parseCommand'

const INITIAL_MESSAGE = 'Prem el botó per començar...'

// Estat de la interfície (és del component, no del micròfon)
const uiMessage = ref(INITIAL_MESSAGE)
const statusColor = ref('primary')

// Què fem amb cada frase que ens arriba del micròfon
function execute(text) {
  const command = parseCommand(text)

  switch (command.type) {
    case 'greet':
      uiMessage.value = "Hola! Benvingut a l'aplicació."
      statusColor.value = 'success'
      break
    case 'help':
      uiMessage.value = 'Aquesta és una prova de concepte.'
      statusColor.value = 'info'
      break
    default:
      uiMessage.value = `Comanda no reconeguda: "${command.text}"`
      statusColor.value = 'warning'
  }
}

// El composable s'encarrega del micròfon i ens avisa amb cada frase acabada
const { isSupported, isListening, interimTranscript, error, start } =
  useSpeechRecognition({ onFinalResult: execute })
</script>

<template>
  <v-container class="d-flex justify-center align-center fill-height">
    <v-card width="400" :color="statusColor" variant="tonal" data-testid="card">
      <v-card-item>
        <v-card-title class="text-h5 text-center">Control per Veu</v-card-title>
      </v-card-item>

      <v-card-text class="text-center py-4">
        <div class="mb-4">
          <v-icon
            :icon="isListening ? 'mdi-microphone' : 'mdi-microphone-off'"
            size="64"
            :class="{ 'text-red animate-pulse': isListening }"
          />
        </div>

        <p class="text-h6 font-weight-bold" data-testid="status">
          {{ isListening ? 'Escoltant...' : 'En espera' }}
        </p>

        <p v-if="interimTranscript" class="text-caption text-grey" data-testid="interim">
          Detectant: {{ interimTranscript }}
        </p>

        <p class="mt-2 text-body-1" data-testid="ui-message">{{ uiMessage }}</p>

        <v-alert v-if="error" type="error" class="mt-3" density="compact" data-testid="error">
          {{ isSupported ? error : 'El navegador no suporta la Web Speech API (fes servir Chrome o Edge).' }}
        </v-alert>
      </v-card-text>

      <v-card-actions class="justify-center pb-4">
        <v-btn
          variant="elevated" color="primary" size="large"
          :disabled="isListening || !isSupported"
          data-testid="listen-btn"
          @click="start"
        >
          Escolta
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<style scoped>
.animate-pulse { animation: pulse 1.5s infinite; }
@keyframes pulse {
  0% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.1); }
  100% { opacity: 1; transform: scale(1); }
}
</style>