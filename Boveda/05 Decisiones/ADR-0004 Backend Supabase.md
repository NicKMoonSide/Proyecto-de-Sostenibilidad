---
tipo: adr
estado: propuesta
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, backend, supabase]
---
# ADR-0004: Backend con Supabase (días 2 a 14)

> [!summary] TL;DR
> **Propuesta.** Supabase como backend gestionado: Postgres, autenticación con correo y Google, y permisos por fila (RLS) para cumplir la autorización en servidor. No se usa en el prototipo de mañana.

## Contexto
RF-08 pide correo/contraseña y Google. RNF-01 pide autorización en servidor. El modelo (comunidades, roles, solicitudes, inscripciones) es relacional.

## Comparativa
| Opción | Idoneidad | Licencia | Popularidad | Historia | Seguridad |
|---|---|---|---|---|---|
| **Supabase** | Postgres relacional, RLS, auth Google | Apache 2.0; plan gratuito | ~90k⭐ | 2020, alternativa abierta a Firebase | SOC 2; el proyecto gratis se **pausa tras 7 días sin actividad** |
| Firebase | Auth y base en tiempo real | Propietario; plan Spark | Muy usado | Google 2014 | Fiable; NoSQL encaja peor con relaciones |
| Backend propio | Control total | Libre | — | — | Todo a cargo del equipo; no cabe en 14 días |

## Decisión
Pendiente de confirmar al abrir la spec `backend-supabase`. El prototipo se diseña con una interfaz `Repositorio` para que `SupabaseRepo` sustituya a `LocalStorageRepo` sin tocar pantallas.

```mermaid
flowchart LR
    UI[Pantallas] --> R{{Repositorio}}
    R --> L[LocalStorageRepo: prototipo]
    R -.-> S[SupabaseRepo: días 2-14]
    S --> PG[(Postgres + RLS)]
```

## Consecuencias
- Claves de Supabase en `app/.env.local` (ignorado por git), nunca en el repositorio.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación como propuesta (Kiro) |
