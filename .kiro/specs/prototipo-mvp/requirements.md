# Requisitos: Prototipo MVP de la Plataforma Comunitaria

## Introducción
Prototipo navegable de la plataforma comunitaria universitaria (comunidad inicial: ESPOCH) descrita en `Boveda/01 Vision y Alcance/Especificacion Original.md` (v0.1). Funciona en el navegador sin servidor: los datos son de ejemplo y se guardan en `localStorage`. Sirve para validar flujos, navegación y reglas de negocio antes de conectar Supabase (días 2 a 14).

**Supuestos del prototipo** (registrados para validar):
- S1. La sesión es simulada: se elige un usuario de demostración. No hay contraseñas.
- S2. Todo usuario con sesión ve el contenido de todas las comunidades. Para publicar en una comunidad institucional hay que haberse unido (pertenencia declarada, ADR-0005).
- S3. El visitante sin sesión es redirigido a «Entrar» (decisión pendiente 2 de la especificación).
- S4. El rol administrador principal se representa con el rol moderador.

**Fuera de alcance:** autenticación real, backend, mensajería en tiempo real, notificaciones, push, pagos, recomendaciones, lista de espera, certificados, apelaciones.

## Trazabilidad
| Requisito | Origen en la especificación |
|---|---|
| R1 Sesión simulada | RF-08 (simulado), RN-01 |
| R2 Navegación adaptable y accesible | RNF-04, RNF-08, sección 3 |
| R3 Feed con tipos diferenciados | Sección 3, RN-11, ADR-0007 |
| R4 Comunidades | RF-13, RN-11, ADR-0005 |
| R5 Productos y servicios | RF-01, RN-03, RNF-02 |
| R6 Proyectos y solicitudes | RF-01, RF-03, RF-12, RN-04, RN-10 |
| R7 Eventos e inscripciones | RF-11, RN-05, RN-06 |
| R8 Comentarios | RF-01 |
| R9 Crear publicación | RF-01, RF-05, RF-06, RN-12 |
| R10 Explorar y Eventos | RF-04 (búsqueda/filtros), RF-05 |
| R11 Perfil y Mi actividad | RF-02, RN-02, RN-09 |
| R12 Denuncias y moderación | RF-06, RF-07, RN-07, RN-08 |
| R13 Persistencia y reinicio de demo | Necesidad del prototipo |
| R14 PWA instalable | RNF-09, ADR-0002 |

## Requisitos

### R1: Sesión simulada
**Historia:** Como presentador de la demo, quiero entrar como distintos usuarios para mostrar los permisos de cada rol.

1. CUANDO una persona sin sesión abra cualquier ruta ENTONCES el sistema DEBERÁ redirigirla a la pantalla «Entrar».
2. CUANDO la persona elija un usuario de demostración ENTONCES el sistema DEBERÁ iniciar la sesión con ese usuario y llevarla al feed.
3. CUANDO el usuario elija «Cerrar sesión» ENTONCES el sistema DEBERÁ eliminar la sesión y volver a «Entrar».
4. MIENTRAS haya sesión, el sistema DEBERÁ mostrar el nombre del usuario actual y permitir cambiar de usuario.
5. El sistema DEBERÁ indicar de forma visible que la sesión es simulada.

### R2: Navegación adaptable y accesible
**Historia:** Como usuario, quiero moverme entre secciones en el móvil y en el escritorio.

1. El sistema DEBERÁ ofrecer las secciones Inicio, Explorar, Crear, Eventos, Comunidades y Perfil.
2. MIENTRAS la pantalla sea estrecha (< 768 px), el sistema DEBERÁ mostrar la navegación como barra inferior; en pantallas anchas, como barra lateral.
3. MIENTRAS el usuario actual sea moderador, el sistema DEBERÁ mostrar también la sección Moderación.
4. El sistema DEBERÁ usar elementos semánticos (`nav`, `main`, `header`), etiquetas en todos los campos y foco visible al navegar con teclado.
5. CUANDO se abra una ruta inexistente ENTONCES el sistema DEBERÁ mostrar una página «No encontrado» con enlace al inicio.

### R3: Feed con tipos diferenciados
**Historia:** Como usuario, quiero ver las publicaciones recientes y distinguir de qué tipo es cada una.

1. El sistema DEBERÁ mostrar las publicaciones activas en orden cronológico descendente.
2. El sistema DEBERÁ mostrar en cada tarjeta una insignia con el tipo (Producto, Servicio, Proyecto, Evento) con texto y color distintos.
3. El sistema DEBERÁ permitir filtrar el feed por espacio: Todo, Espacio general o ESPOCH.
4. CUANDO se elija un espacio ENTONCES el sistema DEBERÁ mostrar solo las publicaciones de ese espacio.
5. El sistema NO DEBERÁ mostrar publicaciones retiradas por moderación.
6. SI no hay publicaciones para el filtro ENTONCES el sistema DEBERÁ mostrar un mensaje de estado vacío.

### R4: Comunidades
**Historia:** Como usuario, quiero declarar mi pertenencia a la ESPOCH y distinguirla del espacio general.

