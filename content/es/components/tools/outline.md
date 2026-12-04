---
title: "Índice"
description: "Clase de índice en retirada. Funciona hasta el 2027-01-01. Para el índice de la página, usa sf-contents."
profile: reference
---

# Índice

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework retirará `sf-outline` porque su nombre coincide con el rol de color `--sf-outline`. Las clases conservan su aspecto hasta el 2027-01-01 y su primer uso en cada página se registra en `SF.deprecations`. Para el índice de una página, usa el componente [Índice](/es/smart/navigation/contents/) `<sf-contents>`, que identifica automáticamente la sección actual durante el desplazamiento.

| Antes | Ahora |
| :--- | :--- |
| `nav.sf-outline` con listas `sf-outline__list` | `<sf-contents>` |

A continuación se documenta el marcado anterior para las páginas que todavía lo usan.

## Ejemplo

:::example {id="components/outline/overview" label="Índice de la página"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `nav.sf-outline` → lista `ul.sf-outline__list` → `li` → enlace `sf-outline__link`. Un `ul.sf-outline__list` anidado dentro de `li` añade otro nivel con sangría.

- La raíz es un `<nav>` con un nombre accesible para distinguir el índice de la navegación principal del sitio.
- Cada nivel de la lista corresponde al nivel de su encabezado: `h2` es el primero y `h3` el anidado. Usa los niveles consecutivos que correspondan a la estructura del contenido.
- El enlace apunta al `id` del título (`href="#install"`).
- El componente funciona sin JavaScript. La aplicación se encarga de marcar la sección actual.

## Estados

### Sección actual

Un enlace con `aria-current="location"` usa el fondo `--sf-primary-container-active` y el color de texto `--sf-on-primary-container`, sin franja en el borde inicial. Aplícalo a un solo enlace, el de la sección visible. El atributo `data-sf-outline-active` da al enlace el mismo aspecto, pero los lectores de pantalla no anuncian ese estado.

:::example {id="components/outline/state-current" label="Enlace normal y enlace actual"}
:::

### Foco

Al llegar al enlace con Tab, aparece el anillo de foco mediante `:focus-visible`. El ejemplo utiliza la clase `focus-visible`, que el CSS del componente trata igual que `:focus-visible`.

:::example {id="components/outline/state-focus" label="Enlace con foco"}
:::

## Accesibilidad

- Usa `nav` con `aria-label` («Contenido de la página») para distinguir el índice de otras regiones de navegación.
- `aria-current="location"` identifica la sección actual para que el lector de pantalla también pueda anunciarla, además de la indicación visual de color.
- Mantén el mismo orden en los enlaces y en los encabezados de la página.
- La sangría de cada nivel anidado se aplica en el inicio lógico de la línea, de modo que cambia de lado cuando se escribe de derecha a izquierda.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Partes | `sf-outline__link`, `sf-outline__list` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-outline`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## Véase también

- [Barra de desplazamiento](/es/components/tools/scrollbar/)
- [Índice `<sf-contents>`](/es/smart/navigation/contents/)
