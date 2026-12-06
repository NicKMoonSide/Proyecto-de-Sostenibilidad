---
tipo: indice-specs
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [requisitos, specs, kiro]
---
# Índice de Specs

> [!summary] TL;DR
> Las specs viven en `.kiro/specs/<nombre>/` (las lee Kiro). Esta nota es el índice y refleja su estado. Cada spec tiene tres archivos: `requirements.md`, `design.md`, `tasks.md`.

Ruta: `C:\Users\Reset\Documents\Proyecto Sostenibilidad\.kiro\specs`

## Flujo de una spec
```mermaid
flowchart LR
    I[Idea] --> R[requirements.md<br/>historias + criterios EARS]
    R --> D[design.md<br/>arquitectura, datos, errores, pruebas]
    D --> T[tasks.md<br/>tareas trazables a requisitos]
    T --> C[Implementación en app/]
    C --> V{¿Cumple criterios?}
    V -- No --> C
    V -- Sí --> H[Spec cerrada]
```

## Specs
| Spec | Estado | Requisitos | Diseño | Tareas |
|---|---|---|---|---|
| _ninguna todavía_ | | | | |

## Formato de requisito (EARS)
`CUANDO <evento> ENTONCES el sistema DEBERÁ <respuesta>`

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
