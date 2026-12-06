import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { useUsuario } from '../../app/contextos'
import { useCatalogo } from '../../app/hooks'
import { fechaHora, haceCuanto, precio } from '../../components/formato'
import { Aviso, Cargando, Chip, InsigniaTipo, Tarjeta, Titulo } from '../../components/ui'
import { ETIQUETA_MODALIDAD } from '../../domain/etiquetas'
import { esAutor, esModerador } from '../../domain/reglas'
import type { Publicacion } from '../../domain/tipos'
import { Comentarios } from './Comentarios'
import { Denunciar } from './Denunciar'
import { SeccionContacto } from './SeccionContacto'
import { SeccionEvento } from './SeccionEvento'
import { SeccionProyecto } from './SeccionProyecto'

function Dato({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{etiqueta}</dt>
      <dd className="text-sm text-slate-800">{children}</dd>
    </div>
  )
}

function Datos({ p }: { p: Publicacion }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      <Dato etiqueta="Categoría">{p.categoria}</Dato>
      {p.modalidad && <Dato etiqueta="Modalidad">{ETIQUETA_MODALIDAD[p.modalidad]}</Dato>}
      {p.ubicacion && <Dato etiqueta="Ubicación">{p.ubicacion}</Dato>}
      {p.enlace && (
        <Dato etiqueta="Enlace">
          <a href={p.enlace} target="_blank" rel="noopener noreferrer" className="break-all text-emerald-800 underline">
            {p.enlace}
          </a>
        </Dato>
      )}
      {p.tipo === 'producto' && (
        <>
          <Dato etiqueta="Precio">{precio(p.precio)}</Dato>
          <Dato etiqueta="Disponibilidad">{p.disponible ? 'Disponible' : 'No disponible'}</Dato>
        </>
      )}
      {p.tipo === 'servicio' && (
        <>
          {p.habilidades.length > 0 && <Dato etiqueta="Habilidades">{p.habilidades.join(', ')}</Dato>}
          {p.condiciones && <Dato etiqueta="Condiciones">{p.condiciones}</Dato>}
        </>
      )}
      {p.tipo === 'evento' && <Dato etiqueta="Fecha y hora">{fechaHora(p.fechaHora)}</Dato>}
    </dl>
  )
}

/** R5-R8, R12.1: detalle con acciones según el tipo. */
export function Detalle() {
  const { id = '' } = useParams()
  const usuario = useUsuario()
  const { datos, error } = useCatalogo()

  if (error) return <Aviso>{error}</Aviso>
  if (!datos) return <Cargando />

  const p = datos.publicaciones.find((x) => x.id === id)
  const retirada = p?.estado === 'retirada'
  if (!p || (retirada && !esModerador(usuario))) {
    return (
      <div>
        <Titulo>Publicación no disponible</Titulo>
        <p className="text-slate-600">No existe o fue retirada por moderación.</p>
        <Link to="/" className="mt-4 inline-block text-emerald-800 underline">Volver al inicio</Link>
      </div>
    )
  }

  const autor = datos.usuarios.find((u) => u.id === p.autorId)
  const comunidad = datos.comunidades.find((c) => c.id === p.comunidadId)

  return (
    <article className="grid gap-4">
      {retirada && <Aviso>Esta publicación fue retirada por moderación. Solo la ven los moderadores.</Aviso>}
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <InsigniaTipo tipo={p.tipo} />
          {comunidad && <Chip>{comunidad.tipo === 'general' ? 'Espacio general' : comunidad.siglas}</Chip>}
        </div>
        <h1 className="text-2xl font-bold">{p.titulo}</h1>
        <p className="mt-1 text-sm text-slate-500">
          Publicado {haceCuanto(p.creadoEn)} por{' '}
          {autor ? (
            <Link to={`/perfil/${autor.id}`} className="text-emerald-800 underline">{autor.nombre}</Link>
          ) : (
            'usuario desconocido'
          )}
          {esAutor(p, usuario) && ' (tú)'}
        </p>
      </div>
      <Tarjeta>
        <p className="mb-4 whitespace-pre-line text-slate-800">{p.descripcion}</p>
        <Datos p={p} />
      </Tarjeta>

      {!retirada && (p.tipo === 'producto' || p.tipo === 'servicio') && autor && (
        <SeccionContacto p={p} autor={autor} usuario={usuario} />
      )}
      {!retirada && p.tipo === 'proyecto' && <SeccionProyecto p={p} usuario={usuario} usuarios={datos.usuarios} />}
      {!retirada && p.tipo === 'evento' && <SeccionEvento p={p} usuario={usuario} usuarios={datos.usuarios} />}
      {!retirada && <Comentarios p={p} usuario={usuario} usuarios={datos.usuarios} />}
      {!retirada && !esAutor(p, usuario) && <Denunciar p={p} usuario={usuario} />}
    </article>
  )
}
