---
tipo: guia
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
herramientas: [Git, GitHub, Vercel]
tags: [operaciones, despliegue, github, vercel, guia]
---
# Guía: subir a GitHub y desplegar en Vercel

> [!summary] TL;DR
> El repositorio local ya tiene todos los commits. Tú creas un repositorio **vacío** en GitHub, lo conectas con `git remote add`, haces `git push` y lo importas en Vercel con **Root Directory = `app`**. Después, cada `push` a `main` publica solo.

Decisión: [[ADR-0006 Hosting Vercel]].

## Flujo
```mermaid
flowchart LR
    L[Repo local<br/>Proyecto Sostenibilidad] -->|git push| G[GitHub<br/>rama main]
    G -->|webhook| V[Vercel<br/>npm install + npm run build en app/]
    V --> U[URL pública<br/>*.vercel.app]
    G -.otra rama o PR.-> P[URL de vista previa]
```

## 0. Antes de subir: comprobar que todo pasa
```powershell
cd "C:\Users\Reset\Documents\Proyecto Sostenibilidad\app"
npm.cmd run lint
npm.cmd run test
npm.cmd run build
cd ..
git status        # debe decir "nothing to commit, working tree clean"
```

## 1. Crear el repositorio en GitHub
1. Entra en https://github.com/new.
2. **Repository name:** por ejemplo `plataforma-comunitaria`.
3. **Visibility:** *Private* (recomendado por ahora).
4. **No marques nada** en *Initialize this repository with*: ni README, ni .gitignore, ni licencia.
   > [!warning] Si GitHub crea archivos, tu primer `push` será rechazado porque las historias no coinciden.
5. Pulsa **Create repository** y copia la URL HTTPS: `https://github.com/<tu-usuario>/plataforma-comunitaria.git`.

## 2. Conectar y subir
Desde la raíz del proyecto:
```powershell
cd "C:\Users\Reset\Documents\Proyecto Sostenibilidad"
git remote add origin https://github.com/<tu-usuario>/plataforma-comunitaria.git
git remote -v                 # comprueba la URL
git push -u origin main
```
- La primera vez Git abrirá el navegador para iniciar sesión en GitHub (Git Credential Manager). No guardes tokens en ningún archivo del proyecto.
- `-u` deja `main` enlazada con `origin/main`; después basta con `git push`.

## 3. Importar en Vercel
1. Entra en https://vercel.com e inicia sesión **con GitHub** (plan *Hobby*, gratuito).
2. **Add New… → Project** → autoriza a Vercel a ver el repositorio → **Import**.
3. Configuración:

| Campo | Valor |
|---|---|
| Framework Preset | Vite (lo detecta solo) |
| **Root Directory** | **`app`** ← pulsa *Edit* y elígelo |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Environment Variables | Ninguna por ahora |

4. **Deploy.** En un minuto aproximado obtienes una URL `https://<proyecto>.vercel.app`.

El archivo `app/vercel.json` reescribe todas las rutas a `index.html`, para que recargar `/eventos` no dé 404.

## 4. Verificar
- [ ] La URL abre la pantalla «Entrar».
- [ ] Entra como Ana, abre un evento y **recarga la página (F5)**: no debe salir 404.
- [ ] En el celular (Chrome Android): menú ⋮ → **Instalar app** / **Añadir a pantalla de inicio**.
- [ ] Con la app instalada, activa el modo avión y ábrela: la interfaz carga (los datos están en el dispositivo).
- [ ] Haz un cambio pequeño, `git commit` y `git push`: Vercel publica una nueva versión sola (pestaña *Deployments*).

## Problemas comunes
| Síntoma | Causa | Solución |
|---|---|---|
| `! [rejected] main -> main (fetch first)` | El repo de GitHub no estaba vacío | `git pull origin main --allow-unrelated-histories`, resolver conflictos y `git push`; o borrar y recrear el repo vacío |
| `remote origin already exists` | Ya se agregó antes | `git remote set-url origin <url>` |
| Vercel: `Could not read package.json` | Root Directory no es `app` | Settings → General → Root Directory = `app` → Redeploy |
| 404 al recargar una ruta | Falta `vercel.json` en `app/` | Verificar que está en el commit |
| La app no se actualiza en el celular | Service worker con la versión anterior | Cerrar y volver a abrir la app; se actualiza sola (`autoUpdate`) |

## Cómo revertir
- **Despliegue roto:** en Vercel → *Deployments* → versión anterior → **Promote to Production** (instantáneo).
- **Quitar el remoto local:** `git remote remove origin`.
- **Retirar la app:** Vercel → Settings → *Delete Project*. Borrar el repositorio en GitHub → Settings → *Delete this repository*.

## Más adelante: Cloudflare Pages
Alternativa para aprender (permite uso comercial en el plan gratuito):
1. Crear `app/public/_redirects` con `/* /index.html 200`.
2. Cloudflare → Workers & Pages → *Create* → *Pages* → conectar GitHub.
3. Root directory `app`, build `npm run build`, output `dist`.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
