---
title: "Campo de texto multilínea"
description: "Recoge comentarios, descripciones o reseñas en varias líneas. Incluye etiqueta, ayuda y mensaje de error."
---

# Campo de texto multilínea

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

El campo multilínea recibe texto libre, como un comentario, la descripción de una tarea, una reseña o un mensaje. Su etiqueta, ayuda y mensaje de error funcionan igual que en un [campo de texto](/es/smart/forms/inputs/).

Para marcado estático sin JavaScript, consulta [Campo multilínea con clases CSS](/es/components/forms/textarea/).

## Ejemplo

Llene el mensaje y haga clic en «Enviar». Un descriptivo demasiado corto mostrará un error; complete el texto y salga del campo — el error desaparecerá. El registro con ejemplo muestra eventos y valores enviados.

:::example {id="smart-components/textarea/overview" label="Llamado" preview=sandbox log_console=true log_open=false}
:::

A los polos les son necesarios la etiqueta y el nombre para el formulario:

```html
<sf-input-textarea label="¿Qué pasó?" name="details" rows="4"></sf-input-textarea>
```

## Cuándo usarlo

- **Texto libre más largo de una línea**, como comentario, descripción, revisión o carta de presentación.
- ** Un compositor de mensajes** que crece con el texto. Utilice la apariencia `flush` dentro de un contenedor personalizado. Vea [Compositor de mensajes](#fila-de-entrada-de-mensaje).

## Cuándo evitarlo

- ** Un valor de una sola línea**, como un nombre, dirección de correo electrónico o asunto. Use un [campo de texto](/es/smart/forms/inputs/).
- **Texto con encabezados, listas y enlaces.**Utilice [Rich text](/es/smart/forms/rich-text/).

## Tareas habituales

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` coloca después de la etiqueta el signo «?» con una explicación que no debe mostrarse a todos: se abre al hacer clic, y la etiqueta no se eleva respecto al signo. El signo se llama según la etiqueta: «Más detalles: Comentario al courier». `hint` — línea de ayuda debajo del campo, siempre visible.

:::example {id="smart-components/textarea/help" label="Signo de interrogación junto a la etiqueta"}
:::

### Longitud del texto

`maxlength`, `counter`, `minlength` · [Referencia](#atributos)

Al `maxlength` junto al campo aparece un contador de caracteres cuando el texto alcanza el 80 % del límite. Por encima del límite, el contador y el borde adoptan el color de error, y la forma no se envía, pero el texto no se recorta: la persona decide por sí misma qué eliminar. `counter` muestra el contador siempre. Más corto `minlength` la forma tampoco se enviará. Indique el límite en la sugerencia como en [ejemplo](#ejemplo): la persona debe conocerlo antes del error.

:::example {id="smart-components/textarea/counter" label="Contador de caracteres"}
:::

### Altura según el texto

`auto-grow`, `min-rows`, `max-rows` • por defecto de `3` a `10` filas • [guía](#atributos)

El campo crece junto con el texto: de tres líneas hasta diez, después se desplaza dentro, y al eliminar el texto se reduce. Otros límites definen `min-rows` y `max-rows`. Escriba varias líneas en el primer campo.

:::example {id="smart-components/textarea/auto-grow" label="Altura según el texto" preview=inline}
:::

Una línea tiene la altura del campo de texto y del botón de igual tamaño. `Enter` realiza el salto de línea: el envío por `Enter` implica el comportamiento de la ventana del chat, no del campo.

### Código y texto auxiliar

`spell-check`, `wrap` · [Referencia](#atributos)

Para el código, las direcciones y los archivos de soporte, desactiva la comprobación ortográfica: `spell-check="false"`. `wrap="hard"` envía también los salto de línea que el campo dibujó según su anchura.

:::example {id="smart-components/textarea/code" label="Archivo de soporte sin revisión ortográfica"}
:::

### Fila de entrada de mensaje

`appearance="flush"` · [Referencia](#atributos)

El campo sin su borde se integra en un bloque conjunto con el botón de envío: el borde, el fondo y el resaltado al foco se dibujan en el bloque, mientras que el campo ocupa toda su anchura y se expande según el texto.

:::example {id="smart-components/textarea/flush" label="Fila de mensaje"}
:::

El bloque del ejemplo utiliza marcado de la página. Un contenedor permite que el campo ocupe el ancho disponible y deja el botón al lado. El bloque muestra el foco cuando uno de sus controles lo recibe. El campo no dibuja un anillo adicional. Nombra el campo mediante `label` o `aria-label`, como en el ejemplo.

### Valor heredado

`inherited-value`, `inherited-text`, `reset-label` · [Referencia](#atributos)

El texto heredado se aplica mientras el campo no tiene su propio: etiqueta de configuración del sitio, texto del apartado padre. Se muestra en un campo vacío mediante el color de la sugerencia con la etiqueta «heredado», pero no se retira de la forma. Escribe tu etiqueta y haz clic en el botón de restablecimiento — el campo volverá al heredado.

:::example {id="smart-components/textarea/inherited" label="Etiqueta" preview=sandbox log_console=true log_open=false}
:::

## Aspecto visual

### Apariencia

`appearance` • por defecto `bordered` • [guía](#atributos)

El campo con borde es la opción predeterminada. Reserva el fondo de relleno para la búsqueda y los filtros sobre tablas. Consulta [Formularios: fondos y agrupación](/es/guide/colour/forms/#qué-apariencia-de-campo-elegir) para elegir la variante adecuada.

:::example {id="smart-components/textarea/appearance" label="Tipos de apariencia" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `bordered` | Cualquier forma, en cualquier lugar — apariencia predeterminada |
| `filled` | Solo la búsqueda y los filtros encima de la tabla o la lista, en el lugar blanco; con marco en una forma no se mezclan. |
| `flush` | Campo dentro de su bloque, por ejemplo [filas de entrada de mensaje](#fila-de-entrada-de-mensaje) |

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño debe ser el mismo que el de los demás campos del formulario: los márgenes y el texto del campo coinciden con el del campo de texto de igual tamaño.

:::example {id="smart-components/textarea/sizes" label="Tamaños" preview=inline}
:::

### Altura

`rows` • por defecto `3` • [guía](#atributos)

`rows` sin `auto-grow` fija la altura: dos líneas para texto breve, seis para una explicación. El texto que no cabe se desplaza dentro del campo. `resize` añade un tirador para cambiar la altura, salvo en pantallas táctiles.

:::example {id="smart-components/textarea/rows" label="Dos y seis filas" preview=inline}
:::

## Estados

### Deshabilitado

`disabled` · [Referencia](#atributos)

El campo no accesible no puede modificarse y no se retira de la forma.

:::example {id="smart-components/textarea/state-disabled" label="Campo deshabilitado"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

El texto solo para lectura puede resaltarse y copiarse, y se retira de la forma.

:::example {id="smart-components/textarea/state-readonly" label="Solo lectura"}
:::

### Error

`invalid`, `error-message` · [Referencia](#atributos)

El error indica que se debe corregir el texto: el mensaje aparece en el lugar de la sugerencia y se asocia con el campo. La página coloca y quita el error, como en [ejemplo](#ejemplo).

:::example {id="smart-components/textarea/state-error" label="Campo con error"}
:::

## Uso desde JavaScript

### Valor y eventos

`value` · [Referencia](#eventos)

Dentro de `<sf-input-textarea>` se encuentra un `<textarea>` con el `name` transmitido, por lo que el texto llega a `FormData` y a la envío del formulario, mientras el navegador verifica `required` y la longitud antes de enviar. La propiedad `value` del elemento lee y establece el texto actual.

| Evento | Cuándo se emite |
| :--- | :--- |
| `input` | cada vez que cambia el texto |
| `change` | texto aceptado: la persona se fue del campo modificado |
| `sf-field-reset` | La persona pulsó reiniciar el texto heredado. |

`input` y `change` son eventos nativos del campo y se propagan a través de `<sf-input-textarea>`. No contienen `detail`. Lee el texto de `event.target.value`. Puedes ver los eventos en el registro bajo el [ejemplo](#ejemplo).

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

`focus()` en el propio `<sf-input-textarea>` transfiere el foco al campo — no es necesario buscar el interior `<textarea>`.

## Accesibilidad

- Asigne una etiqueta visible en `label`: está vinculada al campo y le proporciona un nombre. Un solo `placeholder` de nombre no basta; sin etiqueta visible, especifique `aria-label`.
- La sugerencia y el mensaje de error están asociados al campo a través de `aria-describedby`; cuando `invalid` el campo obtiene `aria-invalid` y `aria-errormessage`.
- Tab se detiene en el campo mediante `Tab`. `Enter` inserta un salto de línea sin enviar el formulario.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Nivel de tamaño del campo, como en sf-input (1/3, 1/2, 1, 2, 3): tamaño de fuente, márgenes laterales e altura de una línea, como en sf-input del mismo tamaño. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `appearance` | cadena | `bordered` | `bordered`, `filled`, `flush` | Apariencia del campo: bloque con marco y relleno o `flush` — sin su propio bloque, dentro de un elemento compuesto que dibuja el bloque y el foco. |
| `label` | cadena | vacío | — | Etiqueta visible sobre el campo; también se denomina nombre del campo. Sin ella, siga `aria-label`. |
| `required` | sí/no | ninguno | — | El campo debe estar lleno: en la etiqueta, marca de obligatoriedad, en el campo — limitación `required`. |
| `placeholder` | cadena | vacío | — | Ejemplo de texto en el campo vacío con color suave; desaparece con el primer carácter y no sirve como etiqueta. |
| `autocomplete` | cadena | vacío | — | Sugerencia de autocompletado para el navegador, como `autocomplete` (email, tel, current-password, off). Vacío — no se escribe. |
| `inputmode` | cadena | vacío | Vacio, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | ¿Qué teclado abrirá el teléfono según `inputmode` del navegador (numérico, decimal, tel, email, url, search). Vacio — teclado del tipo de campo. |
| `minlength` | número | — | — | Número mínimo de caracteres de texto, como `minlength` del navegador; un texto más corto es incorrecto. No especificado — sin límite. |
| `maxlength` | número | — | — | ¿Cuántos caracteres puede tener como máximo el texto? El contador se muestra cuando se alcanza el 80 % del límite; por encima del límite, el contador y el borde adoptan el color de error, el campo se vuelve incorrecto (demasiado largo) y la forma no se envía. El texto nunca se recorta, como lo haría un maxlength del sistema. No especificado: ni límite, ni contador. |
| `counter` | sí/no | ninguno | — | Con maxlength: el contador se muestra siempre, no solo cuando se alcanza el 80 % del límite. |
| `spell-check` | sí/no | sí | — | Verifica el ortografía el navegador, como `spellcheck`. Por defecto, sí; para códigos e identificadores, desactívelo. |
| `wrap` | cadena | `soft` | `soft`, `hard` | ¿Cómo se envía el texto: `soft` — tal como está escrito; `hard` — además con salto de línea, que el campo dibuja según su ancho, como `wrap` del navegador. |
| `text` | cadena | `plain` | `plain`, `code` | ¿Qué texto en el campo. plain — palabras. code — fragmento de código o configuración (script de contador, robots.txt, JSON): fuente monoespaciada del sistema, sin comprobación ortográfica ni sustitución automática, líneas tal como se escribieron — sin salto de línea, el campo se desplaza horizontalmente. No es un editor de código: sin resaltado ni sugerencias. |
| `hint` | cadena | vacío | — | Línea de sugerencia debajo del campo; en caso de error, allí se muestra el mensaje de error. |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `name` | cadena | vacío | — | Nombre por el cual el valor sale de la forma, como `name` del navegador. |
| `rows` | número | `3` | — | Número de líneas que muestra un campo con altura fija. El texto adicional se desplaza dentro del campo. Sin auto-grow define la altura. Con auto-grow define el mínimo de líneas si se omite min-rows. |
| `auto-grow` | sí/no | sí | — | El campo se adapta al texto entre min-rows y max-rows y se desplaza dentro después de max-rows (el campo de formulario crece de 3 a 10 filas). Está habilitado si no se especifica auto-grow="false", no se especifican rows sin auto-grow (altura fija) y el campo no está enlazado (en ese caso, el tamaño se define por el componente compuesto: el campo crece solo con auto-grow, desde 1 fila y sin límite, si min-rows y max-rows no indican lo contrario). CSS field-sizing allí donde esté presente, en caso contrario, el script. |
| `min-rows` | número | `3` | — | Número mínimo de filas del campo creciente: no especificado — rows, si están definidos, en caso contrario 3 (para un campo adyacente — 1). Una fila — altura del campo de entrada del mismo tamaño. |
| `max-rows` | número | `10` | — | ¿Cuántas filas máximo muestra el campo creciente antes de comenzar a desplazarse internamente: no especificado — 10 (el campo no tiene límite en el eje vertical); si el valor es menor que min-rows, se convierte en min-rows. |
| `resize` | sí/no | ninguno | — | Dibuja el cursor del navegador para modificar la altura del campo de altura fija (rows o auto-grow="false"). Por defecto está desactivado; nunca se dibuja en pantallas táctiles, y no se muestra en campos que crecen. |
| `disabled` | sí/no | ninguno | — | El campo no acepta entrada ni foco y no abandona la forma; parece no accesible. |
| `readonly` | sí/no | ninguno | — | El valor se puede leer, resaltar y copiar, pero no modificar; se pierde al salir del formulario. En lugar de borde del campo, se muestra una línea de área. |
| `invalid` | sí/no | ninguno | — | Marca el valor como incorrecto: marco de error, `aria-invalid` en el campo y `error-message` debajo de él. |
| `error-message` | cadena | vacío | — | Mensaje que sustituye a la ayuda bajo el campo mientras el valor no sea válido. Utiliza el color de error y se anuncia a las tecnologías de asistencia como error del campo. |
| `mask` | sí/no | ninguno | — | Habilita la máscara de entrada: el conjunto se mantiene `mask-pattern` (o `mask-options`), los símbolos fijos dibujan la máscara. |
| `mask-pattern` | cadena | vacío | — | Máscara que se utiliza con `mask` activado. `0` representa un dígito, `a` una letra, `*` cualquier carácter, `{...}` una parte fija que permanece en el valor y `[ ]` un sufijo opcional. `\` permite escapar el carácter siguiente. Los demás caracteres solo se muestran visualmente. Ejemplo: `+{7} (000) 000-00-00`. |
| `mask-options` | cadena | vacío | — | Configuración completa de la máscara en JSON — para lo que no se puede expresar `mask-pattern`; lo más importante es `mask-pattern`. JSON incorrecto no se considera. |
| `value` | cadena | vacío | — | Texto actual. Si la página lo escribe, elel controla el campo; la propiedad `value` lee lo ingresado. |
| `aria-label` | cadena | vacío | — | Nombre del campo para el lector de pantalla cuando no hay etiqueta visible; se asigna al propio campo. La etiqueta visible es más importante. |
| `aria-labelledby` | cadena | vacío | — | `id` elementos que se llaman campo; se colocan sobre el propio campo. |
| `inherited-value` | cadena | vacío | — | El valor al que devuelve el campo mientras no tiene el suyo propio. Se muestra como heredado — con el color de la sugerencia y con la etiqueta «heredado» debajo del campo, nunca como valor: el valor del campo permanece vacío. Cuando el campo adquiere su propio valor, el botón de reset devuelve aquí. |
| `inherited-text` | cadena | vacío | — | Las palabras de la etiqueta, que son visibles mientras se aplica el valor heredado. Si no se especifica — en el idioma de la página ("heredado", "inherited"). |
| `reset-label` | cadena | vacío | — | Nombre accesible del botón que restaura el campo al valor heredado. Si no se especifica — en el idioma de la página ("Restablecer al heredado", "Reset to inherited"). |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `setState(nextState: object)` | sí/no | Aplica disabled, error o invalid, errorMessage y value al textarea interno y vuelve a sincronizar la semántica del campo; la asignación de value envía el input. Devuelve false si el textarea no está renderizado. |
| `resetToInherited()` | sí/no | Devuelve el campo al valor heredado, como un botón de reset: envía el `sf-field-reset` revesable, limpia su valor y coloca el foco en el campo. Devuelve `false` si no hay nada que resetear, el campo no está accesible o es solo de lectura, o si el evento fue cancelado. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | Se ha confirmado el valor al salir del campo. |
| `input` | `null` | El valor cambia conforme se introduce texto. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | La persona pulsó «resetear a heredable». Este evento es común para todos los campos: la forma los detecta inmediatamente y los distingue según `detail.tag`. Llega hasta la limpieza; `preventDefault()` conserva el valor. De lo contrario, el campo se limpia, envía un `change` normal, vuelve a mostrar el valor heredable y obtiene el foco. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-textarea>`, contrato `smart.input-textarea` versión `1.14.0` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se comporta como un campo de texto; se necesita una etiqueta o `aria-label`; desde teclado: `Tab`; edición habitual de texto multilínea. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-textarea` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-textarea` |

## Véase también

- [Campo de texto](/es/smart/forms/inputs/): un valor breve en una sola línea.
- [Texto con formato](/es/smart/forms/rich-text/): texto con encabezados, listas y enlaces.
- [Campo multilínea en clases](/es/components/forms/textarea/) — el mismo campo en marcado estático.
- Recetas: [Formulario de configuración](/es/recipes/edit/settings-form/)
