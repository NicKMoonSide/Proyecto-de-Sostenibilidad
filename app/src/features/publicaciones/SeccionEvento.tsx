import { Link } from 'react-router'
import { useDatos } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { Aviso, Boton, Tarjeta } from '../../components/ui'
import { estaInscrito, eventoPasado, validarInscripcion, vistaInscritos } from '../../domain/reglas'
import type { Evento, Usuario } from '../../domain/tipos'

/** R7, RN-05, RN-06: inscripción con cupo y lista solo para el organizador. */
export function SeccionEvento({ p, usuario, usuarios }: { p: Evento; usuario: Usuario; usuarios: Usuario[] }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const { datos: inscripciones } = useConsulta((r) => r.listarInscripciones(), [])
  if (!inscripciones) return null

  const ahora = new Date()
  const { total, lista } = vistaInscritos(p, usuario, inscripciones)
  const inscrito = estaInscrito(p.id, usuario.id, inscripciones)
  const puede = validarInscripcion(p, usuario, inscripciones, ahora)
  const pasado = eventoPasado(p, ahora)

  return (
    <Tarjeta>
      <h2 className="mb-2 text-lg font-semibold">Inscripciones</h2>
      <p className="mb-3 text-sm text-slate-700">
        <strong>{total}</strong> {total === 1 ? 'persona inscrita' : 'personas inscritas'}
        {p.cupo !== null && <> de {p.cupo} cupos</>}
        {pasado && ' · Evento finalizado'}
      </p>
      {accion.error && <div className="mb-3"><Aviso>{accion.error}</Aviso></div>}
      {accion.exito && <div className="mb-3"><Aviso tipo="exito">{accion.exito}</Aviso></div>}

      {lista ? (
        <div>
          <h3 className="mb-2 font-semibold">Lista de inscritos (solo la ves tú como organizador)</h3>
          {lista.length === 0 ? (
            <p className="text-sm text-slate-500">Todavía no hay inscritos.</p>
          ) : (
            <ol className="list-decimal pl-5 text-sm">
              {lista.map((i) => (
                <li key={i.id}>
                  <Link to={`/perfil/${i.usuarioId}`} className="text-emerald-800 underline">
                    {usuarios.find((u) => u.id === i.usuarioId)?.nombre ?? 'Usuario'}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      ) : inscrito ? (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-emerald-800">✔ Estás inscrito</span>
          {!pasado && (
            <Boton
              variante="secundario"
              disabled={accion.ocupado}
              onClick={() => accion.ejecutar(() => repo.cancelarInscripcion(p.id, usuario.id), 'Inscripción cancelada.')}
            >
              Cancelar inscripción
            </Boton>
          )}
        </div>
      ) : puede.ok ? (
        <Boton
          disabled={accion.ocupado}
          onClick={() => accion.ejecutar(() => repo.inscribir(p.id, usuario.id), 'Inscripción confirmada.')}
        >
          Inscribirme
        </Boton>
      ) : (
        <Aviso tipo="info">{puede.error}</Aviso>
      )}
    </Tarjeta>
  )
}
