import { Link } from 'react-router'
import { Titulo } from '../components/ui'

export function NoEncontrado() {
  return (
    <div>
      <Titulo>No encontrado</Titulo>
      <p className="text-noche/75">La página que buscas no existe.</p>
      <Link to="/" className="mt-4 inline-block text-paramo underline">
        Volver al inicio
      </Link>
    </div>
  )
}
