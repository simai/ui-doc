---
title: "Sombra proyectada"
description: "Proyecta una sombra que sigue el contorno visible del elemento, como la silueta de un icono, una imagen transparente o un texto."
---

# Sombra proyectada

Las clases `drop-shadow-{superficie}` proyectan la sombra del nivel de elevación mediante el filtro `drop-shadow()`. La sombra sigue la silueta visible del elemento. Úsalas en iconos, SVG e imágenes con transparencia. En bloques, usa la [sombra del elemento](/es/utilities/shadows/element-shadow/).

## Ejemplo

### Cuatro posiciones

Debajo de cada muestra se indica la clase de sombra.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Sombra proyectada y sombra del elemento

`shadow-overlay` dibuja la sombra de un rectángulo, `drop-shadow-overlay` — la sombra de la forma.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay y drop-shadow-overlay"}
:::

### Al pasar el puntero

Con prefijo `hover:`, la sombra cambia al pasar el puntero por encima. Pase el indicador por encima de la estrella.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:drop-shadow-flat`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Uso

Los lugares son los mismos que en [la sombra del elemento](/es/utilities/shadows/element-shadow/): `drop-shadow-flat` elimina la sombra, `drop-shadow-raised`, `drop-shadow-overlay` y `drop-shadow-modal` dibujan la sombra del elemento elevado, del menú desplegable y de la ventana. Cada capa de sombra es un separador `drop-shadow()` de dos colores del tema, `--sf-shadow-key-color` y `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Auriculares">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Limitaciones

- La clase quita la sombra del elemento `box-shadow`: la sombra caída y la sombra del elemento no se combinan en un mismo elemento.
- El filtro establece la propiedad `filter` y sobrescribe a otros filtros del mismo elemento.
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Sombra del elemento](/es/utilities/shadows/element-shadow/)
- [Superficie y sombra](/es/guide/colour/elevation/)
