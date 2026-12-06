import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { listaDesdeTexto } from '../domain/validacion'

const COLORES = [
  'bg-brote text-carbon',
  'bg-amaranto text-white',
  'bg-lila text-noche',
  'bg-papel text-noche',
]

/**
 * Campo de lista separada por comas: cada vez que escribes una coma (o Enter)
 * el texto se convierte en un cuadro, como en echaloalasuerte.com.
 * El valor sigue siendo texto «a, b, c» para no cambiar el dominio.
 */
export function EntradaEtiquetas({
  id,
  valor,
  onCambio,
  invalido,
  descripcion,
  placeholder = 'Escribe y separa con comas',
}: {
  id: string
  valor: string
  onCambio: (v: string) => void
  invalido?: boolean
  descripcion?: string
  placeholder?: string
}) {
  const [items, setItems] = useState(() => listaDesdeTexto(valor))
  const [borrador, setBorrador] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const emitir = (lista: string[], resto: string) => onCambio([...lista, resto.trim()].filter(Boolean).join(', '))

  const agregar = (texto: string) => {
    const nuevos = listaDesdeTexto(texto).filter((n) => !items.some((i) => i.toLowerCase() === n.toLowerCase()))
    const lista = [...items, ...nuevos]
    setItems(lista)
    return lista
  }

  const cambiarTexto = (t: string) => {
    if (t.includes(',')) {
      const partes = t.split(',')
      const resto = partes.pop() ?? ''
      const lista = agregar(partes.join(','))
      setBorrador(resto.trimStart())
      emitir(lista, resto)
    } else {
      setBorrador(t)
      emitir(items, t)
    }
  }

  const tecla = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && borrador.trim()) {
      e.preventDefault()
      const lista = agregar(borrador)
      setBorrador('')
      emitir(lista, '')
    } else if (e.key === 'Backspace' && !borrador && items.length > 0) {
      const lista = items.slice(0, -1)
      setItems(lista)
      emitir(lista, '')
    }
  }

  const pegar = (e: ClipboardEvent<HTMLInputElement>) => {
    const texto = e.clipboardData.getData('text')
    if (texto.includes(',')) {
      e.preventDefault()
      cambiarTexto(borrador + texto + (texto.trim().endsWith(',') ? '' : ','))
    }
  }

  const quitar = (i: number) => {
    const lista = items.filter((_, j) => j !== i)
    setItems(lista)
    emitir(lista, borrador)
    input.current?.focus()
  }

  return (
    <div
      onClick={() => input.current?.focus()}
      className={`flex min-h-12 flex-wrap items-center gap-2 rounded-xl border-2 bg-papel px-2 py-2 ${
        invalido ? 'border-alerta' : 'border-noche'
      } focus-within:border-amaranto`}
    >
      <ul aria-label="Elementos agregados" className="contents">
        <AnimatePresence initial={false}>
          {items.map((t, i) => (
            <motion.li
              key={t}
              layout
              initial={{ scale: 0.3, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: i % 2 ? 2 : -2, opacity: 1 }}
              exit={{ scale: 0.3, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 520, damping: 18 }}
              className={`inline-flex items-center gap-1 rounded-lg border-2 border-carbon py-1 pr-1 pl-3 font-bold shadow-[2px_2px_0_0_var(--color-carbon)] ${COLORES[i % COLORES.length]}`}
            >
              {t}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  quitar(i)
                }}
                aria-label={`Quitar ${t}`}
                className="grid size-6 place-items-center rounded-md hover:bg-carbon hover:text-brote"
              >
                <X aria-hidden="true" size={14} strokeWidth={3} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <input
        ref={input}
        id={id}
        value={borrador}
        onChange={(e) => cambiarTexto(e.target.value)}
        onKeyDown={tecla}
        onPaste={pegar}
        onBlur={() => {
          if (borrador.trim()) {
            const lista = agregar(borrador)
            setBorrador('')
            emitir(lista, '')
          }
        }}
        aria-invalid={invalido}
        aria-describedby={descripcion}
        placeholder={items.length ? '' : placeholder}
        className="min-w-32 flex-1 bg-transparent px-1 py-1 text-base text-noche outline-none placeholder:text-noche/50"
      />
    </div>
  )
}
