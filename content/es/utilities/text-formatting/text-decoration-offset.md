---
title: "Desplazamiento del subrayado"
description: "Separa el subrayado del texto para evitar que la línea se cruce con los trazos descendentes de las letras."
---

# Desplazamiento del subrayado

Las clases `decoration-offset-*` definen la distancia entre el texto y la línea de subrayado. Úsalas si el subrayado atraviesa los descendentes de las letras o si el diseño requiere más separación.

## Ejemplo

Los ejemplos subrayan el texto con distintas separaciones. La etiqueta indica la clase aplicada.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Escala de desplazamiento"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Uso

La separación solo afecta al subrayado. Añade la clase a un enlace o a un elemento con `underline`. `decoration-offset-auto` restablece la separación que elige el navegador.

```html
<a class="underline decoration-offset-2" href="/es/">Documentación</a>
```

La separación y el grosor `decoration-*` permiten destacar el subrayado, por ejemplo en el elemento activo de un menú.

## Limitaciones

- La separación no mueve las líneas `overline` y `line-through`.
- Los valores de la escala se expresan en `rem` y mantienen su tamaño cuando crece la fuente. Por eso, la misma separación resulta menos visible con texto muy grande.

## Véase también

- [Líneas de decoración de texto](/es/utilities/text-formatting/text-decoration/)
- [Grosor de la decoración del texto](/es/utilities/text-formatting/text-formatting-thickness/)
