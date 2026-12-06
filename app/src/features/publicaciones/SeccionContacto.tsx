import { useState } from 'react'
import { Aviso, Boton, Tarjeta } from '../../components/ui'
import { puedeVerContacto } from '../../domain/reglas'
import type { Producto, Servicio, Usuario } from '../../domain/tipos'

/** R5.2-R5.4, RN-03, RNF-02: contacto solo si el publicador lo autorizó. */
export function SeccionContacto({ p, autor, usuario }: { p: Producto | Servicio; autor: Usuario; usuario: Usuario }) {
  const [visible, setVisible] = useState(false)
  const rol = p.tipo === 'producto' ? 'vendedor' : 'proveedor'
  const permitido = puedeVerContacto(p, usuario)
  const { correo, whatsapp } = autor.contacto

  return (
    <Tarjeta>
      <h2 className="mb-2 text-lg font-semibold">Contacto</h2>
      {!visible ? (
        <Boton onClick={() => setVisible(true)}>Contactar al {rol}</Boton>
      ) : !permitido ? (
        <Aviso tipo="info">
          El {rol} no ha hecho público su contacto. Puedes dejarle un comentario.
        </Aviso>
      ) : !correo && !whatsapp ? (
        <Aviso tipo="info">El {rol} no tiene datos de contacto registrados.</Aviso>
      ) : (
        <ul className="grid gap-1 text-sm">
          {correo && (
            <li>
              Correo:{' '}
              <a className="text-emerald-800 underline" href={`mailto:${correo}?subject=${encodeURIComponent(p.titulo)}`}>
                {correo}
              </a>
            </li>
          )}
          {whatsapp && (
            <li>
              WhatsApp:{' '}
              <a
                className="text-emerald-800 underline"
                href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {whatsapp}
              </a>
            </li>
          )}
        </ul>
      )}
    </Tarjeta>
  )
}
