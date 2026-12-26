---
title: "Orden de apilamiento"
description: "Establece cuál de los elementos posicionados superpuestos se encuentra encima."
---

# Orden de apilamiento

Las clases `z-*` controlan qué elemento queda delante cuando se superponen varios elementos con posición. El elemento con el nivel más alto aparece encima. Úsalas en superposiciones dentro de un bloque, como un icono sobre una tarjeta o una barra fija sobre el contenido.

## Ejemplo

Tres capas se superponen en un bloque posicionado. Arriba — `z-2`, debajo de él — `z-1`, y más abajo que todos — `z-0`, aunque en el marcado es el último.

:::example {id="utilities/layout/z-index" label="Orden de las capas"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:z-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Uso

### Elevar un elemento sobre los contiguos

Asigne la clase al elemento posicionado (`relative`, `absolute`, `fixed`, `sticky`) o al elemento con diseño flex o grid.

```html
<div class="relative">
  <img src="product.jpg" alt="Sillón «Confort»">
  <span class="absolute top-0 inline-end-0 z-1">Descuento 20 %</span>
</div>
```

### Situar debajo del contenido

`z--1` coloca el elemento bajo los vecinos en el mismo contexto de superposición, por ejemplo, un fondo decorativo detrás del texto.

### Limitar las capas a un bloque

Las capas se comparan solo dentro de un mismo contexto de superposición. Coloque [`isolate`](/es/utilities/layout/isolation/) en el bloque para que las capas dentro de él no compitan con las capas de la página.

## Limitaciones

- En un elemento estático fuera de la distribución flex y grid `z-index` no se aplica.
- El nivel no eleva el elemento por encima de su contexto de superposición: el descendiente de un bloque con `z-1` no aparecerá por encima del vecino de este bloque con `z-2`.
