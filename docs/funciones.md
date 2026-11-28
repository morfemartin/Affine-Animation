# Funciones que tienen que aparecer en el trailer

Cada función tiene su ficha detallada, revisada en el código de AFFiNE, en [funciones/](funciones/README.md).

Enfoque B: el plan de lanzamiento de una startup ficticia crece en AFFiNE hasta el día del lanzamiento.

## Sí o sí (en orden de prioridad)

| # | Función | Por qué | Acto | Tiempo |
| --- | --- | --- | --- | --- |
| 1 | **Docs ↔ Edgeless** (el mismo contenido como documento y como pizarra) | Es lo único que ni Notion ni Miro hacen solos. Es el plano que vende. | Despliegue | 11–20 s |
| 2 | **AFFiNE AI → Brainstorm ideas with mind map** | Es el "With AI" de su titular, y lo que espera ver un founder en 2026. | Plan | 29–35 s |
| 3 | **Database: Table → Kanban** | Convierte el plan en tareas con fecha y cierra la historia en el día del lanzamiento. | Ship | 35–40 s |
| 4 | **Edgeless: notas adhesivas, formas y conectores** | Muestra que la pizarra es de verdad, no una imagen. | Draw | 20–29 s |
| 5 | **Colaboración en tiempo real** (2 o 3 cursores con nombre) | Dice "equipo" sin una sola palabra. Es la startup trabajando junta. | Write | 4–11 s |

## Detalle de la 2 y la 3 (29–40 s)

| Tiempo | Función exacta | Qué se ve |
| --- | --- | --- |
| 29–31 s | AFFiNE AI en Edgeless: seleccionar notas → menú de IA → **Brainstorm ideas with mind map** | Se seleccionan las notas sueltas del lanzamiento y se abre el menú de IA sobre ellas. |
| 31–35 s | Mapa mental generado | Desde el centro "Launch v2.0" crecen 4 ramas: Product, Marketing, Demo, Launch day. |
| 35–37 s | Database en el doc: vista **Table → Kanban** | Las ramas se vuelven filas de una tabla; con un clic la vista pasa a Kanban (Todo / In Progress / Done, los nombres por defecto de AFFiNE). |
| 37–40 s | Kanban agrupado por estado + columna de fecha | Las tarjetas se deslizan a Done. La última, "Launch day · Dec 12", queda resaltada con el color de acento. |

Referencias: [AFFiNE AI mind map](https://affine.pro/ai/mind-map-generator), [AFFiNE AI](https://affine.pro/ai).

## Widgets con IA (clip 2, aprobado 28-nov)

Existe en el código de AFFiNE: el chat de IA tiene una herramienta "code artifact" que genera un mini programa HTML autocontenido (con estilos y scripts) y lo muestra en un panel de vista previa, y en Edgeless está la acción "Make it real", que convierte un boceto en una página funcional. Fuente: `packages/backend/server/src/plugins/copilot/tools/code-artifact.ts` y `packages/frontend/core/src/blocksuite/ai/` en [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE).

Decisión: se usa como **clip 2 de 15 s** ("New: sketch it, ship it"). El equipo dibuja el boceto de la landing del lanzamiento, "Make it real" la construye y la vista previa funciona. No entra en el trailer de 45 s para no romper el arco Write → Draw → Plan → Ship.

## Solo como texto en el cierre

- **Open source + local-first** ("Your data stays yours"). No es una función que se anime: va en la tarjeta final junto al logo.

## Fuera del trailer

Plantillas, web clipper, servidor MCP, slides, self-host, apps móviles y Teamhub. Restan foco en 45 s. Las plantillas o slides pueden ser el tema de un clip de 15 s más adelante.

## Por verificar en la app

- [x] Qué acciones de AFFiNE AI existen hoy: verificado en el código (28-nov). Mapa mental, expandir nodo, regenerar, presentación (beta) y Make it real (beta). Ver [funciones/02](funciones/02-ia-mapa-mental.md).
- [ ] Probar en la app cuánto tarda el mapa mental y cómo se ve la vista previa.
- [ ] Que la vista Kanban se pueda mostrar dentro del doc y en Edgeless.
- [ ] Que los cursores de colaboración se puedan simular con 2 o 3 sesiones del navegador.
