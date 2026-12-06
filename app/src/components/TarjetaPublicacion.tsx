import { Link } from 'react-router'
import { ETIQUETA_ESTADO_PROYECTO, ETIQUETA_MODALIDAD } from '../domain/etiquetas'
import type { Comunidad, Publicacion, Usuario } from '../domain/tipos'
import { fechaHora, haceCuanto, precio } from './formato'
import { Chip, InsigniaTipo } from './ui'

const BORDE: Record<Publicacion['tipo'], string> = {
  producto: 'border-l-amber-400',
  servicio: 'border-l-sky-400',
  proyecto: 'border-l-violet-400',
  evento: 'border-l-emerald-500',
}

function Detalle({ p }: { p: Publicacion }) {
  switch (p.tipo) {
    case 'producto':
      return <span className="font-semibold text-slate-900">{precio(p.precio)}</span>
    case 'servicio':
      return p.condiciones ? <span>{p.condiciones}</span> : null
    case 'proyecto':
      return <span>{ETIQUETA_ESTADO_PROYECTO[p.estadoProyecto]} · {p.colaboradoresNecesarios} colaboradores</span>
    case 'evento':
      return <span className="font-medium text-emerald-800">📅 {fechaHora(p.fechaHora)}</span>
  }
}

export function TarjetaPublicacion({
  p,
  autor,
  comunidad,
}: {
  p: Publicacion
  autor?: Usuario
  comunidad?: Comunidad
}) {
  return (
    <article
      aria-label={p.titulo}
      className={`rounded-xl border border-l-4 border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md ${BORDE[p.tipo]}`}
    >
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <InsigniaTipo tipo={p.tipo} />
        {comunidad && <Chip>{comunidad.siglas}</Chip>}
        {p.modalidad && <Chip>{ETIQUETA_MODALIDAD[p.modalidad]}</Chip>}
        <span className="ml-auto text-xs text-slate-500">{haceCuanto(p.creadoEn)}</span>
      </div>
      <h2 className="text-lg font-semibold text-slate-900">
        <Link to={`/publicacion/${p.id}`} className="hover:underline focus-visible:underline">
          {p.titulo}
        </Link>
      </h2>
      <p className="mt-1 line-clamp-2 text-sm text-slate-600">{p.descripcion}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <Detalle p={p} />
        {autor && <span className="text-xs">por {autor.nombre}</span>}
      </div>
    </article>
  )
}

export function ListaPublicaciones({
  publicaciones,
  usuarios,
  comunidades,
}: {
  publicaciones: Publicacion[]
  usuarios: Usuario[]
  comunidades: Comunidad[]
}) {
  return (
    <ul className="grid gap-3">
      {publicaciones.map((p) => (
        <li key={p.id}>
          <TarjetaPublicacion
            p={p}
            autor={usuarios.find((u) => u.id === p.autorId)}
            comunidad={comunidades.find((c) => c.id === p.comunidadId)}
          />
        </li>
      ))}
    </ul>
  )
}
