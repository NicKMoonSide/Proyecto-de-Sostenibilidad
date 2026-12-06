import { useCallback, useSyncExternalStore } from 'react'

export type Tema = 'claro' | 'oscuro'
export const CLAVE_TEMA = 'oka:tema'

const oyentes = new Set<() => void>()

function temaInicial(): Tema {
  const guardado = localStorage.getItem(CLAVE_TEMA)
  if (guardado === 'claro' || guardado === 'oscuro') return guardado
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'
}

let actual: Tema | null = null

function leer(): Tema {
  if (actual === null) {
    actual = temaInicial()
    aplicar(actual)
  }
  return actual
}

function aplicar(t: Tema) {
  document.documentElement.classList.toggle('dark', t === 'oscuro')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'oscuro' ? '#17032e' : '#6a1bb0')
}

/** Tema claro u oscuro, guardado en el navegador. */
export function useTema() {
  const tema = useSyncExternalStore(
    (cb) => {
      oyentes.add(cb)
      return () => oyentes.delete(cb)
    },
    leer,
    () => 'claro' as Tema,
  )
  const alternar = useCallback(() => {
    actual = leer() === 'oscuro' ? 'claro' : 'oscuro'
    localStorage.setItem(CLAVE_TEMA, actual)
    aplicar(actual)
    oyentes.forEach((f) => f())
  }, [])
  return { tema, alternar }
}
