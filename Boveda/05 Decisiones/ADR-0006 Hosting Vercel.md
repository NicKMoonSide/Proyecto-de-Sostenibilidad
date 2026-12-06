---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, hosting, vercel, cloudflare]
---
# ADR-0006: Hosting en Vercel

> [!summary] TL;DR
> **Aceptada.** El prototipo se publica en Vercel (plan Hobby) desde GitHub. Cloudflare Pages queda como alternativa para aprender más adelante.

## Contexto
Sitio estático generado por Vite. El usuario quiere practicar el flujo GitHub → Vercel por su cuenta.

## Comparativa
Límites según documentación conocida; confirmarlos al crear la cuenta.

| Criterio | Vercel (Hobby) | Cloudflare Pages (Free) |
|---|---|---|
| Idoneidad Vite estático | Excelente, detecta Vite solo | Excelente |
| Plan gratuito | ~100 GB/mes de transferencia | Ancho de banda ilimitado, 500 builds/mes |
| Uso comercial | **No permitido** en Hobby | Permitido |
| Rutas SPA | `vercel.json` con rewrites | `public/_redirects` |
| Vistas previas por rama | Sí | Sí |
| Historia | Autores de Next.js, 2015 | Cloudflare (CDN 2009), Pages 2021 |
| Seguridad | SSL automático | SSL y protección DDoS |

## Decisión
Vercel, con **Root Directory = `app`**. `app/vercel.json` reescribe todas las rutas a `index.html`.

```mermaid
flowchart LR
    L[Repo local] -->|git push| G[GitHub main]
    G -->|webhook| V[Vercel build app/]
    V --> U[URL pública]
```

## Consecuencias
- Si el proyecto pasa a uso comercial (emprendimiento), migrar a Cloudflare Pages o a Vercel Pro.
- Guía paso a paso: [[Guia - Subir a GitHub y desplegar en Vercel]].

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación y aceptación (Kiro) |
