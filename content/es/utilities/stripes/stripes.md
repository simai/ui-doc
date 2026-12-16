---
title: "Franjas"
description: "Rellena el fondo del elemento con líneas delgadas: verticales, horizontales, en cuadrícula o diagonales."
---

# Franjas

Las clases de `stripe-1` a `stripe-4` dibujan líneas de 1px sobre el fondo del elemento. Pueden formar franjas verticales, horizontales o diagonales, o una cuadrícula. Ajusta el [color de las franjas](/es/utilities/stripes/stripes-color/) y su [separación](/es/utilities/stripes/stripes-size/) con las clases correspondientes. Úsalas para fondos provisionales, zonas de arrastre o cuadrículas de precisión.

## Ejemplo

### Patrones

Para cada ejemplo — una clase de patrón; el paso define `stripe-size-4`, el color por defecto.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: las franjas empiezan en vertical, forman una cuadrícula a partir de `md` y pasan a diagonales a partir de `xl`.

:::example {id="utilities/stripes/stripes-responsive" label="Patrón por ancho de la pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:stripe-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Uso

| Clase | Líneas |
| :--- | :--- |
| `stripe-1` | verticales |
| `stripe-2` | horizontales |
| `stripe-3` | cuadrícula de líneas verticales y horizontales |
| `stripe-4` | diagonal a 135° |

Coloque la clase de patrón junto con la clase de paso: sin ella, las líneas se fusionan en un relleno continuo.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Espacio para un gráfico
</div>
```

Sin clase de color, el color de las líneas se toma de `surface-inverse`: oscuros en el tema claro y claros en el tema oscuro.

## Limitaciones

- El paso predeterminado es igual al grosor de la línea (1px), por lo tanto, sin la clase `stripe-size-*`, el elemento se rellena con un color sólido de banda.
- La clase define `background-image` y reemplaza la imagen de fondo o el gradiente del mismo elemento; el color de fondo permanece visible entre las líneas.
- Esta familia no admite prefijos de estado.

## Véase también

- [Color de las franjas](/es/utilities/stripes/stripes-color/)
- [Tamaño de las franjas](/es/utilities/stripes/stripes-size/)
- [Patrón de fondo](/es/utilities/background/background-pattern/)
