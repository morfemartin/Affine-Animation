# Fichas de efectos

Una ficha por efecto: qué es, cómo se ve segundo a segundo, cómo se construye en código y qué librerías o skills lo hacen más fácil.

| # | Efecto | Ficha | Dónde va |
| --- | --- | --- | --- |
| 1 | Animación de logo | [01-logo.md](01-logo.md) | Cierre 40–45 s |
| 2 | Tipografía cinética | [02-tipografia-cinetica.md](02-tipografia-cinetica.md) | 4–40 s |
| 3 | Transición morph | [03-morph.md](03-morph.md) | 11–20 s |
| 4 | Cámara 2.5D sobre la UI | [04-camara-25d.md](04-camara-25d.md) | 11–20 s |
| 5 | Zoom de foco | [05-zoom-foco.md](05-zoom-foco.md) | 29–35 s |
| 6 | Cursor y microinteracciones | [06-cursor.md](06-cursor.md) | 4–11 s, 29–31 s |
| 7 | Entradas con física (spring) | [07-spring.md](07-spring.md) | 31–40 s |
| 8 | Adaptación de formato + subtítulos | [08-formatos.md](08-formatos.md) | Paquete de cortes |

## Stack recomendado

| Pieza | Herramienta | Por qué |
| --- | --- | --- |
| Motor de video | [Remotion](https://www.remotion.dev/) (React → MP4) | Todo es código: cada cambio de texto, idioma o formato se re-renderiza sin re-animar. |
| Captura de la UI real | Playwright (ya lo usamos en Arrive Aruba) | Capturas nítidas de AFFiNE a 2× en cada estado del guion. |
| Morph de formas SVG | `@remotion/paths` o [flubber](https://github.com/veltman/flubber) | Interpola un trazo en otro (logo, tarjetas). |
| Desenfoque de movimiento | `@remotion/motion-blur` | Da peso a los movimientos rápidos de cámara. |
| Subtítulos | `@remotion/captions` | Subtítulos animados por palabra. |
| Fuentes | `@remotion/google-fonts` | Carga la tipografía sin saltos. |

## Skills para el agente

Remotion publica skills oficiales para agentes como Claude Code ([remotion.dev/skills](https://remotion.dev/skills)). Se instalan dentro del proyecto con:

```bash
npx remotion skills add
```

Las que usaremos:
- `/remotion-best-practices`: reúne todas las demás.
- `/remotion-markup`: animaciones, layout, tipografía, efectos y timing.
- `/remotion-captions`: subtítulos.
- `/remotion-render`: render de cada formato.
- `/remotion-studio`: vista previa para revisar.

## Reglas comunes a todos los efectos

- 30 fps, render a 1920×1080 (16:9), 1080×1920 (9:16) y 1080×1080 (1:1).
- Una sola curva de easing para todo el trailer: `Easing.bezier(0.16, 1, 0.3, 1)` (salida suave tipo "expo out").
- Springs con la misma base: `{damping: 200}` para movimientos de UI y `{damping: 12, stiffness: 120}` solo donde queremos rebote.
- Un solo color de acento. Ningún efecto inventa colores nuevos.
