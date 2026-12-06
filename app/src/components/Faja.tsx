import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/**
 * Faja tejida de rombos (inspirada en los chumbis de Chimborazo).
 * Es el elemento memorable de la identidad «La Minga». Decorativa: aria-hidden.
 */
export function Faja({ tejer = false, className = '' }: { tejer?: boolean; className?: string }) {
  const id = useId().replace(/:/g, '')
  const reducido = useReducedMotion()
  const animar = tejer && !reducido

  return (
    <motion.div
      aria-hidden="true"
      className={`h-6 w-full overflow-hidden ${className}`}
      initial={animar ? { clipPath: 'inset(0 100% 0 0)' } : false}
      animate={{ clipPath: 'inset(0 0% 0 0)' }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      <svg width="100%" height="24" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`rombo-${id}`} width="32" height="16" patternUnits="userSpaceOnUse" y="4">
            <rect width="32" height="16" fill="#6a1bb0" />
            <polygon points="16,1 28,8 16,15 4,8" fill="#7be36f" />
            <polygon points="16,5 22,8 16,11 10,8" fill="#2a0845" />
            <polygon points="0,4 4,8 0,12" fill="#fff" />
            <polygon points="32,4 28,8 32,12" fill="#fff" />
          </pattern>
        </defs>
        <rect width="100%" height="2" fill="#2a0845" />
        <rect y="2" width="100%" height="2" fill="#ebddff" />
        <rect y="4" width="100%" height="16" fill={`url(#rombo-${id})`} />
        <rect y="20" width="100%" height="2" fill="#ebddff" />
        <rect y="22" width="100%" height="2" fill="#2a0845" />
      </svg>
    </motion.div>
  )
}
