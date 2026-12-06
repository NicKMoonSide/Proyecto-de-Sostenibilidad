import { Link } from 'react-router'
import { Laptop, MapPin, Users } from 'lucide-react'
import { useCatalogo, useConsulta } from '../../app/hooks'
import { Aviso, Cargando, Chip, EstadoVacio, Titulo } from '../../components/ui'
import { agendaEventos } from '../../domain/busqueda'
import { ETIQUETA_MODALIDAD } from '../../domain/etiquetas'
import { inscritosDe } from '../../domain/reglas'
import type { Evento, Inscripcion } from '../../domain/tipos'

function FilaEvento({ e, inscripciones, pasado }: { e: Evento; inscripciones: Inscripcion[]; pasado?: boolean }) {
  const total = inscritosDe(e.id, inscripciones).length
  const d = new Date(e.fechaHora)
  const lleno = e.cupo !== null && total >= e.cupo
  return (
    <li className={`flex overflow-hidden rounded-2xl border-2 border-noche bg-papel ${pasado ? 'opacity-70' : ''}`}>
      <div
        className={`flex w-20 shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-noche py-3 ${
          pasado ? 'bg-lila text-noche' : 'bg-amaranto text-white'
        }`}
      >
        <span className="titular text-5xl">{d.getDate()}</span>
        <span className="condensada font-bold lowercase">
          {d.toLocaleDateString('es-EC', { month: 'short' }).replace('.', '')}
        </span>
      </div>
      <div className="min-w-0 flex-1 p-3">
        <h3 className="titular text-2xl">
          <Link to={`/publicacion/${e.id}`} className="decoration-2 hover:underline">
            {e.titulo}
          </Link>
        </h3>
        <p className="text-noche/75">
          {d.toLocaleDateString('es-EC', { weekday: 'long' })},{' '}
          {d.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {e.modalidad && (
            <Chip icono={e.modalidad === 'presencial' ? MapPin : Laptop}>{ETIQUETA_MODALIDAD[e.modalidad]}</Chip>
          )}
          <Chip icono={Users}>{e.cupo === null ? `${total} inscritos` : `${total}/${e.cupo} inscritos`}</Chip>
          {lleno && !pasado && (
            <span className="rounded-full bg-carbon px-2.5 py-0.5 text-sm font-bold text-brote">Cupo lleno</span>
          )}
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
      <Titulo bajada="Talleres, ponencias y encuentros, del más cercano al más lejano.">Eventos</Titulo>
      <h2 className="titular mb-3 text-3xl">Próximos</h2>
      {proximos.length === 0 ? (
        <EstadoVacio>No hay eventos próximos. Organiza uno desde Crear.</EstadoVacio>
      ) : (
        <ul className="grid gap-3">
          {proximos.map((e) => (
            <FilaEvento key={e.id} e={e} inscripciones={inscripciones} />
          ))}
        </ul>
      )}
      {pasados.length > 0 && (
        <>
          <h2 className="titular mt-8 mb-3 text-3xl text-noche/70">Ya pasaron</h2>
          <ul className="grid gap-3">
            {pasados.map((e) => (
              <FilaEvento key={e.id} e={e} inscripciones={inscripciones} pasado />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
