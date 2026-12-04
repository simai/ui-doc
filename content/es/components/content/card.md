---
title: "Tarjeta"
description: "Agrupa varios bloques de contenido en su superficie: relleno, borde delgado y redondeado."
profile: reference
---

# Tarjeta

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Una tarjeta reúne varios bloques de contenido, como un título, un párrafo, una lista o una acción, en una superficie con un borde fino y esquinas redondeadas. Úsala para distinguir un conjunto del resto de la página, por ejemplo un producto del catálogo, un plan de precios o una entrada de un canal. El componente no usa JavaScript propio.

## Ejemplo

:::example {id="components/card/overview" label="Tarjeta con encabezado"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<div class="sf-card">` con los bloques en su interior.

- Los bloques dentro están alineados en una sola columna con un espacio — un espacio de texto en ritmo con el contenido (`--sf-content--space-text`).
- Los márgenes externos de los bloques se eliminan: el encabezado o el párrafo dentro no añaden márgenes de página.
- La tarjeta no aporta semántica propia. Si contiene un artículo o un enlace, coloca el elemento semántico dentro de la tarjeta.

Este componente representa un bloque de contenido `content.card` (`props.variant`: `default` o `plain`). Un conjunto de tarjetas `content.grid` las distribuye en columnas. Consulta [Bloques de contenido](/es/guide/layouts/content-and-data/content-types/).

## Variantes

### Sin borde

`sf-card--plain` · [Referencia](#clases)

`sf-card--plain` conserva la disposición en columna y elimina el fondo, el borde y el espaciado interior. Úsalo en una cuadrícula de tarjetas que no necesita marcos.

:::example {id="components/card/plain" label="Tarjeta con marco y sin marco"}
:::

### Composición

Coloca dentro de la tarjeta los bloques habituales: título, párrafos, lista o botón. Se disponen en una columna con el espaciado del texto. La tarjeta no define partes propias. Usa `sf-button--full-width` para que el botón ocupe todo el ancho.

:::example {id="components/card/composition" label="Tarifa card"}
:::

### Grid de tarjetas

La cuadrícula distribuye las tarjetas en una columna en el teléfono y en dos o tres al aumentar el ancho. Para una serie de tarjetas del mismo tipo, usa una lista `ul`. Pon el enlace en el título para que el lector de pantalla anuncie su nombre sin tener que leer toda la tarjeta.

:::example {id="components/card/grid" label="Lista de artículos con tres tarjetas"}
:::

## Accesibilidad

En modo de colores forzados, el borde se dibuja con el color `CanvasText`.
## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-card` |
| Partes | `sf-card-header` |
| Modificadores | `sf-card--plain` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-card`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-card-background-color` | Relleno de la tarjeta. | `var(--sf-surface-card)` |
| `--sf-card-color` | Color del texto de la tarjeta. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Color de la borde de la tarjeta. | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Grosor del borde de la tarjeta. | `var(--sf-px)` |
| `--sf-card-radius` | Redondeo de los bordes de la tarjeta. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Margen sobre el contenido y bajo él. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Margen a izquierda y derecha respecto al contenido. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Espacio entre los bloques de la tarjeta. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | El tamaño del encabezado dentro de la tarjeta — su nombre. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Grosor de la fuente del título de la tarjeta. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-card`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## Véase también

- Recetas: [Tarjeta de una entrada](/es/recipes/edit/record-card/), [Vista general con mosaicos](/es/recipes/notify/dashboard/) y [Formulario de configuración](/es/recipes/edit/settings-form/).
