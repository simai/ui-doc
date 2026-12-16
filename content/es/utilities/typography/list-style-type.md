---
title: "Estilo del marcador de lista"
description: "Muestra una viñeta o un número como marcador de un elemento de lista, o lo elimina."
---

# Estilo del marcador de lista

Estas clases definen el marcador de los elementos de lista: viñeta (`list-disc`), número (`list-decimal`) o ninguno (`list-none`). Usa `list-none` en listas que se presentan como menús, etiquetas o tarjetas.

## Ejemplo

La clase cambia el marcador independientemente de la etiqueta HTML. El ejemplo muestra `ol` con viñetas y `ul` con números.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Elige la etiqueta según el significado de la lista: `ol` cuando importa el orden y `ul` cuando es irrelevante. La clase solo modifica el aspecto del marcador.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Inicio</li>
  <li>Catálogo</li>
</ul>
```

`list-none` conserva el espacio reservado para el marcador. Quítalo con la clase `p-0`.

## Limitaciones

- En Safari, VoiceOver omite el anuncio de lista si se usa `list-style-type: none`. Para conservarlo, añade `role="list"` a `ul` o `ol`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Posición del marcador de lista](/es/utilities/typography/list-style-position/)
