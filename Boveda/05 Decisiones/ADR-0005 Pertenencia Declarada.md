---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, comunidades, espoch]
---
# ADR-0005: Pertenencia a comunidad declarada

> [!summary] TL;DR
> **Aceptada para el MVP.** El usuario declara a qué comunidad pertenece (ESPOCH) y puede unirse o salir. No hay verificación; se muestra como «declarada». La verificación por correo institucional se añade después sin cambiar el modelo.

## Contexto
RN-01: el registro no exige correo institucional. El riesgo «falsa afiliación» de la especificación pide diferenciar cuenta registrada de miembro verificado.

## Decisión
- Todos los usuarios ven el **espacio general**.
- Un usuario puede unirse a una o varias comunidades institucionales.
- El modelo guarda `verificado: boolean` (siempre `false` en el prototipo) para no rediseñar después.

## Alternativas
| Opción | Ventaja | Descartada porque |
|---|---|---|
| **Declarada** | Simple, rápida | **Elegida para el MVP** |
| Verificada por correo @espoch.edu.ec | Confianza | Requiere backend y envío de correo |
| Mixta (insignia de verificado) | Lo mejor de ambas | Objetivo para días 2-14 |

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
