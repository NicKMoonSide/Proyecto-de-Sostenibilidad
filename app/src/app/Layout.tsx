import { NavLink, Navigate, useLocation, useNavigate, useOutlet } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  CalendarDays,
  House,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Faja } from '../components/Faja'
import { BotonTema } from '../components/efectos'
import { NOMBRE_APP } from '../components/marca'
import { Cargando } from '../components/ui'
import { esModerador } from '../domain/reglas'
import { useSesion, useUsuario } from './contextos'

interface Item {
  a: string
  texto: string
  icono: LucideIcon
}

const ITEMS: Item[] = [
  { a: '/', texto: 'Inicio', icono: House },
  { a: '/explorar', texto: 'Explorar', icono: Search },
  { a: '/crear', texto: 'Crear', icono: Plus },
  { a: '/eventos', texto: 'Eventos', icono: CalendarDays },
  { a: '/comunidades', texto: 'Comunidades', icono: Users },
  { a: '/perfil', texto: 'Perfil', icono: UserRound },
]
const MODERACION: Item = { a: '/moderacion', texto: 'Moderación', icono: ShieldCheck }

function Navegacion() {
  const usuario = useUsuario()
  const items = esModerador(usuario) ? [...ITEMS, MODERACION] : ITEMS
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-brote bg-carbon pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col md:border-t-0 md:border-r-2 md:border-carbon"
    >
      <p className="titular hidden px-6 pt-7 pb-6 text-6xl text-brote md:block">{NOMBRE_APP}</p>
      <ul className="flex justify-around px-1 md:flex-col md:gap-1 md:px-3">
        {items.map((i) => {
          const Icono = i.icono
          return (
            <li key={i.a} className="flex-1 md:flex-none">
              <NavLink
                to={i.a}
                end={i.a === '/'}
                className={({ isActive }) =>
                  `relative flex flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[11px] font-semibold md:flex-row md:gap-3 md:px-4 md:py-3 md:text-base ${
                    isActive ? 'text-carbon' : 'text-nube hover:text-brote'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="pastilla-nav"
                        className="absolute inset-x-1 inset-y-1 rounded-2xl bg-brote md:inset-0"
                        transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                      />
                    )}
                    <Icono aria-hidden="true" size={22} strokeWidth={2.25} className="relative" />
                    <span className="relative">{i.texto}</span>
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
      <Faja className="mt-auto hidden md:block" />
    </nav>
  )
}

function Cabecera() {
  const usuario = useUsuario()
  const { salir } = useSesion()
  const navegar = useNavigate()
  return (
    <header className="bg-amaranto text-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
        <span className="titular text-3xl text-brote md:hidden">{NOMBRE_APP}</span>
        <span className="rounded-full border-2 border-white/80 px-2 py-0.5 text-xs font-bold">Sesión simulada</span>
        <BotonTema />
        <span className="ml-auto truncate font-semibold" aria-label="Usuario actual">
          {usuario.nombre}
          {esModerador(usuario) && ' (moderador)'}
        </span>
        <button
          type="button"
          onClick={() => navegar('/entrar')}
          className="rounded-xl border-2 border-carbon bg-brote px-3 py-1 text-sm font-bold text-carbon hover:-rotate-2 hover:bg-nube"
        >
          Cambiar usuario
        </button>
        <button
          type="button"
          onClick={() => {
            salir()
            navegar('/entrar')
          }}
          className="inline-flex items-center gap-1 rounded-xl px-2 py-1 text-sm font-semibold text-nube hover:bg-carbon hover:text-brote"
        >
          <LogOut aria-hidden="true" size={16} />
          Cerrar sesión
        </button>
      </div>
      <Faja tejer />
    </header>
  )
}

/** Transición entre pantallas: la página sale inclinada y la nueva entra «sellada». */
function PaginaAnimada() {
  const ubicacion = useLocation()
  const salida = useOutlet()
  const reducido = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={ubicacion.pathname}
        initial={reducido ? { opacity: 0 } : { opacity: 0, y: 28, rotate: -1.2, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        exit={reducido ? { opacity: 0 } : { opacity: 0, x: -36, rotate: 1, transition: { duration: 0.14 } }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        style={{ transformOrigin: 'top left' }}
      >
        {salida}
      </motion.div>
    </AnimatePresence>
  )
}

/** R1.1: las rutas internas exigen sesión. */
export function RequiereSesion() {
  const { usuarioId, usuario, cargando } = useSesion()
  const ubicacion = useLocation()
  if (!usuarioId) return <Navigate to="/entrar" replace state={{ desde: ubicacion.pathname }} />
  if (!usuario) return cargando ? <Cargando /> : <Navigate to="/entrar" replace />

  return (
    <div className="grano min-h-dvh overflow-x-clip md:flex">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-brote focus:text-carbon focus:p-3 focus:font-bold"
      >
        Saltar al contenido
      </a>
      <Navegacion />
      <div className="min-w-0 flex-1 pb-28 md:pb-0">
        <Cabecera />
        <main id="contenido" className="mx-auto max-w-3xl px-4 py-7">
          <PaginaAnimada />
        </main>
      </div>
    </div>
  )
}
