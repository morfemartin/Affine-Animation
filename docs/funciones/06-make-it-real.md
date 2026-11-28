# + · Make it real (clip 2, 15 s)

**Pieza:** clip "New: sketch it, ship it" · fuera del trailer de 45 s

## Qué es

En Edgeless se dibuja un boceto (por ejemplo una landing) y AFFiNE AI lo convierte en una página HTML que funciona, con vista previa dentro de la pizarra.

## Cómo funciona por dentro

- Acción **"Make it real"**, `testId: action-make-it-real`, marcada como **beta** ([actions-config.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/entries/edgeless/actions-config.ts)).
- Con elementos seleccionados, los convierte en imagen y la envía a la IA junto con el texto; sin selección, usa lo que se escriba en el panel.
- La respuesta se inserta en la pizarra como una nota con un bloque de código HTML en modo vista previa: se ve la página funcionando, no el código (`responseToMakeItReal` en [edgeless-response.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/frontend/core/src/blocksuite/ai/actions/edgeless-response.ts)).
- En el chat de IA existe además la herramienta "code artifact", que genera un mini programa HTML autocontenido ([code-artifact.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/packages/backend/server/src/plugins/copilot/tools/code-artifact.ts)).
- En el mismo menú está **"Generate presentation"** (beta), otra idea para un clip futuro.

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 0–5 s | Boceto a lápiz de la landing del lanzamiento (título, botón, imagen). |
| 5–8 s | Selección → menú de IA → "Make it real". |
| 8–13 s | La página generada aparece junto al boceto; el cursor hace clic en el botón y funciona. |
| 13–15 s | Texto "Sketch it. Ship it." y logo. |

## Riesgos

- Es beta: el resultado puede cambiar entre versiones. Grabamos varias tomas y elegimos.
- La página generada no la controlamos. Si sale fea, se repite o se ajusta el boceto.
