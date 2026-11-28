# 5 · Colaboración en tiempo real

**Acto:** Write · **Tiempo:** 4–11 s · **Efectos:** cursor (06), tipografía cinética (02)

## Qué es

Varias personas editan el mismo doc a la vez y cada una se ve con su cursor, su nombre y su color. Dice "equipo" sin una palabra: es la startup trabajando junta.

## Cómo funciona por dentro

- AFFiNE sincroniza con CRDT (Yjs). La presencia (quién está y dónde) viaja por el "awareness" de Yjs.
- Widget `remote-selection` ([widgets/remote-selection](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/widgets/remote-selection/src)):
  - **En Page:** un caret de color con una etiqueta del nombre en blanco sobre fondo del color, y la selección de texto resaltada en ese color ([doc-remote-selection.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/widgets/remote-selection/src/doc/doc-remote-selection.ts)).
  - **En Edgeless:** una flecha de cursor de color con el nombre debajo, que no cambia de tamaño con el zoom ([edgeless/index.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/widgets/remote-selection/src/edgeless/index.ts)).
- El color de cada persona sale al azar, sin repetir, de 8 colores del tema: purple, magenta, red, orange, green, blue, brown y grey ([color-picker.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/widgets/remote-selection/src/manager/color-picker.ts)). Se guarda por sesión.

## Flujo exacto en la interfaz

1. Compartir el workspace o el doc con otra cuenta.
2. Abrir el mismo doc en dos o tres navegadores, cada uno con su cuenta.
3. Escribir en cada uno: los demás ven el caret y el nombre moverse en vivo.

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 4,0–6,0 s | Doc vacío "Launch plan v2.0". Entra el caret de "Ana" (purple) y escribe el título. |
| 6,0–8,5 s | Entran "Leo" (blue) y "Mia" (orange) y escriben a la vez en dos párrafos. |
| 8,5–11,0 s | Leo selecciona una línea (resaltado azul). Texto: "Write." |

## Cómo lo capturamos

1. Opción real: 3 contextos de Playwright, cada uno con una cuenta de prueba, escribiendo en el mismo doc con tiempos controlados. Capturamos desde el contexto de un "observador".
2. Opción controlada (más fiable): capturamos el doc final y **recreamos los carets y etiquetas en Remotion** con la misma forma, tamaño y colores que el widget de AFFiNE. El texto aparece letra a letra sincronizado con cada caret.
3. Fijamos los colores (purple, blue, orange) en vez de dejarlos al azar.

## Riesgos

- Con la opción real los tiempos de red cambian en cada toma; por eso preferimos la controlada para el corte final.
- Los nombres son ficticios. Nada de nombres de personas reales.

## Referencias

- [Yjs awareness](https://docs.yjs.dev/getting-started/adding-awareness).
- Ficha de efecto: [../efectos/06-cursor.md](../efectos/06-cursor.md).
