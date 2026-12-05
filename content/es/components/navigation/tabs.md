---
title: "Pestañas"
description: "Alternar secciones relacionadas del contenido en una página sin navegación."
profile: reference
---

# Pestañas

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Las pestañas muestran una de varias secciones relacionadas sin salir de la página. Usa etiquetas cortas que describan distintos aspectos del mismo contenido. Si se trata de etapas sucesivas de un proceso, usa el componente [Pasos](/es/components/navigation/step/).

## Ejemplo

:::example {id="components/tabs/overview" label="Pestañas subrayadas"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-tabs` → `sf-tabs-top-container` → lista de opciones `sf-tabs-top`. A su lado, `sf-tabs-main-container` contiene los paneles `sf-tabs-main-tab`.

- Raíz `sf-tabs` con utilidades `flex flex-col`; el aspecto y el tamaño definen los modificadores de la raíz.
- `sf-tabs-top-container` (utilidad `flex`) dibuja la línea inferior bajo las opciones.
- `sf-tabs-top` con la utilidad `flex` e `aria-label` — lista de ítems; los ítems están allí mismo.
- Punto — botón `sf-button` (o `sf-icon-button`) con apariencia, esquema y tamaño de botón, normalmente `sf-button--default sf-button--primary sf-button--size-1`; etiqueta — en `sf-button-text-container`. El aspecto de las pestañas cambia el color de los botones, la iconografía y la etiqueta del punto se aplica automáticamente: no se necesitan utilidades `flex items-cross-center` en el botón.
- Las paneles `sf-tabs-main-tab` en `sf-tabs-main-container` se vinculan con los puntos en orden: igual número de puntos y paneles.
- Las líneas de elementos no se rompen ni se despliegan: los elementos que no caben se mueven al botón «Más (n)» al final de la línea. El elemento seleccionado siempre permanece en la línea y el orden de los elementos no cambia.

## Variantes

### Apariencia

`sf-tabs--underline`, `sf-tabs--pills` · [Referencia](#clases)

Las pestañas tienen dos variantes. La predeterminada muestra una línea y no necesita un modificador, aunque puedes indicarla con `sf-tabs--underline`. Las opciones de texto se colocan juntas y una línea del ancho de la etiqueta subraya la elegida. Es la variante habitual para secciones de página o tarjetas. En la variante con fondo `sf-tabs--pills`, las opciones se separan 4 px. La seleccionada tiene un fondo suave en el color principal (`--sf-primary-container`). Las demás se muestran como texto sin borde ni relleno y se resaltan al pasar el puntero. Usa esta variante para filtros o para cambiar de período.

La etiqueta seleccionada aparece en negrita, pero no cambia el ancho del elemento: los vecinos no se desplazan al seleccionar.

:::example {id="components/tabs/appearance" label="Línea e indicador de fondo"}
:::

### Tamaño

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` · [Referencia](#clases)

Los tamaños de las pestañas siguen la escala de los botones. El modificador en la raíz ajusta el tamaño del texto, el espaciado interior y la distancia al icono. Aplica el mismo tamaño a los botones de las opciones (`sf-button--size-1/2`, `sf-button--size-1`, `sf-button--size-2`). Una opción de tamaño 1 mide 40 px de alto, igual que un botón de ese tamaño.

:::example {id="components/tabs/sizes" label="Tres tamaños"}
:::

### Disposición

`sf-tabs--vertical` · [Referencia](#clases)

Por defecto, los elementos están alineados en fila sobre las paneles. `sf-tabs--vertical` los coloca en columna junto al panel — para configuraciones con una lista larga de secciones. Proporciona a la raíz las utilidades `flex flex-row`, al listado — `flex flex-col`; así, las flechas del teclado funcionan hacia arriba y hacia abajo.

:::example {id="components/tabs/orientation" label="Disposición"}
:::

### Solo iconos

El punto puede ser un botón-icono `sf-icon-button` — para un panel compacto de herramientas. A cada uno le corresponde `aria-label`, la icono está oculta mediante `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Pestañas con iconos"}
:::

## Estados

### Seleccionado

El elemento seleccionado y su pestaña obtienen la clase `selected`, mientras que las demás pestañas obtienen `hidden`. La pestaña inicial recibe el atributo `data-active-index` en el nodo raíz — numerado desde cero — o la clase `selected` en el elemento; sin ellos, la primera está abierta. El script mantiene `data-active-index` igual a la pestaña abierta, y el cambio de atributo la interrumpe.

:::example {id="components/tabs/state-selected" label="Segunda pestaña abierta"}
:::

### Desactivada

El atributo `disabled` en el botón (o la clase `disabled`, o `aria-disabled="true"`) impide seleccionar el elemento: el clic y las flechas lo omiten.

:::example {id="components/tabs/disabled" label="Pestaña deshabilitada"}
:::

### Foco

El elemento en foco recibe el anillo de botón según `:focus-visible`. En el ejemplo, el foco se muestra mediante la clase `focus-visible`, que el CSS del botón lee igual que el pseudoclase.

:::example {id="components/tabs/state-focus" label="Elemento con foco"}
:::

## Uso

### Nombres anteriores

Los nombres anteriores funcionan hasta 2027-01-01 y se indican en `SF.deprecations`.

| Antes | Ahora |
| :--- | :--- |
| `sf-tabs` sin modificador muestra botones con relleno. | Sin modificador de apariencia, las pestañas muestran una línea. |
| `sf-tabs--full` | Línea; los puntos dividen la línea por partes iguales, cada uno no más allá de su etiqueta |
| `sf-tab` con `nav > ul > li` y las partes `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` con botones en `sf-tabs-top` |
| `data-active` en la raíz `sf-tab` | `data-active-index` en la raíz o la clase `selected` en el elemento |
| `SF.Tab` | `SF.Tabs.init()` y `SF.Tabs.activate()` |
| evento `sf:tab-change` | En las pestañas de clase, los eventos no tienen: siga el `data-active-index` o tome el `<sf-tabs>` con el evento `sf-tabs-change` |

La antigua dirección de la página de la pestaña individual dirige aquí.

## Accesibilidad

El script asigna los roles y establece las relaciones automáticamente:

- `sf-tabs-top` recibe `role="tablist"` y `aria-orientation` (`vertical` en `sf-tabs--vertical`). El atributo `aria-label` de la raíz se traslada a la lista si esta aún no lo tiene.
- Los puntos reciben `role="tab"`, `aria-selected`, `aria-controls` y el nombre desde la etiqueta, el panel — `role="tabpanel"`, `aria-labelledby` y `tabindex="0"`;
- solo la opción seleccionada permanece en el orden de tabulación.

Teclas: flechas izquierda y derecha (en verticales: arriba y abajo) seleccionan el punto accesible adyacente y lo abren inmediatamente; al escribir de derecha a izquierda, el comportamiento es simétrico; Home y End van al primer y último elemento; Enter y espacio activan el botón. Asigna un nombre accesible a cada grupo de pestañas mediante `aria-label`.

## JavaScript

El script se conecta por sí mismo y atiende cada `.sf-tabs`, incluidos los agregados posteriormente. Monitorea los puntos y paneles: se pueden agregar nuevas parejas sin necesidad de reinicialización. Los corrales dibujados por el componente Smart `<sf-tabs>` son ignorados. El script no envía eventos de cambio; el evento `sf-tabs-change` lo proporciona al componente Smart.

:::example {id="components/tabs/dynamic" label="Añadir una pestaña"}
:::

`SF.Tabs.activate(root, index)` abre la pestaña por número, `SF.Tabs.init(target)` conecta los corres dentro de `target` y recalculará el marcado modificada. El componente registra la clase `Tabs`: `SF.Loader` se muestra al evento `sf-loader-init` en `window`, y `SF.Loader.ready('Tabs', callback)` activa `callback` cuando el script se cargue.

:::example {id="components/tabs/activate" label="Crear una pestaña desde el código" preview=sandbox}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-tabs` |
| Partes | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modificadores | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Tamaños | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-tabs`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-tabs-color` | Color de la etiqueta y del icono de la pestaña en estado normal para los tipos `underline` y `full`; en estado seleccionado — propio. | `var(--sf-on-surface-variant)`; depende de la apariencia |
| `--sf-tabs-indicator-color` | Color de la línea bajo la pestaña seleccionada en la variante `underline`. | `var(--sf-primary)`; depende de la apariencia |
| `--sf-tabs-indicator-width` | Espesor de la línea bajo las letras de la pestaña seleccionada en forma de underline; la altura de la pestaña no cambia. | `calc(var(--sf-px) * 2)`; depende de la apariencia y del tamaño |
| `--sf-tabs-border-color` | Color del separador entre las pestañas; en los tipos `pills`, `full` y en las pestañas verticales no hay ninguno. | `var(--sf-outline-variant)`; depende de la apariencia |
| `--sf-tabs-border-width` | Espesor del separador entre las pestañas; el conjunto `underline` se sitúa sobre él. | `var(--sf-px)`; depende de la apariencia |
| `--sf-tabs-gap` | Espacio entre pestañas: como "línea" no hay — las pestañas están pegadas, entre las placas —sf-space-1, entre las filas de pestañas verticales —sf-space-1/4. | `var(--sf-space-0)`; depende de la apariencia y del tamaño |
| `--sf-tabs-padding-inline` | Margen lateral de la pestaña en los estilos "línea" y vertical; en la etiqueta no hay margen, por lo que la línea tiene ancho equivalente a la letra. Línea: margen del botón de tamaño de pestañas (--sf-ui-N--space-x, donde N es el tamaño); la primera pestaña no tiene margen al inicio, la última sí al final, si la línea no se divide equitativamente (fit). Vertical: --sf-space-1, como en la columna del menú. | `var(--sf-ui-1--space-x)`; depende de la apariencia y del tamaño |
| `--sf-tabs-sticky-top` | A qué distancia del tope de la ventana se detiene el conjunto de pestañas fijas (sticky): la altura de la cabecera fija sobre él. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-tabs`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-tabs--bar-pad` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## Véase también

- [Pasos](/es/components/navigation/step/)
- [Pestañas](/es/smart/navigation/tabs/)
