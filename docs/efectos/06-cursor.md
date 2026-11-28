# 06 · Cursor coreografiado y microinteracciones

**Qué es:** cursores que se mueven con intención (curvas suaves, aceleran y frenan), con clics que responden: botones que se hunden, menús que se abren, ondas en el punto de clic. En la escena de escritura hay 2 o 3 cursores del equipo con su nombre.

**Qué le demuestra al cliente:** que la UI se siente viva y real, no un mockup. Además, la colaboración en vivo se cuenta sin palabras.

## Cómo se ve

- **4–11 s:** cursores "Ana", "Leo" y "Sam" con colores distintos escriben en partes diferentes del documento.
- **29–31 s:** el cursor principal selecciona las notas con un recuadro y hace clic en el menú de IA; el botón se hunde 2 px y aparece una onda circular.

## Cómo se construye

1. Cursor en SVG (flecha + etiqueta con nombre).
2. Trayectoria: curva Bézier entre puntos clave; posición con `getPointAtLength` de `@remotion/paths` y velocidad con la curva común.
3. Clic: escala del cursor 1 → 0,9 → 1 en 6 frames y onda con `scale` + `opacity`.
4. Escritura: el texto aparece letra por letra (`text.slice(0, n)`) a un ritmo irregular leve para que parezca humano.
5. Los puntos clave salen del JSON de posiciones capturado con Playwright.

## Referencias

- `@remotion/paths` (`getPointAtLength`, `getTangentAtLength`).
