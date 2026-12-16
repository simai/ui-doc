---
title: "Origen del fondo"
description: "Elige la caja de referencia para posicionar la imagen de fondo: borde, relleno o contenido."
---

# Origen del fondo

Las clases `bg-origin-*` definen `background-origin`: desde qué área del elemento se calculan la posición y el tamaño de la imagen de fondo. Utilízalas cuando la imagen debe comenzar bajo el borde o, por el contrario, mantenerse con el contenido.

## Ejemplo

Todos los tres ejemplos tienen un borde discontinuo, márgenes internos y una imagen sin repetición en la esquina superior izquierda. Solo cambia el punto de origen.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding y bg-origin-content"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-origin-border`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | De qué se cuenta para el fondo |
| :--- | :--- |
| `bg-origin-border` | Desde el borde externo del marco |
| `bg-origin-padding` | Desde el borde interno del marco — valor predeterminado del navegador |
| `bg-origin-content` | Desde el borde del contenido |

La clase afecta a la imagen de fondo, no al color del fondo. Se observa cuando la imagen no tiene repetición o cuando se especifica un tamaño en porcentajes: `bg-size-100` junto con `bg-origin-content` estira la imagen al área del contenido.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado, por ejemplo `md:bg-origin-border`.

## Limitaciones

- La imagen es visible fuera del marco, solo si el fondo no está recortado: en el caso del `bg-clip-padding` o `bg-clip-content` clase `bg-origin-border` desplaza la imagen, pero parte de ella debajo del marco no se dibuja.
- Esta familia no admite prefijos de estado.

## Véase también

- [Recorte del fondo](/es/utilities/background/background-clip/)
- [Posición del fondo](/es/utilities/background/background-position/)
- [Tamaño del fondo](/es/utilities/background/background-size/)
