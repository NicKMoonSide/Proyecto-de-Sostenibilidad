---
tipo: arquitectura
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [arquitectura, estructura, repositorio]
---
# Estructura del Repositorio

> [!summary] TL;DR
> Un solo repositorio con tres zonas: `app/` (código), `Boveda/` (documentación Obsidian) y `.kiro/` (specs y steering). **En Kiro o VS Code se abre la raíz**; en Obsidian solo `Boveda/`.

## Qué abrir en cada herramienta
| Herramienta | Carpeta a abrir | Por qué |
|---|---|---|
| Kiro | `C:\Users\Reset\Documents\Proyecto Sostenibilidad` | Kiro lee `.kiro/steering` y `.kiro/specs` desde la carpeta abierta |
| VS Code | La misma raíz | Ve código, specs y docs a la vez |
| Obsidian | `...\Proyecto Sostenibilidad\Boveda` | Solo notas; no indexa `node_modules` |
| Terminal (npm) | `...\Proyecto Sostenibilidad\app` | Ahí está `package.json` |

```mermaid
flowchart LR
    subgraph IDE[Kiro / VS Code: raíz]
        K[.kiro specs + steering]
        A[app/ código]
        B[Boveda/ docs]
    end
    O[Obsidian] --> B
    K -->|guía| A
    A -->|decisiones, ADR| B
    T[Terminal npm] --> A
```

## Árbol
```
Proyecto Sostenibilidad/              ← abrir en Kiro / VS Code
├─ .kiro/
│  ├─ steering/      product.md · tech.md · structure.md
│  └─ specs/
│     └─ prototipo-mvp/   requirements.md · design.md · tasks.md
├─ Boveda/                            ← abrir en Obsidian
│  ├─ 00 Inicio               panel Dataview
│  ├─ 01 Vision y Alcance     visión, especificación original
│  ├─ 02 Requisitos           índice de specs
│  ├─ 03 Arquitectura         arquitectura, estructura, permisos
│  ├─ 04 Diseno               UX/UI, modelo de datos
│  ├─ 05 Decisiones           ADR
│  ├─ 06 Calidad y Pruebas    estrategia de pruebas
│  ├─ 07 Operaciones          despliegue, guías
│  ├─ 08 Investigacion        comparativas
│  ├─ 09 Reuniones y Sesiones resúmenes
│  ├─ 10 Plantillas           plantillas de notas
│  └─ 99 Adjuntos             imágenes
├─ app/                               ← código (npm aquí)
│  ├─ public/        iconos PWA
│  ├─ src/
│  │  ├─ app/        router, layout, sesión simulada
│  │  ├─ domain/     tipos y reglas de negocio puras (+ tests)
│  │  ├─ data/       interfaz Repositorio · localStorage · datos semilla
│  │  ├─ features/   feed · explorar · publicaciones · eventos ·
│  │  │              comunidades · perfil · moderacion
│  │  ├─ components/ UI reutilizable
│  │  └─ main.tsx
│  ├─ index.html · package.json · vite.config.ts · tsconfig.json · vercel.json
├─ .gitignore
└─ README.md
```

## Reglas de dependencia del código
```mermaid
flowchart TB
    F[features/ y components/] --> AP[app/ sesión y router]
    F --> D[data/ Repositorio]
    F --> DM[domain/ reglas]
    D --> DM
    DM -.no depende de nada.-> X(( ))
```
- `domain/` no importa React ni `data/`: son funciones puras, fáciles de probar.
- Las pantallas nunca usan `localStorage` directamente: siempre pasan por el `Repositorio`.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
