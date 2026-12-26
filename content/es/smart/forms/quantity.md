---
title: "Cantidad"
description: "Permite escribir un número o ajustarlo con los botones «−» y «+» dentro de los límites y con el incremento configurados."
---

# Cantidad

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Este campo permite ajustar una cantidad pequeña en pasos: unidades en una cesta, número de invitados o registros por página. Puedes escribir el número o utilizar los botones «−» y «+». El control respeta los límites definidos.

Para marcado estático sin JavaScript, consulta [Cantidad con clases CSS](/es/components/forms/quantity/).

## Ejemplo

Cambia la cantidad en el carrito para volver a calcular el total de línea y el total del pedido. Para el bolígrafo, el límite superior es el stock restante y el botón «+» está desactivado en ese límite. En el límite inferior, «−» se convierte en una papelera (`removable`): púlsala y la línea saldrá del carrito, y un mensaje ofrecerá «Deshacer». El registro de abajo muestra los eventos.

:::example {id="smart-components/quantity/overview" label="Canasta" preview=sandbox log_console=true log_open=false}
:::

Dele al campo una etiqueta, un nombre de formulario y límites.

```html
<sf-input-quantity label="Visitantes" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## Cuándo usarlo

- **Pequeños números enteros ajustados en pasos**, tales como artículo, invitado, o cuenta de asientos, o registros por página.
- **Números con límites conocidos**, como 1 hasta el stock disponible o 5 a 100.

## Cuándo evitarlo

- **Una cantidad de dinero, una longitud, o el peso de una persona.** Los usuarios suelen introducir el número entero directamente. Utilice un [campo de texto](/es/smart/forms/inputs/#tipo-de-valor) con `input-type="number"`.
- **Un valor mejor seleccionado visualmente en una escala**, como volumen o un rango de precios. Use un [slider de rango](/es/smart/forms/range-slider/).
- **Varias opciones conocidas.** Use [botones de radio](/es/smart/forms/radio/).

## Tareas habituales

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` añade un botón de ayuda después de la etiqueta sin aumentar su altura. Al hacer clic en ella se abre la guía opcional. Su nombre accesible incluye la etiqueta, por ejemplo “Más sobre los artículos por paquete”. Utilice `hint` para ayuda persistente debajo del campo.

:::example {id="smart-components/quantity/help" label="Signo de interrogación junto a la etiqueta"}
:::

### Límites e incremento

