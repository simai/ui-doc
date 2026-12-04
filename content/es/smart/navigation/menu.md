---
title: "Menú"
description: "Crea la navegación del sitio a partir de datos o enlaces. Admite una columna con ramas desplegables o una fila con paneles."
---

# Menú

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

Usa un menú para recorrer un sitio, una sección o el área de una cuenta. Muestra la jerarquía de secciones, señala la página actual y permite abrir y cerrar ramas. Puedes proporcionarle datos o enlaces anidados. Colócalo en una cabecera, una barra lateral o un índice. Para ejecutar acciones sobre un objeto, usa [Menú contextual](/es/smart/navigation/context-menu/). Para aplicaciones administrativas, consulta [Menú de administración](/es/sets/admin/admin-menu/).

Para el HTML estático sin JavaScript, consulta [menús basados en clases](/es/components/navigation/menu/).

## Ejemplo

:::example {id="smart-components/menu/overview" label="Navegación del sitio con la sección actual subrayada y menú de desbordamiento"}
:::

El menú marca la página actual. Un enlace normalmente abre una nueva página que marca a sí misma como actual. Los ejemplos cancelan la navegación y mueven el marcador explícitamente (véase [Navegación y eventos](#navegación-y-eventos)).

## Marcado

Coloca `items` como un array de objetos `{id, label, href, icon, badge, current, disabled, open, children}` como una propiedad o como un atributo JSON. Un nodo tiene `children` anidados. El menú `label` proporciona el `aria-label` en su `<nav>`.

```html
<sf-menu label="Secciones" items='[{"id":"about","label":"Quiénes somos","href":"/about/"}]'></sf-menu>
```

Sin `items`, el componente lee marcado anidado `<ul><li><a>`. Los enlaces dentro de `<sf-menu>` funcionan sin scripts. El componente agrega expansión de ramas y controles por teclado. Marca con `aria-current="page"` el enlace de la página actual.

:::example {id="smart-components/menu/markup" label="Menú basado en enlaces con Contacto como página actual"}
:::

## Variantes

### Fila

Con `orientation="horizontal"`, el primer nivel forma una fila. Las ramas abren paneles debajo y los niveles siguientes se abren a un lado. Si la fila no cabe, el botón «Menú» muestra los mismos enlaces en una columna. Asigna a `collapse` uno de estos valores: `auto`, `always`, `narrow` o `none`. Con `overflow="more"`, los últimos elementos pasan a la rama «Más». Con ratón, las ramas se abren al pasar el puntero (`open-on="hover"`, predeterminado) o solo al hacer clic (`open-on="click"`). Con el tacto o el teclado se abren mediante las flechas de cada rama.

En los teléfonos, el [Encabezado del sitio](/es/smart/composite/site-header/) (`sf-header-site`) mueve la navegación a un panel deslizante donde el menú se convierte en un árbol (véase [Móvil](#móvil)). Los ejemplos establecen `collapse="md"` en el encabezado y `collapse="none"` en el menú para que el encabezado controle el colapso. Mantener el menú horizontal en pantallas estrechas no está soportado.

Los paneles de segundo nivel se abren debajo de la sección. Los de tercer y cuarto nivel se abren al lado, invertiendo dirección cerca del borde de la ventana. Una línea principal de 2 px en el borde izquierdo del panel y una etiqueta en negrita marcan el camino actual. La flecha › indica hijos. El ejemplo llama a `open(id)` para mostrar los paneles al inicio.

:::example {id="smart-components/menu/horizontal" label="Catálogo bajo la fila y niveles posteriores en paneles laterales"}
:::

### Megamenú

`region` en un elemento de fila de nivel superior • [referencia de atributos](#atributos)

Una sección grande puede abrir un menú mega que cubra el encabezado. Un elemento con `region: "name"` muestra `<template slot="region-name">` dentro del menú. Sin plantilla, muestra columnas de subsecciones con títulos y enlaces. Las subsecciones sin páginas hijas forman una fila en la parte inferior. Abrelas con el tirador o al pasar el foco durante 0.5 segundos.

:::example {id="smart-components/menu/mega" label="Megamenú de catálogo con columnas de subsecciones"}
:::

### Barra lateral del sitio

`bordered`, `search` • [referencia de atributos](#atributos)

Con `appearance="navigation"` y sin `orientation="horizontal"`, el menú forma un panel lateral hasta cuatro niveles de profundidad. Cada nivel está indentado un paso. La ruta actual está abierta y la página actual resaltada. Añade `bordered` para un borde. Una rama comprimida que contenga la página actual tiene una línea primaria de 2 px en el borde. Usa `search` para un campo encima de la columna.

:::example {id="smart-components/menu/column" label="Barra lateral del sitio con búsqueda y cuatro niveles"}
:::

### Navegación básica de administración

Para la administración de un sitio o el área de una cuenta, utiliza la misma columna con dos niveles, iconos en el primero y densidad compacta (`data-sf-density="compact"` en el contenedor). Las etiquetas de ambos niveles quedan alineadas. Los encabezados de grupo usan el mismo tamaño de letra con un color más tenue.

:::example {id="smart-components/menu/admin" label="Navegación administrativa compacta de dos niveles con iconos en el nivel superior"}
:::

### Móvil

En teléfonos, el [Encabezado del sitio](/es/smart/composite/site-header/) (`sf-header-site`) reemplaza la fila por un panel que se despliega. El menú se convierte en un árbol en columna con el camino de la página actual abierto. Presiona Menú en el ejemplo.

Las filas en el panel tienen 44 px de altura para entrada táctil. Las ramas a lo largo del camino actual se abren automáticamente.

:::example {id="smart-components/menu/phone" label="Cabecera móvil con menú deslizante"}
:::

### Árbol de documentación

Usa `appearance="documentation-tree"` para un árbol sin borde con niveles indentados como una estructura de documentación.

:::example {id="smart-components/menu/documentation-tree" label="Árbol de documentación"}
:::

### Barra de iconos

Usa `appearance="rail"` para mostrar una banda de iconos de primer nivel. Los enlaces conservan las etiquetas como nombres accesibles y las ramas permanecen plegadas.

:::example {id="smart-components/menu/rail" label="Barra de iconos"}
:::

### Navegación de la cabecera

Los ejemplos anteriores usan `appearance="navigation"` para secciones del sitio. Los elementos comienzan sin bordes ni relleno, muestran un relleno ligero al pasar el ratón y resaltan la página actual con un relleno principal y una etiqueta en negrita. La altura, el padding, el tipo y el radio coinciden con las filas del menú ordinario, incluyendo el anillo de foco compartido. Como `default`, este estilo funciona en fila o en columna según `orientation` y comparte el comportamiento de rama, panel, botón de menú y teclado.

En una fila, una etiqueta en negrita y una línea de 2 px en la parte inferior del encabezado indican la sección que contiene la página actual (`indicator="line"`, por defecto). Usa `indicator="fill"` para encabezados sin borde inferior, como los transparentes o superposiciones de fotos. Una sección abierta utiliza un relleno gris.

:::example {id="smart-components/menu/navigation" label="Indicador de sección alineado con el borde de la cabecera"}
:::

| Estado | Relleno |
|:---|:---|
| En reposo | Transparente |
| Con el puntero encima | `--sf-surface-state-hover` (4%) |
| Al pulsar | `--sf-surface-state-active` (12%) |
| Rama abierta en una fila | `--sf-surface-state-select` (8%) |
| Página actual | `--sf-primary-container-active` (primario en un 20% en un tema claro y en un 32% en un tema oscuro) |

La página actual mantiene su color al pasar el ratón. En modo de colores forzados tiene un borde. Las filas tienen un espacio de `--sf-space-1/4` a menos que se sobrescriba con `--sf-menu-gap`.

### Grupos de secciones

`group`, `collapsible`, y `open` en `items` • [referencia de atributos](#atributos)

Agrupa secciones de sitio, registro o configuración bajo encabezados. Una entrada de nivel superior con `group: true` proporciona un encabezado y elementos en `items` o `children`. Los elementos se alinean con otras filas de nivel superior sin indentación. El encabezado se alinea con sus etiquetas y utiliza la misma altura de fila y fuente en un color más tenue.

Los grupos se abren por defecto a menos que tengan `open: false`. Con `collapsible: true`, el encabezado es un botón. `Enter` y `Space` lo alternan y emiten `sf-menu-toggle` con el grupo `id`. Los grupos sin `collapsible` no pueden colapsarse. Un grupo que contenga la sección actual se abre automáticamente. En el marcado, usa `data-group` y opcionalmente `data-collapsible` en `<li>`.

En una fila horizontal (`orientation="horizontal"`) o en una barra de iconos, los elementos aparecen en lugar del grupo sin su encabezado.

:::example {id="smart-components/menu/groups" label="Dos grupos" preview=sandbox log_console=true log_open=false}
:::

### Indicador de estado y contador

`status` y `count` en `items` • [referencia de atributos](#atributos)

Usa `status` para un punto coloreado al final de la fila: `success`, `warning`, `error`, `info`, o `neutral`. Los lectores de pantalla anuncian un término correspondiente con la etiqueta (“OK”, “advertencia”, “error”, “actividad nueva” o “sin datos”). Usa `count` o un número `badge` para agregar un contador después de la etiqueta. Los valores superiores a 99 se muestran como `99+` y cero está oculto. Un punto precede al contador si ambos aparecen.

:::example {id="smart-components/menu/status" label="Cinco indicadores de estado"}
:::

## Estados

### Elemento actual

Coloca `current` en el elemento actual de la página y `id` para aplicar `aria-current="page"` a su enlace. Usa `current-from-location` para encontrarlo a partir de la URL de la página.

Cada ancestro en el camino actual tiene una etiqueta de peso medio. En una fila, el sección principal utiliza un subrayado primario de 2 px en el borde inferior del encabezado (`indicator="line"`, predeterminado) o un relleno (`indicator="fill"` para un encabezado sin borde). En paneles de fila y columna (`bordered`) el borde de 2 px sigue el borde junto a cada elemento del camino. Usa `search` para añadir un campo encima de una columna.

:::example {id="smart-components/menu/state-current" label="Portátiles como elemento actual"}
:::

El marcador identifica la página actual. Al hacer clic en un enlace normalmente carga una nueva página que marca su propio elemento. En los ejemplos, la página cancela la navegación y mueve el marcador mismo (véase [Navegación y eventos](#navegación-y-eventos)).

### Elemento desactivado

Utilice `disabled: true` para desactivar una entrada.

:::example {id="smart-components/menu/state-disabled" label="Elemento desactivado"}
:::

## Comportamiento

### Navegación y eventos

Antes de seguir un enlace, el menú emite `sf-menu-navigate` con `id`, `href` y `item`. Anula la acción para manejar la navegación dentro de la página. Los clics modificados y los clics del botón medio evitan el evento. `sf-menu-toggle` informa sobre la expansión o colapso de un nodo.

:::example {id="smart-components/menu/navigate" label="Mover el marcador de página actual en la activación" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Control de las ramas

Usa `open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` y `closeAll()` para gestionar ramas. Abre, cierra y cambia también aceptan un objeto, como en `open({id})`. Los cambios devuelven `{outcome: 'applied'}`. De lo contrario, el resultado es `{outcome: 'refused', reason}`: `unknown` en caso de rama ausente, `compact` en caso de un elemento no expandible `rail`, `disabled` en caso de elemento deshabilitado, `already` en caso de estado no modificado, o `fixed` en caso de grupo sin `collapsible`.

## Accesibilidad

- El componente renderiza una `<nav>` nombrada por `label`, con enlaces nativos. Las ramas tienen botones con `aria-expanded` y `aria-controls`. Una rama que a su vez es una página tiene un enlace y un botón adyacente.
- `Tab` visita enlaces y botones en orden. `Enter` y `Space` alternan un grupo. `Escape` cierra el panel más profundo abierto y restablece el foco en su botón. Las columnas no tienen despliegues, así que Escape deja los grupos de columnas abiertos y permanece disponible para la página.
- Este utiliza el patrón de navegación WAI-ARIA y no tiene rol de aplicación `menu`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `orientation` | string | `vertical` | `vertical`, `horizontal` | vertical: una columna cuyas ramas se abren en el lugar; horizontal: el primer nivel en una fila, cada rama un panel debajo de él (los más profundos a un lado), colocados por la geometría del Framework. |
| `appearance` | string | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | Presentación del menú. default corresponde al menú del sitio C30: filas sin marco, la página actual con fondo en una columna o con una línea de 2 px en la cabecera. documentation-tree muestra un árbol sin bordes con sangría por nivel. rail muestra solo los iconos del primer nivel. Los enlaces conservan sus nombres y las ramas no se abren. Ambas variantes usan columnas. navigation muestra las secciones de la cabecera en la orientación elegida, sin marco ni relleno en reposo, con fondo al pasar el puntero y una marca en la página actual. framed conserva el aspecto anterior (borde de 1 px en cada fila, sin marca actual) hasta el 1 de enero de 2027. `SF.deprecations` registra la clase `sf-menu--framed` en `class-c238-menu-default-navigation`. El valor anterior `compact` se admite como alias de `rail` hasta el 1 de enero de 2027 y queda registrado en `value-menu-appearance-compact-to-rail`. |
| `current-from-location` | boolean | false | — | Sin current, el elemento cuyo enlace lleva a location.pathname es la página actual (no importa el slash final ni index.html); un enlace a una sección de la página (#address) es actual mientras location.hash lo nombra. Se sigue la navegación de historial. |
| `collapse` | string | `auto` | `auto`, `always`, `narrow`, `none` | Con auto, una fila que no cabe se sustituye por un botón que abre los mismos enlaces en columna (con overflow igual a collapse, el valor predeterminado). Cuando vuelve a haber espacio, reaparece la fila. Con always siempre hay un botón. Con narrow aparece un botón cuando la página es más estrecha que el punto de ruptura md (teléfono); el selector muestra el nombre y el icono del elemento actual. Con none, la fila nunca se pliega. |
| `overflow` | string | `collapse` | `more`, `collapse`, `none` | Comportamiento cuando el primer nivel no cabe en la fila. Los valores que coinciden con los de overflow de sf-tabs tienen el mismo significado. Con more o priority+, los últimos elementos pasan a la rama «Más» (more-label). La sección que contiene la página actual permanece visible mientras quepa junto a «Más». Cuando ya no queda ningún elemento, el botón pasa a llamarse «Menú» (toggle-label). Con collapse (predeterminado), se muestra «Más» a partir de md y el botón «Menú» por debajo de md, en teléfonos (collapse auto). Con none se conserva la fila entera. sf-menu-overflow identifica los elementos que han salido de la fila. |
| `more-label` | string | — | — | Las palabras de la opción “Más” de una fila con contenido que sobrepasa; “Más” / “Más” en el idioma de la página cuando no está definido. |
| `keep-current` | boolean | true | — | Una fila con “Más” (más contenido, y la fila por defecto anterior md): el apartado que contiene la página actual permanece en la fila mientras que cabe junto a “Más” — se intercambia de posición con el último elemento mostrado. false: deja la fila en su turno, como cualquier sección, y “Más” que la sostiene mantiene la marca de página actual y la indica en su nombre (“Más, contiene la página actual”). |
| `open-on` | string | `hover` | `click`, `hover` | Apertura de las ramas de una fila con ratón. Con hover (predeterminado), la rama se abre cuando el puntero permanece sobre ella 300 ms, o 500 ms en una región. Se cierra 500 ms después de que el puntero abandone tanto la rama como el panel (NN/g, WCAG 1.4.13). Con click solo se abre al pulsarla. Con el tacto, el lápiz o el teclado, la flecha abre la rama. Cuando la sección también es una página, su nombre es un enlace y la flecha contigua es un botón con el nombre «&lt;sección>: subsecciones». |
| `indicator` | string | `line` | `line`, `fill` | Indicador de la sección de primer nivel que representa la página actual o la contiene. Con line (predeterminado), una línea de 2 px en el color primary recorre el borde inferior del control y coincide con el de la cabecera, como en las pestañas (sf-header-site expone ese borde). La etiqueta tiene peso medio. Con fill se usa el fondo C23, apropiado para una cabecera sin borde inferior, por ejemplo transparente sobre una foto. Una sección abierta utiliza el fondo neutro de selección. |
| `label` | string | vacío | — | El nombre de la navegación (atributo aria-label del elemento &lt;nav>); el valor de aria-label del elemento o del elemento &lt;nav> incluido dentro de él, cuando no esté definido. |
| `toggle-label` | string | — | — | La palabra del botón del menú colapsado se convierte en: “Menú” / “Menú” en el idioma de la página cuando no está establecido. |
| `sticky` | boolean | false | — | El menú permanece visible mientras la página se desplaza (posición fija en --sf-menu-sticky-top, 0 por defecto) y se desplaza dentro de sí mismo cuando es más alto que la vista. Para navegación por secciones al lado de una página larga. |
| `bordered` | boolean | false | — | Añade a la columna un borde fino de color outline-variant y el radio de la superficie. Las filas tienen un margen interior de space-1/4 por los cuatro lados. Si la rama que contiene la página actual está cerrada, una línea de 2 px de color primary en el borde inicial la identifica junto con el texto de peso medio. Sin esta opción, la columna carece de marco y solo se distingue la ruta por el peso de la etiqueta (R065 a). En fila no se aplica: los paneles siempre tienen la línea (R084). |
| `search` | boolean | false | — | Muestra un buscador sobre la columna. Al escribir, filtra los nombres y los encabezados sin distinguir mayúsculas ni variantes acentuadas de la e. Si un elemento coincide, muestra sus antepasados abiertos y sus hijos plegados. Si coincide un encabezado, conserva el grupo. Resalta las coincidencias con ::highlight(sf-menu-match), --sf-mark. Flecha abajo lleva del campo a los resultados. Las flechas verticales recorren las filas y Flecha arriba desde la primera vuelve al campo. Escape borra el campo o, desde los resultados, devuelve el foco al buscador. Una región dinámica con prioridad polite anuncia cuántas coincidencias hay, o «Sin resultados». Si el contenedor fija una altura, solo se desplazan las filas. No se aplica a las disposiciones en fila. |
| `search-placeholder` | string | — | — | Las palabras en el campo de búsqueda y su nombre; “Buscar” / “Buscar” en el idioma de la página cuando no está establecido. |
| `current` | string | vacío | — | el id del elemento actual de la página; con current-from-location la ubicación decide |
| `aria-label` | string | vacío | — | — |
| `items` | array de objetos | `[]` | por ejemplo `[{"id":"about","label":"About","href":"/about/"},{"id":"catalog","label":"Catalog","children":[{"id":"solutions","label":"Solutions","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Contacts","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Site","group":true,"items":[{"id":"address","label":"Address","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Code","href":"#code","icon":"code"}]},{"id":"data","label":"Data","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tables","href":"#tables","count":12}]}]` | Los elementos, [ {id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?} ] y los grupos de primer nivel {group: true, label, collapsible?, open?, items}: un array en la propiedad, el mismo array que JSON en el atributo. Sin elementos, el elemento lee la lista anidada &lt;ul>&lt;li>&lt;a> escrita dentro de él (data-group, data-collapsible y data-status en un &lt;li>). |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `open(args: object\|string)` | object | Abre la rama con el identificador indicado. En una fila, cierra los paneles que no sean antepasados de esa rama. Cada rama que cambia emite sf-menu-toggle con source igual a method. Devuelve applied si se ha abierto, o refused con el motivo unknown, compact, disabled, already o fixed. fixed corresponde a un grupo que no se puede plegar o que no se muestra en una fila. |
| `close(args: object\|string)` | object | Cierra la rama con el identificador indicado. En una fila, cierra también sus paneles anidados. Devuelve applied si se ha cerrado, o refused con el motivo unknown, compact, disabled, already o fixed. fixed corresponde a un grupo que no se puede plegar o que no se muestra en una fila. |
| `toggle(args: object\|string)` | object | Abre el rama si está cerrado, ciérrelo si está abierto. Responde un resultado: aplicado, o rechazado con desconocido, compacto, deshabilitado, ya realizado, o resuelto para un grupo que no es colapsable o para una fila que no dibuja. |
| `closeAll()` | object | Cierra los paneles abiertos de una fila y el panel del botón de un menú colapsado; los grupos de una columna mantienen su estado. Responde con un resultado: se aplica cuando algo se cierra, de lo contrario se rechaza con ya. |
| `isOpen(id: string)` | boolean | Si la rama con este id está abierta. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | Se presiona un enlace del menú para ir a su página dentro del mismo pestañal: id, href y elemento del enlace. Cancela para que tú dirijas la página tú mismo; así el navegador no avanza. Un clic que abre otro pestañal o ventana no activa este comportamiento. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method", item: object\|null }` | Que se abra o cierre un nodo: id y elemento del nodo (null para el panel del botón de un menú colapsado), abierto, y origen —usuario por un clic, una tecla, el puntero sobre o fuera, o el foco que abandone el menú; método para abrir, cerrar, alternar y cerrar todos. Se dispara una vez por cada nodo que cambie. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | Una fila con desbordamiento que cambia los elementos de primer nivel que muestra: oculto, los ids de los elementos ahora en "Más", en orden (vacío cuando todos encajan de nuevo); encaja, false cuando no queda ningún elemento al lado de "Más" — ni siquiera una sección y "Más" encaja en la fila, por lo que el lugar donde está puede colapsarse (sf-header-site colapso automático). |
| `sf-menu-search` | `{ query: string, count: number }` | Los términos del campo de búsqueda cambiaron: consulta, los términos recortados (vacíos cuando se borra), y cuenta, cuántos elementos y títulos de grupos coinciden. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-menu>`, contrato `smart.menu` versión `1.16.0` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Punto de navegación. Proporciona un etiqueta o `aria-label` si es posible. Soporta `Tab`, `Enter`, `Space` y `Esc`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/menu` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-menu` |

## Véase también

- [Menús basados en clases](/es/components/navigation/menu/) usar marcado estático.
- [Menú contextual](/es/smart/navigation/context-menu/) presenta acciones para un objeto seleccionado.
- Recetas: [Estructura de administración](/es/recipes/navigate/admin-frame/), [Visualización inicial](/es/recipes/progress/first-paint/), [Encabezado del sitio](/es/recipes/navigate/site-header/)
