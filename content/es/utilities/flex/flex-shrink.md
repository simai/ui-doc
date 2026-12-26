---
title: "Factor de contracción"
description: "Permite o prohíbe que el elemento flex se comprima cuando no hay suficiente espacio en el contenedor."
---

# Factor de contracción

Las clases `shrink` y `shrink-none` definen `flex-shrink`: si un elemento flex puede volverse menor que su tamaño base cuando los elementos no caben en el contenedor. Usa `shrink-none` para iconos, avatares, botones y otros elementos cuyo tamaño no puede modificarse.

## Ejemplo

### shrink y shrink-none

Tres elementos con ancho `w-f0` juntos son más anchos que el contenedor. Con `shrink` se comprimen de forma igual; el elemento con `shrink-none` mantiene su ancho, y solo los vecinos se comprimen.

:::example {id="utilities/flex/flex-shrink" label="shrink y shrink-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:shrink`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `shrink` — el elemento puede encogerse. Este valor es el predeterminado para los elementos flex; la clase se requiere para restaurar el encogimiento anulado en otra anchura de pantalla.
- `shrink-none` — el elemento no se vuelve menor a su tamaño base.

### Icono junto a un texto largo

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">Nombre de usuario largo, que continúa en la línea siguiente</span>
</div>
```

## Limitaciones

- El elemento flex, por defecto, no se comprime su propio palabra o imagen más larga. Para que pueda contener contenido, agrega `min-w-0` (y en `flex-col` — `min-h-0`).
- La clase se aplica solo al hijo directo del contenedor flex.

## Véase también

- [Factor de crecimiento](/es/utilities/flex/flex-grow/)
- [Flexibilidad de los elementos](/es/utilities/flex/flexibility/)
- [Tamaño base flexible](/es/utilities/flex/flex-basis/)
