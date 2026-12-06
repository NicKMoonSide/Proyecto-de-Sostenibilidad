import { useState } from 'react'
import { Link } from 'react-router'
import { useDatos, useUsuario } from '../../app/contextos'
import { useAccion, useCatalogo, useConsulta } from '../../app/hooks'
import { fechaHora, haceCuanto } from '../../components/formato'
import { Aviso, Boton, Cargando, Chip, EstadoVacio, InsigniaTipo, Tarjeta, Titulo } from '../../components/ui'
import { ETIQUETA_ACCION, ETIQUETA_MOTIVO } from '../../domain/etiquetas'
import { esModerador } from '../../domain/reglas'
import type { Denuncia, TipoAccionModeracion } from '../../domain/tipos'
import type { Catalogo } from '../../app/hooks'

function FilaDenuncia({ d, catalogo }: { d: Denuncia; catalogo: Catalogo }) {
  const usuario = useUsuario()
  const { repo } = useDatos()
  const accion = useAccion()
  const [nota, setNota] = useState('')
  const p = catalogo.publicaciones.find((x) => x.id === d.publicacionId)
  const nombre = (id?: string) => catalogo.usuarios.find((u) => u.id === id)
  const autor = nombre(p?.autorId)

  const aplicar = (a: TipoAccionModeracion) => accion.ejecutar(() => repo.moderar(d.id, usuario.id, a, nota))

  return (
    <li>
      <Tarjeta className="grid gap-2 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          {p && <InsigniaTipo tipo={p.tipo} />}
          <Chip>{ETIQUETA_MOTIVO[d.motivo]}</Chip>
          <span className="ml-auto text-xs text-slate-500">{haceCuanto(d.creadoEn)}</span>
        </div>
        <p className="text-base font-semibold">
          {p ? <Link to={`/publicacion/${p.id}`} className="underline">{p.titulo}</Link> : 'Publicación eliminada'}
        </p>
        <p className="text-slate-600">
          Autor: {autor?.nombre ?? '—'}
          {autor && autor.advertencias > 0 && ` (${autor.advertencias} advertencia(s) previas)`} · Denunciado por:{' '}
          {nombre(d.denuncianteId)?.nombre ?? '—'}
        </p>
        {d.detalle && <p className="rounded bg-slate-50 p-2">«{d.detalle}»</p>}
        <label htmlFor={`nota-${d.id}`} className="font-medium">Nota de la decisión</label>
        <textarea
          id={`nota-${d.id}`}
          rows={2}
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        {accion.error && <Aviso>{accion.error}</Aviso>}
        <div className="flex flex-wrap gap-2">
          <Boton variante="secundario" disabled={accion.ocupado} onClick={() => aplicar('descartar')}>Descartar</Boton>
          <Boton variante="secundario" disabled={accion.ocupado} onClick={() => aplicar('advertir')}>Advertir al autor</Boton>
          <Boton variante="peligro" disabled={accion.ocupado} onClick={() => aplicar('retirar')}>Retirar contenido</Boton>
        </div>
      </Tarjeta>
    </li>
  )
}

function Panel() {
  const usuario = useUsuario()
  const { datos: catalogo } = useCatalogo()
  const { datos, error } = useConsulta(
    async (r) => ({ denuncias: await r.listarDenuncias(usuario.id), acciones: await r.listarAcciones(usuario.id) }),
    [usuario.id],
  )
  if (error) return <Aviso>{error}</Aviso>
  if (!datos || !catalogo) return <Cargando />

  const pendientes = datos.denuncias.filter((d) => d.estado === 'pendiente')
  const titulo = (id: string) => catalogo.publicaciones.find((p) => p.id === id)?.titulo ?? 'Publicación'
  const nombre = (id: string) => catalogo.usuarios.find((u) => u.id === id)?.nombre ?? '—'

  return (
    <div className="grid gap-6">
      <Aviso tipo="info">
        Una denuncia no implica infracción: revisa el contexto antes de decidir. Las sanciones son progresivas según
        gravedad y reincidencia.
      </Aviso>
      <section aria-labelledby="pendientes">
        <h2 id="pendientes" className="mb-2 text-lg font-semibold">Denuncias pendientes ({pendientes.length})</h2>
        {pendientes.length === 0 ? (
          <EstadoVacio>No hay denuncias pendientes.</EstadoVacio>
        ) : (
          <ul className="grid gap-3">
            {pendientes.map((d) => <FilaDenuncia key={d.id} d={d} catalogo={catalogo} />)}
          </ul>
        )}
      </section>
      <section aria-labelledby="historial">
        <h2 id="historial" className="mb-2 text-lg font-semibold">Historial de moderación</h2>
        {datos.acciones.length === 0 ? (
          <EstadoVacio>Aún no hay acciones registradas.</EstadoVacio>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-3 py-2">Fecha</th>
                  <th scope="col" className="px-3 py-2">Acción</th>
                  <th scope="col" className="px-3 py-2">Publicación</th>
                  <th scope="col" className="px-3 py-2">Moderador</th>
                  <th scope="col" className="px-3 py-2">Nota</th>
                </tr>
              </thead>
              <tbody>
                {datos.acciones.map((a) => (
                  <tr key={a.id} className="border-t border-slate-100">
                    <td className="px-3 py-2 whitespace-nowrap">{fechaHora(a.creadoEn)}</td>
                    <td className="px-3 py-2">{ETIQUETA_ACCION[a.accion]}</td>
                    <td className="px-3 py-2">{titulo(a.publicacionId)}</td>
                    <td className="px-3 py-2">{nombre(a.moderadorId)}</td>
                    <td className="px-3 py-2">{a.nota || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

/** R12.3-R12.8: cola de denuncias e historial, solo para moderadores. */
export function Moderacion() {
  const usuario = useUsuario()
  return (
    <div>
      <Titulo>Moderación</Titulo>
      {esModerador(usuario) ? <Panel /> : <Aviso>Acceso restringido a moderadores.</Aviso>}
    </div>
  )
}
