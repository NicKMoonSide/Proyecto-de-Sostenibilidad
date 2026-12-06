import { useNavigate } from 'react-router'
import { useDatos, useSesion } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { Aviso, Cargando } from '../../components/ui'
import { USUARIOS_DEMO } from '../../data/seed'

const ROL_DEMO: Record<string, string> = {
  'u-ana': 'Estudiante de la ESPOCH. Ve contactos, solicita colaborar y se inscribe a eventos.',
  'u-carlos': 'Docente. Organiza el «Taller de Python» y es responsable de la «App de reciclaje».',
  'u-lucia': 'Emprendedora sin comunidad declarada. Responsable del «Huerto urbano».',
  'u-marco': 'Moderador. Revisa denuncias y aplica medidas.',
}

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
    <main id="contenido" className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-5 px-4 py-10">
      <div className="text-center">
        <p className="text-4xl" aria-hidden="true">🌱</p>
        <h1 className="mt-2 text-3xl font-bold text-emerald-800">Plataforma Comunitaria</h1>
        <p className="mt-1 text-slate-600">Productos, servicios, proyectos y eventos de la comunidad universitaria.</p>
      </div>
      <Aviso tipo="info">
        <strong>Prototipo con sesión simulada.</strong> Elige un usuario de demostración. El registro con correo o
        Google llegará con el backend.
      </Aviso>
      {exito && <Aviso tipo="exito">{exito}</Aviso>}
      <h2 className="text-lg font-semibold">Entrar como…</h2>
      {!usuarios ? (
        <Cargando />
      ) : (
        <ul className="grid gap-3">
          {USUARIOS_DEMO.map((id) => {
            const u = usuarios.find((x) => x.id === id)
            if (!u) return null
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => elegir(id)}
                  className={`w-full rounded-xl border bg-white p-4 text-left shadow-sm hover:border-emerald-500 ${
                    usuarioId === id ? 'border-emerald-600' : 'border-slate-200'
                  }`}
                >
                  <span className="block font-semibold text-slate-900">{u.nombre}</span>
                  <span className="block text-sm text-slate-600">{ROL_DEMO[id]}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <button type="button" onClick={reiniciar} className="self-center text-sm text-slate-500 underline">
        Reiniciar demo
      </button>
    </main>
  )
}
