# 2 · AFFiNE AI: mapa mental

**Acto:** Plan · **Tiempo:** 29–35 s · **Efectos:** zoom de foco (05), cursor (06), spring escalonado (07)

## Qué es

AFFiNE AI lee las notas seleccionadas en la pizarra y genera un **mapa mental** editable con un tema central y ramas. Es el "With AI" del titular de AFFiNE y lo que un founder espera ver en 2026: la IA ordena el caos, no escribe por ti.

## Cómo funciona por dentro

- Acción del menú de IA en Edgeless: **"Brainstorm ideas with mind map"**, `testId: action-brainstorm-mindmap` ([actions-config.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/entries/edgeless/actions-config.ts)).
- Solo aparece si lo seleccionado es una nota o un texto (`noteBlockOrTextShowWhen`).
- La petición va al prompt `mindmap.generate` del servidor, con un límite de 180 s ([action-definitions.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/runtime/request/action-definitions.ts)). La respuesta llega como texto en markdown y se convierte en árbol.
- Mientras espera, el panel de IA muestra dos estados: **"Thinking about this topic"** y **"Rendering mindmap"** ([consts.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/actions/consts.ts)), y una vista previa del mapa.
- Al aceptar, crea un elemento `mindmap` en la superficie, **100 px a la derecha de la selección** y alineado con su borde superior, y ajusta cada nodo a su texto ([edgeless-response.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/actions/edgeless-response.ts), `responseToBrainstormMindmap`).
- Acciones hermanas: **"Expand from this mind map node"** (beta, amplía una rama) y **"Regenerate mind map"** (reemplaza el mapa en el mismo sitio).

## Flujo exacto en la interfaz

1. Seleccionar las notas del lanzamiento (arrastre de selección o Mod+A).
2. Clic en el botón de IA de la barra flotante de la selección.
3. Elegir "Brainstorm ideas with mind map".
4. El panel muestra "Thinking about this topic", luego "Rendering mindmap" con la vista previa.
5. Clic en insertar: el mapa aparece a la derecha de las notas.

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 29,0–30,0 s | El rectángulo de selección abraza las notas sueltas. |
| 30,0–31,0 s | Zoom de foco al menú de IA; el cursor baja hasta "Brainstorm ideas with mind map". |
| 31,0–32,0 s | Estado "Thinking about this topic" (se acorta: en la app tarda varios segundos). |
| 32,0–35,0 s | La cámara se desliza 100 px + ancho de selección a la derecha. El centro "Launch v2.0" aparece y las 4 ramas (Product, Marketing, Demo, Launch day) crecen con spring escalonado de 3 fotogramas. |

## Cómo lo capturamos

1. Playwright selecciona las notas y abre el menú con el `testId` de la acción.
2. Para que el resultado sea siempre igual, **no dependemos de la respuesta en vivo**: escribimos nosotros el mapa final (mismo formato markdown que devuelve la IA) y lo pegamos, o corremos la acción varias veces y elegimos la mejor.
3. Guardamos la captura del menú, la del estado de carga y la del mapa insertado, y las cajas de cada nodo.
4. En Remotion cada nodo entra desde el centro con `spring(SPRING_BOUNCE)` y las líneas se dibujan con `evolvePath()` de [@remotion/paths](https://www.remotion.dev/docs/paths/evolve-path).

## Riesgos

- La IA necesita cuenta con AFFiNE AI activo. Si no hay acceso, recreamos el panel con la captura del menú y el mapa insertado a mano: el resultado visual es el mismo que genera la app.
- Acelerar la espera está bien, pero en el case study decimos que el tiempo está comprimido.

## Referencias

- [AFFiNE AI mind map generator](https://affine.pro/ai/mind-map-generator).
- [@remotion/paths: evolvePath](https://www.remotion.dev/docs/paths/evolve-path) para dibujar las ramas.
- Fichas de efecto: [../efectos/05-zoom-foco.md](../efectos/05-zoom-foco.md), [../efectos/06-cursor.md](../efectos/06-cursor.md), [../efectos/07-spring.md](../efectos/07-spring.md).
