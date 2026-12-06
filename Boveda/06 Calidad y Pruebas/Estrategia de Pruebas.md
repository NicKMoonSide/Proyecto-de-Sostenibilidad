---
tipo: calidad
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
herramientas: [Vitest, Testing Library, jsdom, ESLint]
tags: [pruebas, calidad, tdd]
---
# Estrategia de Pruebas

> [!summary] TL;DR
> 61 pruebas automáticas (Vitest) en cinco archivos: reglas de negocio con TDD, repositorio y flujos de pantalla. Todas pasan junto con lint y build (2026-12-05).

```mermaid
flowchart TB
    M[Manual: guion de demo en móvil y escritorio] --> C
    C[Componentes: 12 pruebas<br/>App.test.tsx] --> R
    R[Repositorio: 11 pruebas<br/>localStorageRepo.test.ts] --> D
    D[Dominio: 38 pruebas<br/>reglas, búsqueda, validación]
```

## Cobertura por requisito
| Archivo | Qué prueba | Requisitos |
|---|---|---|
| `domain/reglas.test.ts` | Contacto, solicitudes, decisiones, cupo, doble inscripción, evento pasado, vista de inscritos, denuncias, publicar en comunidad | R5, R6, R7, R9.8, R12.2 |
| `domain/busqueda.test.ts` | Orden del feed, filtro por espacio, búsqueda sin tildes, filtros combinados, agenda | R3, R10 |
| `domain/validacion.test.ts` | Campos por tipo, modalidad/ubicación/enlace, cupo, comentario, perfil y correo ESPOCH | R8, R9, R11 |
| `data/localStorageRepo.test.ts` | Semilla, persistencia, datos dañados, reinicio, reglas aplicadas en el repositorio, moderación | R12, R13, RNF-01 |
| `app/App.test.tsx` | Sesión simulada, navegación, menú de moderación, 404, filtro del feed, permisos en el detalle, retiro del feed, crear con errores accesibles | R1, R2, R3, R5-R7, R9, R12 |

## Cómo ejecutar
```powershell
cd "C:\Users\Reset\Documents\Proyecto Sostenibilidad\app"
npm.cmd run test
npm.cmd run lint
npm.cmd run build
```

## Decisiones
- Las reglas reciben `ahora` como parámetro para que las pruebas no dependan del reloj.
- Las pruebas de componentes usan el repositorio real sobre el `localStorage` de jsdom, que se limpia tras cada prueba.

## Pendiente (días 2 a 14)
- [ ] Pruebas end-to-end en navegador real (Playwright) del guion de la demo.
- [ ] Auditoría de accesibilidad (axe / Lighthouse) para fijar el objetivo WCAG.
- [ ] Pruebas de políticas RLS al conectar Supabase.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
