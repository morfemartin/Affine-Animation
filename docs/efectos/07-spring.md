# 07 · Entradas escalonadas con física (spring)

**Qué es:** los elementos entran uno tras otro con una física de resorte: llegan, se pasan un poco y se asientan. Lo usamos en las ramas del mapa mental y en las tarjetas del Kanban.

**Qué le demuestra al cliente:** el pulido que separa un video premium de uno hecho con plantillas.

## Cómo se ve

| Tiempo | Qué pasa |
| --- | --- |
| 31–35 s | Desde "Launch v2.0" crecen 4 ramas, una cada 4 frames; cada nodo entra con escala 0 → 1 y un rebote leve. |
| 35–37 s | Las ramas se vuelven filas de tabla; la vista cambia a Kanban con las columnas entrando de izquierda a derecha. |
| 37–40 s | Las tarjetas se deslizan a Done una tras otra; "Launch day · Dec 12" llega última y se resalta con el acento. |

## Cómo se construye

1. `spring({frame: frame - start - i * 4, fps, config: {damping: 12, stiffness: 120}})` para cada elemento `i`.
2. Las líneas del mapa mental se dibujan con `evolvePath` de `@remotion/paths` justo antes de que aparezca su nodo.
3. El movimiento de tarjetas entre columnas es un FLIP (ver ficha 03) con spring en vez de easing.

## Referencias

- `spring` y `measureSpring` de Remotion.
- `/remotion-markup` (animaciones y timing).
