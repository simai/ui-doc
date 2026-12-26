---
title: "Botones"
description: "Inicia la acción con un botón que tiene etiqueta, icono y estado de carga."
---

# Botones

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

El botón dispara una acción: guardar, enviar, abrir ventana. El aspecto, color, tamaño, ícones e indicador de carga se definen mediante atributos. Usela allí donde el botón sea creado por un modelo o código, y el estado cambie durante el funcionamiento.

Lo mismo para las clases — [Botones](/es/components/actions/buttons/): para marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/buttons/overview" label="Botones al lado"}
:::

A el botón solo le hace falta una etiqueta:

```html
<sf-button text="Guardar"></sf-button>
```

La etiqueta puede transmitirse tanto como texto dentro del etiquete o como elemento con `slot="text"`.

## Cuándo usarlo

- Botón o enlace. Guardar, enviar, abrir una ventana — botón. Ir a otra página — enlace; se puede darle apariencia de botón, véase [enlace en forma de botón](#enlace-en-forma-de-botón).
- Una principal en la pantalla. El aspecto `default` recibe una acción, por la que se abre la pantalla. A los demás aspectos les resulta más sencillo: `tonal`, `outline` o `ghost`.
- Etiqueta — verbo. «Guardar», «Enviar informe», y no «OK» ni «Sí»: la etiqueta indica qué ocurrirá después del clic.
- Acción peligrosa. La eliminación marca `status="danger"`, y la etiqueta indica que desaparecerá: «Eliminar proyecto».

## Tareas habituales

### Guardado con carga

Mientras se realiza la solicitud, el botón muestra un cargador y no puede ser presionado nuevamente.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Eliminación

El color rojo `danger` y la etiqueta con el objeto advierten que la acción no se puede cancelar.

```html
<sf-button status="danger" icon-start="delete" text="Eliminar proyecto"></sf-button>
```

Un botón peligroso puede tener tres tipos. Con marco (`appearance="outline"`): el botón que solo abre la confirmación. Lleno (`default`): la confirmación final en la ventana. Ícono en la fila de la lista o tabla — `ghost` con icono.

### Botón con menú

`menu` · [Referencia](#atributos)

Si ninguna de las opciones es la acción principal, `menu` convierte el botón en un disparador de menú. Aparece una flecha al final y, al pulsarlo, se abre un [menú contextual](/es/smart/navigation/context-menu/) debajo. Al elegir una opción se emite `sf-button-select` con `{id, entry}`. El botón no emite `sf-button-press`. Asigna las opciones mediante la propiedad, con el mismo formato que en el menú contextual.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Tabla Excel', icon: 'table_view'},
  {id: 'csv', text: 'Texto con separadores', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Elección de formato de archivo" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Botón separado

`split`, `menu` · [Referencia](#atributos)

Botón dividido: para una acción común y varias acciones raras. La parte con etiqueta realiza la acción común y envía `sf-button-press`; la parte con flecha abre el menú de acciones raras, y la selección llega `sf-button-select`. La acción principal en el menú no se repite. Las dos partes se colocan uno al lado del otro, con una altura igual y separadas por una línea de 1 px, y reciben el foco secuencialmente.

Solo existe un botón separado (`default` y `primary`) y un botón normal (`outline` y `on-surface`). Si hay dos acciones frecuentes, coloque dos botones; si no hay acciones frecuentes, coloque un botón con menú.

:::example {id="smart-components/buttons/split" label="«Añadir producto» y «Guardar» con opciones adicionales" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Enlace en forma de botón

El enlace permanece como enlace, incluso cuando aparenta ser un botón: funcionan Enter, la pestaña nueva y la dirección al pasar el cursor. El ejemplo no realiza el cambio de enlace, sino que registra su dirección en el journal.

:::example {id="smart-components/buttons/link" label="Enlaces" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/es/guide/" appearance="outline" text="Guía"></sf-button>
```

Se convierte en enlace la dirección relativa, el enlace, la dirección http y https, el correo y el teléfono. Con otro esquema, por ejemplo ftp, permanece como botón. En la referencia no disponible y en el enlace de carga, la dirección no está disponible: no se puede navegar por ella.

### Envío del formulario

El botón de envío transmite su nombre y valor junto con el formulario, como un botón común.

:::example {id="smart-components/buttons/form" label="Formulario" preview=sandbox log_console=true log_open=false}
:::

Ten en cuenta: sin `native-type="submit"` el botón no envía el formulario — por defecto su tipo es `button`.

## Aspecto visual

El aspecto, el color, el tamaño y la forma del botón definen atributos independientes: cada uno tiene un valor único.

### Apariencia

`appearance` • por defecto `default` • [guía](#atributos)

El aspecto indica la importancia de la acción en comparación con las demás.

:::example {id="smart-components/buttons/appearance" label="Tipos de apariencia" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `default` | Principal: la acción principal de la pantalla, normalmente una |
| `tonal` | Suave: importante, pero no esencial. |
| `outline` | Normal: acción secundaria, «Atreverse», «Cambiar» |
| `ghost` | Sutil: lo más sencillo, sin fondo ni marco, hasta que se haga clic; "Cancelar", acción en la fila de la tabla o junto al texto |
| `plain` | Sin fondo ni marco en cualquier estado, incluso al pasar el cursor: herramienta de texto silenciosa junto al texto o a los campos; al pasar el cursor junto a la etiqueta aparece una línea |

En la barra de herramientas, en fondo coloreado o en una imagen, utilice `tonal` con `scheme="on-surface"`.

Un botón-icono sin fondo en cualquier estado — por ejemplo, una corona de configuración en la cabecera de una tabla — es un [botón-icono](/es/smart/actions/icon-buttons/#apariencia) con `appearance="plain"`.

### Color y estado

`scheme`, `status` • por defecto `scheme="primary"` • [guía](#atributos)

El color separa la acción destacada de la neutra, mientras que el estado indica el peligro.

:::example {id="smart-components/buttons/scheme" label="Colores" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `primary` | acción destacada |
| `on-surface` | Acción neutra junto al principal: "Cancelar" en forma de `ghost`, panel |
| `on-surface-variant` | Botón similar a un campo: búsqueda junto a los campos, en forma de `outline` o `tonal`. En forma de `default`, es igual a `on-surface` |

`status="danger"` colorea al botón en rojo para indicar error sobre cualquier otro color: para eliminaciones y acciones irreversibles. Se comporta así el botón como uno normal.

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño se adapta para que el botón encaje en los campos y en la línea donde se encuentra.

:::example {id="smart-components/buttons/sizes" label="Tamaños" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `1/3` | Los lugares más densos: fila de la tabla, celda |
| `1/2` | Paneles de herramientas y formas compactas |
| `1` | Formularios, diálogos y paneles |
| `2` | Acción evidente en la página |
| `3` | La acción principal de una pantalla vacía o de carga |

El botón y el campo tienen el mismo tamaño — la misma altura: en una fila con campo, utilice el mismo tamaño.

### Altura

`height` • por defecto `default` • [guía](#atributos)

La altura modifica solo la altura del botón; el tamaño del texto y los ícones permanece como se estableció en `size`. Utilízala cuando el botón debe alinearse con vecinos de altura diferente o destacar sin texto grande.

:::example {id="smart-components/buttons/height" label="Altura" preview=inline}
:::

| Valor | Altura según `size="1"` | Cuándo usarlo |
| :--- | :--- | :--- |
| `low` | 32 | tablas densas y paneles |
| `default` | 40 | casi en todas partes |
| `high` | 48 | gran acción aislada |
| `highest` | 56 | el mayor acción individual |

El espacio lateral crece con la altura para mantener la distancia del borde al icono. En una zona compacta (`data-sf-density="compact"`), todos los tamaños bajan un nivel. La altura depende del botón con clases CSS: `height` le asigna la clase `sf-button--height-{valor}`, descrita en [Botones](/es/components/actions/buttons/#altura).

### Radio de las esquinas

`radius` · [Referencia](#atributos)

El redondeo adapta el botón a la forma de los elementos vecinos.

:::example {id="smart-components/buttons/radius" label="Radio de las esquinas" preview=inline}
:::

`square` elimina el redondeo, `rounded` hace que los bordes sean completamente redondeados. Sin atributo, el botón tiene redondeo, como todos los elementos de control.

### Ancho completo

`full-width` • por defecto no hay • [guía](#atributos)

El botón ocupa toda la anchura del contenedor, mientras que la etiqueta y el icono se posicionan al centro. En una columna estrecha: el formulario de entrada, la cortina o la tarjeta en un teléfono, donde los botones se colocan uno encima del otro.

:::example {id="smart-components/buttons/full-width" label="A toda la anchura de la columna" preview=inline}
:::

La altura desde esto no cambia. Sin atributo, el botón tiene ancho según su etiqueta.

### Iconos

`icon-start`, `icon-end` · [Referencia](#atributos)

La icona ayuda a identificar la acción al primer vistazo. Se coloca antes o después de la etiqueta.

:::example {id="smart-components/buttons/icons" label="Iconos" preview=inline}
:::

| Atributo | Dónde está la icono | Cuándo usarlo |
| :--- | :--- | :--- |
| `icon-start` | antes de la etiqueta | La acción se detecta según el icono: «Descargar», «Añadir» |
| `icon-end` | después de la etiqueta | El botón avanza o despliega la lista: «Siguiente», «Más» |

```html
<sf-button text="Descargar informe" icon-start="download"></sf-button>
```

Una iconografía se puede definir más brevemente: `icon` y lado en `icon-position`. Su imagen la transmite el elemento hijo con `slot="icon-start"` o `slot="icon-end"`. Botón sin etiqueta — [Botones con icono](/es/smart/actions/icon-buttons/).

### Grupo de botones

`segment` · [Referencia](#atributos)

Las acciones relacionadas están alineadas y se leen como una soel botón compuesta de varias partes.

:::example {id="smart-components/buttons/segments" label="Grupos de botones"}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `start` | La primera botón del grupo |
| `middle` | Cualquier botón entre el primero y el último |
| `end` | Última botón del grupo |

El grupo necesita `role="group"` y un nombre común en `aria-label`. Usa `segment` para agrupar acciones independientes. Si solo se puede elegir una opción, usa el [control segmentado](/es/smart/actions/segmented/), que ya gestiona la selección, el teclado y el evento `change`.

## Estados

Sobre el cursor, el clic y el foco muestran el botón. Los demás estados definen los atributos.

### Deshabilitada

`disabled` · [Referencia](#atributos)

Un botón no accesible indica que la acción actual no puede realizarse.

:::example {id="smart-components/buttons/state-disabled" label="Inaccesibles" preview=inline}
:::

No se puede presionar y sale del orden de Tab. Por qué la acción no está disponible, explícalo en texto junto.

### Carga

`loading` · [Referencia](#atributos)

Mientras se ejecuta la acción, el botón muestra un cargador y no se puede presionar nuevamente.

:::example {id="smart-components/buttons/loading" label="Carga" preview=inline}
:::

| Botón | ¿Dónde está el indicador de carga? |
| :--- | :--- |
| con icono | en el lugar de la iconografía: inicial, y si no hay ninguna, final. |
| sin icono | sobre la etiqueta; el ancho del botón no cambia |
| [únicamente con icono](/es/smart/actions/icon-buttons/) | en el lugar de la icona |

El spinner crece junto con el botón:

:::example {id="smart-components/buttons/loading-sizes" label="Carga por tamaños" preview=inline}
:::

Apariencia en [spinner](/es/smart/feedback/spinner/): una arco.

### Activada y desactivada

`pressed`, `text-pressed` · [Referencia](#atributos)

El botón de interruptor activa y desactiva la configuración: fuente en negrita, seleccionada.

:::example {id="smart-components/buttons/toggle" label="Botones de alternancia" preview=sandbox log_console=true log_open=false}
:::

`pressed` — botón activo, `pressed="false"` — desactivado. Sin atributo, el botón no es un interruptor. El propio botón no cambia su estado: éste lo cambia la página.

Si la etiqueta indica el estado, establezca `text-pressed`: «Agregado a favoritos» se convierte en «En favoritos», mientras la opción esté activa. La apariencia del botón presionado permanece, pero el lectores de pantalla lee la nueva etiqueta en lugar de «presionado».

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Negrita"></sf-button>
<sf-button pressed="false" icon-start="star" text="A favoritos" text-pressed="En el seleccionado"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Alternar entre varios valores

`cycle`, `theme-cycle`, `value` · [Referencia](#atributos)

Un botón puede recorrer varios valores. Cada pulsación selecciona el siguiente y, tras el último, vuelve al primero. Úsalo para la velocidad de reproducción, el orden de una lista o el tema. Pulsa los botones del ejemplo para ver el evento `change` en el registro. La velocidad aparece como texto junto al icono; cada orden de clasificación tiene su propio icono.

:::example {id="smart-components/buttons/cycle" label="Botones cíclicos de velocidad y orden" preview=sandbox log_console=true log_open=false}
:::

El botón de tema cambia el tema de la página. Este ejemplo tiene su propio tema, por lo que al hacer clic cambia el tema solo dentro de él.

:::example {id="smart-components/buttons/cycle-theme" label="Botón de tema" theme_switch=true log_console=true log_open=false}
:::

`cycle` — lista de valores `{value, label, icon, pressed?}`, `value` — actual. La etiqueta y el icono indican el valor actual, mientras que la sugerencia muestra el valor actual y el siguiente. Para un valor con su propio `icon`, la etiqueta permanece en el nombre del botón, y solo la iconografía es visible, por lo que a distintos valores deben corresponder iconos distintos. Sin `icon`, la etiqueta del valor se muestra como texto; `icon-start` del botón coloca junto al valor un icono general, mientras que `aria-label` indica el inicio del nombre: «Velocidad: 1,5×». `pressed: true` dibuja el botón presionado mientras se mantiene este valor. Después del clic llega `change` con `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="Velocidad" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` — interruptor listo para usar del tema de la página: sin valor, avanza por tres temas, comenzando desde el opuesto visible, luego «como en el sistema»; `theme-cycle="light dark"` cambia solo el claro y el oscuro. Botón de ciclo — no es un interruptor: `pressed` y `text-pressed` junto a `cycle` no tienen efecto.

## Combinación de teclas

`shortcut`, `shortcut-listen` · [Referencia](#atributos)

La combinación en el botón indica un camino rápido, y `shortcut-listen` presiona el botón con la tecla de la computadora. En el ejemplo, presione Alt+K (⌥ K en Mac): se activará el botón de búsqueda y el registro del ejemplo mostrará el evento.

:::example {id="smart-components/buttons/shortcut" label="Combinaciones de teclas" preview=sandbox log_console=true log_open=false}
:::

| Grabación | En Mac | En otros sistemas |
| :--- | :--- | :--- |
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Las palabras se escriben mediante `+`, tecla de la última; `mod` — Cmd en Mac y Ctrl en otros sistemas. Las teclas dibujan el componente [Teclas](/es/components/content/kbd/).

| Grabación | Teclas |
| :--- | :--- |
| `ctrl`, `alt`, `shift`, `meta` | modificadores |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Entrar, Esc, Tab, espacio, eliminación |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | Flechas y navegación entre páginas |
| `plus` | Tecla + |

Ten en cuenta: la combinación sin modificadores, por ejemplo `/`, no tiene efecto mientras el foco esté en un campo de entrada.

## Uso desde JavaScript

Se crean, escuchan y configuran el botón desde JavaScript, como un elemento ordinario.

### Activación

Para la acción, escuchen `sf-button-press`: solo el clic del usuario lo dispara.

| ¿Qué pasó? | `sf-button-press` | `click` |
| :--- | :--- | :--- |
| Hacer clic, pulsar Enter o espacio en un botón o enlace | sí | sí |
| combinación `shortcut-listen` | sí | sí |
| llamada `click()` al elemento del código | ninguno | sí |
| Hacer clic en un enlace no accesible | ninguno | sí |
| Botón no accesible o en carga, enlace en carga | ninguno | ninguno |

`detail` `sf-button-press` — objeto vacío. El método `onClick(handler)` aplica una etiqueta a `click`.

### Propiedades y métodos

Propiedades que se usan con más frecuencia; cada atributo tiene una propiedad con el mismo nombre en camelCase — véase [guía](#atributos).

| Propiedad | ¿Qué proporciona? |
| :--- | :--- |
| `loading`, `disabled` | Carga e inalcanzabilidad: `true` o `false` |
| `pressed` | `true`, `false` o `undefined`, si el botón no es un interruptor |
| `text` | etiqueta |
| `dataAttributes` | atributos `data-*`, registrados en el elemento: `data-add` — `.add` |

Métodos — en [guía](#métodos).

```js
const button = await SF.createAsync('button', {
  text: 'Exportar',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Accesibilidad

El nombre de el botón es su etiqueta. A el botón con solo icono le corresponde un nombre en `aria-label`; es más conveniente tomar [botones con icono](/es/smart/actions/icon-buttons/):

```html
<sf-button-icon icon="close" aria-label="Cerrar"></sf-button-icon>
```

El botón obtiene el foco: Tab se detiene en él, Enter y espacio lo activan. El foco desde el código establece el método de la etiqueta:

```js
document.querySelector('sf-button').focus();
```

¿Por qué la acción no está disponible? Explique mediante texto y asocie ello con el botón:

```html
<sf-button text="Enviar" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Rellene la dirección, para enviar.</p>
```

El botón que abre el menú o la pestaña indica si está abierto:

```js
menuButton.expanded = true; // aria-expanded="true" en el botón interior
```

Las teclas dibujadas de combinaciones están ocultas para el dictador de pantalla: la combinación lo conoce según `aria-keyshortcuts`, que establece la propia botón. El color rojo no reemplaza la etiqueta — véase [Eliminación](#eliminación).

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño del botón: desde `1/3` (más pequeño) hasta `3` (más grande). |
| `height` | cadena | `default` | `low`, `default`, `high`, `highest` | Altura del control (C27), independiente de size. size determina el texto, los iconos y la escala interna. height elige entre low, default, high y highest según el contrato de tamaños adaptables: el nivel normal y sus vecinos en la escala de alturas. Escritorio: 1/3 — 24/28/32/40, 1/2 — 28/32/40/48, 1 — 32/40/48/56, 2 — 40/48/56/68, 3 — 48/56/68/80. Móvil: 1/3 — 20/24/28/36, 1/2 — 24/28/36/44, 1 — 28/36/44/52, 2 — 36/44/52/64, 3 — 44/52/64/76. El espacio lateral aumenta en la mitad del incremento de altura para mantener la distancia entre el borde y el icono. En una zona compacta (data-sf-density), todos los niveles bajan un escalón y height elige a partir de la nueva posición. Un valor desconocido equivale a default y genera una advertencia en la consola una sola vez. |
| `appearance` | cadena | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | Apariencia del botón: `default` (con relleno), `tonal`, `outline`, `ghost` (sin relleno ni borde en reposo) o `plain` (sin relleno ni borde en ningún estado). En esta última variante, el tamaño del botón se ajusta al contenido: es una acción de texto discreta junto a texto o campos. La etiqueta usa `ghost` y se subraya al pasar el puntero, al pulsar, al abrir el menú o al recibir el foco del teclado, como un enlace de navegación. Corresponde a la apariencia `plain` del botón con icono. `link` es el nombre anterior de `ghost`. Para crear un enlace, usa `href`. El nombre anterior `surface` se admite hasta el 2027-01-01: muestra un botón gris suave (`tonal` con el esquema `on-surface`) y genera una advertencia por página. Para una acción destructiva, usa `default`, `outline` o `ghost`. Hasta el 2027-01-01, `tonal` y `surface` con estado `danger` se muestran como `outline`. |
| `scheme` | cadena | `primary` | `primary`, `on-surface`, `on-surface-variant` | ¿Qué familia de colores adopta el botón? on-surface-variant — familia de on-surface en el nivel más suave: relleno y borde derivados de on-surface, etiqueta e iconos --sf-on-surface-variant (botón de búsqueda, similar a un campo). secondary — nombre anterior hasta 2027-01-01: se dibuja como on-surface y se avisa una vez por página; el color secondary permanece en el núcleo para etiquetas, pestañas y segmentos. Sobre qué se centra el botón: el eje de estado; el estado especificado allí es superior. |
| `status` | cadena | vacío | Vacio, `danger` | De qué es el botón: danger — botón que elimina, descarta o realiza una acción irreversible. Tiene el rol de error — en rojo — y se comporta exactamente como el botón principal. error — nombre anterior en el botón. danger — es el único estado del botón: no existen botones success, warning ni info; otro estado no se dibuja y se avisa una sola vez por página. |
| `text-position` | cadena | `center` | `start`, `center`, `end`, `justify` | Alineación de la etiqueta en el botón más ancha que el texto: `start` — al principio, `center` — al centro, `end` — al final. |
| `text` | cadena | vacío | — | Texto del botón, por ejemplo `Guardar`. |
| `segment` | cadena | vacío | Vacio, `start`, `middle`, `end` | Ubicación del botón dentro de un grupo unificado: `start`, `middle` o `end` forman ángulos rectos con los vecinos; vacío — botón aislado. |
| `icon` | cadena | vacío | por ejemplo `home`, `settings`, `search`, `edit`, `check`, `close` | Ícono del botón por nombre, por ejemplo `edit`. |
| `icon-start` | cadena | vacío | por ejemplo `home`, `settings`, `search`, `edit`, `check`, `close` | Ícono antes de la etiqueta, por ejemplo `add`. |
| `icon-end` | cadena | vacío | por ejemplo `home`, `settings`, `search`, `edit`, `check`, `close` | Icono después de la etiqueta, por ejemplo `arrow_forward`. |
| `icon-position` | cadena | `start` | `start`, `end` | ¿Dónde está la iconografía de `icon`: `start` — antes de la etiqueta, `end` — después? |
| `radius` | cadena | vacío | Vacio, `default`, `square`, `rounded` | Redondeo de los ángulos: `square` — rectos, `rounded` — completamente redondeados. |
| `full-width` | sí/no | ninguno | — | El elemento rellena el contenedor, como `full-width` de `sf-segmented`, y el contenido se coloca al centro; sin atributo, el botón tiene ancho igual al contenido. La altura no cambia. |
| `overflow` | cadena | `wrap` | `wrap`, `truncate` | Lo que hace que la etiqueta sea más larga que el botón (valores iguales que en `overflow` en `sf-list-description`): `wrap`, por defecto, mantiene la etiqueta como entera; `truncate` la mantiene en una sola línea y la recorta con el punto de exclamación según `max-width` o según el ancho del contenedor — lo cual es menor; los iconos, la flecha del menú y las teclas mantienen su tamaño. Mientras la etiqueta está recortada, al pasar el cursor o al obtener el foco mediante teclado, la sugerencia del marco muestra la etiqueta completa (o `title` del anfitrión, si la página lo especificó), y la sugerencia del navegador no se dibuja sobre ella según `title`; el nombre accesible permanece como la etiqueta completa. Si la etiqueta cabe, la sugerencia no se dibuja. |
| `max-width` | cadena | vacío | — | En `overflow="truncate"` — ancho máximo de el botón, después del cual la etiqueta se recorta: longitud CSS (rem, vw, sus `min()` o `var(--sf-...)`); es más fuerte que la variable pública `--sf-button-max-width`, que la página puede establecer en el botón o en su ancestro. Vacío — esta variable, en caso contrario, el ancho del contenedor. El valor con `;` `{` `}` `<` `>` `"` o `\` no se considera. |
| `loading` | sí/no | ninguno | — | Carga: spinner de tamaño igual que la iconografía, en lugar de la iconografía inicial (en caso contrario, en lugar de la iconografía final); sin iconografía, se coloca sobre la etiqueta, mientras que la etiqueta mantiene su espacio, por lo que el ancho no cambia. El spinner adopta el aspecto de la página (`data-sf-spinner`) y el color de la etiqueta. Mientras se realiza la carga, el botón no está disponible, pero mantiene el color de su esquema; el botón que además está desactivado se muestra como desactivado. |
| `disabled` | sí/no | ninguno | — | El botón no está accesible. |
| `native-type` | cadena | `button` | `button`, `submit`, `reset` | Tipo de botón: `button`, `submit` o `reset`, como en un botón normal. |
| `form` | cadena | vacío | — | `id` las formas que envía o descarta el botón; así, el botón fuera de una forma, por ejemplo en el nivel inferior del editor, envía dicha forma. No se aplica al botón de enlace. |
| `name` | cadena | vacío | — | El nombre por el cual `value` el botón se retira de la forma. |
| `value` | cadena | vacío | — | El valor que envía el botón según `name` al enviar el formulario con él (`next`, `skip`); en el ciclo — el valor del punto actual, al hacer clic se pasa al siguiente. |
| `href` | cadena | vacío | — | Dirección de enlace: el botón se convierte en un enlace con apariencia de botón y se abre como enlace normal, incluido en una pestaña nueva. Se admiten direcciones relativas, `#ancla`, `http(s)`, `mailto` y `tel`; con otro tipo de dirección permanece como botón. A los enlaces no les aplican `native-type`, `expanded` y `pressed`; un enlace inaccesible o cargando no dirige a ningún lugar. |
| `target` | cadena | vacío | — | Dónde se abre el enlace, como el `target` de un enlace normal: `_blank` — en una pestaña nueva. No se aplica a el botón. |
| `rel` | cadena | vacío | — | El enlace tiene la misma relación que el enlace normal según `rel`. El enlace en una pestaña nueva (`target="_blank"`) sin `rel` obtiene `noopener noreferrer` para que la nueva página no pueda controlar este. No se aplica a el botón. |
| `shortcut` | cadena | vacío | — | Combinación de teclas al final del botón: teclas discretas del componente kbd con el color de la etiqueta; palabras separadas por +, por ejemplo `mod+k` (⌘K en Mac, Ctrl K en otros sistemas), `shift+mod+p` (⇧⌘P, Ctrl Shift P), `shift+/`, `/` o `escape`. `mod` es Cmd en plataformas Apple y Ctrl en las demás. Es la única entrada: la página no da estilo a las teclas. También se escribe en `aria-keyshortcuts` del botón interno. El id de una acción registrada en `SF.shortcuts` (`block.duplicate`) dibuja las teclas de esa acción. Vacío: sin teclas. |
| `shortcut-listen` | sí/no | no | — | El botón escucha su combinación en la página y se pulsa con ella como con un clic, mediante el registro único de la página (`SF.shortcuts`): de dos botones con la misma combinación, solo se pulsa el más reciente de los que se pueden pulsar. Una combinación que escribe un carácter no se escucha mientras el foco está en un campo editable; un id de acción se dibuja, pero no se escucha. |
| `shrink` | cadena | `none` | `none`, `icon` | Cuando el botón cede el lugar al solicitarlo la banda en la que se encuentra: `icon` — solo el icono, el cuadrado de su altura en forma de `ghost`; el nombre se mantiene (su texto, si `aria-label` no establece otro), así como `aria-keyshortcuts` y la sugerencia del marco con texto y teclas («Búsqueda ⌘K»); `none` — nunca. `sf-header-site` con `collapse="auto"` pide esto primero, antes de ceder el lugar a la navegación, a través del estado del anfitrión `data-shrunk`; para ceder, al botón le falta el icono. |
| `expanded` | sí/no | ninguno | — | Para el botón que abre un panel o menú: `true` — abierto, `false` — cerrado. El lector de pantalla informa de ello; sin atributo no informa. |
| `pressed` | sí/no | ninguno | — | Botón conmutable: asigna `aria-pressed` al botón interno y muestra el estado pulsado con el relleno `primary-container` y su color. Conserva el borde `outline` donde lo haya (en `ghost` no hay borde) y rellena el icono. El conmutador admite `outline` o `ghost` en el esquema neutro. Un botón con relleno (`default`) conserva el color de su esquema en el nivel pulsado, con icono relleno. Las demás apariencias se mantienen con `aria-pressed` y generan una advertencia en consola una sola vez. Para seleccionar una opción entre varias, usa sf-segmented. `pressed="false"` desactiva el estado. Sin el atributo, el botón no es conmutable y no anuncia ese estado. |
| `text-pressed` | cadena | vacío | — | Etiqueta, mientras esté activo el interruptor, por ejemplo «En favoritos» en lugar de «En favorito». Si está definida, el estado lo indica la etiqueta. |
| `theme-cycle` | cadena | vacío | — | Selector de tema incorporado. Cada pulsación pasa al tema siguiente. Con el atributo vacío, recorre tres valores: primero el tema opuesto al visible, después el otro y finalmente «Según el sistema» (D11d). Con `"light dark"` alterna entre dos valores y el tema visible cambia en cada pulsación. Usa los iconos `contrast`, `light_mode` y `dark_mode` y anuncia el texto en el idioma de la página («Tema claro. Pulsa para cambiar al oscuro»). Con este selector se ignora `cycle`. |
| `split` | sí/no | ninguno | — | Con menú: botón dividido — la parte con etiqueta realiza la acción (press), mientras que la parte cuadrada con flecha, de la misma altura y con nombre «Otras opciones: `<etiqueta>`», abre el menú bajo ella, alineado en el extremo. Dos detenciones con Tab; al presionar la flecha con Enter, Space o ArrowDown se abre el menú en la primera línea, ArrowUp en la última, y Escape cierra el menú y vuelve el foco a la flecha. Las partes están unidas como grupo de botones: los ángulos internos son rectos, el recorrido es de 1 px. Solo se permiten el estilo principal (default primary) y el normal (outline); otro estilo o botón peligroso se dibuja como un botón de menú con un aviso en la consola. La acción principal en el menú no se repite. Sin elementos de menú dividido — se trata de un botón común. |
| `aria-label` | cadena | vacío | — | Nombre de el botón para lectores de pantalla; el botón debe no tener etiqueta. |
| `cycle` | lista | `[]` | por ejemplo `[{"value":"off","label":"deshabilitado","icon":"repeat"},{"value":"all","label":"la lista completa","icon":"repeat","pressed":true},{"value":"one","label":"un track","icon":"repeat_one","pressed":true}]` | Un botón, varios valores (D11d): lista `{value, label, icon, pressed?}`, según la cual el clic avanza en círculo. `value` — valor actual. Nombre e icono indican el valor actual ("Velocidad: 1,5×"), la sugerencia muestra el actual y el siguiente; tras el clic, se anuncia amablemente el nuevo valor, luego llega `change` con `{previous, value, item}`. Esto no es un conmutador: `pressed` y `text-pressed` junto a él no tienen efecto, en la consola aparece una sola advertencia. |
| `menu` | lista | `[]` | — | Los elementos del menú que abre esta botón, en forma de ítems sf-menu-context: {id, texto, icono?, subtítulo?, atajo?, deshabilitado?, estado?}, así como separadores y encabezados. Con un menú, esta botón es un botón de menú: al hacer clic se abre el menú en lugar del evento press, el botón indica aria-haspopup="menu" y aria-expanded, y dibuja expand_more al final si no se ha especificado icon-end. La línea seleccionada envía select {id, entrada}. Para el enlace (href) y junto con el ciclo no tiene efecto, con un aviso en la consola. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el botón. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `onClick(handler: function, options?: object\|boolean)` | objeto | Anota en `click` del elemento. Devuelve el elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Anota en `focusin` del elemento. Devuelve el elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Anota en `focusout` del elemento. Devuelve el elemento. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | objeto | Anota en `mouseenter` del elemento. Devuelve el elemento. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | objeto | Anota en `mouseleave` del elemento. Devuelve el elemento. |
| `setDisabled(nextValue?: boolean)` | objeto | Hace que el botón sea no accesible (`true`) o nuevamente accesible (`false`). Devuelve la etiqueta. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-button-press` | objeto vacío | Presionar: clic, tecla Enter o barra espaciadora en un botón o enlace, o tecla según `shortcut-listen`. No se produce si el botón está desactivado o se está cargando. |
| `change` | `{ previous: string, value: string, item: object\|null }` | El botón de ciclo (`cycle` o `theme-cycle`) pasa al siguiente valor tras ser presionado por el usuario; aparece en el propio elemento tras `press`, y se muestra. El ciclo de tema lo envía cuando el tema ya ha sido aplicado. El botón sin ciclo no lo envía. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | Se seleccionó un elemento del menú (menu, split); el menú se cerró, el foco se devolvió al botón que lo abrió. Se enlaza al componente en sí, aparece y sale del árbol oscuro. El propio sf-menu-context-select del menú permanece dentro. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-button>`, contrato `smart.button` versión `1.20.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un botón; se recomienda una etiqueta o `aria-label`; desde teclado: `Tab`, `Enter`, `Barra espaciadora`, `↓`, `↑`, `Esc`. |
| [Documento de maquetación](/es/guide/layouts/building/smart-component/#contrato-declarativo) | Nodo `smart.button`; propiedades — atributos de la tabla anterior, excepto `root-class`, `root-style`, `cycle`, `menu` |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Para desarrolladores

Atributos de datos. El atributo `data-*` del elemento se traslada a el botón interna: allí tiene dimensiones, foco y presión. El atributo quitado únicamente de el botón interna se devolverá en la siguiente renderización; quítalo mediante el método `removeHostDataAttribute`.

```js
const inner = panel.querySelector('[data-action="save"]'); // botón dentro
const tag = inner.closest('sf-button');                    // el propio etiqueta
tag.dataAttributes.action;                                 // 'save'
```

Valor del botón. El atributo `value` del elemento es un objeto con configuraciones de botón, no el valor para el formulario. Al formulario se pierde el atributo `value`.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — Se va con la forma
```

Otros atributos. Los atributos que no están en el catálogo se copian al botón interno: por ejemplo, `title` y `aria-describedby`. Los atributos del catálogo, `class`, `style`, `id` y `slot` permanecen en el elemento.

## Véase también

- [Botones con icono](/es/smart/actions/icon-buttons/) — botón con solo icono.
- [Control segmentado](/es/smart/actions/segmented/) para elegir una opción entre varios botones o segmentos.
- [Botones en clases](/es/components/actions/buttons/) — la misma botón en marcado estático.
- [Spinner](/es/smart/feedback/spinner/) — apariencia del indicador de carga en la página.
- [Teclas](/es/components/content/kbd/) — cómo se dibujan las combinaciones de teclas.
- Recetas: [Selección mediante tarjetas](/es/recipes/find/choice-cards/), [Selección de filas y acciones masivas](/es/recipes/remove/bulk-actions/), [Ficha de un registro](/es/recipes/edit/record-card/), [Copiar](/es/recipes/notify/copy/), [Pie de una lista](/es/recipes/find/list-bottom/), [Formulario en una ventana](/es/recipes/edit/dialog-form/), [Tramitación de un pedido](/es/recipes/edit/checkout/), [Personalizar el color y el tema](/es/recipes/edit/brand-theme/), [Barra de herramientas de una lista](/es/recipes/find/list-toolbar/), [Primeros pasos](/es/recipes/progress/onboarding-checklist/), [Primer renderizado de una página](/es/recipes/progress/first-paint/), [Portada y banner promocional](/es/recipes/decorate/hero-and-promo/), [Primer paso en una sección vacía](/es/recipes/progress/empty-state/), [Guardar un formulario y gestionar errores](/es/recipes/edit/save-and-errors/), [Lista de registros](/es/recipes/find/resource-list/), [Lista de notificaciones](/es/recipes/notify/notifications/), [Eliminar un elemento](/es/recipes/remove/delete/), [Filtros en un panel lateral](/es/recipes/find/filter-drawer/), [Formulario de ajustes](/es/recipes/edit/settings-form/)
