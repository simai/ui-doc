---
title: "Botón de copia"
description: "Copia un valor o el texto de un elemento, confirma el resultado con una marca de verificación y lo anuncia al lector de pantalla."
---

# Botón de copia

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

El botón de copia pone el valor de clave, orden, enlace de archivo y muestra que todo ha funcionado: el icono en un momento se convierte en una casilla, y el director de pantalla escucha "Copiado " . Donde el botón no está disponible, el botón selecciona el texto para que el hombre lo copie.

Para marcado estático sin JavaScript, consulta las [clases de copia](/es/components/actions/clipboard/).

## Ejemplo

Haga clic en el botón junto al valor: el valor se insertará en el botón de intercambio, el icono en un momento se convertirá en una casilla. Lo que se copia, puede verse en el registro con un ejemplo; escriba en cualquier campo para comprobarlo.

:::example {id="smart-components/copy-button/overview" label="Conexión" preview=sandbox log_console=true log_open=false}
:::

El botón necesita una fuente de texto y el nombre                  , así es como funciona la línea con el comando:

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Copiar comando"></sf-button-copy>
```

## Cuándo usarlo

- ** Valor que se traslada a otro lugar**: clave, identificador, orden, enlace de grabación.
- ** El valor es largo o incómodo para la selección** - - es incómodo copiar el ratón.
- ** El nombre dice que se copia.** "Copiar orden de archivo " en lugar de " Copiarlo si hay varios botones en la pantalla.

## Cuándo evitarlo

- **Si el valor debe abrirse**, usa un [enlace](/es/smart/content/reference-link/) o un [botón](/es/smart/actions/buttons/) con la dirección de destino.
- ** Un pequeño valor en el texto** , número, nombre, palabra: es fácil de distinguir, el botón sólo añadirá ruido.
- **Para código dentro del texto**, activa la copia al pulsar en el contenedor (`data-sf-code-copy`, véase [Copiar código en línea](/es/guide/functions/actions/code-copy/)). Así se evita añadir otro botón.

## Tareas habituales

### ¿Qué copiar?

`value`, `target` · [Referencia](#atributos)

Define el origen con uno de estos atributos: `value` contiene el texto literal y `target="#id"` identifica el campo cuyo valor se copiará o el elemento cuyo texto se copiará. Los tres botones del ejemplo usan `target` para copiar exactamente lo que se ve. Usa `value` si el valor no se muestra entero:

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Copiar" label="Copiar comando"></sf-button-copy>
```

Ambos atributos se leen en cada copia, por lo que el nuevo valor basta para asignar la característica `button.value = …`. Asignar inmediatamente y `value` y `target` htm error.

### Valor del campo en su totalidad

