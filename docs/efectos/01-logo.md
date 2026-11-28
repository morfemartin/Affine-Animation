# 01 · Animación de logo

**Qué es:** las notas, bloques y tarjetas que vimos durante la historia viajan al centro y se funden en el logo de AFFiNE. Cierra el arco: todas las formas de la idea terminan en un solo espacio.

**Qué le demuestra al cliente:** que también animamos su marca. Es lo primero que muchos piden ("2D Logo Reveal" aparece como skill en los trabajos de UpWork).

## Segundo a segundo (40–45 s)

| Tiempo | Qué pasa |
| --- | --- |
| 40,0–41,5 s | Zoom out final; todas las piezas del lienzo se reducen a puntos y rectángulos simples. |
| 41,5–43,0 s | Las formas vuelan al centro con trayectoria curva y se transforman (morph) en las partes del logo. |
| 43,0–44,0 s | El logo se asienta con un leve rebote y un barrido de luz de izquierda a derecha. |
| 44,0–45,0 s | Aparece debajo la línea "One space for every shape of an idea." y la URL. |

## Cómo se construye

1. Vectorizar el logo de AFFiNE en SVG separado por partes (cada trazo es una capa).
2. Para cada pieza de la historia, definir su forma simple de partida (rectángulo con esquinas redondeadas).
3. Interpolar el trazo de partida al trazo final con `interpolatePath` de `@remotion/paths` (o `flubber` si los trazos tienen distinto número de puntos).
4. Mover cada pieza por una curva Bézier y escalonar las salidas 2–3 frames entre sí.
5. Barrido de luz: un `linearGradient` animado dentro de una máscara con la forma del logo.

## Referencias

- `@remotion/paths`: `interpolatePath`, `evolvePath` (dibujar el trazo).
- [flubber](https://github.com/veltman/flubber) para morphs entre formas muy distintas.
- Alternativa: animar el logo en After Effects y exportarlo con Bodymovin a Lottie (`@remotion/lottie`).

## Riesgos

- Uso de la marca: la pieza dice "concepto no oficial"; no se altera el diseño del logo, solo se anima.
