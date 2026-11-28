# 05 · Zoom de foco

**Qué es:** la cámara entra a un detalle de la interfaz (el menú de AFFiNE AI) mientras el resto se desenfoca y se oscurece un poco.

**Qué le demuestra al cliente:** que sabemos dirigir la mirada hacia la función que importa. Es lo que hace entendible un video sin sonido.

## Cómo se ve (29–35 s)

| Tiempo | Qué pasa |
| --- | --- |
| 29,0–30,0 s | Zoom de 1× a 2,2× hacia el menú de IA; el resto pasa a blur de 8 px y 85 % de brillo. |
| 30,0–31,0 s | Se hace clic en "Brainstorm ideas with mind map" (ver ficha 06). |
| 31,0–35,0 s | La cámara vuelve a 1,3× para que se vea crecer el mapa mental completo. |

## Cómo se construye

1. Dos copias de la misma capa: una de fondo con `filter: blur() brightness()` y otra nítida recortada con `clip-path` al área de foco.
2. El `clip-path` (rectángulo redondeado) crece con la misma curva que el zoom.
3. El zoom se ancla al centro del detalle con `transform-origin` calculado del JSON de posiciones.

## Referencias

- `/remotion-markup` (efectos), CSS `filter` y `clip-path`.
