---
title: "Árbol"
description: "Muestra la jerarquía de secciones, carpetas o categorías con el despliegue de ramas."
profile: reference
---

# Árbol

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

El árbol organiza carpetas, secciones o categorías en una jerarquía. La persona puede expandir o contraer sus ramas. Para navegar entre páginas mediante submenús, usa un [menú](/es/components/navigation/menu/). Para elementos sin jerarquía, usa una [lista](/es/smart/content/list-item/).

## Ejemplo

:::example {id="components/tree/overview" label="Árbol de archivos"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-tree` → nodos `sf-tree-item` → fila `sf-tree-item-container` y grupo de nodos hijos `sf-tree-group`.

- Raíz `sf-tree` con `aria-label`. El nodo y los nodos se alinean en columna: las filas están separadas entre sí por 4 px, y el nodo se sitúa a 4 px de su grupo. El rol de `tree` asigna el script.
- Nodo `sf-tree-item` — descendiente directo del nodo raíz o grupo. Su línea `sf-tree-item-container` con utilidades `flex items-cross-center` contiene un interruptor, icono de tipo `sf-tree-node-icon` y etiqueta `sf-tree-item-name`.
- Los nodos hijos se encuentran en `sf-tree-group` dentro del padre: el grupo proporciona un margen de nivel y `role="group"`. Los nodos registrados directamente dentro del padre, el script los agrupa automáticamente.
- Interruptor de rama — primer elemento de la fila: botón `sf-icon-button` o flecha `sf-tree-chevron` con flecha `chevron_right` o `keyboard_arrow_down`; en el caso de la lista, en su lugar está `sf-tree-toggle-spacer`.
- La etiqueta puede ser un enlace `<a href>`: en ese caso, la tecla Enter en el nodo la recorre.

### Nodo del árbol

Nodo `sf-tree-item` — una fila del árbol: interruptor de rama, icono y etiqueta; en la rama, un grupo de nodos secundarios `sf-tree-group` inmediatamente después de la fila. El nodo no se utiliza por separado del árbol: el despliegue, roles y teclado se aplican al origen `sf-tree`.

Atributos del nodo: `open` — rama expandida, `data-value` — valor para eventos del árbol, `data-open-icon` y `data-closed-icon` — iconos de tipo rama abierta y cerrada (por defecto `folder_open` y `folder`), `aria-disabled="true"` — nodo no accesible.

:::example {id="components/tree-item/overview" label="Rama y hoja"}
:::

#### Icono del nodo

El icono del tipo `sf-icon sf-tree-node-icon` se coloca después del interruptor y antes de la etiqueta: en el caso de una rama, es una carpeta; en el caso de una hoja, es un icono del tipo registro (página, archivo, imagen). El icono está desvanecido, bajo el cursor y en la fila seleccionada adopta el color de la etiqueta; otro color se define mediante la variable `--sf-tree-item-icon-color` ([variables](#variables)). Si no hay iconos del tipo en el árbol, la fila comienza con una sola flecha.

:::example {id="components/tree-item/icon" label="Nodos con iconos"}
:::

#### Etiqueta como enlace

Si el nodo dirige a una página, la etiqueta es un enlace `<a class="sf-tree-item-name">`: pulsar Enter en el nodo lo activa. Elimina el enlace del orden `Tab` (`tabindex="-1"`): el foco lo recibe el nodo mismo.

:::example {id="components/tree-item/link" label="Etiquetas como enlaces"}
:::

## Variantes

### Control para expandir la rama

Interrupción — flecha: el script escribe en el botón `sf-icon-button` o en la flecha `sf-tree-chevron` el icono `keyboard_arrow_down` en la rama abierta y `chevron_right` en la cerrada. Al hacer clic en cualquiera de ellos, se expande o se colapsa la rama; al hacer clic en el resto de la línea, se traslada el foco a ella, y en el árbol sin selección, se expande la rama o se abre el nodo. El icono del tipo de rama se actualiza junto con ella: `folder_open` cuando está abierta, `folder` cuando está cerrada. La selección mediante marcadores dibuja [árbol inteligente](/es/smart/navigation/tree/).

:::example {id="components/tree/toggle" label="Botón y flecha"}
:::

### Tamaño

`sf-tree--size-1/2`, `sf-tree--size-2` · [Referencia](#clases)

Fila del árbol — nivel de la escalera de componentes: la altura de la fila, la columna del círculo y el icono, así como el texto de la etiqueta, provienen de un mismo nivel. Tamaño 1 — por defecto (fila de 40 px, en teléfono de 36 px), `sf-tree--size-1/2` — para panel estrecho, `sf-tree--size-2` — más grande. Cada nivel siguiente se desplaza en la columna del círculo y el espacio entre ellos: el icono del hijo se coloca bajo la etiqueta del padre.

:::example {id="components/tree/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Árbol estático

`sf-tree--static` · [Referencia](#clases)

`sf-tree--static` muestra la estructura en el texto — archivos del proyecto, secciones de la documentación. Es una lista `ul`/`li` de grupos `sf-tree-group`: sin chevrons, sin clics, sin detención de Tab y sin resaltado. Las filas son líneas de texto, las etiquetas están en una fuente de ancho fijo, la explicación `sf-tree-item-note` después de la etiqueta se desplaza debajo de ella en una línea estrecha. El script no modifica este árbol.

:::example {id="components/tree/static" label="Estructura del proyecto"}
:::

### Alineación de las hojas

`sf-tree-toggle-spacer` ocupa el lugar del interruptor en el nodo, y las etiquetas de las hojas y ramas se alinean en una misma línea. Si ningún nodo del árbol se expande, el atributo `data-sf-tree-flat="true"` en la raíz elimina estos espacios.

:::example {id="components/tree/alignment" label="Alineación de las hojas"}
:::

## Estados

El enfoque resalta solo la línea bajo el cursor con color `--sf-surface-container-hover`; el padre no se resalta; este estado del componente lo muestra él mismo.

### Expandido

La clase o atributo `open` en el nodo muestra su grupo. El script los mantiene sincronizados, establece ramas `aria-expanded` y actualiza el icono del interruptor; en la lista `open` se quita.

:::example {id="components/tree/states" label="Rama contraída y expandida"}
:::

### Seleccionado

El atributo `data-selection` en la raíz incluye la selección: `single` — un nodo, `multiple` — varios (la raíz obtiene `aria-multiselectable`). El nodo se selecciona con un espacio en blanco o haciendo clic en la línea; el seleccionado obtiene `aria-selected="true"` y la clase `active` y se resalta con un color base suave `--sf-primary-container`. Bajo el cursor, la línea seleccionada mantiene su color, pero con un tono más oscuro en un nivel. Sin `data-selection`, el espacio activa solo el nodo, como Enter en la lista.

:::example {id="components/tree/state-selected" label="Nodo seleccionado"}
:::

### Página actual

Si el árbol sirve de navegación entre páginas, asigna `aria-current="page"` a la página actual: la línea está rellena con el color principal, la etiqueta aparece en negrita, el triángulo y el icono adoptan el color de la etiqueta. La rama compactada que contiene la página actual está marcada con una etiqueta en negrita sin relleno, por lo que se puede ver dónde se encuentra el usuario incluso cuando la rama está cerrada.

:::example {id="components/tree/current" label="Página actual y rama contraída que la contiene"}
:::

### Desactivado

`aria-disabled="true"` apaga el nodo y elimina la iluminación al pasar el ratón; Enter no activa esta lista.

:::example {id="components/tree/state-disabled" label="Nodo deshabilitado"}
:::

### Foco

El nodo en foco obtiene un anillo dentro de la fila según `:focus-visible`. En el ejemplo, el foco se muestra mediante la clase `focus-visible`, que el CSS del componente lee igual que un pseudoclase.

:::example {id="components/tree/state-focus" label="Nodo con foco"}
:::

## Accesibilidad

El script asigna al root `role="tree"`, a los nodos `role="treeitem"`, a los grupos `role="group"`, a las ramas `aria-expanded`, y deja en orden Tab un nodo. El autor establece al root `aria-label` o `aria-labelledby`.

Teclas: flechas arriba y abajo — nodo vecino visible, Home y End — primero y último; flecha derecha expande el nodo, y al nodo abierto pasa al primer nodo hijo; flecha izquierda colapsa el nodo o pasa al nodo padre; Enter expande el nodo o activa el nodo hoja; espacio selecciona el nodo; ingreso de letras traslada el foco al nodo cuya etiqueta lo inicia.

El botón de despliegue duplica las flechas para el ratón, y el estado del nodo ya se comunica `aria-expanded`. Por eso, al botón se le asignan `tabindex="-1"` y `aria-hidden="true"`: Tab no se detiene en cada rama, y su etiqueta no se repite en el nombre del nodo.

## JavaScript

El script se conecta por sí mismo y atiende cada `.sf-tree`, incluidos los agregados más tarde. Los orígenes dentro del componente Smart `<sf-tree>` los omite.

| Método | Descripción |
| :--- | :--- |
| `SF.Tree.init(target)` | inicializa los árboles dentro de `target` |
| `SF.Tree.sync(root)` | Recalcuel roles, grupos e iconos después de cambiar el marcado |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | Despliega, contrae o cambia un nodo; para una lista, devuelven `false` |

Los eventos surgen; sus nombres son los mismos que los del componente Smart `<sf-tree>`:

| Evento | Dónde y cuándo | `event.detail` |
| :--- | :--- | :--- |
| `sf-tree-toggle` | en el nodo: la rama se ha expandido o contraído | `id`, `open`, `value` |
| `sf-tree-open` | en el nodo: se ha pulsado Intro en una hoja cuya etiqueta no es un enlace | `id`, `value` |
| `sf-tree-select` | en la raíz: la selección ha cambiado | `ids`, `id`, `selected` |

`id` y `value` — atributo `data-value` del nodo. `detail` contiene solo datos; el propio nodo es `event.target` (en `sf-tree-select` — raíz, el nodo se busca por `id`). La selección incluye aún `data-selection` con los valores `single` y `multiple`.

El componente registra la clase `Tree`: `SF.Loader` se muestra al evento `sf-loader-init` en `window`, y `SF.Loader.ready('Tree', callback)` desencadena `callback` cuando el script se carga.

En el ejemplo del botón, se expande y se colapsa una rama del código, y la tecla Enter en el archivo envía `sf-tree-open`, y la página nombra el archivo abierto.

:::example {id="components/tree/open" label="Crear un árbol desde el código" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## Clases

**`sf-tree`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-tree` |
| Partes | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modificadores | `sf-tree--static` |
| Tamaños | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-tree-item` |
| Partes | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modificadores | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`sf-tree-item, .sf-tree-item`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-tree-item-gap` | Espacio entre el guion, el indicador, el icono y el nombre; el paso del nivel sf-tree lo sigue. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Color del nombre fuera del árbol; dentro del árbol, el nombre toma el color de su fila. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Color de la flecha y del icono. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Fondo del nodo sobre el que se soltará el elemento arrastrado. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Anillo punteado del nodo al que se moverá el elemento arrastrable. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`sf-tree, .sf-tree`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-tree-gap` | Espacio entre filas: 4, igual que en la columna del menú. | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Espaciado interior a ambos lados de las filas del árbol. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Hasta qué medida cada nivel se aleja del anterior. Por defecto, la primera columna y el espacio en la fila, por lo que la primera columna del hijo se coloca bajo la segunda columna del padre. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Radio de las esquinas de la fila. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Color del texto de la fila. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Fondo de la fila seleccionada o actual. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-tree`, `.sf-tree-item`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## Véase también

- [Menú](/es/components/navigation/menu/)
- [Árbol (componente Smart)](/es/smart/navigation/tree/)
