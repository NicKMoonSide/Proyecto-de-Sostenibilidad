import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Laptop, MapPin, Users } from 'lucide-react'
import { SelloNuevo } from './efectos'
import { ETIQUETA_ESTADO_PROYECTO, ETIQUETA_MODALIDAD } from '../domain/etiquetas'
import type { Comunidad, Evento, Producto, Proyecto, Publicacion, Servicio, Usuario } from '../domain/tipos'
import { haceCuanto, precio } from './formato'
import { Chip, InsigniaTipo } from './ui'

// Cada tipo tiene forma propia (Direccion Visual - La Minga): la forma
// comunica qué es la publicación antes de leerla.

interface Props<P extends Publicacion> {
  p: P
  autor?: Usuario
  comunidad?: Comunidad
}

function Enlace({ p, className = '' }: { p: Publicacion; className?: string }) {
  return (
    <h2 className={`titular text-[26px] leading-[0.98] ${className}`}>
      <Link to={`/publicacion/${p.id}`} className="decoration-2 underline-offset-4 hover:underline">
        {p.titulo}
      </Link>
    </h2>
  )
}

function Metadatos({ p, comunidad, claro }: { p: Publicacion; comunidad?: Comunidad; claro?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <InsigniaTipo tipo={p.tipo} />
      {comunidad && <Chip claro={claro}>{comunidad.tipo === 'general' ? 'General' : comunidad.siglas}</Chip>}
      {p.modalidad && (
        <Chip claro={claro} icono={p.modalidad === 'presencial' ? MapPin : Laptop}>{ETIQUETA_MODALIDAD[p.modalidad]}</Chip>
      )}
    </div>
  )
}

function Pie({ p, autor }: { p: Publicacion; autor?: Usuario }) {
  return (
    <p className="mt-3 text-sm text-noche/75">
      {autor ? `De ${autor.nombre}, ` : ''}
      {haceCuanto(p.creadoEn)}
    </p>
  )
}

/** Producto: etiqueta de precio con esquina en punta y ojal. */
function TarjetaProducto({ p, autor, comunidad }: Props<Producto>) {
  const forma = '[clip-path:polygon(26px_0,100%_0,100%_100%,26px_100%,0_50%)]'
  return (
    <article aria-label={p.titulo} className={`bg-noche p-[2px] ${forma}`}>
      <div className={`relative bg-papel py-4 pr-4 pl-11 ${forma}`}>
        <span aria-hidden="true" className="absolute top-1/2 left-[14px] size-3 -translate-y-1/2 rounded-full border-2 border-noche bg-lila" />
        <Metadatos p={p} comunidad={comunidad} />
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <Enlace p={p} />
          <span className="titular text-3xl text-amaranto">{precio(p.precio)}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-noche/80">{p.descripcion}</p>
        <Pie p={p} autor={autor} />
      </div>
    </article>
  )
}

/** Servicio: tarjeta de oficio con franja verde gruesa. */
function TarjetaServicio({ p, autor, comunidad }: Props<Servicio>) {
  return (
    <article aria-label={p.titulo} className="flex overflow-hidden rounded-2xl border-2 border-noche bg-papel">
      <div aria-hidden="true" className="w-4 shrink-0 border-r-2 border-noche bg-brote" />
      <div className="min-w-0 flex-1 p-4">
        <Metadatos p={p} comunidad={comunidad} />
        <Enlace p={p} className="mt-2" />
        <p className="mt-1 line-clamp-2 text-noche/80">{p.descripcion}</p>
        {p.condiciones && <p className="mt-2 font-semibold text-paramo">{p.condiciones}</p>}
        <Pie p={p} autor={autor} />
      </div>
    </article>
  )
}

