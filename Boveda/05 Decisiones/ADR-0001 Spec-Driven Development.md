---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, proceso, kiro]
---
# ADR-0001: Spec-Driven Development con Kiro

> [!summary] TL;DR
> El proyecto se desarrolla especificando antes de programar: requisitos (EARS) → diseño → tareas → código, usando las specs de Kiro.

## Contexto
Proyecto nuevo, plataforma sin decidir, una sola persona con asistente de IA. Hace falta trazabilidad entre lo que se pide y lo que se construye.

## Decisión
Usar specs de Kiro en `.kiro/specs/`. La documentación de contexto vive en esta bóveda; la steering de Kiro (`.kiro/steering/`) resume producto, tecnología y estructura.

## Alternativas
| Opción | Ventaja | Descartada porque |
|---|---|---|
| Código directo (vibe coding) | Rápido al inicio | Sin trazabilidad, deriva del alcance |
| Cascada documental clásica | Completa | Pesada para una persona |
| **Specs iterativas por funcionalidad** | Ligera y trazable | **Elegida** |

## Consecuencias
- Cada funcionalidad nace como spec antes de escribir código.
- El índice [[Indice de Specs]] se mantiene al día.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