`min`, `max`, `step`, `page-step` • por defecto `step="1"` • [guía](#atributos)

Los límites acotan el valor introducido. Si el número queda fuera del intervalo, se ajusta al límite correspondiente. El paso indica cuánto cambian el valor los botones «−» y «+» y las flechas. `page-step` define el incremento para `PageUp` y `PageDown` (diez pasos por defecto).

:::example {id="smart-components/quantity/bounds" label="Paso y año"}
:::

`grouping="false"` muestra dígitos sin un separador de miles. Úselo por un año o código, como en el segundo campo.

### Valores decimales

`step`, `precision` · [Referencia](#atributos)

El paso determina el número de decimales. Por ejemplo, `0.25` da dos. Establecer `precision` para especificar la precisión explícitamente. Con cero decimales, el campo impide la entrada de un separador decimal.

:::example {id="smart-components/quantity/decimals" label="Peso y escala"}
:::

Escribir `value` con un punto decimal, como en `2.5`. El campo muestra el número utilizando el decimal de la página y miles de separadores. El formulario recibe un punto decimal y ningún separador de agrupamiento independientemente del formato de visualización.

### Valor heredado

`inherited-value`, `inherited-text`, `reset-label` · [Referencia](#atributos)

Un valor heredado se aplica hasta que el campo tenga su propio valor, por ejemplo, una configuración heredada de una sección de origen. Un campo vacío lo muestra en el color de pista con una etiqueta “hereda” y lo omite de la presentación de formulario. Introduzca un número y haga clic en Reset para restaurar el valor heredado.

:::example {id="smart-components/quantity/inherited" label="Grabaciones en la página"}
:::

## Aspecto visual

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Coincidir el tamaño del campo con los botones y otros campos de la misma fila. Cada campo tiene la misma altura que un botón de su tamaño.

:::example {id="smart-components/quantity/sizes" label="Tamaños"}
:::

La página controla el ancho. Los ejemplos usan un ancho adecuado para el número en lugar de llenar toda la columna.

## Estados

### Al alcanzar un límite

`min`, `max` · [Referencia](#atributos)

En un límite, el botón que se movería más allá se deshabilita.

:::example {id="smart-components/quantity/state-bound" label="En las fronteras"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

El valor permanece visible y se envía con el formulario. Los botones y las teclas no pueden cambiarlo.

:::example {id="smart-components/quantity/state-readonly" label="Solo lectura"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

El valor permanece visible pero no se puede cambiar y se omite en la presentación del formulario.

:::example {id="smart-components/quantity/state-disabled" label="Campo deshabilitado"}
:::

### Error

`invalid`, `error-message` · [Referencia](#atributos)

Un error indica un valor inaceptable incluso cuando cae dentro de los límites del campo, por ejemplo si el stock ha caído por debajo de la cantidad solicitada. El mensaje reemplaza la pista y el campo recibe `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="Cantidad superior a las existencias"}
:::

## Uso desde JavaScript

### Valor y eventos

`value` · [Referencia](#eventos)

La propiedad `value` devuelve un número o `null`.

| Evento | Cuándo se emite |
| :--- | :--- |
| `input` | El valor ha cambiado: al escribir, cuando el texto representa un número distinto. Al pulsar un botón o una tecla, se emite por cada paso. |
| `change` | El valor se compromete: después de escribir (en `Enter` o desenfoque), una vez por botón, o en una tecla. |
| `sf-field-reset` | La persona pulsó reiniciar al valor heredado. |

Los eventos `detail` de `input` y `change` incluyen `value`, `text`, `name` y `source`, que identifica la fuente del cambio. El registro debajo del [ejemplo](#ejemplo) muestra estos eventos.

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()`, y `stepDown()` cambiar el número programáticamente sin enviar eventos. Utilice `setError()` para mostrar o borrar un error.

## Accesibilidad

- El campo es un `spinbutton` con `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, y un `aria-valuetext` con formato local. Dale un nombre usando `label` o `aria-label`. En el ejemplo del carrito, cada campo utiliza `aria-label` para nombrar su producto porque no tiene etiqueta visible.
- `↑` y `↓` cambian el valor en un paso. `PageUp` y `PageDown` lo cambian en diez pasos. `Home` y `End` llevan a los límites. `Enter` confirma lo escrito y `Escape` lo descarta.
- Menos y más son botones nativos llamados “Valor de disminución” y “Valor de aumento”. Anular estos nombres con `decrement-label` y `increment-label`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `name` | cadena | vacío | — | El nombre del formulario: una entrada oculta envía el valor con un punto y sin agrupación (`2567.50`), lo que sea que la caja muestra. La caja en sí no tiene nombre. |
| `label` | cadena | vacío | — | La etiqueta de campo por encima de la caja; nombra el botón de giro. La ranura `label` toma el marcado en su lugar. |
| `hint` | cadena | vacío | — | Ayuda texto bajo el campo; ranura `hint` toma marcado en su lugar. |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `placeholder` | cadena | vacío | — | Se muestra en la caja vacía. |
| `min` | número | — | — | Borde inferior: se apaga, el Home pasa a él, el valor menor que se introduce cuando se confirma se mantiene y se muestra por error de campo. No hay límite vacío; sin frontera o desde el borde inferior a cero, se puede introducir menos. |
| `max` | número | — | — | El límite superior: “+” está deshabilitado en él, Fin va a él, un valor tecleado por encima de él se baja a él en commit. Vacío para ninguno. |
| `step` | número | `1` | — | Qué tan lejos “−”, “+”, ArrowUp y ArrowDown mueven el valor. Un número positivo; cualquier otra cosa es 1. Sus decimales son los dígitos del campo a menos que `precision` diga lo contrario. |
| `page-step` | número | — | — | Qué tan lejos PageUp y PageDown mueven el valor; diez pasos cuando están vacíos. |
| `precision` | entero | — | 0; a 20 | Los dígitos después de la marca decimal, mostrados y mantenidos; vacíos los toma de `step` (0.25 tiene dos). Sin ninguno, una marca decimal no puede ser tecleada. |
| `grouping` | sí/no | sí | — | Agrupar miles de lenguajes de la página (“2,567”); `grouping="false"` escribe los dígitos juntos, durante un año o un código. |
| `appearance` | cadena | `bordered` | `bordered`, `filled` | Apariencia del campo, equivalente a `appearance` en sf-input (C283). `bordered` (predeterminada) dibuja un borde. `filled` utiliza el fondo del contenedor y una línea inferior, sin borde exterior, como sf-input--filled y el componente con clases sf-quantity--filled. |
| `steppers` | cadena | `sides` | `sides`, `none` | Variante (C53). `sides` coloca «−» y «+» a ambos lados del número. Úsala para cantidades que se suelen ajustar en pocos pasos, como unidades de una cesta, invitados o registros por página. `none` utiliza un campo numérico sencillo para introducir un valor preciso, como año, peso o precio. Las flechas, RePág/AvPág e Inicio/Fin conservan sus funciones. |
| `unit` | cadena | vacío | — | Unidad después del número dentro del campo, en un color silenciado, como kg, %, o $. El spinboton anuncia la unidad con el valor, por ejemplo "2,5 kg". |
| `digits` | entero | — | de 1; a 20 | ¿Cuántos caracteres tiene el lugar del número? Vacío: el más largo de min, max, el valor y el valor heredado en los decimales del campo, al menos 2, y 6 sin máx. Una columna de campos da cada uno el mismo número para que la columna sea recta. |
| `locale` | cadena | vacío | — | El idioma en el que el número se lee y se escribe; unset, la página (`lang`), por lo que la marca decimal es una coma en una página rusa. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | La escalera de campo, como sf-input 's (1/3, 1/2, 1, 2, 3): el marco, las escaleras y el número del mismo tamaño. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `required` | sí/no | ninguno | — | El campo debe contener un número: se requiere la casilla, por lo que un formulario no se enviará mientras esté vacío. |
| `disabled` | sí/no | ninguno | — | Se muestra y no se cambia: la caja y ambas escaleras están deshabilitadas, y la entrada oculta no se envía. |
| `readonly` | sí/no | ninguno | — | Se muestra y no se cambia: la caja es de sólo lectura, las escaleras están desactivadas, las teclas no pisan. |
| `invalid` | sí/no | ninguno | — | El estado de error: el borde y el mensaje toman el color de error y la caja lleva aria-inválida. |
| `error-message` | cadena | vacío | — | El error mostrado en lugar de la pista mientras que el campo no es válido; ranura `error` toma marcado en su lugar. |
| `decrement-label` | cadena | — | — | Nombre accesible del botón menos. Predeterminado para “Disminuir valor” en el idioma de la página. |
| `increment-label` | cadena | — | — | Nombre accesible del botón «+». Si se omite, se utiliza el idioma de la página («Aumentar el valor» en español e «Increase value» en inglés). |
| `removable` | sí/no | ninguno | — | Modo de eliminación de una línea de la cesta. En el límite inferior, «−» pasa a mostrar una papelera en el mismo botón, con el mismo color gris y su posición en el orden de Tab. Al pulsarla, o al escribir «0» y pulsar Intro cuando 0 es inferior a `min`, se emite el evento cancelable `sf-input-quantity-remove` (`detail` contiene `{value, name, source}`; consulta «Eventos»). Mantener «−» pulsado se detiene en el límite. Para quitar la línea hace falta otra pulsación. La página elimina la línea y ofrece «Deshacer». Este modo requiere un límite inferior y está desactivado por defecto. |
| `remove-label` | cadena | — | — | El nombre de la canasta disponible en modo de eliminación (C122). Sin configurar el texto en el idioma de la página (&quot; Eliminar &quot;, &quot; Remove &quot;); la canasta de la tienda escribe &quot; Eliminar &quot;. |
| `aria-label` | cadena | vacío | — | El nombre accesible del botón cuando no se dibuja ninguna etiqueta dentro del campo: un formulario que imprime la etiqueta al lado (los renderizadores de campo de Framework) nombra el campo sin una segunda etiqueta visible. |
| `value` | cadena | vacío | — | El número que contiene el campo, escrito con un punto (`2567.5`); vacío para ninguno. La propiedad lee un número o nulo y toma un número, texto numérico o nulo. Redondeado a los dígitos del campo. Establecer desde código no dispara nada. |
| `inherited-value` | cadena | vacío | — | Lo que el campo cae mientras no tiene un número propio -- un valor predeterminado de una configuración padre. Se muestra en la caja vacía en la tinta del marcador de posición con un marcador “heredado”, nunca como el valor: el valor del formulario permanece vacío. Una vez que el campo tiene un número propio, un botón de reinicio lo devuelve aquí. |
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
| `clear()` | objeto | Vacíe el campo del código; lo mismo que setValue(null). Devuelve el elemento. |
| `stepUp(args?: object)` | objeto | Mover el valor hacia arriba por los pasos `count` (1 por defecto), mantenidos por los límites, como stepUp() de un campo nativo. No dispara nada. Devuelve el elemento. |
| `stepDown(args?: object)` | objeto | Mueva el valor hacia abajo por los pasos `count` (1 por defecto), mantenidos por los límites. No dispara nada. Devuelve el elemento. |
| `setError(args: object)` | objeto | Mostrar un mensaje de error y el estado no válido, o borrar ambos con un mensaje vacío. Escribe mensaje de error e inválido. Devuelve el elemento. |
| `setValue(value: number\|string\|null)` | objeto | Asigna el valor desde el código: un número, una cadena numérica con punto decimal o null si no hay valor. Se redondea a los decimales del campo sin ajustarse a los límites. La asignación mediante código no emite eventos de cambio. Devuelve el elemento. |
| `resetToInherited()` | sí/no | Devuelve el campo a su valor heredado, como lo hace el botón de reinicio: sf-field-reset primero (cancelable), luego introduce y cambia. Devuelve si se reinicia. |
| `getInputElement()` | objeto o vacío | Devuelve el cuadro de texto del botón de giro, o nulo antes de renderizar. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | El valor fue comprometido: una vez por cambio que la persona hizo -- una confirmación de texto tecleado (Entrar o salir de la caja), una prensa paso a paso (una para una ejecución completa), una clave, un reinicio. Un evento personalizado en el host; el cambio propio de la caja no deja el host. Una confirmación que sólo reescribe el texto no dispara nada. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | El valor se movió: mientras tecleaba, cada vez que el texto se lee como un número diferente; en cada paso de una escalera o una tecla; antes de cada cambio cuyo valor aún no se ha reportado. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | La persona pulsó «resetear a heredable». Este evento es común para todos los campos: la forma los detecta inmediatamente y los distingue según `detail.tag`. Llega hasta la limpieza; `preventDefault()` conserva el valor. De lo contrario, el campo se limpia, envía un `change` normal, vuelve a mostrar el valor heredable y obtiene el foco. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122. En modo de eliminación, solicita quitar la fila al pulsar la papelera o escribir «0» y confirmar con Intro. La eliminación corresponde a la página. Si no se cancela la solicitud tras introducir «0», se restaura el valor anterior. Si se cancela, se acepta «0» como cualquier valor fuera de los límites y el campo muestra el error. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-quantity>`, contrato `smart.input-quantity` versión `1.13.2` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Suministrar una etiqueta o `aria-label`. Soporte de teclado: `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter` y `Esc`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## Véase también

- [Control deslizante](/es/smart/forms/range-slider/): elegir un valor en una escala.
- [Campo de texto](/es/smart/forms/inputs/) para un número introducido sin botones.
- [Campo de cantidad basado en clases](/es/components/forms/quantity/) para el mismo control en el marcado estático.
- Recetas: [Finalización de la compra](/es/recipes/edit/checkout/)
