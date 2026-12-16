---
title: "Calendario"
description: "Selecciona una fecha, fecha y hora, hora del día o intervalo en un panel junto al campo o directamente en la página."
---

# Calendario

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.2]{variant=outline scheme=on-surface size=1/2}

El calendario permite elegir una fecha o un intervalo y desplazarse entre meses y años. También admite fecha y hora o solamente una hora del día. Úsalo cuando sea más fácil localizar la fecha en el calendario que escribirla. Para una entrada principalmente por teclado, basta con un [campo de texto](/es/smart/forms/inputs/).

`<sf-input-date>` utiliza los estilos del [calendario con clases CSS](/es/components/forms/datepicker/).

## Ejemplo

:::example {id="smart-components/datepicker/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

Por defecto, el componente muestra una entrada etiquetada con un icono de calendario. Abra el calendario haciendo clic o usando el teclado.

```html
<sf-input-date label="Fecha de la reunión" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` muestra la etiqueta encima del campo. Si la página ya la muestra por separado, omite `label` y pasa `aria-label`. El campo nativo recibirá el nombre accesible sin duplicar el texto visible.

`value` fija la fecha seleccionada como `YYYY-MM-DD`. El día seleccionado en el calendario está marcado por el color principal. Una vez seleccionado el día, la ventana se cierra; `close-on-select="false"` la deja abierta.

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` añade un botón de ayuda después de la etiqueta sin aumentar su altura. Al hacer clic en ella se abre la guía opcional. Su nombre accesible incluye la etiqueta, por ejemplo, “Más sobre la fecha de entrega”. Utilice `hint` para ayuda persistente debajo del campo.

:::example {id="smart-components/datepicker/help" label="Signo de interrogación junto a la etiqueta"}
:::

## Variantes

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Establecer `size` a un tamaño de campo en la escala: `1/2`, `1`, o `2`.

:::example {id="smart-components/datepicker/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Intervalo

`range`, `start-value`, `end-value` · [Referencia](#atributos)

`range` activa la selección de un intervalo. El primer clic fija el inicio y el segundo, el final. Si la segunda fecha es anterior, el componente intercambia los extremos. Ambas fechas aparecen en un solo campo, por ejemplo «01/09/2026 – 07/09/2026». Define el intervalo inicial con `start-value` y `end-value`. Para fechas en campos independientes, como la entrada y salida de un hotel, añade dos calendarios a la página.

:::example {id="smart-components/datepicker/range" label="Período de reporte"}
:::

### Días de descanso

`weekend` • por defecto a la ubicación de la página • [Referencia](#atributos)

Las fechas de fin de semana aparecen en rojo y los lectores de pantalla incluyen “fin de semana” en el nombre del día. La página local proporciona el fin de semana predeterminado: sábado y domingo para `ru`, viernes y sábado para `ar-EG`. Utilice `weekend="none"` para eliminar el énfasis de fin de semana cuando el producto los trata como días laborables. Para definir un fin de semana personalizado, list days from `0` (Domingo) to `6` (Sábado), como en `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Salida por idioma y sin fines de semana"}
:::

### Días especiales

`holidays` • por defecto vacío • [guía](#atributos)

El sitio proporciona días festivos y días reprogramados como una lista `{date, kind, name}` a través de una propiedad o atributo JSON. `holiday` y `day-off` (un día libre reprogramado) usan estilo de fin de semana, mientras que `working-day` (un día de fin de semana laborable) usan estilo de día de semana. La fecha muestra un punto bajo su número e incluye el nombre del día especial en su nombre accesible. Una línea debajo de la cuadrícula describe el día en que se encuentra, enfocado o seleccionado. El sitio suministra la lista. SIMAI Framework no envía calendarios de país.

:::example {id="smart-components/datepicker/holidays" label="Festivo, festivo trasladado y día laborable"}
:::

### Fecha y hora

`mode`, `date`, `min-time` · [Referencia](#atributos)

`mode` determina lo que el campo acepta:

- `date` (predeterminado) ________________ Fecha en el calendario; valor `YYYY-MM-DD`;
- `datetime` selecciona fecha y hora. Bajo el calendario aparece una fila para la hora y el valor se expresa como `YYYY-MM-DDThh:mm`.
- `time` selecciona solo la hora. El diálogo contiene los controles de hora, el valor se expresa como `hh:mm` y el campo utiliza el icono `schedule`.

`min-time` y `max-time` (`hh:mm`) limitan la hora en cualquier día, `minute-step` (de 1 a 60, predeterminado 1) fija un paso de minuto desde el principio de la hora: de `15` minutos de 00, 15, 30 y 45. `range` elige el período de fecha y sólo funciona en el modo `date`.

:::example {id="smart-components/datepicker/datetime" label="Fecha y hora"}
:::

### Intervalos preestablecidos

`presets`, `min-date`, `max-date` · [Referencia](#atributos)

En modo de intervalo, `presets` muestra una lista de intervalos predefinidos junto al calendario. En el atributo, separa con comas los id integrados `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month` y `last-month`. Para intervalos personalizados, asigna a `presets` un array de `{id, label, relative}` o de `{id, label, range: [from, to]}`. Los intervalos relativos parten de la fecha actual en la zona horaria del usuario y respetan el inicio de semana de la cuadrícula. Los extremos se ajustan a `min-date` y `max-date`. Si el intervalo queda vacío, se deshabilita. «Intervalo personalizado», al final, desactiva la selección rápida y devuelve el foco a la cuadrícula.

Cuando la lista no encaja junto a la cuadrícula, se convierte en una fila por encima de ella. La lista es una tabulación. Las teclas de flecha navegan por sus elementos.

:::example {id="smart-components/datepicker/presets" label="Intervalos preestablecidos"}
:::

### Calendario en línea

`input` · [Referencia](#atributos)

`input="false"` muestra el calendario directamente en la página sin una entrada o popover, por ejemplo en una barra lateral de programación.

:::example {id="smart-components/datepicker/inline" label="Calendario sin campo"}
:::

### Celdas de mes y año

`context` · [Referencia](#atributos)

`context="month"` o `context="year"` se abre directamente en la selección de mes o año. Llame a `setContext()` para hacer esto programáticamente.

:::example {id="smart-components/datepicker/context" label="Selección del mes y del año"}
:::

## Estados

### Error

`invalid`, `error-message` · [Referencia](#atributos)

`invalid` da al campo un borde de error y establece `aria-invalid="true"` en la entrada nativa. `error-message` proporciona el mensaje debajo del campo, visible sólo mientras no es válido. Eliminar `invalid` borra el borde, `aria-invalid`, y el mensaje. El host comprueba las reglas de negocio como “en o después de la fecha de inicio del contrato” y establece o borra el atributo en `change`, por ejemplo `picker.toggleAttribute('invalid', wrong)`.

:::example {id="smart-components/datepicker/invalid" label="Campo de fecha con error"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva tanto el campo como el calendario.

:::example {id="smart-components/datepicker/state-disabled" label="Campo deshabilitado"}
:::

### Solo lectura

`readonly`, `range` · [Referencia](#atributos)

`readonly` muestra y envía la fecha pero evita cambios. El usuario no puede teclear ni abrir el calendario. Los valores de rango (`range`) se seleccionan en el calendario y no se pueden teclear incluso sin `readonly`.

:::example {id="smart-components/datepicker/state-readonly" label="Campo de solo lectura"}
:::

## Comportamiento

### Entrada de fecha del teclado

Puedes escribir una fecha en el campo de fecha única. Se admite el formato `format` y también ISO: `14.10.2026` y `2026-10-14` producen el mismo valor. El texto completo debe representar una sola fecha. `YYYY` requiere cuatro dígitos y `YY` dos. El día y el mes admiten uno o dos dígitos, separados por `.`, `/`, `-`, `,` o un espacio. El año debe estar entre 1000 y 9999. Si pegas dos fechas juntas (`20.11.202630.10.2026`), introduces un año de cinco dígitos, añades texto al final, indicas un día inexistente o sales de `min-date`/`max-date`, el campo restaura el valor anterior. Una entrada incompleta no borra la fecha guardada ni se interpreta como otra fecha. Vaciar el campo elimina el valor y emite `change`. `Enter` confirma la entrada, `Space` introduce un espacio y `ArrowDown` abre el calendario. En un campo vacío se muestra el patrón de fecha del idioma de la página, por ejemplo «DD/MM/AAAA».

Imprime en el ejemplo `20.11.2026` y pulse `Enter`, y luego la fecha más allá de los límites, por ejemplo, `01.01.2027`: el campo devuelve el valor anterior. El registro muestra el evento `change`.

:::example {id="smart-components/datepicker/keyboard" label="Entrada del teclado y los límites" preview=sandbox log="change" log_console=true log_open=false}
:::

El campo de rango `start-value` y `end-value` siguen la misma regla: dos fechas no constituyen una sola fecha.

### Máscara

Los atributos `mask` y `mask-pattern`, `mask-lazy`, `mask-placeholder-char` y `mask-options` pasan a la entrada interna. Se aplican donde los usuarios pueden escribir una fecha: un campo de una sola fecha sin `readonly`. Las máscaras no afectan a la selección en campos de sólo lectura o rango.

Sin `mask-pattern`, la máscara se deriva de `format`. Cada letra representa un dígito, por lo que `DD.MM.YYYY` le da `__.__.____`. Escriba sólo dígitos y la máscara inserta los puntos. `mask-lazy` muestra marcadores de posición mientras escribe.

:::example {id="smart-components/datepicker/mask" label="Máscara de fecha" preview=sandbox log="change" log_console=true log_open=false}
:::

### Valor, formato y límites

`format` controla cómo aparecen las fechas en el campo, utilizando `DD`, `MM`, `YYYY`, y `YY`. Sin ella, la página locale determina el orden de componentes y separadores: `DD.MM.YYYY` para `ru` y `de`, `MM/DD/YYYY` para `en-US`, y `YYYY-MM-DD` para `sv-SE`. `min-date` y `max-date` selección límite. Días fuera de rango están desactivados, y meses y años fuera de rango no se pueden seleccionar. Suministrar fechas ISO fijas. Para establecer un límite relativo como mañana, calcular la fecha en la página y asignarlo al atributo.

El atributo `value` proporciona el valor inicial, igual que en un campo nativo. Si el usuario borra el texto o el código asigna `value = ''`, la fecha permanece vacía. El componente conserva ese valor vacío como `date=""` en vez de restaurar el del atributo. `value` no cambia. `date` indica el valor del componente: si se define `date`, incluso como valor vacío, tiene prioridad. `value` solo se utiliza cuando ese atributo no está presente.

### Fecha y hora

La fila de hora contiene dos controles, uno para las horas y otro para los minutos, cada uno con botones «−» y «+». Pruébalos en el ejemplo de [Fecha y hora](#fecha-y-hora). `↑` y `↓` avanzan o retroceden una hora o un intervalo de minutos. Al llegar al último valor vuelven al primero (de 23 a 00), como en el campo de hora nativo. `Home` y `End` seleccionan el primer y el último valor permitidos. También puedes escribir los dígitos: al introducir los dos de la hora, el foco pasa a los minutos. `←` y `→` mueven el foco entre ambas partes. `Enter` cierra el selector y devuelve el foco al campo. Los botones «−» y «+» quedan fuera del recorrido con `Tab` porque las flechas ofrecen la misma función.

En el modo `datetime`, elegir un día calendario preserva el tiempo mostrado o utiliza la primera vez que el día lo permite. El popover permanece abierto y el foco se mueve a horas. `Enter` o `Escape` lo cierra.

Introduce el valor en el formato especificado. En `datetime` se utiliza el formato de fecha local más ` HH:mm` (para `ru`, `DD.MM.YYYY HH:mm`). En `time` se usa `HH:mm`, donde `HH` representa las horas entre 00 y 23 y `mm` los minutos. También se admiten los formatos ISO `2026-11-05T10:30`, `2026-11-05 10:30` y `10:30`. Introduce el valor completo: una fecha escrita sin la hora no se interpreta como medianoche. Una hora fuera de los límites o incompatible con el paso restaura el valor anterior.

El valor representa la hora local que proporciona la aplicación y no incluye zona horaria. La aplicación gestiona esa zona. Si un valor guardado contiene segundos, fracciones o zona (`2026-11-15T10:30:15+03:00`), el campo toma su día y minuto; al modificarlo guarda con precisión de minutos (`2026-11-15T18:05`). Una fecha guardada sin hora en `datetime` se interpreta como medianoche. En `datetime`, `min-date` y `max-date` pueden incluir la hora (`2026-11-05T09:00`), que solo limita ese día. El formulario recibe el valor sin modificar, igual que con un campo nativo `datetime-local` o `time`.

### Mes civil inicial

El calendario se abre en el mes de la fecha seleccionada, una fecha tecleada (aplicada con `Enter` o todavía en el campo cuando el usuario hace clic o pulsa `ArrowDown`), o una fecha establecida a través de la propiedad o atributo `value`. Se abre un rango en su mes de inicio. Sin un valor, se muestra el mes actual. En cualquier caso, el mes permanece dentro de `min-date` / `max-date`. Cerrar el calendario descarta la navegación mensual manual. Utilice `month` (`0` para enero a `11`) y `year` para especificar un mes y un año para mostrar mientras el campo está vacío.

### Rango preestablecido en el evento

Al elegir un intervalo rápido, se establecen sus fechas y se muestra el mes en que termina. `detail` del evento `change` contiene `preset`: `{id, relative}` para un intervalo relativo, `{id}` para uno fijo y `null` para una selección realizada en la cuadrícula. Así, la aplicación puede guardar «últimos 7 días» en vez de las fechas concretas de hoy. Para restaurarlo, pasa el id a `preset`. Tiene prioridad sobre `start-value` y `end-value`, se calcula al dibujar el calendario y no emite eventos.

### Idioma y primer día de la semana

Los nombres de los meses y días de la semana, las etiquetas de los botones de cambio siguen el idioma del elemento más cercano desde `lang` y no sólo el documento. `locale` define el idioma claramente, por ejemplo `ru-RU`. La semana por defecto comienza como suele ser en el idioma de la página, según `Intl` del navegador: lunes para `ru`, domingo para `en-US`, sábado para `ar-EG`. `week-start` fija el primer día claramente, independientemente del idioma: desde `0` el domingo a `6` sábado (`1` lunes). El formato de la fecha en el campo también es el idioma si `format` no está marcado.

:::example {id="smart-components/datepicker/locale" label="Español, inglés y semana que comienza el domingo"}
:::

### Valor en el formulario

`input-name` (o `name` si no se ha especificado `input-name`) nombre de campo en forma. El formulario recibe la fecha ISO `YYYY-MM-DD` y no el texto del campo; el intervalo ISO 8601 `Inicio/Fin`, fecha con el tiempo `YYYY-MM-DDThh:mm`. El campo no disponible no se envía.

```html
<form action="/orders">
  <sf-input-date label="Fecha de entrega" name="delivery_date"></sf-input-date>
</form>
```

### Rangos de fechas en los teléfonos

Por debajo del punto de corte `lg`, el selector de intervalo se abre como un panel inferior. Los meses se apilan en una lista desplazable con una cabecera fija para los días de la semana. En el pie aparecen el intervalo elegido y «Listo». Basta con seleccionar los dos extremos y desplazarse entre meses. La selección es provisional hasta pulsar «Listo». Cerrar con la cruz, el fondo, `Escape` o un gesto hacia abajo conserva el intervalo anterior. Abre el [ejemplo de intervalo](#intervalo) en la vista previa para teléfono.

### Cambiar el evento

Seleccionar un día envía un evento `change` burbujeante sobre el elemento. Su `event.detail` contiene:

| Campo | Contenido |
| :--- | :--- |
| `value` | Fecha `YYYY-MM-DD` o, para un intervalo, array `[Inicio, Fin]`. |
| `formattedValue` | Fecha o rango en el formato `format` del campo |
| `range` | `true` en modo de rango |
| `preset` | Para un rango, el preset seleccionado: `{id, relative}`, `{id}`, o `null` |
| `format` | Valor del atributo `format` |
| `startValue`, `endValue` | para el período: bordes `YYYY-MM-DD` |
| `formattedStartValue`, `formattedEndValue` | Límites de rango en formato `format` |
| `mode` | Modo de campo: `date`, `datetime`, o `time` |
| `time` | `datetime` y `time`: hora `hh:mm`, `''` si no se selecciona |
| `date`, `isoValue` | Valor ISO. Para una sola fecha coincide con `value`. Para un intervalo utiliza la representación ISO 8601 `Inicio/Fin`. Mientras no se haya elegido el final, solo contiene el inicio. |

Al seleccionar el período, el evento se produce dos veces: una vez que comienza el `endValue` vacío, y otra después del final. `formattedValue` está en cada `change`.

Sólo el componente envía `change` en el elemento, una vez por cambio. La entrada interna nativa `change` y `input`, que contienen texto en formato `format`, permanecen dentro del componente. Esto impide que `event.target.value` sustituya una fecha ISO por texto de visualización. Un oyente antepasado, como uno en un formulario, también recibe `change` de otros campos y debe comprobar `event.target`.

### Valor programático y control de popover

La propiedad `value` devuelve una fecha o una matriz de límites de rango y acepta las mismas formas en la asignación. El calendario no tiene un botón claro. Borrando una fecha única envía `change`. Asignando `value = ''` elimina programáticamente la selección sin enviar `change`. La propiedad `formattedValue` devuelve la fecha en formato `format`. Para un rango, lea `formattedStartValue` y `formattedEndValue`. Estos se pueden leer en cualquier momento sin esperar a un evento. Utilice `openPanel()`, `closePanel()` y `togglePanel()` para abrir o cerrar el popover, `openPanel({options: {focusCalendar: true}})` para enfocar el día activo, y `closePanel({options: {restoreFocus: true}})` para volver al foco a la entrada.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Accesibilidad

- Dar a la entrada un `label` visible como su nombre accesible. Para un calendario en línea (`input="false"`), el mes y el año nombre del título del calendario.
- Presione `ArrowDown` en el campo para abrir el calendario y enfocar el día activo. En campos de sólo lectura y rango, `Enter` y `Space` también lo abren. En campos editables, `Enter` aplica el texto mecanografiado y `Space` inserta un espacio.
- Sin una etiqueta visible, el campo toma su nombre de `aria-label`. Sólo un día está en el orden `Tab`.
- Las teclas de flecha se mueven entre días. Las flechas horizontales se invierten en diseños de derecha a izquierda. `Home` y `End` se mueven al principio y al final de la semana. `PageUp` y `PageDown` se mueven a los meses anteriores y siguientes.
- `Escape` cierra primero la selección de mes o año, luego cierra el calendario y devuelve el foco al campo. La tecla se maneja allí. La barra lateral circundante, el diálogo o el panel de registro permanece abierto, y el texto tecleado permanece en el campo.
- Cada día es un botón con la fecha completa en su nombre accesible. Hoy tiene `aria-current="date"` y el día seleccionado tiene `aria-pressed`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `date` | cadena | vacío | — | El valor seleccionado en la forma de modo ISO es yyyy-mm-dd (date), yyyy-mm-ddth:mm (datetime) o hh:mm (time); el valor sólo se lee cuando no existe la fecha, por lo que `date=""` es un valor limpio. |
| `start-value` | cadena | vacío | — | Rango solamente: la fecha de inicio ISO. |
| `end-value` | cadena | vacío | — | Rango solamente: la fecha de finalización ISO. |
| `max-date` | cadena | vacío | — | Última fecha ISO que se puede seleccionar. Los días posteriores quedan deshabilitados. En modo datetime puede incluir la hora (yyyy-mm-ddThh:mm), que fija la hora máxima de ese día. |
| `min-date` | cadena | vacío | — | La fecha ISO más temprana que se puede elegir; los días anteriores están desactivados. En el modo datetime puede llevar una hora (aaaaa-mm-ddThh:mm), la hora más temprana en ese día. |
| `mode` | cadena | `date` | `date`, `datetime`, `time` | ¿Qué se elige: una fecha (el calendario), una fecha y una hora (el calendario y la fila de tiempo debajo de él) o una hora del día solo (la fila de tiempo). El valor es yyyy-mm-dd, yyy-mm-ddThh:mm o hh:mm, el reloj de pared como el anfitrión lo escribe. |
| `min-time` | cadena | vacío | — | fecha y hora: la hora más temprana del día que se puede elegir, hh:mm. |
| `max-time` | cadena | vacío | — | fecha y hora: la última hora del día que se puede elegir, hh:mm. |
| `minute-step` | entero | `1` | 1; a 60 | fecha y hora: los minutos que un paso se mueve, 1 a 60, contados a partir de la hora; no se toma un tiempo libre escrito. |
| `range` | sí/no | ninguno | — | Elija un inicio y un final en lugar de una fecha; solo el modo fecha. |
| `month` | entero | — | 0; a 11 | El mes que se muestra cuando el panel se abre, 0-11; por defecto al mes de la fecha elegida, de lo contrario el actual. |
| `year` | entero | — | — | El año que se muestra cuando el panel se abre; por defecto al año de la fecha elegida, de lo contrario el actual. |
| `context` | cadena | vacío | Vacio, `month`, `year` | Qué cuadrícula abre el panel: días (vacío), mes o año. |
| `week-start` | entero | — | 0; a 6 | Primer día de la semana: entre 0 y € 6 sábados (1o de lunes). Sin atributos, sigue el idioma de la página (`ru`, lunes, `en-US`, domingo, `ar-EG` sábado). |
| `weekend` | cadena | vacío | — | Los días de fin de semana se muestran en rojo y se anuncian como fines de semana. Dejar vacío para utilizar los datos de la semana local de Intl, con sábado y domingo como reserva y viernes y sábado para ar-EG. Usar ninguno para ningún fin de semana o una lista separada por comas. Domingo es 0 o 7 y sábado es 6, por ejemplo 6,7 o 5,6. |
| `locale` | cadena | vacío | — | El idioma de los nombres de mes y día; por defecto al idioma de la página. |
| `format` | cadena | vacío | — | Formato de visualización y entrada, por ejemplo DD.MM.YYYY. El texto completo debe representar un único valor. El año admite cuatro dígitos entre 1000 y 9999, HH indica las horas (00–23) y mm los minutos. Si se omite, se utilizan el orden y los separadores del idioma: DD.MM.YYYY en ru y de, MM/DD/YYYY en en-US o YYYY-MM-DD en sv-SE. datetime añade « HH:mm» al formato de fecha y time usa HH:mm. El valor se conserva en formato ISO. |
| `close-on-select` | sí/no | sí | — | Cierre el panel una vez que se elija una fecha (o un final de rango). |
| `input` | sí/no | sí | — | Dibuje el campo de texto; sin él sólo se dibuja el panel. |
| `portal` | sí/no | sí | — | Dibuja el panel al final del documento para que ningún antepasado de corte lo corte. |
| `appearance` | cadena | `bordered` | `bordered`, `filled` | Tipo de campo ° con los mismos nombres que todos los campos`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity`…): `bordered`, por defecto, campo en el marco; `filled` Rellenar un contenedor sin borde y con una línea de abajo. El valor no se lee como `bordered`. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | La escalera de campo, como sf-input 's (1/3, 1/2, 1, 2, 3): el campo es un sf-input de este tamaño. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `input-name` | cadena | vacío | — | El nombre del campo de formulario del valor; gana sobre el nombre. |
| `placeholder` | cadena | vacío | — | Marcador de posición para un campo vacío. Fechas editables predeterminadas para tokens de formato locale específicos, como MM/DD/YYYY para en-US y TT.MM.JJJ para de. Los campos de rango y sólo lectura no tienen marcador de posición predeterminado. |
| `label` | cadena | vacío | — | La etiqueta visible del campo. |
| `disabled` | sí/no | ninguno | — | Desactivar el campo y el panel. |
| `required` | sí/no | ninguno | — | Marque el campo requerido en su forma. |
| `invalid` | sí/no | ninguno | — | Dibujar el campo no válido: el borde de error y aria-inválido en la entrada nativa. Eliminarlo restaura el campo válido. |
| `error-message` | cadena | vacío | — | El mensaje bajo un campo no válido; ignorado mientras el campo es válido. |
| `hint` | cadena | vacío | — | Una pista debajo de un campo como el de `sf-input`; el director de pantalla la lee junto con el campo. Mientras el campo con error, en su lugar, puede ver `error-message`. |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `icon-start` | cadena | vacío | — | Icono al principio del campo, que dice que es una fecha (como una búsqueda en el campo de búsqueda); nombre canónico para `left-icon`. Por defecto, no existe un calendario (horas en modo de tiempo) ° índice de campo al final del campo, después de limpiar (C197). |
| `hint-icon` | cadena | vacío | — | El marcador al final del campo, como en sf-input; permanece mientras el campo no es válido. |
| `input-root-class` | cadena | vacío | — | Clases añadidas a la raíz del campo. |
| `mask` | sí/no | ninguno | — | Máscara lo que se puede teclear en el campo al formato. |
| `mask-pattern` | cadena | vacío | — | Máscara de entrada; cuando no se establece se deriva del formato, cada letra un dígito: DD.MM.AAAA da 00.00.0000, el en-US MM/DD/AAAA 00/00/0000. |
| `mask-lazy` | sí/no | ninguno | — | Mostrar los caracteres de marcadores de posición de la máscara sólo como se escriben. |
| `mask-placeholder-char` | cadena | `_` | — | El carácter que representa una posición aún no tecleada. |
| `mask-options` | cadena | vacío | — | Otras opciones de máscara como JSON, pasaron a la máscara del campo. |
| `name` | cadena | vacío | — | El nombre del campo de formulario del valor. input-name es el mismo y gana cuando ambos se establecen. |
| `preset` | cadena | vacío | — | El id de rango rápido elegido. Configurado por un host, gana sobre el valor inicial y el valor final, y un relativo se resuelve contra hoy en día en la zona horaria de la persona cuando se dibuja; nada se emite para ella. |
| `readonly` | sí/no | ninguno | — | Muestra y envía el valor sin editar. La entrada no se puede escribir, el selector no puede abrir, y un calendario en línea (input=false) rechaza las selecciones de cuadrícula. Una sola fecha normalmente acepta escribir. Un rango siempre usa la cuadrícula, que es independiente del estado de sólo lectura. |
| `value` | cadena o matriz | vacío | — | Valor en la forma de modo ISO: yyyy-mm-dd, yyyy-mm-ddth:mm (datetime) o hh:mm (time). Como la propiedad de `[start, end]` para el rango (dos fechas ISO, """ para el final no seleccionado). Atributo original: si se limpia, se mantiene vacío. |
| `open` | sí/no | ninguno | — | Si el panel está abierto. |
| `aria-label` | cadena | vacío | — | Nombre accesible para un campo de fecha o hora representado sin una etiqueta visible. |
| `presets` | lista | `[]` | — | Rangos preestablecidos en modo de rango solamente. El atributo acepta identificadores integrados separados por comas. |
| `holidays` | lista | `[]` | — | Días especiales del sitio web (C198): lista de `{date: 'YYYY-MM-DD', kind, name?}`, propiedad o JSON en el atributos. `holiday` y `day-off` (salida móvil) toman el color del fin de semana, `working-day` (sábado de trabajo trasladado), y cada día de la lista tiene un punto por número, su nombre se añade al nombre del día disponible, y una línea debajo de la cuadrícula se refiere al día bajo el índice, en el foco o seleccionado. |
| `day-marks` | objeto | `{}` | — | Marcas en los días. La propiedad acepta una función `(isoDate) -> {count?, tone?, label?} \| null` que se consulta para cada día visible o un diccionario `{'YYYY-MM-DD': {count?, tone?, label?}}`. El atributo acepta ese diccionario en JSON. Con `count` igual a 1 o sin cifra se dibuja un punto debajo del día. A partir de 2 aparece la cifra («99+» por encima de 99), en el color `tone` (por defecto, `primary`). Con `count` menor que 1 no se muestra ninguna marca. No cambia la altura del día. El nombre accesible termina en `label`, en el recuento localizado («3 eventos») o, si no hay recuento, en «hay eventos». Si los datos que consulta la función cambian, llama a `refresh()`. Asignar un diccionario o atributo nuevo actualiza las marcas automáticamente. Los días sin eventos quedan sin marca. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | ¿Qué plantilla lo dibuja. |
| `root-class` | cadena | vacío | — | Clases añadidas a la raíz del componente. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `openPanel(args: object)` | objeto | Abra la ventana emergente; opcionalmente mueva el foco en el calendario. |
| `closePanel(args: object)` | objeto | Cierra la ventana emergente; opcionalmente restaura el foco en el campo. |
| `togglePanel()` | objeto | Conmutar la ventana emergente sin cambiar el valor seleccionado. |
| `choosePreset(args: object)` | objeto | Elija un rango rápido: fije sus fechas, muestre el mes en que termina y emita cambio una vez. |
| `chooseCustomRange()` | objeto | Suelta el rango rápido y mueve el foco a la cuadrícula. |
| `refresh()` | objeto | Dibuja las etiquetas de los días de nuevo: para la función `day-marks`, que ha cambiado `applied`. |
| `setContext(context: string)` | objeto | Abrir el contexto del calendario de día, mes o año. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | Se eligió una fecha, una hora o un punto final de rango; enviado en el host. El nombre a vincular. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-date>`, contrato `smart.input-date` versión `1.18.2` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; se utiliza en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como diálogo; se necesita una firma o `aria-label`; con teclado: `Tab`, `Shift+Tab`, `Enter`, `Barra espaciadora`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp`, `PageDown`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-date` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-date` |

## Véase también

- [Campo de texto](/es/smart/forms/inputs/) al escribir una fecha es más fácil.
- [Class-based date selector](/es/components/forms/datepicker/) para el estilo de calendario en marcado estático.
- Recetas: [Finalización de la compra](/es/recipes/edit/checkout/), [Período de un informe](/es/recipes/find/report-period/)
