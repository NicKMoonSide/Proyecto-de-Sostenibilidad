import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { Cargando } from '../components/ui'
import { esModerador } from '../domain/reglas'
import { useSesion, useUsuario } from './contextos'

interface Item {
  a: string
  texto: string
  icono: string
}

const ITEMS: Item[] = [
  { a: '/', texto: 'Inicio', icono: '🏠' },
  { a: '/explorar', texto: 'Explorar', icono: '🔍' },
  { a: '/crear', texto: 'Crear', icono: '➕' },
  { a: '/eventos', texto: 'Eventos', icono: '📅' },
  { a: '/comunidades', texto: 'Comunidades', icono: '👥' },
  { a: '/perfil', texto: 'Perfil', icono: '👤' },
]
const MODERACION: Item = { a: '/moderacion', texto: 'Moderación', icono: '🛡️' }

function Navegacion() {
  const usuario = useUsuario()
  const items = esModerador(usuario) ? [...ITEMS, MODERACION] : ITEMS
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white md:sticky md:top-0 md:h-dvh md:w-60 md:shrink-0 md:border-t-0 md:border-r"
    >
      <p className="hidden px-5 py-5 text-lg font-bold text-emerald-800 md:block">
        <span aria-hidden="true">🌱</span> Comunidad ESPOCH
      </p>
      <ul className="flex justify-around md:flex-col md:gap-1 md:px-3">
        {items.map((i) => (
          <li key={i.a} className="flex-1 md:flex-none">
            <NavLink
              to={i.a}
              end={i.a === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-1 py-2 text-[11px] md:flex-row md:gap-3 md:rounded-lg md:px-3 md:text-sm ${
                  isActive
                    ? 'font-semibold text-emerald-800 md:bg-emerald-50'
                    : 'text-slate-600 hover:text-slate-900 md:hover:bg-slate-100'
                }`
              }
            >
              <span aria-hidden="true" className="text-lg md:text-base">
                {i.icono}
              </span>
              {i.texto}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Cabecera() {
  const usuario = useUsuario()
  const { salir } = useSesion()
  const navegar = useNavigate()
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 px-4 py-2">
        <span className="font-bold text-emerald-800 md:hidden">
          <span aria-hidden="true">🌱</span> Comunidad
        </span>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
          Sesión simulada
        </span>
        <span className="ml-auto truncate text-sm text-slate-700" aria-label="Usuario actual">
          {usuario.nombre}
          {esModerador(usuario) && ' (moderador)'}
        </span>
        <button
          type="button"
          onClick={() => navegar('/entrar')}
          className="rounded-lg px-2 py-1 text-sm text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50"
        >
          Cambiar usuario
        </button>
        <button
          type="button"
          onClick={() => {
            salir()
            navegar('/entrar')
          }}
          className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}

/** R1.1: las rutas internas exigen sesión. */
export function RequiereSesion() {
  const { usuarioId, usuario, cargando } = useSesion()
  const ubicacion = useLocation()
  if (!usuarioId) return <Navigate to="/entrar" replace state={{ desde: ubicacion.pathname }} />
  if (!usuario) return cargando ? <Cargando /> : <Navigate to="/entrar" replace />

  return (
    <div className="min-h-dvh md:flex">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-2"
      >
        Saltar al contenido
      </a>
      <Navegacion />
      <div className="min-w-0 flex-1 pb-24 md:pb-0">
        <Cabecera />
        <main id="contenido" className="mx-auto max-w-3xl px-4 py-5">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
