const fmtFechaHora = new Intl.DateTimeFormat('es-EC', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const fmtFecha = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short', year: 'numeric' })
const fmtPrecio = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' })

export const fechaHora = (iso: string) => fmtFechaHora.format(new Date(iso))
export const fecha = (iso: string) => fmtFecha.format(new Date(iso))
export const precio = (n: number | null) => (n === null ? 'Consultar precio' : fmtPrecio.format(n))

export function haceCuanto(iso: string, ahora = new Date()): string {
  const min = Math.round((ahora.getTime() - new Date(iso).getTime()) / 60000)
  if (min < 1) return 'ahora'
  if (min < 60) return `hace ${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `hace ${h} h`
  const d = Math.round(h / 24)
  return d < 30 ? `hace ${d} d` : fecha(iso)
}
