/**
 * Funció PURA: rep un text i retorna un objecte que descriu la comanda.
 * No sap res de Vue, del micròfon ni de la interfície.
 */
export function parseCommand(text) {
  const command = text.toLowerCase().trim()

  if (command.includes('saluda')) return { type: 'greet' }
  if (command.includes('ajuda')) return { type: 'help' }

  return { type: 'unknown', text }
}