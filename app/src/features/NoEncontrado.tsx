import { Link } from 'react-router'
import { Titulo } from '../components/ui'

export function NoEncontrado() {
  return (
    <div>
      <Titulo>No encontrado</Titulo>
      <p className="text-slate-600">La página que buscas no existe.</p>
      <Link to="/" className="mt-4 inline-block text-emerald-800 underline">
        Volver al inicio
      </Link>
    </div>
  )
}
