import confetti from 'canvas-confetti'

const COLORES = ['#6a1bb0', '#7be36f', '#ffffff', '#ebddff', '#2a0845']

let soporte: boolean | undefined
const puedeDibujar = () =>
  (soporte ??= (() => {
    try {
      return !!document.createElement('canvas').getContext('2d')
    } catch {
      return false
    }
  })())

/** Lluvia de confeti en los colores de OKa! al confirmar algo importante. */
export function celebrar() {
  if (!puedeDibujar()) return
  try {
    void confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 42,
      origin: { y: 0.7 },
      colors: COLORES,
      shapes: ['square', 'circle'],
      disableForReducedMotion: true,
    })
  } catch {
    // Sin canvas (pruebas o navegador antiguo): no pasa nada.
  }
}
