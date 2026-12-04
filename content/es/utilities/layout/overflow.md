---
title: "Desbordamiento"
description: "Establece qué ocurre con el contenido que no cabe en el elemento: es visible, recortado o desplazable."
---

# Desbordamiento

Las clases `overflow-*` definen la propiedad `overflow` para ambas direcciones o `overflow-x` y `overflow-y` para una sola. Utilízalas para áreas con altura o anchura definida: listas, tablas, paneles y tarjetas, cuyo contenido puede superar el tamaño de la propia área.

## Ejemplo

### Ambos ejes

Todos los ejemplos tienen la misma altura y el mismo texto. La etiqueta encima del ejemplo es la clase que está presente en él.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto y overflow-scroll"}
:::

### Un eje

Las clases con `-x-` y `-y-` se aplican a un solo eje: el desplazamiento horizontal de la línea amplia y el desplazamiento vertical de la lista.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* y overflow-y-*"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:overflow-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Elegir un valor

- `overflow-visible` — valor predeterminado: el contenido sale fuera del elemento y puede cubrir a los vecinos.
- `overflow-hidden` — La parte adicional se recorta, no hay desplazamiento. Se adapta a tarjetas redondeadas con imagen y a la recorte de capas decorativas.
- `overflow-auto` — la barra de desplazamiento aparece solo cuando el contenido no cabe. Es adecuada para la mayoría de áreas desplazables.
- `overflow-scroll` — la barra de desplazamiento siempre está presente, incluso si todo cabe; el espacio para ella se reserva y la distribución no se desplaza al cambiar el contenido. En sistemas con barras de desplazamiento superpuestas, por ejemplo en macOS por defecto, la barra aparece solo durante el desplazamiento.

### Desplazamiento de una tabla ancha

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Panel desplazable de altura fija

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Desplazamiento según el ancho de la ventana

Con prefijo de ancho, la clase actúa a partir de un ancho especificado y más ancho:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Limitaciones

- Si un eje no es `visible`, el navegador calcula `visible` en el otro eje como `auto`: la combinación `overflow-x-hidden overflow-y-visible` proporciona desplazamiento vertical, y no el desbordamiento del contenido.
- El recorte y el desplazamiento son visibles solo en tamaño limitado: especifique la altura o ancho del área.
- La zona recorrida sin elementos enfoque internos debe ser accesible mediante teclado: agréguese `tabindex="0"` y una etiqueta.
- Cualquier valor, excepto `overflow-visible`, recorta en el borde del elemento de sombra y las partes salientes de los descendientes, incluidas las sugerencias absolutamente posicionadas y los menús.
- Esta familia no admite prefijos de estado.

## Véase también

- [Comportamiento al alcanzar el límite de desplazamiento](/es/utilities/overscroll/overscroll-behavior/)
- [Truncamiento del texto](/es/utilities/typography/text-overflow/)
- [Relación de aspecto](/es/utilities/layout/aspect-ratio/)
