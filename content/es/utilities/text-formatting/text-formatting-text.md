---
title: "Formato de texto"
description: "Presenta el texto en mayúsculas o minúsculas, o convierte a mayúscula la primera letra de cada palabra."
---

# Formato de texto

Estas clases cambian la presentación de las mayúsculas y minúsculas conservando el texto original en el marcado. Úsalas en etiquetas, botones y títulos de sección cuyo diseño requiera mayúsculas.

## Ejemplo

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Escribe el texto en el marcado con su capitalización normal y aplica las mayúsculas mediante una clase. De ese modo se copia correctamente y los lectores de pantalla pueden leerlo con normalidad. `normalcase` anula una transformación aplicada por una clase o heredada del elemento padre.

```html
<p class="uppercase tracking-wide text-1/2">Sección</p>
<h2 class="uppercase">Título <span class="normalcase">iOS</span></h2>
```

Las mayúsculas se perciben más juntas. En etiquetas cortas, añade espaciado entre letras con `tracking-wide`.

## Limitaciones

- `capitalize` convierte en mayúscula la primera letra de cada palabra, incluidas las preposiciones, y conserva las demás letras tal como aparecen en el marcado.
- El resultado depende del idioma. Especifica `lang` en el documento o en el bloque para que el navegador use las reglas de capitalización adecuadas.
- El texto largo en mayúsculas dificulta la lectura. Reserva las mayúsculas para etiquetas y títulos breves.

## Véase también

- [Espaciado entre letras](/es/utilities/typography/letter-spacing/)
- [Versalitas](/es/utilities/typography/font-variant/)