`target` · [Referencia](#atributos)

El botón al final del campo de `target="#id"` del campo copia su valor completo, incluso si sólo se ve una parte del campo. Por ejemplo, el ejemplo de " x" es lo que ha llegado al escudo.

:::example {id="smart-components/copy-button/field" label="Valor del campo" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloque de código sin números de línea

`target` · [Referencia](#atributos)

Si `target` apunta a un bloque de código, sólo aparece el texto del código en el temporizador: los números de línea, si están activados, permanecen en la pantalla. Aquí se quita el sombrero (`data-chrome="none"`) del bloque y el botón está sobre él.

:::example {id="smart-components/copy-button/code" label="Bloque de código" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

La unidad de código con su sombrero, el botón de copiar el código, ya tiene el segundo.

### Algunas botones junto unos a otros

`label` · [Referencia](#atributos)

Cuando los botones son múltiples, cada uno tiene su propio nombre: el distribuidor de pantalla los lee en una lista y el nombre de cada uno lo copia.

:::example {id="smart-components/copy-button/names" label="Nombres de botones" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Cualquier botón con atributo

`data-sf-copy`, `data-sf-copy-target`

El botón `<button>` , `sf-button` o `sf-button-icon` puede copiar el botón `data-sf-copy="texto"`, o `data-sf-copy-target="#id"`, no es necesario en una clase aparte. La respuesta es la misma que el botón de copiado: una aguja de dos segundos, una copia para el distribuidor de pantalla y, cuando el navegador no esté disponible, el texto seleccionado y la tecla de acceso rápido. Tome el elemento cuando el botón ya esté disponible y deba verse como vecino: con una firma en una serie de acciones o con un icono en la barra de tabla.

:::example {id="smart-components/copy-button/attribute" label="Botones con atributo" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Copiar el número de orden" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Copiar el comando de instalación" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

El botón comunica el resultado mediante `sf:copy-success` (`text`, `method`) o `sf:copy-error` (`code`), como se muestra en el registro bajo el ejemplo. Dale un nombre que identifique qué copia.

Para añadir la copia a un campo, una tabla o un bloque de código y gestionar la denegación de acceso al portapapeles, consulta la [receta de copia](/es/recipes/notify/copy/).

## Aspecto visual

### Apariencia

`appearance` • por defecto `ghost` • [guía](#atributos)

La vista muestra lo visible que es el botón junto al valor.

:::example {id="smart-components/copy-button/appearance" label="Tipos de apariencia" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `ghost` | sin fondo y marco hasta que lo describan: cerca de un valor en línea, tabla, gorro |
| `outline` | al lado del campo de entrada |
| `tonal` | acción destacada individual |

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño del botón de un campo o de un texto se acerca al botón de un campo y un botón del mismo tamaño: el botón `1` de la misma altura. En un ejemplo de botón con un marco para mostrar la altura.

:::example {id="smart-components/copy-button/sizes" label="Tamaños" preview=inline}
:::

En el área densa (`data-sf-density="compact"`), el botón se reduce un paso más; no se instale manualmente un tamaño menor.

### Ícono y etiqueta

`icon`, `success-icon`, `text` • Valor predeterminado: `icon="content_copy"` • [Referencia](#atributos)

El icono dice que se copia y la etiqueta hace que el acto sea visible. El icono después de copiar es visible cuando se pulsa el botón.

:::example {id="smart-components/copy-button/icons" label="Ícono y etiqueta" preview=inline}
:::

| Atributo | ¿Qué proporciona? |
| :--- | :--- |
| `icon` | Icono en paz: `link` para referencia, `key` para clave |
| `success-icon` | icono después de copiar, por defecto `check` |
| `text` | etiqueta visible junto al icono |

## Estados

### Resultado

`success-text`, `error-text`, `duration` • Valor predeterminado: `duration="2000"` • [Referencia](#atributos)

Después de copiar el icono, se cambia temporalmente, y el mensaje se anuncia para el distribuidor de pantalla. Pulse el botón en el ejemplo.

:::example {id="smart-components/copy-button/result" label="Resultado" preview=sandbox log_console=true log_open=false}
:::

`success-text` y `error-text` ° sus propias palabras de mensaje, `duration` ○ cuantos milisegundos tiene el resultado. mientras se copia, la repetición no funciona.

Si el navegador deniega el acceso al portapapeles, por ejemplo en un iframe sin permiso de escritura, el botón selecciona el texto y muestra «Texto seleccionado: pulsa Ctrl+C» (⌘C en Mac). El aviso permanece mientras se muestra el resultado y el lector de pantalla lo anuncia sin interrumpir. No desplaza los elementos contiguos (véase la [receta](/es/recipes/notify/copy/#el-navegador-ha-denegado-el-acceso-al-portapapeles)).

## Uso desde JavaScript

### Eventos

`sf-button-copy-copied`, `sf-button-copy-copy-failed` · [Referencia](#eventos)

El botón indica qué se ha copiado o por qué ha fallado. Puedes ver los eventos en el registro bajo el [ejemplo](#ejemplo).

| Evento | `detail` |
| :--- | :--- |
| `sf-button-copy-copied` | `text` x texto copiado, `method` x copiado |
| `sf-button-copy-copy-failed` | `code`: `empty_source`, `missing_target`, `ambiguous_source` o `denied` |

El método `copy()` copia del código de la misma forma que pulsa.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Accesibilidad

`label` es el nombre del botón: ¿Qué copia exactamente? Por omisión, copiar. Si los botones son múltiples, llámelos cada uno, de lo contrario, el motor de pantalla no los distinguirá.

En el botón `text`, el nombre comienza con una firma visible: a `text="Copiar"` `label="Copiar comando"` y no a & copiar la orden. Así la persona que controla la voz llama al botón una palabra que ve.

El botón sólo tiene un icono de firma visible: el nombre de `label` muestra la pista SIMAI Framework al dirigir y cambiar desde el teclado, pulsar y `Escape` lo ocultan. No hay una pista para tocar: donde el hombre sucio necesita un nombre, haga `text`. El resultado es cortés, sin interrumpir.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `value` | cadena | vacío | — | Texto que se copia. |
| `target` | cadena | vacío | — | Origen del texto: `#id` identifica un campo (copia su valor) u otro elemento (copia su texto). Para un bloque de código se omiten los números de línea. No se puede combinar con `value`. |
| `text` | cadena | vacío | — | Firma el botón; sin él, sólo se ve el icono. |
| `label` | cadena | vacío | — | Nombre del botón para el vector de pantalla: ¿Qué copia, por ejemplo, " Copiar orden " . Por omisión, & copiar. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Escalón de la escalera de control: `1` por defecto x escalón de campo y botones al lado de él (C22). En la línea de texto, haga clic en el valor (`size="1/2"` al lado del texto `1/2`:32, icono 20; `1` al lado del texto `1`:40, icono 24); en la fila de botones o en el campo, el tamaño de la línea; la densidad cambia con la línea (C103). |
| `appearance` | cadena | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost` (predeterminado) ○ sin relleno, relleno bajo el índice; `outline`; `tonal`; `plain` ○ Botón simple (C201): sin abrigo en cualquier estado, el icono `on-surface-variant` , `on-surface` bajo el índice, `primary` a presión, x para copiar dentro de otro elemento (bloque de código, cadena de valor); la copia de texto no tiene vista `plain`, se dibuja `ghost` . `link` Ö antiguo nombre `ghost` (C15), se lee como `ghost` hasta 2027-01-01. |
| `icon` | cadena | `content_copy` | — | Ícono antes del clic, por ejemplo `link` o `key`. |
| `success-icon` | cadena | `check` | — | Ícono después de la copia, durante `duration`. |
| `success-text` | cadena | vacío | — | Sus palabras sobre la copia de buena suerte son vacías. |
| `error-text` | cadena | vacío | — | Sus palabras cuando no se puede copiar. |
| `duration` | entero | `2000` | desde 0 | ¿Cuántos milisegundos ves el resultado de la copia? |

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
| `copy()` | objeto | Copiando como si estuviera pulsando; mientras se copia, no haría nada. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | El texto entró en el botón de intercambio: `text`, que se copia, `method`, como: `native`, ○ a través del navegador, `legacy`, es una opción de navegador. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | La copia ha fallado: `empty_source` indica que no hay texto, `missing_target` que no existe el elemento de `target`, `ambiguous_source` que se han especificado tanto `value` como `target` y `denied` que el navegador ha denegado el acceso al portapapeles. En este último caso el botón selecciona el texto para copiarlo con Ctrl+C. |

### Variables

Variaciones públicas: el nombre es estable, el valor se pone en el elemento o en cualquier antepasado.

| Variable | Qué define |
| :--- | :--- |
| `--sf-copy-button-display` | Como el botón está en la fila: valor `display`. |
| `--sf-copy-button-vertical-align` | Alinear el botón en la línea de texto: valor `vertical-align`. |
| `--sf-copy-button-pending-opacity` | La transparencia del botón mientras se copia. |
| `--sf-copy-button-success-color` | El color de la placa y la etiqueta después de copiar correctamente. |
| `--sf-copy-button-error-color` | El color del icono y la etiqueta cuando no se pudo copiar. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-button-copy>`, contrato `smart.button-copy` versión `1.7.8` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Probable: puede cambiar en los siguientes números; trabaja en el Estudio, pero no se ha comprobado aún en los productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como botón; se desea firmar o `aria-label`; del teclado: `Tab` , `Enter` , `Barra espaciadora`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## Véase también

- [Receta de copia](/es/recipes/notify/copy/): campo con una clave, bloque de código, fila de tabla y acceso denegado por el navegador.
- [Copiar](/es/components/actions/clipboard/) con clases CSS sin el componente Smart.
- [Botones](/es/smart/actions/buttons/)
- [Botones de icono](/es/smart/actions/icon-buttons/)
