---
title: "Selector con búsqueda"
description: "Busca personas u objetos por nombre entre los resultados que devuelve el sitio. Los elementos seleccionados aparecen como etiquetas."
---

# Selector con búsqueda

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

Este selector permite buscar personas u objetos por su nombre. Al escribir, aparecen resultados con un avatar, un nombre y una descripción. Se pueden elegir uno o varios y la selección aparece en etiquetas que se pueden quitar por separado. La búsqueda se realiza en el sitio, por lo que la lista de resultados no depende del tamaño del catálogo.

## Ejemplo

Prueba a añadir miembros al grupo: escribe una letra, elige una persona y quita su etiqueta. Puedes seleccionar hasta tres personas. Debajo del ejemplo, el registro muestra los eventos emitidos.

:::example {id="smart-components/lookup/overview" label="Participantes" preview=sandbox log_console=true log_open=false}
:::

A los polos les son necesarios la etiqueta y el nombre para el formulario; las opciones las proporciona el sitio:

```html
<sf-input-lookup label="Participantes" name="members" multiple></sf-input-lookup>
```

## Cuándo usarlo

- **Elegir en un catálogo amplio de personas u objetos**: participantes, responsables, clientes o productos que resulta más rápido buscar por nombre que localizar en una lista.
- **Opciones del lado del servidor.** El sitio maneja cada solicitud de búsqueda cuando la página no tiene toda la lista.

## Cuándo evitarlo

- **Hasta siete opciones conocidas**: pueden mostrarse sin búsqueda con [botones de opción](/es/smart/forms/radio/) o una [lista desplegable](/es/smart/navigation/dropdown/).
- **Texto en forma libre.** Use un [campo de texto](/es/smart/forms/inputs/) cuando los usuarios ingresen sus propios valores.
- ** Opciones independientes.** Utilice una [caja de verificación](/es/smart/forms/checkbox/).

## Tareas habituales

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` coloca después de la etiqueta el signo «?» con una explicación que no debe mostrarse a todos: se abre al hacer clic, y la etiqueta no se eleva por encima del signo. El signo se llama según la etiqueta: «Más detalles: Observadores». `hint` — línea de ayuda debajo del campo, siempre visible.

:::example {id="smart-components/lookup/help" label="Signo de interrogación junto a la etiqueta"}
:::

### Un valor o varios

`multiple`, `max-items` · [Referencia](#atributos)

Si omites `multiple`, la elección se convierte inmediatamente en el valor del campo y se cierra la lista. El campo muestra el nombre seleccionado y un botón para borrar. Elige una persona responsable en el ejemplo.

:::example {id="smart-components/lookup/single" label="Responsable"}
:::

Al `multiple` el seleccionado se muestra en forma de etiquetas en orden de selección, y la lista permanece abierta tras la selección, como en [ejemplo](#ejemplo). `max-items` limita el número de elementos seleccionados: la selección por encima del límite se rechaza, y debajo de la lista aparece la línea «No más de 3».

### Búsqueda desde el lado del sitio

`provider`, `min-length`, `max-results`, `exclude` • por defecto `min-length="2"` • [guía](#atributos)

La página atiende la búsqueda mediante `provider`. En el ejemplo, la respuesta se demora para simular un servidor. Escribe «an» para obtener más de cinco personas y ver «Mostrar más», «zz» para no obtener resultados, «error» para ver un fallo con el botón «Reintentar» o «sin red» para simular que la búsqueda no está disponible. El usuario no puede invitarse a sí mismo: `exclude` excluye a Ana Pérez de los resultados.

:::example {id="smart-components/lookup/provider" label="Búsqueda en el sitio web" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} o {status: 'unavailable'}
};
```

| Respuesta `provider` | Lo que ve la persona |
| :--- | :--- |
| `{items}` | filas encontradas; lista vacía — «No se encontraron resultados» |
| `{items, nextCursor}` | Filas y «Mostrar más»: el siguiente llamado obtendrá `cursor` |
| `{status: 'unavailable'}` | Fila neutra «Búsqueda no disponible» |
| error | Fila de error y botón «Repetir» |

- Mientras se hayan ingresado menos `min-length` símbolos, la lista sugiere cuántos deben introducirse y no hace preguntas.
- Después de un intervalo `debounce` (120 ms) se activa `provider`; el llamado anterior se cancela mediante `signal`, y la respuesta tardía se descarta.
- `max-results` indica el número de resultados por solicitud. Recibir exactamente ese número no significa que haya más. `nextCursor` indica si hay otra página.
- `exclude` elimina los valores de cada respuesta — del propio individuo o de los participantes ya añadidos; filtra el componente.

