// Implementación del Repositorio sobre localStorage (prototipo, R13).
// Aplica las reglas de domain/ antes de cada cambio para simular la
// autorización en servidor (RNF-01).
import { aPublicacion } from '../domain/crear'
import { ErrorDominio, exigir } from '../domain/errores'
import {
  validarCambioEstadoProyecto,
  validarDecision,
  validarDenuncia,
  validarInscripcion,
  validarModerador,
  validarPublicarEn,
  validarSolicitud,
} from '../domain/reglas'
import type { EstadoProyecto, Evento, Proyecto, Publicacion, Usuario } from '../domain/tipos'
import {
  listaDesdeTexto,
  validarBorrador,
  validarComentario,
  validarPerfil,
} from '../domain/validacion'
import type { Repositorio } from './repositorio'
import { VERSION_DATOS, crearSeed, type EstadoDatos } from './seed'

export const CLAVE_DATOS = 'plataforma-comunitaria:v1'

interface Opciones {
  storage?: Storage
  reloj?: () => Date
  generarId?: () => string
}

const copia = <T>(x: T): T => structuredClone(x)

export class LocalStorageRepo implements Repositorio {
  private storage: Storage
  private reloj: () => Date
  private generarId: () => string

  constructor(op: Opciones = {}) {
    this.storage = op.storage ?? localStorage
    this.reloj = op.reloj ?? (() => new Date())
    this.generarId = op.generarId ?? (() => crypto.randomUUID())
  }

  // ---- estado ----
  private leer(): EstadoDatos {
    const crudo = this.storage.getItem(CLAVE_DATOS)
    if (crudo) {
      try {
        const e = JSON.parse(crudo) as EstadoDatos
        if (e?.version === VERSION_DATOS && Array.isArray(e.publicaciones)) return e
      } catch {
        // datos dañados: se restauran abajo (R13.4)
      }
    }
    const nuevo = crearSeed(this.reloj())
    this.escribir(nuevo)
    return nuevo
  }

  private escribir(e: EstadoDatos): void {
    this.storage.setItem(CLAVE_DATOS, JSON.stringify(e))
  }

  private mutar<T>(fn: (e: EstadoDatos) => T): T {
    const e = this.leer()
    const r = fn(e)
    this.escribir(e)
    return r
  }

  private usuario(e: EstadoDatos, id: string): Usuario {
    const u = e.usuarios.find((x) => x.id === id)
    if (!u) throw new ErrorDominio('Inicia sesión para continuar.')
    return u
  }

  private publicacion(e: EstadoDatos, id: string): Publicacion {
    const p = e.publicaciones.find((x) => x.id === id && x.estado === 'activa')
    if (!p) throw new ErrorDominio('Publicación no disponible.')
    return p
  }

  private proyecto(e: EstadoDatos, id: string): Proyecto {
    const p = this.publicacion(e, id)
    if (p.tipo !== 'proyecto') throw new ErrorDominio('La publicación no es un proyecto.')
    return p
  }

  private evento(e: EstadoDatos, id: string): Evento {
    const p = this.publicacion(e, id)
    if (p.tipo !== 'evento') throw new ErrorDominio('La publicación no es un evento.')
    return p
  }

  // ---- usuarios ----
  async listarUsuarios() {
    return copia(this.leer().usuarios)
  }

  async obtenerUsuario(id: string) {
    return copia(this.leer().usuarios.find((u) => u.id === id))
  }

