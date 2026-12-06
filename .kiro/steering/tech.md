# Tecnología

Decisiones en `Boveda/05 Decisiones/` (ADR-0002 a ADR-0007).

- **Plataforma:** web adaptable + PWA.
- **Frontend:** React + TypeScript + Vite, Tailwind v4 (`@tailwindcss/vite`), React Router.
- **Pruebas:** Vitest + Testing Library + jsdom. Reglas de negocio con TDD en `app/src/domain`.
- **Calidad:** ESLint (`npm run lint`).
- **PWA:** `vite-plugin-pwa`.
- **Datos:** prototipo con `localStorage` detrás de la interfaz `Repositorio`. Backend futuro: Supabase (propuesta).
- **Hosting:** Vercel, Root Directory `app`.
- **Diseño:** identidad «La Minga» (`Boveda/04 Diseno/Direccion Visual - La Minga.md`). Usar los tokens de `app/src/index.css` (`noche`, `amaranto`, `lila`, `brote`, `paramo`, `alerta`), la utilidad `titular` para títulos, iconos de `lucide-react` (nunca emojis) y `motion/react` solo para animaciones que respondan a una acción. Skill del proyecto: `.kiro/skills/frontend-design`.
- **Nombre:** OKa! (`app/src/components/marca.ts`). Modo claro y oscuro: usar siempre los tokens semánticos (`papel`, `tinta` vía `noche`, `lila`…) y los fijos (`carbon`, `nube`, `brote`) para bloques que no cambian.
- **Skills de diseño:** `.kiro/skills/frontend-design` y `.kiro/skills/maximalist-design`.
- **Figma:** archivo «OKa! - Prototipo web» (https://www.figma.com/design/DKfaKoRbtlv9gYEnA5sA0S): variables Claro/Oscuro, componentes y 9 pantallas.

Comandos (desde `app/`; en PowerShell usar `npm.cmd` si la política de ejecución bloquea `npm.ps1`):
- `npm run dev` · `npm run test` · `npm run lint` · `npm run build` · `npm run preview`

Reglas:
- Instalar dependencias solo en `app/`, nunca globales sin preguntar.
- Secretos en `app/.env.local` (ignorado por git).
- Las reglas de negocio se validan dentro del repositorio, no solo en la UI.
- No hacer `git push` ni desplegar: el usuario lo hace para practicar.
