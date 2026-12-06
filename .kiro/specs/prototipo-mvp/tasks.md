# Tareas: Prototipo MVP de la Plataforma Comunitaria

- [x] 1. Documentar decisiones, estructura y crear esta spec
  - Visión, especificación original, ADR-0002 a ADR-0007, estructura del repositorio, matriz de permisos, steering.
  - _Requisitos: todos (trazabilidad)_

- [ ] 2. Base de la app y navegación
  - Scaffold Vite React-TS en `app/`; Tailwind v4, React Router, Vitest, Testing Library, ESLint, vite-plugin-pwa.
  - Layout adaptable (barra inferior móvil / lateral escritorio), rutas de todas las secciones, página No encontrado.
  - Test: la navegación se renderiza y cada ruta carga su página.
  - Documentar stack en Sistema.
  - _Requisitos: R2.1, R2.2, R2.4, R2.5_

- [ ] 3. Dominio, datos semilla y repositorio
  - `domain/tipos.ts`, interfaz `Repositorio`, `LocalStorageRepo`, `seed.ts`, reinicio de demo.
  - `SesionContext` y pantalla Entrar.
  - Tests: seed, persistencia, datos dañados, reinicio.
  - _Requisitos: R1, R13_

- [ ] 4. Feed con tipos diferenciados y comunidades
  - Tarjetas con insignia por tipo, pestañas Todo/General/ESPOCH, página Comunidades (unirse/salir).
  - Tests: filtro por espacio, orden, exclusión de retiradas.
  - _Requisitos: R3, R4_

- [ ] 5. Detalle y acciones por tipo (TDD en reglas)
  - Reglas puras: contacto, solicitud, decisión, estado de proyecto, inscripción, vista de inscritos.
  - Detalle de producto/servicio/proyecto/evento y comentarios.
  - _Requisitos: R5, R6, R7, R8_

- [ ] 6. Crear publicación
  - Formulario por pasos con validación por tipo y mensajes accesibles.
  - _Requisitos: R9_

- [ ] 7. Explorar y vista Eventos
  - Búsqueda sin tildes ni mayúsculas, filtros combinados; eventos próximos y pasados.
  - _Requisitos: R10_

- [ ] 8. Perfil y Mi actividad
  - Edición con opcionales, validación correo ESPOCH, perfil público sin contacto.
  - _Requisitos: R11_

- [ ] 9. Denuncias y moderación
  - Denunciar, cola de moderación, acciones, historial, advertencias.
  - _Requisitos: R12, R2.3_

- [ ] 10. PWA, verificación y guía de publicación
  - Manifiesto, iconos, service worker, `vercel.json`.
  - `npm run lint`, `npm run test`, `npm run build`.
  - Guía GitHub + Vercel para que el usuario practique (sin push ni despliegue automático).
  - _Requisitos: R14_
