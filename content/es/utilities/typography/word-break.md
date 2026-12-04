---
title: "Saltos de línea"
description: "Permite o impide dividir palabras y enlaces largos que no caben en una línea."
---

# Saltos de línea

Estas clases controlan si puede dividirse una palabra que supera el ancho del bloque. Úsalas en columnas estrechas para enlaces, direcciones de correo, identificadores y otras cadenas largas sin espacios.

## Ejemplo

Los ejemplos muestran el mismo texto y el mismo enlace largo en bloques de idéntico ancho.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Función |
| :--- | :--- |
| `text-break-word` | divide la palabra solo si no cabe entera en una línea |
| `text-break-all` | permite dividir cualquier palabra al final de la línea para llenarla |
| `text-break-normal` | conserva las palabras enteras, aunque una palabra larga desborde el bloque |

Los estilos base de SIMAI Framework ya permiten dividir las palabras que no caben en párrafos, listas, tablas y citas. `text-break-normal` desactiva ese comportamiento y `text-break-word` lo activa para otros elementos:

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Limitaciones

- `text-break-all` también divide palabras cortas y dificulta la lectura. Resérvala para código e identificadores y evita aplicarla a texto corriente.
- Estas clases no insertan guiones. Para separar las palabras por sílabas, especifica la propiedad `hyphens` y el atributo `lang`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Ajuste del texto](/es/utilities/typography/text-wrap/)
- [Tratamiento de espacios en blanco](/es/utilities/typography/white-space/)
