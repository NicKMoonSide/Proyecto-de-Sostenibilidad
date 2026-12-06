import { describe, expect, it } from 'vitest'
import { agendaEventos, buscar, feed, normalizar } from './busqueda'
import { AHORA, evento, producto, proyecto } from '../test/fixtures'

const pubs = [
  producto({ id: 'a', creadoEn: '2026-12-01T00:00:00Z', comunidadId: 'c-espoch', titulo: 'Libro de Cálculo', categoria: 'Libros y apuntes' }),
  proyecto({ id: 'b', creadoEn: '2026-12-03T00:00:00Z', modalidad: 'presencial' }),
  evento({ id: 'c', creadoEn: '2026-12-02T00:00:00Z', titulo: 'Taller de Python', modalidad: 'virtual' }),
  producto({ id: 'd', creadoEn: '2026-12-04T00:00:00Z', estado: 'retirada' }),
]

describe('feed (R3, ADR-0007)', () => {
  it('ordena del más reciente al más antiguo y excluye retiradas', () => {
    expect(feed(pubs).map((p) => p.id)).toEqual(['b', 'c', 'a'])
  })
  it('filtra por espacio', () => {
    expect(feed(pubs, 'c-espoch').map((p) => p.id)).toEqual(['a'])
    expect(feed(pubs, 'c-general').map((p) => p.id)).toEqual(['b', 'c'])
  })
})

describe('buscar (R10)', () => {
  it('ignora mayúsculas y tildes', () => {
    expect(normalizar('CÁLCULO')).toBe('calculo')
    expect(buscar(pubs, { texto: 'calculo' }).map((p) => p.id)).toEqual(['a'])
  })
  it('combina texto y modalidad', () => {
    expect(buscar(pubs, { texto: 'taller', modalidad: 'virtual' }).map((p) => p.id)).toEqual(['c'])
    expect(buscar(pubs, { texto: 'taller', modalidad: 'presencial' })).toEqual([])
  })
  it('filtra por tipo y categoría', () => {
    expect(buscar(pubs, { tipo: 'proyecto' }).map((p) => p.id)).toEqual(['b'])
    expect(buscar(pubs, { categoria: 'Libros y apuntes' }).map((p) => p.id)).toEqual(['a'])
  })
  it('nunca devuelve contenido retirado', () => {
    expect(buscar(pubs, {}).some((p) => p.id === 'd')).toBe(false)
  })
})

describe('agendaEventos (R10.4)', () => {
  it('separa próximos (ascendente) y pasados (descendente)', () => {
    const lista = [
      evento({ id: 'lejos', fechaHora: '2026-12-30T00:00:00Z' }),
      evento({ id: 'cerca', fechaHora: '2026-12-06T00:00:00Z' }),
      evento({ id: 'ayer', fechaHora: '2026-12-04T00:00:00Z' }),
      evento({ id: 'quitado', fechaHora: '2026-12-07T00:00:00Z', estado: 'retirada' }),
    ]
    const { proximos, pasados } = agendaEventos(lista, AHORA)
    expect(proximos.map((e) => e.id)).toEqual(['cerca', 'lejos'])
    expect(pasados.map((e) => e.id)).toEqual(['ayer'])
  })
})
