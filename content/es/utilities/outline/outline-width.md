---
title: "Grosor del contorno"
description: "Establece el grosor del contorno externo desde 0 hasta 4 píxeles."
---

# Grosor del contorno

Las clases `outline-{n}` definen `outline-width`, el grosor del contorno exterior. Combínalas con `outline` o con una clase de estilo. Los grosores principales son `outline-0`, `outline-1` y `outline-2`. `3` y `4` amplían la escala. SIMAI Framework ya muestra el [foco del teclado](/es/guide/size-and-type/focus/). Usa las clases con `focus-visible:` solo si el elemento requiere un contorno propio.

## Ejemplo

### Escala

Para cada ejemplo — una clase de grosor; color y margen definen `outline-primary outline-offset-2`.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Foco

El contorno se agranda solo en estado de foco. Haga clic en la primera botón y mueva el foco a la segunda usando la tecla Tab: `focus:` se activa en ambos casos, `focus-visible:` — solo al trabajar con teclado.

:::example {id="utilities/outline/outline-width-states" label="focus: y focus-visible:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `focus-visible:` y `focus:`. Ejemplo: `focus-visible:outline-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Uso

| Clase | Grosor con `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

La clase de grosor del contorno no incluye: al elemento le corresponde por defecto el estilo del contorno `none`. Agregue la clase `outline` del núcleo o la clase [estilo](/es/utilities/outline/outline-style/).

### Clases del núcleo outline y outline-none

| Clase | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` dibuja un contorno continuo de un píxel con el color de borde de la región y configura a la vez el grosor, el color y el estilo. Las clases de grosor o de color permiten después ajustar su propiedad respectiva. `outline-none` elimina el grosor del contorno. Estas clases carecen de prefijos de ancho de pantalla y de estado.

El núcleo dibuja el foco del teclado mediante la regla `:focus-visible` y las variables de foco. Consulta [Foco](/es/guide/size-and-type/focus/). Si aplicas `outline-none` al elemento que recibe el foco, también ocultarás ese anillo. Al recibir el foco, `outline` también sustituye el anillo por su propio contorno fino. Para que el foco siga siendo visible, añade clases de estado, por ejemplo `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Enviar</button>
```

## Limitaciones

- `outline-0` deja el contorno sin grosor; en el elemento en foco, elimina el foco visible.
- No existe un prefijo de ancho de pantalla para la familia; los estados son `focus:` y `focus-visible:`.

## Véase también

- [Estilo del contorno](/es/utilities/outline/outline-style/)
- [Color del contorno](/es/utilities/outline/outline-color/)
- [Separación del contorno](/es/utilities/outline/outline-offset/)
- [Foco](/es/guide/size-and-type/focus/)
