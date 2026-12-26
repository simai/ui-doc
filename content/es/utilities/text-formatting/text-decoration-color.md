---
title: "Color de las líneas de decoración"
description: "Aplica un color funcional del tema al subrayado y a otras líneas decorativas del texto."
---

# Color de las líneas de decoración

Las clases `decoration-*` definen el color de la línea decorativa independientemente del color del texto. Úsalas para aplicar un color de acento o estado a la línea y mantener el color normal del texto.

## Ejemplo

### Funciones

Colores de acento y estado en texto subrayado.

:::example {id="utilities/text-formatting/text-decoration-color" label="Roles de acento y de estado"}
:::

### Valores auxiliares

`decoration-current` aplica a la línea el color del texto. `decoration-transparent` vuelve invisible la línea sin alterar el diseño.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### Estados

El prefijo cambia el color de la línea durante el estado correspondiente. Pasa el puntero sobre el primer enlace, enfoca el segundo con Tab y mantén pulsado el tercero.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: y active:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:`, `focus:` y `hover:`. Ejemplo: `active:decoration-inherit`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Uso

Una clase de color solo modifica una línea existente. Aplícala a un enlace o a un elemento con `underline`. Los colores pertenecen al grupo `outline`, destinado a las líneas y los gráficos.

```html
<a class="underline decoration-primary hover:decoration-current" href="/es/">Documentación</a>
<span class="underline decoration-wavy decoration-error">errata</span>
```

La combinación de `decoration-transparent` y `hover:decoration-*` oculta la línea y la muestra al pasar el puntero.

## Limitaciones

- `decoration-inherit` no hereda el color de la línea del elemento padre. La variable `--sf-inherit` con el valor `inherit` deja la propiedad sin un valor aplicable y la línea adopta el color del texto.
- `decoration-current` utiliza el token `--sf-currentColor`, que el tema no declara. En ese caso, la línea toma el color del texto, el valor predeterminado de la propiedad.
- El color de la línea debe ir acompañado de otra señal. Indica un error también con texto o con un icono.

## Véase también

- [Líneas de decoración de texto](/es/utilities/text-formatting/text-decoration/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
- [Roles de color](/es/guide/colour/colour-roles/)
