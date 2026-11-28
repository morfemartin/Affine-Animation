# 1 · Docs ↔ Edgeless

**Acto:** Despliegue · **Tiempo:** 11–20 s · **Efectos:** FLIP morph (03) y cámara 2.5D (04)

## Qué es

Cada documento de AFFiNE tiene dos modos: **Page** (un documento lineal, como Notion) y **Edgeless** (una pizarra infinita, como Miro). No son dos archivos: es el mismo documento visto de dos formas. Es la función que define el producto y la que ningún competidor directo hace sola.

## Cómo funciona por dentro

- El cambio de modo es un comando: `affine:doc-mode-switch`, con el atajo **Alt+S** ([block-suite-mode-switch/index.tsx](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/block-suite-mode-switch/index.tsx)). En la cabecera hay un interruptor con dos iconos, página y pizarra.
- En Edgeless, el texto del documento vive dentro de **bloques de nota** colocados en el lienzo. Cada nota tiene un modo de visualización ([note.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/model/src/consts/note.ts)):
  - `both`: se ve en la página y en la pizarra.
  - `doc`: solo en la página.
  - `edgeless`: solo en la pizarra.
- Los dibujos, formas y conectores existen solo en la superficie de Edgeless. Una página puede mostrar un trozo de pizarra con un bloque `surface-ref`.
- La tecla **K** o **-** con una nota seleccionada abre el "note slicer", que corta una nota larga en varias. Sirve para que el doc se "desarme" en tarjetas.

## Flujo exacto en la interfaz

1. El doc "Launch plan v2.0" está abierto en modo Page, con título, párrafos y una lista.
2. Clic en el icono de pizarra de la cabecera (o Alt+S).
3. El mismo contenido aparece como una nota en el centro del lienzo, con espacio vacío alrededor.

En la app real el cambio es instantáneo: no hay animación entre modos. **La transición la ponemos nosotros.**

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 11,0–12,0 s | Doc en modo Page. El cursor va al interruptor de la cabecera; zoom de foco sobre él. |
| 12,0–14,5 s | Clic. Cada bloque del doc (título, 3 párrafos, lista) vuela a su posición en Edgeless (FLIP). |
| 14,5–17,0 s | La cámara retrocede en 2.5D: el lienzo infinito aparece alrededor de la nota. |
| 17,0–20,0 s | Las secciones se separan en notas adhesivas (como el note slicer) listas para el acto Draw. |

## Cómo lo capturamos

1. Playwright abre el doc en Page, guarda una captura a 2× y el `boundingBox()` de cada bloque.
2. Pulsa Alt+S, espera al lienzo y vuelve a guardar captura y cajas.
3. En Remotion cada bloque es un recorte de la captura de Page que se interpola hacia su caja en Edgeless con `spring(SPRING_UI)` y un retraso de 2 fotogramas entre bloques.
4. Al final del vuelo se hace un fundido cruzado de 6 fotogramas a la captura real de Edgeless para que el resultado sea píxel a píxel la app.

## Riesgos

- Si la nota en Edgeless tiene otro ancho que la página, el texto se reacomoda y el recorte no coincide. Solución: fijar el ancho de la nota igual al de la columna de la página antes de capturar.
- No inventar una animación que parezca nativa: en el case study decimos que la transición es nuestra.

## Referencias

- La home de [affine.pro](https://affine.pro/), donde se ve el interruptor Page / Edgeless.
- FLIP: [Aerotwist, "FLIP your animations"](https://aerotwist.com/blog/flip-your-animations/).
- Ficha de efecto: [../efectos/03-morph.md](../efectos/03-flip-morph.md), [../efectos/04-camara-25d.md](../efectos/04-camara-25d.md).
