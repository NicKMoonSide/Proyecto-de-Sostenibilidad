import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Proveedores } from './app/Proveedores'
import { RutasApp } from './app/Rutas'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Proveedores>
        <RutasApp />
      </Proveedores>
    </BrowserRouter>
  </StrictMode>,
)
