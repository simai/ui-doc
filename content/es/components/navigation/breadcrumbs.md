---
title: "Ruta de navegación"
description: "Muestra en qué nivel de la jerarquía del sitio se encuentra la página y lleva a los temas padres."
profile: reference
---

# Ruta de navegación

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

La ruta de navegación muestra el recorrido desde el inicio hasta la página actual y permite volver a cualquiera de los niveles superiores. Es una navegación secundaria que complementa al [menú](/es/components/navigation/menu/).

## Ejemplo

:::example {id="components/breadcrumbs/overview" label="Ruta hasta la página actual"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. La sección [Lista](#lista) muestra la variante en forma de lista. Sus partes son las siguientes:

1. Raíz `<nav class="sf-breadcrumbs flex items-cross-center">` con `aria-label`. El CSS del bloque no define `display`: la distribución la proporciona la utilidad `flex`, el salto de línea y los márgenes los define el bloque en sí.
2. Puntos `sf-breadcrumbs-item`: descendientes directos del root: el script cierra solo a estos. Niveles de padre — enlaces `<a>` con modificador `sf-breadcrumbs-item--link`, la página actual — `<span>` con `aria-current="page"`.
3. Dentro de cada elemento — `sf-breadcrumbs-item-container` con etiqueta e icono; las utilidades `flex items-cross-center` los organizan en una fila.
4. Coloca entre los elementos un separador `sf-breadcrumbs-item--separator` con el icono `chevron_right` y `aria-hidden="true"`.

## Variantes

### Lista

El marcado principal del camino es una lista: `nav.sf-breadcrumbs > ol > li`, según `li` en la pequeña etiqueta, el separador se sitúa en `li` antes de la pequeña etiqueta (en el primer caso no hay ninguna). El narrador entonces oye: «lista, 3 ítems». La forma plana del ejemplo anterior también se interpreta: los estilos y el script entienden ambos. El nombre de la pequeña etiqueta se encuentra en `<span>` dentro de `sf-breadcrumbs-item-container`; el nombre puro es envuelto directamente por el script. No se necesitan utilidades para la distribución de listas.

:::example {id="components/breadcrumbs/list" label="Ruta como lista"}
:::

### Ruta sobre el título

Por encima del título de la página, el camino consiste en padres únicos: la página actual la nombra el propio título, no es necesario repetirla en el camino.

:::example {id="components/breadcrumbs/above-heading" label="Secciones superiores sobre el título"}
:::

### Aspecto del elemento

`sf-breadcrumbs-item--link` · [Referencia](#clases)

Enlace (`sf-breadcrumbs-item--link`) — gris, con texto de tono tenue; al pasar el puntero, se oscurece hasta el color principal del texto. Un punto sin modificador tiene el mismo tono tenue, pero no es un enlace: así se representan los niveles que no tienen su propia página. La página actual con `aria-current="page"` está escrita en color principal del texto y en estilo medio. El separador `sf-breadcrumbs-item--separator` se coloca entre los puntos, nunca al principio de la línea, y se refleja al escribir de derecha a izquierda.

:::example {id="components/breadcrumbs/items" label="Aspecto del elemento"}
:::

### Icono

El icono se coloca en `sf-breadcrumbs-item-container` antes de la etiqueta y adopta la altura de la línea del elemento. A menudo se muestra la principal con un solo icono `home`; para esta referencia necesita un nombre accesible mediante `aria-label`.

:::example {id="components/breadcrumbs/icon" label="Icono"}
:::

### Ruta extensa

El camino ocupa una sola línea y se comprime solo cuando no hay suficiente espacio, independientemente de la anchura: la mitad se mueve al botón «…», seguido por la primera parte. El padre y la página actual permanecen, y detrás de «…» se esconden al menos dos partes. Si aún así el nombre se recorta a menos de tres letras, el padre también se mueve a «…». El camino que cabe queda completo incluso en el teléfono.

`data-max-items="4"` añade un límite según el número de elementos; por defecto, no hay límite. `data-expand-label` establece el nombre accesible del botón «…» (sin él: «Mostrar trozos ocultos»). Al hacer clic en «…» se abre el menú con trozos ocultos: el marco carga [menú contextual](/es/components/navigation/context-menu/) cuando el camino se cierra por primera vez. Solo en la página sin cargador y sin este menú, el camino se despliega en el lugar, y el foco se traslada a la primera trozo mostrada.

:::example {id="components/breadcrumbs/long-path" label="Niveles intermedios contraídos"}
:::

### Etiquetas largas

La página actual ocupa el resto de la línea y se realiza el salto de línea por palabras, mientras que los antepasados se comprimen y se recortan con el punto de interrogação; el nombre completo del antepasado recortado se muestra en la sugerencia. En el teléfono (ya a 60rem) el camino no se rompe: lo que no cabe, incluso después de la compactación, se recorta con el punto de interrogação, primero el nombre más largo de los dos.

:::example {id="components/breadcrumbs/long-labels" label="Nombres largos"}
:::

## Estados

El enfoque y el clic pintan el enlace y su icono con el color principal del texto `--sf-on-surface`; estos estados del componente los muestra el propio componente.

### Foco

Al llegar al enlace con Tab, aparece el anillo de foco mediante `:focus-visible`. El ejemplo usa la clase `focus-visible`, que el CSS del componente trata igual que la pseudoclase.

:::example {id="components/breadcrumbs/state-focus" label="Enlace con foco"}
:::

## Accesibilidad

- Raíz — `<nav>` con localización `aria-label`, por ejemplo «Pan de horno»: así la región aparece en la lista de referencias.
- Niveles padre — enlaces nativos, la página actual — texto con `aria-current="page"`, no enlace.
- El enlace-icono obtiene `aria-label`; los separadores e iconos — `aria-hidden="true"`.
- Botón con puntos de interrogação — elemento nativo `<button>` con `aria-expanded="false"` e nombre extraído de `data-expand-label`; especifíquelo en el idioma de la página.
- Los puntos se navegan mediante Tab según el orden del camino; se dibuja el anillo de foco en el componente.

## JavaScript

El script del componente se conecta por sí mismo y atiende cada `.sf-breadcrumbs` en la página, incluidos los agregados más tarde. Reduce el camino largo y lo recalcula cuando se agregan, eliminan o modifican los atributos `data-max-items` y `data-expand-label`; después de dichos cambios, el camino expandido se vuelve oculto.

Al hacer clic en el botón con puntos suspensivos, se dispara el evento `sf-breadcrumb-click` (se muestra, cancelable). En `detail` — `root`, `index` (`'ellipsis'`), `items` (puntos del camino sin separadores), `originalEvent` y `item` con los campos `label`, `ellipsis: true` y `hiddenItems` — puntos ocultos. `preventDefault()` mantiene el camino doblado, por ejemplo para mostrar niveles ocultos en su menú.

:::example {id="components/breadcrumbs/hidden-items" label="Niveles ocultos" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-breadcrumbs` |
| Partes | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-breadcrumbs`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-breadcrumbs-gap` | Distancia entre los elementos de la ruta y los separadores. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Elemento de la ruta sin enlace que no representa la página actual. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Enlace a otra página de la ruta en reposo (gris). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Enlace de la ruta al pasar el puntero o pulsarlo. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Elemento de la página actual. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Icono que separa dos elementos de la ruta. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-breadcrumbs`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## Véase también

- [Menú](/es/components/navigation/menu/)
- [Enlace](/es/components/navigation/link/)
- [Ruta de navegación (componente Smart)](/es/smart/navigation/breadcrumbs/)
