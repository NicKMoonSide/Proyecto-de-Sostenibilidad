import { createContext, useContext } from 'react'
import type { Repositorio } from '../data/repositorio'
import type { Usuario } from '../domain/tipos'

export interface ValorDatos {
  repo: Repositorio
  /** Cambia tras cada mutación para que las consultas se vuelvan a ejecutar. */
  version: number
  refrescar: () => void
}

export interface ValorSesion {
  usuarioId: string | null
  usuario: Usuario | undefined
  cargando: boolean
  entrar: (id: string) => void
  salir: () => void
}

export const CLAVE_SESION = 'plataforma-comunitaria:sesion'

export const DatosContext = createContext<ValorDatos | null>(null)
export const SesionContext = createContext<ValorSesion | null>(null)

export function useDatos(): ValorDatos {
  const v = useContext(DatosContext)
  if (!v) throw new Error('useDatos debe usarse dentro de <Proveedores>')
  return v
}

export function useSesion(): ValorSesion {
  const v = useContext(SesionContext)
  if (!v) throw new Error('useSesion debe usarse dentro de <Proveedores>')
  return v
}

/** Usuario actual; las rutas protegidas garantizan que existe. */
export function useUsuario(): Usuario {
  const { usuario } = useSesion()
  if (!usuario) throw new Error('Ruta protegida sin usuario')
  return usuario
}
