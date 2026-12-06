---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, diseno, skills, figma, motion]
---
# ADR-0008: Identidad visual «La Minga» y herramientas de diseño

> [!summary] TL;DR
> **Aceptada.** Estética maximalista en morado, verde y blanco ([[Direccion Visual - La Minga]]). Se instaló la skill `frontend-design` de Anthropic en el proyecto y las librerías Motion, Lucide y Bricolage Grotesque. Figma queda configurado pero desactivado hasta instalar Figma Desktop.

## Contexto
El responsable consideró que el primer diseño «olía a IA»: iconos emoji, fuente del sistema, tarjetas idénticas y paleta de Tailwind sin ajustar. Pidió un estilo maximalista con mucha personalidad en morado, verde y blanco. Tiene Figma Education.

## Comparativa
| Herramienta | Idoneidad | Licencia / coste | Popularidad | Historia | Seguridad |
|---|---|---|---|---|---|
| **Skill `frontend-design`** (anthropics/skills) | Obliga a planear una dirección visual y a evitar los estilos por defecto | Apache-2.0 | Unas 180k⭐ en el repositorio | Anthropic, 2025 | Solo instrucciones en texto; revisada antes de instalar |
| Skill `theme-factory` (anthropics/skills) | Temas prefabricados para presentaciones | Apache-2.0 | Mismo repositorio | Anthropic | **No instalada:** orientada a documentos, no a una identidad propia |
| Skills de terceros (maximalist-design, claude-artisan…) | Estilos retro o catálogos de estilos | Varía | Pocas estrellas | Comunitarias | **No instaladas:** origen poco verificado; Kiro bloqueó su descarga |
| **Motion** 15 | Pastillas animadas, sello de confirmación, faja | MIT | Más de 30k⭐ | Antes Framer Motion (2018) | Muy mantenida |
| **Lucide** | Iconos coherentes en lugar de emojis | ISC | Unas 15k⭐ | Fork de Feather (2020) | Sin código en el navegador |
| **Bricolage Grotesque** (Fontsource) | Grotesca con carácter de cartel; ancho variable para titulares condensados | OFL-1.1 | Google Fonts | Mathieu Triay, 2023 | Fuente local, sin llamadas a Google |
| Figma MCP de escritorio | Leer diseños de Figma | Incluido en Education | Oficial | Figma, 2025 | Local (127.0.0.1) |
| Figma MCP remoto | Leer y escribir en Figma | Incluido | Oficial | Figma, 2025 | En Kiro CLI requiere registrar una app OAuth propia con secreto; se pospone |

## Decisión
- Skill en `.kiro/skills/frontend-design/` (versionada con el proyecto).
- Paquetes en `app/`: `motion`, `lucide-react`, `@fontsource-variable/bricolage-grotesque`.
- Figma: `.kiro/settings/mcp.json` con el servidor de escritorio y `"disabled": true`. Se activa cuando estén instalados Figma Desktop y el servidor MCP en Dev Mode.

## Consecuencias
- La fuente y las animaciones suman unos 160 KB al precache de la PWA (de 349 a 510 KB).
- Las animaciones respetan `prefers-reduced-motion`.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
| 2026-12-06 | Con autorización expresa del responsable se instaló la skill de terceros `maximalist-design` (danbyte123, commit a3f907a, revisada: solo instrucciones). Se añadió `canvas-confetti` (ISC). Figma conectado (plan Education, asiento Full) (Kiro) |
