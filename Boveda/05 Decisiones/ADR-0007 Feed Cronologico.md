---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, feed]
---
# ADR-0007: Feed en orden cronológico (provisional)

> [!summary] TL;DR
> **Aceptada como provisional.** El feed muestra lo más reciente primero. Relevancia y recomendaciones quedan para después del MVP (decisión pendiente 6 de la especificación).

## Contexto
Ordenar por relevancia exige datos de actividad y reglas de privacidad que aún no existen (RF-04).

## Decisión
Orden descendente por `creadoEn`. El contenido retirado por moderación no aparece.

## Alternativas
| Opción | Ventaja | Descartada porque |
|---|---|---|
| **Cronológico** | Predecible, transparente | **Elegida** |
| Relevancia | Mejor descubrimiento | Sin datos ni reglas aún |
| Mixto | Equilibrio | Mismo motivo |

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
