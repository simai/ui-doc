---
title: "Texto enriquecido"
description: "Permite escribir texto con títulos, listas, enlaces y citas. El valor es HTML limitado a los elementos permitidos."
---

# Texto enriquecido

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Este campo admite párrafos, encabezados de nivel dos a cuatro, negrita, cursiva, enlaces, listas y citas. La barra de herramientas incluye acciones de formato, deshacer y rehacer. El valor del formulario es HTML limitado a un conjunto reducido de etiquetas. Para texto sin formato utiliza un [campo multilínea](/es/smart/forms/textarea/).

El formato de texto requiere el componente Smart. Este campo no dispone de una variante con clases CSS.

## Ejemplo

:::example {id="smart-components/rich-text/overview" label="Texto de página"}
:::

## Marcado

A los polos les son necesarios la etiqueta y el nombre para el formulario:

```html
<sf-input-rich label="Texto de página" name="body"></sf-input-rich>
```

`label` suministra una etiqueta visible. Sin una, nombre el campo con `aria-label`. Utilice `hint` para una pista debajo del campo y `placeholder` para un marcador de posición que se muestra cuando está vacío. `value` acepta HTML usando las etiquetas permitidas.

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` añade un botón de ayuda después de la etiqueta sin aumentar su altura. Al hacer clic en ella se abre la guía opcional. Su nombre accesible incluye la etiqueta, por ejemplo “Más sobre la descripción del producto”. Utilice `hint` para ayuda persistente debajo del campo.

:::example {id="smart-components/rich-text/help" label="Signo de interrogación junto a la etiqueta"}
:::

## Variantes

### Apariencia

`appearance` Seleccione el tipo de campo: `bordered` *Con un marco* `filled` - con un relleno como el de [campo multilineal](/es/smart/forms/textarea/).

:::example {id="smart-components/rich-text/appearance" label="Tipos de apariencia"}
:::

### Tamaño

Establecer `size` al tamaño del campo de formulario: `1/2`, `1`, o `2`. La barra de herramientas escala con él. Sus botones e iconos son un paso más pequeños que el campo, por lo que son más grandes en `2` que en `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Tamaños"}
:::

### Altura

`rows` fija el número mínimo de líneas visibles (6 por defecto). El campo crece a medida que se escribe. `max-rows` fija el máximo; a partir de ahí el texto se desplaza dentro del campo.

:::example {id="smart-components/rich-text/rows" label="Altura"}
:::

### Longitud del texto

