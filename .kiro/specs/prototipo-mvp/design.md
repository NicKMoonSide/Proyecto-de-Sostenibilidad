# Diseño: Prototipo MVP de la Plataforma Comunitaria

## Resumen
SPA en React + Vite + TypeScript + Tailwind v4 (ADR-0003), instalable como PWA (ADR-0002) y publicada en Vercel (ADR-0006). No tiene servidor: los datos viven en `localStorage` detrás de una interfaz `Repositorio` asíncrona, para que `SupabaseRepo` (ADR-0004) la sustituya sin cambiar pantallas.

## Arquitectura
```mermaid
flowchart TB
    subgraph UI[features/ + components/]
        P[Páginas: Feed, Explorar, Crear, Eventos,<br/>Comunidades, Perfil, Detalle, Moderación, Entrar]
    end
    subgraph APP[app/]
        RT[Router + Layout]
        SS[SesionContext]
        DC[DatosContext: repo + versión]
    end
    subgraph DOM[domain/ puro]
        T[tipos.ts]
        RG[reglas.ts: permisos y acciones]
        V[validacion.ts]
        B[busqueda.ts: feed y filtros]
    end
    subgraph DATA[data/]
        I{{Repositorio}}
        L[LocalStorageRepo]
        S[seed.ts]
    end
    P --> RT
    P --> SS
    P --> DC
    P --> RG
    P --> V
    P --> B
    DC --> I
    I --> L
    L --> S
    L --> RG
    RG --> T
```

Reglas de dependencia: `domain/` no importa React ni `data/`. Las páginas no usan `localStorage` directamente (R13.5).

### Flujo de una mutación
```mermaid
sequenceDiagram
    participant U as Usuario
    participant P as Página
    participant R as Repositorio
    participant D as domain/reglas
    participant LS as localStorage
    U->>P: Pulsa «Inscribirme»
    P->>R: inscribir(eventoId, usuarioId)
    R->>D: validarInscripcion(evento, usuario, inscripciones, ahora)
    alt regla falla
        D-->>R: {ok:false, error}
        R-->>P: lanza ErrorDominio(mensaje)
        P-->>U: Muestra mensaje (role=alert)
    else regla pasa
        D-->>R: {ok:true}
        R->>LS: guarda estado
        R-->>P: ok
        P->>P: refrescar() incrementa versión
        P-->>U: UI actualizada
    end
```

Las reglas se aplican **dentro del repositorio**, no solo en la UI. Así se simula la autorización en servidor (RNF-01) y con Supabase se trasladan a RLS y funciones.

## Modelo de datos
```mermaid
classDiagram
    class Usuario {
      id
      nombre
      rol: usuario | moderador
      carrera, biografia
      habilidades[], intereses[]
      experiencia?, portafolio?
      correoEspoch?
      contacto: correo?, whatsapp?
      comunidades: id[]
      advertencias: number
    }
    class Comunidad {
      id
      nombre
      tipo: general | institucional
    }
    class Publicacion {
      id, tipo
      titulo, descripcion, categoria
      autorId, comunidadId
      modalidad?, ubicacion?, enlace?
      mostrarContacto: boolean
      estado: activa | retirada
      creadoEn
    }
    class Producto { precio: number|null; disponible }
    class Servicio { habilidades[]; condiciones? }
    class Proyecto { objetivos; habilidadesRequeridas[]; colaboradoresNecesarios; estadoProyecto }
    class Evento { fechaHora; cupo: number|null }
    class Solicitud { id; proyectoId; usuarioId; mensaje; estado; creadoEn }
    class Inscripcion { id; eventoId; usuarioId; creadoEn }
    class Comentario { id; publicacionId; autorId; texto; creadoEn }
    class Denuncia { id; publicacionId; denuncianteId; motivo; detalle; estado; creadoEn }
    class AccionModeracion { id; denunciaId; moderadorId; accion; nota; creadoEn }
    Publicacion <|-- Producto
    Publicacion <|-- Servicio
    Publicacion <|-- Proyecto
    Publicacion <|-- Evento
    Usuario "1" --> "*" Publicacion : autor
    Comunidad "1" --> "*" Publicacion
    Proyecto "1" --> "*" Solicitud
    Evento "1" --> "*" Inscripcion
    Publicacion "1" --> "*" Comentario
    Publicacion "1" --> "*" Denuncia
    Denuncia "1" --> "0..1" AccionModeracion
```

