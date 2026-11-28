# 3 · Database: Table → Kanban

**Acto:** Ship · **Tiempo:** 35–40 s · **Efectos:** FLIP morph (03), spring escalonado (07)

## Qué es

Un bloque **Database** dentro del doc guarda filas con propiedades (estado, fecha, persona). La misma base se ve como **Table**, **Kanban** o **Calendar**, y cambiar de vista no pierde datos. En el trailer convierte el mapa mental en tareas y cierra la historia en el día del lanzamiento.

## Cómo funciona por dentro

- Las vistas están en [data-view/src/view-presets](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/data-view/src/view-presets): `table`, `kanban` y `calendar`.
- El paso de una vista a otra se define en [convert.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/data-view/src/view-presets/convert.ts): Table → Kanban conserva filtros y cabecera; Kanban → Table conserva también el agrupado.
- El Kanban se agrupa por una propiedad (normalmente un **Select** de estado). Si se crea el estado nuevo, las opciones por defecto son **Todo**, **In Progress** y **Done** ([group-by-utils.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/data-view/src/view-presets/kanban/group-by-utils.ts)).
- Con propiedades Select o Multi-select las columnas vacías **se muestran** por defecto; con otros tipos se ocultan. Para el trailer conviene un Select, así "Done" se ve aunque empiece vacía.

## Flujo exacto en la interfaz

1. En el doc, insertar un bloque Database (menú `/` → Database). Sale como tabla.
2. Rellenar filas: título, Status (Select), Date.
3. En la barra de vistas, añadir una vista **Kanban** (o cambiar el tipo de vista). Las filas pasan a tarjetas agrupadas por Status.
4. Arrastrar tarjetas entre columnas cambia su Status.

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 35,0–36,0 s | Las 4 ramas del mapa se convierten en filas de una tabla (FLIP del texto de cada nodo a su celda). |
| 36,0–37,0 s | Clic en la vista Kanban: las filas se reacomodan en columnas Todo / In Progress / Done. |
| 37,0–39,0 s | Las tarjetas se deslizan a Done una a una (spring, 4 fotogramas de separación). |
| 39,0–40,0 s | Queda "Launch day · Dec 12" resaltada con el color de acento. Texto: "Ship." |

## Cómo lo capturamos

1. Playwright crea la base con los datos finales y guarda captura y cajas de cada fila en Table.
2. Cambia a Kanban y guarda captura y cajas de cada tarjeta.
3. Para los movimientos a Done, cambia el Status de cada tarjeta (en vez de arrastrar, que es frágil) y captura cada estado.
4. Remotion interpola cada tarjeta entre su caja de antes y de después.

## Riesgos

- El paso de mapa mental (en Edgeless) a tabla (en Page) no existe como acción nativa. Lo contamos como un corte de cámara con FLIP, no como una función.
- El drag & drop real deja la tarjeta medio transparente mientras se mueve; si lo usamos, hay que capturarlo o recrearlo igual.

## Referencias

- Código de Kanban: [view-presets/kanban](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/data-view/src/view-presets/kanban).
- Fichas de efecto: [../efectos/03-morph.md](../efectos/03-morph.md), [../efectos/07-spring.md](../efectos/07-spring.md).
