import { describe, expect, it } from 'vitest'
import { borradorVacio, validarBorrador, validarComentario, validarPerfil, type BorradorPerfil } from './validacion'
import { AHORA } from '../test/fixtures'

const comun = { titulo: 'Título válido', descripcion: 'Descripción suficientemente larga', categoria: 'Otros', comunidadId: 'c-general' }

describe('validarBorrador (R9)', () => {
  it('exige los campos comunes', () => {
    const e = validarBorrador(borradorVacio('producto'), AHORA)
    expect(Object.keys(e).sort()).toEqual(['categoria', 'comunidadId', 'descripcion', 'titulo'])
  })
  it('producto: precio vacío = consultar precio; negativo no', () => {
    expect(validarBorrador({ ...borradorVacio('producto'), ...comun }, AHORA)).toEqual({})
    expect(validarBorrador({ ...borradorVacio('producto'), ...comun, precio: '-1' }, AHORA).precio).toBeDefined()
  })
  it('proyecto: exige objetivos y 1 a 50 colaboradores', () => {
    const e = validarBorrador({ ...borradorVacio('proyecto'), ...comun, colaboradoresNecesarios: '0' }, AHORA)
    expect(e.objetivos).toBeDefined()
    expect(e.colaboradoresNecesarios).toBeDefined()
    expect(validarBorrador({ ...borradorVacio('proyecto'), ...comun, objetivos: 'x', colaboradoresNecesarios: '4' }, AHORA)).toEqual({})
  })
  it('evento: modalidad, fecha futura, ubicación o enlace según modalidad', () => {
    const e = validarBorrador({ ...borradorVacio('evento'), ...comun }, AHORA)
    expect(e.modalidad).toBeDefined()
    expect(e.fechaHora).toBeDefined()
    const hibrido = validarBorrador(
      { ...borradorVacio('evento'), ...comun, modalidad: 'hibrida', fechaHora: '2026-12-01T10:00' },
      AHORA,
    )
    expect(hibrido.ubicacion).toBeDefined()
    expect(hibrido.enlace).toBeDefined()
    expect(hibrido.fechaHora).toBe('La fecha debe ser futura.')
  })
  it('evento válido con cupo; cupo 0 no', () => {
    const ok = { ...borradorVacio('evento'), ...comun, modalidad: 'virtual' as const, enlace: 'https://meet.x/y', fechaHora: '2026-12-20T10:00', cupo: '30' }
    expect(validarBorrador(ok, AHORA)).toEqual({})
    expect(validarBorrador({ ...ok, cupo: '0' }, AHORA).cupo).toBeDefined()
    expect(validarBorrador({ ...ok, enlace: 'http://inseguro' }, AHORA).enlace).toBeDefined()
  })
})

describe('validarComentario (R8.2)', () => {
  it('rechaza vacío y más de 500 caracteres', () => {
    expect(validarComentario('   ')).not.toBeNull()
    expect(validarComentario('a'.repeat(501))).not.toBeNull()
    expect(validarComentario('Me interesa')).toBeNull()
  })
})

describe('validarPerfil (R11)', () => {
  const p: BorradorPerfil = { nombre: 'Ana', habilidades: '', intereses: '', correo: '', whatsapp: '' }
  it('solo el nombre es obligatorio (RN-09)', () => {
    expect(validarPerfil(p)).toEqual({})
    expect(validarPerfil({ ...p, nombre: ' ' }).nombre).toBeDefined()
  })
  it('el correo ESPOCH opcional debe ser @espoch.edu.ec (RN-02)', () => {
    expect(validarPerfil({ ...p, correoEspoch: 'ana@gmail.com' }).correoEspoch).toBeDefined()
    expect(validarPerfil({ ...p, correoEspoch: 'ana.p@espoch.edu.ec' })).toEqual({})
  })
})
