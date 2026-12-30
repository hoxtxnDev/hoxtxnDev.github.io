# hoxtxnDev — Portfolio

Portafolio técnico editorial en **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** y **Framer Motion**, configurado con exportación estática (`output: "export"`) para GitHub Pages.

## Desarrollo local

```bash
npm install
npm run dev    # http://localhost:3000
npm run lint   # ESLint + TypeScript checks
npm run build  # Genera exportación estática en ./out
```

## Media pendiente

Todas las capturas y clips se gestionan a través de `src/components/MediaSlot.tsx`. Para reemplazar un placeholder:

1. Coloca el archivo en `public/media/` (por ejemplo `public/media/hxscan-cover.png` o `public/media/showreel.mp4`).
2. Actualiza `coverSrc`, `reelSrc` o `gallery[].src` en `src/data/projects.ts` con la ruta `/media/nombre-archivo.ext`.
