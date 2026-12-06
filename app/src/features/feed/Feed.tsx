import { Link, useSearchParams } from 'react-router'
import { useCatalogo } from '../../app/hooks'
import { ListaPublicaciones } from '../../components/TarjetaPublicacion'
import { Aviso, Cargando, EstadoVacio, Titulo } from '../../components/ui'
import { feed } from '../../domain/busqueda'

/** R3: feed cronológico con tipos diferenciados y filtro por espacio. */
export function Feed() {
  const { datos, error } = useCatalogo()
  const [params, setParams] = useSearchParams()
  const espacio = params.get('espacio') ?? ''

  if (error) return <Aviso>{error}</Aviso>
  if (!datos) return <Cargando />

  const opciones = [
    { id: '', texto: 'Todo' },
    ...datos.comunidades.map((c) => ({ id: c.id, texto: c.tipo === 'general' ? 'Espacio general' : c.siglas })),
  ]
  const lista = feed(datos.publicaciones, espacio)

  return (
    <div>
      <Titulo
        accion={
          <Link to="/crear" className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800">
            + Publicar
          </Link>
        }
      >
        Inicio
      </Titulo>
      <div role="group" aria-label="Espacio" className="mb-4 flex flex-wrap gap-2">
        {opciones.map((o) => (
          <button
            key={o.id || 'todo'}
            type="button"
            aria-pressed={espacio === o.id}
            onClick={() => setParams(o.id ? { espacio: o.id } : {})}
            className={`rounded-full px-3 py-1.5 text-sm ring-1 ${
              espacio === o.id
                ? 'bg-emerald-700 text-white ring-emerald-700'
                : 'bg-white text-slate-700 ring-slate-300 hover:bg-slate-50'
            }`}
          >
            {o.texto}
          </button>
        ))}
      </div>
      {lista.length === 0 ? (
        <EstadoVacio>No hay publicaciones en este espacio todavía.</EstadoVacio>
      ) : (
        <ListaPublicaciones publicaciones={lista} usuarios={datos.usuarios} comunidades={datos.comunidades} />
      )}
    </div>
  )
}
