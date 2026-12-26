---
title: "Posición del contenido del objeto"
description: "Elige qué parte de la imagen o del vídeo queda visible cuando sus dimensiones no coinciden con las del elemento."
---

# Posición del contenido del objeto

Las clases `object-*` definen la propiedad `object-position` — el punto hacia el cual se ajusta la imagen o el video dentro de su área. Utilízalas junto con `object-cover` o `object-none` para que, al recortar, quede la parte deseada del marco.

## Ejemplo

### Puntos de anclaje

La misma imagen en tamaño original (`object-none`) se muestra en zonas idénticas; la clase de posición selecciona la parte visible. La etiqueta sobre el ejemplo es la clase de posición.

:::example {id="utilities/objects/object-position" label="Nueve puntos de anclaje"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:object-bottom`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Por defecto, la imagen está centrada en el área — esto según `object-center`. La posición es visible solo cuando la imagen es mayor que el área al menos en una de las dos dimensiones: con `object-cover` se selecciona que borde recortar, con `object-none` — que fragmento mostrar.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Retrato">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Mapa">
```

Con prefijo de ancho, la posición cambia desde el ancho especificado y es mayor: `object-center md:object-top`.

## Limitaciones

- `inline-start` y `inline-end` — lados lógicos: al escribir de izquierda a derecha, estos son el borde izquierdo y el derecho; al `dir="rtl"` se intercambian. `object-inline-start` fija la imagen al principio de la línea.
- Las clases se aplican a elementos sustituibles (`<img>`, `<video>` y similares). A partir de `object-fill`, la posición no produce cambios: la imagen ocupa toda la área.
- Esta familia no admite prefijos de estado.

## Véase también

- [Ajuste del contenido del objeto](/es/utilities/objects/object-fit/)
