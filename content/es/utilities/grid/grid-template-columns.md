---
title: "Plantilla de columnas"
description: "Divide el contenedor de cuadrícula en un número determinado de columnas de ancho igual."
---

# Plantilla de columnas

Las clases `grid-col-*` definen `grid-template-columns`, el número de columnas de una cuadrícula. Las columnas tienen el mismo ancho y los elementos las ocupan de izquierda a derecha. Combínalas con [`grid`](/es/utilities/layout/display/) en cuadrículas de tarjetas, formularios o diseños de página.

## Ejemplo

### Número de columnas

La etiqueta encima del ejemplo — clase de contenedor.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la cuadrícula tiene una columna en pantallas estrechas, dos a partir de `sm` y cuatro a partir de `lg`.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Cuadrícula anidada

`grid-col-subgrid` toma las columnas de la cuadrícula de padre: los elementos del bloque anidado se posicionan exactamente según las columnas del padre.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{valor}` | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{valor}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{valor})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:grid-col-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Uso

### Cómo elegir

- `grid-col-1` … `grid-col-12` — columnas de ancho igual. El elemento ocupa varias columnas con clases [`col-span-*`](/es/utilities/grid/grid-column/).
- `grid-col-none` — elimina el diseño: las columnas se crean automáticamente, su anchura la definen las clases [`auto-cols-*`](/es/utilities/grid/grid-auto-columns/).
- `grid-col-subgrid` — para el bloque que mismo se encuentra en una cuadrícula y ocupa varias columnas en ella.

### Grid de tarjetas

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Tarjeta</article>
  <article>Tarjeta</article>
  <article>Tarjeta</article>
</div>
```

### Doce columnas

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Panel</aside>
  <main class="col-span-12 md:col-span-9">Contenido</main>
</div>
```

## Limitaciones

- Las columnas se definen como `minmax(0, 1fr)`: una palabra larga o una imagen ancha no desplazan la columna, sino que salen fuera de ella.
- La anchura de las columnas no se define por clases individuales: todas las columnas del diseño son iguales.
- Las columnas se organizan en dirección de lectura: según `dir="rtl"`, la primera columna está a la derecha.

## Véase también

- [Extensión de columna](/es/utilities/grid/grid-column/)
- [Plantilla de filas](/es/utilities/grid/grid-template-rows/)
- [Separación entre elementos](/es/utilities/grid-and-flexbox-utilities/gap/)
- [Modo de visualización](/es/utilities/layout/display/)
