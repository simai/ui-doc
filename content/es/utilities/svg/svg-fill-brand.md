---
title: "Relleno SVG con colores de marca"
description: "Rellena el icono SVG con el color oficial de la red social o servicio."
---

# Relleno SVG con colores de marca

Las clases de este grupo definen `fill` el color característico del servicio: `fill-telegram`, `fill-vk`, `fill-youtube` y otros. Úsalas para iconos de enlaces a redes sociales.

## Ejemplo

### Colores

:::example {id="utilities/svg/svg-fill-brand" label="Colores de marca"}
:::

### Al pasar el cursor

Pase el puntero sobre el icono: el icono neutro adopta el color oficial.

:::example {id="utilities/svg/svg-fill-brand-hover" label="hover:fill-* del color de la marca"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:fill-fb`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Ícono neutro con color al pasar el ratón

Una fila de iconos de redes sociales se ve más tranquila en un color neutro; el color propio aparece al pasar el cursor:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

El color de fondo del botón de red social lo definen las clases [del color propio de fondo](/es/utilities/background/background-color-brand/).

## Limitaciones

- Los colores propios se definen por un número y no cambian con el tema. `fill-tiktok` y `fill-qq` son negros, `fill-tumblr` es casi negro: en superficies oscuras no son visibles. Para el tema oscuro, asigna un fondo o un color neutro.
- Para un icono de enlace sin texto se necesita una etiqueta: `aria-label` del enlace.
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Color de relleno](/es/utilities/svg/svg-fill-color/)
- [Color de fondo de la marca](/es/utilities/background/background-color-brand/)
