---
title: "Campo de texto"
description: "Recoge una línea de texto, como un nombre, correo, contraseña, teléfono o dirección. Admite etiqueta, ayuda, error y máscara de entrada."
---

# Campo de texto

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

Un campo de texto recoge una sola línea, por ejemplo un nombre, correo electrónico, contraseña, teléfono, dirección web o consulta de búsqueda. Incluye etiqueta, ayuda y mensaje de error. Su valor se envía con el formulario como el de un campo nativo.

Para marcado estático sin JavaScript, consulta [Campos de texto con clases CSS](/es/components/forms/inputs/).

## Ejemplo

Complete el formulario y haga clic en «Registrarse». Un campo obligatorio vacío o un correo electrónico incompleto mostrará un error; corrija el valor y salga del campo — el error desaparecerá. El registro de ejemplo muestra eventos y valores enviados.

:::example {id="smart-components/inputs/overview" label="Solicitud" preview=sandbox log_console=true log_open=false}
:::

A los polos les son necesarios la etiqueta y el nombre para el formulario:

```html
<sf-input label="Correo electrónico del trabajo" name="email" input-type="email" required></sf-input>
```

## Cuándo usarlo

- ** Texto de línea única introducido por el usuario.** Ejemplos incluyen un nombre, dirección de correo electrónico, contraseña, número de teléfono, URL o búsqueda.
- **Un número introducido directamente.** Para una cantidad, peso o dimensión, use `input-type="number"`. Véase [Tipo de valor](#tipo-de-valor).

## Cuándo evitarlo

- ** Texto multilínea.** Utilice un [área de texto](/es/smart/forms/textarea/).
- **Pequeños enteros ajustados en pasos.** Para el ítem o el conteo de invitados, use [Quantity](/es/smart/forms/quantity/).
- **Selección entre opciones conocidas** — [Botones de radio](/es/smart/forms/radio/) para varias visibles, [Selección en búsqueda](/es/smart/forms/lookup/) para listas largas de personas u objetos.
- **Fecha o hora** — [Calendario](/es/smart/forms/datepicker/).
- **Teléfono con selección de país** — [Código del país](/es/smart/forms/country-code/).

## Tareas habituales

### Etiqueta y sugerencia

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` · [Referencia](#atributos)

La etiqueta identifica el campo visualmente y para lectores de pantalla. La ayuda bajo el campo siempre permanece visible. `placeholder` muestra un ejemplo del formato cuando el campo está vacío. Al escribir desaparece, por lo que sigue haciendo falta una etiqueta. `required` añade un asterisco e impide enviar el campo vacío. `help` añade tras la etiqueta un signo «?» con una explicación opcional sin aumentar la altura de la etiqueta.

:::example {id="smart-components/inputs/label" label="Etiqueta y búsqueda" preview=inline}
:::

Si la página ya muestra una etiqueta o el campo aparece en una barra sin etiqueta visible, como la búsqueda del ejemplo, define `aria-label` para que el lector de pantalla pueda identificarlo. Si hay una etiqueta visible, se ignora `aria-label`. Puedes proporcionar marcado propio para la ayuda y el error mediante los slots `hint` y `error`.

Esta fila de etiqueta no dispone de un lugar para el [signo «?»](/es/smart/feedback/help-mark/). Para añadir una explicación a la etiqueta mediante clases CSS, consulta [Campos de texto: campo con ayuda en la etiqueta](/es/components/forms/inputs/#campo-con-texto-de-ayuda-para-la-etiqueta).

### Tipo de valor

`input-type`, `autocomplete`, `inputmode` • Valor predeterminado: `input-type="text"` • [Referencia](#atributos)

El tipo indica al navegador qué valor se espera. El navegador valida correos y direcciones web, oculta las contraseñas y ofrece las sugerencias de autocompletado y el teclado en pantalla adecuados. También comprueba `minlength`, `maxlength` y `pattern` antes del envío.

:::example {id="smart-components/inputs/types" label="Tipos de valor" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `text` | nombre, título, cualquier texto en la línea |
| `email` | correo: el navegador verificará la dirección, el número de teléfono mostrará una tecla con «@» |
| `password` | Contraseña: los caracteres están ocultos |
| `tel` | teléfono: teclado con dígitos; el formato define [maska](#máscara) |
| `url` | dirección del sitio web: el navegador verificará que sea completo |
| `search` | Búsqueda en la página o en la lista |
| `number` | Número que se imprime enteramente: suma, peso; `min`, `max` y `step` definen límites y paso |

Para un pequeño número entero, que es más conveniente modificar con los botones «−» y «+», tome [Cantidad](/es/smart/forms/quantity/).

### Ícono y texto en el campo

`icon-start`, `text-start`, `text-end`, `hint-icon` · [Referencia](#atributos)

El icono inicial indica qué se espera en el campo. El prefijo muestra una parte fija, como «https://» o «+34», que no forma parte del valor. El sufijo puede indicar la unidad o la moneda y el icono final puede señalar una ayuda. Las posiciones de inicio y fin siguen la dirección del texto y se adaptan también a la escritura de derecha a izquierda. Los slots `start` y `end` admiten contenido propio.

:::example {id="smart-components/inputs/composition" label="Ícono y texto" preview=inline}
:::

Los iconos son decorativos. Incluye su significado en la etiqueta o en la ayuda.

### Longitud y contador

`maxlength`, `counter`, `minlength` · [Referencia](#atributos)

Con `maxlength`, el contador aparece debajo del campo al alcanzar el 80 % del límite. Si se supera el máximo, el contador y el borde adoptan el color de error. `counter` mantiene el contador siempre visible. El formulario no se puede enviar con menos caracteres de los que indique `minlength`.

:::example {id="smart-components/inputs/counter" label="Contador de caracteres" preview=inline}
:::

### Íconas de acción en el campo

`clearable`, `input-type`, `shortcut` · [Referencia](#atributos)

Las acciones se muestran como iconos sin fondo dentro del campo, en el extremo final. En reposo utilizan el color del texto secundario. Al pasar el puntero o pulsarlos, adoptan el color del texto principal. El área de pulsación ocupa toda la altura del campo y el anillo de foco rodea el icono.

- `clearable` muestra el botón «Borrar» mientras el campo contenga texto. Al pulsarlo se vacía el campo, se emiten `input` y `change` y se devuelve el foco al campo. La búsqueda (`input-type="search"`) incluye este botón aunque se omita la opción y lo muestra en lugar del botón nativo.
- Un campo de contraseña (`input-type="password"`) incluye el botón «Mostrar contraseña» con un icono de ojo. Al pulsarlo aparece un ojo tachado y el botón permite ocultar la contraseña.
- `shortcut` muestra un atajo como ⌘K al final del campo. Solo sirve de ayuda visual. La página se encarga de manejar la combinación de teclas.

Desde el texto hacia el borde, los iconos siguen este orden: borrar, acción del campo (como mostrar la contraseña) y, si procede, flecha de selección o calendario. Los botones externos de barras, tablas o cabeceras de ventanas conservan su fondo.

:::example {id="smart-components/inputs/actions" label="Borrar, mostrar la contraseña y usar el atajo de teclado"}
:::

### Máscara

`mask`, `mask-pattern`, `mask-options` · [Referencia](#atributos)

La máscara ayuda a introducir un teléfono, un número de documento o un código con el formato adecuado. En el ejemplo, escribe nueve dígitos. Los espacios del teléfono español se insertan automáticamente.

:::example {id="smart-components/inputs/mask" label="Teléfono con máscara" preview=sandbox log_console=true log_open=false}
:::

En la máscara, `0` representa un dígito, `a` una letra y `*` cualquier carácter. `{…}` conserva una parte fija, como `+{34}` en el ejemplo. `\` escapa el carácter siguiente. Los demás caracteres solo se muestran. El valor conserva también el formato del número (`+34 600 123 456`). `mask-lazy="false"` muestra la máscara completa desde el principio, `mask-placeholder-char` cambia el carácter de posición vacía y `mask-options` recibe las opciones completas como cadena JSON, por ejemplo la máscara numérica `{"mask": "Number"}`. Consulta [Campos de texto](/es/components/forms/inputs/#máscara) para la sintaxis y las opciones numéricas.

La máscara guía la entrada. La aplicación debe seguir validando el valor en el servidor.

### Valor heredado

`inherited-value`, `inherited-text`, `reset-label` · [Referencia](#atributos)

El valor heredado se utiliza mientras el campo no tenga uno propio. Puede venir de la configuración del sitio o de una sección superior. En el campo vacío aparece como ayuda con la indicación «heredado», pero no se envía con el formulario. Escribe un nombre y pulsa el botón de restablecimiento al final del campo para volver al valor heredado.

:::example {id="smart-components/inputs/inherited" label="Nombre del remitente" preview=sandbox log_console=true log_open=false}
:::

Antes del reset se produce un evento cancelable `sf-field-reset`; desde el código el reset realiza `resetToInherited()`.

## Aspecto visual

### Apariencia

`appearance` • por defecto `bordered` • [guía](#atributos)

El campo con borde es la opción predeterminada en cualquier formulario. La variante con fondo se reserva para búsquedas y filtros encima de una tabla o lista sobre fondo blanco. En superficies grises o de color se confundiría con el fondo. Mantén una misma variante dentro de cada formulario. Consulta [Formularios: fondos y agrupación](/es/guide/colour/forms/#qué-apariencia-de-campo-elegir).

:::example {id="smart-components/inputs/appearance" label="Tipos de apariencia" preview=inline}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño coloca el campo en una sola fila con los botones: el campo de cada tamaño tiene una altura igual a la de el botón del mismo tamaño, como en el ejemplo. `1/3` — búsqueda compacta en el panel, `3` — búsqueda grande en la página principal.

:::example {id="smart-components/inputs/sizes" label="Tamaños" preview=inline}
:::

### Radio de las esquinas

`radius` • por defecto `default` • [guía](#atributos)

El redondeo se repite según los botones cercanos: `rounded` — para el buscador junto a botones redondos, `square` — para el campo que se conecta con otros.

:::example {id="smart-components/inputs/radius" label="Radio de las esquinas" preview=inline}
:::

## Estados

### Deshabilitado

`disabled` · [Referencia](#atributos)

El campo no accesible no puede modificarse y no se retira de la forma.

:::example {id="smart-components/inputs/state-disabled" label="Campo deshabilitado"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

El valor solo para lectura se puede resaltar y copiar, y se pierde al salir del formulario.

:::example {id="smart-components/inputs/state-readonly" label="Solo lectura"}
:::

### Error

`invalid`, `error-message` · [Referencia](#atributos)

El error indica que el valor debe corregirse: el mensaje aparece en lugar de la sugerencia y se asocia con el campo. La página coloca y quita el error. Agregue la dirección en el ejemplo y salga del campo — el error desaparecerá.

:::example {id="smart-components/inputs/state-error" label="Correo con error" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

El campo vuelve a su apariencia normal en su totalidad — desaparece el marco de error, el mensaje y `aria-invalid`.

## Uso desde JavaScript

### Valor y eventos

`value`, `default-value` · [Referencia](#eventos)

Dentro de `<sf-input>` hay un `<input>` nativo con el `name` indicado. Por eso el valor se incluye en `FormData` y en el envío del formulario. `value` es un valor controlado por la página. Cada vez que se renderiza el campo, muestra ese valor. `default-value` solo proporciona el valor inicial. A partir de ahí, el campo conserva lo escrito por el usuario. `value` permite consultar o asignar el valor actual.

| Evento | Cuándo se emite |
| :--- | :--- |
| `input` | cada vez que cambie durante la entrada |
| `change` | El valor ha sido aceptado: la persona se retiró del campo. |
| `sf-field-reset` | La persona pulsó reiniciar al valor heredado. |

`input` y `change` son eventos nativos del campo y se propagan a través de `<sf-input>`. No contienen `detail`. Lee el valor desde `event.target.value`. Puedes ver los eventos en el registro del [ejemplo](#ejemplo).

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` traslada el foco al campo; `getInputElement()` devuelve el propio `<input>` si son necesarios sus métodos, por ejemplo `checkValidity()`.

## Accesibilidad

- Asigne una firma visible en `label`: está vinculada al campo y le proporciona un nombre. Un solo `placeholder` de nombre no basta. Si la etiqueta se muestra en la página, pase `aria-label`.
- La sugerencia y el mensaje de error están relacionados con el campo a través de `aria-describedby`; cuando `invalid` se activa, el campo obtiene `aria-invalid` y `aria-errormessage`, y sin él se quita `aria-invalid`.
- Los iconos en los bordes del campo son decorativos: el significado que transmiten, réplicalo en la etiqueta o en la sugerencia.
- Campo — parada normal `Tab` con corrección de texto como en cualquier campo; el foco visible se mantiene al trabajar con teclado.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | El nivel de la escalera de elementos de control en el que se sitúa el campo corresponde a la altura sf-button y sf-button-icon de la misma dimensión. sf-input y cada campo del grupo (búsqueda de valor, cantidad, fecha, código, color, teléfono, campo multilínea, texto formateado, lista desplegable, carga de archivos, imagen) se encuentra en todos los cinco niveles. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `radius` | cadena | vacío | Vacio, `default`, `square`, `rounded` | Redondeo del campo, equivalente a `radius` del botón. Un valor vacío o `default` utilizan las esquinas redondeadas habituales de los controles. `square` elimina el redondeo y `rounded` da forma de píldora, por ejemplo en una búsqueda junto a botones redondos. `--sf-input-radius` tiene prioridad. |
| `appearance` | cadena | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Apariencia del campo: con borde, con fondo o sin adornos. `plain` elimina borde, fondo y redondeo, alinea el texto con el borde del campo y muestra al recibir el foco una línea inferior del color `primary`. Se utiliza, por ejemplo, en la línea de valor de un panel de filtrado por campo, donde ocupa el espacio de la búsqueda. |
| `label` | cadena | vacío | — | Etiqueta visible sobre el campo, color del texto una graduación inferior al valor (14 junto al valor 16, 14 y en el teléfono; C153 (1)); identifica el elemento integrado. Sin ella, establezca `aria-label`. |
| `required` | sí/no | ninguno | — | El campo debe contener el valor: la etiqueta recibe la marca de obligatoriedad — «*» en color de la etiqueta (C153 (2)); la forma indica una sola vez que significa: «* — campos obligatorios», y el elemento integrado incluye la limitación `required`. |
| `placeholder` | cadena | vacío | — | Ejemplo de texto en el campo vacío con color suave; desaparece con el primer carácter y no sirve como etiqueta. |
| `input-type` | cadena | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Tipo del `input` nativo. Admite `text`, `email`, `password`, `search`, `tel`, `url` o `number` con `min`, `max` y `step`. El campo numérico omite las flechas nativas del navegador y utiliza dígitos de ancho uniforme (C153 (7)). Para cantidades exactas con unidades o pasos, utiliza sf-input-quantity (`steppers="none"`). |
| `autocomplete` | cadena | vacío | — | Sugerencia de autocompletado para el navegador, como `autocomplete` (email, tel, current-password, off). Vacío — no se escribe. |
| `inputmode` | cadena | vacío | Vacio, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | ¿Qué teclado abrirá el teléfono según `inputmode` del navegador (numérico, decimal, tel, email, url, search). Vacio — teclado del tipo de campo. |
| `minlength` | cadena | vacío | — | Número mínimo de caracteres del valor, como `minlength` del navegador; un valor más corto es incorrecto. Vacio — sin límite. |
| `maxlength` | cadena | vacío | — | El número de caracteres en el valor no debe exceder (C153 (10), C141 (1)). El contador aparece al 80 % al final de la línea del mensaje; fuera de este límite, el contador y el borde adoptan el color de error, mientras que el campo se marca como incorrecto (`too-long`), por lo que la forma no se envía. El texto nunca se recorta, como lo haría el contador interno `maxlength`; el campo con máscara conserva el límite interno. Vacío — ni límite, ni contador. |
| `counter` | sí/no | ninguno | — | Con `maxlength`: el contador se muestra siempre, no solo cuando se alcanza el 80 % del límite (C153 (10), C141 (1)). |
| `pattern` | cadena | vacío | — | Expresión regular a la que debe coincidir todo el valor, como el establecido en `pattern` del navegador; un valor que no coincida es incorrecto. |
| `min` | cadena | vacío | — | El número más pequeño en el campo numérico (`input-type="number"`); si el número es menor, se produce un error. No se aplica a otros tipos. |
| `max` | cadena | vacío | — | El número más alto en el campo numérico (`input-type="number"`); si el número es mayor — error. No se aplica a otros tipos. |
| `step` | cadena | vacío | — | Paso del campo numérico. El valor predeterminado es `1`. `any` admite cualquier número. Un valor que no coincide con el paso da un error de validación. No se aplica a los demás tipos. |
| `hint` | cadena | vacío | — | Línea de sugerencia debajo del campo; en caso de error, allí se muestra el mensaje de error. |
| `help` | cadena | vacío | — | Explicación del «?» (sf-help-mark, tipo C133) después del texto de la etiqueta (C153 (8)): una unidad inferior al valor, como la etiqueta, `--sf-space-1/4` después de la última palabra; la línea de la etiqueta mantiene la altura. El signo se llama según el tema («Más detalles: `<etiqueta>`»). Vacío — no hay signo. |
| `default-value` | cadena | vacío | — | El valor con el que empieza el campo y al que vuelve al restablecer el formulario, sin controlarlo posteriormente. Vacío — se toma `value`. |
| `name` | cadena | vacío | — | Nombre por el cual el valor sale de la forma, como `name` del navegador. |
| `icon-start` | cadena | vacío | — | Ícono al principio del campo antes del valor (lupa, sobre). Vacio — no hay icono. |
| `text-start` | cadena | vacío | — | Prefijo breve antes del valor, complementario a `text-end` (C153 (9)): «https://», «@» o «+34». Utiliza el color de la ayuda y el espaciado del campo. Describe el control nativo pero no forma parte del valor. Si se omite, no se muestra el prefijo. |
| `text-end` | cadena | vacío | — | Texto corto al final del campo después del valor: unidad o moneda (kg, ₽, %). Vacío — no hay texto. |
| `shortcut` | cadena | vacío | — | Combinación de teclas al final del campo con teclas suaves en tono tenue: palabras separadas por `+`, por ejemplo `mod+k` (⌘K en Mac, Ctrl+K en otros sistemas), `shift+mod+p`, `/` o `escape`; `mod` — Cmd en Apple y Ctrl en los demás. Las teclas tienen un tamaño menor que el del texto. Se registran en `aria-keyshortcuts` del campo. Solo una sugerencia: el campo no escucha directamente las teclas. Vacío — sin teclas. |
| `hint-icon` | cadena | vacío | — | Ícono de indicación al final del campo (información, ayuda). Vacio — no hay icono. |
| `disabled` | sí/no | ninguno | — | El campo no acepta entrada ni foco y no abandona la forma; parece no accesible. |
| `readonly` | sí/no | ninguno | — | El valor se puede leer, resaltar y copiar, pero no modificar; se pierde al salir del formulario. En lugar de borde del campo, se muestra una línea de área. |
| `clearable` | sí/no | ninguno | — | Ícono de eliminación (×) al final del campo, mientras el campo tiene valor (C123), con nombre «Limpiar»: al hacer clic se borra el campo, se notifica mediante los eventos `input` y `change` y se devuelve el foco al campo. Esto no es una interrupción del tab: en su lugar, el campo borra Escape, y en campo vacío, Escape avanza. Para el campo de búsqueda (`input-type` `search`) y en ambos casos está habilitado por defecto, en lugar del icono propio del navegador. |
| `invalid` | sí/no | ninguno | — | Marca el valor como incorrecto desde la página: marco de error, `aria-invalid` en el elemento integrado y `error-message` bajo el campo. Sin ello, el campo muestra sus errores (C153 (3)): tras un envío fallido — en cada campo con valor incorrecto (el primero recibe el foco), luego al salir del campo que el usuario modificó; el error desaparece en cuanto el valor sea correcto, y se indica mediante el texto del componente, nunca mediante un cuadro de diálogo del navegador. |
| `error-message` | cadena | vacío | — | Mensaje que sustituye a la ayuda bajo el campo mientras el valor no sea válido. Utiliza el color de error y se anuncia a las tecnologías de asistencia como error del campo. |
| `mask` | sí/no | ninguno | — | Habilita la máscara de entrada: el conjunto se mantiene `mask-pattern` (o `mask-options`), los símbolos fijos dibujan la máscara. |
| `mask-pattern` | cadena | vacío | — | Máscara que se utiliza con `mask` activado. `0` representa un dígito, `a` una letra, `*` cualquier carácter, `{...}` una parte fija que permanece en el valor y `[ ]` un sufijo opcional. `\` permite escapar el carácter siguiente. Los demás caracteres solo se muestran visualmente. Ejemplo: `+{34} 000 000 000`. |
| `mask-lazy` | cadena | vacío | — | Con una máscara, `true` (o un valor vacío) muestra los caracteres fijos a medida que se escribe. `false` muestra desde el principio la máscara entera con sus marcadores de posición. |
| `mask-placeholder-char` | cadena | vacío | — | Con máscara y `mask-lazy` falso: el símbolo en la posición aún no cargada. Vacío — símbolo de máscara, `_`. |
| `mask-options` | cadena | vacío | — | Configuración completa de la máscara en JSON — para lo que no se puede expresar `mask-pattern`; lo más importante es `mask-pattern`. JSON incorrecto no se considera. |
| `value` | cadena | vacío | — | Valor actual. Si la página lo escribe, elel controla el campo; la propiedad `value` lee lo ingresado. |
| `aria-label` | cadena | vacío | — | Nombre del campo para el dictador de pantalla, si no hay etiqueta visible. |
| `inherited-value` | cadena | vacío | — | El valor al que se devuelve el campo mientras no tiene el suyo propio: el valor predeterminado de la configuración padre, marca, tema. Se muestra como heredado — con el color de la sugerencia y la etiqueta «heredado»—, nunca como valor: el valor del tipo de campo permanece vacío. Cuando el campo adquiere su propio valor, el botón de reset lo devuelve aquí. Un campo numérico es sf-input con inputmode "numeric" o "decimal", y también recibe dicho atributo. |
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
| `getInputElement()` | objeto o vacío | Devuelve el campo de entrada dentro del elemento o `null`, mientras no esté dibujado. |
| `onInput(handler: function, options?: object\|boolean)` | objeto | Anota en `input` del elemento. Devuelve el elemento. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Anota en `change` del elemento. Devuelve el elemento. |
| `onKeyUp(handler: function, options?: object\|boolean)` | objeto | Anota en `keyup` del elemento. Devuelve el elemento. |
| `onKeyDown(handler: function, options?: object\|boolean)` | objeto | Anota en `keydown` del elemento. Devuelve el elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Anota en `focusin` del elemento. Devuelve el elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Anota en `focusout` del elemento. Devuelve el elemento. |
| `resetToInherited()` | sí/no | Devuelve el campo al valor heredado, como un botón de reset: envía el `sf-field-reset` revesable, limpia su valor y coloca el foco en el campo. Devuelve `false` si no hay nada que resetear, el campo no está accesible o es solo de lectura, o si el evento fue cancelado. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | El usuario ha confirmado el valor al salir del campo. No hay `detail`. |
| `input` | `null` | El valor cambia conforme se introduce; `detail` no. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | La persona pulsó «resetear a heredable». Este evento es común para todos los campos: la forma los detecta inmediatamente y los distingue según `detail.tag`. Llega hasta la limpieza; `preventDefault()` conserva el valor. De lo contrario, el campo se limpia, envía un `change` normal, vuelve a mostrar el valor heredable y obtiene el foco. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input>`, contrato `smart.input` versión `1.17.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se comporta como un campo de texto; se necesita una etiqueta o `aria-label`; desde teclado: `Tab`; edición normal de texto. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input` |

## Véase también

- [Campo multilínea](/es/smart/forms/textarea/) — texto en varias líneas.
- [Calendario](/es/smart/forms/datepicker/): seleccionar una fecha.
- [Campos de texto en clases](/es/components/forms/inputs/) — el mismo campo en marcado estático.
- Recetas: [Copiar un valor](/es/recipes/notify/copy/), [Formulario en un diálogo](/es/recipes/edit/dialog-form/), [Barra de herramientas de una lista](/es/recipes/find/list-toolbar/), [Guardado y errores de formulario](/es/recipes/edit/save-and-errors/), [Lista de registros](/es/recipes/find/resource-list/), [Eliminar un elemento](/es/recipes/remove/delete/), [Filtros en un panel lateral](/es/recipes/find/filter-drawer/), [Formulario de configuración](/es/recipes/edit/settings-form/)
