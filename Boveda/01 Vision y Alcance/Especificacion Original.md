---
tipo: especificacion
estado: referencia
creado: 2026-12-05
actualizado: 2026-12-05
fuente: Downloads/ESPECIFICACION_KIRO_Plataforma_Comunitaria.md
tags: [especificacion, requisitos, original]
---
> [!info] Copia literal de la especificación v0.1 entregada por el responsable. No editar; los cambios se registran en ADR y specs.

# Plataforma comunitaria universitaria — Especificación para Kiro

**Versión:** 0.1 · **Estado:** requisitos preliminares consolidados · **Comunidad inicial:** ESPOCH

## Instrucciones para Kiro

Actúa como analista de requisitos, arquitecto de software y desarrollador sénior. Este documento describe el producto deseado. **No empieces programando.** Primero comprende el alcance, detecta ambigüedades, presenta riesgos y pregunta por las decisiones pendientes.

- No inventes requisitos, reglas, tecnologías, integraciones ni decisiones.
- Distingue lo **acordado**, lo **propuesto** y lo **pendiente**.
- No elijas lenguaje, framework, base de datos, proveedor cloud ni arquitectura sin aprobación.
- No implementes funcionalidades excluidas del MVP.
- Mantén trazabilidad entre requisitos, casos de uso, historias y criterios de aceptación.
- Prioriza una primera versión pequeña, segura, mantenible y extensible a varias universidades.

**Primera tarea:** devolver un resumen del producto, mapa de módulos, requisitos, riesgos, decisiones pendientes y propuesta de orden de trabajo. No generar código en la primera respuesta.

---

## 1. Visión del producto

Construir una plataforma digital comunitaria que conecte estudiantes, docentes, investigadores, emprendedores y otros participantes de comunidades universitarias. Permitirá publicar productos y servicios, presentar proyectos para encontrar colaboradores y difundir eventos académicos y comunitarios.

La primera comunidad será la **ESPOCH**, pero el registro no estará restringido exclusivamente a personas con correo institucional. La solución deberá poder incorporar otras universidades en el futuro.

### Problema

Las oportunidades de emprendimiento, colaboración académica, difusión de eventos y conexión entre personas suelen estar dispersas en redes sociales, chats y canales informales. Esto dificulta descubrir oportunidades relevantes, encontrar personas con habilidades complementarias y mantener la información organizada.

### Objetivos

1. Facilitar la publicación y el descubrimiento de productos y servicios.
2. Dar visibilidad a proyectos que necesitan colaboradores.
3. Difundir ponencias, conferencias, talleres y otros eventos.
4. Conectar personas por habilidades, intereses y oportunidades.
5. Facilitar colaboración entre distintas universidades.
6. Construir una plataforma escalable, segura y mantenible.

### Alineación con ODS

- **ODS 8 — Trabajo decente y crecimiento económico:** emprendimiento, productos, servicios y oportunidades económicas; especialmente meta 8.3.
- **ODS 4 — Educación de calidad:** difusión de eventos y oportunidades académicas; metas 4.4 y potencialmente 4.7.
- **ODS 17 — Alianzas para lograr los objetivos:** colaboración entre personas e instituciones; meta 17.17.

La alineación no demuestra impacto por sí sola. Se deberán definir indicadores medibles: publicaciones activas, colaboraciones iniciadas, eventos difundidos/inscritos y participación entre instituciones.

## 2. Actores

| Actor | Responsabilidad |
|---|---|
| Visitante | Persona sin sesión; su acceso al contenido está pendiente de definición |
| Usuario registrado | Crear perfil, publicar, buscar, comentar, contactar e interactuar |
| Publicador | Administrar productos, servicios, proyectos o eventos |
| Responsable de proyecto | Revisar y aceptar/rechazar solicitudes de colaboración |
| Organizador de evento | Administrar inscripciones y consultar participantes |
| Administrador principal | Gestionar plataforma, usuarios, comunidades y moderación |
| Moderador | Revisar denuncias y aplicar medidas según permisos |
| Administrador de comunidad | Rol futuro/propuesto para administrar una universidad |

## 3. Experiencia y navegación conceptual

La propuesta contempla un **feed centralizado** con publicaciones de todos los tipos, claramente diferenciadas.

