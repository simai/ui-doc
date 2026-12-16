---
title: "Emojis"
description: "Componente saliente: funciona hasta 2027-01-01; los emojí en el texto se escriben como símbolo sin clase."
profile: reference
---

# Emojis

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework retirará `sf-emoji` (C187 (8)). Conserva su aspecto hasta el 2027-01-01 y registra el primer uso en cada página en `SF.deprecations`. Al escribir marcado nuevo, inserta directamente el carácter emoji en el texto, sin clase. Para comunicar estados y acciones, usa [iconos](/es/components/content/icons/) y palabras.

A continuación se documenta el marcado anterior para las páginas que todavía lo usan.

## Ejemplo

:::example {id="components/emoji/overview" label="Emoji en una línea de texto"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<span class="sf-emoji">` con símbolo dentro.

- Sin una clase de tamaño, el emoji usa el nivel `1`, igual que el texto normal.
- Asigne `role="img"` y `aria-label` al emoji con significado, y `aria-hidden="true"` al decorativo (véase «Accesibilidad»).

## Variantes

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` coinciden con los niveles tipográficos. Elige el mismo nivel que el del texto que rodea al símbolo. Un símbolo más grande aumenta la altura de la línea. En una línea de nivel 1, un símbolo de tamaño 2 aumenta la altura de 24 a 28 px, y uno de tamaño 3 la lleva a 36 px. Coloca los símbolos grandes fuera del párrafo.

:::example {id="components/emoji/sizes" label="Tamaños de los emojis"}
:::

## Accesibilidad

- Si el símbolo aporta significado, añade `role="img"` y usa `aria-label` para describirlo. De lo contrario, el lector de pantalla podría anunciar el nombre que le asigna el sistema u omitirlo.
- Oculta el símbolo decorativo: `aria-hidden="true"`.
- No indiques el estado, error o acción solo con emojis: a lado debe haber texto.

:::example {id="components/emoji/semantics" label="Emoji con significado y emoji decorativo"}
:::

## JavaScript

El marcado `sf-emoji` funciona sin script. El componente registra la clase `Emoji`, que construye el elemento a partir de estos parámetros: `emoji` es el símbolo, `name` permite usar un código corto en su lugar, `label` o `title` proporcionan el nombre accesible, `decorative` oculta el símbolo a las tecnologías de asistencia y también se admite `size`. Sin `decorative`, el elemento recibe `role="img"` y `aria-label`. El componente no emite eventos.

`skin` define el tono de piel: `1`–`5`, o bien `light`, `medium-light`, `medium`, `medium-dark` y `dark`. El tono forma parte del propio carácter. La clase añade el modificador de tono a los símbolos compatibles y deja los demás tal como están.

`SF.Loader` aparece al evento `sf-loader-init` en `window`; `SF.Loader.ready('Emoji', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Festival', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Hola', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Tamaños | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-emoji`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## Véase también

- [Iconos](/es/components/content/icons/)
