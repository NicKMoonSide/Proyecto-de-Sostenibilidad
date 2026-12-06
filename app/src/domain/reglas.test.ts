import { describe, expect, it } from 'vitest'
import {
  puedeVerContacto,
  validarCambioEstadoProyecto,
  validarDecision,
  validarDenuncia,
  validarInscripcion,
  validarPublicarEn,
  validarSolicitud,
  vistaInscritos,
} from './reglas'
import type { Comunidad, Denuncia, Inscripcion, Solicitud } from './tipos'
import { AHORA, evento, producto, proyecto, usuario } from '../test/fixtures'

const autor = usuario({ id: 'autor' })
const ana = usuario({ id: 'ana' })
const mod = usuario({ id: 'mod', rol: 'moderador' })

const sol = (over: Partial<Solicitud> = {}): Solicitud => ({
  id: 's1',
  proyectoId: 'py1',
  usuarioId: 'ana',
  mensaje: 'Hola',
  estado: 'pendiente',
  creadoEn: AHORA.toISOString(),
  ...over,
})
const ins = (usuarioId: string): Inscripcion => ({
  id: `i-${usuarioId}`,
  eventoId: 'e1',
  usuarioId,
  creadoEn: AHORA.toISOString(),
})

describe('puedeVerContacto (R5, RN-03)', () => {
  it('oculta el contacto si el publicador no lo autorizó', () => {
    expect(puedeVerContacto(producto(), ana)).toBe(false)
  })
  it('lo muestra si lo autorizó', () => {
    expect(puedeVerContacto(producto({ mostrarContacto: true }), ana)).toBe(true)
  })
  it('el autor y el moderador lo ven siempre', () => {
    expect(puedeVerContacto(producto(), autor)).toBe(true)
    expect(puedeVerContacto(producto(), mod)).toBe(true)
  })
})

describe('validarSolicitud (R6, RN-04)', () => {
  it('permite solicitar en un proyecto que busca colaboradores', () => {
    expect(validarSolicitud(proyecto(), ana, [])).toEqual({ ok: true })
  })
  it('impide solicitar en el propio proyecto', () => {
    expect(validarSolicitud(proyecto(), autor, []).ok).toBe(false)
  })
  it('impide solicitar si el proyecto no busca colaboradores', () => {
    expect(validarSolicitud(proyecto({ estadoProyecto: 'en-desarrollo' }), ana, []).ok).toBe(false)
  })
  it('impide una segunda solicitud pendiente o si ya fue aceptada', () => {
    expect(validarSolicitud(proyecto(), ana, [sol()]).ok).toBe(false)
    expect(validarSolicitud(proyecto(), ana, [sol({ estado: 'aceptada' })]).ok).toBe(false)
  })
  it('permite volver a solicitar tras un rechazo', () => {
    expect(validarSolicitud(proyecto(), ana, [sol({ estado: 'rechazada' })]).ok).toBe(true)
  })
})

describe('validarDecision (R6.6-R6.7)', () => {
  it('solo el responsable decide', () => {
    expect(validarDecision(proyecto(), autor, sol(), 'aceptada').ok).toBe(true)
    expect(validarDecision(proyecto(), ana, sol(), 'aceptada').ok).toBe(false)
    expect(validarDecision(proyecto(), mod, sol(), 'rechazada').ok).toBe(false)
  })
  it('no se decide dos veces', () => {
    expect(validarDecision(proyecto(), autor, sol({ estado: 'aceptada' }), 'rechazada').ok).toBe(false)
  })
  it('solo el responsable cambia el estado del proyecto (RN-10)', () => {
    expect(validarCambioEstadoProyecto(proyecto(), autor).ok).toBe(true)
    expect(validarCambioEstadoProyecto(proyecto(), ana).ok).toBe(false)
  })
})

describe('validarInscripcion (R7)', () => {
  it('permite inscribirse con cupo disponible', () => {
    expect(validarInscripcion(evento(), ana, [], AHORA).ok).toBe(true)
  })
  it('impide inscribirse con el cupo lleno', () => {
    const r = validarInscripcion(evento(), ana, [ins('x'), ins('y')], AHORA)
    expect(r).toEqual({ ok: false, error: 'Cupo lleno.' })
  })
  it('sin cupo definido no hay límite', () => {
    expect(validarInscripcion(evento({ cupo: null }), ana, [ins('x'), ins('y'), ins('z')], AHORA).ok).toBe(true)
  })
  it('impide la doble inscripción', () => {
    expect(validarInscripcion(evento(), ana, [ins('ana')], AHORA).ok).toBe(false)
  })
  it('impide inscribirse a un evento pasado', () => {
    expect(validarInscripcion(evento({ fechaHora: '2026-12-01T10:00:00Z' }), ana, [], AHORA).ok).toBe(false)
  })
  it('el organizador no se inscribe en su propio evento', () => {
    expect(validarInscripcion(evento(), autor, [], AHORA).ok).toBe(false)
  })
})

describe('vistaInscritos (RN-05, RN-06)', () => {
  const lista = [ins('ana'), ins('x')]
  it('el organizador ve la lista completa', () => {
    expect(vistaInscritos(evento(), autor, lista)).toEqual({ total: 2, lista })
  })
  it('otros usuarios, incluido el moderador, solo ven el total', () => {
    expect(vistaInscritos(evento(), ana, lista)).toEqual({ total: 2, lista: null })
    expect(vistaInscritos(evento(), mod, lista).lista).toBeNull()
  })
})

describe('validarDenuncia (R12.2)', () => {
  const d: Denuncia = {
    id: 'd1',
    publicacionId: 'p1',
    denuncianteId: 'ana',
    motivo: 'spam',
    detalle: '',
    estado: 'pendiente',
    creadoEn: AHORA.toISOString(),
  }
  it('no se denuncia lo propio', () => {
    expect(validarDenuncia(producto(), autor, []).ok).toBe(false)
  })
  it('no se repite una denuncia pendiente', () => {
    expect(validarDenuncia(producto(), ana, [d]).ok).toBe(false)
    expect(validarDenuncia(producto(), ana, [{ ...d, estado: 'resuelta' }]).ok).toBe(true)
  })
})

describe('validarPublicarEn (R9.8)', () => {
  const general: Comunidad = { id: 'c-general', nombre: 'General', siglas: 'General', tipo: 'general', descripcion: '' }
  const espoch: Comunidad = { id: 'c-espoch', nombre: 'ESPOCH', siglas: 'ESPOCH', tipo: 'institucional', descripcion: '' }
  it('todos publican en el espacio general', () => {
    expect(validarPublicarEn(general, ana).ok).toBe(true)
  })
  it('la comunidad institucional exige pertenencia declarada', () => {
    expect(validarPublicarEn(espoch, ana).ok).toBe(false)
    expect(validarPublicarEn(espoch, usuario({ comunidades: ['c-espoch'] })).ok).toBe(true)
  })
})
