// happy-dom no implementa totes les APIs del navegador.
// Els overlays de Vuetify (v-snackbar, v-dialog, v-menu...) necessiten visualViewport.
if (!globalThis.visualViewport) {
  const viewport = new EventTarget()
  Object.assign(viewport, {
    width: 1024, height: 768, scale: 1,
    offsetLeft: 0, offsetTop: 0, pageLeft: 0, pageTop: 0
  })
  globalThis.visualViewport = viewport
}