---
tipo: arquitectura
estado: borrador
creado: 2026-12-05
actualizado: 2026-12-05
tags: [arquitectura, mermaid]
---
# Arquitectura General

> [!summary] TL;DR
> Arquitectura de referencia **independiente de la plataforma**: cliente, API, datos y servicios externos. Se concreta cuando se cierre [[ADR-0002 Plataforma]].

## 1. Contexto del sistema
```mermaid
flowchart LR
    U[Usuario] --> APP[App Sostenibilidad]
    APP --> EXT[Servicios externos<br/>mapas, datos ambientales]
    APP --> AUTH[Autenticación]
    ADM[Administrador] --> APP
```

## 2. Componentes (lógico)
```mermaid
flowchart TB
    subgraph Cliente
        UI[Interfaz]
        ST[Estado local / caché]
    end
    subgraph Backend
        API[API]
        SVC[Lógica de negocio]
        REPO[Acceso a datos]
    end
    DB[(Base de datos)]
    UI --> ST --> API
    API --> SVC --> REPO --> DB
    SVC --> EXT[Servicios externos]
```

## 3. Ciclo de vida (SDLC con specs)
```mermaid
flowchart LR
    A[Descubrimiento] --> B[Spec: Requisitos]
    B --> C[Spec: Diseño]
    C --> D[Spec: Tareas]
    D --> E[Implementación]
    E --> F[Pruebas]
    F --> G[Despliegue]
    G --> H[Operación y feedback]
    H --> A
```

## 4. Entrega (CI/CD)
```mermaid
flowchart LR
    DEV[Commit] --> CI[Lint + pruebas]
    CI --> BLD[Build]
    BLD --> STG[Staging]
    STG --> PRD[Producción]
```

## 5. Modelo de datos
_Por definir cuando existan requisitos._ Se documenta en `04 Diseno`.

## Principios
- Separar UI, lógica y datos.
- Datos personales mínimos; secretos fuera del repositorio (`.env`).
- Cada decisión relevante tiene un ADR en `05 Decisiones`.
- Preferir tecnología abierta o con plan gratuito real.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
