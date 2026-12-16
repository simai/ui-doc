---
title: "Marcador de posición"
description: "Explica el estado vacío: no hay datos, la búsqueda no encontró resultados o la sección no está completada."
profile: reference
---

# Marcador de posición

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

El marcador de posición explica por qué no se muestra contenido: aún no hay datos, la búsqueda no tiene resultados o la sección está vacía. Si todavía se están cargando los datos, usa un [esqueleto de carga](/es/components/feedback/skeleton/). El [componente Smart de estado vacío](/es/smart/feedback/empty-state/) (`kind="processing"`, `value`) incluye motivos predefinidos con botones y un estado de preparación que muestra un indicador de carga o un anillo con porcentaje dentro del círculo del icono.

## Ejemplo

:::example {id="components/placeholder/basic" label="Sección vacía con acción"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. Las partes se anidan así: `sf-placeholder` → imagen `sf-placeholder__visual` y `sf-placeholder__content` → `sf-placeholder__header` con `sf-placeholder__title` y `sf-placeholder__description`, seguido de `sf-placeholder__actions`.

- El bloque, `sf-placeholder__content` y el encabezado `sf-placeholder__title` son obligatorios: indican el estado.
- `sf-placeholder__description` explica la causa o el siguiente paso.
- `sf-placeholder__visual` — ilustración o icono grande; se sitúa como descendiente directo del bloque y no se comprime.
- `sf-placeholder__actions` mantiene una etiqueta clara, si el usuario puede corregir la situación.
- El componente funciona sin JavaScript.

## Variantes

### Disposición

`sf-placeholder--column`, `sf-placeholder--row` · [Referencia](#clases)

`sf-placeholder--column` sitúa la imagen sobre el texto y centra el conjunto. Es la disposición predeterminada para un estado vacío en el centro de una sección. `sf-placeholder--row` coloca la imagen y el texto en una fila y alinea el texto con el inicio de la línea para aprovechar una zona ancha.

:::example {id="components/placeholder/overview" label="Disposiciones del marcador de posición"}
:::

### Vacío, sin resultados y error

El mismo marcado sirve para tres situaciones frecuentes. Si una sección aún está vacía, el título indica qué contendrá y el botón principal permite crear el primer registro. Si una búsqueda no devuelve resultados, el texto de ayuda muestra la consulta y el botón permite borrarla. Si no se han cargado los datos, el icono usa el color de error, el texto explica el motivo y el botón permite reintentar la carga.

:::example {id="components/placeholder/states" label="Sección vacía, búsqueda sin resultados y error de carga"}
:::

## Accesibilidad

- Usa un encabezado real (`h2`–`h4`) del nivel correspondiente a la sección para que el estado vacío figure en la estructura de la página.
- Si la ilustración es decorativa, usa `aria-hidden="true"` en el icono o `alt=""` en la imagen.
- Si el estado vacío aparece después de una acción del usuario, como buscar o filtrar, rodéalo de una región con `role="status"` para anunciar el cambio.
- El botón de acción indica la acción, no el estado: «Crear proyecto», no «Vacio».

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-placeholder` |
| Partes | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modificadores | `sf-placeholder--column`, `sf-placeholder--row` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-placeholder`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## Véase también

- [Esqueleto de carga](/es/components/feedback/skeleton/)
- [Icono destacado](/es/components/content/featured-icon/)
