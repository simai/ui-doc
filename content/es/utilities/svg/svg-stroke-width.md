---
title: "Grosor del trazo"
description: "Define el grosor del trazo de las figuras SVG en una escala de 0 a 10px."
---

# Grosor del trazo

Las clases de `stroke-0` a `stroke-10` definen `stroke-width`, el grosor del trazo de las figuras SVG. Úsalas en iconos lineales, diagramas y gráficos.

## Ejemplo

### Escala

El número del nivel indica el grosor en píxeles con `1rem = 16px`. En el ejemplo, un píxel del dibujo corresponde a un píxel de la pantalla.

:::example {id="utilities/svg/svg-stroke-width" label="Escala de grosores"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el trazo gana grosor a partir de `md` y vuelve a engrosarse a partir de `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Grosor según el ancho de la ventana"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:stroke-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Uso

### Escala

| Clase | Token | Grosor |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Escala del dibujo

El grosor se especifica en unidades CSS, pero el trazo se dibuja en el sistema de coordenadas del SVG. Si `viewBox` tiene la mitad del tamaño del elemento, el trazo parece el doble de grueso. Un icono `viewBox="0 0 24 24"` de 48px con `stroke-2` dibuja una línea de 4px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitaciones

- El prefijo de estado no existe en la familia.

## Véase también

- [Color del trazo](/es/utilities/svg/svg-stroke-color/)
- [Extremos del trazo](/es/utilities/svg/svg-stroke-line-cap/)
- [Uniones del trazo](/es/utilities/svg/svg-stroke-line-join/)