`Publicacion` es una unión discriminada por `tipo` en TypeScript. Todo se guarda en una sola clave `plataforma-comunitaria:v1` con un campo `version` (R13.4).

## Reglas de negocio (domain/reglas.ts)
| Función | Regla | Requisito |
|---|---|---|
| `puedeVerContacto` | Autor, moderador o `mostrarContacto` | R5.2-4, RN-03 |
| `validarSolicitud` | No autor, proyecto buscando, sin solicitud pendiente/aceptada | R6.2-4, R6.9, RN-04 |
| `validarDecision` | Solo el autor decide; solicitud pendiente | R6.6-7 |
| `validarCambioEstadoProyecto` | Solo el autor | R6.8, RN-10 |
| `validarInscripcion` | No organizador, no duplicada, cupo, evento futuro | R7.2-6, R7.9 |
| `vistaInscritos` | Organizador: lista; resto: solo total | R7.7-8, RN-05, RN-06 |
| `validarDenuncia` | No propia, no duplicada pendiente | R12.2 |
| `validarPublicarEn` | Comunidad institucional exige membresía | R9.8 |
| `esModerador` | Rol moderador | R12.3 |

Todas devuelven `Resultado = { ok: true } | { ok: false; error: string }`.

## Pantallas y rutas
| Ruta | Página | Requisitos |
|---|---|---|
| `/entrar` | Selector de usuario demo | R1 |
| `/` | Feed con pestañas Todo / General / ESPOCH | R3 |
| `/explorar` | Búsqueda y filtros | R10.1-3 |
| `/crear` | Formulario por pasos | R9 |
| `/eventos` | Próximos y pasados | R10.4 |
| `/comunidades` | Unirse / salir | R4 |
| `/perfil` | Mi perfil (editar) y Mi actividad | R11 |
| `/perfil/:id` | Perfil público | R11.5 |
| `/publicacion/:id` | Detalle y acciones por tipo | R5-R8, R12.1 |
| `/moderacion` | Cola e historial (solo moderador) | R12 |
| `*` | No encontrado | R2.5 |

## Navegación
```mermaid
flowchart LR
    E[Entrar] --> F[Feed]
    F --> D[Detalle]
    X[Explorar] --> D
    EV[Eventos] --> D
    C[Crear] --> D
    D -->|Producto/Servicio| CT[Contactar]
    D -->|Proyecto| SO[Solicitar / Decidir]
    D -->|Evento| IN[Inscribirse / Lista]
    D --> CO[Comentar]
    D --> DN[Denunciar] --> M[Moderación]
    P[Perfil] --> D
```

## Manejo de errores
- El repositorio lanza `ErrorDominio` con un mensaje en español cuando una regla falla. Las páginas lo muestran en un aviso con `role="alert"`.
- Datos de `localStorage` ilegibles o de otra versión: se restauran los datos semilla (R13.4).
- Publicación inexistente o retirada: la página de detalle muestra «Publicación no disponible».
- Rutas protegidas sin sesión: redirección a `/entrar` (R1.1). Moderación sin rol: mensaje «Acceso restringido» (R12.3).

## Estrategia de pruebas
| Nivel | Qué | Herramienta |
|---|---|---|
| Unitarias de dominio (TDD) | Cada función de reglas, validación y búsqueda | Vitest |
| Repositorio | Seed, persistencia, reinicio, reglas aplicadas en mutaciones | Vitest + jsdom (`localStorage`) |
| Componentes | Navegación, filtro del feed, acceso a moderación, retiro del feed | Testing Library |
| Manual (demo) | Guion del README en móvil y escritorio | Navegador |

Las fechas se pasan como parámetro (`ahora`) a las reglas para que las pruebas sean deterministas.

## PWA y despliegue
- `vite-plugin-pwa` con `registerType: 'autoUpdate'`, manifiesto en español, iconos 192/512 y precarga del shell.
- `app/vercel.json` reescribe todas las rutas a `/index.html` (R14.3).
- Vercel con Root Directory `app`, build `npm run build`, salida `dist`.
