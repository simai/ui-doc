---
title: "Ajuste del texto"
description: "Controla los saltos de línea, equilibra los títulos y facilita la lectura de los párrafos."
---

# Ajuste del texto

Estas clases determinan cómo divide el navegador el texto en líneas. Usa `text-balance` en títulos para equilibrar la longitud de sus líneas, `text-pretty` en párrafos para evitar que la última línea conste de una sola palabra y `text-nowrap` para mantener el texto en una línea.

## Ejemplo

La etiqueta sobre cada ejemplo indica su clase. Estas clases conservan el texto que se copia y no insertan caracteres de salto de línea.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Dónde se usa |
| :--- | :--- |
| `text-wrap` | ajuste de línea normal al ancho del bloque |
| `text-balance` | títulos y entradillas breves de varias líneas |
| `text-pretty` | párrafos |
| `text-nowrap` | botones, etiquetas, comandos y líneas de código |

```html
<h2 class="text-balance">Título largo de varias líneas</h2>
<p class="text-pretty">Párrafo con una última línea equilibrada…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Para una línea con `text-nowrap`, define cómo gestionar el desbordamiento: permite el desplazamiento con `overflow-auto` o recorta el texto con `truncate`.

## Limitaciones

- Los navegadores solo aplican `text-balance` a bloques de pocas líneas. El texto largo mantiene el ajuste normal.
- `text-balance` y `text-pretty` se aplican en los navegadores compatibles. Los demás usan el ajuste de línea normal.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tratamiento de espacios en blanco](/es/utilities/typography/white-space/)
- [Saltos de línea](/es/utilities/typography/word-break/)
- [Truncamiento del texto](/es/utilities/typography/text-overflow/)
