---
tipo: panel
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [inicio, panel]
---
# 🌱 Proyecto Sostenibilidad: Inicio

> [!summary] TL;DR
> Bóveda de documentación del proyecto de aplicación sobre sostenibilidad. Se trabaja con **Spec-Driven Development** en Kiro: primero se especifica (requisitos → diseño → tareas) y después se implementa.

## 🧭 Mapa de la bóveda
```mermaid
flowchart LR
    V[01 Visión y Alcance] --> R[02 Requisitos]
    R --> A[03 Arquitectura]
    A --> D[04 Diseño]
    D --> I[app/ Código]
    I --> Q[06 Calidad y Pruebas]
    Q --> O[07 Operaciones]
    N[05 Decisiones ADR] -.guía.-> A
    N -.guía.-> D
    X[08 Investigación] -.alimenta.-> V
    X -.alimenta.-> N
    M[09 Reuniones y Sesiones] -.registra.-> N
```

## 📁 Carpetas
| Carpeta | Contenido |
|---|---|
| `01 Vision y Alcance` | Problema, usuarios, objetivos, alcance, métricas |
| `02 Requisitos` | Índice de specs (requisitos EARS) y su estado |
| `03 Arquitectura` | Contexto, componentes, datos, despliegue (Mermaid) |
| `04 Diseno` | UX/UI, flujos, modelo de datos, contratos de API |
| `05 Decisiones` | ADR: una decisión por nota, con alternativas |
| `06 Calidad y Pruebas` | Estrategia de pruebas, criterios de aceptación |
| `07 Operaciones` | CI/CD, entornos, despliegue, monitoreo |
| `08 Investigacion` | Comparativas de herramientas, referencias |
| `09 Reuniones y Sesiones` | Resúmenes de sesiones de trabajo |
| `10 Plantillas` | Plantillas de notas |
| `99 Adjuntos` | Imágenes y archivos |

## 🧩 Decisiones (ADR)
```dataview
TABLE estado, fecha
FROM "05 Decisiones"
WHERE tipo = "adr"
SORT file.name ASC
```

## 📝 Notas recientes
```dataview
TABLE tipo, estado, actualizado
FROM ""
WHERE actualizado
SORT actualizado DESC
LIMIT 10
```

## 🚀 Accesos rápidos
- [[Vision del Proyecto]] · [[Especificacion Original]]
- [[Arquitectura General]] · [[Estructura del Repositorio]] · [[Matriz de Permisos]]
- [[Indice de Specs]] (spec activa: `.kiro/specs/prototipo-mvp`)
- [[Guia - Subir a GitHub y desplegar en Vercel]]
- [[Pantallas del Prototipo]] · [[Estrategia de Pruebas]]

## ❓ Pendientes abiertos
- [x] Elegir plataforma ([[ADR-0002 Plataforma]]): web + PWA
- [x] Definir el problema y los usuarios ([[Vision del Proyecto]])
- [x] Crear la primera spec: `prototipo-mvp`
- [ ] Subir el repositorio a GitHub y desplegar en Vercel (lo hace el responsable)
- [ ] Abrir la spec `backend-supabase`
- [ ] Resolver las preguntas abiertas de [[Vision del Proyecto]]
