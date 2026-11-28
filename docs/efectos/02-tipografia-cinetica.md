# 02 · Tipografía cinética de una línea

**Qué es:** cada acto se nombra con una sola palabra grande (Write. Draw. Plan. Ship.) que entra con una máscara y cambia de peso mientras está en pantalla.

**Qué le demuestra al cliente:** ritmo y dirección de arte de nivel Linear o Apple. Es la tendencia actual: el texto en movimiento se reduce a líneas cortas.

## Cómo se ve

| Momento | Animación |
| --- | --- |
| Entrada (8 frames) | La palabra sube 24 px desde detrás de una máscara rectangular, con easing expo out. |
| En pantalla | El peso de la fuente pasa de 400 a 700 (fuente variable) en sincronía con el golpe de música. |
| Salida (6 frames) | La palabra sale hacia arriba por la misma máscara mientras la UI ocupa el cuadro. |

Palabras y tiempos: Write (4 s), Then go further (11 s), Draw (20 s), Plan (29 s), Ship (35 s).

## Cómo se construye

1. Componente `<KineticWord text start />` en Remotion.
2. Máscara: `overflow: hidden` en el contenedor y `translateY` interpolado dentro.
3. Peso variable: `fontVariationSettings: "'wght' " + interpolate(frame, ...)` con una fuente variable (Inter o la de AFFiNE).
4. Sincronizar con la música: guardar los frames de los golpes en un array `beats` y anclar cada palabra a su golpe.

## Referencias

- `/remotion-markup` (tipografía y timing) y `@remotion/google-fonts`.
- Inspiración: los cortes de texto de los videos de lanzamiento de Linear.