Áreas conceptuales:
- **Inicio / Feed:** publicaciones recientes y relevantes de los espacios accesibles al usuario.
- **Explorar:** búsqueda y filtros por tipo, categoría, palabras clave, modalidad, ubicación y atributos disponibles.
- **Crear publicación:** flujo para crear productos, servicios, proyectos o eventos.
- **Eventos:** vista dedicada para consultar eventos. Un calendario es una propuesta de interfaz por validar.
- **Comunidades:** espacio general y comunidades institucionales.
- **Perfil / Mi actividad:** perfil propio, publicaciones, solicitudes e inscripciones.

La navegación y el diseño adaptable se definirán en UX/UI.

## 4. Modelo de comunidades

**Decisión acordada: modelo híbrido.**
- Existirá un espacio general.
- Existirán espacios específicos por universidad.
- ESPOCH será la primera comunidad.
- Se podrán incorporar otras universidades.
- Se busca permitir colaboración entre comunidades.

**Pendiente:** cómo se declara/verifica la pertenencia, si un usuario puede pertenecer a varias comunidades, quién crea comunidades, cómo se asignan administradores y dónde se publica cada contenido. El registro abierto no equivale a pertenencia institucional verificada.

## 5. Tipos de publicación

### 5.1 Productos
Publicaciones para ofrecer productos. Acciones: consultar, comentar y contactar al vendedor.

Campos sugeridos para análisis: título, descripción, imágenes opcionales, categoría, precio o “consultar precio”, disponibilidad y datos de contacto protegidos por controles de privacidad.

No se han definido carrito, pago integrado, inventario ni logística. No implementarlos sin aprobación.

### 5.2 Servicios
Publicaciones para ofrecer servicios. Acciones: consultar, comentar y contactar al proveedor.

Campos sugeridos: título, descripción, categoría, habilidades relacionadas, modalidad, ubicación opcional y condiciones.

No se ha definido contratación ni pago dentro de la plataforma.

### 5.3 Proyectos
Publicaciones para presentar iniciativas y encontrar colaboradores.

Datos: título, descripción, objetivos, habilidades requeridas, número de colaboradores necesarios y estado.

Estados acordados:
- Buscando colaboradores.
- En desarrollo.
- Finalizado.

El responsable recibe solicitudes y puede aceptarlas o rechazarlas. Gestión avanzada de tareas, asignaciones y seguimiento queda fuera del MVP.

### 5.4 Eventos
Publicaciones para ponencias, conferencias, grupos de investigación, talleres y actividades.

Datos: nombre, descripción, organizador, fecha/hora, modalidad y ubicación o enlace virtual.

Funciones acordadas:
- Inscripción y cancelación.
- Límite de participantes, si el organizador lo establece.
- Lista completa de inscritos visible para el organizador.
- Otros usuarios ven el número de inscritos, no sus datos personales.

Fuera del alcance inicial: lista de espera, control de asistencia, certificados, valoraciones y recordatorios avanzados.

## 6. Requisitos funcionales

Los campos no decididos expresamente se consideran sugerencias para análisis, no decisiones cerradas.

### RF-01 — Interacción con publicaciones
- Productos: consultar, comentar y contactar vendedor.
- Servicios: consultar, comentar y contactar proveedor.
- Proyectos: consultar, comentar, mostrar interés y enviar solicitud formal de colaboración.
- Eventos: consultar, comentar e inscribirse.

### RF-02 — Perfil académico-profesional
Permitir nombre, fotografía, biografía, carrera/formación, habilidades, intereses, experiencia, portafolio/enlaces y medios de contacto. Experiencia y portafolio serán opcionales para incluir estudiantes de primeros semestres.

### RF-03 — Conexiones y solicitudes
- Contacto directo para productos y servicios.
- Solicitudes formales para proyectos, aceptadas o rechazadas por el responsable.
- Seguir perfiles.
- Mensajería vinculada a interacciones cuando corresponda.

### RF-04 — Búsqueda, filtros y recomendaciones
Búsqueda de publicaciones y perfiles con filtros pertinentes. Implementación progresiva: búsqueda/filtros primero; recomendaciones personalizadas después, considerando intereses, habilidades, carrera y actividad, sujeto a definición de privacidad.

### RF-05 — Modalidad y ubicación
Permitir modalidad presencial, virtual o híbrida. Ubicación opcional según el tipo de publicación. Filtrar por modalidad y ubicación cuando existan esos datos.

