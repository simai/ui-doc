---
title: "Sangría del texto"
description: "Aplica a la primera línea del párrafo una sangría de la escala de espaciado."
---

# Sangría del texto

Las clases `indent-*` definen la sangría de la primera línea de un párrafo. Úsalas en textos continuos, como artículos, contratos o libros, donde la sangría distingue los párrafos sin añadir espacio vertical.

## Ejemplo

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |

## Uso

Los valores proceden de la escala de espaciado `--sf-space-*`, que también usan los márgenes y el relleno. `indent-0` quita la sangría, por ejemplo en el primer párrafo después de un título.

```html
<article>
  <p class="indent-0">Primer párrafo sin sangría.</p>
  <p class="indent-3">Párrafo siguiente con sangría en la primera línea.</p>
</article>
```

## Limitaciones

- `indent-2` y `indent-3` producen la misma sangría porque los tokens `--sf-space-2` y `--sf-space-3` tienen el mismo valor.
- La sangría se aplica al inicio de la línea. En un documento de derecha a izquierda, ese lado es el derecho.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Márgenes](/es/utilities/indents/margin/)