/** Proyecto: retazo cosido (costura punteada) sobre lila. */
function TarjetaProyecto({ p, autor, comunidad }: Props<Proyecto>) {
  return (
    <article
      aria-label={p.titulo}
      className="rounded-[34px_12px_34px_12px] border-2 border-noche bg-lila p-5 outline-2 -outline-offset-[9px] outline-noche/55 outline-dashed"
    >
      <Metadatos p={p} comunidad={comunidad} claro />
      <Enlace p={p} className="mt-2" />
      <p className="mt-1 line-clamp-2 text-noche/80">{p.descripcion}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full border-2 border-noche bg-papel px-2.5 py-0.5 text-sm font-bold">
          <Users aria-hidden="true" size={15} strokeWidth={2.5} />
          Necesita {p.colaboradoresNecesarios} personas
        </span>
        <span className="rounded-full bg-carbon px-2.5 py-0.5 text-sm font-semibold text-brote">
          {ETIQUETA_ESTADO_PROYECTO[p.estadoProyecto]}
        </span>
      </div>
      <Pie p={p} autor={autor} />
    </article>
  )
}

/** Evento: entrada con talón de fecha y perforación. */
function TarjetaEvento({ p, autor, comunidad }: Props<Evento>) {
  const f = new Date(p.fechaHora)
  const hora = f.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  return (
    <article aria-label={p.titulo} className="relative flex rounded-2xl border-2 border-noche bg-papel">
      <div className="flex w-24 shrink-0 flex-col items-center justify-center rounded-l-[14px] bg-amaranto px-2 py-4 text-white">
        <span className="titular text-6xl">{f.getDate()}</span>
        <span className="condensada text-lg font-bold lowercase">
          {f.toLocaleDateString('es-EC', { month: 'short' }).replace('.', '')}
        </span>
        <span className="mt-1 rounded-full bg-brote px-2 text-sm font-bold text-carbon">{hora}</span>
      </div>
      <div aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-noche">
        <span className="absolute -top-[2px] -left-[9px] h-[9px] w-4 rounded-b-full border-2 border-t-0 border-noche bg-papel" />
        <span className="absolute -bottom-[2px] -left-[9px] h-[9px] w-4 rounded-t-full border-2 border-b-0 border-noche bg-papel" />
      </div>
      <div className="min-w-0 flex-1 p-4">
        <Metadatos p={p} comunidad={comunidad} />
        <Enlace p={p} className="mt-2" />
        <p className="mt-1 line-clamp-2 text-noche/80">{p.descripcion}</p>
        <Pie p={p} autor={autor} />
      </div>
    </article>
  )
}

export function TarjetaPublicacion(props: Props<Publicacion>) {
  const { p } = props
  switch (p.tipo) {
    case 'producto':
      return <TarjetaProducto {...props} p={p} />
    case 'servicio':
      return <TarjetaServicio {...props} p={p} />
    case 'proyecto':
      return <TarjetaProyecto {...props} p={p} />
    case 'evento':
      return <TarjetaEvento {...props} p={p} />
  }
}

const DOS_HORAS = 2 * 3_600_000

export function ListaPublicaciones({
  publicaciones,
  usuarios,
  comunidades,
}: {
  publicaciones: Publicacion[]
  usuarios: Usuario[]
  comunidades: Comunidad[]
}) {
  const reducido = useReducedMotion()
  const [ahora] = useState(() => Date.now())
  return (
    <ul className="grid gap-5">
      <AnimatePresence mode="popLayout" initial={false}>
        {publicaciones.map((p, i) => (
          <motion.li
            key={p.id}
            layout={!reducido}
            className="relative"
            initial={{ opacity: 0, scale: 0.9, rotate: i % 2 ? 2 : -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
            whileHover={reducido ? undefined : { y: -4, rotate: i % 2 ? 0.6 : -0.6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {ahora - new Date(p.creadoEn).getTime() < DOS_HORAS && <SelloNuevo />}
            <TarjetaPublicacion
              p={p}
              autor={usuarios.find((u) => u.id === p.autorId)}
              comunidad={comunidades.find((c) => c.id === p.comunidadId)}
            />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
