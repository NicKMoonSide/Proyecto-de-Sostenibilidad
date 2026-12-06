import { Link, useSearchParams } from 'react-router'
import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useCatalogo } from '../../app/hooks'
import { ListaPublicaciones } from '../../components/TarjetaPublicacion'
import { Aviso, Cargando, EstadoVacio, Titulo } from '../../components/ui'
import { feed } from '../../domain/busqueda'
import { Marquesina } from '../../components/efectos'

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
  const ultimos = feed(datos.publicaciones)
    .slice(0, 6)
    .map((p) => p.titulo)

  return (
    <div>
      <Titulo
        bajada="Lo que la comunidad trae hoy: cosas para vender, oficios, proyectos que buscan gente y eventos."
        accion={
          <Link
            to="/crear"
            className="pulsable inline-flex items-center gap-1.5 rounded-xl border-2 border-noche bg-brote px-4 py-2 font-bold text-carbon hover:bg-amaranto hover:text-white"
          >
            <Plus aria-hidden="true" size={18} strokeWidth={2.75} />
            Publicar
          </Link>
        }
      >
        Inicio
      </Titulo>
      <Marquesina textos={ultimos} />
      <div
        role="group"
        aria-label="Espacio"
        className="mb-6 inline-flex flex-wrap gap-1 rounded-2xl border-2 border-noche bg-lila p-1"
      >
        {opciones.map((o) => {
          const activo = espacio === o.id
          return (
            <button
              key={o.id || 'todo'}
              type="button"
              aria-pressed={activo}
              onClick={() => setParams(o.id ? { espacio: o.id } : {})}
              className={`relative rounded-xl px-4 py-1.5 font-bold ${activo ? 'text-white' : 'text-noche hover:bg-brote hover:text-carbon'}`}
            >
              {activo && (
                <motion.span
                  layoutId="pastilla-espacio"
                  className="absolute inset-0 rounded-xl bg-amaranto"
                  transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                />
              )}
              <span className="relative">{o.texto}</span>
            </button>
          )
        })}
      </div>
      {lista.length === 0 ? (
        <EstadoVacio>Este espacio todavía está vacío. Publica lo primero.</EstadoVacio>
      ) : (
        <ListaPublicaciones publicaciones={lista} usuarios={datos.usuarios} comunidades={datos.comunidades} />
      )}
    </div>
  )
}
