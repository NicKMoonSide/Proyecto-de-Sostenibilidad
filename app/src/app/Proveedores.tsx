import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { LocalStorageRepo } from '../data/localStorageRepo'
import type { Repositorio } from '../data/repositorio'
import type { Usuario } from '../domain/tipos'
import { CLAVE_SESION, DatosContext, SesionContext } from './contextos'
import { useConsulta } from './hooks'

function ProveedorSesion({ children }: { children: ReactNode }) {
  const [usuarioId, setUsuarioId] = useState<string | null>(() =>
    localStorage.getItem(CLAVE_SESION),
  )
  const { datos, cargando } = useConsulta<Usuario | undefined>(
    (r) => (usuarioId ? r.obtenerUsuario(usuarioId) : Promise.resolve(undefined)),
    [usuarioId],
  )

  const entrar = useCallback((id: string) => {
    localStorage.setItem(CLAVE_SESION, id)
    setUsuarioId(id)
  }, [])
  const salir = useCallback(() => {
    localStorage.removeItem(CLAVE_SESION)
    setUsuarioId(null)
  }, [])

  const valor = useMemo(
    () => ({ usuarioId, usuario: datos?.id === usuarioId ? datos : undefined, cargando: !!usuarioId && cargando, entrar, salir }),
    [usuarioId, datos, cargando, entrar, salir],
  )
  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>
}

/** Contexto de datos y de sesión. `repo` permite inyectar otro en pruebas. */
export function Proveedores({ children, repo }: { children: ReactNode; repo?: Repositorio }) {
  const [repositorio] = useState<Repositorio>(() => repo ?? new LocalStorageRepo())
  const [version, setVersion] = useState(0)
  const refrescar = useCallback(() => setVersion((v) => v + 1), [])
  const valor = useMemo(() => ({ repo: repositorio, version, refrescar }), [repositorio, version, refrescar])

  return (
    <DatosContext.Provider value={valor}>
      <ProveedorSesion>{children}</ProveedorSesion>
    </DatosContext.Provider>
  )
}
