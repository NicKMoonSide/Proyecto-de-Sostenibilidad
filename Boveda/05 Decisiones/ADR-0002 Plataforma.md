---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, plataforma, pwa]
---
# ADR-0002: Plataforma web adaptable + PWA

> [!summary] TL;DR
> **Aceptada.** Web adaptable instalable como PWA. Un solo código para escritorio y móvil, lo más rápido para una persona con entrega mañana.

## Contexto
Una persona, 14 días, prototipo para mañana. La especificación (RF-09) pide no asumir que push requiere app nativa. RNF-04 pide diseño adaptable a escritorio y móvil.

## Decisión
Web adaptable + PWA (`vite-plugin-pwa`). La app nativa queda como posible etapa posterior si se justifica (sección 9 de la especificación).

```mermaid
flowchart TD
    Q{¿Necesita hardware<br/>cámara, GPS, push?} -- No en el MVP --> W[Web responsive / PWA ✅]
    Q -- Sí, más adelante --> M{¿Una base de código<br/>para iOS y Android?}
    M -- Sí --> X[Multiplataforma<br/>Expo / Flutter]
    M -- No --> N[Nativo Kotlin / Swift]
```

## Alternativas
| Opción | Ventaja | Descartada porque |
|---|---|---|
| **Web + PWA** | Un código, despliegue estático gratis, instalable | **Elegida** |
| Expo / React Native | App móvil real | Más lenta y frágil para demo mañana; la web quedaría aparte |
| Nativo | Rendimiento | Dos códigos, fuera de plazo |

## Consecuencias
- Se puede instalar en Android y escritorio; en iOS con limitaciones de PWA.
- Si después se hace móvil, se reutiliza la capa `domain/` y la API.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación como propuesta (Kiro) |
| 2026-12-05 | Aceptada: web + PWA (Kiro) |
