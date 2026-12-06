---
tipo: diseno
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [diseno, ux, pantallas, prototipo]
---
# Pantallas del Prototipo

> [!summary] TL;DR
> Navegación inferior en el móvil y lateral en el escritorio. Cada tipo de publicación tiene color e insignia propios: producto ámbar, servicio celeste, proyecto violeta y evento verde.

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

## Capturas (2026-12-05)
Feed en el móvil:
![[prototipo-feed-movil.png|300]]

Feed en el escritorio:
![[prototipo-feed-escritorio.png]]

Evento visto por su organizador (lista de inscritos):
![[prototipo-evento-organizador.png]]

Cola de moderación:
![[prototipo-moderacion.png]]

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
