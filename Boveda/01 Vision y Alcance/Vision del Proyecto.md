---
tipo: vision
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
tags: [vision, alcance, espoch, ods]
---
# Visión del Proyecto: Plataforma Comunitaria Universitaria

> [!summary] TL;DR
> Plataforma web (PWA) que conecta a la comunidad universitaria, empezando por la ESPOCH, para publicar **productos, servicios, proyectos y eventos**. Lo construye una persona en 14 días; el primer entregable (mañana) es un **prototipo navegable con datos simulados**.

Fuente completa: [[Especificacion Original]].

## Problema
Las oportunidades de emprendimiento, colaboración académica y eventos están dispersas en redes sociales y chats. Cuesta descubrirlas, encontrar personas con habilidades complementarias y mantener la información ordenada.

## Actores
| Actor | Responsabilidad | En el prototipo |
|---|---|---|
| Visitante | Sin sesión; acceso pendiente de definir | No (se entra con usuario demo) |
| Usuario registrado | Perfil, publicar, buscar, comentar, contactar | Sí |
| Publicador | Dueño de una publicación (no es rol global) | Sí |
| Responsable de proyecto | Acepta o rechaza solicitudes | Sí |
| Organizador de evento | Ve la lista de inscritos | Sí |
| Moderador | Revisa denuncias | Sí |
| Administrador principal | Gestiona la plataforma | Parcial (mismo permiso que moderador) |
| Administrador de comunidad | Rol futuro | No |

## Objetivos y alineación ODS
| Objetivo | ODS | Indicador propuesto |
|---|---|---|
| Publicar y descubrir productos y servicios | ODS 8 (meta 8.3) | Publicaciones activas |
| Visibilizar proyectos que buscan colaboradores | ODS 17 (17.17) | Solicitudes aceptadas |
| Difundir eventos académicos | ODS 4 (4.4) | Eventos e inscripciones |
| Colaboración entre universidades | ODS 17 | Interacciones entre comunidades |

## Restricciones acordadas
- Una persona, 14 días, sin presupuesto (planes gratuitos).
- Mañana: prototipo navegable, datos en `localStorage`, sin servidor.

## Alcance
```mermaid
flowchart LR
    subgraph P[Prototipo: mañana]
        A[Sesión simulada] --> F[Feed General / ESPOCH]
        F --> D[Detalle y acciones por tipo]
        D --> C[Crear publicación]
        D --> E[Explorar y filtros]
        D --> M[Denuncia y moderación]
        D --> PF[Perfil y Mi actividad]
    end
    subgraph Q[Días 2 a 14]
        S[Supabase: auth real + RLS]
        MS[Mensajería acotada]
        N[Notificaciones internas / correo]
        L[Privacidad LOPDP]
    end
    P --> Q
```

- **Dentro del prototipo:** sesión simulada, perfil, cuatro tipos de publicación, feed diferenciado, búsqueda y filtros, contacto protegido, solicitudes a proyectos, inscripción con cupo, comentarios, denuncias y moderación, espacio general y ESPOCH, PWA.
- **Fuera del prototipo:** backend y autenticación real, chat en tiempo real, notificaciones, push, pagos, recomendaciones, lista de espera, certificados.

## Preguntas resueltas
| Pregunta | Respuesta | ADR |
|---|---|---|
| Plataforma | Web adaptable + PWA | [[ADR-0002 Plataforma]] |
| Stack frontend | React + Vite + TypeScript + Tailwind | [[ADR-0003 Stack Frontend]] |
| Backend futuro | Supabase (propuesta) | [[ADR-0004 Backend Supabase]] |
| Pertenencia a comunidad | Declarada | [[ADR-0005 Pertenencia Declarada]] |
| Hosting | Vercel | [[ADR-0006 Hosting Vercel]] |
| Orden del feed | Cronológico (provisional) | [[ADR-0007 Feed Cronologico]] |

## Preguntas abiertas
- [ ] ¿Qué puede ver un visitante sin sesión?
- [ ] ¿Campos obligatorios definitivos por tipo?
- [ ] ¿Quién inicia conversaciones y con qué límites?
- [ ] ¿Retención y eliminación de datos (LOPDP)?
- [ ] ¿Quién modera en el piloto?

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación como borrador (Kiro) |
| 2026-12-05 | Completada con la especificación v0.1 y decisiones acordadas (Kiro) |
