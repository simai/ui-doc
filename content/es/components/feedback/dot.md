---
title: "Indicador de estado"
description: "Marca la disponibilidad, actividad o resultado del objeto con un punto de color."
profile: reference
---

# Indicador de estado

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

El indicador de estado usa el color para señalar si una persona o un servicio está disponible, si hay una operación en curso o cuál ha sido su resultado. Úsalo en filas de lista o en lugares donde una [insignia](/es/components/feedback/badges/) con texto ocuparía demasiado espacio.

## Ejemplo

:::example {id="components/dot/basic" label="Punto junto a la etiqueta"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: el bloque `sf-dot` contiene una única parte `sf-dot-item`.

- `sf-dot` — container de línea, igual a un círculo: alrededor del punto no hay margen. Sobre él, tamaño, estado y forma.
- Coloca el texto dentro de `sf-dot`, después de `sf-dot-item`. La separación de la etiqueta en la fila es de 12 px, o de 8 en un teléfono o contenedor compacto. Oculta el punto al lector de pantalla mediante `sf-dot-item` para que solo anuncie el texto.
- `sf-dot-item` — punto en sí mismo. Sin él, el bloque está vacío.
- Sin clase de estado, el indicador usa el color principal. Sin clase de tamaño, usa el nivel `1`.

## Variantes

### Estado

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` · [Referencia](#clases)

El estado determina el color del punto: `sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` y `sf-dot--neutral` para la ausencia de estado. Elige el que corresponda al estado real del objeto. Sin modificador, el punto usa el color principal del tema (`sf-dot--primary`). En el tema predeterminado coincide con el azul de `info`. Para indicar ese estado expresamente, usa `info`.

:::example {id="components/dot/tones" label="Estados del indicador"}
:::

### Tamaño

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` · [Referencia](#clases)

Los seis niveles determinan el diámetro del punto. Elige el nivel del texto contiguo. Un punto de color nunca mide menos de 6 px.

| Nivel | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Diámetro, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Tamaños del indicador"}
:::

### Forma

`sf-dot--ring`, `sf-dot--hollow` · [Referencia](#clases)

La forma también ayuda a distinguir los estados. El punto sólido predeterminado indica un estado, por ejemplo «listo» o «activado». `sf-dot--ring` indica el elemento actual con un anillo externo del mismo color, separado del punto por un pequeño espacio. `sf-dot--hollow` indica un estado pendiente o «ausente» mediante un anillo interior sin relleno, conservando el mismo tamaño. Un punto hueco sin estado es gris. Si tiene un estado, usa su color.

:::example {id="components/dot/forms" label="Tres formas del indicador"}
:::

## Accesibilidad

- El color por sí solo no comunica el significado. Coloca una etiqueta visible junto al punto. En ese caso, el punto es decorativo y recibe `aria-hidden="true"`.
- Si no hay una etiqueta visible, asigna al bloque `role="img"` y un nombre accesible mediante `aria-label`. Oculta `sf-dot-item` con `aria-hidden="true"`.
- En modo de colores forzados, el punto usa el color de texto del sistema y un contorno de contraste.

:::example {id="components/dot/label" label="Indicadores con nombre accesible"}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-dot` |
| Partes | `sf-dot-item` |
| Modificadores | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Tamaños | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-dot`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## Véase también

- [Insignias](/es/components/feedback/badges/)
