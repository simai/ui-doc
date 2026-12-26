---
title: "Gestos táctiles"
description: "Establece qué gestos en la pantalla táctil ejecuta el navegador: desplazamiento por ejes, escalado o nada."
---

# Gestos táctiles

Las clases `touch-*` controlan la propiedad `touch-action`. Esta determina qué gestos táctiles procesa el navegador, como el desplazamiento horizontal o vertical y el zoom con dos dedos. Los demás gestos quedan disponibles para el código de la página. Úsalas en mapas, carruseles, lienzos de dibujo y controles deslizantes.

## Ejemplo

Desliza el dedo por el campo en diferentes direcciones en una pantalla táctil o en modo de emulación de toques en las herramientas de desarrollo. El ratón no activa estos gestos.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Gestos que gestiona el navegador |
| :--- | :--- |
| `touch-auto` | todos los gestos |
| `touch-none` | ninguno; el script recibe los gestos |
| `touch-pan-x` | desplazamiento horizontal |
| `touch-pan-y` | desplazamiento vertical |
| `touch-pan-left`, `touch-pan-right` | El desplazamiento iniciado hacia la izquierda o hacia la derecha |
| `touch-pan-up`, `touch-pan-down` | desplazamiento iniciado hacia arriba o hacia abajo |
| `touch-pinch-zoom` | zoom con dos dedos |
| `touch-manipulation` | Desplazamiento y escalado, sin escalado mediante doble toque |

Carrusel horizontal con desplazamiento vertical de páginas:

```html
<div class="touch-pan-y">…diapositivas, que controla el script…</div>
```

Mapa o campo de dibujo, donde todos los gestos los procesa un script:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` elimina la demora antes del toque, que mantiene el navegador para detectar el toque doble.

## Limitaciones

- `touch-none` En el bloque grande, el usuario pierde desplazamiento y escalado de la página mientras el dedo esté sobre el bloque.
- Los navegadores admiten `pan-left`, `pan-right`, `pan-up`, `pan-down` y `pinch-zoom` de forma diferente; verifíquelo en los dispositivos objetivo.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Eventos del puntero](/es/utilities/forms/pointer-events/)
- [Comportamiento al alcanzar el límite de desplazamiento](/es/utilities/overscroll/overscroll-behavior/)
