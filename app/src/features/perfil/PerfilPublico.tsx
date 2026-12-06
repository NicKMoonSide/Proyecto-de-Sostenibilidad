import { Link, useParams } from 'react-router'
import { useUsuario } from '../../app/contextos'
import { useCatalogo } from '../../app/hooks'
import { ListaPublicaciones } from '../../components/TarjetaPublicacion'
import { Aviso, Cargando, Chip, EstadoVacio, Tarjeta, Titulo } from '../../components/ui'
import { feed } from '../../domain/busqueda'

/** R11.5: perfil público sin datos de contacto. */
export function PerfilPublico() {
  const { id = '' } = useParams()
  const actual = useUsuario()
  const { datos, error } = useCatalogo()
  if (error) return <Aviso>{error}</Aviso>
  if (!datos) return <Cargando />

  const u = datos.usuarios.find((x) => x.id === id)
  if (!u) return <Titulo>Perfil no encontrado</Titulo>
  const comunidades = datos.comunidades.filter((c) => u.comunidades.includes(c.id))
  const publicaciones = feed(datos.publicaciones).filter((p) => p.autorId === u.id)

  return (
    <div className="grid gap-4">
      <Titulo
        accion={
          actual.id === u.id && (
            <Link to="/perfil" className="text-sm text-emerald-800 underline">Editar perfil</Link>
          )
        }
      >
        {u.nombre}
      </Titulo>
      <Tarjeta className="grid gap-3 text-sm">
        {u.carrera && <p className="font-medium text-slate-700">{u.carrera}</p>}
        {u.biografia && <p>{u.biografia}</p>}
        {comunidades.length > 0 && (
          <p>
            Miembro declarado de: {comunidades.map((c) => c.siglas).join(', ')}{' '}
            <span className="text-xs text-amber-800">(no verificado)</span>
          </p>
        )}
        {u.habilidades.length > 0 && (
          <div>
            <h2 className="mb-1 text-xs font-medium uppercase text-slate-500">Habilidades</h2>
            <div className="flex flex-wrap gap-1">{u.habilidades.map((h) => <Chip key={h}>{h}</Chip>)}</div>
          </div>
        )}
        {u.intereses.length > 0 && (
          <div>
            <h2 className="mb-1 text-xs font-medium uppercase text-slate-500">Intereses</h2>
            <div className="flex flex-wrap gap-1">{u.intereses.map((h) => <Chip key={h}>{h}</Chip>)}</div>
          </div>
        )}
        {u.experiencia && (
          <div>
            <h2 className="mb-1 text-xs font-medium uppercase text-slate-500">Experiencia</h2>
            <p>{u.experiencia}</p>
          </div>
        )}
        {u.portafolio && (
          <a href={u.portafolio} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">
            Portafolio
          </a>
        )}
      </Tarjeta>
      <h2 className="text-lg font-semibold">Publicaciones</h2>
      {publicaciones.length === 0 ? (
        <EstadoVacio>Sin publicaciones activas.</EstadoVacio>
      ) : (
        <ListaPublicaciones publicaciones={publicaciones} usuarios={datos.usuarios} comunidades={datos.comunidades} />
      )}
    </div>
  )
}
