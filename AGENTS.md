# Handoff para agentes (Codex, Claude Code y otros)

Lee este archivo antes de tocar nada. Es el punto de partida para trabajar en este repo con cualquier agente.

## Qué es el proyecto

Un paquete de lanzamiento **hecho en código** para AFFiNE (app open source de docs + pizarra + IA). Es una pieza de portafolio de la agencia de Morfe para UpWork y un **concepto no oficial, sin afiliación con AFFiNE**.

- Cliente ideal al que va dirigido: founder o head of marketing de una startup SaaS/IA de 5 a 50 personas que paga unos 3000 $ por videos de lanzamiento de 30 a 90 s.
- Tema del trailer: el plan de lanzamiento de una startup ficticia. "Todo lanzamiento empieza como un caos. En AFFiNE se vuelve un plan en 45 segundos."
- Mensaje central: "One space for every shape of an idea". Arco: Write → Draw → Plan → Ship.
- Video en inglés; documentación en español.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Estrategia | `docs/estrategia.md` |
| Guion plano a plano | `docs/guion.md` |
| Funciones de AFFiNE que salen sí o sí | `docs/funciones.md` y una ficha por función en `docs/funciones/` |
| Efectos que salen sí o sí | `docs/efectos.md` y una ficha por efecto en `docs/efectos/` |
| Estado, fases y decisiones | `docs/proceso.md` |
| Instalación | `docs/instalacion.md` |
| Proyecto de video (Remotion) | `video/` |
| Skills de Remotion | `.agents/skills/` (Codex las lee de aquí) |

## Stack

- **Remotion 4.0.547** (React → MP4) en `video/`. Composiciones: `Trailer` 1920×1080 45 s, `Vertical` 1080×1920 20 s, `Square` 1080×1080 15 s.
- **Playwright** para guiar la UI real de AFFiNE, sacar capturas a 2× y la posición de cada bloque. Remotion anima cámara y tipografía encima.
- Reglas de movimiento en `video/src/theme.ts`: 30 fps, `EASE = Easing.bezier(0.16, 1, 0.3, 1)`, `SPRING_UI = {damping: 200}`, `SPRING_BOUNCE = {damping: 12, stiffness: 120}`.
- Estilo: tema claro, un solo color de acento, sin glitch ni partículas. La UI que se ve es la real de AFFiNE.

```bash
cd video && npm install
npm run studio   # vista previa
npm run render   # trailer 16:9 a video/out/
npx tsc --noEmit # chequeo rápido antes de cada commit
```

## Reglas del equipo

1. **Todos los commits a nombre de Morfe:**
   `git -c user.name="Morfe" -c user.email="223161775+morfemartin@users.noreply.github.com" commit ...`
2. **Una rama por tarea y un PR a `main`.** No hacer push directo a `main`. Morfe aprueba los merges.
3. **Linear:** proyecto "AFFiNE Launch Film" (SIG-148 a SIG-157). Pon el ID de la issue al inicio del mensaje del commit, por ejemplo `SIG-148: prueba del despliegue`.
4. **Documenta cada avance en GitHub:** actualiza el estado en `docs/proceso.md` y añade una línea con fecha a la tabla de decisiones cuando se decida algo.
5. No uses nombres de personas reales en el video. Marca todo como concepto no oficial.

## Estado (28-nov-2026)

- Hecho: estrategia, guion, funciones (revisadas en el código de AFFiNE, commit `5488caa`), efectos, proyecto Remotion base y skills.
- **Siguiente tarea:** prueba del plano del despliegue (11–20 s) en 16:9 y 9:16. Es Docs → Edgeless con la UI real: capturar con Playwright el doc en modo Page y en Edgeless (Alt+S), y animar cada bloque de una posición a la otra (FLIP) con cámara 2.5D. Detalle en `docs/funciones/01-docs-edgeless.md`, `docs/efectos/03-morph.md` y `docs/efectos/04-camara-25d.md`. Linear: SIG-148.
- Después: el resto del trailer de 45 s, los clips de 15 s, los cortes y la versión ES (ver `docs/proceso.md`).

## Datos clave de AFFiNE (verificados en su código)

- Cambio Page ↔ Edgeless: Alt+S. En la app no hay animación; la transición es nuestra.
- IA: la acción se llama "Brainstorm ideas with mind map"; el mapa aparece 100 px a la derecha de la selección.
- Kanban: columnas por defecto Todo / In Progress / Done.
- Atajos de pizarra: N nota, T texto, C conector, P lápiz, F marco, V selección, H mano.
- Colaboración: caret con etiqueta de nombre en Page, flecha con nombre en Edgeless.
