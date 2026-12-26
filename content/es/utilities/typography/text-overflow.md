---
title: "Truncamiento del texto"
description: "Recorta el texto que no cabe en una línea en el borde del bloque o muestra puntos suspensivos."
---

# Truncamiento del texto

Estas clases controlan cómo termina el texto que no cabe en un bloque: puede cortarse en el borde o mostrar puntos suspensivos. Usa `truncate` en títulos, direcciones y nombres de archivo de una sola línea.

## Ejemplo

`truncate` reúne todo lo necesario. `t-ellipsis` y `t-clip` solo funcionan en combinación con `overflow-hidden` y con `wrap-none` para impedir los saltos de línea.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

`truncate` impide los saltos de línea, oculta el contenido que desborda el bloque y añade puntos suspensivos con una sola clase:

```html
<p class="truncate">Nombre muy largo del archivo del informe.xlsx</p>
```

`t-ellipsis` y `t-clip` solo definen `text-overflow`. Úsalas cuando otras clases o los estilos del componente ya controlen el desbordamiento y los saltos de línea.

Por defecto, un elemento flex conserva el ancho mínimo de su contenido, lo que puede impedir el recorte. Aplícale `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">Nombre muy largo del archivo del informe.xlsx</span>
</div>
```

## Limitaciones

- Los puntos suspensivos solo aparecen al final de una línea. Para limitar un texto a varias líneas, usa `line-clamp-*`.
- El texto oculto permanece en el marcado. Si el lector necesita conocer el valor completo, muéstralo en una ayuda emergente o en otra página.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Límite de líneas](/es/utilities/typography/line-clamp/)
- [Tratamiento de espacios en blanco](/es/utilities/typography/white-space/)
- [Desbordamiento](/es/utilities/layout/overflow/)