`maxlength`, `counter` · [Referencia](#atributos)

La regla es la misma que la del [campo multilineal](/es/smart/forms/textarea/#longitud-del-texto): el contador de signos aparece con 80 % límite, sobre el límite del contador y el marco se convierten los colores del error y el formulario no se envía y el texto no se corta. No se incluye el diseño. `counter` indica el contador para siempre.

:::example {id="smart-components/rich-text/counter" label="Anuncio del contador"}
:::

## Estados

### Error

`required` requiere texto no vacío. `invalid` y `error-message` muestran un error debajo del campo.

:::example {id="smart-components/rich-text/state-error" label="Error"}
:::

### Solo lectura

`readonly` mantiene el texto legible y seleccionable y deshabilita la barra de herramientas. El valor se envía con el formulario.

:::example {id="smart-components/rich-text/state-readonly" label="Solo lectura"}
:::

### Deshabilitado

`disabled` desactiva todo el campo y lo excluye de la presentación de formularios.

:::example {id="smart-components/rich-text/state-disabled" label="Campo deshabilitado"}
:::

## Comportamiento

### Valor

El valor es una cadena HTML usando `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote` y `br`.

- El enlace sólo tiene `href` y sólo con la dirección `https:`, `mailto:`, `tel:` o a través de un sitio web (`/es/guide/`). El enlace con otra dirección se convierte en el texto normal.
- Se eliminan otras etiquetas mientras conservan su texto. `script`, `style`, y elementos similares se eliminan junto con su contenido. `b` y `i` se convierten en `strong` y `em`.
- El texto fuera de un bloque está envuelto en `p`. Un campo vacío devuelve una cadena vacía en lugar de `<p></p>`.
- Los valores entrantes también se desinfectan. El campo muestra sólo se permite marcado, incluyendo los valores recibidos de un servidor.

Validar el valor en el servidor antes de guardar. La desinfección del lado del navegador protege a la persona que ve el campo. El almacenamiento requiere su propia validación.

:::example {id="smart-components/rich-text/cleaning" label="Limpiar el valor"}
:::

### Barra de herramientas y teclado

La barra de herramientas se encuentra en una fila por encima del texto. Proporciona niveles de párrafo y encabezado 2–4, negrita, cursiva, enlace, listas viñetas y numeradas, citas, deshacer y rehacer. Los botones relacionados se sientan cerca, con divisores delgados entre grupos. Los botones de la barra de herramientas son un tamaño más pequeño que el campo.

Al desplazarse por un texto largo, la barra permanece en el borde superior visible del campo para que los controles de formato sigan accesibles. Si la página tiene una cabecera fija, ajusta la separación superior mediante `--sf-rich-text-sticky-top`. Desplázate por el texto del ejemplo para verlo.

:::example {id="smart-components/rich-text/toolbar" label="Barra al borde superior al girar"}
:::

| Acción | En Mac | En otros sistemas |
| :--- | :--- | :--- |
| Semirrígido | ⌘ B | Ctrl B |
| Cursiva | ⌘ I | Ctrl I |
| Enlace | ⌘ K | Ctrl K |
| Deshacer | ⌘ Z | Ctrl Z |
| Repeticion | ⇧ ⌘ Z | Ctrl Mayús Z o Ctrl Y |

Editar un enlace en un pequeño popover. El campo URL y los botones se alinean a la izquierda, con Aplicar seguido de Eliminar enlace. Introduzca aplica la URL y Escape cierra el popover.

También se purifican los recuadros y los arrastres: Word y las páginas web sólo dejan un formato permitido, el texto sencillo se divide en párrafos de líneas vacías. Copia el párrafo de esta página e insúltelo en el cuadro [Ejemplo](#ejemplo): la referencia se mantendrá, los colores y los tipos de letra no.

### Barra estrecha

`overflow` • por defecto `more` • [guía](#atributos)

Cuando las herramientas ya no encajan, `more` mantiene la barra de herramientas en una línea y mueve grupos enteros y sus divisores en un menú que sigue Más. Deshacer y rehacer se mueven primero, luego las listas y citas. Niveles de texto, negrita, cursiva y enlace permanecen visibles. `overflow="wrap"` envuelve grupos a una nueva fila.

:::example {id="smart-components/rich-text/overflow" label="Campo estrecho con «Más» y salto de línea"}
:::

### Valor de formulario y eventos

El campo participa en formas como un control nativo. Su valor se presenta bajo `name`, y `form.reset()` restaura su valor inicial.

- `input` se emite una sola vez por cambio, después de limpiar el contenido: al escribir, pegar, pulsar un botón de la barra, deshacer o rehacer.
- `change` se dispara cuando el valor ha cambiado y el foco deja todo el campo. Moverse entre la barra de herramientas, la entrada de enlace y el texto permanece dentro del campo.
- Los cambios programáticos, los restablecimientos de formularios y la restauración del navegador no envían eventos.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Uso

### Noticias

Utilice un campo de texto para el título y este campo para el texto del cuerpo formateado. Cambie el texto y haga clic en Publicar. El registro debajo del ejemplo muestra el HTML enviado con el formulario.

:::example {id="smart-components/rich-text/news" label="Noticias" preview=sandbox log_console=true log_open=false}
:::

## Accesibilidad

- Proporcione un `label` visible, o nombre el campo con `aria-label`.
- La barra de herramientas es una parada `Tab`. Las teclas de flecha, `Home` y `End` se mueven entre botones. La siguiente `Tab` se mueve hacia el texto. En el texto, `Tab` deja el campo sin insertar una pestaña.
- Los botones de formato transmiten su estado con `aria-pressed`. Una acción actualmente inaplicable, como un encabezado dentro de una lista, permanece accesible y está marcada con `aria-disabled`.
- El texto y los botones encuentran al menos contraste AA en temas claros y oscuros.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | La escalera de campo, como sf-input 's (1/3, 1/2, 1, 2, 3): el marco, el relleno y el texto del mismo tamaño; los botones de la barra de herramientas un peldaño debajo (1/3 en 1/3). |
| `appearance` | cadena | `bordered` | `bordered`, `filled` | Tipo de campo: Un bloque con un marco o relleno de un campo multilineal es el mismo que el campo multilineal. |
| `overflow` | cadena | `more` | `more`, `wrap` | Lo que hace la barra de herramientas cuando las herramientas no se colocan en una sola fila (C155): `more` (predeterminado) Mantiene una línea y elimina grupos enteros con su separador de.............................................................................................................................................................................................  `wrap`, se ajusta a la línea. |
| `label` | cadena | vacío | — | El nombre visible del campo; nombra la superficie de edición. Sin ella la aria-etiqueta del host lo hace. |
| `required` | sí/no | ninguno | — | El formulario no se envía mientras el valor está vacío (valor perdido). |
| `placeholder` | cadena | vacío | — | Se muestra mientras que el campo no contiene texto; dicho como aria-placeholder. |
| `hint` | cadena | vacío | — | La línea debajo del campo; describe la superficie de edición. |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `name` | cadena | vacío | — | El nombre del formulario el valor se envía debajo. |
| `rows` | número | `6` | — | Las pocas líneas que muestra el área de texto; crece con el texto. |
| `max-rows` | número | — | — | La mayoría de las líneas antes de que el texto se desplace hacia el interior. Desactivar significa que no hay tapa; un valor debajo de las filas es filas. |
| `maxlength` | número | — | — | Longitud máxima del texto excluyendo el marcado, como con sf-input-textarea. El contador aparece al 80% del límite. Por encima de él, el contador y el borde toman el color de error y el campo se vuelve inválido (demasiado largo), bloqueando la presentación. El texto permanece intacto. Desconfigurado significa que no hay límite ni contador. |
| `counter` | sí/no | ninguno | — | Con maxlength: el contador se muestra siempre, no solo cuando se alcanza el 80 % del límite. |
| `disabled` | sí/no | ninguno | — | No editable, no focalizable y no enviado con el formulario; un fieldset desactivado hace lo mismo. |
| `readonly` | sí/no | ninguno | — | Leer y seleccionar, pero no cambiar; la barra de herramientas está desactivada, se envía el valor. |
| `invalid` | sí/no | ninguno | — | Solución de la página: apariencia del error y aria-invalid, bajo el campo — error-message. |
| `error-message` | cadena | vacío | — | Se muestra en lugar de la sugerencia mientras el campo tenga error. |
| `value` | cadena | vacío | — | HTML del subconjunto p, h2, h3, h4, fuerte, em, a[href], ul, ol, li, blockquote, br; href sólo https:, mailto:, tel: o un /path en el sitio. Limpio cuando se da y como se edita; "" cuando no hay texto. |
| `aria-label` | cadena | vacío | — | Nombre accesible para un campo dibujado sin etiqueta visible; nombra la superficie de edición. Gana una etiqueta visible. |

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
| `runCommand(command: string)` | sí/no | Ejecuta un comando de barra de herramientas sobre la selección actual: párrafo, encabezado-2, encabezado-3, encabezado-4, negrita, cursiva, enlace (abre el editor de enlaces), lista viñeta, lista numerada, cotización, deshacer, rehacer. El resultado se limpia, se graba para deshacer y se dice con entrada. Devuelve si se ejecuta (falso mientras está desactivado o sólo de lectura). |
| `undo()` | sí/no | Pasos atrás un estado limpio y dice entrada; falso cuando no hay nada que deshacer. |
| `redo()` | sí/no | Pasos adelante un estado limpio y dice entrada; falso cuando no hay nada que rehacer. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `input` | `null` | El texto ha cambiado al editarse: entrada, inserción, arrastrar, botón del panel, cancelación o repetición; una vez por cambio. |
| `change` | `null` | El valor está aceptado: el hombre se ha ido del campo al cambiar el texto. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-rich>`, contrato `smart.input-rich` versión `1.11.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un campo de texto. Suministrar una etiqueta o `aria-label`. `Tab` se mueve a la barra de herramientas (una parada), luego en el texto y fuera del campo. `←`, `→`, `Home`, y `End` navegar por los botones de la barra de herramientas. `Ctrl/Cmd+B` y `Ctrl/Cmd+I` alternar en negrita e cursiva, `Ctrl/Cmd+K` abre la entrada de enlace, `Ctrl/Cmd+Z` deshacer y `Ctrl/Cmd+Shift+Z` y `Ctrl/Cmd+Y` redo. En la entrada de enlace, `Enter` aplica la dirección y `Esc` cierra la entrada. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-rich` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-rich` |

## Véase también

- [Campo multilínea](/es/smart/forms/textarea/): texto sin formato.
