---
title: "Salto antes del elemento"
description: "Establece si el elemento inicia una nueva columna o página."
---

# Salto antes del elemento

Las clases `break-before-*` controlan la propiedad `break-before` para permitir, evitar o forzar un salto de columna o página antes del elemento. Úsalas en bloques de varias columnas ([`layout-col-*`](/es/utilities/layout-break/column/)) o al imprimir para que una sección empiece en otra columna o página.

## Ejemplo

### Salto de columna

A la izquierda, las columnas se llenan solas; a la derecha, en el elemento 2 está `break-before-column`, y comienza la segunda columna junto con todos los elementos siguientes.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:break-before-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Columnas

`break-before-column` comienza con el elemento una nueva columna, incluso si aún hay espacio en la anterior.

```html
<div class="layout-col-2">
  <section>Primera parte</section>
  <section class="break-before-column">Segunda parte — en una nueva columna</section>
</div>
```

### Impresión

`break-before-page` hace que el elemento empiece en una página nueva. `break-before-left` y `break-before-right` añaden una o dos páginas para que empiece en la cara izquierda o derecha en impresión a doble cara. `break-before-all` fuerza el salto de todas las áreas anidadas, tanto columna como página. Comprueba el efecto en la vista previa de impresión.

```html
<section>Capítulo 1</section>
<section class="break-before-page">Capítulo 2 — en una página nueva</section>
```

### Evitar un salto

`break-before-avoid` pide que el navegador evite un salto de columna o página antes del elemento, por ejemplo para mantener un pie de ilustración junto a la imagen. `break-before-avoid-page` evita solo el salto de página y `break-before-auto` deja la decisión al navegador.

```html
<figure>
  <img src="chart.png" alt="Gráfico">
  <figcaption class="break-before-avoid">Pie del gráfico</figcaption>
</figure>
```

## Limitaciones

- Las clases solo tienen efecto dentro de un bloque con varias columnas o durante la impresión; no hay ruptura en contenedores de flex o de cuadrícula.
- Prohibición de ruptura — solicitud al navegador: si el elemento no cabe, la ruptura ocurrirá de todos modos. El soporte `avoid` en columnas no es completo en los navegadores.
- Esta familia no admite prefijos de estado.

## Véase también

- [Salto después del elemento](/es/utilities/layout-break/break-after/)
- [Salto dentro del elemento](/es/utilities/layout-break/break-inside/)
- [Columnas](/es/utilities/layout-break/column/)
- [Visualización del elemento al imprimir](/es/utilities/print/display-print/)
