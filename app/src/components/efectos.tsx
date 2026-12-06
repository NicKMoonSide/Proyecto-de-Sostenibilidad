import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useTema } from '../app/tema'

/** Botón para cambiar entre modo claro y oscuro. */
export function BotonTema({ className = '' }: { className?: string }) {
  const { tema, alternar } = useTema()
  const oscuro = tema === 'oscuro'
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-pressed={oscuro}
      className={`grid size-9 place-items-center overflow-hidden rounded-full border-2 border-carbon bg-nube text-carbon hover:bg-brote ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={tema}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          {oscuro ? <Moon size={18} strokeWidth={2.5} aria-hidden="true" /> : <Sun size={18} strokeWidth={2.5} aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

/** Marquesina con lo último publicado (recurso de la skill maximalist-design). */
export function Marquesina({ textos }: { textos: string[] }) {
  const reducido = useReducedMotion()
  if (textos.length === 0) return null
  const fila = (oculta: boolean) => (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center">
      {textos.map((t, i) => (
        <li key={i} className="titular flex items-center gap-4 px-4 text-2xl whitespace-nowrap">
          <span aria-hidden="true" className="text-brote">◆</span>
          {t}
        </li>
      ))}
    </ul>
  )
  return (
    <div
      aria-label="Lo último en OKa!"
      className="group relative -mx-4 mb-7 -rotate-1 overflow-hidden border-y-2 border-carbon bg-carbon py-2 text-nube sm:mx-0 sm:rounded-xl sm:border-2"
    >
      <div className={`flex w-max ${reducido ? '' : 'animate-marquesina group-hover:[animation-play-state:paused]'}`}>
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  )
}

/** Sello de estrella para lo recién publicado. */
export function SelloNuevo() {
  return (
    <motion.span
      aria-label="Nuevo"
      whileHover={{ rotate: 200, scale: 1.12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 12 }}
      className="absolute -top-4 -right-3 z-10 grid size-16 rotate-12 place-items-center"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0" aria-hidden="true">
        <polygon
          fill="#7be36f"
          stroke="#2a0845"
          strokeWidth="5"
          points="50,2 61,22 83,13 79,37 98,50 79,63 83,87 61,78 50,98 39,78 17,87 21,63 2,50 21,37 17,13 39,22"
        />
      </svg>
      <span aria-hidden="true" className="titular relative text-lg text-carbon">¡Nuevo!</span>
    </motion.span>
  )
}
