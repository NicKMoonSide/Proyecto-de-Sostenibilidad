import { beforeEach, describe, expect, it } from 'vitest'
import { CLAVE_DATOS, LocalStorageRepo } from './localStorageRepo'
import { borradorVacio } from '../domain/validacion'
import { feed } from '../domain/busqueda'

const AHORA = new Date('2026-12-05T12:00:00.000Z')
let n = 0
const nuevoRepo = () =>
  new LocalStorageRepo({ reloj: () => AHORA, generarId: () => `id-${++n}` })

let repo: LocalStorageRepo
beforeEach(() => {
  localStorage.clear()
  repo = nuevoRepo()
})

describe('datos semilla y persistencia (R13)', () => {
  it('carga usuarios, espacios y al menos 12 publicaciones de los cuatro tipos', async () => {
    const pubs = await repo.listarPublicaciones()
    expect(pubs.length).toBeGreaterThanOrEqual(12)
    expect(new Set(pubs.map((p) => p.tipo))).toEqual(new Set(['producto', 'servicio', 'proyecto', 'evento']))
    expect(new Set(pubs.map((p) => p.comunidadId))).toEqual(new Set(['c-general', 'c-espoch']))
    expect((await repo.listarComunidades()).map((c) => c.tipo).sort()).toEqual(['general', 'institucional'])
  })

  it('conserva los cambios entre instancias (recarga)', async () => {
    await repo.comentar('p-mermelada', 'u-ana', 'Me interesa')
    const otro = nuevoRepo()
    expect((await otro.listarComentarios('p-mermelada')).map((c) => c.texto)).toContain('Me interesa')
  })

  it('restaura la semilla si los datos están dañados o son de otra versión', async () => {
    localStorage.setItem(CLAVE_DATOS, '{roto')
    expect((await repo.listarPublicaciones()).length).toBeGreaterThanOrEqual(12)
    localStorage.setItem(CLAVE_DATOS, JSON.stringify({ version: 99 }))
    expect((await repo.listarPublicaciones()).length).toBeGreaterThanOrEqual(12)
  })

  it('reiniciar() deshace los cambios', async () => {
    await repo.comentar('p-mermelada', 'u-ana', 'Temporal')
    await repo.reiniciar()
    expect(await repo.listarComentarios('p-mermelada')).toEqual([])
  })
})

describe('las reglas se aplican en el repositorio (RNF-01)', () => {
  it('rechaza decidir una solicitud si no es el responsable', async () => {
    await expect(repo.decidirSolicitud('so-1', 'u-ana', 'aceptada')).rejects.toThrow('Solo el responsable')
    await repo.decidirSolicitud('so-1', 'u-carlos', 'aceptada')
    expect((await repo.listarSolicitudes()).find((s) => s.id === 'so-1')?.estado).toBe('aceptada')
  })

  it('aplica el cupo de eventos (e-python tiene cupo 3 y 2 inscritos)', async () => {
    await repo.inscribir('e-python', 'u-marco')
    await expect(repo.inscribir('e-python', 'u-promo')).rejects.toThrow('Cupo lleno.')
    await repo.cancelarInscripcion('e-python', 'u-marco')
    await repo.inscribir('e-python', 'u-promo')
  })

  it('exige pertenencia para publicar en ESPOCH', async () => {
    const b = { ...borradorVacio('producto'), titulo: 'Libro', descripcion: 'Libro de física usado', categoria: 'Otros', comunidadId: 'c-espoch' }
    await expect(repo.crearPublicacion('u-lucia', b)).rejects.toThrow('Únete a ESPOCH')
    await repo.unirse('c-espoch', 'u-lucia')
    const p = await repo.crearPublicacion('u-lucia', b)
    expect(feed(await repo.listarPublicaciones())[0].id).toBe(p.id)
  })

  it('solo el moderador ve la cola de denuncias', async () => {
    await expect(repo.listarDenuncias('u-ana')).rejects.toThrow('moderadores')
    expect((await repo.listarDenuncias('u-marco')).length).toBe(1)
  })
})

describe('moderación (R12)', () => {
  it('retirar oculta el contenido del feed y deja historial', async () => {
    await repo.moderar('de-1', 'u-marco', 'retirar', 'Estafa evidente')
    const pubs = await repo.listarPublicaciones()
    expect(feed(pubs).some((p) => p.id === 's-promo')).toBe(false)
    const acciones = await repo.listarAcciones('u-marco')
    expect(acciones[0]).toMatchObject({ accion: 'retirar', moderadorId: 'u-marco', nota: 'Estafa evidente' })
    await expect(repo.moderar('de-1', 'u-marco', 'descartar', '')).rejects.toThrow('ya fue resuelta')
  })

  it('advertir suma una advertencia al autor sin retirar el contenido', async () => {
    await repo.moderar('de-1', 'u-marco', 'advertir', '')
    expect((await repo.obtenerUsuario('u-promo'))?.advertencias).toBe(1)
    expect((await repo.obtenerPublicacion('s-promo'))?.estado).toBe('activa')
  })

  it('una denuncia no retira el contenido (RN-07)', async () => {
    await repo.denunciar('p-mermelada', 'u-ana', 'spam', '')
    expect((await repo.obtenerPublicacion('p-mermelada'))?.estado).toBe('activa')
    await expect(repo.denunciar('p-mermelada', 'u-ana', 'spam', '')).rejects.toThrow('Ya denunciaste')
  })
})
