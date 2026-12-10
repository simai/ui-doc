---
title: "Menú"
description: "Recorre los apartados del sitio: verticalmente en la barra lateral o en línea en la cabecera, con submenús."
profile: reference
---

# Menú

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

El menú navega por secciones del sitio, por secciones o por el área de panel personal. Desarrolla grupos de secciones anidadas. Un componente se muestra verticalmente en la barra lateral, como línea en la cabecera o como árbol de documentación. Para acciones sobre el objeto seleccionado, utilice el [menú contextual](/es/components/navigation/context-menu/). El menú de datos, con la página actual y el estado de las ramas, reúne un componente Smart [Menú](/es/smart/navigation/menu/): su marcado, que él mismo dibuja, no es tocado por el script del menú de clase.

## Ejemplo

:::example {id="components/menu/overview" label="Menú vertical"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: una lista `<ul class="sf-menu">` dentro de `<nav>` con `aria-label`, y sus elementos `<li class="sf-menu-item">`.

- Un elemento normal contiene un enlace `<a class="sf-menu-element">`.
- Rama — punto con sección anidada `<ul class="sf-menu">` y texto de etiqueta directamente en `<li>`. El script convierte la etiqueta en un botón de despliegue `sf-menu-element` con flecha, lo vincula al menú secundario a través de `aria-expanded` y `aria-controls`, y oculta el menú cerrado. Cada menú secundario tiene su propio `id`, y `aria-controls` lo nombra exactamente así.
- Enlace con secciones (`<a class="sf-menu-element" href>` y lista anidada): al iniciar, se divide en enlace y botón separado con flecha; el enlace dirige a la página, el botón despliega la rama.
- El script envuelve la etiqueta en `sf-menu-element-wrap` y `sf-menu-element-text` y establece el nivel `sf-menu-element--level-1` … `--level-4`; no es necesario escribir estos clases manualmente.
- Atributos del elemento: `icon="nombre"` — icono antes de la etiqueta, `trailing-icon="nombre"` — propia icono en lugar de la flecha de la rama, `text="Texto"` — etiqueta, si no está presente en el marcado.
- Loader conecta el menú mediante la clase `sf-menu` junto con iconos y botones con iconos. El componente no tiene métodos ni eventos públicos: el estado define el marcado.

## Variantes

### Apariencia

`sf-menu--horizontal`, `sf-menu--documentation-tree` · [Referencia](#clases)

Sin modificador, el menú es vertical, adecuado para una barra lateral, un catálogo o los ajustes. Las filas se presentan como navegación (`sf-menu--navigation`, más abajo), sin borde y separadas por 4. La página actual se identifica con un fondo de navegación. `sf-menu--framed` mantiene el aspecto anterior: borde de 1 px en cada fila, separación de 8 y ningún marcador para la página actual. Este nombre anterior se admite hasta el 2027-01-01 y Loader registra su uso en `SF.deprecations`. `sf-menu--horizontal` dispone el primer nivel en una fila para mostrar las secciones principales en la cabecera. Aplícalo únicamente a la lista raíz. `sf-menu--documentation-tree` crea un árbol compacto sin bordes y con sangría por nivel, apropiado para navegar por documentación.

:::example {id="components/menu/layouts" label="Menú vertical y horizontal"}
:::

### Navegación en la cabecera

`sf-menu--navigation`, `sf-menu--horizontal` · [Referencia](#clases)

`sf-menu--navigation` En la lista raíz — secciones del sitio, como las muestra la cabecera: filas sin borde ni relleno, con el puntero: relleno ligero del estado. `--sf-surface-state-select` (8 %, un relleno de estado al pasar el puntero en todos los listados y menús), al hacer clic `--sf-surface-state-active`; la rama abierta no se rellena — se muestra como lista abierta. La página actual (`aria-current="page"` o `"true"` en el elemento o en el enlace) — marca de navegación: `--sf-primary-container-active` (color principal, 20 % en tema claro y 32 % en tema oscuro), texto y icono `--sf-on-primary-container`, intensidad media de la etiqueta; bajo el puntero, la marca no cambia. Altura, márgenes y fuente — como en una línea normal del menú. Funciona con `sf-menu--horizontal` y sin él; en modo de colores forzados, la página actual se delimita con un borde.

Las líneas de secciones no se rompen. Si no caben en pantallas estrechas, envuélvalas en un bloque con desplazamiento horizontal (`overflow-x-auto`), como en el ejemplo, o elimina las secciones del menú de la cabecera.

:::example {id="components/menu/navigation" label="Secciones del sitio en la cabecera"}
:::

### Submenú de un menú horizontal

En el menú horizontal, los submenús del primer nivel se abren hacia abajo, los siguientes — hacia el lado; dentro, todos los submenús son verticales. La flecha del nivel uno apunta hacia abajo (hacia arriba mientras la rama está abierta), mientras que en ramas más profundas siempre se muestra ›: el panel se abre en la dirección donde hay espacio, y la flecha no gira. Si un submenú no cabe al borde de la pantalla, se desplaza hacia el lado libre. El panel de submenú tiene bordes redondeados de 8 (`--sf-radius--surface`), se abre 4 píxeles más abajo que la línea, y la lateral — 4 píxeles desde el panel padre; el texto de sus líneas se sitúa a 16 píxeles del borde del panel (compacto y en móvil — 12). Al pasar el cursor sobre una línea, el panel se abre tras 300 ms y se cierra tras 500 ms una vez que el cursor se ha alejado de la línea y del panel. Al iniciar, la referencia con subsecciones (`a.sf-menu-element[href]` con menú anidado) se divide en enlace y en botón con flecha: el enlace lleva a la página, el botón abre el submenú. Cada submenú tiene su propio id (`<menú>--submenu-1-2`, números de posición desde la raíz), por lo que cada `aria-controls` nombra su propia panel. El despliegue de un subnivel superior cierra al vecino; hacer clic fuera del menú cierra la rama abierta. Al escribir de derecha a izquierda, la dirección de despliegue cambia automáticamente: se define por lados lógicos. Los elementos del menú horizontal no se trasladan a la segunda línea: en pantallas estrechas, muestre los mismos elementos mediante un menú vertical en un panel deslizante.

:::example {id="components/menu/horizontal" label="Horizontal"}
:::

### Niveles de anidación

Menú secundario — lista anidada `sf-menu`. El script distingue cuatro niveles; el quinto y los siguientes se formatean como el cuarto; para estructuras más profundas, divídalos en varias páginas o menús.

:::example {id="components/menu/nesting" label="Cuatro niveles de menú"}
:::

### Iconos

`icon` coloca la iconografía antes de la etiqueta del elemento o del nodo. `trailing-icon` reemplaza la flecha del nodo por su propia iconografía.

:::example {id="components/menu/icons" label="Iconos"}
:::

### Densidad

En densidad compacta (`data-sf-density="compact"` en el área o en `<html>`), las filas del menú se reducen junto con el texto: la fila mide 32 px en lugar de 40, el texto 14/20. La densidad compacta no implica una columna estrecha: `sf-menu--rail` dibuja una columna de iconos (véase a continuación).

:::example {id="components/menu/density" label="Densidad normal y compacta"}
:::

### Contador y barra lateral compacta

`sf-menu--rail` · [Referencia](#clases)

Contador de línea — `.sf-badge` con `data-count` dentro de `sf-menu-element-wrap`, después de `sf-menu-element-text`. Se sitúa al final de la línea, muestra `99+` después del umbral, se oculta durante `0`, y su frase finaliza el nombre del enlace: «Entrantes, 3 no leídos».

`sf-menu--rail` En la lista raíz convierte el menú en una columna estrecha de secciones de primer nivel: en la fila se muestra solo el icono o el avatar, el texto está oculto, pero permanece en el nombre del enlace. El contador se traslada al icono y se coloca en su esquina superior, igual que el [marcador en el ancla](/es/components/feedback/badges/#insignia-anclada) del paso `1`, con anillo. Las ramas en el recorrido no se despliegan. El panel compacto [Menú de administrador](/es/sets/admin/admin-menu/) también traslada el contador del elemento a su icono.

:::example {id="components/menu/compact" label="Contadores y barra lateral compacta"}
:::

### Grupos de secciones

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [Clases](#clases)

Grupo — encabezado sobre sus elementos de primer nivel, como en la columna de secciones del sitio o en la configuración. Se escribe así:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Sitio</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

Los elementos de grupo están alineados sin margen, como las líneas del nivel uno; los términos del encabezado ocupan la misma línea que los términos de las líneas. En la columna, el encabezado tiene la altura de una línea, el mismo tamaño y estilo de fuente, pero con un color más tenue (`--sf-on-surface-variant`); entre grupos, un pequeño espacio. Si el grupo puede colapsarse, el encabezado es un botón `<button class="sf-menu-group-heading">` con `aria-expanded`: al pasar el puntero, aparece un relleno suave, al obtener el foco, un anillo de foco general. Al final de la línea puede aparecer un punto de estado en color `.sf-dot` — antes del contador, y el texto del encabezado para lectores de pantalla se encuentra junto, en modo oculto `.sf-menu-element-status`.

El script del menú de grupos no construye ni colapsa: considera un punto con lista anidada como rama. Las agrupaciones de datos las dibuja y las colapsa mediante el componente Smart [Menú](/es/smart/navigation/menu/#grupos-de-secciones), y estos estilos les dan la apariencia.

:::example {id="components/menu/groups" label="Grupos basados en clases"}
:::

## Estados

### Elemento actual

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` · [Referencia](#clases)

En la URL de la página actual, añada `aria-current="page"`. El árbol de documentación `sf-menu--documentation-tree` y la navegación `sf-menu--navigation` resaltan este elemento con una marca de navegación (`--sf-primary-container-active`) y estilo normal; los menús verticales y horizontales no lo resaltan sin estos modificadores, el atributo es necesario para el lectores de pantalla.

El camino a la página actual se marca con un signo. La línea que conduce a la página actual, pero que no es la misma, corresponde a una rama cerrada, en la que se encuentra la página actual (se identifica por marcado, y si no hay lista en el marcado, por la clase `sf-menu-element--holds-current`), y obtiene una apariencia intermedia de la etiqueta. Si la columna tiene su propia cuadrícula (`sf-menu--bordered` en la lista raíz: línea delgada `--sf-outline-variant` con redondeo en la superficie), sobre dicha línea se coloca una línea `--sf-primary` de grosor 2 px y altura igual a la línea. La flecha de la rama permanece neutra: solo indica que bajo la línea existe un nivel. En el recuadro, el punto actual obtiene una etiqueta, y el punto con página actual oculta obtiene la misma línea en el borde inicial de la columna.

En el menú horizontal del nivel uno, que representa la página actual o la que la contiene, obtiene un estilo medio y una línea de 2 px bajo cada elemento — en la frontera inferior de la cabecera, como en las pestañas; según `sf-menu--indicator-fill` en la lista raíz, en lugar de línea, se muestra una marca de navegación, para cabeceras sin frontera inferior. La rama abierta obtiene un fondo neutro de selección, nunca el color principal. En las paneles del menú horizontal, cada elemento del camino recibe un estilo medio y una línea en la frontera inicial del panel.

El elemento de navegación del sitio o de la documentación mantiene hasta cuatro niveles.

En el ejemplo, la página actual «Bombas» se encuentra en la rama recogida «Catálogo»: la línea en el borde de la columna indica su posición.

:::example {id="components/menu/state-current" label="Elemento actual"}
:::

### Rama abierta y rama deshabilitada

La clase `open` en el nodo-rama abre el submenú al cargar; más adelante, un script lo cambia. El atributo o clase `disabled` en la rama impide su despliegue y apaga la etiqueta. Es mejor eliminar el enlace no accesible de la navegación.

:::example {id="components/menu/states" label="Rama abierta y rama deshabilitada"}
:::

## Accesibilidad

- Gire el menú en `<nav>` con `aria-label` o `aria-labelledby`. No coloque `role="menu"`: la navegación permanece como una lista de enlaces.
- Rama — botón con `aria-expanded` y `aria-controls`; el script mantiene su estado actualizado.
- Para la página actual, usa `aria-current="page"`.

| Tecla | Resultado |
| :--- | :--- |
| `Enter` o `Barra espaciadora` en una rama | Abre o cierra el submenú |
| `Escape` en un menú horizontal | Cierra la rama actual y vuelve el foco a su botón |
| `Tab` | Recorre los enlaces y las ramas en orden |

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-menu` |
| Partes | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Modificadores | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-menu`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-menu-background-color` | Fondo de toda la lista. Es transparente de forma predeterminada. | `transparent` |
| `--sf-menu-gap` | Distancia entre las filas de la lista. El árbol de la documentación usa un espaciado menor. | `var(--sf-space-1/3)`; depende de la apariencia |
| `--sf-menu-item-color` | Color del texto y del icono en estado inactivo; diferente para la fila no accesible. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | Relleno de la línea en estado inactivo; diferente en estado de foco y en estado de expansión. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Color del borde fino de una fila en reposo. Cambia al pasar el puntero y en una rama abierta. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Radio de las esquinas de la fila. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | Fondo del panel del menú horizontal. Los contadores del panel también usan este color en su contorno. | `var(--sf-surface-popup)`, depende de orientation |
| `--sf-menu-submenu-border-color` | Color del borde del panel del menú horizontal. | `var(--sf-outline-variant)`, depende de orientation |
| `--sf-menu-submenu-radius` | Radio de las esquinas del panel del menú horizontal. | `var(--sf-radius--surface)`, depende de orientation |
| `--sf-menu-sticky-top` | Distancia desde el borde superior de la ventana a la que se fija el menú (`sticky`). Corresponde a la altura de la cabecera fija situada encima. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-menu`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-menu--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## Véase también

- [Menú contextual](/es/components/navigation/context-menu/)
- [Ruta de navegación](/es/components/navigation/breadcrumbs/)
- [Menú (componente Smart)](/es/smart/navigation/menu/)
- [Menú de administración (componente Smart)](/es/sets/admin/admin-menu/)
