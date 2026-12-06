import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useDatos, useUsuario } from '../../app/contextos'
import { useAccion, useCatalogo, useConsulta } from '../../app/hooks'
import { fechaHora } from '../../components/formato'
import { EntradaEtiquetas } from '../../components/EntradaEtiquetas'
import { Aviso, Boton, Campo, Cargando, Chip, Tarjeta, Titulo } from '../../components/ui'
import { ETIQUETA_ESTADO_SOLICITUD, ETIQUETA_TIPO } from '../../domain/etiquetas'
import type { Usuario } from '../../domain/tipos'
import { validarPerfil, type BorradorPerfil, type Errores } from '../../domain/validacion'

const aBorrador = (u: Usuario): BorradorPerfil => ({
  nombre: u.nombre,
  carrera: u.carrera ?? '',
  biografia: u.biografia ?? '',
  experiencia: u.experiencia ?? '',
  portafolio: u.portafolio ?? '',
  correoEspoch: u.correoEspoch ?? '',
  habilidades: u.habilidades.join(', '),
  intereses: u.intereses.join(', '),
  correo: u.contacto.correo ?? '',
  whatsapp: u.contacto.whatsapp ?? '',
})

function FormularioPerfil({ usuario }: { usuario: Usuario }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const [p, setP] = useState(() => aBorrador(usuario))
  const [errores, setErrores] = useState<Errores>({})
  const set = (k: keyof BorradorPerfil, v: string) => setP((x) => ({ ...x, [k]: v }))

  const campo = (k: keyof BorradorPerfil, etiqueta: string, op: { area?: boolean; tipo?: string; ayuda?: string; etiquetas?: boolean } = {}) => (
    <Campo id={`perfil-${k}`} etiqueta={etiqueta} error={errores[k]} ayuda={op.ayuda}>
      {(props) =>
        op.etiquetas ? (
          <EntradaEtiquetas id={props.id} valor={p[k] ?? ''} onCambio={(v) => set(k, v)} invalido={props['aria-invalid']} descripcion={props['aria-describedby']} />
        ) : op.area ? (
          <textarea {...props} rows={3} value={p[k] ?? ''} onChange={(e) => set(k, e.target.value)} />
        ) : (
          <input {...props} type={op.tipo ?? 'text'} value={p[k] ?? ''} onChange={(e) => set(k, e.target.value)} />
        )
      }
    </Campo>
  )

  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault()
        const errs = validarPerfil(p)
        setErrores(errs)
        if (Object.keys(errs).length === 0) await accion.ejecutar(() => repo.actualizarPerfil(usuario.id, p), 'Perfil guardado.')
      }}
    >
      <Tarjeta className="grid gap-4">
        <h2 className="titular text-3xl">Datos académicos y profesionales</h2>
        {campo('nombre', 'Nombre')}
        {campo('carrera', 'Carrera o formación (opcional)')}
        {campo('biografia', 'Biografía (opcional)', { area: true })}
        {campo('habilidades', 'Habilidades (opcional)', { etiquetas: true, ayuda: 'Pon una coma después de cada habilidad.' })}
        {campo('intereses', 'Intereses (opcional)', { etiquetas: true, ayuda: 'Pon una coma después de cada interés.' })}
        {campo('experiencia', 'Experiencia (opcional)', { area: true, ayuda: 'Si estás en primeros semestres, puedes dejarlo vacío.' })}
        {campo('portafolio', 'Portafolio o enlace (opcional)', { tipo: 'url' })}
        {campo('correoEspoch', 'Correo institucional ESPOCH (opcional)', { tipo: 'email', ayuda: 'No es obligatorio para usar la plataforma.' })}
      </Tarjeta>
      <Tarjeta className="grid gap-4">
        <h2 className="titular text-3xl">Contacto</h2>
        <p className="text-sm text-noche/75">
          Solo se muestra en las publicaciones donde marques «Mostrar mi contacto».
        </p>
        {campo('correo', 'Correo de contacto (opcional)', { tipo: 'email' })}
        {campo('whatsapp', 'WhatsApp (opcional)', { tipo: 'tel', ayuda: 'Ej.: +593 99 123 4567' })}
      </Tarjeta>
      {accion.error && <Aviso>{accion.error}</Aviso>}
      {accion.exito && <Aviso tipo="exito">{accion.exito}</Aviso>}
      <Boton type="submit" disabled={accion.ocupado} className="justify-self-start">
        Guardar perfil
      </Boton>
    </form>
  )
}

function Bloque({ t, vacio, children, n }: { t: string; vacio: string; n: number; children: ReactNode }) {
  return (
    <Tarjeta>
      <h3 className="titular mb-2 text-2xl">{t} ({n})</h3>
      {n === 0 ? <p className="text-sm text-noche/70">{vacio}</p> : <ul className="grid gap-2 text-sm">{children}</ul>}
    </Tarjeta>
  )
}

