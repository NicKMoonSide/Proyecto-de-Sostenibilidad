import { useState } from 'react'
import { useDatos } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { haceCuanto } from '../../components/formato'
import { Aviso, Boton, Tarjeta } from '../../components/ui'
import type { Publicacion, Usuario } from '../../domain/tipos'
import { validarComentario } from '../../domain/validacion'

/** R8: comentarios en todos los tipos de publicación. */
export function Comentarios({ p, usuario, usuarios }: { p: Publicacion; usuario: Usuario; usuarios: Usuario[] }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const [texto, setTexto] = useState('')
  const [errorLocal, setErrorLocal] = useState<string | null>(null)
  const { datos: comentarios = [] } = useConsulta((r) => r.listarComentarios(p.id), [p.id])
  const nombre = (id: string) => usuarios.find((u) => u.id === id)?.nombre ?? 'Usuario'
  const error = errorLocal ?? accion.error

  return (
    <Tarjeta>
      <h2 className="mb-3 text-lg font-semibold">Comentarios ({comentarios.length})</h2>
      {comentarios.length > 0 && (
        <ul className="mb-4 grid gap-3">
          {comentarios.map((c) => (
            <li key={c.id} className="rounded-lg bg-slate-50 p-3">
              <p className="text-sm">
                <strong>{nombre(c.autorId)}</strong>{' '}
                <span className="text-xs text-slate-500">{haceCuanto(c.creadoEn)}</span>
              </p>
              <p className="text-sm text-slate-800">{c.texto}</p>
            </li>
          ))}
        </ul>
      )}
      <form
        className="grid gap-2"
        onSubmit={async (e) => {
          e.preventDefault()
          const err = validarComentario(texto)
          setErrorLocal(err)
          if (err) return
          if (await accion.ejecutar(() => repo.comentar(p.id, usuario.id, texto))) setTexto('')
        }}
      >
        <label htmlFor="nuevo-comentario" className="text-sm font-medium">
          Escribe un comentario
        </label>
        <textarea
          id="nuevo-comentario"
          rows={2}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? 'comentario-error' : undefined}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {error && (
          <div id="comentario-error">
            <Aviso>{error}</Aviso>
          </div>
        )}
        <Boton type="submit" disabled={accion.ocupado} className="justify-self-start">
          Comentar
        </Boton>
      </form>
    </Tarjeta>
  )
}