### RF-06 — Denuncias, moderación y seguridad
- Las publicaciones aparecen inmediatamente, sujetas a controles preventivos básicos.
- Los usuarios pueden denunciar contenido o comportamientos.
- Administradores/moderadores revisan denuncias y pueden retirar contenido o aplicar medidas.
- Normas comunitarias contra estafas, engaños, acoso, amenazas, discriminación, contenido ilegal y spam.
- Sanciones progresivas según gravedad y reincidencia: advertencia, retiro de contenido, restricción temporal, suspensión y bloqueo definitivo.
- Bloqueo de usuarios, apelaciones, historial de moderación y controles antispam.
- Automatización básica para validaciones, spam, enlaces sospechosos y lenguaje potencialmente ofensivo. Las sanciones relevantes requieren revisión humana.
- No entrenar IA propia para el MVP.

Una denuncia no implica automáticamente que exista una infracción; debe revisarse el contexto.

### RF-07 — Administración y permisos
Administrador principal y moderadores delegados con permisos limitados. Administración separada por universidad/comunidad queda para una etapa futura. Definir matriz de permisos antes de implementar.

### RF-08 — Registro y autenticación
Registro mediante correo/contraseña o Google. Recuperación de contraseña y cierre de sesión. Credenciales gestionadas de forma segura. El correo institucional ESPOCH es opcional en el perfil y no obligatorio para registrarse.

### RF-09 — Notificaciones
Contemplar notificaciones internas, correo y push, configurables para evitar saturación. Prioridad inicial: internas y correo; push posteriormente. No asumir que push requiere aplicación móvil nativa.

### RF-10 — Mensajería y comunicación
Mensajería interna entre usuarios y posibilidad voluntaria de compartir contacto externo (correo, WhatsApp, etc.). Conversaciones vinculables a publicaciones. Proteger privacidad y prevenir spam/acoso.

### RF-11 — Gestión de eventos y participantes
Crear eventos con nombre, descripción, organizador, fecha/hora, modalidad y ubicación/enlace virtual. Permitir inscripción/cancelación, límite de participantes y lista de inscritos para el organizador. Otros usuarios ven solo el número de inscritos. Lista de espera, asistencia, certificados, valoraciones y recordatorios avanzados quedan fuera.

### RF-12 — Gestión de proyectos y colaboradores
Publicar descripción, objetivos, habilidades requeridas y número de colaboradores necesarios. Recibir solicitudes, aceptarlas/rechazarlas y actualizar estado: buscando colaboradores, en desarrollo o finalizado. Tareas, asignaciones, roles detallados y seguimiento avanzado quedan fuera.

### RF-13 — Gestión de comunidades
Espacio general y comunidades institucionales; ESPOCH como primera comunidad; capacidad de incorporar otras universidades y colaborar entre comunidades. Reglas de visibilidad/publicación cruzada pendientes.

## 7. Reglas de negocio iniciales

| ID | Regla |
|---|---|
| RN-01 | El registro no exige correo institucional. |
| RN-02 | El correo ESPOCH puede incluirse opcionalmente en el perfil. |
| RN-03 | Productos y servicios permiten contacto directo con el publicador. |
| RN-04 | La incorporación a proyectos requiere solicitud y decisión del responsable. |
| RN-05 | El organizador ve la lista completa de inscritos al evento. |
| RN-06 | Otros usuarios solo ven el número de inscritos. |
| RN-07 | Una denuncia requiere revisión contextual. |
| RN-08 | Las sanciones deben ser proporcionales a gravedad y reincidencia. |
| RN-09 | Los campos de experiencia/portafolio del perfil son opcionales. |
| RN-10 | Los estados iniciales de proyecto son los tres definidos en RF-12. |
| RN-11 | Se distinguen el espacio general y los espacios institucionales. |
| RN-12 | Modalidad y ubicación pueden ser opcionales según el tipo de publicación. |

## 8. Requisitos no funcionales iniciales

Son objetivos de calidad propuestos; no se han fijado umbrales ni tecnologías.

