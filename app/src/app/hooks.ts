import { useCallback, useEffect, useState } from 'react'
import type { Repositorio } from '../data/repositorio'
import { mensajeDeError } from '../domain/errores'
import type { Comunidad, Publicacion, Usuario } from '../domain/tipos'
import { useDatos } from './contextos'

interface EstadoConsulta<T> {
  clave: string
  datos?: T
  error: string | null
}

/**
 * Ejecuta una consulta al repositorio y la repite cuando cambian `deps`
 * o tras cualquier mutación (versión de datos).
 */
export function useConsulta<T>(fn: (repo: Repositorio) => Promise<T>, deps: unknown[]) {
  const { repo, version } = useDatos()
  const clave = JSON.stringify([version, ...deps])
  const [estado, setEstado] = useState<EstadoConsulta<T>>({ clave: '', error: null })

  useEffect(() => {
    let vigente = true
    fn(repo).then(
      (datos) => vigente && setEstado({ clave, datos, error: null }),
      (e: unknown) => vigente && setEstado({ clave, error: mensajeDeError(e) }),
    )
    return () => {
      vigente = false
    }
    // `fn` cambia en cada render; la consulta depende solo de `clave`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repo, clave])

  return { datos: estado.datos, error: estado.error, cargando: estado.clave !== clave }
}

export interface Catalogo {
  publicaciones: Publicacion[]
  usuarios: Usuario[]
  comunidades: Comunidad[]
}

/** Publicaciones, usuarios y comunidades: lo que casi todas las páginas necesitan. */
export function useCatalogo() {
  return useConsulta<Catalogo>(
    async (r) => {
      const [publicaciones, usuarios, comunidades] = await Promise.all([
        r.listarPublicaciones(),
        r.listarUsuarios(),
        r.listarComunidades(),
      ])
      return { publicaciones, usuarios, comunidades }
    },
    [],
  )
}

/** Ejecuta una mutación, muestra el error de dominio y refresca los datos. */
export function useAccion() {
  const { refrescar } = useDatos()
  const [error, setError] = useState<string | null>(null)
  const [exito, setExito] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)

  const ejecutar = useCallback(
    async (fn: () => Promise<unknown>, mensajeExito?: string): Promise<boolean> => {
      setOcupado(true)
      setError(null)
      setExito(null)
      try {
        await fn()
        if (mensajeExito) setExito(mensajeExito)
        refrescar()
        return true
      } catch (e) {
        setError(mensajeDeError(e))
        return false
      } finally {
        setOcupado(false)
      }
    },
    [refrescar],
  )

  return { ejecutar, error, exito, ocupado, limpiar: () => (setError(null), setExito(null)) }
}
