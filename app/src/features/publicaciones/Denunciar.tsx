import { useState } from 'react'
import { useDatos } from '../../app/contextos'
import { useAccion } from '../../app/hooks'
import { Aviso, Boton } from '../../components/ui'
import { ETIQUETA_MOTIVO } from '../../domain/etiquetas'
import { MOTIVOS_DENUNCIA, type MotivoDenuncia, type Publicacion, type Usuario } from '../../domain/tipos'

/** R12.1-R12.2: la denuncia no retira el contenido; lo revisa un moderador. */
export function Denunciar({ p, usuario }: { p: Publicacion; usuario: Usuario }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const [motivo, setMotivo] = useState<MotivoDenuncia>('spam')
  const [detalle, setDetalle] = useState('')
  const [enviada, setEnviada] = useState(false)

  return (
    <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
      <summary className="cursor-pointer font-medium text-red-700">Denunciar publicación</summary>
      {enviada ? (
        <div className="mt-3">
          <Aviso tipo="exito">Denuncia enviada. Un moderador la revisará; el contenido sigue visible mientras tanto.</Aviso>
        </div>
      ) : (
        <form
          className="mt-3 grid gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            if (await accion.ejecutar(() => repo.denunciar(p.id, usuario.id, motivo, detalle))) setEnviada(true)
          }}
        >
          <label htmlFor="motivo" className="font-medium">Motivo</label>
          <select
            id="motivo"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value as MotivoDenuncia)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2"
          >
            {MOTIVOS_DENUNCIA.map((m) => (
              <option key={m} value={m}>{ETIQUETA_MOTIVO[m]}</option>
            ))}
          </select>
          <label htmlFor="detalle-denuncia" className="font-medium">Detalle (opcional)</label>
          <textarea
            id="detalle-denuncia"
            rows={2}
            maxLength={500}
            value={detalle}
            onChange={(e) => setDetalle(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
          {accion.error && <Aviso>{accion.error}</Aviso>}
          <Boton type="submit" variante="peligro" disabled={accion.ocupado} className="justify-self-start">
            Enviar denuncia
          </Boton>
        </form>
      )}
    </details>
  )
}