- **RNF-01 Seguridad:** proteger credenciales/sesiones; validar entradas; autorización en servidor; protección frente a abuso, fuerza bruta y spam; secretos fuera del repositorio.
- **RNF-02 Privacidad:** minimizar datos; restringir listas de inscritos y conversaciones; controlar exposición de contactos; definir retención y eliminación.
- **RNF-03 Escalabilidad:** iniciar con ESPOCH y permitir nuevas comunidades sin rediseñar el sistema.
- **RNF-04 Usabilidad:** interfaz clara, tipos diferenciados, búsqueda visible y diseño adaptable a escritorio/móvil.
- **RNF-05 Mantenibilidad:** separación de responsabilidades, módulos coherentes, documentación, pruebas y trazabilidad.
- **RNF-06 Disponibilidad/recuperación:** definir respaldos, disponibilidad objetivo y recuperación antes de producción; RPO/RTO pendientes.
- **RNF-07 Rendimiento:** feed, búsqueda y perfiles fluidos; métricas y pruebas de carga pendientes.
- **RNF-08 Accesibilidad:** contraste, teclado, etiquetas y semántica; objetivo WCAG por validar.
- **RNF-09 Compatibilidad:** navegadores modernos; web/PWA/nativa pendiente.
- **RNF-10 Observabilidad:** registrar errores y acciones administrativas sin exponer contraseñas, tokens o datos sensibles.

## 9. Alcance propuesto del MVP

### Incluido (propuesta para validar)
- Registro/autenticación.
- Perfil académico-profesional básico.
- Feed con tipos diferenciados.
- Crear, consultar y administrar los cuatro tipos de publicación.
- Comentarios e interacciones esenciales.
- Búsqueda y filtros básicos.
- Contacto/mensajería inicial acotada.
- Solicitudes para proyectos.
- Inscripción/cancelación de eventos.
- Espacio general y comunidad ESPOCH.
- Denuncias y moderación humana básica.
- Notificaciones internas y correo, si se confirma viabilidad.

### Posterior al MVP
- Recomendaciones personalizadas.
- Notificaciones push.
- Administración institucional avanzada.
- Gestión avanzada de tareas y proyectos.
- Lista de espera, asistencia, certificados y valoraciones.
- Analítica avanzada e indicadores.
- Pagos, carrito, contratación y logística.
- Aplicación móvil nativa si se justifica.

No asumir que todo lo incluido debe construirse en un solo lanzamiento: validar tiempo, equipo y recursos.

## 10. Diagramas conceptuales

### 10.1 Contexto
```mermaid
flowchart LR
    U[Estudiantes, docentes, investigadores y emprendedores]
    A[Administradores y moderadores]
    P((Plataforma comunitaria))
    E[Proveedor de autenticación]
    N[Correo y notificaciones]
    U <--> P
    A <--> P
    P <--> E
    P <--> N
```

### 10.2 Módulos
```mermaid
flowchart TB
    APP[Plataforma comunitaria]
    APP --> ID[Identidad y perfiles]
    APP --> COM[Comunidades]
    APP --> PUB[Publicaciones]
    APP --> DISC[Explorar / búsqueda]
    APP --> MSG[Conexiones y mensajería]
    APP --> MOD[Moderación y administración]
    APP --> NOT[Notificaciones]
    PUB --> PROD[Productos]
    PUB --> SERV[Servicios]
    PUB --> PROY[Proyectos]
    PUB --> EVT[Eventos]
    PROY --> SOL[Solicitudes de colaboración]
    EVT --> INS[Inscripciones]
```

### 10.3 Flujo de publicación
```mermaid
flowchart TD
    U[Usuario registrado] --> C[Crear publicación]
    C --> T{Seleccionar tipo}
    T --> P[Producto]
    T --> S[Servicio]
    T --> Y[Proyecto]
    T --> E[Evento]
    P --> F[Publicación visible]
    S --> F
    Y --> F
    E --> F
    F --> D[Feed / Explorar]
    D --> V[Consultar detalle]
    V --> A{Acción según tipo}
    A --> CP[Contactar vendedor/proveedor]
    A --> SP[Solicitar colaborar]
    A --> IE[Inscribirse]
    A --> CO[Comentar]
```

### 10.4 Solicitud de colaboración
```mermaid
flowchart TD
    U[Usuario consulta proyecto] --> S[Envía solicitud]
    S --> R[Responsable revisa]
    R --> D{Decisión}
    D -->|Aceptar| A[Solicitud aceptada]
    D -->|Rechazar| X[Solicitud rechazada]
    A --> P[Colaborador se incorpora]
```

