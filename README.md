# hoxtxnDev.github.io

Sitio personal, portafolio y bitácora técnica de **hoxtxnDev**, construido en **Astro** estático puro con estética *Midnight Terminal 1986 × Pip-Boy*.

## Comandos locales

```bash
npm install
npm run dev      # Servidor local en http://localhost:4321
npm run build    # Genera la salida estática en ./dist
npm run preview  # Previsualiza la compilación estática
```

## Estructura rápida

- `src/layouts/BaseLayout.astro`: cabecera, navegación, botón CRT, filtro retro y marca de agua ASCII.
- `src/styles/theme.css`: variables CSS para los modos `1986`, `pipboy` y `clean`, opacidad de scanlines y ruido.
- `src/pages/writeups/*.md`: agrega un nuevo `.md` con `layout: ../../layouts/BaseLayout.astro` y aparecerá automáticamente en `/` y `/writeups/`.
- `public/api/nodes.json`: fuente única de nodos/labs consumida por `/labs/` y por el comando `scan` en `/terminal/`.
