import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { CLAVE_SESION } from './contextos'
import { Proveedores } from './Proveedores'
import { RutasApp } from './Rutas'

function montar(ruta = '/', usuarioId?: string) {
  if (usuarioId) localStorage.setItem(CLAVE_SESION, usuarioId)
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Proveedores>
        <RutasApp />
      </Proveedores>
    </MemoryRouter>,
  )
}

const nav = () => screen.getByRole('navigation', { name: 'Principal' })

describe('sesión simulada (R1)', () => {
  it('sin sesión redirige a Entrar y al elegir usuario muestra el feed', async () => {
    montar('/eventos')
    expect(await screen.findByRole('heading', { name: 'OKa!' })).toBeInTheDocument()
    await userEvent.click(await screen.findByRole('button', { name: /Ana Paredes/ }))
    expect(await screen.findByRole('heading', { name: 'Inicio' })).toBeInTheDocument()
    expect(screen.getByLabelText('Usuario actual')).toHaveTextContent('Ana Paredes')
    expect(screen.getByText('Sesión simulada')).toBeInTheDocument()
  })

  it('cerrar sesión vuelve a Entrar', async () => {
    montar('/', 'u-ana')
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByText('Entrar como…')).toBeInTheDocument()
    expect(localStorage.getItem(CLAVE_SESION)).toBeNull()
  })
})

describe('navegación (R2)', () => {
  it('cada sección carga su página', async () => {
    montar('/', 'u-ana')
    await screen.findByRole('heading', { name: 'Inicio' })
    for (const [enlace, titulo] of [
      ['Explorar', 'Explorar'],
      ['Crear', 'Crear publicación'],
      ['Eventos', 'Eventos'],
      ['Comunidades', 'Comunidades'],
      ['Perfil', 'Mi perfil'],
      ['Inicio', 'Inicio'],
    ]) {
      await userEvent.click(within(nav()).getByRole('link', { name: enlace }))
      expect(await screen.findByRole('heading', { level: 1, name: titulo })).toBeInTheDocument()
    }
  })

  it('Moderación solo aparece para el moderador (R2.3)', async () => {
    montar('/', 'u-ana')
    await screen.findByRole('heading', { name: 'Inicio' })
    expect(within(nav()).queryByRole('link', { name: 'Moderación' })).toBeNull()
  })

  it('ruta inexistente muestra No encontrado (R2.5)', async () => {
    montar('/no-existe', 'u-ana')
    expect(await screen.findByRole('heading', { name: 'No encontrado' })).toBeInTheDocument()
  })
})

describe('feed (R3)', () => {
  it('filtra por espacio y muestra la insignia de tipo', async () => {
    montar('/', 'u-ana')
    expect(await screen.findByRole('article', { name: 'Huerto urbano comunitario' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'ESPOCH' }))
    expect(screen.queryByRole('article', { name: 'Huerto urbano comunitario' })).toBeNull()
    const taller = screen.getByRole('article', { name: 'Taller de Python para análisis de datos' })
    expect(within(taller).getByText('Evento')).toBeInTheDocument()
  })
})

describe('permisos en el detalle (R5-R7)', () => {
  it('el organizador ve la lista de inscritos; otro usuario solo el número', async () => {
    const { unmount } = montar('/publicacion/e-python', 'u-carlos')
    expect(await screen.findByText(/Lista de inscritos/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ana Paredes' })).toBeInTheDocument()
    unmount()
    montar('/publicacion/e-python', 'u-marco')
    expect(await screen.findByText(/personas inscritas/)).toBeInTheDocument()
    expect(screen.queryByText(/Lista de inscritos/)).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Inscribirme' }))
    expect(await screen.findByText('Inscripción confirmada.')).toBeInTheDocument()
  })

  it('el contacto oculto no se muestra (RN-03)', async () => {
    montar('/publicacion/p-mermelada', 'u-ana')
    await userEvent.click(await screen.findByRole('button', { name: 'Contactar al vendedor' }))
    expect(screen.getByText(/no ha hecho público su contacto/)).toBeInTheDocument()
    expect(screen.queryByText('lucia.andrade@ejemplo.com')).toBeNull()
  })

  it('el responsable acepta una solicitud', async () => {
    montar('/publicacion/py-reciclaje', 'u-carlos')
    await userEvent.click(await screen.findByRole('button', { name: 'Aceptar' }))
    expect(await screen.findByText('Solicitud aceptada.')).toBeInTheDocument()
    expect(screen.getByText(/1 aceptados de 3/)).toBeInTheDocument()
  })
})

describe('moderación (R12)', () => {
  it('un usuario sin rol no accede a la cola', async () => {
    montar('/moderacion', 'u-ana')
    expect(await screen.findByText('Acceso restringido a moderadores.')).toBeInTheDocument()
  })

  it('retirar contenido lo saca del feed', async () => {
    const { unmount } = montar('/moderacion', 'u-marco')
    await userEvent.click(await screen.findByRole('button', { name: 'Retirar contenido' }))
    expect(await screen.findByText('Contenido retirado')).toBeInTheDocument()
    unmount()
    montar('/', 'u-ana')
    await screen.findByRole('article', { name: 'Huerto urbano comunitario' })
    expect(screen.queryByRole('article', { name: /Gana 500 USD/ })).toBeNull()
  })
})

describe('crear publicación (R9)', () => {
  it('muestra errores accesibles y publica un producto válido', async () => {
    montar('/crear', 'u-ana')
    await userEvent.click(await screen.findByRole('button', { name: /Producto/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar' }))
    const titulo = screen.getByLabelText('Título')
    expect(titulo).toHaveAttribute('aria-invalid', 'true')
    expect(titulo).toHaveAccessibleDescription(/entre 3 y 100/)

    await userEvent.type(titulo, 'Mochila de laptop')
    await userEvent.type(screen.getByLabelText('Descripción'), 'Mochila resistente, poco uso.')
    await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'Tecnología')
    await userEvent.click(screen.getByRole('button', { name: 'Publicar' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Mochila de laptop' })).toBeInTheDocument()
    expect(screen.getByText('Consultar precio')).toBeInTheDocument()
  })
})

describe('identidad OKa!', () => {
  it('cada coma convierte el texto en un cuadro y se puede quitar', async () => {
    montar('/perfil', 'u-lucia')
    const campo = await screen.findByLabelText('Intereses (opcional)')
    const lista = () => within(screen.getAllByRole('list', { name: 'Elementos agregados' })[1])
    expect(lista().getByText('Huertos urbanos')).toBeInTheDocument()
    await userEvent.type(campo, 'Reciclaje, Música,')
    expect(lista().getByText('Reciclaje')).toBeInTheDocument()
    expect(lista().getByText('Música')).toBeInTheDocument()
    expect(campo).toHaveValue('')
    await userEvent.click(screen.getByRole('button', { name: 'Quitar Reciclaje' }))
    expect(lista().queryByText('Reciclaje')).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Guardar perfil' }))
    expect(await screen.findByText('Perfil guardado.')).toBeInTheDocument()
    expect(lista().getByText('Música')).toBeInTheDocument()
  })

  it('el modo oscuro se activa y se recuerda', async () => {
    montar('/', 'u-ana')
    await userEvent.click(await screen.findByRole('button', { name: 'Cambiar a modo oscuro' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('oka:tema')).toBe('oscuro')
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar a modo claro' }))
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
