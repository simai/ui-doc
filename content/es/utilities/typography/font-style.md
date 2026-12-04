---
title: "Estilo de fuente"
description: "Aplica o quita la cursiva del texto, por ejemplo en una etiqueta em."
---

# Estilo de fuente

La clase `italic` aplica cursiva y `italic-none` restablece la letra redonda. Úsalas cuando la cursiva tenga una función decorativa.

## Ejemplo

`italic-none` quita la cursiva que el navegador aplica a la etiqueta `em`.

:::example {id="utilities/typography/font-style" label="italic y italic-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Para dar énfasis semántico, usa `<em>`. El navegador lo mostrará en cursiva y los lectores de pantalla podrán identificar el énfasis. Reserva las clases para los cambios visuales:

```html
<p class="italic color-on-surface-variant">Pie de ilustración</p>
<em class="italic-none weight-bold">Énfasis en negrita en lugar de cursiva</em>
```

## Limitaciones

- Si la fuente carece de cursiva, el navegador la simula inclinando las letras normales.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Grosor de la fuente](/es/utilities/typography/font-weight/)
- [Familia tipográfica](/es/utilities/typography/font-family/)
