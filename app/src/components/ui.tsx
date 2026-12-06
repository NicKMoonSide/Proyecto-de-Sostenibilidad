import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { CalendarDays, CircleAlert, CircleCheck, Handshake, Info, ShoppingBag, Wrench, type LucideIcon } from 'lucide-react'
import { ETIQUETA_TIPO } from '../domain/etiquetas'
import type { TipoPublicacion } from '../domain/tipos'

const ICONO_TIPO: Record<TipoPublicacion, LucideIcon> = {
  producto: ShoppingBag,
  servicio: Wrench,
  proyecto: Handshake,
  evento: CalendarDays,
}

const ESTILO_TIPO: Record<TipoPublicacion, string> = {
  producto: 'bg-papel text-noche',
  servicio: 'bg-brote text-carbon',
  proyecto: 'bg-lila text-noche',
  evento: 'bg-amaranto text-white',
}

/** R3.2: insignia con texto, icono y color distintos por tipo. */
export function InsigniaTipo({ tipo }: { tipo: TipoPublicacion }) {
  const Icono = ICONO_TIPO[tipo]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-noche px-2.5 py-0.5 text-sm font-bold ${ESTILO_TIPO[tipo]}`}
    >
      <Icono aria-hidden="true" size={15} strokeWidth={2.5} />
      {ETIQUETA_TIPO[tipo]}
    </span>
  )
}

export function Chip({ children, icono: Icono, claro }: { children: ReactNode; icono?: LucideIcon; claro?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-medium text-noche ${claro ? 'bg-papel' : 'bg-lila'}`}>
      {Icono && <Icono aria-hidden="true" size={14} strokeWidth={2.25} />}
      {children}
    </span>
  )
}

export function Aviso({ tipo = 'error', children }: { tipo?: 'error' | 'exito' | 'info'; children: ReactNode }) {
  const estilos = {
    error: 'border-alerta bg-papel text-alerta',
    exito: 'border-noche bg-brote text-carbon',
    info: 'border-noche bg-lila text-noche',
  }
  const Icono = { error: CircleAlert, exito: CircleCheck, info: Info }[tipo]
  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2 rounded-2xl border-2 px-3 py-2.5 text-[15px] font-medium ${estilos[tipo]}`}
    >
      <Icono aria-hidden="true" size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

export function EstadoVacio({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-[28px] border-2 border-dashed border-noche bg-lila/60 p-8 text-center text-lg font-medium text-noche">
      {children}
    </p>
  )
}

export function Cargando() {
  return (
    <p role="status" className="p-6 text-center font-medium text-noche/70">
      Cargando…
    </p>
  )
}

export function Titulo({ children, accion, bajada }: { children: ReactNode; accion?: ReactNode; bajada?: ReactNode }) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="titular text-5xl text-noche sm:text-6xl">{children}</h1>
        {accion}
      </div>
      {bajada && <p className="mt-2 max-w-prose text-lg text-noche/75">{bajada}</p>}
    </div>
  )
}

export function Tarjeta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl border-2 border-noche bg-papel p-5 ${className}`}>{children}</section>
}

const BOTON = {
  primario: 'bg-amaranto text-white hover:bg-brote hover:text-carbon',
  secundario: 'bg-papel text-noche hover:bg-lila',
  verde: 'bg-brote text-carbon hover:bg-amaranto hover:text-white',
  peligro: 'bg-alerta text-papel hover:bg-noche hover:text-papel',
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
      className={`pulsable inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-noche px-4 py-2 text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-50 ${BOTON[variante]} ${className}`}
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
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-bold text-noche">
        {etiqueta}
      </label>
      {children({
        id,
        'aria-invalid': !!error,
        'aria-describedby': desc,
        className: `rounded-xl border-2 bg-papel px-3 py-2.5 text-base text-noche placeholder:text-noche/50 ${
          error ? 'border-alerta' : 'border-noche'
        }`,
      })}
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-sm text-noche/70">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-alerta">
          {error}
        </p>
      )}
    </div>
  )
}
