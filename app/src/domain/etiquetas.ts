import type {
  EstadoProyecto,
  EstadoSolicitud,
  Modalidad,
  MotivoDenuncia,
  TipoAccionModeracion,
  TipoPublicacion,
} from './tipos'

export const ETIQUETA_TIPO: Record<TipoPublicacion, string> = {
  producto: 'Producto',
  servicio: 'Servicio',
  proyecto: 'Proyecto',
  evento: 'Evento',
}

export const ETIQUETA_MODALIDAD: Record<Modalidad, string> = {
  presencial: 'Presencial',
  virtual: 'Virtual',
  hibrida: 'Híbrida',
}

export const ETIQUETA_ESTADO_PROYECTO: Record<EstadoProyecto, string> = {
  buscando: 'Buscando colaboradores',
  'en-desarrollo': 'En desarrollo',
  finalizado: 'Finalizado',
}

export const ETIQUETA_ESTADO_SOLICITUD: Record<EstadoSolicitud, string> = {
  pendiente: 'Pendiente',
  aceptada: 'Aceptada',
  rechazada: 'Rechazada',
}

export const ETIQUETA_MOTIVO: Record<MotivoDenuncia, string> = {
  estafa: 'Estafa',
  engano: 'Engaño',
  acoso: 'Acoso',
  amenaza: 'Amenaza',
  discriminacion: 'Discriminación',
  'contenido-ilegal': 'Contenido ilegal',
  spam: 'Spam',
  otro: 'Otro',
}

export const ETIQUETA_ACCION: Record<TipoAccionModeracion, string> = {
  descartar: 'Denuncia descartada',
  advertir: 'Advertencia al autor',
  retirar: 'Contenido retirado',
}

export const CATEGORIAS: Record<TipoPublicacion, string[]> = {
  producto: ['Tecnología', 'Libros y apuntes', 'Comida', 'Artesanía', 'Ropa', 'Otros'],
  servicio: ['Tutorías', 'Diseño', 'Programación', 'Traducción', 'Fotografía', 'Otros'],
  proyecto: ['Investigación', 'Emprendimiento', 'Social', 'Ambiental', 'Tecnología', 'Otros'],
  evento: ['Conferencia', 'Taller', 'Ponencia', 'Grupo de investigación', 'Comunitario', 'Otros'],
}
