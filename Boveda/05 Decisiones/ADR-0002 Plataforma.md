---
tipo: adr
estado: propuesta
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, plataforma]
---
# ADR-0002: Plataforma (web, PWA o móvil)

> [!summary] TL;DR
> **Pendiente.** Se quiere probar una app móvil, pero no está decidido. Depende de los requisitos (cámara, GPS, offline, notificaciones). Falta la investigación comparativa.

## Contexto
Aún no hay requisitos. Elegir sin ellos es prematuro.

## Opciones preliminares
```mermaid
flowchart TD
    Q{¿Necesita hardware<br/>cámara, GPS, push?} -- No --> W[Web responsive / PWA]
    Q -- Sí --> M{¿Una base de código<br/>para iOS y Android?}
    M -- Sí --> X[Multiplataforma<br/>Flutter / React Native / Expo]
    M -- No --> N[Nativo Kotlin / Swift]
```

| Opción | Ideal si | Coste de entrada |
|---|---|---|
| Web / PWA | Quieres alcance rápido y despliegue simple | Bajo |
| Multiplataforma (Expo, Flutter) | Quieres app móvil con una sola base de código | Medio |
| Nativo | Necesitas rendimiento o APIs muy específicas | Alto |

## Decisión
Pendiente. Siguiente paso: investigación comparativa (licencia, comunidad, historia, seguridad) en `08 Investigacion`, después de cerrar [[Vision del Proyecto]].

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
