---
tipo: arquitectura
estado: borrador
creado: 2026-12-05
actualizado: 2026-12-05
tags: [arquitectura, permisos, seguridad, rf-07]
---
# Matriz de Permisos (inicial)

> [!summary] TL;DR
> Quién puede hacer qué. «Dueño», «responsable» y «organizador» son roles **relativos a una publicación**, no roles globales. En el prototipo se aplican en `domain/permisos.ts`; con Supabase se replicarán en RLS (servidor).

| Acción | Visitante | Usuario | Dueño de la publicación | Responsable de proyecto | Organizador de evento | Moderador / Admin |
|---|---|---|---|---|---|---|
| Ver feed y detalle | Pendiente | ✅ | ✅ | ✅ | ✅ | ✅ |
| Crear publicación | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Editar / eliminar publicación | ❌ | ❌ | ✅ | ✅ | ✅ | Retirar |
| Comentar | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Ver contacto de producto/servicio | ❌ | Si el dueño lo autorizó | ✅ | — | — | ✅ |
| Solicitar colaborar en proyecto | ❌ | ✅ (no en el propio) | ❌ | ❌ | — | ✅ |
| Aceptar / rechazar solicitud | ❌ | ❌ | — | ✅ | — | ❌ |
| Cambiar estado del proyecto | ❌ | ❌ | — | ✅ | — | ❌ |
| Inscribirse a evento | ❌ | ✅ (si hay cupo) | — | — | ❌ (propio) | ✅ |
| Ver lista de inscritos | ❌ | ❌ (solo el número) | — | — | ✅ | ❌ |
| Denunciar | ❌ | ✅ | ❌ (propio) | — | — | ✅ |
| Ver cola de denuncias | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Retirar contenido / advertir | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Unirse / salir de comunidad | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |

Reglas relacionadas: RN-03, RN-04, RN-05, RN-06, RN-07, RN-08.

```mermaid
flowchart LR
    U[Usuario] -->|es dueño de| P[Publicación]
    P -->|si es Proyecto| R[Responsable]
    P -->|si es Evento| O[Organizador]
    U -->|rol global| M[Moderador]
```

## Pendiente
- [ ] Permisos por comunidad (administrador de comunidad, etapa futura).
- [ ] Qué ve el visitante sin sesión.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
