# Tecnología

Decisiones en `Boveda/05 Decisiones/` (ADR-0002 a ADR-0007).

- **Plataforma:** web adaptable + PWA.
- **Frontend:** React + TypeScript + Vite, Tailwind v4 (`@tailwindcss/vite`), React Router.
- **Pruebas:** Vitest + Testing Library + jsdom. Reglas de negocio con TDD en `app/src/domain`.
- **Calidad:** ESLint (`npm run lint`).
- **PWA:** `vite-plugin-pwa`.
- **Datos:** prototipo con `localStorage` detrás de la interfaz `Repositorio`. Backend futuro: Supabase (propuesta).
- **Hosting:** Vercel, Root Directory `app`.

Comandos (desde `app/`; en PowerShell usar `npm.cmd` si la política de ejecución bloquea `npm.ps1`):
- `npm run dev` · `npm run test` · `npm run lint` · `npm run build` · `npm run preview`

Reglas:
- Instalar dependencias solo en `app/`, nunca globales sin preguntar.
- Secretos en `app/.env.local` (ignorado por git).
- Las reglas de negocio se validan dentro del repositorio, no solo en la UI.
- No hacer `git push` ni desplegar: el usuario lo hace para practicar.
