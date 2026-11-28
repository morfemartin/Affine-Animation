# Proyecto de video (Remotion)

```bash
cd video
npm install
npm run studio      # vista previa en el navegador
npm run render      # render del trailer 16:9 a out/
```

Composiciones: `Trailer` (1920×1080, 45 s), `Vertical` (1080×1920, 20 s), `Square` (1080×1080, 15 s).

Las reglas comunes (easing, springs, fps) están en `src/theme.ts`. Las fichas de cada efecto están en `docs/efectos/`.

## Skills del agente

Las skills oficiales de Remotion están instaladas en la raíz del repo (`.agents/skills/`, enlazadas en `.claude/skills/` para Claude Code). Actualizar con `npx skills update`.
