---
title: "Separación entre columnas"
description: "Establece la distancia entre las columnas según la escala de espaciado."
---

# Separación entre columnas

Las clases `col-gap-*` definen la propiedad `column-gap` con un valor de la escala de espaciado (`--sf-space-*`). Utilízalas para separar columnas en un bloque de múltiples columnas ([`layout-col-*`](/es/utilities/layout-break/column/)) o columnas en un contenedor de cuadrícula y flex.

## Ejemplo

### Escala

Tres columnas con intervalos diferentes. La línea punteada entre columnas se dibuja solo como ejemplo; la etiqueta encima del ejemplo — clase de intervalo.

:::example {id="utilities/layout-break/column-gap" label="Escala de separación entre columnas"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:col-gap-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.

## Uso

### Texto en varias columnas

```html
<div class="layout-col-2 col-gap-4">
  <!-- párrafos -->
</div>
```

### Cuadrícula y flexbox

`col-gap-*` modifica solo la distancia entre las columnas; la distancia entre las filas la definen `row-gap-*` o el global `gap-*`. En una condición `col-gap-*` especifica el global `gap-*`: en `gap-8 col-gap-2` las filas se separan con paso `8`, y las columnas con paso `2`.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- elementos de cuadrícula -->
</div>
```

### Ancho de la ventana

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- párrafos -->
</div>
```

## Limitaciones

- No se dibuja la línea entre las columnas de la utilidad.
- Esta familia no admite prefijos de estado.

## Véase también

- [Columnas](/es/utilities/layout-break/column/)
- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
