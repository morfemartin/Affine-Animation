# 4 · Pizarra: notas, formas y conectores

**Acto:** Draw · **Tiempo:** 20–29 s · **Efectos:** cursor (06), morph de trazos (01/03), spring (07)

## Qué es

En Edgeless el equipo dibuja de verdad: notas, formas, conectores que se pegan a los elementos, lápiz, texto y marcos. Muestra que la pizarra es una herramienta y no una imagen.

## Cómo funciona por dentro

Atajos de teclado de Edgeless ([edgeless-keyboard.ts](https://github.com/toeverything/AFFiNE/blob/5488caa/blocksuite/affine/blocks/root/src/edgeless/edgeless-keyboard.ts)):

| Tecla | Herramienta |
| --- | --- |
| V | Selección |
| H | Mano (mover el lienzo) |
| N | Nota |
| T | Texto |
| C | Conector (pulsar otra vez cambia el tipo de línea) |
| P / Shift+P | Lápiz / resaltador |
| E | Borrador |
| F | Marco (con elementos seleccionados, crea un marco que los rodea y encuadra la vista) |
| Shift+S | Con la herramienta de forma activa, cambia a la forma anterior |
| Mod+G | Agrupar |

- La herramienta de forma está en la barra inferior de Edgeless (rectángulo, elipse, triángulo, rombo y más).
- Los conectores se anclan a los bordes de notas y formas y se recalculan al moverlas.
- El widget `edgeless-auto-connect` muestra el orden de las notas con etiquetas numeradas, útil para mostrar un recorrido.

## Flujo exacto en la interfaz

1. Pulsar N y hacer clic: aparece una nota; escribir "Landing page".
2. Elegir un rectángulo en la barra y arrastrar: forma "Demo video".
3. Pulsar C y arrastrar de una nota a la otra: el conector se ancla a ambas.
4. Seleccionar varias y pulsar F: un marco "Launch week" las rodea.

## Qué mostramos

| Tiempo | Qué se ve |
| --- | --- |
| 20,0–22,0 s | Cursor de "Ana" crea 2 notas adhesivas con spring de entrada. |
| 22,0–24,5 s | Cursor de "Leo" dibuja un rectángulo; la forma crece desde la esquina del arrastre. |
| 24,5–27,0 s | Conectores que se dibujan de nota a forma (`evolvePath`), con la punta de flecha al final. |
| 27,0–29,0 s | Marco "Launch week" alrededor del grupo; la cámara se ajusta al marco. Texto: "Draw." |

## Cómo lo capturamos

1. Playwright crea cada elemento por teclado y ratón (`page.mouse.down/move/up`) con las mismas coordenadas que usará el video.
2. Guardamos captura después de cada paso y las coordenadas de cada elemento en el lienzo.
3. Los trazos de conectores se leen del DOM/SVG de la superficie o se recrean con las mismas coordenadas y estilo, y se animan con [@remotion/paths](https://www.remotion.dev/docs/paths).

## Riesgos

- La superficie de Edgeless se pinta en canvas: no todo es DOM. Las formas y conectores se recrean en SVG con los mismos colores y grosores; las notas sí son DOM.
- Mantener pocos elementos (5 o 6): más ensucia el plano.

## Referencias

- [Excalidraw](https://excalidraw.com/) y [tldraw](https://www.tldraw.com/) como referencia del ritmo de dibujo en pantalla.
- Fichas de efecto: [../efectos/06-cursor.md](../efectos/06-cursor.md), [../efectos/07-spring.md](../efectos/07-spring.md).
