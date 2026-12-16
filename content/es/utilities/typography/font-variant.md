---
title: "Versalitas"
description: "Muestra las minúsculas como versalitas, letras mayúsculas de tamaño reducido."
---

# Versalitas

La clase `small-caps` muestra las minúsculas como versalitas, es decir, mayúsculas de la altura de las minúsculas. Úsala en siglas dentro del texto, pies de ilustración y títulos que tienen tipografía editorial. `small-caps-none` desactiva las versalitas.

## Ejemplo

`small-caps-none` restablece las minúsculas normales dentro de un texto en versalitas.

:::example {id="utilities/typography/font-variant" label="small-caps y small-caps-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

```html
<p>El documento recibió la aprobación del <span class="small-caps">ministerio del interior</span> y del Ministerio de Hacienda.</p>
```

Si la fuente carece de versalitas, el navegador las simula reduciendo las mayúsculas. El trazo resultante parece más fino que el del resto del texto.

## Limitaciones

- Además de activar las versalitas, `small-caps-none` desactiva el interletraje automático (`font-feature-settings: "kern" off`). Los pares de letras se muestran sin ajustes individuales.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Formato de texto](/es/utilities/text-formatting/text-formatting-text/)
- [Variantes numéricas](/es/utilities/typography/font-variant-numeric/)
