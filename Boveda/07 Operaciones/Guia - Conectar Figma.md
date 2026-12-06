---
tipo: guia
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
herramientas: [Figma, Kiro, MCP]
tags: [figma, mcp, guia, diseno]
---
# Guía: conectar Figma con Kiro

> [!summary] TL;DR
> El proyecto ya tiene el servidor MCP de Figma configurado en `.kiro/settings/mcp.json`, pero **desactivado**. Para usarlo instala Figma Desktop, activa el servidor MCP en Dev Mode, cambia `"disabled": true` a `false` y abre una sesión nueva de Kiro.

```mermaid
flowchart LR
    F[Figma Desktop<br/>Dev Mode] -->|MCP en 127.0.0.1:3845| K[Kiro CLI]
    K -->|lee frames, colores y componentes| C[app/ código]
```

## Requisitos
- Plan **Education** con asiento Dev o Full: lo tienes.
- **Figma Desktop**: no está instalado (tampoco en `C:\instaladores`). Descárgalo desde https://www.figma.com/downloads/.

## Pasos
1. Instala Figma Desktop e inicia sesión con tu cuenta Education.
2. Abre un archivo de diseño, cambia a **Dev Mode** (Shift + D) y, en el panel de inspección, activa **MCP server** (*Enable desktop MCP server*).
3. Edita `C:\Users\Reset\Documents\Proyecto Sostenibilidad\.kiro\settings\mcp.json` y pon `"disabled": false`.
4. Cierra Kiro y ábrelo de nuevo en la raíz del proyecto.
5. Escribe `/mcp`: `figma-desktop` debe aparecer conectado.

## Uso
- Selecciona un frame en Figma y pídele a Kiro: «implementa el frame seleccionado con los tokens de La Minga».
- El servidor de escritorio **solo lee**: no escribe en el lienzo.

## Alternativa: servidor remoto (más adelante)
Permite que Kiro escriba en Figma, pero en Kiro CLI exige registrar una app OAuth en el Figma Developer Console (redirect `http://localhost:7778/oauth/callback`) y guardar el secreto en una variable de entorno, nunca en el archivo.

## Cómo revertir
Vuelve a `"disabled": true` o borra la entrada `figma-desktop` del `mcp.json`.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
