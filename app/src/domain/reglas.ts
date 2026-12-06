// Reglas de negocio puras. Se aplican en el repositorio (simulan autorización
// en servidor, RNF-01) y en la UI para mostrar u ocultar acciones.
import {
  OK,
  fallo,
  type Comunidad,
  type Denuncia,
  type EstadoSolicitud,
  type Evento,
  type Inscripcion,
  type Proyecto,
  type Publicacion,
  type Resultado,
  type Solicitud,
  type Usuario,
} from './tipos'

export const esModerador = (u: Usuario | null | undefined): boolean =>
  u?.rol === 'moderador'

export const esAutor = (p: Publicacion, u: Usuario): boolean => p.autorId === u.id

/** R5.2-R5.4, RN-03. */
export function puedeVerContacto(p: Publicacion, u: Usuario): boolean {
  return p.mostrarContacto || esAutor(p, u) || esModerador(u)
}

/** R6.2-R6.4, R6.9, RN-04. */
export function validarSolicitud(
  proyecto: Proyecto,
  u: Usuario,
  solicitudes: Solicitud[],
): Resultado {
  if (esAutor(proyecto, u)) return fallo('No puedes solicitar colaborar en tu propio proyecto.')
  if (proyecto.estadoProyecto !== 'buscando')
    return fallo('El proyecto no está buscando colaboradores.')
  const previa = solicitudes.find(
    (s) =>
      s.proyectoId === proyecto.id &&
      s.usuarioId === u.id &&
      (s.estado === 'pendiente' || s.estado === 'aceptada'),
  )
  if (previa?.estado === 'pendiente') return fallo('Ya tienes una solicitud pendiente.')
  if (previa?.estado === 'aceptada') return fallo('Ya eres colaborador de este proyecto.')
  return OK
}

/** R6.6-R6.7. */
export function validarDecision(
  proyecto: Proyecto,
  u: Usuario,
  solicitud: Solicitud,
  decision: EstadoSolicitud,
): Resultado {
  if (!esAutor(proyecto, u)) return fallo('Solo el responsable del proyecto puede decidir.')
  if (solicitud.proyectoId !== proyecto.id) return fallo('La solicitud no pertenece a este proyecto.')
  if (solicitud.estado !== 'pendiente') return fallo('La solicitud ya fue decidida.')
  if (decision === 'pendiente') return fallo('Decisión no válida.')
  return OK
}

/** R6.8, RN-10. */
export function validarCambioEstadoProyecto(proyecto: Proyecto, u: Usuario): Resultado {
  return esAutor(proyecto, u) ? OK : fallo('Solo el responsable puede cambiar el estado.')
}

export const inscritosDe = (eventoId: string, inscripciones: Inscripcion[]) =>
  inscripciones.filter((i) => i.eventoId === eventoId)

export const estaInscrito = (eventoId: string, usuarioId: string, ins: Inscripcion[]) =>
  ins.some((i) => i.eventoId === eventoId && i.usuarioId === usuarioId)

export const eventoPasado = (e: Evento, ahora: Date): boolean =>
  new Date(e.fechaHora).getTime() < ahora.getTime()

export function cupoLleno(e: Evento, ins: Inscripcion[]): boolean {
  return e.cupo !== null && inscritosDe(e.id, ins).length >= e.cupo
}

/** R7.2-R7.6, R7.9. */
export function validarInscripcion(
  e: Evento,
  u: Usuario,
  ins: Inscripcion[],
  ahora: Date,
): Resultado {
  if (esAutor(e, u)) return fallo('Eres el organizador de este evento.')
  if (eventoPasado(e, ahora)) return fallo('El evento ya ocurrió.')
  if (estaInscrito(e.id, u.id, ins)) return fallo('Ya estás inscrito.')
  if (cupoLleno(e, ins)) return fallo('Cupo lleno.')
  return OK
}

/** R7.7-R7.8, RN-05, RN-06. El resto solo recibe el total. */
export function vistaInscritos(
  e: Evento,
  u: Usuario,
  ins: Inscripcion[],
): { total: number; lista: Inscripcion[] | null } {
  const propios = inscritosDe(e.id, ins)
  return { total: propios.length, lista: esAutor(e, u) ? propios : null }
}

/** R12.2. */
export function validarDenuncia(p: Publicacion, u: Usuario, denuncias: Denuncia[]): Resultado {
  if (esAutor(p, u)) return fallo('No puedes denunciar tu propia publicación.')
  const repetida = denuncias.some(
    (d) => d.publicacionId === p.id && d.denuncianteId === u.id && d.estado === 'pendiente',
  )
  return repetida ? fallo('Ya denunciaste esta publicación; está en revisión.') : OK
}

/** R9.8. */
export function validarPublicarEn(c: Comunidad | undefined, u: Usuario): Resultado {
  if (!c) return fallo('El espacio elegido no existe.')
  if (c.tipo === 'general') return OK
  return u.comunidades.includes(c.id)
    ? OK
    : fallo(`Únete a ${c.siglas} para publicar en esa comunidad.`)
}

/** R12.3. */
export const validarModerador = (u: Usuario): Resultado =>
  esModerador(u) ? OK : fallo('Acceso restringido a moderadores.')
