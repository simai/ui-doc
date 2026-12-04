---
title: "Paginación"
description: "Divide una lista larga en páginas y permite pasar a la página adjunta o deseada."
profile: reference
---

# Paginación

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

La paginación divide una lista larga de resultados en páginas, identifica la página actual y permite avanzar o retroceder. Colócala inmediatamente después de la lista que controla.

Las clases dibujan una línea de números y un campo de número de página. Versiones completas disponibles — en [página inteligente](/es/smart/navigation/pagination/) (atributo `appearance`):

| Apariencia | Aspecto | Dónde se usa |
| :--- | :--- | :--- |
| `field` | `⇤ ‹ [3] de 12 › ⇥` | tabla compacta |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | sitio, catálogo o resultados de búsqueda |
| `arrows` | `‹ Atrás · Página 3 · Siguiente ›` | se desconoce el número de páginas o solo se dispone de una estimación |
| `cursor` | `Ir al principio · Continuar ›` | lista sin números ni última página |
| `more` | `Mostrar más 20` | canal de contenido o selección en una ventana |

En el mismo lugar se muestran el contador «41–60 de 240» y el selector «20 por página ▾».

## Ejemplo

:::example {id="components/pagination/overview" label="Páginas debajo de la lista e intervalo al lado"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<nav class="sf-pagination">` → lista `sf-pagination-list` → elementos `sf-pagination-item`.

- Raíz — `<nav>` de `aria-label`. Navegación entre páginas — solo mediante el cambio de página: el rango «41–60 de 96» y la opción «Por 20 ▾» pertenecen a la lista y se muestran junto a una línea sencilla, fuera de `<nav>`.
- Lista `<ol class="sf-pagination-list">` con utilidades `list-none m-0 p-0`; en cada elemento, una página o una flecha. Los elementos de la fila están separados entre sí por 8 px (en densidad compacta, por 4).
- Número de página — `sf-page-number` con utilidades `flex items-cross-center content-main-center`. Tiene el tamaño de un elemento de control de la primera etapa: cuadrado o más ancho si el número de dígitos en el número es mayor.
- Las flechas «atrás» y «adelante» son botones con icono `sf-icon-button` de apariencia `sf-icon-button--ghost` y esquema `sf-icon-button--on-surface` con clase `sf-pagination-direction`: se expanden la flecha al escribir de derecha a izquierda.
- No hay script en el componente: los números, direcciones y transiciones los define la aplicación o el componente Smart.
- Las demás partes de la tabla de clases — selección del número de filas (`sf-pagination-count`), marcaje de filas seleccionadas, rango — se encarga de la paginación inteligente.

En una columna estrecha — en un teléfono o en una barra lateral — los números se reducen a su cifra, y la fila permanece como una sola fila.

Cuando una lista se sitúa directamente en la página, una línea bajo la fila de paginación marca su final. Dentro de una tarjeta, una superficie gris, un bloque `bg-surface-*`, un panel acoplado o una ventana emergente, el propio fondo o borde delimita la lista. En esos casos la línea es transparente para evitar una segunda línea un píxel por encima del marco. El píxel sigue reservado y la fila conserva su altura. La variable pública `--sf-pagination-divider-color` controla el color de esta línea y de la fila «Mostrar más». Un marco personalizado de página que no constituya una superficie lo establece en `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Variantes

### Tamaño

`sf-pagination--size-1/2` · [Referencia](#clases)

Sin modificador, los números y las flechas tienen el tamaño de control 1 (40 px). `sf-pagination--size-1/2` reduce toda la fila al nivel 1/2 (32 px, con iconos de 20 px), adecuado bajo una tabla compacta. Escribe las flechas con `sf-icon-button--size-1`. El modificador de la fila también reduce su tamaño.

:::example {id="components/pagination/sizes" label="Tamaños 1 y 1/2"}
:::

### Enlaces a páginas

Si cada página tiene su propia dirección, usa enlaces `<a href>` para los números y las flechas. Así se puede abrir cada página en una pestaña nueva o copiar su dirección, y la navegación funciona sin JavaScript. Las flechas tienen el aspecto de botones de icono pero son enlaces con `rel="prev"` y `rel="next"`. Cuando una flecha llega al límite en la primera o última página, se omite su dirección y se le asigna `aria-disabled="true"`. Usa botones si un script cambia la lista sin cambiar de dirección. En el ejemplo, el script solo mueve el indicador de página actual para mantenerte en la documentación.

:::example {id="components/pagination/links" label="Números como enlaces"}
:::

### Intervalo amplio

`sf-page-number--ellipsis` · [Referencia](#clases)

En el rango largo, muestre la primera y última páginas, la actual y sus vecinas, y los salto con el punto y coma `sf-page-number--ellipsis`. El punto y coma es texto, no acción: no recibe foco y su elemento está oculto mediante `aria-hidden="true"`.

:::example {id="components/pagination/long-range" label="Páginas con saltos"}
:::

### Campo de número de página

Para listas extensas, como las de una vista de tabla, coloca un campo entre las flechas. El usuario ve la página actual y puede introducir otra para ir directamente a ella. Usa `sf-pagination-page-field` con el input `sf-input` y la clase `sf-pagination-page-input`. Si sabes cuántas páginas hay, añade después un texto secundario `sf-pagination-of`, por ejemplo «de 12». Para ir al principio, retroceder, avanzar o llegar al final, usa botones de icono con la clase `sf-pagination-direction`. Tu código debe implementar el salto al número introducido. El componente Smart [`<sf-pagination>`](/es/smart/navigation/pagination/) genera esta disposición, calcula el total a partir de `total` y `page-size`, navega mediante `Enter` y emite `sf-page-change` al cambiar de página.

:::example {id="components/pagination/page-field" label="Campo de número de página"}
:::

## Estados

El número se muestra como un botón transparente: en estado de reposo sin etiqueta, al pasar el puntero y al hacer clic — con relleno del botón. Estos estados del componente los muestra el propio componente.

### Actual

La clase `selected` (o `aria-current="page"`) destaca la página actual con un relleno suave del color principal `--sf-primary-container`, sin marco. Añada `aria-current="page"`.

:::example {id="components/pagination/state-current" label="Página normal y página actual"}
:::

### Desactivada

La clase `disabled` atenúa el número; al botón le asigna el atributo `disabled` para que no reciba el foco. Desactive el icono no accesible en la primera o última página mediante el atributo `disabled`, como en el ejemplo principal.

:::example {id="components/pagination/state-disabled" label="Número deshabilitado"}
:::

### Foco

El número en foco obtiene un anillo según `:focus-visible`. En el ejemplo, el foco se muestra mediante la clase `focus-visible`, que el CSS del componente lee igual que un pseudoclase.

:::example {id="components/pagination/state-focus" label="Número con foco"}
:::

## Uso

### Nombres anteriores

`sf-page-number--circle` es un nombre anterior. Ya no se dibuja un círculo: hasta el 2027-01-01, la clase muestra un cuadrado y registra su uso en `SF.deprecations`. Puedes conservar o quitar `sf-page-number--square`, ya que el cuadrado es la única forma. Sustituye el contador «Resultados: …» de `<nav>` (`sf-pagination-total`) por el intervalo de resultados junto a la fila.

## Accesibilidad

- Raíz — `<nav>` con `aria-label`, por ejemplo «Páginas de resultados»; números — lista.
- La página actual lleva `selected` y `aria-current="page"`.
- A los números, asigne `aria-label` tipo «Página 4», a las flechas — «Página anterior» y «Página siguiente»; a las iconos — `aria-hidden="true"`.
- El punto y coma está oculto del hablante de pantalla y no forma parte del orden de Tab.
- Los números y las flechas se activan con Enter, los botones — y con el espacio; el anillo de foco dibuja el componente.

## Clases

**`sf-pagination`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-pagination` |
| Partes | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modificadores | `sf-pagination--footer`, `sf-pagination--more` |
| Tamaños | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-page-number` |
| Modificadores | `sf-page-number--ellipsis`, `sf-page-number--square` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de las reglas base del bloque (`.sf-pagination`, `.sf-page-number`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## Véase también

- [Paginación (componente Smart)](/es/smart/navigation/pagination/)
- [Botones de icono](/es/components/actions/icon-buttons/)
