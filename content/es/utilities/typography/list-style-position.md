---
title: "Posición del marcador de lista"
description: "Coloca el marcador de un elemento de lista dentro o fuera del área de texto."
---

# Posición del marcador de lista

Estas clases definen la posición del marcador de cada elemento de lista: fuera del área de texto (`list-outside`) o dentro (`list-inside`). Usa `list-inside` en listas que ocupen un bloque estrecho sin relleno a la izquierda.

## Ejemplo

El fondo indica el área de la lista. Con `list-inside`, el marcador forma parte de la primera línea. La línea siguiente empieza debajo del marcador.

:::example {id="utilities/typography/list-style-position" label="list-outside y list-inside"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Por defecto, el marcador queda fuera y `ul` reserva espacio para él. Con `list-inside`, puedes quitar ese espacio:

```html
<ul class="list-inside p-0">
  <li>Elemento en una columna estrecha</li>
</ul>
```

## Limitaciones

- Con `list-inside`, las líneas siguientes empiezan debajo del marcador. Para que se alineen con el texto en elementos largos, usa `list-outside`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Estilo del marcador de lista](/es/utilities/typography/list-style-type/)
