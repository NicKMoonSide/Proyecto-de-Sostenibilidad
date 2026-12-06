---
tipo: diseno
estado: activo
creado: 2026-12-06
actualizado: 2026-12-06
herramientas: [Figma, Kiro]
tags: [figma, maquetas, diseno, oka]
---
# Maquetas en Figma

> [!summary] TL;DR
> Archivo **[OKa! - Prototipo web](https://www.figma.com/design/DKfaKoRbtlv9gYEnA5sA0S)** (borradores de NicoOo, plan Education). Tiene variables de color con modos Claro y Oscuro, estilos de texto, componentes con variantes y 9 pantallas maquetadas desde el código.

## Estructura del archivo
```mermaid
flowchart LR
    A[00 Sistema de diseño<br/>variables Claro/Oscuro<br/>8 estilos de texto] --> B[01 Componentes]
    B --> C[02 Pantallas]
    B --- B1[Botón: 4 estilos x Normal/Hover/Pulsado]
    B --- B2[Insignia de tipo x4]
    B --- B3[Chip · Etiqueta de comas x4 colores]
    B --- B4[Sello ¡Nuevo! · Faja tejida · Ítem de nav]
```

| Pantalla | Formato | Modo |
|---|---|---|
| Inicio | Escritorio y móvil | Claro y oscuro |
| Entrar | Móvil | Claro |
| Detalle de evento (sello «Estás inscrito») | Móvil | Claro |
| Perfil (campo de comas) | Móvil | Oscuro |
| Eventos | Escritorio | Claro |
| Moderación (botón en hover) | Escritorio | Claro |

## Cómo se hizo
- Construidas con el Plugin API de Figma (`use_figma`), no con captura de la web: Kiro bloqueó inyectar el script de captura de Figma en `index.html`.
- Los colores son variables: para ver una pantalla en oscuro, selecciona el marco y cambia el modo de «OKa! / Color» a **Oscuro**.
- Los iconos son los SVG reales de Lucide.

## Diferencias con la web
- En Figma, Bricolage Grotesque no tiene el eje de ancho, así que los titulares se ven menos condensados que en la web.
- Las animaciones (transiciones, rebote de cuadros, confeti, marquesina) solo se describen en los componentes; no hay prototipo interactivo.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-06 | Creación (Kiro) |
