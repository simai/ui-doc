---
title: "Carga de archivos"
description: "Permite seleccionar o arrastrar archivos y muestra el progreso de cada transferencia."
profile: reference
---

# Carga de archivos

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

La zona de carga permite seleccionar uno o varios archivos en el selector del sistema o arrastrarlos desde el equipo. Muestra los archivos seleccionados y el progreso de la transferencia. La aplicación se encarga de enviarlos al servidor.

## Ejemplo

:::example {id="components/file-upload/overview" label="Zona de carga de imágenes" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## Marcado

El contenedor `sf-file-upload` incluye el icono `sf-featured-icon` y el bloque `sf-file-upload-bottom`. Dentro de este van `sf-file-upload-block` y, a su vez, `sf-file-upload-block-text`, con el enlace `sf-file-upload-link` y el texto de ayuda `sf-file-upload-text`. Después de la zona de carga va una lista vacía `sf-file-upload-files`.

- Usa un `<div class="sf-file-upload">` con una clase de tamaño. El script localiza las zonas mediante `.sf-file-upload`, les asigna `role="button"` y `tabindex="0"` y añade un `<input type="file">` oculto. Al pulsar la zona se abre el selector de archivos del sistema.
- Los atributos `accept` y `multiple` de la zona (o `data-accept` y `data-multiple`) se aplican al selector del sistema. El componente comprueba `accept` tanto al elegir archivos como al soltarlos y rechaza los tipos no admitidos.
- Usa `data-max-size` y `data-min-size` para limitar el tamaño de cada archivo en bytes, `data-max-files` con `multiple` para limitar el número de archivos y `data-max-total-size` para limitar el tamaño total en bytes. Si un archivo no cumple estos límites, se excluye de la lista. El componente explica el motivo debajo de la zona mediante `sf-file-upload-message` (`role="status"`) y emite `sf-file-upload:reject`. Valida también los archivos en el servidor.
- El texto de la zona proporciona su nombre accesible. Si no contiene texto, asígnale un `aria-label`.
- La lista `sf-file-upload-files` genera los elementos `sf-upload-progress` a partir de los datos de `SF.FileUpload.setItems` (véase «JavaScript»). Cada elemento muestra el icono del tipo de archivo, el nombre, el tamaño o estado y los botones. Coloca la lista inmediatamente después de la zona o dentro de ella. Si está en otro lugar, indica su selector en `data-target`.

## Variantes

### Tamaño

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` · [Referencia](#clases)

Elige uno de los tres tamaños para que coincida con los demás campos del formulario: `sf-file-upload--size-1/2`, `sf-file-upload--size-1` o `sf-file-upload--size-2`. Los elementos de la lista adoptan el tamaño correspondiente mediante `sf-upload-progress--size-*`.

:::example {id="components/file-upload/sizes" label="Dimensiones de la zona y de cada elemento de la lista"}
:::

### Partes de la zona de carga

La zona completa incluye un icono, un enlace, la indicación «o arrástralos aquí» y una ayuda con los tipos de archivo admitidos. Úsala cuando cargar archivos sea la acción principal del formulario. En espacios reducidos basta con el enlace `sf-file-upload-link`. La zona sigue admitiendo archivos arrastrados.

:::example {id="components/file-upload/composition" label="Zona completa y compacta"}
:::

### Uno o varios archivos

Sin `multiple`, el selector admite un solo archivo. Si se sueltan varios, el componente toma el primero e informa debajo de la zona sobre los demás. Con `multiple`, las selecciones sucesivas se añaden a la lista sin duplicar archivos. Cancelar el selector conserva la lista actual.

:::example {id="components/file-upload/selection" label="Selección individual y múltiple"}
:::

## Estados

La aplicación establece el estado de cada archivo mediante `state` (véase «JavaScript»). El atributo nativo `disabled` o la clase correspondiente deshabilitan la zona. El componente indica el foco de forma automática.

### Seleccionado

`sf-upload-progress--ready` · [Referencia](#clases)

El archivo está seleccionado, pero aún no se ha enviado. La fila muestra el nombre, el tamaño y el botón de eliminación, sin barra de progreso. Este estado se mantiene hasta que la aplicación inicia la transferencia y establece `process`.

:::example {id="components/file-upload/state-ready" label="Archivo seleccionado"}
:::

### Transferencia

`sf-upload-progress--process` · [Referencia](#clases)

Con `sf-upload-progress--process`, la barra de progreso aparece junto al nombre del archivo durante la transferencia. El botón para quitar el archivo queda a la derecha.

:::example {id="components/file-upload/state-process" label="Archivo en transferencia"}
:::

### Transferido

`sf-upload-progress--done` · [Referencia](#clases)

Con `sf-upload-progress--done`, debajo del nombre aparece, por ejemplo, «84 kB · cargado». Se muestran una marca de éxito y el botón de eliminación, sin barra de progreso. Alcanzar el 100 % por sí solo no indica éxito. La aplicación establece `done` cuando lo confirma el servidor.

:::example {id="components/file-upload/state-done" label="Archivo transferido"}
:::

### Error

`sf-upload-progress--error` · [Referencia](#clases)

Con `sf-upload-progress--error`, el icono de error sustituye al del tipo de archivo. Debajo del nombre se muestra el motivo del fallo. Además del botón de eliminación, aparece el de reintento, `sf-upload-progress-repeat`. Especifica el motivo en `errorMessage` y, si quieres cambiar «Reintentar», la etiqueta del botón en `retryText`.

:::example {id="components/file-upload/state-error" label="Error de transferencia"}
:::

### Desactivada

El atributo `disabled` o la clase `disabled` atenúan el aspecto de la zona e impiden elegir o soltar archivos. El script retira la zona del orden de tabulación y deshabilita los botones de la lista. Se conservan los archivos seleccionados.

:::example {id="components/file-upload/state-disabled" label="Zona deshabilitada"}
:::

### Foco

Al llegar con Tab, la zona muestra el contorno de foco de `:focus-visible`. El ejemplo usa la clase `focus-visible` para mostrar ese estado.

:::example {id="components/file-upload/state-focus" label="Zona con foco"}
:::

## Accesibilidad

- La zona funciona como un botón. Intro y la barra espaciadora abren el selector del sistema. El texto de la zona indica la acción. Si no hay texto visible, asigna un `aria-label`.
- Arrastrar archivos es opcional. Todas las operaciones de selección también deben poder realizarse con el selector del sistema.
- El nombre accesible del botón para eliminar incluye «Eliminar» y el nombre del archivo. Si no se indica otro nombre, la barra de progreso también incluye el nombre del archivo, para que los lectores de pantalla distingan unas transferencias de otras.
- Indica los tipos y tamaños permitidos en la descripción de la zona. Comunica el resultado de la validación mediante un texto en el elemento correspondiente.
- Como en los ejemplos, puedes anunciar la selección o el error en una región `aria-live="polite"`.

## JavaScript

La zona comunica las selecciones y acciones mediante los siguientes eventos. Todos se propagan por el DOM:

| Evento | Cuándo se emite | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | se han seleccionado o soltado archivos | `files`: elementos de la lista, `source` (`input` o `drop`), `multiple` |
| `sf-file-upload:file-add` | para cada archivo seleccionado | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | se ha pulsado el botón de eliminar | `item`, `index`, `items` |
| `sf-file-upload:retry` | se ha pulsado el botón de reintentar | `item`, `index`, `items` |
| `sf-file-upload:file-error` | el elemento ha pasado a `error` | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | el elemento ha pasado a `done` | `item`, `index`, `items` |
| `sf-file-upload:complete` | todos los elementos están en `done` | `items` |
| `sf-file-upload:reject` | uno o varios archivos no superan la validación y quedan fuera de la lista | `files`: objetos `File` rechazados. `rejected`: una entrada por archivo con `file`, `name`, `reason` (`type`, `empty`, `size`, `min-size`, `count`, `total` o `duplicate`) y `message` (texto bajo la zona). Incluye también `accept` y `source`. |

Cada elemento de la lista es un objeto con los campos `name`, `fileSize` (texto del tamaño), `progress` (de 0 a 100), `state` (`ready`, `process`, `done` o `error`), `errorMessage` (motivo del error en la segunda línea), `retryText` (etiqueta del botón para reintentar) y `file` (el `File` seleccionado). Eliminar quita el elemento de la lista. Reintentar lo devuelve a `process` con el progreso a cero. La aplicación se encarga de cancelar o repetir la petición.

Indica `state` y `progress` para cada elemento. Sin ellos, el marcado lo muestra como terminado (`done`, progreso 100), pero los eventos lo tratan como una transferencia en curso (`process`) y nunca se emite `sf-file-upload:file-complete` para ese elemento. Los valores fuera del intervalo 0–100 se ajustan al límite más próximo. Un valor no numérico se interpreta como 0.

:::example {id="components/file-upload/actions" label="Eliminar un archivo o reintentar la transferencia"}
:::

`SF.FileUpload` gestiona la lista. `target` puede ser la zona o cualquiera de sus elementos internos:

| Función | Qué hace |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | devuelve los elementos de la lista |
| `SF.FileUpload.setItems(target, items)` | sustituye los elementos y vuelve a dibujar la lista |
| `SF.FileUpload.removeItem(target, index)` | elimina el elemento y emite `sf-file-upload:remove` |
| `SF.FileUpload.clear(target)` | vacía la lista |

El componente vacía el campo de archivo oculto después de cada selección. Por eso los archivos no se incluyen en el `FormData` nativo al enviar el formulario. La aplicación obtiene cada `File` de la propiedad `file` del elemento, ya sea desde `detail` en `sf-file-upload:select` y `sf-file-upload:file-add` o mediante `SF.FileUpload.getItems(target)`. Después lo envía en su propia petición y actualiza los elementos de la lista con `setItems`:

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'el servidor no respondió'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## Clases

**`sf-file-upload`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-file-upload` |
| Partes | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Tamaños | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-upload-progress` |
| Partes | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modificadores | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Tamaños | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-file-upload`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | Relleno de la zona en estado inactivo; en estado de navegación, enfoque, arrastre sobre ella y en estado apagado. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Borde de la zona en reposo. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Redondeo de los ángulos de la región; los hooks de los ángulos individuales siguen siendo más importantes. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Color del texto que abre el selector de archivos. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Color del texto que sigue al enlace. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Fondo de la zona mientras se arrastran archivos sobre ella. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Borde de la zona mientras se arrastran archivos sobre ella. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-file-upload`, `.sf-upload-progress`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## Véase también

- [Barra de progreso](/es/components/feedback/progress-bar/)
- [Carga de archivos (componente Smart)](/es/smart/forms/file-upload/)
