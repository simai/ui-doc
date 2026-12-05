---
title: "Vista previa de archivos"
description: "Muestra un archivo adjunto con el tipo o la miniatura, el nombre, el tamaño y las acciones."
profile: reference
---

# Vista previa de archivos

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

La vista previa presenta el archivo seleccionado o adjunto en una sola fila, con un icono o miniatura, el nombre, el tamaño y las acciones disponibles. Úsala en listas de adjuntos o antes de enviar un formulario. Para mostrar el progreso de una transferencia u ofrecer un reintento, usa [Carga de archivos](/es/components/forms/file-upload/).

## Ejemplo

:::example {id="components/file-preview/overview" label="Vista previa de archivos"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior. Las partes `sf-file-preview` se alinean en una fila: el soporte `sf-file-preview-holder` con icono `sf-icon`, la parte principal `sf-file-preview-main` con nombre accesible `sf-file-preview-name` y tamaño `sf-file-preview-size`, seguido de las acciones `sf-file-preview-actions`.

- Nombre del archivo — texto visible. Nombre largo de la clase con marcado muestra en dos filas y trunca con tres puntos al final; corte por la mitad, en el que el sufijo con extensión siempre es visible, dibuja un componente Smart.
- En el contenedor — icono del tipo de archivo: `picture_as_pdf` para PDF, `table_chart` para la tabla, `image` para la imagen. A su nombre — tipo, tamaño y fecha separados por « · ».
- El archivo seleccionado antes de enviar el formulario se elimina haciendo clic en el icono "Quitar"; el archivo ya guardado se borra con el botón "Eliminar" y confirmación.
- Acciones — botones nativos [con icono](/es/components/actions/icon-buttons/) con nombre accesible que incluye el nombre del archivo.
- El bloque de acciones es opcional. Si lo omites, se conservan el contenedor del icono o de la miniatura y el nombre.
- Este componente no tiene su propio JavaScript: la eliminación y la carga las realiza la aplicación.
- El loader encuentra automáticamente el marcado `sf-file-preview` y conecta los estilos del componente.

## Variantes

### Apariencia

`sf-file-preview--chip`, `sf-file-preview--tile` · [Referencia](#clases)

Sin modificador, la vista previa se presenta como una fila de una lista de archivos. Usa `sf-file-preview--chip` para un adjunto de un mensaje: un recuadro de 48 px de alto (44 en el teléfono) y 18rem de ancho como máximo. El espacio para el icono o la miniatura mide 32 px. El nombre ocupa una línea, el tipo y el tamaño aparecen debajo y el botón de cierre tiene tamaño 1/2. `sf-file-preview--tile` crea una ficha para una biblioteca multimedia, con una imagen 4:3 arriba, un nombre de una sola línea y otra línea para el tipo y los botones de tamaño 1/2.

:::example {id="components/file-preview/looks" label="Adjunto y mosaico"}
:::

### Miniatura

En el contenedor aparece el icono del tipo de archivo o, para imágenes, una miniatura `<img class="sf-file-preview-thumbnail">`: ella llena el contenedor con recorte en los bordes.

:::example {id="components/file-preview/thumbnail" label="Icono del tipo de archivo y miniatura"}
:::

### Superficie

`sf-file-preview--surface` · [Referencia](#clases)

Sin modificador, la fila es transparente y se integra en una lista o en un campo. `sf-file-preview--surface` añade un fondo y espaciado interior para presentar un archivo por separado en la página.

:::example {id="components/file-preview/surface" label="Superficie"}
:::

### Apariencia compacta

`sf-file-preview--compact` · [Referencia](#clases)

La apariencia compacta deja un solo soporte con el tipo de archivo `sf-file-preview-extension` — para una red densa de enlaces o un campo de entrada. No hay nombre en pantalla, por lo que el soporte recibe `role="img"` y el nombre del archivo en `aria-label`.

:::example {id="components/file-preview/compact" label="Miniaturas compactas de tres archivos"}
:::

## Estados

### Desactivado

La clase `disabled` o `aria-disabled="true"` atenúa toda la línea. A los botones de acción se les asigna de forma nativa `disabled`: la clase de la fila por sí sola no los deshabilita.

:::example {id="components/file-preview/disabled" label="Archivo no disponible"}
:::

### Carga

Mientras se envía el archivo, la etiqueta muestra [progreso](/es/components/feedback/progress-bar/) `sf-file-preview-progress` con porcentaje, la fila obtiene `aria-busy="true"`, y entre las acciones queda una: cancelar la carga.

:::example {id="components/file-preview/uploading" label="El archivo se carga"}
:::

### Error

`sf-file-preview--error` · [Referencia](#clases)

El archivo no se cargó: la línea recibe `sf-file-preview--error`, bajo el nombre — causa en `sf-file-preview-error`, entre las acciones: «Reintentar» (`sf-file-preview-retry`) y «Eliminar». La causa se escribe en palabras: el color mismo no la explica.

:::example {id="components/file-preview/error" label="El archivo no se cargó"}
:::

## Accesibilidad

- El nombre accesible de cada botón indica la acción y el archivo: «Eliminar: Informe.pdf».
- Oculta el icono de tipo (`aria-hidden="true"`); asigna `alt=""` a la miniatura junto al nombre visible.
- Marque la lista de varios archivos con una lista `<ul>` con elementos `<li>`.
- Después de eliminar un archivo, mueve el foco al archivo contiguo o al botón de selección de archivos y comunica el resultado en una región de estado.
- En modo de alta contraste, el soporte y la superficie obtienen un borde del color del texto.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-file-preview` |
| Partes | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modificadores | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-file-preview`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-file-preview-background-color` | Fondo de la fila. En reposo es transparente. Con `surface` usa el color del contenedor. | `transparent`; depende del surface |
| `--sf-file-preview-padding` | Margen dentro de la línea: en reposo no hay, con `surface` — un nivel de tamaño. | `var(--sf-space-0)`; depende del surface |
| `--sf-file-preview-radius` | Ángulos de la línea. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Distancia entre la miniatura, el nombre y las acciones. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Cuadrado de miniatura. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Relleno de miniatura bajo el icono. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Icono del archivo en miniatura. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-file-preview`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## Véase también

- [Descarga de archivos](/es/components/actions/download-file/)
- [Carga de archivos](/es/components/forms/file-upload/)
- [Vista previa de archivos (componente Smart)](/es/smart/content/file-preview/)
