---
tipo: arquitectura
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [arquitectura, mermaid]
---
# Arquitectura General

> [!summary] TL;DR
> SPA React (PWA) en Vercel. Prototipo: datos en `localStorage` detrás de una interfaz `Repositorio`. Días 2 a 14: Supabase (Postgres + auth + RLS) sustituye al repositorio local sin cambiar pantallas.

Decisiones: [[ADR-0002 Plataforma]] · [[ADR-0003 Stack Frontend]] · [[ADR-0004 Backend Supabase]] · [[ADR-0006 Hosting Vercel]]. Estructura de carpetas: [[Estructura del Repositorio]]. Permisos: [[Matriz de Permisos]].

## 1. Contexto del sistema
```mermaid
flowchart LR
    U[Estudiantes, docentes,<br/>investigadores, emprendedores] <--> P((Plataforma comunitaria<br/>PWA))
    A[Moderadores / Admin] <--> P
    P <-.días 2-14.-> SB[Supabase<br/>auth + Postgres]
    P <-.futuro.-> N[Correo / notificaciones]
    V[Vercel CDN] -->|sirve| P
```

## 2. Módulos
```mermaid
flowchart TB
    APP[Plataforma comunitaria]
    APP --> ID[Identidad y perfiles]
    APP --> COM[Comunidades]
    APP --> PUB[Publicaciones]
    APP --> DISC[Explorar / búsqueda]
    APP --> MSG[Contacto]
    APP --> MOD[Moderación]
    PUB --> PROD[Productos]
    PUB --> SERV[Servicios]
    PUB --> PROY[Proyectos] --> SOL[Solicitudes]
    PUB --> EVT[Eventos] --> INS[Inscripciones]
```

## 3. Capas del prototipo
```mermaid
flowchart LR
    UI[features/ páginas React] --> CTX[app/ SesionContext + DatosContext]
    CTX --> R{{Interfaz Repositorio}}
    R --> L[LocalStorageRepo: prototipo]
    R -.días 2-14.-> S[SupabaseRepo]
    L --> RN[domain/ reglas RN-03..RN-10]
    UI --> RN
```
Las reglas se aplican dentro del repositorio para simular la autorización en servidor (RNF-01). Con Supabase pasan a políticas RLS.

## 4. Ciclo de vida (SDLC con specs)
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

## 5. Entrega (CI/CD)
```mermaid
flowchart LR
    DEV[Commit local] --> T[npm run lint + test + build]
    T --> GH[git push a GitHub]
    GH --> V[Vercel build de app/]
    V --> PRD[URL pública]
    GH -.otra rama.-> PRV[Vista previa]
```

## 6. Modelo de datos
Diagrama de clases completo en `.kiro/specs/prototipo-mvp/design.md`.
```mermaid
erDiagram
    USUARIO ||--o{ PUBLICACION : publica
    COMUNIDAD ||--o{ PUBLICACION : contiene
    USUARIO }o--o{ COMUNIDAD : "declara pertenencia"
    PUBLICACION ||--o{ COMENTARIO : tiene
    PUBLICACION ||--o{ DENUNCIA : recibe
    PUBLICACION ||--o{ SOLICITUD : "proyecto recibe"
    PUBLICACION ||--o{ INSCRIPCION : "evento recibe"
    DENUNCIA ||--o| ACCION_MODERACION : resuelve
```

## Principios
- Separar UI, reglas y datos.
- Datos personales mínimos; contacto visible solo con permiso del publicador.
- Secretos fuera del repositorio (`app/.env.local`).
- Cada decisión relevante tiene un ADR en `05 Decisiones`.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
| 2026-12-05 | Concretada con stack, capas del prototipo y modelo de datos (Kiro) |
