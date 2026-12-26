---
title: "Recorte del fondo"
description: "Limita el fondo al borde, al relleno, al contenido o a la forma de las letras."
---

# Recorte del fondo

Las clases `bg-clip-*` definen `background-clip`: hasta dónde se dibuja el fondo — bajo el borde, hasta los márgenes internos, solo bajo el contenido o solo dentro de las letras. Utilízalas cuando el fondo no debe extenderse bajo bordes semitransparentes o discontinuos, o para texto relleno con gradiente.

## Ejemplo

### Marco, márgenes, contenido

Todos los tres ejemplos tienen un borde discontinuo y márgenes internos. El color de fondo es visible entre el borde solo en `bg-clip-border`; en `bg-clip-content` los márgenes internos permanecen vacíos.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding y bg-clip-content"}
:::

### Fondo en letras

`bg-clip-text` deja el fondo solo detrás de las letras; el color del texto se vuelve transparente para que el fondo sea visible.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text con degradado"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-clip-border`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clase | Dónde se ve el fondo |
| :--- | :--- |
| `bg-clip-border` | hasta el borde externo del marco — valor predeterminado del navegador |
| `bg-clip-padding` | Hasta el borde interno del marco, fuera del marco de fondo no hay. |
| `bg-clip-content` | solo con el contenido, sin margin interno |
| `bg-clip-text` | solo dentro de las letras del texto |

### Texto con gradiente

`bg-clip-text` funciona en conjunto con un color transparente del texto y una imagen de fondo — gradiente o imagen.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Encabezado con gradiente
</h2>
```

### Ancho de la ventana

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado, por ejemplo `md:bg-clip-padding`.

## Limitaciones

- Al `bg-clip-text` junto con `color-transparent`, el texto sin imagen de fondo no es visible. Revise el contraste del gradiente con el fondo de la página en los temas claro y oscuro.
- Esta familia no admite prefijos de estado.

## Véase también

- [Origen del fondo](/es/utilities/background/background-origin/)
- [Tipo de degradado](/es/utilities/background/background-gradient-type/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