Un breve lista estática se puede entregar enteramente en `options`: el componente la busca por ella misma, sin `provider`, — así lo hacen los demás ejemplos de esta página. `options` y `exclude` se definen mediante una propiedad o JSON en el hijo `<script type="application/json" data-sf-settings>`, `provider` — solo mediante una propiedad.

### Resultados recientes al recibir el foco

`suggest` · [Referencia](#atributos)

Con `suggest`, al enfocar el campo vacío se envía al sitio una consulta vacía y se muestran los resultados que devuelva, por ejemplo opciones recientes o frecuentes. Sin `suggest`, el campo vacío indica cuántas letras hay que introducir.

Mientras se realiza la búsqueda, las filas anteriores permanecen en su lugar, con un tono más claro en un nivel; si la respuesta se retrasa más de una segunda, aparece «Búsqueda…» con un indicador en la parte inferior. La parte coincidente del nombre y la etiqueta está destacada en negrita.

:::example {id="smart-components/lookup/suggest" label="Resultados recientes al recibir el foco" preview=sandbox log_console=true log_open=false}
:::

### Creación de registro

`create` · [Referencia](#atributos)

Con `create`, aparece «Crear «…»» al final de la lista si ni los resultados ni la selección contienen una coincidencia exacta. Al pulsar esa opción se emite el evento `sf-input-lookup-create` con el texto. La aplicación crea el registro y responde mediante `detail.respond()`, pasando el nuevo elemento o un error. El campo selecciona el elemento como cualquier otro resultado o muestra el error bajo la lista. `create="email"` ofrece «Añadir la dirección…» únicamente si el texto es una dirección de correo.

Escribe «urgente» en el ejemplo y selecciona la opción de crear. Si escribes solo «u», la aplicación la rechaza porque exige al menos dos letras.

:::example {id="smart-components/lookup/create" label="Crear etiquetas" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} o {error}
});
```

### En el teléfono

Por debajo del punto de corte `lg`, la lista se abre en un panel sobre la página. El campo de búsqueda aparece arriba y los resultados debajo. «Listo» cierra el panel. Abre el [ejemplo](#ejemplo) y utiliza el botón de anchura de la vista previa para probar el tamaño de un teléfono.

## Aspecto visual

### Apariencia

`appearance` • por defecto `bordered` • [guía](#atributos)

La apariencia del campo se adapta al fondo como la del [campo de texto](/es/smart/forms/inputs/#apariencia).

:::example {id="smart-components/lookup/appearance" label="Tipos de apariencia"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño debe ser el mismo que el de los demás campos del formulario: cada campo tiene una altura uniforme, con un campo de texto y un botón del mismo tamaño.

:::example {id="smart-components/lookup/sizes" label="Tamaños"}
:::

## Estados

### Error

`required`, `invalid`, `error-message` · [Referencia](#atributos)

`required` no permite enviar el formulario sin seleccionar, y el error bajo el campo indica que se debe seleccionar.

:::example {id="smart-components/lookup/state-error" label="Campo con error"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

El seleccionado es visible y se retira de la forma, pero no hay búsqueda ni botón de eliminación.

:::example {id="smart-components/lookup/state-readonly" label="Solo lectura"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

El campo no accesible no busca, no cambia y no se retira de la forma.

:::example {id="smart-components/lookup/state-disabled" label="Campo deshabilitado"}
:::

## Uso desde JavaScript

### Valor y eventos

`value` · [Referencia](#eventos)

- Un valor — `{value, label}` o `null`.
- En selección múltiple (`multiple`), el valor es un array de `{value, label}` en el orden en que se eligieron. El array está vacío si no hay selección.
- El elemento puede tener `caption` (etiqueta) y `avatar` (`{src}` o `{initials}`); el elemento seleccionado los almacena, por lo que a la etiqueta no le es necesario un nuevo pedido.
- Con la forma, solo se van los valores: uno o por registro por cada uno. Las etiquetas no se envían.

Este es el mismo valor que el campo de referencia en [la ficha de propiedades](/es/sets/view/properties/).

| Evento | Cuándo se emite |
| :--- | :--- |
| `input`, a continuación `change` | El valor fue modificado por un usuario: selección, eliminación de la etiqueta, `Backspace` en un campo de búsqueda vacío |
| `sf-input-lookup-create` | La persona seleccionó la línea «Crear «…»»; respuesta — `detail.respond()` |

`detail` — `{value, item, action}`, donde `action` — `added`, `removed` o `replaced`. El conjunto de texto no se considera un evento; el valor del código, el restablecimiento del formulario y la recuperación de eventos por parte del navegador no los envía. Los eventos se visualizan en el registro bajo [ejemplo](#ejemplo).

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Accesibilidad

- Campo de búsqueda — `combobox` con `aria-expanded`, `aria-controls` e `aria-activedescendant`; lista — `listbox`, filas — `option` con `aria-selected`.
- Las flechas avanzan por las filas, `Home` y `End` — a la primera y última, `Enter` selecciona, el primero `Escape` cierra la lista, el segundo limpia la búsqueda, `Backspace` en un campo vacío quita la última etiqueta.
- El campo ocupa una sola parada de `Tab`. Las teclas `←` y `→` recorren las etiquetas y `Delete` y `Backspace` quitan la seleccionada. El lector de pantalla anuncia, por ejemplo, «Ana Pérez, 1 de 3, Supr para quitar».
- Fila de estado — búsqueda, «no se encontró nada», error, límite — se indica de forma amable (`role="status"`).
- La cuadrícula, la altura y el texto coinciden con [campo de texto](/es/smart/forms/inputs/) del mismo tamaño.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Nivel de tamaño del campo, como en sf-input (1/3, 1/2, 1, 2, 3): marco, márgenes e icono de un mismo tamaño; los ícones se colocan en la línea de texto del campo, las imágenes en líneas con un nivel de tamaño menor. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `appearance` | cadena | `bordered` | `bordered`, `filled` | Apariencia del campo. Ofrece las mismas variantes con borde o con fondo que sf-input. |
| `label` | cadena | vacío | — | Nombre visible del campo; indica el campo de búsqueda y la lista. Sin él, el nombre se asigna al atributo aria-label. |
| `placeholder` | cadena | vacío | — | Se muestra en el campo de búsqueda mientras este esté vacío. |
| `hint` | cadena | vacío | — | Fila bajo el campo; describe el campo de búsqueda. |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `name` | cadena | vacío | — | Nombre en el formulario: una entrada con valor seleccionado o una entrada por cada registro en el caso múltiple. Se envían solo los valores, nunca las etiquetas. |
| `multiple` | sí/no | ninguno | — | Varios valores — etiquetas en orden de selección; tras la selección, la lista permanece abierta. Sin ella, la selección se convierte en valor y cierra la lista. |
| `chips` | cadena | `wrap` | `wrap`, `row` | Solo para selección múltiple: `wrap` muestra todas las fichas en tantas filas como sean necesarias (formas); `row` mantiene una fila y la ficha «+N» para el resto (filtros, tablas, tarjetas; C58). Al hacer clic en «+N» o al enfocar el campo, se despliegan todas las fichas; al salir del campo, se cierran. |
| `max-items` | número | `0` | — | Solo con `multiple`. Número máximo de opciones que se pueden seleccionar. Si se supera, se rechaza la selección y se muestra un mensaje. El valor 0 elimina el límite. |
| `min-length` | número | `2` | — | Número mínimo de caracteres para consultar al proveedor. Con menos caracteres se muestra una indicación sin hacer ninguna solicitud. Las opciones locales se filtran con cualquier longitud de texto. |
| `suggest` | sí/no | ninguno | — | Permite que la aplicación responda a una consulta vacía. Al enfocar un campo vacío, se llama al proveedor con '' para mostrar, por ejemplo, elementos recientes u opciones frecuentes. min-length igual a 0 tiene el mismo efecto. Si no se activa ninguna de las dos opciones, al enfocar el campo se muestra el mínimo de caracteres. |
| `max-results` | número | `20` | — | Límite al que se pide el proveedor y el número máximo de filas por respuesta. |
| `debounce` | número | `120` | — | ¿Cuántos milisegundos espera el campo después del último toque de tecla antes de consultar al proveedor? |
| `maxlength` | número | `0` | — | ¿Cuántos caracteres como máximo puede tener el campo de búsqueda; 0 — sin límite. |
| `create` | cadena | vacío | — | Ofrece crear el texto escrito. Estos nombres de valores son provisionales. Con el atributo vacío o con "item", la última opción es «Crear «texto»» cuando ni los resultados ni la selección coinciden exactamente con la consulta. "email" ofrece «Añadir la dirección texto» si el valor es una dirección de correo. Al elegir la opción, el evento sf-input-lookup-create entrega el texto. La aplicación responde mediante detail.respond() con un elemento que se seleccionará como un resultado normal o con un error que el campo anuncia y muestra. Si se omite el atributo o se utiliza "false", no aparece la acción. |
| `required` | sí/no | ninguno | — | La forma no se envía mientras no se haya seleccionado nada (valor faltante). |
| `disabled` | sí/no | ninguno | — | Desactiva la búsqueda y la edición, retira el campo del orden de foco y lo excluye del envío del formulario. Un fieldset deshabilitado tiene el mismo efecto. |
| `readonly` | sí/no | ninguno | — | El seleccionado se muestra y se envía, pero no se cambia: no hay búsqueda ni botón de eliminación. |
| `invalid` | sí/no | ninguno | — | Solución de la página: apariencia del error y aria-invalid, bajo el campo — error-message. |
| `error-message` | cadena | vacío | — | Se muestra en lugar de la sugerencia mientras el campo tenga error. |
| `aria-label` | cadena | vacío | — | Nombre accesible del campo sin etiqueta visible; indica el campo de búsqueda y la lista. |
| `options` | lista | `[]` | — | Lista corta completa, `[{value, label, caption?, avatar?, icon?}]`: la búsqueda se realiza sobre ella, el provider no se invoca. Se define mediante una propiedad o JSON en la página (data-sf-settings). La parte del nombre o etiqueta que coincide con la solicitud se destaca en negrita. |
| `exclude` | lista | `[]` | — | Valores que no se muestran ni en las respuestas ni en `options`, por ejemplo la persona misma o los participantes actuales. Se definen mediante una propiedad o JSON en la página. |
| `provider` | objeto | `null` | — | Búsqueda: función async (query, {cursor, limit, signal}), que devuelve {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} o {status: 'unavailable'}; notice — una línea propia del aplicativo entre las líneas (se muestran los primeros 20, refina la búsqueda); error descartado o rechazo de la promesa — estado de error. El llamado anterior se interrumpe mediante signal, y su respuesta tardía se ignora. Solo la propiedad. Si la aplicación devuelve rangos match, la parte coincidente del nombre y la etiqueta se destaca en negrita; las opciones del campo se marcan automáticamente. |
| `value` | objeto | `null` | — | Un valor: {value, label} o null. Varios: lista de {value, label} en orden de selección, [] cuando nada ha sido seleccionado. El elemento seleccionado almacena la etiqueta y el avatar. El valor del código (o el atributo value como JSON; el valor individual se busca en options) no envía eventos. |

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
| `search(query: string)` | sí/no | Coloca la solicitud en el campo de búsqueda y la busca como al escribir, inmediatamente (sin pausa), desplegando la lista. Devuelve false mientras el campo esté desactivado o solo en lectura. |
| `retry()` | sí/no | Repite la última llamada del proveedor con la misma solicitud y cursor que el botón «Repetición». Devuelve false si no hay nada que repetir. |
| `close()` | sí/no | Cierra la lista y interrumpe la búsqueda en curso; la solicitud permanece. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `input` | `{ value: object, item: object, action: string }` | El valor cambió: selección, eliminación de etiqueta, Backspace en un campo de búsqueda vacío. Se envía antes de change con el mismo detail; el propio campo de entrada de búsqueda no sale. |
| `change` | `{ value: object, item: object, action: string }` | El usuario ha cambiado el valor. Se emite una vez al seleccionar o quitar un elemento, como en select. detail.value contiene el nuevo valor, detail.item el elemento seleccionado o quitado, y detail.action vale added, removed o replaced. Las asignaciones desde código, el restablecimiento del formulario y la restauración de valores no emiten este evento. Si se ha creado un elemento, también incluye created: true. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | Se ha elegido la opción de crear. detail.text contiene el texto sin espacios en los extremos y detail.kind vale item o email. Responde mediante detail.respond(answer) con el resultado o una promesa. Un elemento {value, label, caption?, avatar?, icon?} se selecciona como una opción normal y emite input y change con action igual a added o replaced y created igual a true. También puedes devolver {error: message}, un Error o un mensaje. El campo anuncia y muestra el motivo; si falta, muestra «No se pudo crear». Mientras no llegue la respuesta, el campo impide duplicar la creación. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-lookup>`, contrato `smart.input-lookup` versión `1.19.0` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un campo con lista; se necesita una etiqueta o `aria-label`; por teclado: la entrada de texto busca, `↓` abre la lista y avanza hacia abajo, `↑` — hacia arriba, `Home` y `End` — al principio y al final de la lista abierta; `Enter` selecciona la fila, y en un campo con un valor también cierra la lista; `Esc` cierra la lista, el segundo `Esc` limpia la búsqueda; `Backspace` en un campo de búsqueda vacío quita la última etiqueta; `Tab` recorre los botones de eliminación de etiquetas y sale del campo. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## Véase también

- [Lista desplegable](/es/smart/navigation/dropdown/): una lista breve y fija sin búsqueda.
- [Campo de texto](/es/smart/forms/inputs/): entrada con los mismos tamaños y variantes visuales.
