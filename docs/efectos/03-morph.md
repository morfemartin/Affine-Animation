# 03 · Transición morph sin corte

**Qué es:** un bloque del documento (un título, una lista) se transforma, sin corte, en una tarjeta del lienzo de Edgeless. La forma, el tamaño, las esquinas y la posición cambian a la vez.

**Qué le demuestra al cliente:** es el efecto más difícil de imitar con plantillas. Vende "hecho a medida".

## Cómo se ve (11–20 s)

| Tiempo | Qué pasa |
| --- | --- |
| 11–13 s | La cámara empieza a alejarse del documento. |
| 13–17 s | Cada bloque se separa del documento y se convierte en tarjeta: ancho completo a tarjeta de 320 px, esquinas de 0 a 12 px, aparece una sombra suave. |
| 17–20 s | Las tarjetas se ordenan en el lienzo infinito con la cuadrícula de puntos de Edgeless de fondo. |

## Cómo se construye

Técnica "shared element" (FLIP):
1. Capturar con Playwright la posición y el tamaño de cada bloque en modo Doc y de su tarjeta en modo Edgeless (`getBoundingClientRect`).
2. Guardar ambos estados en un JSON (`states/doc.json`, `states/edgeless.json`).
3. En Remotion, cada bloque es una capa con la captura de su contenido; se interpolan `x`, `y`, `width`, `height` y `borderRadius` entre los dos estados.
4. Escalonar los bloques 3 frames entre sí para que el movimiento se lea como una ola.
5. El contenido de texto se escala con `transform: scale` para que no se re-maquete durante el morph.

## Referencias

- `interpolate` y `spring` de Remotion.
- Técnica FLIP (First, Last, Invert, Play), muy usada en transiciones de UI.
