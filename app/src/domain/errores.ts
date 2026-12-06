import type { Resultado } from './tipos'

/** Error de regla de negocio con mensaje para el usuario. */
export class ErrorDominio extends Error {
  constructor(mensaje: string) {
    super(mensaje)
    this.name = 'ErrorDominio'
  }
}

export function exigir(r: Resultado): void {
  if (!r.ok) throw new ErrorDominio(r.error)
}

export const mensajeDeError = (e: unknown): string =>
  e instanceof ErrorDominio ? e.message : 'Ocurrió un error inesperado. Inténtalo de nuevo.'
