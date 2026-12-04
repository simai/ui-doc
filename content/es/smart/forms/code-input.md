---
title: "Código de verificación"
description: "Recoge un código de un solo uso recibido por mensaje, aplicación o correo. Admite casillas, pegado del código completo y autocompletado."
---

# Código de verificación

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Este campo muestra cada carácter de un código de un solo uso en una celda, pero envía el código completo como un único valor del formulario. Úsalo para códigos que el usuario recibe por mensaje, aplicación de autenticación o correo electrónico y que puede escribir o pegar. Si el usuario debe crear un PIN o una contraseña, utiliza un [campo de texto](/es/smart/forms/inputs/) con `input-type="password"`.

`<sf-input-code>` genera a partir de sus atributos el marcado del [campo de código con clases CSS](/es/components/forms/verification/).

## Ejemplo

:::example {id="smart-components/code-input/overview" label="Seis números del mensaje" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Marcado

Marcado mínimo: etiqueta con `label` y `name`:

```html
<sf-input-code label="Código del mensaje" name="code"></sf-input-code>
```

- El valor del formulario proviene de una entrada nativa con el nombre `name` y `autocomplete="one-time-code"`, permitiendo que el navegador autofill y WebOTP ingresen el código completo.
- Sin firma visible, el grupo y el campo se denominan `aria-label`.
- Utilice `hint` para explicar cuántos caracteres introducir y dónde encontrar el código.

## Variantes

### Apariencia

`appearance` • por defecto `bordered` • [guía](#atributos)

`appearance="bordered"` (el valor predeterminado) describe cada celda. `appearance="filled"` aplica un relleno tonal. Las celdas rellenas reciben un borde en foco.

:::example {id="smart-components/code-input/appearance" label="Apariencias bordered y filled"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Establecer `size` a un tamaño de campo de formulario: `1/2`, `1`, o `2`.

:::example {id="smart-components/code-input/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Caracteres

`mode` • por defecto `numeric` • [guía](#atributos)

`mode="numeric"` (predeterminado) admite dígitos y abre el teclado numérico. `mode="alphanumeric"` admite letras latinas y dígitos. Se descartan los demás caracteres tanto al escribir como al pegar.

:::example {id="smart-components/code-input/mode" label="Números y letras con números"}
:::

### Su conjunto de símbolos y grupos

`charset`, `uppercase`, `groups` · [Referencia](#atributos)

Utilice `charset` en lugar de `mode` para permitir sólo un conjunto personalizado de caracteres, por ejemplo para excluir fácilmente confundido 0, O, 1 e I. `uppercase` convierte letras mecanografiadas y pegadas a mayúsculas, por lo que pegar `ab12cd` da `AB12CD`. `groups` separa las celdas en grupos como 3 + 3 o 4 + 4. El separador visual se omite del valor, portapapeles y salida del lector de pantalla.

:::example {id="smart-components/code-input/charset" label="Grupos y conjunto de símbolos"}
:::

### Longitud

`length` • por defecto `6` • [guía](#atributos)

`length` determina la longitud del código, entre 1 y 12 caracteres. Cada carácter ocupa su propia celda.

Si la fila no cabe en la columna, las casillas se estrechan hasta un mínimo de 28 px. Así, ocho casillas caben en una columna de 328 px en un teléfono.

:::example {id="smart-components/code-input/length" label="Códigos de 4, 6 y 8 caracteres"}
:::

### Código oculto

`mask` · [Referencia](#atributos)

`mask` muestra un punto para cada carácter. El campo se convierte en una entrada de contraseña, y los lectores de pantalla no anuncian el código en voz alta.

:::example {id="smart-components/code-input/mask" label="Código oculto con puntos"}
:::

## Estados

### Error

`invalid`, `error-message` · [Referencia](#atributos)

Si la aplicación rechaza el código, define `invalid` y `error-message`. Las celdas y el mensaje utilizan el color de error y el campo recibe `aria-invalid`. La aplicación también debe borrar este estado cuando corresponda.

:::example {id="smart-components/code-input/state-error" label="Código rechazado"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` prohíbe la entrada y no envía el valor.

:::example {id="smart-components/code-input/state-disabled" label="Campo deshabilitado"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

`readonly` muestra el código sin modificaciones.

:::example {id="smart-components/code-input/state-readonly" label="Campo de solo lectura"}
:::

## Comportamiento

### Mecanografía y pegado

Una entrada nativa subyace a las celdas, que reflejan su estado. Sólo la celda actual muestra el borde de cuidado y enfoque. Escribir llena la celda siguiente. `Backspace` se mueve hacia atrás y borra. Pegar llena las celdas y descarta el exceso o los caracteres no permitidos. Los usuarios pueden seleccionar y copiar el código como texto ordinario.

Pega `246 810` en el ejemplo: el campo descartará el espacio y distribuirá el código entre las celdas.

### Validación de código y eventos

Cuando se llena cada celda, el componente envía `sf-input-code-completed` con `value` una vez por código completo. La aplicación valida el código y decide cuándo enviar el formulario. La burbuja de eventos estándar `input` y `change` desde el campo interno sin `detail`.

El ejemplo acepta `246810`. La aplicación rechaza cualquier otro código y muestra un error. La entrada adicional lo borra. El registro debajo del ejemplo muestra los eventos.

:::example {id="smart-components/code-input/verify" label="Comprobar el código" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'El código no está bien.');
});
```

## Accesibilidad

- El grupo de celdas y la entrada toman su nombre de `label` o `aria-label`.
- Cuando el cuidador se mueve a otra celda, una región viva educada anuncia su posición, por ejemplo “Digit 3 of 6”. Para los códigos alfanuméricos anuncia “Caracter”.
- `←` y `→` se mueven entre celdas. `Home` y `End` se mueven a las primeras y últimas celdas. `Backspace` y `Delete` eliminan caracteres.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `length` | número | `6` | — | ¿Cuántos caracteres tiene el código, 1 a 12; una celda cada uno. |
| `default-value` | cadena | vacío | — | Código al que devuelve el restablecimiento del formulario; el campo comienza desde él si no hay valor. |
| `name` | cadena | vacío | — | El nombre del campo del formulario; con él se va el valor. |
| `mode` | cadena | `numeric` | `numeric`, `alphanumeric` | numeric admite dígitos y utiliza un teclado numérico. alphanumeric admite letras latinas y dígitos. charset tiene prioridad sobre este atributo. Se descartan los demás caracteres al escribir o pegar. El campo interno no utiliza pattern. El propio componente indica un código incompleto con too-short y el texto que proporcione la página. |
| `charset` | cadena | vacío | — | Alfabeto personalizado. Liste cada carácter permitido una vez, por ejemplo 23456789BCDFGHJKMNPQRTVWXY para omitir 0, O, 1 e I. Modo de anulación. Un alfabeto de sólo dígitos utiliza un teclado numérico y anuncia cada celda como un dígito. |
| `uppercase` | sí/no | ninguno | — | Convertir letras mecanografiadas y pegadas en mayúsculas antes de comprobarlas. Por ejemplo, ab12cd se convierte en AB12CD, y el teclado sugiere letras mayúsculas (autocapitalizar caracteres). Use con un alfabeto en mayúsculas para aceptar entradas minúsculas. |
| `groups` | número | `0` | — | Número de celdas por grupo, con un separador visual entre grupos. Por ejemplo, 3 da 3 + 3 y 4 da 4 + 4. Use 2 a 6, menos que la longitud del código, o 0 (por defecto) para ningún separador. Los separadores están excluidos del valor, operaciones del portapapeles y salida del lector de pantalla. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Nivel de tamaño del campo, como en sf-input (1/3, 1/2, 1, 2, 3): celdas y su texto. |
| `appearance` | cadena | `bordered` | `bordered`, `filled` | bordeados: celdas divididas por un borde; rellenas: celdas en un relleno tonal, que se vuelven bordeadas mientras el código se centra. |
| `label` | cadena | vacío | — | Firma visible; identifica el grupo y el campo. |
| `hint` | cadena | vacío | — | Texto debajo de las celdas: cuántos caracteres, de dónde viene el código. |
| `help` | cadena | vacío | — | Muestra un signo de interrogación después del texto de la etiqueta (sf-help-mark, aspecto C133; C153 (8) para el texto), igual que `help` en sf-input. Tiene el mismo tamaño que la etiqueta, un nivel por debajo del valor, y conserva la altura de la línea. El nombre accesible indica el tema («Más información: `<etiqueta>`»). El signo solo aparece si hay texto de ayuda y una etiqueta. |
| `required` | sí/no | ninguno | — | La forma requiere un código completo. |
| `disabled` | sí/no | ninguno | — | — |
| `readonly` | sí/no | ninguno | — | — |
| `invalid` | sí/no | ninguno | — | El código fue rechazado: celdas e insinuación en el color de error, aria-inválido en el campo. El host lo establece y lo limpia. |
| `error-message` | cadena | vacío | — | Se muestra en lugar de la pista mientras que no es válida, y el aria-errormessage del campo. |
| `mask` | sí/no | ninguno | — | Cada carácter se muestra como un punto; el campo es un campo de contraseña, por lo que un lector de pantalla no lee el código. |
| `value` | cadena | vacío | — | El código. Escrito como un atributo que se controla: el atributo sigue lo que la persona tipo. Se mantuvo en el modo y la longitud. |
| `aria-label` | cadena | vacío | — | Nombre del grupo y del campo, cuando no hay etiqueta visible. |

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
| `focus(options?: object)` | vacío | Enfoca la entrada nativa. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `input` | `null` | El código ha cambiado al introducir, insertar o rellenar automáticamente; el valor ya está limpio y circuncidado. `detail` no está. |
| `change` | `null` | El código fue comprometido: el campo perdió el foco con un código distinto al que tenía cuando se centró. Enviado una vez desde la entrada interna. No lleva ningún detalle. |
| `sf-input-code-completed` | `{ value: string }` | Se emite después de que el usuario complete todas las casillas, una vez por cada código completo y después de su evento input. El componente deja el envío del formulario a la aplicación. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-code>`, contrato `smart.input-code` versión `1.9.5` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un grupo. Suministrar una etiqueta o `aria-label`. Soporte de teclado: `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home`, y `End`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## Véase también

- [Campo de texto](/es/smart/forms/inputs/) — contraseña y código PIN que el usuario elige personalmente.
- [Código de confirmación en las clases](/es/components/forms/verification/) — el mismo campo en el marcado estática.
