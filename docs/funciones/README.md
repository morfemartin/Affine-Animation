# Fichas de las funciones del trailer

Cada ficha explica una función de AFFiNE que sale sí o sí en el trailer: qué es, cómo funciona por dentro (revisado en el código de AFFiNE, commit [`5488caa`](https://github.com/toeverything/AFFiNE/tree/5488caa), 28-nov-2026), el flujo exacto en la interfaz, qué mostramos plano a plano, cómo lo capturamos y qué puede salir mal.

| # | Función | Acto | Tiempo | Ficha |
| --- | --- | --- | --- | --- |
| 1 | Docs ↔ Edgeless | Despliegue | 11–20 s | [01-docs-edgeless.md](01-docs-edgeless.md) |
| 2 | AFFiNE AI: mapa mental | Plan | 29–35 s | [02-ia-mapa-mental.md](02-ia-mapa-mental.md) |
| 3 | Database: Table → Kanban | Ship | 35–40 s | [03-database-kanban.md](03-database-kanban.md) |
| 4 | Pizarra: notas, formas y conectores | Draw | 20–29 s | [04-pizarra.md](04-pizarra.md) |
| 5 | Colaboración en tiempo real | Write | 4–11 s | [05-colaboracion.md](05-colaboracion.md) |
| + | Make it real (clip 2) | Clip 15 s | — | [06-make-it-real.md](06-make-it-real.md) |

## Lo que cambió al leer el código

- La acción de IA se llama **"Brainstorm ideas with mind map"**, no "Generate mind map". Sale en el menú de IA de Edgeless cuando hay una nota o un texto seleccionado.
- El mapa mental aparece **100 px a la derecha de la selección**. Ya sabemos dónde encuadrar la cámara.
- El Kanban nuevo trae las columnas **Todo / In Progress / Done** por defecto. Usamos esos nombres exactos.
- Las bases de datos también tienen vista **Calendar**. Queda fuera del trailer, pero sirve para un clip.
- Los cursores remotos se ven distinto en cada modo: en Docs es un caret con etiqueta de nombre y la selección resaltada; en Edgeless es una flecha con el nombre debajo.

## Cómo se captura todo

Regla común: **la UI es real**. AFFiNE corre en local (o en app.affine.pro con una cuenta de prueba), Playwright reproduce cada acción y guarda capturas a 2× y las posiciones de cada bloque. Remotion anima cámara, tipografía y transiciones encima. Así el cliente ve el producto de verdad y nosotros controlamos cada fotograma.

Herramientas:

- [Playwright](https://playwright.dev/) para guiar la app y sacar capturas y `boundingBox()` de cada elemento.
- Los `testId` de AFFiNE (por ejemplo `action-brainstorm-mindmap`) sirven como selectores estables: son los mismos que usan sus pruebas E2E en [`tests/`](https://github.com/toeverything/AFFiNE/tree/5488caa/tests).
- Skills de Remotion del repo: `/remotion-markup` (animación), `/remotion-render` (export), `/remotion-studio` (vista previa).
