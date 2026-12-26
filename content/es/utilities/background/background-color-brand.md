---
title: "Colores de marca para el fondo"
description: "Rellena el elemento con el color característico de la red social o servicio — para botones «compartir» y enlaces a perfiles."
---

# Colores de marca para el fondo

Las clases `bg-{servicio}` rellenan el elemento con el color oficial de la red social o del mensajero. Utilízalas para los botones «Compartir» y los enlaces a perfiles, donde el color reconocible del servicio es más importante que el color del tema.

## Ejemplo

### Colores de los servicios

Para cada ejemplo — una clase que lo rellena.

:::example {id="utilities/background/background-color-brand" label="Colores de marca"}
:::

### Color al pasar el mouse

Con prefijo `hover:` el color del servicio aparece al pasar el puntero.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp y hover:bg-telegram"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:bg-fb`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## Uso

El color de marca no cambia según el tema. Elige tú el color del texto y del icono, y verifica el contraste: en colores claros (`bg-snapchat`, `bg-qzone`) se requiere texto oscuro, en los demás — texto claro.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

Para un conjunto tranquilo de botones, mantenga un relleno neutro y muestre el color del servicio solo al pasar el ratón:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## Limitaciones

- `bg-fb-messenger` en la compilación no rellena el elemento: la clase asigna el gradiente al atributo `background-color`, y el navegador ignora este valor.
- `bg-instagram` e `bg-skype` definen el gradiente mediante la propiedad `background`; este clase elimina la imagen de fondo, el tamaño y la posición definidos por otros clases.
- No existe prefijo de anchura de pantalla para la familia; de los estados solo hay `hover:`.

## Véase también

- [Color de fondo](/es/utilities/background/background-color/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
