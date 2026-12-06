import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { celebrar } from '../../components/celebrar'
import { useDatos, useUsuario } from '../../app/contextos'
import { useAccion, useCatalogo } from '../../app/hooks'
import { EntradaEtiquetas } from '../../components/EntradaEtiquetas'
import { Aviso, Boton, Campo, Cargando, InsigniaTipo, Tarjeta, Titulo } from '../../components/ui'
import { CATEGORIAS, ETIQUETA_MODALIDAD, ETIQUETA_TIPO } from '../../domain/etiquetas'
import type { Modalidad, Publicacion, TipoPublicacion } from '../../domain/tipos'
import { borradorVacio, validarBorrador, type BorradorPublicacion, type Errores } from '../../domain/validacion'

const DESCRIPCION_TIPO: Record<TipoPublicacion, string> = {
  producto: 'Ofrece algo que vendes o intercambias.',
  servicio: 'Ofrece una habilidad: tutorías, diseño, fotografía…',
  proyecto: 'Presenta una iniciativa y busca colaboradores.',
  evento: 'Difunde un taller, conferencia o actividad.',
}

/** R9: formulario por pasos (tipo → campos) con validación accesible. */
export function Crear() {
  const usuario = useUsuario()
  const { repo } = useDatos()
  const navegar = useNavigate()
  const { datos } = useCatalogo()
  const accion = useAccion()
  const [b, setB] = useState<BorradorPublicacion | null>(null)
  const [errores, setErrores] = useState<Errores>({})
  const resumenRef = useRef<HTMLDivElement>(null)

  if (!datos) return <Cargando />

  if (!b) {
    return (
      <div>
        <Titulo>Crear publicación</Titulo>
        <p className="mb-4 text-noche/75">Paso 1 de 2: ¿qué quieres publicar?</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(ETIQUETA_TIPO) as TipoPublicacion[]).map((t) => (
            <li key={t}>
              <button
                type="button"
                onClick={() => setB({ ...borradorVacio(t), comunidadId: 'c-general' })}
                className="flex h-full w-full flex-col items-start gap-2 pulsable rounded-3xl border-2 border-noche bg-papel p-5 text-left hover:bg-lila"
              >
                <InsigniaTipo tipo={t} />
                <span className="text-sm text-noche/75">{DESCRIPCION_TIPO[t]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const set = <K extends keyof BorradorPublicacion>(k: K, v: BorradorPublicacion[K]) =>
    setB((x) => (x ? { ...x, [k]: v } : x))
  const conUbicacion = b.modalidad === 'presencial' || b.modalidad === 'hibrida'
  const conEnlace = b.modalidad === 'virtual' || b.modalidad === 'hibrida'

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validarBorrador(b, new Date())
    setErrores(errs)
    if (Object.keys(errs).length > 0) {
      resumenRef.current?.focus()
      return
    }
    let creada: Publicacion | undefined
    const ok = await accion.ejecutar(async () => {
      creada = await repo.crearPublicacion(usuario.id, b)
    })
    if (ok && creada) {
      celebrar()
      navegar(`/publicacion/${creada.id}`)
    }
  }

  const txt = (k: keyof BorradorPublicacion, etiqueta: string, op: { tipo?: string; ayuda?: string; area?: boolean; etiquetas?: boolean } = {}) => (
    <Campo id={`c-${k}`} etiqueta={etiqueta} error={errores[k]} ayuda={op.ayuda}>
      {(props) =>
        op.etiquetas ? (
          <EntradaEtiquetas id={props.id} valor={String(b[k])} onCambio={(v) => set(k, v as never)} invalido={props['aria-invalid']} descripcion={props['aria-describedby']} />
        ) : op.area ? (
          <textarea {...props} rows={4} value={String(b[k])} onChange={(e) => set(k, e.target.value as never)} />
        ) : (
          <input {...props} type={op.tipo ?? 'text'} value={String(b[k])} onChange={(e) => set(k, e.target.value as never)} />
        )
      }
    </Campo>
  )

  const nErrores = Object.keys(errores).length

  return (
    <div>
      <Titulo>
        Nuevo {ETIQUETA_TIPO[b.tipo].toLowerCase()}
      </Titulo>
      <p className="mb-4 text-sm text-noche/75">
        Paso 2 de 2.{' '}
        <button type="button" className="text-paramo underline" onClick={() => (setB(null), setErrores({}))}>
          Cambiar tipo
        </button>
      </p>
      <div ref={resumenRef} tabIndex={-1} className="outline-none">
        {nErrores > 0 && <Aviso>Revisa {nErrores === 1 ? '1 campo' : `${nErrores} campos`} marcados en rojo.</Aviso>}
        {accion.error && <Aviso>{accion.error}</Aviso>}
      </div>
      <form noValidate onSubmit={enviar} className="mt-3 grid gap-4">
        <Tarjeta className="grid gap-4">
          {txt('titulo', b.tipo === 'evento' ? 'Nombre del evento' : 'Título')}
          {txt('descripcion', 'Descripción', { area: true })}
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo id="c-categoria" etiqueta="Categoría" error={errores.categoria}>
              {(props) => (
                <select {...props} value={b.categoria} onChange={(e) => set('categoria', e.target.value)}>
                  <option value="">Elige…</option>
                  {CATEGORIAS[b.tipo].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              )}
            </Campo>
            <Campo id="c-comunidadId" etiqueta="Espacio" error={errores.comunidadId}>
              {(props) => (
                <select {...props} value={b.comunidadId} onChange={(e) => set('comunidadId', e.target.value)}>
                  {datos.comunidades.map((c) => {
                    const bloqueada = c.tipo === 'institucional' && !usuario.comunidades.includes(c.id)
                    return (
                      <option key={c.id} value={c.id} disabled={bloqueada}>
                        {c.tipo === 'general' ? 'Espacio general' : c.siglas}
                        {bloqueada ? ' (únete primero)' : ''}
                      </option>
                    )
                  })}
                </select>
              )}
            </Campo>
          </div>
          <Campo
            id="c-modalidad"
            etiqueta={b.tipo === 'evento' ? 'Modalidad' : 'Modalidad (opcional)'}
            error={errores.modalidad}
          >
            {(props) => (
              <select {...props} value={b.modalidad} onChange={(e) => set('modalidad', e.target.value as Modalidad | '')}>
                <option value="">{b.tipo === 'evento' ? 'Elige…' : 'Sin especificar'}</option>
                {Object.entries(ETIQUETA_MODALIDAD).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            )}
          </Campo>
          {conUbicacion && txt('ubicacion', b.tipo === 'evento' ? 'Ubicación' : 'Ubicación (opcional)')}
          {conEnlace && txt('enlace', b.tipo === 'evento' ? 'Enlace virtual' : 'Enlace (opcional)', { tipo: 'url', ayuda: 'Debe empezar por https://' })}
        </Tarjeta>

        <Tarjeta className="grid gap-4">
          {b.tipo === 'producto' && (
            <>
              {txt('precio', 'Precio en USD (opcional)', { tipo: 'number', ayuda: 'Déjalo vacío para mostrar «Consultar precio».' })}
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={b.disponible} onChange={(e) => set('disponible', e.target.checked)} />
                Disponible
              </label>
            </>
          )}
          {b.tipo === 'servicio' && (
            <>
              {txt('habilidades', 'Habilidades (opcional)', { etiquetas: true, ayuda: 'Escribe y pon una coma para crear cada cuadro.' })}
              {txt('condiciones', 'Condiciones (opcional)', { ayuda: 'Precio, horarios, plazos…' })}
            </>
          )}
          {b.tipo === 'proyecto' && (
            <>
              {txt('objetivos', 'Objetivos', { area: true })}
              {txt('habilidades', 'Habilidades requeridas (opcional)', { etiquetas: true, ayuda: 'Escribe y pon una coma para crear cada cuadro.' })}
              {txt('colaboradoresNecesarios', 'Colaboradores necesarios', { tipo: 'number' })}
            </>
          )}
          {b.tipo === 'evento' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {txt('fechaHora', 'Fecha y hora', { tipo: 'datetime-local' })}
              {txt('cupo', 'Cupo (opcional)', { tipo: 'number', ayuda: 'Vacío = sin límite.' })}
            </div>
          )}
          {(b.tipo === 'producto' || b.tipo === 'servicio') && (
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={b.mostrarContacto}
                onChange={(e) => set('mostrarContacto', e.target.checked)}
              />
              <span>
                Mostrar mi contacto a quien pulse «Contactar».{' '}
                <Link to="/perfil" className="text-paramo underline">Revisa tus datos de contacto</Link>.
              </span>
            </label>
          )}
        </Tarjeta>

        <p className="text-sm text-noche/70">La publicación será visible de inmediato y podrá ser denunciada si incumple las normas.</p>
        <Boton type="submit" disabled={accion.ocupado} className="justify-self-start">
          Publicar
        </Boton>
      </form>
    </div>
  )
}
