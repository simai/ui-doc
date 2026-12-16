---
title: "Estilo del separador"
description: "Establece el aspecto de las líneas entre elementos adyacentes del contenedor: continuas, rayas, puntos, dobles."
---

# Estilo del separador

Las clases `divider-{estilo}` se aplican al contenedor y definen el aspecto de las líneas que representan las clases [espesor del separador](/es/utilities/divider/divider-width/). Utilízalas cuando la línea entre puntos debe ser punteada, punto a punto o doble, y `divider-none` para eliminar las líneas.

## Ejemplo

Listas con `divider-y-3 divider-outline`; bajo cada uno — clase de estilo.

:::example {id="utilities/divider/divider-style" label="Estilos del separador"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Línea |
| :--- | :--- |
| `divider-solid` | continua (estilo predeterminado) |
| `divider-dashed` | guiones |
| `divider-dotted` | puntos |
| `divider-double` | línea doble, visible a partir del grosor `divider-y-3` |
| `divider-none`, `divider-hidden` | sin líneas |

`divider-none` elimina las líneas, por ejemplo en una lista anidada que recibió clases de separador del modelo general:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Cada clase tiene un segundo nombre con `divide-` en lugar de `divider-`. En el marcado escribe `divider-`.

## Limitaciones

- `divider-hidden` se define con `!important` y sobrescribe cualquier otro estilo de línea.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Grosor del separador](/es/utilities/divider/divider-width/)
- [Color del separador](/es/utilities/divider/divider-color/)
- [Estilo del borde](/es/utilities/border/border-style/)
