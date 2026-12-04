---
title: "Botones con icono"
description: "Inicia la acción mediante un botón compacto con una sola iconografía y nombre accesible."
---

# Botones con icono

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

El botón con icono ejecuta la acción mediante una sola icono en lugar de etiqueta: cambiar, compartir, cerrar, abrir el menú. Utilízalo en paneles de herramientas y filas de tablas, donde la etiqueta no cabría, pero el significado de la icono es claro; si dudas, utiliza [el botón con etiqueta](/es/smart/actions/buttons/).

Lo mismo para las clases — [Botones con icono](/es/components/actions/icon-buttons/): para marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/icon-buttons/overview" label="Botones con icono junto"}
:::

A el botón le son necesarias la icono y el nombre:

```html
<sf-button-icon icon="edit" aria-label="Cambiar"></sf-button-icon>
```

La iconografía del nombre no la proporciona, por lo tanto, `aria-label` es obligatoria. Se puede establecer un nuevo nombre incluso después de la renderización: el botón lo recibirá inmediatamente.

## Cuándo usarlo

- **El icono está claro sin firma.** Un lápiz, una canasta, una cruz, tres puntos sí [botón de firma](/es/smart/actions/buttons/).
- **No hay mucho espacio.** Barra de herramientas, línea de tabla, gorro de tarjeta.
- ** Efecto secundario.** En cada línea de la tabla, el mismo botón se lee más rápido que la etiqueta.
- ** Nombre llama acción y objeto.**

## Aspecto visual

