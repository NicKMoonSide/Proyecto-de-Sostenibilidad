# Estructura del repositorio

Detalle y diagrama: `Boveda/03 Arquitectura/Estructura del Repositorio.md`.

```
Proyecto Sostenibilidad/     ← abrir en Kiro / VS Code
├─ .kiro/steering/           contexto permanente
├─ .kiro/specs/<spec>/       requirements.md · design.md · tasks.md
├─ Boveda/                   documentación (Obsidian). Sin código.
└─ app/                      código (npm aquí)
   └─ src/
      ├─ app/                router, layout, contextos de sesión y datos
      ├─ domain/             tipos y reglas puras (+ *.test.ts)
      ├─ data/               Repositorio, LocalStorageRepo, seed
      ├─ features/<area>/    páginas por área
      └─ components/         UI reutilizable
```

Convenciones:
- Nombres de dominio en español (`Publicacion`, `Solicitud`), sin tildes en identificadores.
- `domain/` no importa React ni `data/`.
- Las páginas acceden a datos solo con `useDatos()` → `Repositorio`.
- Tests junto al archivo: `algo.test.ts(x)`.
