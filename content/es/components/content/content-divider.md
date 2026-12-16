---
title: "Separador"
description: "Separa partes adyacentes del contenido con una línea, con opción de etiqueta o botones."
profile: reference
---

# Separador

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Un separador marca el límite entre dos bloques de contenido o grupos de acciones. Para una división sencilla entre secciones basta con `<hr>`. Usa el componente cuando la línea también deba incluir contenido. También admite una etiqueta como «o», el título de una sección, un botón o una separación vertical.

## Ejemplo

:::example {id="components/content-divider/overview" label="Separador horizontal"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` define el color y el grosor de la línea, la clase de orientación (`sf-divider-horizontal` o `sf-divider-vertical`) — su dirección.
- Un separador horizontal vacío se representa con una línea continua. Si contiene una etiqueta o botones, la línea se dibuja a ambos lados.
- Este componente no tiene su propio JavaScript.

## Variantes

### Orientación

`sf-divider-horizontal` — línea que ocupa toda la anchura entre bloques. `sf-divider-vertical` — línea vertical entre elementos de la misma fila: se estira hasta la altura de la fila. Asigne `role="separator"` e `aria-orientation="vertical"` al separador vertical.

:::example {id="components/content-divider/orientation" label="Orientación"}
:::

### Etiqueta

`sf-divider-content--bold`, `sf-divider-content--small` · [Referencia](#clases)

`sf-divider-content` coloca el texto al centro de la línea: texto pequeño y suave 14/20 (en el teléfono y en la zona compacta 12/16), sin marco. `sf-divider-content--bold` lo introduce en negrita — para el nombre del apartado. Los nombres anteriores `sf-divider-content--small` y `sf-divider-content-border` dibujan la misma etiqueta estándar: el marco de la etiqueta ya no está presente. Funcionan hasta 2027-01-01 y se indican en `SF.deprecations`.

:::example {id="components/content-divider/content" label="Etiquetas en la línea"}
:::

### Botones en la línea

`sf-divider-buttons` · [Referencia](#clases)

`sf-divider-buttons` coloca en la línea [botones](/es/components/actions/buttons/) `sf-button` y [botones con icono](/es/components/actions/icon-buttons/) `sf-icon-button` de tamaño 1/2 con apariencia `outline` y mantiene un espacio de 8 px (en zona compacta, 4). Los botones antiguos `sf-divider-button` (con `--left`, `--right` y `--solo`) funcionan hasta 2027-01-01 y se indican en `SF.deprecations`; escribe `sf-button`. Así, en editores se inserta un bloque o se cambia el orden de los bloques.

:::example {id="components/content-divider/buttons" label="Botones en la línea"}
:::

### Contenedor del bloque

`sf-divider sf-divider-borders` dibuja líneas en la parte superior y inferior del bloque sobre su contenido — para resaltar la banda sin modificar sus dimensiones.

:::example {id="components/content-divider/borders" label="Bloque con líneas arriba y abajo"}
:::

## Estados

### Foco

El botón en la línea al pasar con las teclas Tab obtiene un anillo de foco según `:focus-visible` sobre el botón vecino. En el ejemplo, el enfoque se muestra con la clase `focus-visible`, que CSS lee igual que `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="Botón en la línea con enfoque"}
:::

## Accesibilidad

- `<hr>` informa sobre el cambio de tema del propio componente. El separador en otro elemento obtiene `role="separator"` si la frontera tiene significado; la línea decorativa no requiere función.
- Etiqueta en la línea que repite lo evidente («o») se puede ocultar (`aria-hidden="true"`) y transmitirse al separador a través de `aria-label`.
- Al botón en línea sin texto se le asigna `aria-label`; a un par de botones — grupo general con nombre.
- En modo de alta contraste, la línea y los bordes se dibujan con el color del texto del sistema, el anillo de foco con el color de resaltado.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-divider` |
| Partes | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-divider`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color,
      var(--sf-outline-variant)
    )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## Véase también

- [Acordeón](/es/components/content/accordion/)
