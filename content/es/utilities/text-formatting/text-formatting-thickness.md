---
title: "Grosor de la decoración del texto"
description: "Define el grosor del subrayado y de otras líneas decorativas del texto."
---

# Grosor de la decoración del texto

Las clases `decoration-*` con sufijo numérico ajustan el grosor de la línea decorativa del texto. Úsalas para destacar el elemento activo de un menú o un término, o para dibujar una línea más fina.

## Ejemplo

Cada ejemplo subraya el mismo texto con un grosor distinto. La etiqueta indica la clase aplicada.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Escala de grosores"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Uso

El grosor por sí solo no dibuja la línea. Añade la clase a un enlace o a un elemento con `underline`, `overline` o `line-through`. `decoration-auto` conserva el grosor elegido por el navegador y `decoration-font` usa el que indique la fuente.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/es/">Sección activa</a>
```

## Limitaciones

- `decoration-0` establece un grosor de cero. Para quitar la línea por completo, usa `decoration-none`.
- La escala se expresa en `rem` y mantiene sus valores al aumentar el tamaño de la fuente.

## Véase también

- [Líneas de decoración de texto](/es/utilities/text-formatting/text-decoration/)
- [Estilo de las líneas de decoración](/es/utilities/text-formatting/text-decoration-style/)
- [Desplazamiento del subrayado](/es/utilities/text-formatting/text-decoration-offset/)
