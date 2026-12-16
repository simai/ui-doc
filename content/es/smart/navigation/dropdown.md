---
title: "Lista desplegable"
description: "Permite elegir uno o más valores de una lista que admite búsqueda, grupos y opciones en cuadrícula."
---

# Lista desplegable

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

Usa una lista desplegable para seleccionar uno o varios valores de una lista con búsqueda. Resulta práctica cuando hay demasiadas opciones para [botones de opción](/es/smart/forms/radio/) o [casillas de verificación](/es/smart/forms/checkbox/), o cuando la selección debe mostrarse como etiquetas.

Para el marcado estático sin JavaScript, consulta [listas desplegables basadas en clases](/es/components/navigation/dropdown/).

## Ejemplo

:::example {id="smart-components/dropdown/overview" label="Selección" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcado

Darle al campo un nombre, etiqueta y opciones como niño [elementos de la lista](/es/smart/content/list-item/).

```html
<sf-dropdown name="status" label="Estado" placeholder="Selecciona un estado">
  <sf-list-item value="open" text="Abierto"></sf-list-item>
  <sf-list-item value="done" text="Completado"></sf-list-item>
</sf-dropdown>
```

El valor enviado utiliza `name` (formato máquina). El usuario ve `label`. Usa `placeholder` para invitar a la selección, manteniendo la etiqueta. Usa `search-placeholder` para el campo de búsqueda dentro de la lista abierta. Por defecto, es “Search” en el idioma de la página.

Coloca `aria-label` en `<sf-dropdown>` para sobrescribir el etiquete visible por su nombre accesible. Úsalo solo cuando un adaptador requiere un nombre separado, y preserva el significado localizado de `label`. Para ocultar visualmente una etiqueta de barra de herramientas, manejarla en el diseño del toolbar compacto.

Alternativamente, pasa un array `options` como propiedad en lugar de agregar `sf-list-item` hijos.

Usa `help` para agregar un signo de interrogación al lado del etiquete sin aumentar su altura. Su nombre incluye el tema, por ejemplo: “Más información: Zona de entrega”. Usa `hint` para una línea de ayuda debajo del campo.

## Variantes

### Apariencia del campo

`appearance` • `bordered` predeterminado • [referencia de atributos](#atributos)

Usa `appearance` para elegir `bordered` (por defecto para los campos), `filled`, o `band` para un panel completo de color gris sin borde.

:::example {id="smart-components/dropdown/appearance" label="Campos con contorno y con fondo"}
:::

### Cómo se muestra la selección

`multiple`, `mode` • [referencia de atributos](#atributos)

Activa `multiple` para múltiples valores. Usa `mode="tag"` para mostrar las selecciones como etiquetas o `select` (predeterminado) para una línea de etiquetas.

En la selección múltiple, cada opción tiene un cuadro de verificación, así que el color solo no indica la selección. Un elemento con un ícono, una muestra de color o una avatar muestra ese elemento visual en lugar de su cuadro de verificación.

:::example {id="smart-components/dropdown/mode" label="Cómo se muestra la selección"}
:::

### Tamaño

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

Elige `size` de `1/2`, `1` (predeterminado) o `2` para coincidir con otros campos de formulario.

:::example {id="smart-components/dropdown/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), el campo y los elementos de la lista bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/dropdown/density" label="Normal y compacta" preview=inline}
:::

### Cuadrícula de elementos

`layout`, `columns` • [referencia de atributos](#atributos)

Usa `layout="grid"` para varios elementos por fila y configura su número con `columns`. Una red de celdas con scroll vertical dentro de la altura establecida por `--sf-dropdown--grid-height`. Cada celda coincide con un campo del mismo tamaño. Una red con su propio control de apertura es tan ancha como sus columnas. Cada celda muestra la imagen del elemento, mientras que su etiqueta permanece searchable y aparece al pasar el foco. Funciona bien para seleccionar entre muchos iconos.

:::example {id="smart-components/dropdown/grid" label="Cuadrícula de elementos"}
:::

### Grupos

`options` • [referencia de atributos](#atributos)

Agrupa elementos usando `group` en `options` o como atributo en `sf-list-item`. Elementos consecutivos con el mismo grupo aparecen bajo un mismo encabezado, dividiendo una lista larga en secciones sin repetir sus nombres.

:::example {id="components/dropdown/groups" label="Elementos agrupados"}
:::

### Control de apertura personalizado

El control estándar de despliegue se ve como un campo con borde, texto seleccionado y una flecha. Para abrir desde otro control, como un botón más en el encabezado de un grupo o un botón con ícono, colócalo en `slot="trigger"`. El despliegue gestiona la activación y deja el aspecto del control personalizado a su propietario. Luego, la lista utiliza su propia anchura.

:::example {id="components/dropdown/trigger" label="Lista desplegable con botón de icono"}
:::

## Estados

### Seleccionado

`value` • [referencia de atributos](#atributos)

Coloca `value` en el valor legible por máquina seleccionado. El campo muestra la etiqueta correspondiente.

:::example {id="smart-components/dropdown/state-selected" label="Campo con un valor seleccionado"}
:::

### Desactivado

`disabled` • [referencia de atributos](#atributos)

Establecer `disabled` para evitar abrir la lista.

:::example {id="smart-components/dropdown/state-disabled" label="Campo desactivado"}
:::

### Obligatorio

`required` • [referencia de atributos](#atributos)

Establecer `required` para requerir una selección en el formulario.

:::example {id="smart-components/dropdown/state-required" label="Campo obligatorio en un formulario"}
:::

### Ayuda junto al rótulo

`help` • [referencia de atributos](#atributos)

Coloca una guía opcional detrás del signo de interrogación después del etiquete. Actívala para leer la explicación.

:::example {id="smart-components/dropdown/help" label="Signo de interrogación junto al rótulo"}
:::

### Error

`invalid`, `error-message` • [referencia de atributos](#atributos)

Los errores coinciden con el patrón [campo de entrada](/es/smart/forms/inputs/#error). El borde utiliza el color de error (o el fondo para campos rellenos), y un mensaje del campo aparece debajo sin icono de error. El formulario controla el estado mediante `invalid` y `error-message` o `setError({message})`. Pasa un mensaje vacío para eliminarlo. En el ejemplo, presiona Guardar sin un estado, luego selecciona uno para eliminar el error.

:::example {id="smart-components/dropdown/state-error" label="Estado de error" preview=sandbox log_console=true log_open=false}
:::

## Comportamiento

### Valor y evento

La propiedad `value` devuelve un string: un valor legible por máquina, valores separados por comas para `multiple`, o un string vacío cuando no se ha seleccionado nada. Asigna un string o array de strings para seleccionar elementos coincidentes. No hay un botón claro. Configura `value = ''` para eliminar programáticamente sin un evento `change`. Asignar un nuevo array `options` vuelve a dibujar la lista y conserva las selecciones ya presentes.

Seleccionar un elemento o quitar una etiqueta emite un evento que se propaga `change`. Su `event.detail` contiene los siguientes campos.

| Campo | Contenido |
|:---|:---|
| `value` | Valor del elemento activado, o una cadena vacía después de eliminar una etiqueta |
| `label` | Etiqueta del elemento activado, o una cadena vacía después de eliminar una etiqueta |
| `values` | Todos los valores seleccionados después del cambio |
| `item` | Datos del elemento activado, o `null` después de eliminar una etiqueta |
| `root` | El elemento `<sf-dropdown>` |
| `multiple` | `true` si se activa una selección múltiple |

Como `root` es un elemento en tiempo real, `JSON.stringify(event.detail)` falla en una estructura circular. Extrae los campos de datos como `value`, `label` y `values` para almacenamiento o transmisión.

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

Lee toda la selección después de un cambio desde `event.detail.values` o `event.target.value`. Al seleccionar nuevamente el elemento actual en modo de selección única no emite `change`. En modo de selección múltiple, deselecciona el elemento y emite `change`.

Solo el componente emite `change` desde el anfitrión. Detiene el campo de búsqueda interno con `change`. Un oyente en un ancestro como un formulario también recibe eventos de otros campos, así que revisa `event.target`.

La propiedad `selectedOptions` devuelve los datos del elemento seleccionado, en la misma forma que `event.detail.item`. La propiedad `triggerText` devuelve sus etiquetas separadas por comas, coincidiendo con la visualización. En `mode="tag"`, está vacía porque las etiquetas muestran la selección.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Lista desplegable dentro de un panel o una ventana

Una lista abierta maneja `Escape`. El marcador compartido `data-sf-popover-open` en la raíz de la página indica a un panel lateral, un modal o un panel de registro que deje ese toque para la lista. El primer toque cierra solo la lista. Un segundo toque cierra el panel o diálogo que la contiene.

## Uso

### Idioma en los ajustes del perfil

En un formulario de configuraciones, usa un campo para seleccionar un idioma. Una lista searchable puede contener cualquier número de idiomas. Nombre cada uno en su propio idioma para que los usuarios los reconozcan incluso si no pueden leer la interfaz actual. `change`, llama a `SF.language.use(value)` y guarda la selección en la página. SIMAI Framework no la recuerda automáticamente.

Para el mismo campo sin código personalizado, usa [Selector de idioma](/es/smart/navigation/language/) con `mode="field"`. Llama a `SF.language.use()` y puede persistir la selección con `remember="site"`.

:::example {id="smart-components/dropdown/language" label="Idioma"}
:::

## Accesibilidad

- Da a cada lista desplegable un nombre accesible con un `label` o `aria-label` visible. Un `placeholder` solo no proporciona un nombre.
- El control de apertura es un `Tab` parada. Los teclas de flecha abren la lista y desplazan entre elementos. `Home` y `End` van al primer y último elemento. `Enter` o `Space` seleccionan. `Escape` cierra la lista y restaura el foco en su control de apertura, dejando abierta una barra lateral o diálogo circundante.
- El campo de búsqueda mantiene el comportamiento normal de `Home` y `End` cuando se edita el texto.
- Usa un botón con nombre en `slot="trigger"`. Da un control de apertura sin ícono en `aria-label`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `appearance` | string | `bordered` | `filled`, `bordered`, `band` | Aspecto del campo. bordered (predeterminado) usa el borde habitual de los campos (FM-9). filled usa un fondo de relleno. band ocupa todo el espacio con una franja gris sin marco ni esquinas redondeadas, de la altura de la cabecera de búsqueda del panel (48 px, 44 px en teléfonos), con una línea fina debajo. El texto y la flecha se alinean con los de las opciones. El fondo se oscurece al pasar el puntero, al abrir la lista y después de elegir una opción. --sf-dropdown-background-color cambia el color y --sf-dropdown-band-edge permite extender la franja más allá del espacio asignado, por ejemplo sobre el margen interior de un panel. outlined, el nombre anterior de bordered, conserva el mismo aspecto hasta el 1 de enero de 2027. El alias figura en SF.deprecations y genera un aviso en la consola una vez por página. |
| `columns` | number | `6` | — | ¿Cuántas opciones mantiene una fila en el diseño de cuadrícula. Se ignora en una lista. |
| `disabled` | boolean | false | — | — |
| `error-message` | string | vacío | — | El texto mostrado bajo el campo mientras esté inválido, en el color de error, en el estilo del mensaje del campo; es el mensaje de error del control de apertura para tecnologías de asistencia (aria-describedby, aria-errormessage). |
| `invalid` | boolean | false | — | Marca la opción como incorrecta: el borde de error (relleno: el relleno del error), aria-invalid en el control de apertura y el mensaje de error debajo del campo. No se dibuja el ícono de error. |
| `label` | string | vacío | — | — |
| `hint` | string | vacío | — | La línea de ayuda bajo el campo, como la pista de sf-input (coherencia del campo): el trazo de la pista, un paso por debajo del valor, y la descripción del control de apertura (aria-describedby); en caso de error, el mensaje de error ocupa su lugar. |
| `help` | string | vacío | — | Explicación detrás de un signo de interrogación (`sf-help-mark`) después de la etiqueta, estilizada una línea más abajo que el valor, como la etiqueta. La fila mantiene su altura. El nombre accesible del signo incluye la etiqueta. Si está vacío, oculta el signo. |
| `layout` | string | `list` | `list`, `grid` | Con list se muestra una opción por fila. Con grid se muestran varias, lo que facilita revisar colecciones extensas de glifos. En la cuadrícula se muestra la imagen. El texto de la opción sigue disponible para la búsqueda y aparece al pasar el puntero. |
| `list-width` | string | `field` | `field`, `list`, `trigger` | Anchura de la lista abierta. Con field, cubre al menos el campo y puede crecer hasta la anchura correspondiente a la opción más larga. Con list, usa el tamaño de lista --sf-popup-list-max-width, apropiado para controles estrechos como el botón de un filtro. Nunca es más estrecha que el campo ni más ancha que la pantalla. Con trigger (FF-10), los bordes coinciden con los del control de apertura, ya sea el propio campo o un control externo, como la franja de condiciones de una ventana de filtros. |
| `mode` | string | `select` | `tag`, `select` | — |
| `multiple` | boolean | false | — | Permite varios valores mientras se mantiene el orden de selección serializado. El modo etiqueta es múltiple por defecto. |
| `name` | string | vacío | — | Nombre de campo de formulario nativo para el valor de máquina seleccionado. |
| `placeholder` | string | — | — | Texto mostrado sin selección. Por defecto se localiza “No seleccionado”. El valor permanece vacío hasta que el usuario elige una opción. |
| `portal` | boolean | true | — | Fija el popup con la posición del Framework compartido (SF.Position): capa superior nativa, voltear, desplazar y altura limitada por el viewport. Habilitado por defecto; portal=" false " mantiene la lista en flujo). |
| `required` | boolean | false | — | — |
| `search` | boolean | true | — | — |
| `search-placeholder` | string | — | — | Si se deja vacío, se usa el texto del idioma de la página («Search» en inglés). |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | El paso de la escalera del campo, como sf-input (1/3, 1/2, 1, 2, 3): el campo tan alto como sf-input, sf-button y sf-button-icon en tamaño (28 / 32 / 40 / 48 / 56 en una computadora de escritorio), el valor en el texto del tamaño, la etiqueta, la ayuda y el mensaje un paso más abajo, las filas de la lista abierta como control del tamaño. |
| `width` | string | vacío | vacío, `short`, `medium`, `long` | Anchura del campo según el contenido previsto. Usa short para 20 caracteres de la escala --sf-field--width-short (fecha, número o código), medium para 28 (nombre o teléfono) y long para 44 (ruta, correo electrónico o dirección). El campo ocupa como máximo esa anchura y se reduce para caber en el contenedor. Con texto de 16 px corresponden a 160, 224 y 352 px. En modo compacto y en teléfonos, a 140, 196 y 308 px. El valor vacío, que es el predeterminado, ocupa toda la anchura del contenedor. |
| `value` | string | vacío | — | Valor de máquina seleccionado, o una lista de valores separados por comas para selección múltiple. |
| `aria-label` | string | vacío | — | — |
| `options` | array | `[]` | — | Opciones como datos en lugar de elementos hijo sf-list-item: [{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]. dot admite un color de estado (primary, tertiary, info, success, warning, error o neutral), que se muestra en un disco de 8 px de sf-dot delante del nombre. ink permite dar color al nombre; por ejemplo, error para condiciones de exclusión. Un número o una cadena sirve a la vez como etiqueta y valor. label proporciona el nombre, como en sf-input-choice y sf-input-lookup. La denominación anterior text se lee hasta el 1 de enero de 2027 y se registra en SF.deprecations. El componente padre que genera la lista desde una plantilla pasa las opciones de esta manera, ya que el desplegable retira los elementos hijo al leerlos y el padre ya no podría actualizarlos. Las opciones consecutivas con el mismo `group` comparten un encabezado que identifica el grupo sin repetirlo en cada fila. |
| `inherited-value` | string | vacío | — | Valor heredado que muestra el campo mientras no se haya elegido nada. Para selección múltiple, separa los valores con comas. Las etiquetas correspondientes se muestran con el color del texto de ayuda y una marca de valor heredado. El valor del formulario sigue vacío. Tras elegir una opción, el botón de restablecimiento vuelve al valor heredado. Solo se muestra en el modo de selección, no en el de etiquetas. |
| `inherited-text` | string | vacío | — | Se muestra el marcador mientras se aplica un valor heredado. Por defecto, se muestra el texto localizado “heredado”. |
| `reset-label` | string | vacío | — | Nombre accesible del botón que resta el valor heredado. Por defecto, “Restablecer a heredado” en el idioma local. |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `openDropdown()` | object | Abre la lista de opciones a menos que el control esté desactivado o ya esté abierto. Devuelve el elemento. |
| `closeDropdown()` | object | Cierra la lista de opciones y borra el texto de búsqueda. Devuelve el elemento. |
| `toggleDropdown()` | object | Cierra la lista cuando está abierta, la abre de otra manera. Devuelve el elemento. |
| `setError(args: object)` | object | Muestra un mensaje de error y el estado inválido, o elimina ambos con un mensaje vacío. Escribe el mensaje de error y el estado inválido y establece el error personalizado que impedirá que el formulario se envíe. Devuelve el elemento. |
| `resetToInherited()` | boolean | Devuelve el campo a su valor heredado, como hace el botón de restablecer: dispara el sf-field-reset cancelable, luego vacía su propio valor y enfoca el control. Devuelve si fue restablecido (false sin un valor heredado, sin un valor propio, mientras esté deshabilitado o de solo lectura, o cuando el evento fue previsto). |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | El seleccionado cambió; se emitió en el anfitrión. El nombre para vincular. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Se ha pulsado el botón de restablecimiento del valor heredado. Todos los campos con el contrato field-inherit versión 1 emiten el mismo evento, por lo que el formulario puede escucharlos juntos y distinguirlos por detail.tag. Se emite antes de vaciar el campo y puede cancelarse: preventDefault conserva el valor. Si continúa, el campo se vacía, emite su evento de cambio habitual, vuelve a mostrar el valor heredado y recupera el foco. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-dropdown>`, contrato `smart.dropdown` versión `1.25.3` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin bloque provisional. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Exposto como una lista desplegable. Proporciona una etiqueta o `aria-label`. Soporta `Tab`, `↓`, `↑`, `Home`, `End`, `PageDown`, `PageUp`, `Enter`, `Space` y `Esc`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## Véase también

- [Menú contextual](/es/smart/navigation/context-menu/) muestra acciones para un elemento.
- [Elemento de lista](/es/smart/content/list-item/) ofrece una opción.
- [Listas desplegables con clases CSS](/es/components/navigation/dropdown/) proporciona el mismo campo en el marcado estático.
- Receta: [Ventana con un formulario](/es/recipes/edit/dialog-form/)
