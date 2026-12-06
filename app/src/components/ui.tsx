import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ETIQUETA_TIPO } from '../domain/etiquetas'
import type { TipoPublicacion } from '../domain/tipos'

const ESTILO_TIPO: Record<TipoPublicacion, string> = {
  producto: 'bg-amber-100 text-amber-900 ring-amber-300',
  servicio: 'bg-sky-100 text-sky-900 ring-sky-300',
  proyecto: 'bg-violet-100 text-violet-900 ring-violet-300',
  evento: 'bg-emerald-100 text-emerald-900 ring-emerald-300',
}
const ICONO_TIPO: Record<TipoPublicacion, string> = {
  producto: '🛍️',
  servicio: '🛠️',
  proyecto: '🤝',
  evento: '📅',
}

/** R3.2: insignia con texto y color distintos por tipo. */
export function InsigniaTipo({ tipo }: { tipo: TipoPublicacion }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${ESTILO_TIPO[tipo]}`}
    >
      <span aria-hidden="true">{ICONO_TIPO[tipo]}</span>
      {ETIQUETA_TIPO[tipo]}
    </span>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
      {children}
    </span>
  )
}

export function Aviso({ tipo = 'error', children }: { tipo?: 'error' | 'exito' | 'info'; children: ReactNode }) {
  const estilos = {
    error: 'border-red-300 bg-red-50 text-red-800',
    exito: 'border-emerald-300 bg-emerald-50 text-emerald-800',
    info: 'border-sky-300 bg-sky-50 text-sky-800',
  }
  return (
    <div role={tipo === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-3 py-2 text-sm ${estilos[tipo]}`}>
      {children}
    </div>
  )
}

export function EstadoVacio({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
      {children}
    </p>
  )
}

export function Cargando() {
  return (
    <p role="status" className="p-6 text-center text-slate-500">
      Cargando…
    </p>
  )
}

export function Titulo({ children, accion }: { children: ReactNode; accion?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h1 className="text-2xl font-bold text-slate-900">{children}</h1>
      {accion}
    </div>
  )
}

export function Tarjeta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>{children}</section>
}

const BOTON = {
  primario: 'bg-emerald-700 text-white hover:bg-emerald-800',
  secundario: 'bg-white text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50',
  peligro: 'bg-red-600 text-white hover:bg-red-700',
}

export function Boton({
  variante = 'primario',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: keyof typeof BOTON }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-1 rounded-lg px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${BOTON[variante]} ${className}`}
    />
  )
}

/** Campo con etiqueta y error asociado por aria-describedby (R2.4, R9.7). */
export function Campo({
  id,
  etiqueta,
  error,
  ayuda,
  children,
}: {
  id: string
  etiqueta: string
  error?: string
  ayuda?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string; className: string }) => ReactNode
}) {
  const desc = [error ? `${id}-error` : '', ayuda ? `${id}-ayuda` : ''].filter(Boolean).join(' ') || undefined
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {etiqueta}
      </label>
      {children({
        id,
        'aria-invalid': !!error,
        'aria-describedby': desc,
        className: `rounded-lg border px-3 py-2 text-sm ${error ? 'border-red-500' : 'border-slate-300'} bg-white`,
      })}
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-xs text-slate-500">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
