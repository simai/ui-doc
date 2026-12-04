---
title: "Selección mediante tarjetas"
description: "Permite elegir una o varias tarjetas. Cada opción incluye un título, una descripción y un icono."
---

# Selección mediante tarjetas

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Este campo permite elegir una o varias tarjetas. Cada tarjeta incluye un nombre y una explicación y puede añadir un precio por periodo, una imagen o una etiqueta breve. Úsalo para un conjunto pequeño de opciones que conviene explicar, como métodos de entrega o pago, planes, módulos o plantillas de sitio. Todas las opciones están a la vista y en móviles se disponen en columna.

Si hay muchas opciones o no necesitan explicación, utiliza [Botones de opción](/es/smart/forms/radio/), [Casillas](/es/smart/forms/checkbox/) o una [lista desplegable](/es/smart/navigation/dropdown/).

## Ejemplo

:::example {id="smart-components/input-choice/overview" label="Entrega" preview=sandbox}
:::

## Marcado

Opciones de suministro a través de `items` como una propiedad, un bloque `<script type="application/json" data-sf-settings>` JSON dentro de la etiqueta, o un atributo JSON.

```html
<sf-input-choice layout="list" label="Entrega" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Mensajero", "caption": "Lo traeremos en un intervalo conveniente.", "price": "350 ₽", "term": "2–3 Programa"},
    {"value": "pickup", "label": "Lugar de extradición", "caption": "Más 2 000 puntos por país", "price": "150 ₽", "term": "1–2 Programa", "badge": "Bien."}
  ]}</script>
</sf-input-choice>
```

Campos de opciones:

| Campo | | Valor |
| :--- | :--- | :--- |
| `value` | obligatoriamente | Valor enviado con el formulario. Las opciones con valores que faltan o duplicados se omiten. |
| `label` | | Título en la tarjeta. También puede utilizar `title`. Si falta el título, se muestra el valor. |
| `caption` | | Descripción debajo del título. |
| `price` | | Precio, mostrado en una columna que sigue en la fila de título en la disposición de la fila o debajo de un divisor en la parte inferior de una ficha. |
| `term` | | Tiempo de entrega o período de facturación por debajo del precio, como “2-3 días” o “por mes”. |
| `image` | | URL de imagen para el diseño `picture`. |
| `icon` | | Icono antes del título. |
| `badge` | | Placa corta junto al título, como “Mejor valor” o “Nuevo”. |
| `disabled` | | Evita la selección de esta tarjeta. |

`label` muestra la etiqueta sobre las tarjetas y proporciona el nombre del grupo. `hint` añade una línea de texto debajo.

## Variantes

### Disposición

