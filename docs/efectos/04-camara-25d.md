# 04 · Cámara 2.5D sobre la UI real

**Qué es:** la interfaz se inclina en perspectiva y sus capas (fondo, tarjetas, cursor) se separan en profundidad mientras la cámara se mueve. No es 3D completo: son planos 2D en un espacio 3D.

**Qué le demuestra al cliente:** las "composiciones 3D de UI" que piden los trabajos de 2.500 $ de UpWork, sin el costo ni el riesgo de una escena 3D (que además está a la baja: del 23 % al 13 % de los videos).

## Cómo se ve (11–20 s)

- La UI gira de 0° a unos 18° en X y −12° en Y mientras se aleja.
- El fondo de puntos de Edgeless queda atrás (translateZ −200), las tarjetas al frente (translateZ 0 a 80) y el cursor más cerca (translateZ 120).
- Al terminar, la UI vuelve de forma suave a plano frontal para leerse bien.

## Cómo se construye

1. Contenedor con `perspective: 1600px` y `transform-style: preserve-3d`.
2. Cada capa recibe `translateZ` según su profundidad.
3. La cámara se anima con `rotateX`, `rotateY` y `scale` interpolados con la curva común.
4. Desenfoque de movimiento con `<CameraMotionBlur>` de `@remotion/motion-blur` en los tramos rápidos.
5. Opcional: si hace falta luz o reflejos reales, usar `@remotion/three` (React Three Fiber) con las capturas como texturas.

## Referencias

- CSS 3D transforms (`perspective`, `preserve-3d`).
- `@remotion/motion-blur`, `@remotion/three`.
