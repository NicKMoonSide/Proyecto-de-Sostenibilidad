---
tipo: sesion
estado: cerrada
creado: 2026-12-05
actualizado: 2026-12-05
tags: [sesion, prototipo, kiro]
---
# 2026-12-05 - Prototipo MVP

> [!summary] TL;DR
> Se cerró la spec `prototipo-mvp` (requisitos EARS, diseño y 10 tareas) y se construyó el prototipo navegable. Pasan las 61 pruebas, el lint y el build. Falta que el responsable suba el repo a GitHub y despliegue en Vercel.

## Decisiones
| Decisión | Motivo | ADR |
|---|---|---|
| Web + PWA | Una persona, entrega mañana | [[ADR-0002 Plataforma]] |
| React + Vite + TS + Tailwind | Rapidez, ejemplos, PWA | [[ADR-0003 Stack Frontend]] |
| Supabase después | Postgres + RLS + Google | [[ADR-0004 Backend Supabase]] |
| Pertenencia declarada | Sin backend aún | [[ADR-0005 Pertenencia Declarada]] |
| Vercel | El responsable quiere practicar | [[ADR-0006 Hosting Vercel]] |
| Feed cronológico | Sin datos para relevancia | [[ADR-0007 Feed Cronologico]] |

## Diagrama
```mermaid
flowchart LR
    S[Spec] --> D[Dominio TDD] --> R[Repositorio] --> UI[Pantallas] --> V[Lint + 61 tests + build] --> G[Guía GitHub/Vercel]
```

## Próximos pasos
- [ ] Push a GitHub y despliegue en Vercel ([[Guia - Subir a GitHub y desplegar en Vercel]])
- [ ] Probar la PWA en el celular
- [ ] Spec `backend-supabase`
