---
title: "Pasos de una instrucción"
description: "Presenta una secuencia numerada de arriba abajo. Cada paso admite cualquier contenido."
profile: reference
---

# Pasos de una instrucción

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Los pasos de una instrucción presentan una secuencia que se lee de arriba abajo, por ejemplo para instalar, configurar o migrar un sistema. Cada paso admite párrafos, listas, código u otro contenido. Un marcador circular en la primera línea contiene el número y una línea lo une con el siguiente marcador. No se necesita JavaScript: un contador CSS genera los números y un pseudoelemento dibuja la línea.

## Ejemplo

:::example {id="components/procedure/overview" label="Secuencia con un paso completado"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: `<ol class="sf-procedure">`, en el que se aplica `<li class="sf-procedure-step">` con paso de `sf-procedure-title` y `sf-procedure-content`.

- `.sf-procedure` es una lista que usa el elemento nativo `ol`. Se eliminan las viñetas originales y los pasos se numeran a partir de 1.
- `.sf-procedure-step` — paso en el original `li`: marcador en la primera columna, encabezado y contenido en la segunda.
- `.sf-procedure-title` — breve título del paso centrado en el marcador. No es obligatorio: sin él, la primera línea del contenido aparece junto al marcador.
- `.sf-procedure-content` — bloques de paso en una sola columna con espacio de texto; sus márgenes externos se eliminan.

La línea termina allí donde comienza el siguiente paso, por lo que los marcadores de paso de cualquier altura permanecen conectados.

Para indicar en qué pantalla de un proceso se encuentra el usuario, usa [`sf-steps`](/es/components/navigation/step/). Los pasos de una instrucción son contenido de lectura. El número de cada paso tiene el mismo aspecto que la marca `sf-steps`: un círculo sin relleno con un número y la altura de una línea de texto (24 px, o 20 en un teléfono o contenedor compacto).

Este componente representa el bloque de contenido `content.steps`. `props.current` marca los pasos anteriores como completados y el indicado como actual. `props.layout` admite `timeline` o `list`. Consulta [Bloques de contenido](/es/guide/layouts/content-and-data/content-types/).

## Variantes

### Sin línea

`sf-procedure--list` · [Referencia](#clases)

`sf-procedure--list` elimina la línea — para una lista corta.

:::example {id="components/procedure/list" label="Lista breve de pasos"}
:::

## Estados

Puedes indicar el avance de quien sigue las instrucciones. `sf-procedure-step--complete` rellena el marcador de un paso completado con el color principal y `sf-procedure-step--current` dibuja un contorno alrededor del paso actual. Sin estas clases, todos los marcadores son neutros.

:::example {id="components/procedure/states" label="Paso completado, actual y siguiente"}
:::

## Accesibilidad

Marca también el paso actual con `aria-current="step"` para que lo anuncie el lector de pantalla. En modo de colores forzados, los bordes de los marcadores y la línea usan el color `CanvasText`.
## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-procedure` |
| Partes | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modificadores | `sf-procedure--list` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-procedure`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-procedure-marker-background-color` | Fondo del marcador del paso. De forma predeterminada es transparente, un círculo vacío como el marcador sf-steps. Los pasos completados y el actual tienen sus propios fondos. El nombre anterior --sf-procedure-marker-background sigue siendo compatible hasta el 2027-01-01. | `transparent` |
| `--sf-procedure-marker-color` | Número en el marcador del paso siguiente; color de explicación igual que el del marcador sf-steps. El paso completado dibuja una casilla, el actual — su número en color on-primary. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Color de la línea desde el marcador al siguiente. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Grosor de la línea entre marcadores. | `var(--sf-px)` |
| `--sf-procedure-gap` | Espacio entre los pasos. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | El espacio entre el marcador y el contenido del paso: 12 en cualquier anchura y densidad, como desde el marcador hasta la etiqueta según sf-steps. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-procedure`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
