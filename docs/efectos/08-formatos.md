# 08 · Adaptación de formato + subtítulos

**Qué es:** el mismo trailer re-compuesto para 16:9, 9:16 y 1:1, con subtítulos y textos que se reacomodan solos. No es un recorte: cada formato tiene su propio encuadre.

**Qué le demuestra al cliente:** el sistema que le ahorra rehacer el video para cada red, y la razón para contratarnos cada mes. Los trabajos de UpWork de 2.500 $ piden "social cuts" y subtítulos.

## Cómo se ve

| Formato | Tamaño | Duración | Cambios |
| --- | --- | --- | --- |
| 16:9 | 1920×1080 | 45 s | Versión principal. |
| 9:16 | 1080×1920 | 20 s | La UI ocupa el tercio central; la palabra cinética va arriba; zooms más cerrados. |
| 1:1 | 1080×1080 | 15 s | Solo el despliegue. |
| Español | 1920×1080 | 45 s | Mismos planos; textos de `i18n/es.json`. |

## Cómo se construye

1. Una `<Composition>` de Remotion por formato que reutiliza las mismas escenas.
2. `useVideoConfig()` para saber ancho y alto, y un objeto `layout[formato]` con posiciones de cámara y texto.
3. Textos en `i18n/en.json` y `i18n/es.json`; cambiar idioma es cambiar un parámetro del render.
4. Subtítulos con `@remotion/captions` (aunque no hay voz, sirven para la tarjeta final y la versión con locución futura).
5. Render de todo con un script: `npx remotion render <composición>` por formato.

## Referencias

- `/remotion-render`, `/remotion-captions`.
