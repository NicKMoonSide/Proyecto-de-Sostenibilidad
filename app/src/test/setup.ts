import { MotionGlobalConfig } from 'motion/react'
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom no implementa matchMedia (lo usa Motion para prefers-reduced-motion).
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({ matches: false, media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false }) as MediaQueryList
}

// Sin animaciones en pruebas: las transiciones de página no retrasan los asserts.
MotionGlobalConfig.skipAnimations = true
