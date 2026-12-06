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
| `prototipo-mvp` | Implementada (falta desplegar) | ✅ R1-R14 | ✅ | 10/10 |

Origen de los requisitos: [[Especificacion Original]] · Alcance: [[Vision del Proyecto]].

### Próximas specs (días 2 a 14)
| Spec | Contenido |
|---|---|
| `backend-supabase` | Auth real (correo y Google), Postgres, RLS |
| `mensajeria-contacto` | Contacto acotado y mensajes vinculados a publicaciones |
| `notificaciones-correo` | Notificaciones internas y por correo |
| `privacidad-moderacion` | LOPDP, retención, apelaciones, antispam |
| `pruebas-e2e` | Flujos críticos end-to-end y piloto ESPOCH |

## Formato de requisito (EARS)
`CUANDO <evento> ENTONCES el sistema DEBERÁ <respuesta>`

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
