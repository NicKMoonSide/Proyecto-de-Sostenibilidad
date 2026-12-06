import { Link } from 'react-router'
import { useCatalogo, useConsulta } from '../../app/hooks'
import { fechaHora } from '../../components/formato'
import { Aviso, Cargando, Chip, EstadoVacio, Titulo } from '../../components/ui'
import { agendaEventos } from '../../domain/busqueda'
import { ETIQUETA_MODALIDAD } from '../../domain/etiquetas'
import { inscritosDe } from '../../domain/reglas'
import type { Evento, Inscripcion } from '../../domain/tipos'

function FilaEvento({ e, inscripciones }: { e: Evento; inscripciones: Inscripcion[] }) {
  const total = inscritosDe(e.id, inscripciones).length
  const d = new Date(e.fechaHora)
  return (
    <li className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-emerald-50 text-emerald-900">
        <span className="text-xl font-bold">{d.getDate()}</span>
        <span className="text-xs uppercase">{d.toLocaleDateString('es-EC', { month: 'short' })}</span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">
          <Link to={`/publicacion/${e.id}`} className="hover:underline">{e.titulo}</Link>
        </h3>
        <p className="text-sm text-slate-600">{fechaHora(e.fechaHora)}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {e.modalidad && <Chip>{ETIQUETA_MODALIDAD[e.modalidad]}</Chip>}
          <Chip>{e.cupo === null ? `${total} inscritos` : `${total}/${e.cupo} inscritos`}</Chip>
        </div>
      </div>
    </li>
  )
}

/** R10.4: próximos eventos por fecha, y los pasados aparte. */
export function Eventos() {
  const { datos, error } = useCatalogo()
  const { datos: inscripciones } = useConsulta((r) => r.listarInscripciones(), [])
  if (error) return <Aviso>{error}</Aviso>
  if (!datos || !inscripciones) return <Cargando />
  const { proximos, pasados } = agendaEventos(datos.publicaciones, new Date())

  return (
    <div>
      <Titulo>Eventos</Titulo>
      <h2 className="mb-2 text-lg font-semibold">Próximos</h2>
      {proximos.length === 0 ? (
        <EstadoVacio>No hay eventos próximos.</EstadoVacio>
      ) : (
        <ul className="grid gap-3">
          {proximos.map((e) => <FilaEvento key={e.id} e={e} inscripciones={inscripciones} />)}
        </ul>
      )}
      {pasados.length > 0 && (
        <>
          <h2 className="mt-6 mb-2 text-lg font-semibold text-slate-500">Pasados</h2>
          <ul className="grid gap-3 opacity-70">
            {pasados.map((e) => <FilaEvento key={e.id} e={e} inscripciones={inscripciones} />)}
          </ul>
        </>
      )}
    </div>
  )
}
