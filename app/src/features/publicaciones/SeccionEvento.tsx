import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { celebrar } from '../../components/celebrar'
import { useDatos } from '../../app/contextos'
import { useAccion, useConsulta } from '../../app/hooks'
import { Aviso, Boton, Tarjeta } from '../../components/ui'
import { estaInscrito, eventoPasado, validarInscripcion, vistaInscritos } from '../../domain/reglas'
import type { Evento, Usuario } from '../../domain/tipos'

/** R7, RN-05, RN-06: inscripción con cupo y lista solo para el organizador. */
export function SeccionEvento({ p, usuario, usuarios }: { p: Evento; usuario: Usuario; usuarios: Usuario[] }) {
  const { repo } = useDatos()
  const accion = useAccion()
  const { datos: inscripciones } = useConsulta((r) => r.listarInscripciones(), [])
  if (!inscripciones) return null

  const ahora = new Date()
  const { total, lista } = vistaInscritos(p, usuario, inscripciones)
  const inscrito = estaInscrito(p.id, usuario.id, inscripciones)
  const puede = validarInscripcion(p, usuario, inscripciones, ahora)
  const pasado = eventoPasado(p, ahora)

  return (
    <Tarjeta>
      <h2 className="mb-2 titular text-3xl">Inscripciones</h2>
      <p className="mb-3 text-sm text-noche/85">
        <strong>{total}</strong> {total === 1 ? 'persona inscrita' : 'personas inscritas'}
        {p.cupo !== null && <> de {p.cupo} cupos</>}
        {pasado && '. El evento ya terminó'}
      </p>
      {accion.error && <div className="mb-3"><Aviso>{accion.error}</Aviso></div>}
      {accion.exito && <div className="mb-3"><Aviso tipo="exito">{accion.exito}</Aviso></div>}

      {lista ? (
        <div>
          <h3 className="titular mb-2 text-2xl">Lista de inscritos (solo la ves tú como organizador)</h3>
          {lista.length === 0 ? (
            <p className="text-sm text-noche/70">Todavía no hay inscritos.</p>
          ) : (
            <ol className="list-decimal pl-5 text-sm">
              {lista.map((i) => (
                <li key={i.id}>
                  <Link to={`/perfil/${i.usuarioId}`} className="text-paramo underline">
                    {usuarios.find((u) => u.id === i.usuarioId)?.nombre ?? 'Usuario'}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      ) : inscrito ? (
        <div className="flex flex-wrap items-center gap-4">
          <motion.span
            key={accion.exito ?? 'inscrito'}
            initial={accion.exito ? { scale: 1.8, rotate: -18, opacity: 0 } : false}
            animate={{ scale: 1, rotate: -6, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16 }}
            className="titular inline-flex items-center gap-1.5 rounded-xl border-[3px] border-paramo px-3 py-1 text-2xl text-paramo"
          >
            <Check aria-hidden="true" size={22} strokeWidth={3} />
            Estás inscrito
          </motion.span>
          {!pasado && (
            <Boton
              variante="secundario"
              disabled={accion.ocupado}
              onClick={() => accion.ejecutar(() => repo.cancelarInscripcion(p.id, usuario.id), 'Inscripción cancelada.')}
            >
              Cancelar inscripción
            </Boton>
          )}
        </div>
      ) : puede.ok ? (
        <Boton
          disabled={accion.ocupado}
          onClick={async () => (await accion.ejecutar(() => repo.inscribir(p.id, usuario.id), 'Inscripción confirmada.')) && celebrar()}
        >
          Inscribirme
        </Boton>
      ) : (
        <Aviso tipo="info">{puede.error}</Aviso>
      )}
    </Tarjeta>
  )
}