`layout` • por defecto `tile` • [guía](#atributos)

Elige la disposición según los datos que se van a comparar. Se puede pulsar en cualquier parte de la tarjeta. Su indicador de selección es un botón de radio nativo o casilla de verificación en la fila de título.

**Filas** (`list`): utiliza esta disposición para métodos de entrega y de pago. Las opciones comparten un marco y están separadas por una línea. El indicador de selección aparece al principio y el precio y el periodo forman una columna al final. `columns` no se aplica a esta variante.

:::example {id="smart-components/input-choice/layout-list" label="Filas para elegir un método de pago" preview=sandbox}
:::

**Tarjetas** (`tile`): utiliza esta disposición para planes y módulos. El indicador se encuentra en la esquina superior derecha. El título, la descripción y el precio se alinean a la izquierda, y el precio aparece por debajo de un divisor en la parte inferior.

:::example {id="smart-components/input-choice/layout-tile" label="Tarjetas para elegir un plan" preview=sandbox}
:::

**Tarjetas con imagen** (`picture`) se adaptan a las plantillas y a los temas. La imagen llena el ancho de la tarjeta, con el título inferior y el indicador al final de la fila de subtítulos. Cuando el campo es más estrecho que 30rem, como en un teléfono, cada ficha se convierte en una fila con una imagen principal.

:::example {id="smart-components/input-choice/layout-picture" label="Tarjetas con imágenes para plantillas de sitios" preview=sandbox}
:::

### Selección única o múltiple

`multiple` • desactivado por defecto • [guía](#atributos)

Sin `multiple`, las tarjetas actúan como botones de radio y permiten una selección. Con `multiple`, cada una tiene una casilla de verificación y se permiten múltiples selecciones. Una tarjeta seleccionada combina un indicador lleno con un borde de color primario y un fondo claro, por lo que la selección no depende del color solo.

:::example {id="smart-components/input-choice/multiple" label="Selección múltiple de módulos" preview=sandbox}
:::

### Icono del título

Campo de opción `icon` • [Referencia](#atributos)

Un icono ayuda a los usuarios a reconocer opciones como un tipo de sitio, sección o método de inicio de sesión cuando no hay precio o imagen. Utilice iconos en cada opción en un campo u omitirlos.

:::example {id="smart-components/input-choice/icons" label="Iconos para tipos de sitio" preview=sandbox}
:::

### Cuadrícula

`columns` • por defecto `auto` • [guía](#atributos)

`auto` llena el ancho disponible con tarjetas de al menos `--sf-choice-min-inline-size` (15rem) de ancho. Un número de `1` a `4` tapa el recuento de columnas. La cuadrícula utiliza menos columnas si una tarjeta de otro modo caería por debajo del ancho mínimo. Las tarjetas se apilan automáticamente en los teléfonos.

:::example {id="smart-components/input-choice/columns" label="Cuadrículas auto, 2 y 1" preview=sandbox}
:::

## Estados

### Error y estados desactivados

`invalid`, `error-message`, `disabled` · [Referencia](#atributos)

`invalid` es la solución de página que el campo está lleno de error: las tarjetas no seleccionadas tienen un marco de color de error, y debajo de ellas hay `hint` en lugar de `error-message`. `disabled` apaga todas las tarjetas: no se pueden seleccionar y el valor no sale del formulario. `disabled` en la opción sólo apaga su tarjeta

:::example {id="smart-components/input-choice/states" label="Error y campo inaccesible" preview=sandbox}
:::

## Comportamiento

### Valor en el formulario

`name`, `value`, `required` · [Referencia](#atributos)

`value` es el valor seleccionado. Con `multiple`, los valores se separan por comas y siguen el orden de las opciones: `local,s3`. El atributo `value` determina el valor que se recupera al restablecer el formulario. Se envía un campo `name` con el valor seleccionado o, con `multiple`, un campo por valor. Si no se seleccionó nada, se omite el campo. Con `required`, en ese caso se bloquea el envío.

En código, `value` acepta una cadena o lista, por ejemplo `field.value = ['local', 's3']`. Lea los valores seleccionados como una lista de `selected`.

Intente enviar el ejemplo sin seleccionar un tipo. A continuación, seleccione uno y envíe de nuevo. El registro muestra los valores del formulario.

:::example {id="smart-components/input-choice/form" label="Dos campos" preview=sandbox log_console=true log_open=false}
:::

### Eventos

Al elegir una opción o desmarcar una casilla se emite `input` y, a continuación, `change`, una vez por pulsación. `detail` incluye el nuevo valor en `value`, la lista de valores en `values`, la opción pulsada en `item` y su estado de selección resultante en `checked`. Asignar `value` desde el código, restablecer el formulario o restaurar sus valores no emite estos eventos.

:::example {id="smart-components/input-choice/events" label="Eventos" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Accesibilidad

- El componente utiliza botones de opción y casillas nativos, con la navegación por teclado habitual del navegador.
- Selección única: `Tab` enfoca la carta seleccionada, o la primera si ninguna es seleccionada. Las teclas de flecha se mueven y seleccionan una carta adyacente, envolviendo de la última a la primera.
- Varias opciones: `Tab` pasa por cada tarjeta, `Barra espaciadora` enchufa y apaga.
- El `label` o `aria-label` del elemento nombra el grupo, y la pista o error lo describe. Cada tarjeta utiliza su propio título como su nombre y su descripción como su descripción accesible.
- El enfoque del teclado dibuja un anillo alrededor de la tarjeta. Al hacer clic no se muestra el anillo.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `searchable` | sí/no | ninguno | — | `appearance="list"`: campo de búsqueda sobre opciones. Sin proveedor, busca entre las opciones disponibles por nombre y descripción, sin tener en cuenta el registro y la diacrística; con el proveedor, el proveedor, el usuario, le pregunta con la solicitud. Los campos de búsqueda de `input` y `change` permanecen en el interior. Con la búsqueda o el proveedor, las opciones seleccionadas para abrir la lista son las primeras; lo que se selecciona en la lista abierta no cambia nada. |
| `option-look` | cadena | vacío | `badge`, `dot` | Presentación del color de una opción. `badge` muestra el nombre como una insignia tonal y `dot` muestra un punto de color antes del nombre. Si se omite, se conserva el comportamiento de la clave anterior (`scheme` para la insignia y `swatch` para el punto). En los demás casos se utiliza la insignia en todas las plantillas: listas desplegables, botones, casillas, vistas y celdas. |
| `control-position` | cadena | `start` | `start`, `end` | Posición de la casilla de verificación de la fila o botón de radio con `appearance="list"`. `start` lo coloca antes del nombre por defecto. `end` lo coloca en el extremo lejano de una fila de ancho completo, como en un panel de filtro de un solo campo. La entrada todavía viene primero en orden de documento. |
| `panel` | sí/no | ninguno | — | Utilice `appearance="list"` dentro de un panel desplegable, como un filtro de campo. La búsqueda se convierte en la cabecera del panel, como en una lista abierta `sf-dropdown`. Se extiende por el ancho de la lista con una línea inferior y un relleno de panel por encima y por debajo (48 alto, 44 en los teléfonos). Su icono se alinea con imágenes de fila, o el final de filas sin imágenes, y el texto de búsqueda se alinea con nombres. Las filas utilizan relleno de panel y una fila entre la imagen y el nombre. Durante una búsqueda de selección múltiple, la primera fila, “Seleccionar coincidencias (N),” selecciona todos los elementos no seleccionados. |
| `multiple` | sí/no | ninguno | — | Varias opciones: las cartas son casillas de verificación en un grupo. Sin ella se elige una opción, las tarjetas son un grupo de radio. |
| `appearance` | cadena | `cards` | `cards`, `list` | `cards` presenta las opciones en tarjetas con la disposición `tile`, `list` o `picture` (C28). `list` (C165 (1)) muestra un grupo de casillas o interruptores. Usa la etiqueta como encabezado (texto `1` de peso medio) con los indicadores «*» y «?» y la ayuda debajo. Cada opción se representa con la misma fila CSS que sf-checkbox y sf-radio (40 en tamaño `1` o 60 con descripción). Solo el control y su texto responden al clic. El mensaje de error aparece con su icono debajo de la última fila. Se omiten el icono, la insignia, el precio, el periodo y la imagen de la opción. La gestión del valor, el formulario, el teclado y los eventos es la misma. |
| `layout` | cadena | `tile` | `tile`, `list`, `picture` | Disposición de las tarjetas (C28). tile crea una cuadrícula con el control al final del título. El título, la descripción y el precio quedan alineados a la izquierda. El precio aparece al pie tras un separador, por ejemplo para planes o módulos. list agrupa las filas en un marco con divisores. El control aparece al principio y el precio y el periodo, en columna al final del título. Úsalo para entregas o pagos. columns no se aplica a list. picture muestra una imagen hasta los bordes de la tarjeta, la etiqueta debajo y el control al final del título. Con una anchura de campo inferior a 30rem, cada tarjeta pasa a ser una fila con la imagen al principio. |
| `flow` | cadena | `auto` | `auto`, `row`, `column` | Disposición de las filas `list` (C165 (3)). Solo se utiliza con `list`; `layout` se reserva para las tarjetas. `auto` muestra en una fila hasta tres opciones breves con nombres de 20 caracteres o menos y sin descripción. En los demás casos se muestran en columna. `row` coloca las opciones una al lado de otra, con una separación de `--sf-space-1` y salto de línea cuando no caben. Por debajo de 24rem (nivel de contenedor g2), las coloca en columna. Así se adapta al teléfono y sigue aprovechando una media columna del formulario. `column` las apila siempre. |
| `columns` | cadena | `auto` | `auto`, `1`, `2`, `3`, `4` | La cuadrícula de azulejo e imagen: auto llena el ancho con cartas no más estrechas que -- sf-choice-min-inline-size (15rem); un número es la mayoría de las columnas, menos donde una tarjeta sería más estrecha que eso, por lo que un teléfono las apila. Una lista es una columna. |
| `label` | cadena | vacío | — | Firma el campo sobre las tarjetas; es el nombre del grupo. Sin él, el nombre sale de `aria-label`. |
| `hint` | cadena | vacío | — | La línea debajo de las cartas; describe el grupo. |
| `help` | cadena | vacío | — | Añade un signo de interrogación (`sf-help-mark`, C133) tras la etiqueta (C153 (8), C165 (1)). Usa el tamaño `1/3` y un espacio de `--sf-space-1/4` para conservar la altura de la línea. El nombre accesible indica el tema («Más información: etiqueta», clave `help` del diccionario de ejecución). Si se omite la ayuda, el signo desaparece. |
| `name` | cadena | vacío | — | Nombre del campo de formulario: El formulario se separa del valor seleccionado, a `multiple` ° por campo por valor. |
| `required` | sí/no | ninguno | — | La forma no se envía mientras no se haya seleccionado nada (valor faltante). |
| `disabled` | sí/no | ninguno | — | Ninguna tarjeta puede elegirse o ser un truco, el valor no se reduce a un formulario; también funciona el `fieldset` apagado. `disabled` en la opción solo apaga su tarjeta. |
| `invalid` | sí/no | ninguno | — | La página dice que el campo está lleno de error: las tarjetas no seleccionadas tienen un marco de color de error, debajo de ellos `error-message`. |
| `error-message` | cadena | vacío | — | Se muestra en lugar de la sugerencia mientras el campo tenga error. |
| `value` | cadena | vacío | — | Valor seleccionado. Con `multiple` se obtiene una cadena de valores separados por comas en el orden de las opciones, o una cadena vacía si no hay selección. El atributo `value` determina el valor de restablecimiento del formulario. Asignar una cadena o lista desde el código no emite eventos. `selected` obtiene los valores como lista. |
| `aria-label` | cadena | vacío | — | — |
| `items` | lista | `[]` | por ejemplo `[{"value":"courier","label":"Mensajero","caption":"Lo traeremos en un intervalo conveniente.","price":"350 ₽","term":"2–3 Programa"},{"value":"pickup","label":"Lugar de extradición","caption":"Más 2 000 puntos por país","price":"150 ₽","term":"1–2 Programa","badge":"Bien."}]` | Opciones, [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]. Cada tarjeta incluye un nombre (label o title; la clave anterior text de sf-dropdown se admite hasta el 2027-01-01 y se indica en SF.deprecations), una descripción opcional bajo el nombre (caption), un icono en la línea de título y una insignia breve (sf-badge). En list, el precio y el periodo aparecen en columna al final del título. En tile y picture están debajo de un separador. En picture, la imagen llega a los bordes por encima de la etiqueta. Proporciona las opciones como propiedad, isla JSON o atributo JSON. Se omiten las entradas sin value o con un value duplicado. Las tres presentaciones gráficas están disponibles en cualquier variante: avatar admite una URL o {image, text} y aparece antes del nombre (sf-avatar en la fila); icon añade un icono antes del nombre; color admite un esquema de insignia, un tono de la paleta o un hexadecimal y se representa según option-look. Los nombres anteriores swatch (punto) y scheme (insignia) se admiten hasta el 2027-01-01. |
| `provider` | objeto | `null` | — | `appearance="list"`: Las opciones provienen de la aplicación de porciones: función asincrónica `(query, {cursor, limit, signal})` que corresponde a `{items, nextCursor?}` como proveedor de `sf-input-lookup`. La primera porción se pide cuando se ha seleccionado la función, de nuevo con 200 ms de búsqueda después de la última tecla, y con `nextCursor` cuando la lista se ha movido hasta el final; }Enseñar que todavía es la última línea para el teclado. Un error o una promesa desviada de la línea de error con " Volver a escribir." La anterior llamada se interrumpe con `signal` y la respuesta a una llamada más antigua se descarta. Las opciones disponibles (`items`) son las primeras, por lo que la opción seleccionada, que aún no ha llegado, conserva su línea. Sólo la propiedad. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | El hombre ha elegido la opción o, con `multiple`, ha quitado la casilla. Llega a `change` con los mismos datos; los eventos de los campos internos no salen. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | El hombre ha cambiado el valor de un evento por pulsación: en `detail.value` es un nuevo valor, `detail.values` es el valor seleccionado, `detail.item` es la opción pulsada, `detail.checked` es el valor seleccionado ahora. El registro del código, la descarga y la restauración de la forma de evento no son suficientes. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-choice>`, contrato `smart.input-choice` versión `1.12.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un grupo de interruptores; se necesita una firma o `aria-label`; desde el teclado: una opción: `Tab` indica la tarjeta seleccionada (o la primera), las flechas pasan a la tarjeta de al lado y la eligen, desde el final de la tarjeta hasta el principio; varias opciones: `Tab` pasa por cada tarjeta, `Barra espaciadora` la incluye y la apaga. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## Véase también

- [Botones de opción](/es/smart/forms/radio/): elegir una alternativa de una lista breve sin descripciones.
- [Casilla](/es/smart/forms/checkbox/): un ajuste de sí o no.
- Recetas: [Selección mediante tarjetas](/es/recipes/find/choice-cards/), [Finalización de la compra](/es/recipes/edit/checkout/)
