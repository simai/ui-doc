---
title: "Separación de elementos flotantes"
description: "Coloca el bloque debajo de los elementos flotantes del lado indicado."
---

# Separación de elementos flotantes

Las clases `clear-*` controlan la propiedad `clear` para que un bloque empiece debajo de los elementos flotantes anteriores del lado indicado. Úsalas cuando el bloque siguiente deba empezar en una línea nueva después de una imagen o un recuadro con [contenido flotante](/es/utilities/layout/float/).

## Ejemplo

En cada ejemplo, antes del bloque aparecen dos elementos flotantes: corto al principio de la línea y alto al final. La etiqueta encima del ejemplo es la clase que se sitúa sobre el bloque.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end y clear-both"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:clear-inline-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir el lado

- `clear-inline-start` — el bloque comienza debajo de los elementos con `float-inline-start`.
- `clear-inline-end` — el bloque comienza debajo de los elementos con `float-inline-end`.
- `clear-both` — el bloque comienza debajo de todos los elementos flotantes.
- `clear-none` — el bloque está junto a los elementos flotantes; la clase anula el salto definido por otra clase o en ancho de pantalla menor.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Foto">
<p>El texto rodea la imagen.</p>
<h2 class="clear-both">El siguiente apartado comienza debajo de la imagen</h2>
```

### Salto de línea según el ancho

Con prefijo de ancho, la clase actúa a partir de un ancho especificado y más ancho:

```html
<div class="clear-both md:clear-none"></div>
```

### Contenedor con elementos flotantes

Para que el contenedor incluya sus elementos flotantes, en lugar de un bloque vacío con `clear-both` al final, coloque en el contenedor [`flow-root`](/es/utilities/layout/display/).

## Limitaciones

- `clear-inline-start` define `clear: left`, y `clear-inline-end` — `clear: right` independientemente de la dirección del texto. En el documento con texto desde la derecha hacia la izquierda (`dir="rtl"`), los lados no coinciden con [`float-inline-start`](/es/utilities/layout/float/) y `float-inline-end`: usa `clear-both`.
- En los descendientes directos de los contenedores de flex y de cuadrícula `clear` no se aplica: allí no hay flujo.
- Esta familia no admite prefijos de estado.

## Véase también

- [Elementos flotantes](/es/utilities/layout/float/)
- [Modo de visualización](/es/utilities/layout/display/)
