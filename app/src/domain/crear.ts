import type { Publicacion } from './tipos'
import { listaDesdeTexto, type BorradorPublicacion } from './validacion'

/** Convierte un borrador ya validado en una publicación (R9.9). */
export function aPublicacion(
  b: BorradorPublicacion,
  autorId: string,
  id: string,
  ahora: Date,
): Publicacion {
  const opc = (s: string) => (s.trim() ? s.trim() : undefined)
  const base = {
    id,
    titulo: b.titulo.trim(),
    descripcion: b.descripcion.trim(),
    categoria: b.categoria,
    autorId,
    comunidadId: b.comunidadId,
    modalidad: b.modalidad || undefined,
    ubicacion: opc(b.ubicacion),
    enlace: opc(b.enlace),
    mostrarContacto: b.mostrarContacto,
    estado: 'activa' as const,
    creadoEn: ahora.toISOString(),
  }
  switch (b.tipo) {
    case 'producto':
      return {
        ...base,
        tipo: 'producto',
        precio: b.precio.trim() === '' ? null : Number(b.precio.replace(',', '.')),
        disponible: b.disponible,
      }
    case 'servicio':
      return {
        ...base,
        tipo: 'servicio',
        habilidades: listaDesdeTexto(b.habilidades),
        condiciones: opc(b.condiciones),
      }
    case 'proyecto':
      return {
        ...base,
        tipo: 'proyecto',
        objetivos: b.objetivos.trim(),
        habilidadesRequeridas: listaDesdeTexto(b.habilidades),
        colaboradoresNecesarios: Number(b.colaboradoresNecesarios),
        estadoProyecto: 'buscando',
      }
    case 'evento':
      return {
        ...base,
        tipo: 'evento',
        fechaHora: new Date(b.fechaHora).toISOString(),
        cupo: b.cupo.trim() === '' ? null : Number(b.cupo),
      }
  }
}
