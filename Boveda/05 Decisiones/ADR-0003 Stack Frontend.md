---
tipo: adr
estado: aceptada
fecha: 2026-12-05
creado: 2026-12-05
actualizado: 2026-12-05
tags: [adr, stack, frontend, react, vite]
---
# ADR-0003: Stack frontend React + Vite + TypeScript + Tailwind

> [!summary] TL;DR
> **Aceptada.** React 19 + Vite + TypeScript + Tailwind v4 + React Router, con Vitest y Testing Library para pruebas y `vite-plugin-pwa`. Todo local en `app/node_modules`.

## Contexto
Prototipo sin servidor para mañana, integración posterior con Supabase, una sola persona.

## Comparativa
Cifras de popularidad aproximadas (GitHub, finales de 2026, no verificadas en vivo).

| Opción | Idoneidad | Licencia | Popularidad | Historia | Seguridad |
|---|---|---|---|---|---|
| **React + Vite + TS** | SPA rápida, PWA con plugin, muchos ejemplos con Supabase | MIT | React ~230k⭐, Vite ~70k⭐ | React: Meta 2013. Vite: Evan You 2020 | Mantenimiento muy activo |
| Next.js | SSR innecesario para un prototipo estático | MIT | ~130k⭐ | Vercel 2016 | Activo; más complejidad |
| Vue + Vite | Igual de rápido | MIT | ~50k⭐ | Evan You 2014 | Activo; menos ejemplos |
| SvelteKit | Ligero | MIT | ~20k⭐ | Rich Harris 2016 | Comunidad menor |

## Decisión
| Pieza | Herramienta | Para qué |
|---|---|---|
| UI | React + TypeScript | Componentes tipados |
| Build | Vite | Servidor de desarrollo y build |
| Estilos | Tailwind v4 (`@tailwindcss/vite`) | Diseño adaptable rápido |
| Rutas | React Router | Navegación SPA |
| Pruebas | Vitest + Testing Library + jsdom | Unitarias y de componentes |
| Calidad | ESLint | Estilo y errores comunes |
| PWA | `vite-plugin-pwa` | Manifiesto y service worker |

## Alternativas
| Opción | Ventaja | Descartada porque |
|---|---|---|
| Next.js | SSR, rutas por archivos | Sobra sin servidor |
| CSS a mano | Sin dependencia | Más lento |

## Consecuencias
- Versiones exactas en `app/package.json` y en la nota de Sistema «Plataforma Comunitaria - Stack y dependencias».

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación y aceptación (Kiro) |
