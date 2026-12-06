// Validación de formularios (R8.2, R9, R11). Devuelve un mapa campo → mensaje.
import type { Modalidad, TipoPublicacion, Usuario } from './tipos'

export type Errores = Record<string, string>

export interface BorradorPublicacion {
  tipo: TipoPublicacion
  titulo: string
  descripcion: string
  categoria: string
  comunidadId: string
  modalidad: Modalidad | ''
  ubicacion: string
  enlace: string
  mostrarContacto: boolean
  // producto
  precio: string
  disponible: boolean
  // servicio
  habilidades: string
  condiciones: string
  // proyecto
  objetivos: string
  colaboradoresNecesarios: string
  // evento
  fechaHora: string
  cupo: string
}

export const borradorVacio = (tipo: TipoPublicacion): BorradorPublicacion => ({
  tipo,
  titulo: '',
  descripcion: '',
  categoria: '',
  comunidadId: '',
  modalidad: '',
  ubicacion: '',
  enlace: '',
  mostrarContacto: false,
  precio: '',
  disponible: true,
  habilidades: '',
  condiciones: '',
  objetivos: '',
  colaboradoresNecesarios: '',
  fechaHora: '',
  cupo: '',
})

const esEntero = (s: string) => /^\d+$/.test(s.trim())
const esHttps = (s: string) => {
  try {
    return new URL(s.trim()).protocol === 'https:'
  } catch {
    return false
  }
}

export const listaDesdeTexto = (s: string): string[] =>
  s.split(',').map((x) => x.trim()).filter(Boolean)

/** R9.2-R9.6. */
export function validarBorrador(b: BorradorPublicacion, ahora: Date): Errores {
  const e: Errores = {}
  const titulo = b.titulo.trim()
  const desc = b.descripcion.trim()
  if (titulo.length < 3 || titulo.length > 100) e.titulo = 'El título debe tener entre 3 y 100 caracteres.'
  if (desc.length < 10 || desc.length > 2000)
    e.descripcion = 'La descripción debe tener entre 10 y 2000 caracteres.'
  if (!b.categoria) e.categoria = 'Elige una categoría.'
  if (!b.comunidadId) e.comunidadId = 'Elige un espacio.'

  const presencial = b.modalidad === 'presencial' || b.modalidad === 'hibrida'
  const virtual = b.modalidad === 'virtual' || b.modalidad === 'hibrida'
  if (b.enlace.trim() && !esHttps(b.enlace)) e.enlace = 'El enlace debe empezar por https://'

  switch (b.tipo) {
    case 'producto':
      if (b.precio.trim() !== '') {
        const n = Number(b.precio.replace(',', '.'))
        if (!Number.isFinite(n) || n < 0) e.precio = 'El precio debe ser un número no negativo.'
      }
      break
    case 'servicio':
      break
    case 'proyecto': {
      if (!b.objetivos.trim()) e.objetivos = 'Describe los objetivos.'
      const n = Number(b.colaboradoresNecesarios)
      if (!esEntero(b.colaboradoresNecesarios) || n < 1 || n > 50)
        e.colaboradoresNecesarios = 'Indica entre 1 y 50 colaboradores.'
      break
    }
    case 'evento': {
      if (!b.modalidad) e.modalidad = 'Elige la modalidad.'
      if (presencial && !b.ubicacion.trim()) e.ubicacion = 'Indica la ubicación.'
      if (virtual && !b.enlace.trim()) e.enlace = 'Indica el enlace virtual (https://).'
      const f = new Date(b.fechaHora)
      if (!b.fechaHora || Number.isNaN(f.getTime())) e.fechaHora = 'Indica fecha y hora.'
      else if (f.getTime() <= ahora.getTime()) e.fechaHora = 'La fecha debe ser futura.'
      if (b.cupo.trim() !== '' && (!esEntero(b.cupo) || Number(b.cupo) < 1))
        e.cupo = 'El cupo debe ser un entero mayor que 0.'
      break
    }
  }
  return e
}

/** R8.2. */
export function validarComentario(texto: string): string | null {
  const t = texto.trim()
  if (!t) return 'Escribe un comentario.'
  if (t.length > 500) return 'El comentario no puede superar 500 caracteres.'
  return null
}

export type BorradorPerfil = Pick<
  Usuario,
  'nombre' | 'carrera' | 'biografia' | 'experiencia' | 'portafolio' | 'correoEspoch'
> & { habilidades: string; intereses: string; correo: string; whatsapp: string }

/** R11.2-R11.3. */
export function validarPerfil(p: BorradorPerfil): Errores {
  const e: Errores = {}
  if (!p.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
  const espoch = (p.correoEspoch ?? '').trim()
  if (espoch && !/^[^\s@]+@espoch\.edu\.ec$/i.test(espoch))
    e.correoEspoch = 'Debe ser un correo @espoch.edu.ec'
  const correo = p.correo.trim()
  if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e.correo = 'Correo no válido.'
  if (p.whatsapp.trim() && !/^\+?\d{7,15}$/.test(p.whatsapp.replace(/\s/g, '')))
    e.whatsapp = 'Número no válido (7 a 15 dígitos).'
  if ((p.portafolio ?? '').trim() && !esHttps(p.portafolio ?? ''))
    e.portafolio = 'El enlace debe empezar por https://'
  return e
}