1. El sistema DEBERÁ mostrar el espacio general y las comunidades institucionales con su número de miembros.
2. CUANDO el usuario pulse «Unirme» en una comunidad institucional ENTONCES el sistema DEBERÁ registrar su pertenencia como declarada (no verificada).
3. CUANDO el usuario pulse «Salir» ENTONCES el sistema DEBERÁ retirar su pertenencia.
4. El espacio general DEBERÁ estar disponible para todos sin unirse.
5. El sistema DEBERÁ mostrar el aviso «Pertenencia declarada, no verificada» en las comunidades institucionales.

### R5: Productos y servicios
**Historia:** Como usuario, quiero consultar un producto o servicio y contactar a quien lo ofrece.

1. El sistema DEBERÁ mostrar el detalle: título, descripción, categoría, autor, comunidad, modalidad y ubicación si existen; en productos, el precio o «Consultar precio» y la disponibilidad; en servicios, habilidades y condiciones.
2. CUANDO un usuario pulse «Contactar» Y el publicador haya autorizado mostrar su contacto ENTONCES el sistema DEBERÁ mostrar los medios de contacto del publicador.
3. SI el publicador no autorizó mostrar su contacto ENTONCES el sistema DEBERÁ indicar que el contacto no es público y no mostrarlo.
4. El publicador y el moderador DEBERÁN poder ver siempre el contacto.

### R6: Proyectos y solicitudes de colaboración
**Historia:** Como estudiante, quiero solicitar colaborar en un proyecto; como responsable, quiero decidir quién entra.

1. El sistema DEBERÁ mostrar objetivos, habilidades requeridas, colaboradores necesarios, colaboradores aceptados y estado (Buscando colaboradores, En desarrollo, Finalizado).
2. CUANDO un usuario que no es el responsable envíe una solicitud con mensaje ENTONCES el sistema DEBERÁ crearla con estado «pendiente».
3. SI el usuario ya tiene una solicitud pendiente o aceptada en ese proyecto ENTONCES el sistema DEBERÁ impedir otra e informar el motivo.
4. SI el proyecto no está en «Buscando colaboradores» ENTONCES el sistema DEBERÁ impedir nuevas solicitudes.
5. MIENTRAS el usuario sea el responsable, el sistema DEBERÁ mostrar las solicitudes con opciones Aceptar y Rechazar.
6. CUANDO el responsable acepte o rechace una solicitud pendiente ENTONCES el sistema DEBERÁ actualizar su estado.
7. SI quien intenta decidir no es el responsable ENTONCES el sistema DEBERÁ rechazar la acción.
8. MIENTRAS el usuario sea el responsable, el sistema DEBERÁ permitir cambiar el estado del proyecto entre los tres estados de RN-10.
9. El responsable NO DEBERÁ poder solicitar colaborar en su propio proyecto.

### R7: Eventos e inscripciones
**Historia:** Como usuario, quiero inscribirme a eventos; como organizador, quiero saber quién viene.

1. El sistema DEBERÁ mostrar nombre, descripción, organizador, fecha y hora, modalidad, ubicación o enlace virtual, cupo si existe y número de inscritos.
2. CUANDO un usuario pulse «Inscribirme» Y haya cupo ENTONCES el sistema DEBERÁ registrar la inscripción.
3. SI el cupo está lleno ENTONCES el sistema DEBERÁ impedir la inscripción e indicar «Cupo lleno».
4. SI el usuario ya está inscrito ENTONCES el sistema DEBERÁ ofrecer «Cancelar inscripción» en lugar de inscribirse.
5. CUANDO el usuario cancele ENTONCES el sistema DEBERÁ eliminar su inscripción y liberar el cupo.
6. SI el evento ya ocurrió ENTONCES el sistema DEBERÁ impedir nuevas inscripciones.
7. MIENTRAS el usuario sea el organizador, el sistema DEBERÁ mostrar la lista completa de inscritos (RN-05).
8. MIENTRAS el usuario no sea el organizador, el sistema DEBERÁ mostrar solo el número de inscritos y ningún dato personal (RN-06).
9. El organizador NO DEBERÁ poder inscribirse en su propio evento.

### R8: Comentarios
**Historia:** Como usuario, quiero comentar cualquier publicación.

1. CUANDO un usuario envíe un comentario no vacío ENTONCES el sistema DEBERÁ añadirlo con autor y fecha.
2. SI el comentario está vacío o supera 500 caracteres ENTONCES el sistema DEBERÁ rechazarlo con un mensaje.
3. El sistema DEBERÁ mostrar los comentarios del más antiguo al más reciente.

### R9: Crear publicación
**Historia:** Como usuario, quiero publicar un producto, servicio, proyecto o evento.

