---
title: "Visualización del elemento al imprimir"
description: "Oculta el elemento en la pantalla y lo muestra solo en impresión."
---

# Visualización del elemento al imprimir

Las clases `print-{valor}` ocultan el elemento en pantalla (`display: none`) y durante la impresión le asignan `display` con el valor seleccionado. Utilízalas cuando se necesiten solo en papel: direcciones de página, datos, líneas para firma.

## Ejemplo

### Solo en la versión impresa

En la pantalla, dentro del marco, solo se ven las explicaciones. Abra la vista preliminar de impresión (`Ctrl`+`P` o `Cmd`+`P`): las explicaciones de `print-hidden` desaparecen, y los elementos de `print-block`, `print-inline`, `print-flex` y `print-table` aparecen.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `print-visible` | `al imprimir: visibility: visible` | — |
| `print-hidden` | `al imprimir: display: none` | — |
| `print-invisible` | `al imprimir: visibility: hidden` | — |
| `print-only` | `en pantalla: display: none` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Elegir un valor

El valor después `print-` — es el `display` que el elemento obtiene en la impresión: `print-block` para el bloque, `print-inline` y `print-inline-block` para la parte de la línea, `print-flex` y `print-inline-flex` para la línea de elementos, `print-table` para la distribución tabular.

```html
<footer class="print-block">Documento impreso desde el sitio web example.com</footer>

<p>Dirección de la página<span class="print-inline">: https://example.com/order/42</span></p>
```

### Ocultar al imprimir

`print-visible`, `print-invisible` y `print-visible-none` de este mismo grupo cambian `visibility` solo en impresión y no afectan la pantalla — más información en la página [Visibilidad del elemento en impresión](/es/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Menú del sitio</nav>
```

## Limitaciones

- La clase oculta el elemento en la pantalla siempre: mostrar el elemento en la pantalla y en la impresión con otro `display` no se puede.
- Para quitar un elemento de la distribución al imprimir, use `print-hidden`. Para dejar su espacio vacío, use `print-invisible`.
- El contenido oculto en la pantalla no es accesible ni para los programas de accesibilidad.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Visibilidad del elemento al imprimir](/es/utilities/print/display-visibility/)
- [Modo de visualización](/es/utilities/layout/display/)
- [Salto antes del elemento](/es/utilities/layout-break/break-before/)
