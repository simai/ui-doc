---
title: "Tratamiento de espacios en blanco"
description: "Controla si se conservan los espacios y los saltos de línea del marcado y si el texto se ajusta al ancho disponible."
---

# Tratamiento de espacios en blanco

Estas clases definen la propiedad `white-space`, que determina si los espacios consecutivos se reducen a uno, si se conservan los saltos de línea del marcado y si el texto se ajusta al ancho del bloque. Úsalas en direcciones, poemas, código y texto introducido por el usuario.

## Ejemplo

Todos los ejemplos contienen el mismo texto, con espacios adicionales, un salto de línea y una sangría en la segunda línea.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Espacios | Saltos de línea | Ajuste de línea según el ancho |
| :--- | :--- | :--- | :--- |
| `whitespace-normal` | se combinan | se convierten en un espacio | disponible |
| `wrap-none` | se combinan | se convierten en un espacio | ninguno |
| `pre` | se conservan | se conservan | ninguno |
| `pre-line` | se combinan | se conservan | disponible |
| `pre-wrap` | se conservan | se conservan | disponible |

Para mostrar un comentario, una dirección u otro texto introducido por el usuario conservando sus saltos de línea, usa `pre-line` o `pre-wrap`:

```html
<p class="pre-line">{{ comment }}</p>
```

## Limitaciones

- `wrap-none` y `pre` impiden los saltos de línea automáticos. Si el texto desborda el bloque, añade desplazamiento con `overflow-auto` o recorte con `truncate`.
- `pre` y `pre-wrap` también conservan la sangría al principio de las líneas del marcado. Empieza el texto al inicio de la línea.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Ajuste del texto](/es/utilities/typography/text-wrap/)
- [Saltos de línea](/es/utilities/typography/word-break/)
- [Truncamiento del texto](/es/utilities/typography/text-overflow/)