  async actualizarPerfil(usuarioId: string, p: Parameters<Repositorio['actualizarPerfil']>[1]) {
    const errores = validarPerfil(p)
    const primero = Object.values(errores)[0]
    if (primero) throw new ErrorDominio(primero)
    const opc = (s?: string) => (s?.trim() ? s.trim() : undefined)
    return this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      Object.assign(u, {
        nombre: p.nombre.trim(),
        carrera: opc(p.carrera),
        biografia: opc(p.biografia),
        experiencia: opc(p.experiencia),
        portafolio: opc(p.portafolio),
        correoEspoch: opc(p.correoEspoch),
        habilidades: listaDesdeTexto(p.habilidades),
        intereses: listaDesdeTexto(p.intereses),
        contacto: { correo: opc(p.correo), whatsapp: opc(p.whatsapp) },
      })
      return copia(u)
    })
  }

  // ---- comunidades ----
  async listarComunidades() {
    return copia(this.leer().comunidades)
  }

  async unirse(comunidadId: string, usuarioId: string) {
    this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      const c = e.comunidades.find((x) => x.id === comunidadId)
      if (!c || c.tipo !== 'institucional') throw new ErrorDominio('Comunidad no válida.')
      if (!u.comunidades.includes(comunidadId)) u.comunidades.push(comunidadId)
    })
  }

  async salir(comunidadId: string, usuarioId: string) {
    this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      u.comunidades = u.comunidades.filter((c) => c !== comunidadId)
    })
  }

  // ---- publicaciones ----
  async listarPublicaciones() {
    return copia(this.leer().publicaciones)
  }

  async obtenerPublicacion(id: string) {
    return copia(this.leer().publicaciones.find((p) => p.id === id))
  }

  async crearPublicacion(autorId: string, b: Parameters<Repositorio['crearPublicacion']>[1]) {
    const ahora = this.reloj()
    const errores = validarBorrador(b, ahora)
    const primero = Object.values(errores)[0]
    if (primero) throw new ErrorDominio(primero)
    return this.mutar((e) => {
      const u = this.usuario(e, autorId)
      exigir(validarPublicarEn(e.comunidades.find((c) => c.id === b.comunidadId), u))
      const p = aPublicacion(b, u.id, this.generarId(), ahora)
      e.publicaciones.push(p)
      return copia(p)
    })
  }

  // ---- comentarios ----
  async listarComentarios(publicacionId: string) {
    return copia(
      this.leer()
        .comentarios.filter((c) => c.publicacionId === publicacionId)
        .sort((a, b) => a.creadoEn.localeCompare(b.creadoEn)),
    )
  }

  async comentar(publicacionId: string, autorId: string, texto: string) {
    const error = validarComentario(texto)
    if (error) throw new ErrorDominio(error)
    return this.mutar((e) => {
      this.usuario(e, autorId)
      this.publicacion(e, publicacionId)
      const c = {
        id: this.generarId(),
        publicacionId,
        autorId,
        texto: texto.trim(),
        creadoEn: this.reloj().toISOString(),
      }
      e.comentarios.push(c)
      return copia(c)
    })
  }

  // ---- proyectos ----
  async listarSolicitudes() {
    return copia(this.leer().solicitudes)
  }

  async solicitar(proyectoId: string, usuarioId: string, mensaje: string) {
    return this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      const p = this.proyecto(e, proyectoId)
      exigir(validarSolicitud(p, u, e.solicitudes))
      const s = {
        id: this.generarId(),
        proyectoId,
        usuarioId,
        mensaje: mensaje.trim(),
        estado: 'pendiente' as const,
        creadoEn: this.reloj().toISOString(),
      }
      e.solicitudes.push(s)
      return copia(s)
    })
  }

  async decidirSolicitud(solicitudId: string, usuarioId: string, decision: 'aceptada' | 'rechazada') {
    this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      const s = e.solicitudes.find((x) => x.id === solicitudId)
      if (!s) throw new ErrorDominio('Solicitud no encontrada.')
      exigir(validarDecision(this.proyecto(e, s.proyectoId), u, s, decision))
      s.estado = decision
    })
  }

  async cambiarEstadoProyecto(proyectoId: string, usuarioId: string, estado: EstadoProyecto) {
    this.mutar((e) => {
      const p = this.proyecto(e, proyectoId)
      exigir(validarCambioEstadoProyecto(p, this.usuario(e, usuarioId)))
      p.estadoProyecto = estado
    })
  }

  // ---- eventos ----
  async listarInscripciones() {
    return copia(this.leer().inscripciones)
  }

  async inscribir(eventoId: string, usuarioId: string) {
    this.mutar((e) => {
      const ev = this.evento(e, eventoId)
      exigir(validarInscripcion(ev, this.usuario(e, usuarioId), e.inscripciones, this.reloj()))
      e.inscripciones.push({
        id: this.generarId(),
        eventoId,
        usuarioId,
        creadoEn: this.reloj().toISOString(),
      })
    })
  }

  async cancelarInscripcion(eventoId: string, usuarioId: string) {
    this.mutar((e) => {
      this.usuario(e, usuarioId)
      e.inscripciones = e.inscripciones.filter(
        (i) => !(i.eventoId === eventoId && i.usuarioId === usuarioId),
      )
    })
  }

  // ---- moderación ----
  async denunciar(publicacionId: string, usuarioId: string, motivo: Parameters<Repositorio['denunciar']>[2], detalle: string) {
    this.mutar((e) => {
      const u = this.usuario(e, usuarioId)
      const p = this.publicacion(e, publicacionId)
      exigir(validarDenuncia(p, u, e.denuncias))
      e.denuncias.push({
        id: this.generarId(),
        publicacionId,
        denuncianteId: usuarioId,
        motivo,
        detalle: detalle.trim().slice(0, 500),
        estado: 'pendiente',
        creadoEn: this.reloj().toISOString(),
      })
    })
  }

  async listarDenuncias(moderadorId: string) {
    const e = this.leer()
    exigir(validarModerador(this.usuario(e, moderadorId)))
    return copia(e.denuncias)
  }

  async listarAcciones(moderadorId: string) {
    const e = this.leer()
    exigir(validarModerador(this.usuario(e, moderadorId)))
    return copia([...e.acciones].sort((a, b) => b.creadoEn.localeCompare(a.creadoEn)))
  }

  async moderar(denunciaId: string, moderadorId: string, accion: Parameters<Repositorio['moderar']>[2], nota: string) {
    this.mutar((e) => {
      exigir(validarModerador(this.usuario(e, moderadorId)))
      const d = e.denuncias.find((x) => x.id === denunciaId)
      if (!d || d.estado !== 'pendiente') throw new ErrorDominio('La denuncia ya fue resuelta.')
      const p = e.publicaciones.find((x) => x.id === d.publicacionId)
      if (!p) throw new ErrorDominio('Publicación no encontrada.')
      const ahora = this.reloj().toISOString()

      if (accion === 'retirar') {
        p.estado = 'retirada'
        // El contenido ya no existe: se cierran las demás denuncias sobre él.
        e.denuncias.forEach((x) => {
          if (x.publicacionId === p.id) x.estado = 'resuelta'
        })
      } else {
        d.estado = 'resuelta'
      }
      if (accion === 'advertir') {
        const autor = e.usuarios.find((u) => u.id === p.autorId)
        if (autor) autor.advertencias += 1
      }
      e.acciones.push({
        id: this.generarId(),
        denunciaId,
        publicacionId: p.id,
        moderadorId,
        accion,
        nota: nota.trim(),
        creadoEn: ahora,
      })
    })
  }

  async reiniciar() {
    this.escribir(crearSeed(this.reloj()))
  }
}
