---
title: "Modo de visualización"
description: "Controla si el elemento genera una caja de bloque, en línea, flex, de cuadrícula o de tabla, o si queda fuera del diseño."
---

# Modo de visualización

Las clases de presentación definen la propiedad `display`: bloque, fila, contenedor flex o de cuadrícula, parte de una tabla o ocultación completa. Utilízalas cuando el elemento necesita un método de distribución distinto al dla etiquetado, o cuando el elemento se muestra y se oculta según el ancho de la pantalla.

## Ejemplo

### Bloque y línea

Un elemento idéntico con ancho y márgenes dentro de un párrafo. La etiqueta sobre el ejemplo es la clase que se aplica en él.

:::example {id="utilities/layout/display" label="inline, inline-block y block"}
:::

### Flexbox y cuadrícula

`flex` y `grid` distribuyen los descendientes directos; las variantes con `inline-` hacen lo mismo, pero el contenedor está en la línea de texto.

:::example {id="utilities/layout/display-flex-grid" label="Contenedores flex y grid"}
:::

### Bloques flotantes y contenedores

`flow-root` mantiene dentro un bloque flotante. `content` elimina la zona de envoltura: sus descendientes se expanden como los descendientes del padre. El borde rojo muestra la envoltura, que sin clase permanece como un único elemento flex.

:::example {id="utilities/layout/display-flow" label="flow-root y content"}
:::

### Tabla

Las clases tabulares distribuyen bloques normales en filas y columnas: el ancho de la columna se define por la celda más ancha.

:::example {id="utilities/layout/display-table" label="Distribución de tabla"}
:::

### Ocultación según el ancho de la ventana

`hidden` elimina el elemento de la pila. Con el prefijo de ancho, la clase actúa a partir de un ancho especificado y ancho mayor. Cambia el ancho de la ventana gráfica: a partir del ancho `md`, algunos ejemplos aparecen, otros se ocultan, y el último se reorganiza en una fila.

:::example {id="utilities/layout/display-responsive" label="hidden y prefijos de ancho"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `block` | `display: block` | — |
| `inline-{valor}` | `display: inline-{valor}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{valor}` | `display: table-{valor}` | `caption`, `cell`, `column`, `row` |
| `table-{valor}-group` | `display: table-{valor}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:block`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Bloque y línea

`block` ocupa toda la anchura de la línea y comienza en una nueva línea. `inline` se inserta en el texto y no toma anchura, y los márgenes verticales no desplazan las líneas. `inline-block` está en la línea, pero toma dimensiones y márgenes como un bloque. `list-item` convierte el bloque en un elemento de lista con marcador.

```html
<span class="inline-block p-1">En línea, pero con espaciado interior</span>
```

### Flexbox y cuadrícula

La dirección, el desplazamiento, el alineamiento y las columnas definen las clases de sus secciones; `flex` y `grid` incluyen solo la distribución.

```html
<div class="flex gap-1">
  <span class="flex-1">Elemento 1</span>
  <span class="flex-1">Elemento 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- elementos de cuadrícula -->
</div>
```

### Distribución de tabla

`table`, `table-row-group`, `table-row`, `table-cell` y otros clases tabulares organizan elementos normales como una tabla. `display-table` — segundo nombre `table` con el mismo valor. Para datos tabulares usa `<table>`: las clases tabulares modifican solo la apariencia, no el significado del marcado.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Celda 1</div>
      <div class="table-cell">Celda 2</div>
    </div>
  </div>
</div>
```

### Contenedor sin caja propia

`content` define `display: contents`: el envoltorio deja de ser una área independiente y sus descendientes se expanden como descendientes directos del padre.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Ocultar y mostrar según el ancho de la ventana

El mostrar y ocultar en diferentes pantallas se compone de dos clases: básica y la clase con prefijo de ancho.

```html
<nav class="hidden md:block">Visible a partir del ancho md</nav>
<button type="button" class="md:hidden">Visible por debajo del ancho md</button>
```

## Limitaciones

- El elemento con `content` no tiene su propia área: su fondo, marco y márgenes internos no se dibujan. Evita aplicar esta clase a botones, listas y encabezados de tabla: las tecnologías de asistencia pueden dejar de reconocer su función.
- `hidden` también oculta el elemento a los lectores de pantalla. Para ocultar texto solo visualmente, usa [`sr-only`](/es/utilities/interactivity/sr-only/).
- La familia no tiene prefijos de estado: `hover:hidden` y clases similares no existen.

## Véase también

- [Flexibilidad de los elementos](/es/utilities/flex/flexibility/)
- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Elementos flotantes](/es/utilities/layout/float/)
- [Visibilidad](/es/utilities/layout/visibility/)
- [Contenido exclusivo para lectores de pantalla](/es/utilities/interactivity/sr-only/)