1. El sistema DEBERÁ pedir primero el tipo y después mostrar los campos de ese tipo.
2. El sistema DEBERÁ exigir título (3 a 100 caracteres), descripción (10 a 2000), categoría y espacio en todos los tipos.
3. El sistema DEBERÁ permitir modalidad presencial, virtual o híbrida. SI la modalidad es presencial o híbrida en un evento ENTONCES DEBERÁ exigir ubicación; SI es virtual o híbrida ENTONCES DEBERÁ exigir un enlace `https://`.
4. En eventos el sistema DEBERÁ exigir fecha y hora futuras y permitir cupo opcional entero mayor que 0.
5. En proyectos el sistema DEBERÁ exigir objetivos y colaboradores necesarios (1 a 50).
6. En productos el precio DEBERÁ ser opcional y no negativo; vacío significa «Consultar precio».
7. SI hay errores ENTONCES el sistema DEBERÁ mostrarlos junto a cada campo, asociados con `aria-describedby`.
8. SI el espacio elegido es una comunidad institucional a la que el usuario no pertenece ENTONCES el sistema DEBERÁ impedir publicar allí.
9. CUANDO la publicación sea válida ENTONCES el sistema DEBERÁ guardarla, hacerla visible de inmediato y abrir su detalle.
10. El sistema DEBERÁ permitir al publicador elegir si su contacto es visible (por defecto: no).

### R10: Explorar y Eventos
**Historia:** Como usuario, quiero encontrar publicaciones por texto y filtros, y ver los próximos eventos.

1. CUANDO el usuario escriba un texto ENTONCES el sistema DEBERÁ mostrar las publicaciones cuyo título, descripción o categoría lo contengan, sin distinguir mayúsculas ni tildes.
2. El sistema DEBERÁ permitir combinar filtros por tipo, categoría, modalidad y espacio.
3. El sistema DEBERÁ excluir publicaciones retiradas de los resultados.
4. La sección Eventos DEBERÁ listar los eventos futuros del más próximo al más lejano, y aparte los pasados.

### R11: Perfil y Mi actividad
**Historia:** Como usuario, quiero un perfil académico-profesional y ver mi actividad.

1. El sistema DEBERÁ permitir editar nombre, biografía, carrera, habilidades, intereses, experiencia, portafolio, correo ESPOCH, correo de contacto y WhatsApp.
2. El sistema DEBERÁ exigir solo el nombre; el resto es opcional (RN-09, RN-02).
3. SI el correo ESPOCH no está vacío Y no termina en `@espoch.edu.ec` ENTONCES el sistema DEBERÁ indicar el error.
4. El sistema DEBERÁ mostrar en Mi actividad: mis publicaciones, solicitudes enviadas con su estado, solicitudes recibidas pendientes e inscripciones.
5. El sistema DEBERÁ permitir ver el perfil público de otro usuario sin sus datos de contacto.

### R12: Denuncias y moderación
**Historia:** Como usuario, quiero denunciar contenido indebido; como moderador, quiero revisarlo.

1. CUANDO un usuario denuncie una publicación ajena con un motivo (estafa, engaño, acoso, amenaza, discriminación, contenido ilegal, spam, otro) ENTONCES el sistema DEBERÁ registrar la denuncia como pendiente, sin retirar el contenido (RN-07).
2. El sistema NO DEBERÁ permitir denunciar una publicación propia ni denunciarla dos veces el mismo usuario mientras esté pendiente.
3. MIENTRAS el usuario no sea moderador, el sistema DEBERÁ impedir el acceso a la cola de moderación.
4. MIENTRAS el usuario sea moderador, el sistema DEBERÁ mostrar las denuncias pendientes con la publicación y el motivo.
5. CUANDO el moderador elija Descartar, Advertir o Retirar contenido ENTONCES el sistema DEBERÁ resolver la denuncia y registrar la acción en el historial con moderador, fecha y nota.
6. CUANDO la acción sea Retirar ENTONCES la publicación DEBERÁ dejar de aparecer en el feed, la búsqueda y Eventos.
7. CUANDO la acción sea Advertir ENTONCES el sistema DEBERÁ sumar una advertencia al autor (sanción progresiva, RN-08).
8. El sistema DEBERÁ mostrar el historial de moderación al moderador.

### R13: Persistencia y reinicio de demo
1. El sistema DEBERÁ cargar datos de ejemplo la primera vez: 4 usuarios, 2 espacios y al menos 12 publicaciones repartidas entre los cuatro tipos y los dos espacios.
2. El sistema DEBERÁ conservar los cambios al recargar la página.
3. CUANDO el usuario pulse «Reiniciar demo» y confirme ENTONCES el sistema DEBERÁ restaurar los datos de ejemplo.
4. SI los datos guardados están dañados o son de otra versión ENTONCES el sistema DEBERÁ restaurar los datos de ejemplo.
5. Las pantallas DEBERÁN acceder a los datos solo a través de la interfaz `Repositorio`.

### R14: PWA instalable
1. El sistema DEBERÁ incluir un manifiesto con nombre, colores e iconos de 192 y 512 px.
2. El sistema DEBERÁ registrar un service worker que permita abrir la interfaz sin conexión después de la primera visita.
3. CUANDO se recargue una ruta interna en producción ENTONCES el hosting DEBERÁ servir `index.html` (sin error 404).
