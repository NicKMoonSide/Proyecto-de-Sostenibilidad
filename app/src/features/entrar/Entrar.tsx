import { useNavigate } from 'react-router'
import { useDatos, useSesion } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { Faja } from '../../components/Faja'
import { BotonTema } from '../../components/efectos'
import { LEMA_APP, NOMBRE_APP } from '../../components/marca'
import { Aviso, Cargando } from '../../components/ui'
import { USUARIOS_DEMO } from '../../data/seed'

const ROL_DEMO: Record<string, { rol: string; muestra: string; color: string }> = {
  'u-ana': {
    rol: 'Estudiante',
    muestra: 'Contacta, pide sumarse a proyectos y se inscribe en eventos.',
    color: 'bg-brote text-carbon',
  },
  'u-carlos': {
    rol: 'Docente',
    muestra: 'Organiza el taller de Python y decide quién entra a la app de reciclaje.',
    color: 'bg-lila text-noche',
  },
  'u-lucia': {
    rol: 'Emprendedora',
    muestra: 'Todavía no es de ESPOCH. Lleva el huerto urbano.',
    color: 'bg-papel text-noche',
  },
  'u-marco': {
    rol: 'Moderador',
    muestra: 'Revisa denuncias y decide qué se retira.',
    color: 'bg-carbon text-nube',
  },
}

const iniciales = (n: string) =>
  n
    .split(' ')
    .slice(0, 2)
    .map((x) => x[0])
    .join('')

/** R1: sesión simulada con usuarios de demostración. */
export function Entrar() {
  const { entrar, usuarioId } = useSesion()
  const { repo } = useDatos()
  const navegar = useNavigate()
  const { ejecutar, exito } = useAccion()
  const { datos: usuarios } = useConsulta((r) => r.listarUsuarios(), [])

  const elegir = (id: string) => {
    entrar(id)
    navegar('/')
  }

  const reiniciar = () => {
    if (window.confirm('¿Restaurar los datos de ejemplo? Se perderán los cambios de la demo.'))
      void ejecutar(() => repo.reiniciar(), 'Datos de ejemplo restaurados.')
  }

  return (
    <div className="grano min-h-dvh bg-papel">
      <header className="bg-amaranto text-white">
        <div className="relative mx-auto max-w-3xl px-5 pt-14 pb-8">
          <BotonTema className="absolute top-4 right-5" />
          <h1 className="titular text-[min(30vw,11rem)] text-brote">{NOMBRE_APP}</h1>
          <p className="mt-3 max-w-md text-xl font-semibold">{LEMA_APP}.</p>
        </div>
        <Faja tejer />
      </header>

      <main id="contenido" className="mx-auto grid max-w-3xl gap-5 px-5 py-8">
        <Aviso tipo="info">
          Esto es un prototipo y la sesión es simulada. Elige con quién entrar; el registro con correo o Google
          llegará con el backend.
        </Aviso>
        {exito && <Aviso tipo="exito">{exito}</Aviso>}
        <h2 className="titular text-4xl">Entrar como…</h2>
        {!usuarios ? (
          <Cargando />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {USUARIOS_DEMO.map((id) => {
              const u = usuarios.find((x) => x.id === id)
              const demo = ROL_DEMO[id]
              if (!u || !demo) return null
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => elegir(id)}
                    className={`pulsable flex h-full w-full items-start gap-3 rounded-3xl border-2 border-noche p-4 text-left ${demo.color} ${
                      usuarioId === id ? 'ring-4 ring-amaranto ring-offset-2' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="titular grid size-14 shrink-0 place-items-center rounded-full border-2 border-current text-2xl"
                    >
                      {iniciales(u.nombre)}
                    </span>
                    <span>
                      <span className="block text-sm font-bold opacity-80">{demo.rol}</span>
                      <span className="titular block text-3xl">{u.nombre}</span>
                      <span className="mt-1 block text-[15px] opacity-90">{demo.muestra}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        <button type="button" onClick={reiniciar} className="justify-self-start font-semibold text-paramo underline">
          Reiniciar demo
        </button>
      </main>
    </div>
  )
}
