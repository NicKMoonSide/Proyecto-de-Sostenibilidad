import { Route, Routes } from 'react-router'
import { Comunidades } from '../features/comunidades/Comunidades'
import { Entrar } from '../features/entrar/Entrar'
import { Eventos } from '../features/eventos/Eventos'
import { Explorar } from '../features/explorar/Explorar'
import { Feed } from '../features/feed/Feed'
import { Moderacion } from '../features/moderacion/Moderacion'
import { NoEncontrado } from '../features/NoEncontrado'
import { MiPerfil } from '../features/perfil/MiPerfil'
import { PerfilPublico } from '../features/perfil/PerfilPublico'
import { Crear } from '../features/publicaciones/Crear'
import { Detalle } from '../features/publicaciones/Detalle'
import { RequiereSesion } from './Layout'

export function RutasApp() {
  return (
    <Routes>
      <Route path="/entrar" element={<Entrar />} />
      <Route element={<RequiereSesion />}>
        <Route index element={<Feed />} />
        <Route path="explorar" element={<Explorar />} />
        <Route path="crear" element={<Crear />} />
        <Route path="eventos" element={<Eventos />} />
        <Route path="comunidades" element={<Comunidades />} />
        <Route path="perfil" element={<MiPerfil />} />
        <Route path="perfil/:id" element={<PerfilPublico />} />
        <Route path="publicacion/:id" element={<Detalle />} />
        <Route path="moderacion" element={<Moderacion />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
