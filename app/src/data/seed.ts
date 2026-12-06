// Datos de ejemplo (R13.1). Las fechas son relativas a «ahora» para que la
// demo siempre tenga eventos próximos. Correos y teléfonos son ficticios.
import type {
  Comentario,
  Comunidad,
  Denuncia,
  Inscripcion,
  Publicacion,
  Solicitud,
  Usuario,
} from '../domain/tipos'
import type { AccionModeracion } from '../domain/tipos'

export const VERSION_DATOS = 1

export interface EstadoDatos {
  version: number
  usuarios: Usuario[]
  comunidades: Comunidad[]
  publicaciones: Publicacion[]
  comentarios: Comentario[]
  solicitudes: Solicitud[]
  inscripciones: Inscripcion[]
  denuncias: Denuncia[]
  acciones: AccionModeracion[]
}

/** Usuarios que aparecen en la pantalla «Entrar». */
export const USUARIOS_DEMO = ['u-ana', 'u-carlos', 'u-lucia', 'u-marco']

export function crearSeed(ahora: Date): EstadoDatos {
  const h = (horas: number) => new Date(ahora.getTime() - horas * 3_600_000).toISOString()
  const dia = (dias: number, hora = 15) => {
    const d = new Date(ahora)
    d.setDate(d.getDate() + dias)
    d.setHours(hora, 0, 0, 0)
    return d.toISOString()
  }
  const pub = { estado: 'activa' as const, mostrarContacto: false }

  const usuarios: Usuario[] = [
    {
      id: 'u-ana',
      nombre: 'Ana Paredes',
      rol: 'usuario',
      carrera: 'Ingeniería de Software (5.º semestre)',
      biografia: 'Me gusta enseñar programación y participar en proyectos con impacto social.',
      habilidades: ['Python', 'React', 'Tutorías'],
      intereses: ['Inteligencia artificial', 'Sostenibilidad'],
      correoEspoch: 'ana.paredes@espoch.edu.ec',
      contacto: { correo: 'ana.paredes@ejemplo.com', whatsapp: '+593990000001' },
      comunidades: ['c-espoch'],
      advertencias: 0,
    },
    {
      id: 'u-carlos',
      nombre: 'Carlos Guamán',
      rol: 'usuario',
      carrera: 'Docente investigador, Facultad de Ciencias',
      biografia: 'Organizo talleres de análisis de datos y coordino un grupo de investigación.',
      habilidades: ['Análisis de datos', 'Estadística'],
      intereses: ['Economía circular', 'Docencia'],
      experiencia: '10 años de docencia universitaria.',
      portafolio: 'https://ejemplo.com/carlos-guaman',
      contacto: { correo: 'carlos.guaman@ejemplo.com' },
      comunidades: ['c-espoch'],
      advertencias: 0,
    },
    {
      id: 'u-lucia',
      nombre: 'Lucía Andrade',
      rol: 'usuario',
      carrera: 'Emprendedora, egresada de Agroindustria',
      biografia: 'Impulso proyectos de agricultura urbana y emprendimientos locales.',
      habilidades: ['Agronomía', 'Emprendimiento', 'Diseño gráfico'],
      intereses: ['Huertos urbanos', 'Ferias'],
      contacto: { correo: 'lucia.andrade@ejemplo.com', whatsapp: '+593990000003' },
      comunidades: [],
      advertencias: 0,
    },
    {
      id: 'u-marco',
      nombre: 'Marco Vera',
      rol: 'moderador',
      carrera: 'Moderador de la plataforma',
      habilidades: [],
      intereses: [],
      contacto: { correo: 'moderacion@ejemplo.com' },
      comunidades: ['c-espoch'],
      advertencias: 0,
    },
    {
      id: 'u-promo',
      nombre: 'Cuenta Promo',
      rol: 'usuario',
      habilidades: [],
      intereses: [],
      contacto: {},
      comunidades: [],
      advertencias: 0,
    },
  ]

  const comunidades: Comunidad[] = [
    {
      id: 'c-general',
      nombre: 'Espacio general',
      siglas: 'General',
      tipo: 'general',
      descripcion: 'Espacio abierto a todas las personas y universidades.',
    },
    {
      id: 'c-espoch',
      nombre: 'Escuela Superior Politécnica de Chimborazo',
      siglas: 'ESPOCH',
      tipo: 'institucional',
      descripcion: 'Comunidad institucional de la ESPOCH, Riobamba.',
    },
  ]

  const publicaciones: Publicacion[] = [
    {
      ...pub, id: 'p-calculadora', tipo: 'producto', titulo: 'Calculadora científica Casio fx-991',
      descripcion: 'En perfecto estado, ideal para Cálculo y Física. Entrega en el campus.',
      categoria: 'Tecnología', autorId: 'u-ana', comunidadId: 'c-espoch', modalidad: 'presencial',
      ubicacion: 'Campus ESPOCH, Riobamba', mostrarContacto: true, precio: 25, disponible: true, creadoEn: h(2),
    },
    {
      ...pub, id: 'p-mermelada', tipo: 'producto', titulo: 'Mermelada artesanal de mora',
      descripcion: 'Producción local sin conservantes. Frascos de 250 g y 500 g.',
      categoria: 'Comida', autorId: 'u-lucia', comunidadId: 'c-general', precio: null, disponible: true, creadoEn: h(5),
    },
    {
      ...pub, id: 'p-apuntes', tipo: 'producto', titulo: 'Apuntes de Cálculo I digitalizados',
      descripcion: 'Apuntes completos con ejercicios resueltos en PDF.',
      categoria: 'Libros y apuntes', autorId: 'u-carlos', comunidadId: 'c-espoch', modalidad: 'virtual',
      mostrarContacto: true, precio: 5, disponible: true, creadoEn: h(30),
    },
    {
      ...pub, id: 's-tutorias', tipo: 'servicio', titulo: 'Tutorías de programación en Python',
      descripcion: 'Clases para principiantes: lógica, estructuras de datos y proyectos pequeños.',
      categoria: 'Tutorías', autorId: 'u-ana', comunidadId: 'c-espoch', modalidad: 'hibrida',
      ubicacion: 'Biblioteca central', enlace: 'https://meet.example.com/tutorias-python', mostrarContacto: true,
      habilidades: ['Python', 'Algoritmos'], condiciones: '8 USD por hora; primera clase gratis.', creadoEn: h(8),
    },
    {
      ...pub, id: 's-logos', tipo: 'servicio', titulo: 'Diseño de logotipos para emprendimientos',
      descripcion: 'Identidad visual básica: logotipo, paleta de colores y tipografías.',
      categoria: 'Diseño', autorId: 'u-lucia', comunidadId: 'c-general', modalidad: 'virtual',
      mostrarContacto: true, habilidades: ['Diseño gráfico'], condiciones: 'Entrega en 5 días.', creadoEn: h(20),
    },
    {
      ...pub, id: 's-foto', tipo: 'servicio', titulo: 'Fotografía para eventos académicos',
      descripcion: 'Cobertura fotográfica de congresos, talleres y defensas de tesis.',
      categoria: 'Fotografía', autorId: 'u-carlos', comunidadId: 'c-general', modalidad: 'presencial',
      ubicacion: 'Riobamba', habilidades: ['Fotografía'], creadoEn: h(50),
    },
    {
      ...pub, id: 'py-huerto', tipo: 'proyecto', titulo: 'Huerto urbano comunitario',
      descripcion: 'Recuperar un terreno barrial para cultivar hortalizas con familias del sector.',
      categoria: 'Ambiental', autorId: 'u-lucia', comunidadId: 'c-general', modalidad: 'presencial',
      ubicacion: 'Barrio La Libertad, Riobamba', objetivos: 'Producir alimentos locales y educar en compostaje.',
      habilidadesRequeridas: ['Agronomía', 'Comunicación'], colaboradoresNecesarios: 4,
      estadoProyecto: 'buscando', creadoEn: h(3),
    },
    {
      ...pub, id: 'py-reciclaje', tipo: 'proyecto', titulo: 'App de reciclaje para el campus',
      descripcion: 'Aplicación para ubicar puntos de reciclaje y registrar residuos entregados.',
      categoria: 'Tecnología', autorId: 'u-carlos', comunidadId: 'c-espoch', modalidad: 'hibrida',
      ubicacion: 'Facultad de Ciencias', objetivos: 'Aumentar el reciclaje en el campus y medirlo.',
      habilidadesRequeridas: ['React', 'Diseño UX'], colaboradoresNecesarios: 3,
      estadoProyecto: 'buscando', creadoEn: h(12),
    },
    {
      ...pub, id: 'py-ia', tipo: 'proyecto', titulo: 'Grupo de estudio de IA aplicada',
      descripcion: 'Grupo que estudia modelos de aprendizaje automático aplicados a la agricultura.',
      categoria: 'Investigación', autorId: 'u-ana', comunidadId: 'c-espoch', modalidad: 'virtual',
      objetivos: 'Publicar un artículo al final del semestre.', habilidadesRequeridas: ['Python', 'Estadística'],
      colaboradoresNecesarios: 5, estadoProyecto: 'en-desarrollo', creadoEn: h(70),
    },
    {
      ...pub, id: 'e-python', tipo: 'evento', titulo: 'Taller de Python para análisis de datos',
      descripcion: 'Taller práctico con pandas y visualización. Trae tu laptop.',
      categoria: 'Taller', autorId: 'u-carlos', comunidadId: 'c-espoch', modalidad: 'virtual',
      enlace: 'https://meet.example.com/python-datos', fechaHora: dia(2, 16), cupo: 3, creadoEn: h(1),
    },
    {
      ...pub, id: 'e-feria', tipo: 'evento', titulo: 'Feria de emprendimiento universitario',
      descripcion: 'Muestra de emprendimientos de estudiantes y egresados de varias universidades.',
      categoria: 'Comunitario', autorId: 'u-lucia', comunidadId: 'c-general', modalidad: 'presencial',
      ubicacion: 'Polideportivo ESPOCH, Riobamba', fechaHora: dia(9, 10), cupo: null, creadoEn: h(26),
    },
    {
      ...pub, id: 'e-ods', tipo: 'evento', titulo: 'Conferencia: Economía circular y ODS',
      descripcion: 'Cómo los emprendimientos universitarios contribuyen a los ODS 8 y 12.',
      categoria: 'Conferencia', autorId: 'u-carlos', comunidadId: 'c-espoch', modalidad: 'hibrida',
      ubicacion: 'Aula Magna ESPOCH', enlace: 'https://meet.example.com/ods', fechaHora: dia(5, 9), cupo: 50,
      creadoEn: h(40),
    },
    {
      ...pub, id: 'e-ciencia', tipo: 'evento', titulo: 'Ponencia: Mujeres en la ciencia',
      descripcion: 'Investigadoras comparten su trayectoria y retos en la academia.',
      categoria: 'Ponencia', autorId: 'u-ana', comunidadId: 'c-general', modalidad: 'presencial',
      ubicacion: 'Auditorio central', fechaHora: dia(-3, 11), cupo: 80, creadoEn: h(120),
    },
    {
      ...pub, id: 's-promo', tipo: 'servicio', titulo: '¡¡Gana 500 USD diarios desde casa!!',
      descripcion: 'Solo deposita 20 USD de inscripción y empieza hoy mismo. Cupos limitados.',
      categoria: 'Otros', autorId: 'u-promo', comunidadId: 'c-general', modalidad: 'virtual',
      enlace: 'https://ejemplo-sospechoso.example', habilidades: [], creadoEn: h(4),
    },
  ]

  const comentarios: Comentario[] = [
    { id: 'co-1', publicacionId: 'p-calculadora', autorId: 'u-lucia', texto: '¿Todavía está disponible?', creadoEn: h(1.5) },
    { id: 'co-2', publicacionId: 'p-calculadora', autorId: 'u-ana', texto: 'Sí, escríbeme y coordinamos.', creadoEn: h(1) },
    { id: 'co-3', publicacionId: 'py-huerto', autorId: 'u-carlos', texto: 'Puedo apoyar con estudiantes de Agronomía.', creadoEn: h(2) },
    { id: 'co-4', publicacionId: 'e-python', autorId: 'u-ana', texto: '¿Se necesita saber Python antes?', creadoEn: h(0.5) },
  ]

  const solicitudes: Solicitud[] = [
    { id: 'so-1', proyectoId: 'py-reciclaje', usuarioId: 'u-ana', mensaje: 'Sé React y quiero aportar en el frontend.', estado: 'pendiente', creadoEn: h(6) },
    { id: 'so-2', proyectoId: 'py-huerto', usuarioId: 'u-carlos', mensaje: 'Puedo coordinar voluntarios.', estado: 'aceptada', creadoEn: h(2) },
  ]

  const inscripciones: Inscripcion[] = [
    { id: 'in-1', eventoId: 'e-python', usuarioId: 'u-ana', creadoEn: h(0.8) },
    { id: 'in-2', eventoId: 'e-python', usuarioId: 'u-lucia', creadoEn: h(0.6) },
    { id: 'in-3', eventoId: 'e-ods', usuarioId: 'u-ana', creadoEn: h(10) },
    { id: 'in-4', eventoId: 'e-ciencia', usuarioId: 'u-lucia', creadoEn: h(100) },
  ]

  const denuncias: Denuncia[] = [
    {
      id: 'de-1', publicacionId: 's-promo', denuncianteId: 'u-lucia', motivo: 'estafa',
      detalle: 'Pide depósito previo, parece una estafa piramidal.', estado: 'pendiente', creadoEn: h(3),
    },
  ]

  return {
    version: VERSION_DATOS,
    usuarios,
    comunidades,
    publicaciones,
    comentarios,
    solicitudes,
    inscripciones,
    denuncias,
    acciones: [],
  }
}
