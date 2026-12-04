---
title: "Límite de líneas"
description: "Muestra un máximo de líneas de texto y añade puntos suspensivos al final de la última."
---

# Límite de líneas

Las clases `line-clamp-*` muestran entre una y seis líneas de texto, ocultan el resto y añaden puntos suspensivos. Úsalas para las descripciones en tarjetas y listas cuyos elementos deban tener la misma altura.

## Ejemplo

Los ejemplos muestran el mismo texto con distintos límites de líneas. `line-clamp-none` elimina el límite.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Aplica la clase al bloque que contiene el texto. Para una sola línea, también puedes usar `truncate`, que conserva el valor de `display` del elemento.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Nombre del producto, que podría ocupar más de dos líneas</h3>
  <p class="line-clamp-3 color-on-surface-variant">Descripción del producto…</p>
</article>
```

## Limitaciones

- La clase aplica `display: -webkit-box` al elemento y sustituye su propio `display`. Dentro de un contenedor flex o de cuadrícula, envuelve el texto y aplica la clase a ese envoltorio.
- `line-clamp-none` aplica `display: block` en lugar de restablecer el valor original del elemento.
- El texto oculto permanece en el marcado. Los lectores de pantalla y la búsqueda en la página pueden encontrarlo. Añade un enlace o permite desplegar el texto para leerlo completo.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Truncamiento del texto](/es/utilities/typography/text-overflow/)
- [Ajuste del texto](/es/utilities/typography/text-wrap/)
