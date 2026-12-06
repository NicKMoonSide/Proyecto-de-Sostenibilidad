import type { Evento, Modalidad, Publicacion, TipoPublicacion } from './tipos'

/** Minúsculas y sin tildes, para comparar texto (R10.1). */
export const normalizar = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

const porFechaDesc = (a: Publicacion, b: Publicacion) =>
  b.creadoEn.localeCompare(a.creadoEn)

/** R3.1, R3.4, R3.5, ADR-0007. `comunidadId` vacío = todos los espacios. */
export function feed(pubs: Publicacion[], comunidadId?: string): Publicacion[] {
  return pubs
    .filter((p) => p.estado === 'activa')
    .filter((p) => !comunidadId || p.comunidadId === comunidadId)
    .sort(porFechaDesc)
}

export interface Filtros {
  texto?: string
  tipo?: TipoPublicacion | ''
  categoria?: string
  modalidad?: Modalidad | ''
  comunidadId?: string
}

/** R10.1-R10.3. */
export function buscar(pubs: Publicacion[], f: Filtros): Publicacion[] {
  const q = normalizar(f.texto ?? '')
  return feed(pubs, f.comunidadId).filter(
    (p) =>
      (!f.tipo || p.tipo === f.tipo) &&
      (!f.categoria || p.categoria === f.categoria) &&
      (!f.modalidad || p.modalidad === f.modalidad) &&
      (!q || normalizar(`${p.titulo} ${p.descripcion} ${p.categoria}`).includes(q)),
  )
}

/** R10.4. */
export function agendaEventos(pubs: Publicacion[], ahora: Date) {
  const eventos = pubs.filter(
    (p): p is Evento => p.tipo === 'evento' && p.estado === 'activa',
  )
  const t = ahora.getTime()
  const fecha = (e: Evento) => new Date(e.fechaHora).getTime()
  return {
    proximos: eventos.filter((e) => fecha(e) >= t).sort((a, b) => fecha(a) - fecha(b)),
    pasados: eventos.filter((e) => fecha(e) < t).sort((a, b) => fecha(b) - fecha(a)),
  }
}
