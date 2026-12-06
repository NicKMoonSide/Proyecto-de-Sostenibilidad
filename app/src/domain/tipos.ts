// Tipos del dominio. Sin dependencias de React ni de la capa de datos.

export type Rol = 'usuario' | 'moderador'

export interface Contacto {
  correo?: string
  whatsapp?: string
}

export interface Usuario {
  id: string
  nombre: string
  rol: Rol
  carrera?: string
  biografia?: string
  habilidades: string[]
  intereses: string[]
  experiencia?: string
  portafolio?: string
  correoEspoch?: string
  contacto: Contacto
  /** Comunidades institucionales a las que declara pertenecer (ADR-0005). */
  comunidades: string[]
  advertencias: number
}

export type TipoComunidad = 'general' | 'institucional'

export interface Comunidad {
  id: string
  nombre: string
  siglas: string
  tipo: TipoComunidad
  descripcion: string
}

export const ID_ESPACIO_GENERAL = 'c-general'

export type TipoPublicacion = 'producto' | 'servicio' | 'proyecto' | 'evento'
export type Modalidad = 'presencial' | 'virtual' | 'hibrida'
export type EstadoPublicacion = 'activa' | 'retirada'
export type EstadoProyecto = 'buscando' | 'en-desarrollo' | 'finalizado'

interface PublicacionBase {
  id: string
  tipo: TipoPublicacion
  titulo: string
  descripcion: string
  categoria: string
  autorId: string
  comunidadId: string
  modalidad?: Modalidad
  ubicacion?: string
  enlace?: string
  /** El publicador autoriza mostrar su contacto (RN-03, RNF-02). */
  mostrarContacto: boolean
  estado: EstadoPublicacion
  creadoEn: string
}

export interface Producto extends PublicacionBase {
  tipo: 'producto'
  /** null = «Consultar precio». */
  precio: number | null
  disponible: boolean
}

export interface Servicio extends PublicacionBase {
  tipo: 'servicio'
  habilidades: string[]
  condiciones?: string
}

export interface Proyecto extends PublicacionBase {
  tipo: 'proyecto'
  objetivos: string
  habilidadesRequeridas: string[]
  colaboradoresNecesarios: number
  estadoProyecto: EstadoProyecto
}

export interface Evento extends PublicacionBase {
  tipo: 'evento'
  fechaHora: string
  /** null = sin límite. */
  cupo: number | null
}

export type Publicacion = Producto | Servicio | Proyecto | Evento

export type EstadoSolicitud = 'pendiente' | 'aceptada' | 'rechazada'

export interface Solicitud {
  id: string
  proyectoId: string
  usuarioId: string
  mensaje: string
  estado: EstadoSolicitud
  creadoEn: string
}

export interface Inscripcion {
  id: string
  eventoId: string
  usuarioId: string
  creadoEn: string
}

export interface Comentario {
  id: string
  publicacionId: string
  autorId: string
  texto: string
  creadoEn: string
}

export const MOTIVOS_DENUNCIA = [
  'estafa',
  'engano',
  'acoso',
  'amenaza',
  'discriminacion',
  'contenido-ilegal',
  'spam',
  'otro',
] as const
export type MotivoDenuncia = (typeof MOTIVOS_DENUNCIA)[number]

export interface Denuncia {
  id: string
  publicacionId: string
  denuncianteId: string
  motivo: MotivoDenuncia
  detalle: string
  estado: 'pendiente' | 'resuelta'
  creadoEn: string
}

export type TipoAccionModeracion = 'descartar' | 'advertir' | 'retirar'

export interface AccionModeracion {
  id: string
  denunciaId: string
  publicacionId: string
  moderadorId: string
  accion: TipoAccionModeracion
  nota: string
  creadoEn: string
}

export type Resultado = { ok: true } | { ok: false; error: string }

export const OK: Resultado = { ok: true }
export const fallo = (error: string): Resultado => ({ ok: false, error })
