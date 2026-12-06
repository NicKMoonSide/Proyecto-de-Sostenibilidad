// Contrato de acceso a datos (R13.5). Asíncrono para que SupabaseRepo
// (ADR-0004) pueda sustituir a LocalStorageRepo sin cambiar las pantallas.
// Cada mutación recibe el id del usuario que actúa y valida las reglas,
// igual que lo haría un servidor.
import type {
  AccionModeracion,
  Comentario,
  Comunidad,
  Denuncia,
  EstadoProyecto,
  Inscripcion,
  MotivoDenuncia,
  Publicacion,
  Solicitud,
  TipoAccionModeracion,
  Usuario,
} from '../domain/tipos'
import type { BorradorPerfil, BorradorPublicacion } from '../domain/validacion'

export interface Repositorio {
  listarUsuarios(): Promise<Usuario[]>
  obtenerUsuario(id: string): Promise<Usuario | undefined>
  actualizarPerfil(usuarioId: string, perfil: BorradorPerfil): Promise<Usuario>

  listarComunidades(): Promise<Comunidad[]>
  unirse(comunidadId: string, usuarioId: string): Promise<void>
  salir(comunidadId: string, usuarioId: string): Promise<void>

  /** Incluye retiradas; las pantallas filtran con domain/busqueda. */
  listarPublicaciones(): Promise<Publicacion[]>
  obtenerPublicacion(id: string): Promise<Publicacion | undefined>
  crearPublicacion(autorId: string, borrador: BorradorPublicacion): Promise<Publicacion>

  listarComentarios(publicacionId: string): Promise<Comentario[]>
  comentar(publicacionId: string, autorId: string, texto: string): Promise<Comentario>

  listarSolicitudes(): Promise<Solicitud[]>
  solicitar(proyectoId: string, usuarioId: string, mensaje: string): Promise<Solicitud>
  decidirSolicitud(
    solicitudId: string,
    usuarioId: string,
    decision: 'aceptada' | 'rechazada',
  ): Promise<void>
  cambiarEstadoProyecto(proyectoId: string, usuarioId: string, estado: EstadoProyecto): Promise<void>

  listarInscripciones(): Promise<Inscripcion[]>
  inscribir(eventoId: string, usuarioId: string): Promise<void>
  cancelarInscripcion(eventoId: string, usuarioId: string): Promise<void>

  denunciar(
    publicacionId: string,
    usuarioId: string,
    motivo: MotivoDenuncia,
    detalle: string,
  ): Promise<void>
  /** Solo moderadores (R12.3). */
  listarDenuncias(moderadorId: string): Promise<Denuncia[]>
  listarAcciones(moderadorId: string): Promise<AccionModeracion[]>
  moderar(
    denunciaId: string,
    moderadorId: string,
    accion: TipoAccionModeracion,
    nota: string,
  ): Promise<void>

  /** Restaura los datos de ejemplo (R13.3). */
  reiniciar(): Promise<void>
}
