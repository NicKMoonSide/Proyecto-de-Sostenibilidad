import { Link } from 'react-router'
import { useDatos, useUsuario } from '../../app/contextos'
import { useAccion, useCatalogo } from '../../app/hooks'
import { Aviso, Boton, Cargando, Tarjeta, Titulo } from '../../components/ui'
import { feed } from '../../domain/busqueda'

/** R4: espacio general y comunidades con pertenencia declarada (ADR-0005). */
export function Comunidades() {
  const usuario = useUsuario()
  const { repo } = useDatos()
  const { datos, error } = useCatalogo()
  const accion = useAccion()

  if (error) return <Aviso>{error}</Aviso>
  if (!datos) return <Cargando />

  return (
    <div>
      <Titulo>Comunidades</Titulo>
      {accion.error && <Aviso>{accion.error}</Aviso>}
      {accion.exito && <Aviso tipo="exito">{accion.exito}</Aviso>}
      <ul className="mt-3 grid gap-3">
        {datos.comunidades.map((c) => {
          const general = c.tipo === 'general'
          const miembros = datos.usuarios.filter((u) => u.comunidades.includes(c.id)).length
          const soyMiembro = usuario.comunidades.includes(c.id)
          const publicaciones = feed(datos.publicaciones, c.id).length
          return (
            <li key={c.id}>
              <Tarjeta>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">{c.nombre}</h2>
                    <p className="text-sm text-slate-600">{c.descripcion}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {general ? 'Abierto a todas las personas' : `${miembros} miembros`} · {publicaciones} publicaciones
                    </p>
                    {!general && (
                      <p className="mt-1 text-xs text-amber-800">Pertenencia declarada, no verificada.</p>
                    )}
                  </div>
                  {general ? (
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-800">Siempre disponible</span>
                  ) : soyMiembro ? (
                    <Boton
                      variante="secundario"
                      disabled={accion.ocupado}
                      onClick={() => accion.ejecutar(() => repo.salir(c.id, usuario.id), `Saliste de ${c.siglas}.`)}
                    >
                      Salir de {c.siglas}
                    </Boton>
                  ) : (
                    <Boton
                      disabled={accion.ocupado}
                      onClick={() => accion.ejecutar(() => repo.unirse(c.id, usuario.id), `Te uniste a ${c.siglas}.`)}
                    >
                      Unirme a {c.siglas}
                    </Boton>
                  )}
                </div>
                <Link to={`/?espacio=${c.id}`} className="mt-3 inline-block text-sm text-emerald-800 underline">
                  Ver publicaciones
                </Link>
              </Tarjeta>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
