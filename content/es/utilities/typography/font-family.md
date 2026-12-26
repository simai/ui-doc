---
title: "Familia tipográfica"
description: "Cambia la familia tipográfica del texto a una fuente con serifa, sin serifa o monoespaciada."
---

# Familia tipográfica

Las clases `sans`, `serif` y `mono` eligen la familia tipográfica mediante los tokens del tema. Usa `mono` para código, identificadores y cifras que quieras comparar por posición, y `serif` para un texto con aspecto editorial.

## Ejemplo

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## Uso

Cada clase lee su propio token: `--sf-sans`, `--sf-serif` o `--sf-mono`. El token contiene una lista de fuentes y el navegador usa la primera disponible.

```html
<p>Comando de compilación: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Cita en una tipografía de lectura.</blockquote>
```

Para aplicar una fuente de marca en todos estos elementos, redefine el token en el tema del proyecto:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Limitaciones

- El tema (`--sf-text--family`) define la fuente principal de la página. La clase `sans` tiene un propósito distinto: `sans` usa la lista de fuentes del sistema, por lo que el resultado puede diferir del resto del texto.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tipografía](/es/guide/size-and-type/typography/)
- [Todos los tokens](/es/guide/colour/all-tokens/)
