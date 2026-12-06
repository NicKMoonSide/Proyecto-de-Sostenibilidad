import { useState } from 'react'
import { useCatalogo } from '../../app/hooks'
import { ListaPublicaciones } from '../../components/TarjetaPublicacion'
import { Aviso, Cargando, EstadoVacio, Titulo } from '../../components/ui'
import { buscar, type Filtros } from '../../domain/busqueda'
import { CATEGORIAS, ETIQUETA_MODALIDAD, ETIQUETA_TIPO } from '../../domain/etiquetas'
import type { Modalidad, TipoPublicacion } from '../../domain/tipos'

const campo = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm'

/** R10.1-R10.3: búsqueda por texto y filtros combinables. */
export function Explorar() {
  const { datos, error } = useCatalogo()
  const [f, setF] = useState<Filtros>({ texto: '', tipo: '', categoria: '', modalidad: '', comunidadId: '' })

  if (error) return <Aviso>{error}</Aviso>
  if (!datos) return <Cargando />

  const categorias = f.tipo ? CATEGORIAS[f.tipo] : [...new Set(Object.values(CATEGORIAS).flat())]
  const resultados = buscar(datos.publicaciones, f)
  const cambiar = (c: Partial<Filtros>) => setF((x) => ({ ...x, ...c }))

  return (
    <div>
      <Titulo>Explorar</Titulo>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-4 grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="q" className="text-sm font-medium text-slate-700">
            Buscar
          </label>
          <input
            id="q"
            type="search"
            placeholder="Ej.: taller, python, huerto…"
            value={f.texto}
            onChange={(e) => cambiar({ texto: e.target.value })}
            className={campo}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="f-tipo" className="text-sm font-medium text-slate-700">Tipo</label>
          <select
            id="f-tipo"
            value={f.tipo}
            onChange={(e) => cambiar({ tipo: e.target.value as TipoPublicacion | '', categoria: '' })}
            className={campo}
          >
            <option value="">Todos</option>
            {Object.entries(ETIQUETA_TIPO).map(([v, t]) => (
              <option key={v} value={v}>{t}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="f-cat" className="text-sm font-medium text-slate-700">Categoría</label>
          <select id="f-cat" value={f.categoria} onChange={(e) => cambiar({ categoria: e.target.value })} className={campo}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="f-mod" className="text-sm font-medium text-slate-700">Modalidad</label>
          <select
            id="f-mod"
            value={f.modalidad}
            onChange={(e) => cambiar({ modalidad: e.target.value as Modalidad | '' })}
            className={campo}
          >
            <option value="">Todas</option>
            {Object.entries(ETIQUETA_MODALIDAD).map(([v, t]) => (
              <option key={v} value={v}>{t}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="f-esp" className="text-sm font-medium text-slate-700">Espacio</label>
          <select id="f-esp" value={f.comunidadId} onChange={(e) => cambiar({ comunidadId: e.target.value })} className={campo}>
            <option value="">Todos</option>
            {datos.comunidades.map((c) => (
              <option key={c.id} value={c.id}>{c.tipo === 'general' ? 'Espacio general' : c.siglas}</option>
            ))}
          </select>
        </div>
      </form>
      <p aria-live="polite" className="mb-3 text-sm text-slate-600">
        {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}
      </p>
      {resultados.length === 0 ? (
        <EstadoVacio>Sin resultados. Prueba con otras palabras o quita filtros.</EstadoVacio>
      ) : (
        <ListaPublicaciones publicaciones={resultados} usuarios={datos.usuarios} comunidades={datos.comunidades} />
      )}
    </div>
  )
}
