---
title: "Salto dentro del elemento"
description: "Permite o prohíbe dividir el elemento entre columnas o páginas."
---

# Salto dentro del elemento

Las clases `break-inside-*` definen la propiedad `break-inside`, que permite o evita que un elemento se divida entre columnas o páginas. Úsalas para que las tarjetas, las tablas y las ilustraciones permanezcan enteras dentro de un bloque de varias columnas ([`layout-col-*`](/es/utilities/layout-break/column/)) o al imprimir.

## Ejemplo

### Tarjeta completa

Sin clase, la tarjeta alta se divide entre columnas. Con `break-inside-avoid` o `break-inside-avoid-column` pasa enteramente a la siguiente columna.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid y break-inside-avoid-column"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:break-inside-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Elegir un valor

- `break-inside-avoid` — no dividir el elemento ni entre columnas, ni entre páginas.
- `break-inside-avoid-column` — no dividir entre columnas; al imprimir, la página puede cortar el elemento.
- `break-inside-avoid-page` — no dividir entre páginas al imprimir; dentro de las columnas, el elemento puede quedar dividido.
- `break-inside-auto` — solución del navegador; así el elemento se comporta sin clase.

### Tarjetas en columnas

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Tarjeta 1</article>
  <article class="break-inside-avoid">Tarjeta 2</article>
  <article class="break-inside-avoid">Tarjeta 3</article>
</div>
```

### Tabla al imprimir

```html
<table class="break-inside-avoid-page">
  <!-- filas de la tabla -->
</table>
```

## Limitaciones

- Las clases funcionan solo dentro de un bloque con varias columnas o durante la impresión.
- Prohibición de ruptura — solicitud al navegador: el elemento superior a la columna o a la página se rompe en cualquier caso.
- Esta familia no admite prefijos de estado.

## Véase también

- [Salto antes del elemento](/es/utilities/layout-break/break-before/)
- [Salto después del elemento](/es/utilities/layout-break/break-after/)
- [Columnas](/es/utilities/layout-break/column/)
