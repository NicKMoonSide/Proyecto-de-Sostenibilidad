# OKa! · Plataforma Comunitaria Universitaria (ESPOCH)

Prototipo navegable de una plataforma para publicar **productos, servicios, proyectos y eventos** de la comunidad universitaria. Es una web adaptable instalable como PWA. Los datos son de ejemplo y se guardan en el navegador (`localStorage`); todavía no hay servidor.

Desarrollo con Spec-Driven Development en Kiro: `.kiro/specs/prototipo-mvp/`.

## Estructura
```
Proyecto Sostenibilidad/     ← abrir en Kiro / VS Code
├─ .kiro/steering/           contexto para Kiro
├─ .kiro/specs/prototipo-mvp requirements.md · design.md · tasks.md
├─ Boveda/                   documentación (abrir en Obsidian)
└─ app/                      código React + Vite + TypeScript
```
Detalle: `Boveda/03 Arquitectura/Estructura del Repositorio.md`.

## Ejecutar en local
Requisitos: Node.js 20 o superior.

```powershell
cd app
npm install
npm run dev        # http://localhost:5173
```
En PowerShell, si aparece «la ejecución de scripts está deshabilitada», usa `npm.cmd` en lugar de `npm`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run test` | Pruebas (Vitest) |
| `npm run lint` | ESLint |
| `npm run build` | Comprueba tipos y genera `dist/` con la PWA |
| `npm run preview` | Sirve `dist/` en http://localhost:4173 |

## Usuarios de demostración
| Usuario | Para mostrar |
|---|---|
| **Ana Paredes** (estudiante, ESPOCH) | Contactar, solicitar colaborar, inscribirse, denunciar |
| **Carlos Guamán** (docente, ESPOCH) | Organizador del «Taller de Python» (ve la lista de inscritos); responsable de la «App de reciclaje» (acepta solicitudes) |
| **Lucía Andrade** (emprendedora, sin comunidad) | Unirse a ESPOCH para poder publicar allí; responsable del «Huerto urbano» |
| **Marco Vera** (moderador) | Cola de denuncias e historial |

«Reiniciar demo» (pantalla Entrar o Perfil) restaura los datos de ejemplo.

## Guion de la demo (unos 5 minutos)
1. **Entrar como Ana.** El feed muestra los cuatro tipos con insignia y color. Alterna *Todo / Espacio general / ESPOCH*.
2. **Calculadora → Contactar:** se ve el contacto (autorizado). **Mermelada → Contactar:** el contacto no es público.
3. **App de reciclaje:** Ana ya tiene una solicitud pendiente. **Huerto urbano:** envía una solicitud con un mensaje.
4. **Taller de Python:** Ana ya está inscrita y solo ve el número de inscritos (2 de 3 cupos), no los nombres.
5. **«¡¡Gana 500 USD…!!» → Denunciar** (motivo: estafa). El contenido sigue visible hasta que lo revise un moderador.
6. **Cambiar usuario → Carlos.** En el Taller ve la lista de inscritos. En la App de reciclaje acepta la solicitud de Ana.
7. **Cambiar usuario → Lucía.** En el Huerto acepta la solicitud de Ana. En Crear, ESPOCH aparece bloqueado; en Comunidades se une a ESPOCH. Crea un evento con cupo y aparece en el feed y en Eventos.
8. **Cambiar usuario → Marco.** En el Taller se inscribe: el cupo queda 3 de 3 y nadie más puede inscribirse. En Moderación retira la publicación fraudulenta; desaparece del feed y queda en el historial.
9. **Explorar:** busca «taller» con el filtro *Virtual*.
10. En el celular: abrir la URL y **Instalar app** (PWA).

## Despliegue
Guía paso a paso para subir a GitHub y publicar en Vercel: `Boveda/07 Operaciones/Guia - Subir a GitHub y desplegar en Vercel.md`.

## Decisiones
ADR en `Boveda/05 Decisiones/`: plataforma web + PWA, stack, Supabase (propuesta), pertenencia declarada, hosting en Vercel y feed cronológico.
