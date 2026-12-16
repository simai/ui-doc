---
title: "Vista previa de archivos"
description: "Muestra el nombre, el tamaño y una vista previa del archivo seleccionado o adjunto. Incluye acciones para descargarlo y eliminarlo."
---

# Vista previa de archivos

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

La vista previa muestra un archivo ya seleccionado o adjunto: un icono o una miniatura, el nombre, el tamaño y los botones para descargarlo o quitarlo. Para seleccionar y subir archivos, utiliza [Carga de archivos](/es/smart/forms/file-upload/).

El elemento utiliza las clases de [Vista previa de archivos](/es/components/content/file-preview/). Puedes usar esas mismas clases si necesitas marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/file-preview/overview" label="Archivos en la lista" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Marcado

Indica el nombre y el tamaño del archivo en la fila:

```html
<sf-file-preview file-name="Informe por trimestre.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name` indica el nombre visible del archivo y `file-size`, su tamaño ya formateado («1,2 MB»). El componente no calcula el tamaño a partir del archivo. `href` proporciona la dirección de descarga. A la izquierda aparece el icono definido por `icon` (por defecto, `description`) o una miniatura.

## Variantes

### Miniatura

`kind`, `mime-type`, `image-url` · [Referencia](#atributos)

`kind` determina lo que aparece a la izquierda:

- `auto`: muestra una miniatura si `mime-type` empieza por `image/` o si la dirección termina en una extensión de imagen. Comprueba primero `image-url`, después `href` y finalmente el nombre del archivo. En los demás casos, muestra un icono.
- `image`: muestra siempre una miniatura de `image-url` o, en su ausencia, de `href`.
- `icon`: muestra siempre un icono.

Para una dirección sin extensión, como `data:` o una URL de almacenamiento, especifica `kind="image"` de forma explícita.

:::example {id="smart-components/file-preview/thumbnail" label="Miniatura"}
:::

### Superficie

`surface` · [Referencia](#atributos)

`surface` añade un fondo a la fila. Úsalo cuando el archivo aparezca fuera de una lista.

:::example {id="smart-components/file-preview/surface" label="Superficie"}
:::

### Acciones

`download-action`, `remove-action`, `actions` · [Referencia](#atributos)

`download-action="false"` y `remove-action="false"` ocultan cada uno un botón. `actions="false"` oculta ambos.

:::example {id="smart-components/file-preview/actions" label="Acciones"}
:::

### Compacto

`compact` · [Referencia](#atributos)

`compact` deja solo el icono inicial, con la altura de una fila de lista. La celda muestra la imagen o la extensión del archivo. Este formato permite incluir un archivo en una celda de tabla.

:::example {id="smart-components/file-preview/compact" label="Compacto"}
:::

## Estados

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva los botones.

:::example {id="smart-components/file-preview/state-disabled" label="Archivo no disponible"}
:::

## Comportamiento

### Descarga y eliminación

Al pulsar un botón se emite un evento que burbujea y se puede cancelar: `sf-file-preview-download` o `sf-file-preview-detach`. `event.detail` contiene los siguientes campos:

| Campo | Contenido |
| :--- | :--- |
| `action` | `download` o `remove` |
| `value` | datos del archivo: `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl`, `target` |

Si nadie cancela la descarga y se ha definido `href`, el componente abre la dirección. Con `download` (valor predeterminado), el navegador guarda el archivo con el nombre de `file-name`. Con `download="false"`, lo abre en el destino `target` (por defecto, `_blank`). El evento de eliminación comunica la intención de quitar el archivo. La aplicación elimina la fila cuando recibe la confirmación.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

En el ejemplo, el «servidor» confirma la eliminación al cabo de medio segundo. La fila desaparece al recibir la respuesta. La página intercepta la descarga y muestra el nombre del archivo.

:::example {id="smart-components/file-preview/remove" label="Eliminación después de la respuesta del servidor" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### Datos del archivo

`getValue()` devuelve los mismos datos que `event.detail.value`.

## Accesibilidad

- Mientras contenga botones, la fila es un grupo (`role="group"`) cuyo nombre accesible es el del archivo. Puedes sustituirlo mediante `aria-label`.
- La página rusa utiliza etiquetas de descarga y eliminación en ruso. Si se usa el texto inglés de reserva, aparecen como «Download file» y «Remove file». En una lista, esas etiquetas no distinguen los archivos. Incluye el nombre de cada archivo en `download-label` y `remove-label`, como en el ejemplo.
- El icono y la miniatura son decorativos. El texto visible identifica el archivo.
- Después de quitar una fila, devuelve el foco al archivo contiguo o al selector de archivos. El botón que acabas de quitar ya no puede mantener el foco.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `file-name` | cadena | `File` | — | Nombre del archivo. Aparece como título de la fila y se utiliza como nombre accesible y como nombre de descarga. |
| `file-size` | cadena | vacío | — | Tamaño del archivo. Si proporcionas el número de bytes (2457600), el formateador de Core muestra el tamaño en el idioma de la página (2,3 MB) y las tecnologías de asistencia leen la unidad completa (2,3 megabytes). Si proporcionas texto ya formateado (12 KB), se muestra tal cual. |
| `file-date` | cadena | vacío | — | Fecha del archivo, si la página la conoce. Admite ISO 8601, por ejemplo 2026-11-12, o una marca de tiempo. Se muestra tras el tipo y el tamaño en el idioma de la página («12 nov.»). Incluye el año si difiere del actual (C149 (7)). Deja el valor vacío para omitir la fecha. |
| `icon` | cadena | `description` | — | Icono del recuadro cuando no hay imagen (nombre de Material Symbols). Si se omite, se elige por tipo MIME o por extensión del archivo. Hay iconos para PDF, hojas de cálculo, presentaciones y archivos comprimidos, entre otros. Si no se reconoce el tipo, se utiliza description. |
| `href` | cadena | vacío | — | Dirección del archivo. El nombre enlaza a esa dirección y la acción de descarga la utiliza. La descarga se realiza en la misma pestaña. Si download está desactivado, se abre en target. Si está vacío, el nombre aparece como texto y la acción de descarga no hace nada. |
| `kind` | cadena | `auto` | `auto`, `icon`, `image` | Contenido de la vista previa: un icono, la imagen o una opción automática en función del tipo de archivo. |
| `mime-type` | cadena | vacío | — | Tipo MIME del archivo. Ayuda a kind="auto" a distinguir las imágenes del resto de archivos. |
| `image-url` | cadena | vacío | — | Imagen para la vista previa de cualquier archivo (C149 (4)). Puede ser una miniatura de una foto, la primera página de un PDF o un fotograma de un vídeo que el servidor haya generado. El componente no renderiza el PDF. Para los archivos que no son imágenes, un icono de tipo aparece en la esquina. En los vídeos se añaden un icono de reproducción y la duración. Si se omite, la imagen muestra su propio `href`. |
| `duration` | cadena | vacío | — | Duración del vídeo. Los segundos (84) se muestran en el distintivo como 1:24 junto al icono de reproducción. Un valor de texto se muestra tal cual (C149 (4)). |
| `surface` | sí/no | ninguno | — | Muestra la fila con fondo como un bloque independiente. Aplica alrededor del recuadro la altura de los elementos de tamaño 3 (56 en escritorio y 52 en móvil). |
| `appearance` | cadena | `row` | `row`, `chip`, `tile` | Presentación (C149 (1)). El estándar reserva `view` para otro uso. Por eso el componente expone `appearance`, como `inline \| card \| window` en sf-confirm. `row`: recuadro de 48, nombre en dos líneas, tipo · tamaño · fecha debajo y acciones al final, para registros y listas. `chip`: archivo adjunto de un mensaje, con altura 48, anchura máxima `--sf-f8` (288), recuadro de 32, nombre en una línea, tipo · tamaño y solo el botón «×». `tile`: mosaico de la biblioteca multimedia con una imagen 4:3 arriba, el nombre en una línea y la información junto a los botones debajo. `compact` conserva la presentación compacta para una celda de tabla. |
| `download` | sí/no | sí | — | true (predeterminado): la acción de descarga guarda el archivo con el nombre file-name en la misma pestaña. false: abre el archivo en target o, si se omite target, en la misma pestaña. |
| `target` | cadena | vacío | — | Destino del archivo cuando download está desactivado y destino del enlace del nombre. El valor vacío (predeterminado) utiliza la misma pestaña. _blank abre una nueva y añade el icono correspondiente a la acción. |
| `actions` | sí/no | sí | — | Muestra los botones al final de la fila. download-action y remove-action determinan si aparecen las acciones de descargar y quitar. |
| `download-action` | sí/no | sí | — | Incluye la acción de descarga. |
| `remove-action` | sí/no | sí | — | Incluye la acción de quitar el archivo. La página recibe la petición de desvincularlo mediante `detach`. El botón «×», «Quitar `<nombre>`», retira el archivo del borrador o del campo de formulario de inmediato y la página ofrece «Deshacer» en su notificación (C25). Con `stored`, la papelera «Eliminar `<nombre>`» solicita primero confirmación (C149 (8)). |
| `stored` | sí/no | ninguno | — | Marca un archivo guardado en la biblioteca multimedia. La papelera «Eliminar `<nombre>`» pregunta «¿Eliminar «`<nombre>`»?» en la misma fila (sf-confirm, respuesta destructiva). Solo al confirmar se pide a la página que borre el archivo (`detach` con `action` `delete`). Si se omite esta opción, «×» («Quitar `<nombre>`») actúa inmediatamente (C149 (8), C25). |
| `disabled` | sí/no | ninguno | — | Desactiva la fila. Las acciones quedan inactivas y la fila adopta la apariencia deshabilitada. |
| `state` | cadena | `ready` | `ready`, `uploading`, `error` | Estado del archivo según el modelo de filas de carga de Core (C81). `ready`: el nombre enlaza al archivo, el tamaño aparece debajo y se ofrecen las acciones de descargar y quitar. `uploading`: el nombre aparece como texto y debajo hay una barra con el porcentaje a la derecha (`value`; si se omite, la barra es indeterminada), `aria-busy`. Se puede quitar el archivo para que la aplicación cancele la carga, pero no descargarlo. `error`: debajo del nombre aparecen «No se subió» y `error-text` en el color de error. La acción «Reintentar» emite `retry` y aparece al final de la fila junto a la acción de quitar, con el mismo tamaño que los botones contiguos. En contenedores más estrechos que g2 solo aparece un icono con el nombre «Reintentar `<nombre>`» y la ayuda «Reintentar» (C260). |
| `value` | número | — | de 0; a 100 | Porcentaje enviado durante la carga (entre 0 y 100). La barra muestra el porcentaje. Si se omite el valor, muestra una animación indeterminada. |
| `error-text` | cadena | vacío | — | Motivo del fallo. Aparece después de «No se subió:» en la fila con error (state error). |
| `download-label` | cadena | — | — | Si se omite, se usa un texto en el idioma de la página que incluye el nombre del archivo («Descargar Informe.pdf»). |
| `remove-label` | cadena | — | — | Si se omite, se usa un texto en el idioma de la página que incluye el nombre del archivo: «Quitar Informe.pdf» o «Eliminar Informe.pdf» para un archivo guardado (C51, C149 (8)). |
| `compact` | sí/no | ninguno | — | Muestra solo el icono inicial, con la altura de una fila de lista. La imagen o la extensión se presenta en un mosaico para una celda de tabla. |
| `aria-label` | cadena | vacío | — | Si se omite, se usa el texto del idioma de la página («File» en inglés). |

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
| `getValue()` | objeto | Devuelve el identificador actual del archivo y el valor que se mostrará. |
| `setOpen()` | objeto | Las acciones permanecen visibles sea cual sea el valor. |
| `toggleOpen()` | objeto | Las acciones permanecen visibles sea cual sea el valor. |
| `onDownload()` | objeto | Registra un controlador para el evento de descarga. |
| `onRemove()` | objeto | Registra un controlador para la acción de quitar el archivo. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | El usuario ha pulsado «Reintentar» en una fila con error. La aplicación vuelve a enviar el archivo y actualiza state. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-file-preview>`, contrato `smart.file-preview` versión `1.6.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un grupo. Debe tener una etiqueta o `aria-label`. Teclas admitidas: `Tab`, `Enter` y `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## Véase también

- [Vista previa de archivos](/es/components/content/file-preview/): la misma fila mediante clases CSS.
- [Carga de archivos](/es/smart/forms/file-upload/): selección y carga de archivos.
