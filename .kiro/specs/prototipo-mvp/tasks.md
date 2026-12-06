# Tareas: Prototipo MVP de la Plataforma Comunitaria

- [x] 1. Documentar decisiones, estructura y crear esta spec
  - Visión, especificación original, ADR-0002 a ADR-0007, estructura del repositorio, matriz de permisos, steering.
  - _Requisitos: todos (trazabilidad)_

- [x] 2. Base de la app y navegación
  - Vite 8 + React 19 + TypeScript 6 en `app/`; Tailwind 4, React Router 8, Vitest 5, Testing Library, ESLint 10, vite-plugin-pwa 2.
  - Layout adaptable (barra inferior en móvil, lateral en escritorio), rutas de todas las secciones, página No encontrado.
  - Test: `app/App.test.tsx` › navegación.
  - Stack documentado en `Sistema\01 Configuraciones\Plataforma Comunitaria - Stack y dependencias.md`.
  - _Requisitos: R2.1, R2.2, R2.4, R2.5_

- [x] 3. Dominio, datos semilla y repositorio
  - `domain/tipos.ts`, `data/repositorio.ts`, `data/localStorageRepo.ts`, `data/seed.ts`, reinicio de demo.
  - Contextos de sesión y datos (`app/contextos.ts`, `app/Proveedores.tsx`), pantalla Entrar.
  - Tests: `data/localStorageRepo.test.ts`.
  - _Requisitos: R1, R13_

- [x] 4. Feed con tipos diferenciados y comunidades
  - `features/feed/Feed.tsx`, `components/TarjetaPublicacion.tsx`, `features/comunidades/Comunidades.tsx`.
  - Tests: `domain/busqueda.test.ts` › feed; `App.test.tsx` › feed.
  - _Requisitos: R3, R4_

- [x] 5. Detalle y acciones por tipo (TDD en reglas)
  - `domain/reglas.ts` + `reglas.test.ts` (escritas antes de las pantallas).
  - `features/publicaciones/Detalle.tsx`, `SeccionContacto`, `SeccionProyecto`, `SeccionEvento`, `Comentarios`.
  - _Requisitos: R5, R6, R7, R8_

- [x] 6. Crear publicación
  - `features/publicaciones/Crear.tsx`, `domain/validacion.ts`, `domain/crear.ts`.
  - Tests: `validacion.test.ts`; `App.test.tsx` › crear publicación.
  - _Requisitos: R9_

- [x] 7. Explorar y vista Eventos
  - `features/explorar/Explorar.tsx`, `features/eventos/Eventos.tsx`.
  - _Requisitos: R10_

- [x] 8. Perfil y Mi actividad
  - `features/perfil/MiPerfil.tsx`, `PerfilPublico.tsx`.
  - _Requisitos: R11_

- [x] 9. Denuncias y moderación
  - `features/publicaciones/Denunciar.tsx`, `features/moderacion/Moderacion.tsx`.
  - Tests: repositorio › moderación; `App.test.tsx` › moderación.
  - _Requisitos: R12, R2.3_

- [x] 10. PWA, verificación y guía de publicación
  - Manifiesto, iconos 192/512, service worker (Workbox), `app/vercel.json`.
  - `npm run lint`, `npm run test` (61 pruebas) y `npm run build` sin errores; `vite preview` sirve las rutas internas.
  - Guía: `Boveda/07 Operaciones/Guia - Subir a GitHub y desplegar en Vercel.md` (el push y el despliegue los hace el responsable).
  - _Requisitos: R14_

## Pendiente de verificar a mano
- [ ] Instalar la PWA en un celular real (R14.1-R14.2).
- [ ] Recargar una ruta interna en la URL de Vercel (R14.3).