El aspecto, el color, el tamaño y la forma definen atributos independientes, como en las [botones](/es/smart/actions/buttons/#aspecto-visual).

### Apariencia

`appearance` • por defecto `default` • [guía](#atributos)

El aspecto indica la importancia de la acción en comparación con las demás.

:::example {id="smart-components/icon-buttons/appearance" label="Tipos de apariencia" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `default` | La acción principal del panel |
| `tonal` | importante, pero no esencial |
| `outline` | secundario junto al principal |
| `ghost` | Lo más sencillo: sin fondo ni marco, mientras no se haga hover; en la fila de la tabla, en la cabecera de la ventana o en la tarjeta, junto al texto |
| `plain` | Sin fondo ni marco en cualquier estado; cambia solo el color del icono: icono dentro de otro elemento — acción del campo, signo de ayuda, copia en bloque de código, engranaje de configuración de columnas en la cabecera de la tabla |
| `toggle` | Interruptor silencioso en la barra de control — apariencia de lista, panel, preferido: apagado sin fondo, encendido (`pressed`) — fondo principal suave y marco delgado, el icono permanece en contorno |

### Color y estado

`scheme`, `status` • por defecto `scheme="primary"` • [guía](#atributos)

El color separa la acción destacada de la neutra, mientras que el estado indica el peligro.

:::example {id="smart-components/icon-buttons/scheme" label="Colores" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `primary` | acción destacada |
| `on-surface` | acciones neutras en la fila y en el panel |
| `on-surface-variant` | Botón silencioso junto al campo o en la cabecera de el panel; en forma de `default` es igual que `on-surface` |

`status="danger"` colorea al botón en rojo para errores: para eliminaciones y acciones irreversibles. Se comporta así el botón como uno normal.

### Icono

`icon`, `filled`, `kind` • Valor predeterminado: `icon="add"` • [Referencia](#atributos)

La iconografía representa la acción. La iconografía rellenada indica el estado activado, y el botón de cierre dibuja su símbolo.

:::example {id="smart-components/icon-buttons/content" label="Iconos" preview=inline}
:::

| Atributo | ¿Qué proporciona? |
| :--- | :--- |
| `icon` | nombre de la iconografía Material Symbols |
| `filled` | Variante rellenada de la misma iconografía: marcado como preferido |

Su imagen la transmite el elemento hijo con `slot="icon"`.

Botón de cierre — componente independiente: [`<sf-button-close>`](/es/smart/actions/close/).

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño se adapta para que el botón encaje en los campos y en la línea donde se encuentra.

:::example {id="smart-components/icon-buttons/sizes" label="Tamaños" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `1/3` | Los lugares más densos: fila de la tabla, celda |
| `1/2` | Paneles de herramientas y formas compactas |
| `1` | Formularios, diálogos y paneles |
| `2` | Acción evidente en la página |
| `3` | La acción principal de la pantalla vacía |

Botón con icono de la misma altura que el botón con etiqueta y campo de los mismos dimensiones.

### Radio de las esquinas

`radius` · [Referencia](#atributos)

El redondeo adapta el botón a la forma de los elementos vecinos.

:::example {id="smart-components/icon-buttons/radius" label="Radio de las esquinas" preview=inline}
:::

`square` elimina el redondeo, `rounded` hace que el botón sea redondo. Sin atributo, el botón está redondeado, como todos los elementos de control.

### Grupo de botones

`segment` · [Referencia](#atributos)

Las acciones relacionadas están alineadas y se leen como una soel botón compuesta por varias partes. Cada botón en este grupo realiza su propia acción.

:::example {id="smart-components/icon-buttons/segments" label="Botones con icono enlazado"}
:::

Los valores de `segment` y las reglas de accesibilidad se describen en [botones](/es/smart/actions/buttons/#grupo-de-botones). Si se selecciona una opción entre botones, por ejemplo, alineación del texto, utilice [interruptor segmentado](/es/smart/actions/segmented/).

### Contador y punto de estado

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` · [Referencia](#atributos)

El contador en la esquina de el botón indica cuánto nuevo, mientras que el punto muestra que hay algo nuevo.

:::example {id="smart-components/icon-buttons/badge" label="Contador y punto de estado" preview=inline}
:::

| Atributo | ¿Qué proporciona? |
| :--- | :--- |
| `badge-count` | número mayor que `0`; `0` o vacío oculta el contador |
| `badge-dot` | Punto sin número: hay nuevo |
| `badge-cap` | Umbral, por defecto `99`: un número mayor que el umbral se muestra como `99+` |
| `badge-label` | sus propias palabras en lugar de «no leídos»: formas a través de `\|` con `{count}` en lugar del número |

El contador crece junto con el botón, y en los tamaños `1/3` y `1/2` se dibuja un punto:

:::example {id="smart-components/icon-buttons/badge-sizes" label="Contador por tamaños" preview=inline}
:::

El número exacto siempre forma parte del nombre del botón: «Notificaciones, 3 no leídas». El dispositivo del contador — [Badge en el ancla](/es/components/feedback/badges/#insignia-anclada).

## Estados

Sobre el cursor, el clic y el foco muestran el botón. Los demás estados definen los atributos.

### Deshabilitada

`disabled` · [Referencia](#atributos)

Un botón no accesible indica que la acción actual no puede realizarse.

:::example {id="smart-components/icon-buttons/state-disabled" label="Inaccesibles" preview=inline}
:::

No se puede presionar y sale del orden de Tab. Por qué la acción no está disponible, explícalo en texto junto.

### Carga

`loading` · [Referencia](#atributos)

Mientras se ejecuta la acción, el botón muestra un cargador en el lugar de la iconografía y no se puede presionar nuevamente.

:::example {id="smart-components/icon-buttons/loading" label="Carga por tamaños" preview=inline}
:::

El spinner tiene el mismo tamaño que la icona, por lo que el botón no cambia de tamaño. El nombre del botón permanece. El aspecto del [spinner](/es/smart/feedback/spinner/) es uno: arco.

### Activada y desactivada

`pressed`, `label-pressed` · [Referencia](#atributos)

El botón de interruptor activa y desactiva la configuración: fuente en negrita, seleccionada.

:::example {id="smart-components/icon-buttons/toggle" label="Botones de alternancia" preview=sandbox log_console=true log_open=false}
:::

`pressed` — botón activo, `pressed="false"` — desactivado. Sin atributo, el botón no es un interruptor. El propio botón no cambia su estado: éste lo cambia la página.

Para una serie de interruptores de apariencia o paneles, tome `appearance="toggle"`: en el botón activado, la base es suave y el borde es delgado, `primary` 1 px interior, el icono no se rellena, por lo que el estado se observa mediante dos características, no por un solo color.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="Lista"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Tarjetas"></sf-button-icon>
```

Si el nombre del botón indica el estado, establezca `label-pressed`: «Agregar a favoritos» se convierte en «Quitar de favoritos» mientras el botón esté activo. La apariencia del botón presionado permanece, pero el lectores de pantalla lee el nuevo nombre en lugar de «presionado».

```html
<sf-button-icon pressed="false" icon="star" aria-label="Agregar a los favoritos" label-pressed="Quitar de los favoritos"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Alternar entre varios valores

`cycle`, `theme-cycle`, `value` · [Referencia](#atributos)

Un botón recorre varios valores: cada clic establece el siguiente, tras el último vuelve al primero — repetición de la lista, tema de la página. Haz clic en los botones del ejemplo: el journal mostrará el evento `change`.

:::example {id="smart-components/icon-buttons/cycle" label="Botones cíclicos" preview=sandbox log_console=true log_open=false}
:::

El tema de los ejemplos lo define el propio sitio de documentación, por lo que el botón de tema en el ejemplo no cambia el tema y `change` no lo envía. En tu página, cada clic establece el siguiente tema.

`cycle` — lista de valores `{value, label, icon, pressed?}`, `value` — actual. Nombre e icono indican el valor actual («Repetición: un tráck»), la sugerencia muestra el actual y el siguiente; `aria-label` no es necesario para el ciclo. Después del clic llega `change` con `{previous, value, item}`.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Reintento: deshabilitado","icon":"repeat"},{"value":"one","label":"Reintento: un track","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` — interruptor listo para usar del tema de la página, como las [botones](/es/smart/actions/buttons/#alternar-entre-varios-valores). `pressed` y `label-pressed` junto a `cycle` no tienen efecto.

## Uso desde JavaScript

Se crean, escuchan y configuran el botón desde JavaScript, como un elemento ordinario.

### Activación

`native-type` • por defecto `button` • [guía](#atributos)

El clic llega como evento `click`. El botón con `native-type="submit"` envía el formulario, como un botón normal de envío.

:::example {id="smart-components/icon-buttons/press" label="Presionado y forma" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` firma en `click` y devuelve el elemento.

### Propiedades y métodos

| Propiedad o método | ¿Qué proporciona? |
| :--- | :--- |
| `loading`, `disabled`, `pressed` | estados: `true` o `false` |
| `setDisabled(true)` | Hace que el botón sea no accesible y vuelve el elemento. |
| `dataAttributes` | atributos `data-*` registrados en el etiquete |

El resto — en [el catálogo](#métodos).

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Eliminar fila',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Accesibilidad

A cada botón le debe corresponder un nombre en `aria-label`: la iconografía no lo proporciona. Nombre la acción y, si hay varios botones, el objeto: «Eliminar fila», no «Cesta». La iconografía está oculta para el hablante de pantalla.

El botón recibe el foco: Tab se detiene en él, Enter y Espacio lo activan. El anillo de foco se muestra al trabajar con teclado y no aparece al hacer clic con el ratón. El foco desde el código establece el método del elemento:

```js
document.querySelector('sf-button-icon').focus();
```

El botón de interruptor comunica su estado a través de `aria-pressed`, por lo que su nombre no cambia al encender.

Su nombre se muestra como sugerencia de SIMAI Framework: con el indicador fijo tras 0,5 segundos, inmediatamente al obtener el foco mediante teclado, al mantener presionado con el dedo; `Escape` lo oculta. `tooltip` establece el texto de la sugerencia, `tooltip="off"` la desactiva — para el botón cuyo nombre está escrito al lado.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | cadena | `icon` | `icon`, `close` | Función del botón: `icon` — acción normal, `close` — cerrar. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño del icono y nivel del elemento en la escalera: `1` por defecto. A lado del valor en la línea de texto, establezca el nivel de la línea (`size="1/2"` junto al texto `1/2`: 32, icono 20; `1` junto al texto `1`: 40, icono 24); en filas de botones o en el campo, adopte su tamaño; la densidad lo modifica junto con la línea (C103). |
| `height` | cadena | `default` | `low`, `default`, `high`, `highest` | Altura del control, igual que en `sf-button`. `size` define el tamaño del icono y la escala interna. `height` elige entre `low`, `default`, `high` y `highest`: el nivel normal y los contiguos en la escala de alturas. El botón conserva su forma cuadrada al aplicar el mismo ajuste en los cuatro lados. Escritorio: 1/3 — 24/28/32/40, 1/2 — 28/32/40/48, 1 — 32/40/48/56, 2 — 40/48/56/68, 3 — 48/56/68/80. Móvil: 1/3 — 20/24/28/36, 1/2 — 24/28/36/44, 1 — 28/36/44/52, 2 — 36/44/52/64, 3 — 44/52/64/76. En una zona compacta (`data-sf-density`) se baja un nivel. `kind="close"` usa las mismas alturas. Los valores desconocidos equivalen a `default`. |
| `appearance` | cadena | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Apariencia del botón con icono, de mayor a menor énfasis: `default` (con relleno), `tonal`, `outline`, `ghost` (sin relleno ni borde hasta que se pasa el puntero o recibe el foco del teclado) y `plain`. Esta última opción nunca muestra relleno ni borde; solo cambia el color del icono: `on-surface-variant` en reposo, `on-surface` al pasar el puntero y `primary` al pulsar. Úsala para acciones dentro de otro elemento, como un campo, un icono de ayuda junto a un título o la copia de código. El botón `plain` es neutro en todos los esquemas y estados. `toggle` sirve para activar o desactivar una vista o un panel dentro de una fila de controles. El fondo indica el estado y el icono mantiene su contorno. Desactivado: `ghost` neutro, sin relleno, con icono `on-surface-icon` y el tono del contenedor de superficie al pasar el puntero. Activado (`pressed`): relleno suave `primary-container` y borde interior `primary` de 1 px. Es neutro en cualquier esquema o estado. `link` es el nombre anterior de `ghost`. `surface` se ha retirado y se representa como `tonal` con el esquema `on-surface`. Para acciones destructivas, usa `default`, `outline` o `ghost`. Hasta el 2027-01-01, `tonal` y `surface` con estado `danger` se muestran como `outline` y generan una sola advertencia en la consola. |
| `scheme` | cadena | `primary` | `primary`, `on-surface`, `on-surface-variant` | Color del botón (C15): `primary` — principal, `on-surface` — neutro, color del texto, `on-surface-variant` — suave neutro: encabezado de la ventana, fila de la tabla, limpieza del campo; al pasar el cursor, el icono se oscurece hasta `on-surface`. Botón relleno con `on-surface-variant` se dibuja como con `on-surface`: en fondo oscuro, es más tenue. `secondary` se elimina y se dibuja como `on-surface-variant`. Sobre qué acción indica `status`; el estado especificado allí es más importante que el color. |
| `status` | cadena | vacío | Vacio, `danger` | De qué es el botón: danger — botón que elimina, descarta o realiza una acción irreversible. Tiene el rol de error — en rojo — y se comporta exactamente como el botón principal. error — nombre anterior en el botón. danger — es el único estado para un botón-icona: no existen botones-icona de éxito, advertencia ni información; otro estado no se dibuja y se avisa una sola vez por página. |
| `segment` | cadena | vacío | Vacio, `start`, `middle`, `end` | El lugar del botón dentro de un grupo de botones; el grupo lo coloca él mismo. |
| `icon` | cadena | `add` | — | Ícono del botón por nombre, por ejemplo `edit`. |
| `filled` | sí/no | ninguno | — | Icona rellena en lugar de en contorno. |
| `radius` | cadena | vacío | Vacio, `default`, `square`, `rounded` | Redondeo de los ángulos: `square` — rectos, `rounded` — completamente redondeados. |
| `loading` | sí/no | ninguno | — | Se está cargando: en lugar de la iconografía, gira el indicador, no se puede hacer clic en el botón. |
| `disabled` | sí/no | ninguno | — | El botón no está accesible. |
| `native-type` | cadena | `button` | `button`, `submit`, `reset` | ¿Qué hace el botón en el formulario: `button` — nada, `submit` — envía, `reset` — resta. |
| `href` | cadena | vacío | — | Dirección: el botón-icono dibuja un enlace (`<a href>`) en su apariencia, como href del sf-button (el enlace silencioso «Descargar `<nombre>`» al final de la fila de la tabla — es el enlace real al archivo). Dirección relativa, enlace, http(s), mailto o tel; cualquier otra esquema dibuja un botón. native-type, pressed y ciclo no funcionan; cuando está disabled o en carga, el enlace no tiene href y indica aria-disabled. Nombre — aria-label, como en un botón. |
| `target` | cadena | vacío | — | Dónde se abre el enlace, como el `target` de un enlace normal: `_blank` — en una pestaña nueva. No se aplica a el botón. |
| `rel` | cadena | vacío | — | La relación de enlace, como `<a rel>`. Un enlace que se abre en una pestaña nueva (target _blank), sin rel indica noopener noreferrer. No se escribe para el botón. |
| `download` | cadena | vacío | — | Enlace (href) que descarga su archivo, como `<a download>`: nombre con el que se guardará, o atributo vacío — nombre del servidor. No se escribe en el botón. |
| `badge-count` | cadena | vacío | — | El número en la etiqueta del botón, por ejemplo `5`; `0` o vacío — no hay etiqueta. Más `badge-cap` se muestra con un signo más, por ejemplo «99+». El número exacto lo percibe el lector de pantalla y se ve en la sugerencia. En los botones de tamaño `1/3` y `1/2`, en lugar del número aparece un punto. |
| `badge-dot` | sí/no | ninguno | — | La marca en el botón es «hay nuevo», sin número. Si se especifica `badge-count`, se dibuja la marca. El lectores de pantalla dice «hay nuevo»; otras palabras las proporciona `badge-label`. |
| `badge-cap` | entero | `99` | desde 1 | El número más alto en la etiqueta; el mayor se muestra con un signo más, por ejemplo «99+». |
| `badge-label` | cadena | vacío | — | Palabras del marcador para el dictador de pantalla y la sugerencia. Para un punto, la frase completa, por ejemplo «hay algo nuevo». Para un número, las formas separadas por «\|» con `{count}` en lugar del número, por ejemplo `{count} nuevo\|{count} nuevos\|{count} nuevos`. |
| `pressed` | sí/no | ninguno | — | ¿Está activada esta botón de interruptor: `aria-pressed` en el botón integrado y apariencia pulsado — relleno `primary-container`, su color, marco del interruptor `outline` se mantiene (relleno y marco; en `ghost` del marco no hay), icono relleno; en el interruptor: `outline` o `ghost` en esquema neutro, y el botón pulsado (`default`) de cualquier esquema — en el nivel de pulsado de su esquema, con su color y icono relleno; apariencia `toggle` en estado activado — `primary-container` y marco delgado `primary` de 1 px dentro, el icono permanece en contorno; otro aspecto conserva su estado `aria-pressed`, y la consola dice una vez que no es un interruptor; una selección de varias — sf-segmented. `pressed="false"` — apagado; sin atributo, el botón no es un interruptor y no se informa nada. |
| `label-pressed` | cadena | vacío | — | Nombre para el hablante de pantalla, mientras esté activo el interruptor, por ejemplo «Quitar de favoritos» en lugar de «Añadir a favoritos». Si está definido, el estado indica el nombre mismo. |
| `tooltip` | cadena | vacío | — | El botón-icono muestra su nombre mediante una sugerencia del marco (C160 (1)): bajo el cursor fijo tras 0,5 s, inmediatamente al obtener el foco desde teclado, al mantener presionado con el dedo, bajo el botón y al invertir hacia arriba en el borde inferior de la ventana; Escape y presionar el botón la ocultan. El texto es el nombre (`aria-label`, nombre del interruptor pulsado, valor actual y siguiente del ciclo) o `title` del host, si fue escrito por la página; en ese caso, no dibuja la sugerencia del navegador. La sugerencia se crea al primer pasador, al obtener el foco o al mantener presionado, no antes; el botón al que la página ha asociado su sugerencia (`data-tooltip`) la retiene. `"off"` — sin sugerencia: para el botón cuyo nombre está junto, o que abre su explicación ("?" a sf-help-mark). |
| `theme-cycle` | cadena | vacío | — | Selector de tema incorporado. Cada pulsación pasa al tema siguiente. Con el atributo vacío, recorre tres valores: primero el tema opuesto al visible, después el otro y finalmente «Según el sistema» (D11d). Con `"light dark"` alterna entre dos valores y el tema visible cambia en cada pulsación. Usa los iconos `contrast`, `light_mode` y `dark_mode` y anuncia el texto en el idioma de la página («Tema claro. Pulsa para cambiar al oscuro»). Con este selector se ignora `cycle`. |
| `value` | cadena | vacío | — | El valor actual del ciclo (su `value`); al hacer clic se graba el siguiente. Lea su valor desde el atributo o desde `change`: la propiedad `value` continúa devolviendo el objeto de configuración. |
| `aria-label` | cadena | vacío | — | Nombre para el dictador de pantalla. |
| `button-attributes` | objeto | — | — | Atributos para el botón en el propio diseño del proyecto; el aspecto incorporado no los utiliza. |
| `cycle` | lista | `[]` | por ejemplo `[{"value":"off","label":"deshabilitado","icon":"repeat"},{"value":"all","label":"la lista completa","icon":"repeat","pressed":true},{"value":"one","label":"un track","icon":"repeat_one","pressed":true}]` | Un botón, varios valores (D11d): lista `{value, label, icon, pressed?}`, según la cual el clic avanza en círculo. `value` — valor actual. Nombre e icono indican el valor actual ("Repetición: un tráck"), la sugerencia muestra el actual y el siguiente; tras el clic, se anuncia amablemente el nuevo valor, luego llega `change` con `{previous, value, item}`. Esto no es un conmutador: `pressed` y `label-pressed` junto a él no tienen efecto, en la consola aparece una sola advertencia. |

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
| `setButtonAttributes(attributes?: object)` | objeto | Establece los atributos para el botón en su propio template; no utiliza el aspecto incorporado. Devuelve la etiqueta. |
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
| `change` | `{ previous: string, value: string, item: object\|null }` | El botón de ciclo (`cycle` o `theme-cycle`) pasa al siguiente valor tras ser presionado por el usuario; aparece en el propio elemento tras `press`, y se muestra. El ciclo de tema lo envía cuando el tema ya ha sido aplicado. El botón sin ciclo no lo envía. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-button-icon>`, contrato `smart.button-icon` versión `1.14.2` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un botón; se necesita una etiqueta o `aria-label`; desde teclado: `Tab`, `Enter`, `Barra espaciadora`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### Para desarrolladores

**Atributos de datos.** Atributo `data-*` de la tega se traslada al botón interno: tiene tamaño, truco y pulsación, así que el senador `[data-…]` lo encuentra exactamente. La etiqueta de su área no tiene, está dirigida por `closest('sf-button-icon')`. Un atribús que sólo se haya quitado del botón interno volverá al dibujo siguiente; quítelo con el método `removeHostDataAttribute`.

```js
const inner = menu.querySelector('[data-search-toggle]'); // botón dentro
const tag = inner.closest('sf-button-icon');              // el propio etiqueta
tag.dataAttributes.searchToggle;                          // valor del atributo
```

`focus()` y `blur()` se transmiten al botón dentro.

## Véase también

- [Botones](/es/smart/actions/buttons/) — botón con etiqueta.
- [Botón de cierre](/es/smart/actions/close/) Una cruz que cierra una ventana, un panel o un mensaje.
- [Botones con icono en las clases](/es/components/actions/icon-buttons/) — la misma botón en marcado estático.
- Recetas: [Estructura del panel de administración](/es/recipes/navigate/admin-frame/), [Ficha de registro](/es/recipes/edit/record-card/), [Copiar un valor](/es/recipes/notify/copy/), [Lista de notificaciones](/es/recipes/notify/notifications/), [Eliminar un elemento](/es/recipes/remove/delete/), [Cabecera del sitio](/es/recipes/navigate/site-header/)
