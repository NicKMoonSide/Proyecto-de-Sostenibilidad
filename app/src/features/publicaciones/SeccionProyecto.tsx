import { useState } from 'react'
import { Link } from 'react-router'
import { celebrar } from '../../components/celebrar'
import { useDatos } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { haceCuanto } from '../../components/formato'
import { Aviso, Boton, Chip, Tarjeta } from '../../components/ui'
import { ETIQUETA_ESTADO_PROYECTO, ETIQUETA_ESTADO_SOLICITUD } from '../../domain/etiquetas'
import { esAutor, validarSolicitud } from '../../domain/reglas'
import type { EstadoProyecto, Proyecto, Usuario } from '../../domain/tipos'

/** R6, RN-04, RN-10: solicitudes de colaboración y estado del proyecto. */
export function SeccionProyecto({ p, usuario, usuarios }: { p: Proyecto; usuario: Usuario; usuarios: Usuario[] }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const [mensaje, setMensaje] = useState('')
  const { datos: todas = [] } = useConsulta((r) => r.listarSolicitudes(), [])
  const solicitudes = todas.filter((s) => s.proyectoId === p.id)
  const aceptadas = solicitudes.filter((s) => s.estado === 'aceptada').length
  const soyResponsable = esAutor(p, usuario)
  const nombre = (id: string) => usuarios.find((u) => u.id === id)?.nombre ?? 'Usuario'
  const mia = [...solicitudes].reverse().find((s) => s.usuarioId === usuario.id)
  const puede = validarSolicitud(p, usuario, todas)

  return (
    <Tarjeta>
      <h2 className="mb-3 titular text-3xl">Proyecto</h2>
      <dl className="mb-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="sm:col-span-2">
          <dt className="text-sm font-bold text-amaranto">Objetivos</dt>
          <dd>{p.objetivos}</dd>
        </div>
        <div>
          <dt className="text-sm font-bold text-amaranto">Estado</dt>
          <dd>{ETIQUETA_ESTADO_PROYECTO[p.estadoProyecto]}</dd>
        </div>
        <div>
          <dt className="text-sm font-bold text-amaranto">Colaboradores</dt>
          <dd>{aceptadas} aceptados de {p.colaboradoresNecesarios} necesarios</dd>
        </div>
        {p.habilidadesRequeridas.length > 0 && (
          <div className="sm:col-span-2">
            <dt className="text-sm font-bold text-amaranto">Habilidades requeridas</dt>
            <dd className="mt-1 flex flex-wrap gap-1">
              {p.habilidadesRequeridas.map((h) => <Chip key={h}>{h}</Chip>)}
            </dd>
          </div>
        )}
      </dl>

      {accion.error && <div className="mb-3"><Aviso>{accion.error}</Aviso></div>}
      {accion.exito && <div className="mb-3"><Aviso tipo="exito">{accion.exito}</Aviso></div>}

      {soyResponsable ? (
        <div className="grid gap-4">
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="estado-proyecto" className="text-sm font-medium">Estado del proyecto</label>
              <select
                id="estado-proyecto"
                value={p.estadoProyecto}
                disabled={accion.ocupado}
                onChange={(e) =>
                  accion.ejecutar(
                    () => repo.cambiarEstadoProyecto(p.id, usuario.id, e.target.value as EstadoProyecto),
                    'Estado actualizado.',
                  )
                }
                className="rounded-xl border-2 border-noche bg-papel px-3 py-2 text-sm"
              >
                {Object.entries(ETIQUETA_ESTADO_PROYECTO).map(([v, t]) => (
                  <option key={v} value={v}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <h3 className="titular mb-2 text-2xl">Solicitudes recibidas ({solicitudes.length})</h3>
            {solicitudes.length === 0 ? (
              <p className="text-sm text-noche/70">Aún no hay solicitudes.</p>
            ) : (
              <ul className="grid gap-2">
                {solicitudes.map((s) => (
                  <li key={s.id} className="rounded-xl border-2 border-noche p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link to={`/perfil/${s.usuarioId}`} className="font-medium text-paramo underline">
                        {nombre(s.usuarioId)}
                      </Link>
                      <Chip>{ETIQUETA_ESTADO_SOLICITUD[s.estado]}</Chip>
                    </div>
                    <p className="mt-1 text-sm text-noche/85">{s.mensaje}</p>
                    <p className="text-xs text-noche/70">{haceCuanto(s.creadoEn)}</p>
                    {s.estado === 'pendiente' && (
                      <div className="mt-2 flex gap-2">
                        <Boton
                          disabled={accion.ocupado}
                          onClick={async () => (await accion.ejecutar(() => repo.decidirSolicitud(s.id, usuario.id, 'aceptada'), 'Solicitud aceptada.')) && celebrar()}
                        >
                          Aceptar
                        </Boton>
                        <Boton
                          variante="secundario"
                          disabled={accion.ocupado}
                          onClick={() => accion.ejecutar(() => repo.decidirSolicitud(s.id, usuario.id, 'rechazada'), 'Solicitud rechazada.')}
                        >
                          Rechazar
                        </Boton>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          {mia && (
            <p className="text-sm">
              Tu solicitud: <strong>{ETIQUETA_ESTADO_SOLICITUD[mia.estado]}</strong>
            </p>
          )}
          {puede.ok ? (
            <form
              className="grid gap-2"
              onSubmit={async (e) => {
                e.preventDefault()
                if (await accion.ejecutar(() => repo.solicitar(p.id, usuario.id, mensaje), 'Solicitud enviada al responsable.')) {
                  setMensaje('')
                  celebrar()
                }
              }}
            >
              <label htmlFor="mensaje-solicitud" className="text-sm font-medium">
                Mensaje para el responsable
              </label>
              <textarea
                id="mensaje-solicitud"
                rows={3}
                maxLength={500}
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Cuéntale qué puedes aportar"
                className="rounded-xl border-2 border-noche px-3 py-2 text-sm"
              />
              <Boton type="submit" disabled={accion.ocupado} className="justify-self-start">
                Solicitar colaborar
              </Boton>
            </form>
          ) : (
            !mia || mia.estado === 'rechazada' ? <Aviso tipo="info">{puede.error}</Aviso> : null
          )}
        </div>
      )}
    </Tarjeta>
  )
}
