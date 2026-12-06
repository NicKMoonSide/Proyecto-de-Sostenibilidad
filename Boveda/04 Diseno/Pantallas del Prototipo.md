---
tipo: diseno
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [diseno, ux, pantallas, prototipo]
---
# Pantallas del Prototipo

> [!summary] TL;DR
> Identidad «La Minga» ([[Direccion Visual - La Minga]]): navegación inferior en el móvil y lateral en el escritorio, faja tejida y una forma distinta por tipo de publicación.

## Mapa de navegación
```mermaid
flowchart LR
    E[Entrar] --> F[Inicio / Feed]
    F --> D[Detalle]
    X[Explorar] --> D
    EV[Eventos] --> D
    C[Crear] --> D
    CM[Comunidades] --> F
    P[Perfil + Mi actividad] --> D
    D --> M[Moderación<br/>solo moderador]
```

## Capturas (rediseño, 2026-12-05)
Feed en el móvil:
![[minga-feed-movil.png|300]]

Feed en el escritorio:
![[minga-feed-escritorio.png]]

Detalle de evento con el sello de inscripción:
![[minga-evento.png|300]]

Agenda de eventos:
![[minga-eventos.png]]

Entrar:
![[minga-entrar-movil.png|300]]

## Rutas
| Ruta | Pantalla |
|---|---|
| `/entrar` | Selector de usuario demo |
| `/` | Feed (Todo / General / ESPOCH) |
| `/explorar` | Búsqueda y filtros |
| `/crear` | Formulario en dos pasos |
| `/eventos` | Próximos y pasados |
| `/comunidades` | Unirse / salir |
| `/perfil` · `/perfil/:id` | Mi perfil y actividad · perfil público |
| `/publicacion/:id` | Detalle y acciones |
| `/moderacion` | Denuncias e historial |

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
| 2026-12-05 | Capturas del rediseño «La Minga» (Kiro) |
