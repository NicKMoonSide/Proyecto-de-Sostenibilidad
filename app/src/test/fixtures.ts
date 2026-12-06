import type { Evento, Producto, Proyecto, Usuario } from '../domain/tipos'

export const usuario = (over: Partial<Usuario> = {}): Usuario => ({
  id: 'u1',
  nombre: 'Ana',
  rol: 'usuario',
  habilidades: [],
  intereses: [],
  contacto: { correo: 'ana@mail.com' },
  comunidades: [],
  advertencias: 0,
  ...over,
})

const base = {
  descripcion: 'Descripción de prueba',
  categoria: 'Otros',
  autorId: 'autor',
  comunidadId: 'c-general',
  mostrarContacto: false,
  estado: 'activa' as const,
  creadoEn: '2026-12-01T10:00:00.000Z',
}

export const producto = (over: Partial<Producto> = {}): Producto => ({
  ...base,
  id: 'p1',
  tipo: 'producto',
  titulo: 'Calculadora',
  precio: 10,
  disponible: true,
  ...over,
})

export const proyecto = (over: Partial<Proyecto> = {}): Proyecto => ({
  ...base,
  id: 'py1',
  tipo: 'proyecto',
  titulo: 'Huerto',
  objetivos: 'Sembrar',
  habilidadesRequeridas: [],
  colaboradoresNecesarios: 3,
  estadoProyecto: 'buscando',
  ...over,
})

export const evento = (over: Partial<Evento> = {}): Evento => ({
  ...base,
  id: 'e1',
  tipo: 'evento',
  titulo: 'Taller',
  fechaHora: '2026-12-20T15:00:00.000Z',
  cupo: 2,
  modalidad: 'virtual',
  enlace: 'https://meet.example.com/x',
  ...over,
})

export const AHORA = new Date('2026-12-05T12:00:00.000Z')