### 10.5 Comunidades híbridas
```mermaid
flowchart TB
    P[Plataforma]
    P --> G[Espacio general]
    P --> E[Comunidad ESPOCH]
    P --> O[Otras universidades]
    G <--> E
    G <--> O
    E <--> O
```
Las conexiones representan la intención de colaboración; permisos y publicación cruzada están pendientes.

## 11. Decisiones pendientes

1. ¿Web adaptable, PWA, móvil nativa o combinación?
2. ¿Qué puede ver una persona sin iniciar sesión?
3. ¿Cómo se declara o verifica pertenencia institucional?
4. ¿Quién puede crear comunidades y gestionar membresías?
5. ¿Cuáles son los campos obligatorios de cada publicación?
6. ¿El feed será cronológico, por relevancia o mixto?
7. ¿Quién puede iniciar conversaciones y cuáles serán sus límites?
8. ¿Cómo se editan/eliminan comentarios y respuestas?
9. ¿Cómo se muestran y protegen los datos de contacto?
10. ¿Cuál es la matriz de permisos global y por comunidad?
11. ¿Qué eventos generan notificaciones y cómo se configuran?
12. ¿Qué criterios y controles tendrán las recomendaciones?
13. ¿Qué indicadores medirán contribución a los ODS?
14. ¿Cuántos integrantes, cuánto tiempo y qué presupuesto hay?
15. ¿Qué lenguaje, framework, base de datos, hosting y almacenamiento se utilizarán?

## 12. Riesgos

| Riesgo | Consecuencia | Mitigación |
|---|---|---|
| Alcance excesivo | MVP incompleto | Priorizar flujos esenciales |
| Falsa afiliación institucional | Pérdida de confianza | Diferenciar cuenta registrada de miembro verificado |
| Fraude o abuso | Daño a usuarios/reputación | Denuncias, moderación y controles preventivos |
| Exposición de datos | Riesgo de privacidad | Minimización y permisos |
| Complejidad multiuniversidad | Sobrecarga temprana | Diseñar extensibilidad e iniciar con ESPOCH |
| Impacto ODS no demostrable | No poder evaluar resultados | Definir indicadores |

## 13. Criterios generales de aceptación

La primera versión deberá permitir:
- Registro e inicio de sesión seguros.
- Perfil con campos opcionales.
- Crear y consultar los cuatro tipos de publicación.
- Identificar el tipo de publicación en el feed.
- Buscar y filtrar contenido.
- Ejecutar contacto, solicitud de colaboración e inscripción según el tipo.
- Mostrar lista de inscritos solo al organizador y el total al resto.
- Denunciar contenido y permitir revisión por moderador.
- Aplicar autorización en servidor.
- Diferenciar espacio general y comunidad ESPOCH.
- Probar flujos críticos y documentar despliegue.

Convertir estos criterios en pruebas verificables con escenarios concretos antes de liberar.

## 14. Etapas recomendadas

1. Validar requisitos y alcance del MVP.
2. Definir actores, casos de uso, historias y criterios de aceptación.
3. Diseñar navegación, wireframes y prototipo.
4. Definir arquitectura, datos, seguridad y despliegue.
5. Construir identidad, perfiles, comunidades y publicaciones.
6. Implementar búsqueda, interacciones, proyectos y eventos.
7. Completar moderación, notificaciones, auditoría y pruebas.
8. Ejecutar piloto ESPOCH, medir resultados y ajustar.
9. Preparar expansión a nuevas comunidades.

## 15. Glosario

- **Feed:** flujo de publicaciones.
- **Comunidad institucional:** espacio asociado a una universidad.
- **Espacio general:** espacio transversal no perteneciente a una sola universidad.
- **Publicador:** usuario responsable de una publicación.
- **Solicitud de colaboración:** petición para participar en un proyecto.
- **Moderador:** usuario con permisos delegados para revisar contenido.
- **MVP:** producto mínimo viable.
- **PWA:** aplicación web progresiva instalable en plataformas compatibles.

## 16. Estado del documento

Esta es una base preliminar consolidada a partir de las decisiones iniciales del responsable del proyecto. No sustituye validación con usuarios, análisis de viabilidad ni diseño técnico. Los elementos propuestos o pendientes deben tratarse como preguntas abiertas y no como requisitos aprobados.