/** R11.4: mis publicaciones, solicitudes e inscripciones. */
function MiActividad({ usuario }: { usuario: Usuario }) {
  const { datos } = useCatalogo()
  const { datos: extra } = useConsulta(
    async (r) => ({ solicitudes: await r.listarSolicitudes(), inscripciones: await r.listarInscripciones() }),
    [],
  )
  if (!datos || !extra) return <Cargando />

  const titulo = (id: string) => datos.publicaciones.find((p) => p.id === id)?.titulo ?? 'Publicación'
  const nombre = (id: string) => datos.usuarios.find((u) => u.id === id)?.nombre ?? 'Usuario'
  const mias = datos.publicaciones.filter((p) => p.autorId === usuario.id)
  const misProyectos = new Set(mias.filter((p) => p.tipo === 'proyecto').map((p) => p.id))
  const enviadas = extra.solicitudes.filter((s) => s.usuarioId === usuario.id)
  const recibidas = extra.solicitudes.filter((s) => misProyectos.has(s.proyectoId) && s.estado === 'pendiente')
  const inscripciones = extra.inscripciones.filter((i) => i.usuarioId === usuario.id)

  const enlace = (id: string, texto: string) => (
    <Link to={`/publicacion/${id}`} className="text-paramo underline">{texto}</Link>
  )

  return (
    <section aria-labelledby="mi-actividad" className="grid gap-3">
      <h2 id="mi-actividad" className="titular text-4xl">Mi actividad</h2>
      {usuario.advertencias > 0 && (
        <Aviso>Tienes {usuario.advertencias} advertencia(s) de moderación. Revisa las normas comunitarias.</Aviso>
      )}
      <Bloque t="Solicitudes recibidas pendientes" n={recibidas.length} vacio="No tienes solicitudes por revisar.">
        {recibidas.map((s) => (
          <li key={s.id}>{nombre(s.usuarioId)} quiere colaborar en {enlace(s.proyectoId, titulo(s.proyectoId))}</li>
        ))}
      </Bloque>
      <Bloque t="Mis publicaciones" n={mias.length} vacio="Aún no has publicado nada.">
        {mias.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-2">
            <Chip>{ETIQUETA_TIPO[p.tipo]}</Chip>
            {enlace(p.id, p.titulo)}
            {p.estado === 'retirada' && <span className="text-xs text-alerta">Retirada por moderación</span>}
          </li>
        ))}
      </Bloque>
      <Bloque t="Solicitudes enviadas" n={enviadas.length} vacio="No has solicitado colaborar en proyectos.">
        {enviadas.map((s) => (
          <li key={s.id}>
            {enlace(s.proyectoId, titulo(s.proyectoId))}: <strong>{ETIQUETA_ESTADO_SOLICITUD[s.estado]}</strong>
          </li>
        ))}
      </Bloque>
      <Bloque t="Mis inscripciones" n={inscripciones.length} vacio="No estás inscrito en eventos.">
        {inscripciones.map((i) => {
          const ev = datos.publicaciones.find((p) => p.id === i.eventoId)
          return (
            <li key={i.id}>
              {enlace(i.eventoId, titulo(i.eventoId))}
              {ev?.tipo === 'evento' && <span className="text-noche/70">, {fechaHora(ev.fechaHora)}</span>}
            </li>
          )
        })}
      </Bloque>
    </section>
  )
}

export function MiPerfil() {
  const usuario = useUsuario()
  const { repo } = useDatos()
  const accion = useAccion()
  return (
    <div className="grid gap-6">
      <Titulo
        accion={
          <Link to={`/perfil/${usuario.id}`} className="text-sm text-paramo underline">
            Ver mi perfil público
          </Link>
        }
      >
        Mi perfil
      </Titulo>
      <FormularioPerfil key={usuario.id} usuario={usuario} />
      <MiActividad usuario={usuario} />
      <Tarjeta>
        <h2 className="titular mb-2 text-2xl">Demostración</h2>
        <p className="mb-3 text-sm text-noche/75">Restaura los datos de ejemplo del prototipo.</p>
        {accion.exito && <div className="mb-3"><Aviso tipo="exito">{accion.exito}</Aviso></div>}
        <Boton
          variante="secundario"
          onClick={() => {
            if (window.confirm('¿Restaurar los datos de ejemplo? Se perderán los cambios de la demo.'))
              void accion.ejecutar(() => repo.reiniciar(), 'Datos de ejemplo restaurados.')
          }}
        >
          Reiniciar demo
        </Boton>
      </Tarjeta>
    </div>
  )
}
