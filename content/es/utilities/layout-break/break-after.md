---
title: "Salto después del elemento"
description: "Establece si después del elemento comienza una nueva columna o página."
---

# Salto después del elemento

Las clases `break-after-*` controlan la propiedad `break-after` para permitir, evitar o forzar un salto de columna o página justo después del elemento. Úsalas en bloques de varias columnas ([`layout-col-*`](/es/utilities/layout-break/column/)) o al imprimir cuando una sección deba terminar una columna o página.

## Ejemplo

### Salto de columna

A la izquierda, las columnas se llenan solas; a la derecha, después del elemento 2 está `break-after-column`, y el elemento 3 inicia la segunda columna.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:break-after-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Columnas

`break-after-column` finaliza la columna tras el elemento: el siguiente elemento inicia una nueva columna, incluso si aún hay espacio en la actual.

```html
<div class="layout-col-2">
  <section class="break-after-column">Primera parte</section>
  <section>Segunda parte — en una nueva columna</section>
</div>
```

### Impresión

`break-after-page` inserta un salto de página después del elemento. `break-after-left` y `break-after-right` añaden una o dos páginas para que la siguiente ocupe la cara izquierda o derecha en impresión a doble cara. `break-after-all` fuerza el salto de todas las áreas anidadas, tanto columna como página. Comprueba el efecto en la vista previa de impresión.

```html
<section class="break-after-page">Capítulo 1</section>
<section>Capítulo 2 — en una página nueva</section>
```

### Evitar un salto

`break-after-avoid` pide que el navegador evite un salto de columna o página después del elemento, por ejemplo para mantener un título junto al texto siguiente. `break-after-avoid-page` evita solo el salto de página y `break-after-auto` deja la decisión al navegador.

```html
<h2 class="break-after-avoid">Título de la sección</h2>
<p>Primer párrafo de la sección</p>
```

## Limitaciones

- Las clases solo tienen efecto dentro de un bloque con varias columnas o durante la impresión; no hay ruptura en contenedores de flex o de cuadrícula.
- Prohibición de ruptura — solicitud al navegador: si el elemento no cabe, la ruptura ocurrirá de todos modos. El soporte `avoid` en columnas no es completo en los navegadores.
- Esta familia no admite prefijos de estado.

## Véase también

- [Salto antes del elemento](/es/utilities/layout-break/break-before/)
- [Salto dentro del elemento](/es/utilities/layout-break/break-inside/)
- [Columnas](/es/utilities/layout-break/column/)
- [Visualización del elemento al imprimir](/es/utilities/print/display-print/)
