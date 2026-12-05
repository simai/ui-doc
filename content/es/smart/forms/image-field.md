---
title: "Campo de imagen"
description: "Permite seleccionar una imagen mediante el explorador o arrastrándola. Muestra su miniatura, nombre y tamaño, y permite sustituirla o quitarla."
---

# Campo de imagen

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Este campo acepta una imagen, como un logotipo, una portada o la foto de un producto o una persona. Muestra la miniatura, el nombre y el tamaño del archivo, y ofrece los botones «Reemplazar…» y «Quitar». El usuario puede soltar o pegar una imagen en el campo, recortarla, definir su punto focal y añadir una descripción. Para varios archivos, utiliza [Carga de archivos](/es/smart/forms/file-upload/).

## Ejemplo

:::example {id="smart-components/image-field/overview" label="Logotipo de miniaturismo" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Marcado

Para un marcado mínimo, suministrar `label`, `name` y, para una imagen existente, `value`.

```html
<sf-input-image label="Logotipo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` describe una imagen como un registro de archivo `{value, label, mime, size, href}`. `value` es el identificador de la aplicación, `label` es el nombre del archivo (también el `alt` de la miniatura), `mime` es el tipo, `size` es un tamaño en bytes o texto formateado, y `href` es la URL de la imagen. En un atributo, pasar el objeto como JSON o proporcionar la URL solo.
- Un archivo seleccionado se envía con el formulario bajo `name` a través de la entrada de archivo nativo.
- `accept` limita los archivos que el selector ofrece y que el campo acepta por arrastrar y soltar. El valor predeterminado es `image/*`.

## Variantes

### Vista previa de la fila o la imagen

`layout` • por defecto `row` • [guía](#atributos)

`row` coloca la miniatura, el nombre, el tamaño y los botones en una fila para formas, ajustes y paneles estrechos. `preview` muestra una imagen enmarcada con la misma fila debajo de ella, que coincide con su anchura. Use esto para una portada, avatar, logotipo o foto del producto. Los botones permanecen fuera de la imagen.

:::example {id="smart-components/image-field/layout" label="Fila y imagen en el marco"}
:::

### Forma y marco

`shape`, `aspect`, `fit` · [Referencia](#atributos)

`shape="circle"` hace el marco redondo para retratos. Utilice un marco cuadrado para objetos. `aspect` establece su relación de aspecto a `16/9`, `1/1`, o `1.91/1`. `fit="cover"` llena el marco. `fit="contain"` se ajusta a toda la imagen, útil para logotipos y productos en fondos blancos. La imagen conserva sus proporciones.

:::example {id="smart-components/image-field/shape" label="Círculo para personas y cuadrado para productos"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Establecer `size` a un tamaño de campo de formulario: `1/2`, `1`, o `2`.

:::example {id="smart-components/image-field/sizes" label="Tamaños 1/2, 1 y 2"}
:::

## Estados

### Vacio

`empty-text` · [Referencia](#atributos)

Cuando no hay imagen, el campo muestra `empty-text` (“No hay imagen seleccionada” por defecto) y un botón Seleccionar.

:::example {id="smart-components/image-field/empty" label="Campo de portada vacío"}
:::

### Error

`invalid`, `error-message`, `required` · [Referencia](#atributos)

`invalid` y `error-message` reemplazan la pista por un error. `required` impide la presentación sin una imagen.

:::example {id="smart-components/image-field/state-error" label="Campo obligatorio con error"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` muestra la imagen con los botones desactivados y rechaza las gotas.

:::example {id="smart-components/image-field/state-disabled" label="Campo deshabilitado"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

`readonly` muestra la imagen sin botones y rechaza las gotas.

:::example {id="smart-components/image-field/state-readonly" label="Campo de solo lectura"}
:::

## Comportamiento

### Fuentes de la imagen

`sources`, `library-label` • por defecto `device` • [guía](#atributos)

`sources` lista las fuentes disponibles: `device` para un archivo de dispositivo, `library` para la biblioteca de la página, y `url` para una URL de imagen. Con una fuente, Elija y Reemplace ir directamente a él. Con varios, Reemplace abre un menú. Elegir la biblioteca envía `sf-input-image-library`. La página abre su biblioteca y suministra la imagen seleccionada a través de `setValue()`. Personalice la etiqueta del menú con `library-label`.

Abra el menú Reemplazar y seleccione De los archivos del sitio. El registro muestra el evento y la página proporciona una imagen de su biblioteca.

:::example {id="smart-components/image-field/sources" label="Dispositivo, biblioteca y URL" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Cultivo y punto focal

`edit` · [Referencia](#atributos)

`edit="crop,focus"` añade el botón «Editar». Abre un diálogo sobre la página que ocupa toda la pantalla en móviles. En él puedes desplazar y ampliar el recorte y definir el punto focal que debe permanecer visible. «Listo» guarda `crop` y `focus` en el valor. «Cancelar», `Escape` y el botón de cierre descartan la edición. El archivo original se conserva: el recorte lo aplica el componente que muestra la imagen.

:::example {id="smart-components/image-field/edit" label="Recorte 16:9 y punto focal" preview=sandbox log="change" log_console=true log_open=false}
:::

### Descripción de la imagen

`alt` • por defecto `none` • [guía](#atributos)

`alt="field"` añade un campo de descripción de la imagen y una casilla de verificación decorativa para imágenes que no transmiten información. Con `alt="required"`, el formulario requiere una descripción o una designación decorativa. El valor incluye `alt` y `decorative`.

:::example {id="smart-components/image-field/alt" label="Descripción obligatoria" preview=sandbox log="change" log_console=true log_open=false}
:::

### Validación de archivos

`accept`, `max-size`, `min-width`, `min-height` · [Referencia](#atributos)

El campo rechaza los archivos de un tipo no admitido, los que superan `max-size` bytes y las imágenes con una anchura inferior a `min-width` o una altura inferior a `min-height` píxeles. Debajo del campo aparece el motivo. El evento `sf-input-image-rejected` enumera los archivos rechazados con el motivo `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` o `count`. Este último indica que sobraban archivos al soltar varios a la vez.

Suelta una pequeña imagen o documento en el campo. El registro muestra la razón de rechazo.

:::example {id="smart-components/image-field/checks" label="Tipo, tamaño y ancho del archivo" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Carga y eventos

Sin un cargador, el campo informa el archivo a través de `sf-input-image-attach` con `file`. La aplicación lo carga y establece el valor guardado con `setValue()`. Eliminar despachos `sf-input-image-detach` con el valor anterior. Cada cambio envía `input` y `change` con `value`, `file`, `source`, y `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'No se pudo cargar el archivo'});
  }
});
```

### Cargador

`uploader` · [Referencia](#atributos)

`uploader` delega la transferencia del archivo en el campo con el mismo contrato que [Carga de archivos](/es/smart/forms/file-upload/). La función recibe el archivo, `signal` y `onProgress` y devuelve el valor guardado. Mientras se transfiere, la imagen muestra un anillo de progreso y «Cancelar», y el formulario no se puede enviar. Si se produce un error, el campo muestra el motivo y «Reintentar». Al terminar, se emite `change` con `source: "upload"`. Si se cancela, el evento incluye `source: "cancel"`.

Elija una imagen en el ejemplo. La carga simulada toma dos segundos.

:::example {id="smart-components/image-field/upload" label="Transferencia con anillo de progreso" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accesibilidad

- El campo es un grupo llamado por `label`, por defecto a “Imagen”. Su pista o error proporciona la descripción accesible.
- Reemplazar, quitar y elegir son botones nativos con nombres accesibles que incluyen el nombre del archivo, como “Replace image logo.png.”
- El editor de recorte se abre como un diálogo. Al abrirlo recibe el foco y, al cerrarlo, el foco vuelve a «Editar». Las flechas mueven el recorte o el punto focal. `+` y `−` ajustan la escala. `Enter` confirma y `Escape` cancela.
- La región de caída está fuera del orden de enfoque. Quitar una imagen mueve el foco a Elegir. Un anuncio cortés reporta selecciones, eliminaciones y archivos rechazados.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `name` | cadena | vacío | — | El nombre del formulario el archivo elegido se envía bajo, por la entrada de archivo de la plataforma dentro. |
| `label` | cadena | vacío | — | Etiquetar encima de la imagen y nombre accesible del grupo. De forma predeterminada a “Imagen” cuando se omite. |
| `hint` | cadena | vacío | — | Ayuda texto bajo el campo; ranura `hint` toma marcado en su lugar. |
| `help` | cadena | vacío | — | Muestra un signo de interrogación (`sf-help-mark`, C133) después de la etiqueta (C153 (8)). Usa el mismo tamaño que la etiqueta, un nivel por debajo del valor, y conserva la altura de la línea. El nombre accesible incluye el tema («Más información: etiqueta»). Solo aparece si hay etiqueta y texto de ayuda. |
| `accept` | cadena | `image/*` | — | Lo que el diálogo de archivo ofrece y una gota acepta: `.ext`, `type/*` o `type/sub`, coma separada. |
| `max-size` | número | `0` | — | Tamaño máximo del archivo en bytes. El valor 0 elimina el límite. Si un archivo lo supera, se rechaza y se muestra el motivo bajo el campo (size). El nombre coincide con sf-file-upload. |
| `min-width` | número | `0` | — | La imagen más estrecha en píxeles; 0 para ninguno. La imagen se lee antes de ser tomada, y una más estrecha se dice bajo el campo (razón min-ancho). |
| `min-height` | número | `0` | — | La imagen más baja en píxeles; 0 para ninguno (razón de min-altura). |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Escalón de la escalera de campo, como en sf-input (`1/3`, `1/2`, `1`, `2`, `3`): sangrado de la línea __ sangrado de la etapa, nombre __ texto de la etapa, firma, signo de ayuda, cadena de tamaño y mensaje ° inferior, miniaturización del control por encima del nivel (altura del elemento `3` por `2` y `3`), botones ° escalón por debajo del campo. |
| `layout` | cadena | `row` | `row`, `preview` | la fila muestra la miniatura, el nombre, el tamaño y los botones en una línea para formularios, ajustes y paneles estrechos. la vista previa muestra una imagen enmarcada con la misma fila abajo, tan ancha como la imagen pero lo suficientemente ancha para su nombre y botones. El uso para las cubiertas, avatares, logotipos o fotos del producto. Los botones permanecen fuera de la imagen. |
| `shape` | cadena | `square` | `square`, `circle` | La miniatura y la forma del marco: círculo para una persona, cuadrado para una cosa. |
| `aspect` | cadena | vacío | — | Relación de aspecto de la vista previa y del marco del editor: «16/9», «1/1» o «1.91/1». Si se omite, el círculo utiliza 1/1 y las demás formas usan las proporciones de la imagen (16/9 mientras se carga). |
| `fit` | cadena | `cover` | `cover`, `contain` | cubierta: la imagen llena su caja y el punto focal permanece en ella (una foto, una cubierta); contienen: toda la imagen está instalada (un logotipo). Nunca estirada. |
| `sources` | cadena | `device` | — | Fuentes de imagen separadas por comas o espacios. dispositivo abre un selector de archivos, biblioteca envía un evento de biblioteca para la página a manejar con setValue(), y url acepta una dirección tecleada. Con una fuente, Elegir y Reemplazar ir directamente a él. Con varios, Reemplazar abre un menú. |
| `library-label` | cadena | vacío | — | Etiqueta del menú de la biblioteca, como “De este correo electrónico”. Defaults to “De la biblioteca”. |
| `edit` | cadena | vacío | — | Propiedades de la imagen editables separadas por comas o espacios: recortar (marco en `aspect`, zoom y posición) y enfocar (punto focal). Editar abre un sf-modal, pantalla completa debajo de md. Hecho escribe recortar {aspecto, zoom, x, y} y enfocar {x, y} en el valor. Cancelar, Escapar, fondo y Cerrar mantenga el valor original y vuelva el foco a Editar. La imagen original nunca se recorta. |
| `alt` | cadena | `none` | `none`, `field`, `required` | Descripción de la imagen controles. campo muestra Descripción de la imagen y Decorativo. requerido también impide la sumisión a menos que se introduzca una descripción o la imagen está marcada decorativa. El valor incluye alt y decorativo. |
| `meta` | cadena | vacío | — | Línea debajo del nombre. Por defecto a las dimensiones de la imagen después de cargar y tamaño del archivo, por ejemplo “450×300 · 2 KB.” |
| `empty-text` | cadena | vacío | — | Texto de campo vacío, predeterminado “No se ha elegido ninguna imagen”. |
| `required` | sí/no | ninguno | — | Requerir una imagen. Un campo vacío bloquea la presentación y muestra “Elige una imagen” en el desenfoque o validación. Los campos obligatorios omiten el botón quitar. |
| `disabled` | sí/no | ninguno | — | Se muestra y no se cambia: sin relleno, la línea deshabilitada y la tinta, como sf-input; los botones están desactivados y se rechaza una gota o pasta. |
| `readonly` | sí/no | ninguno | — | Se muestra sin botones, con la línea de una región para su borde, como sf-input sólo de lectura; una gota o pasta se rechaza. |
| `invalid` | sí/no | ninguno | — | El estado de error: el borde y el mensaje toman el color del error y el grupo lleva aria-inválido. |
| `error-message` | cadena | vacío | — | El error mostrado en lugar de la pista mientras que el campo no es válido; ranura `error` toma marcado en su lugar. |
| `aria-label` | cadena | vacío | — | El nombre accesible del grupo cuando no se dibuja ninguna etiqueta dentro del campo: un formulario que imprime la etiqueta al lado (los renderizadores de campo de Framework) nombra el campo sin una segunda etiqueta visible. |
| `uploader` | objeto | `null` | — | Traslado de archivo por página, propiedad de un contrato similar al del cargador sf-file-upload: función async (file, {signal, onProgress, value}) que corresponda al valor guardado ({)value, href} o idCon ella, el campo envía cada archivo y muestra la transmisión en la imagen: un anillo con la parte que dice onProgress(done, total), y & Deshacer el mensaje; si falla, el mensaje del error abandonado debajo del campo y repetir. Mientras la transmisión se realiza, el formulario no se envía. Sin él, la aplicación carga por sí misma File de los hechos y provoca setValue(). |
| `value` | objeto | `null` | — | La imagen en la forma del archivo {valor, etiqueta, mime, tamaño, href, archivo?}, además de lo que el campo sabe de la imagen: ancho, altura, alt, decorativo, foco {x, y} y recortar {aspecto, zoom, x, y}, cada uno sólo cuando hay. nulo cuando vacío; el atributo toma una dirección o la forma como JSON |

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
| `choose()` | sí/no | Abra el selector de archivos nativo, como Elegir o Reemplazar con la fuente del dispositivo. Devuelve false cuando está desactivado o sólo de lectura. |
| `removeImage()` | sí/no | Quitar la imagen como el botón quitar. Despacha la entrada, cambia y sf-input-image-detach y se enfoca Elija. Un campo requerido luego informa que está vacío. Devuelve si una imagen estaba presente. |
| `takeFile(args: object)` | sí/no | Tome un archivo como lo haría la persona escogiendo (entrada de fuente, soltar, pegar u otro los nombres del host): la ejecución de cheques (aceptar, tamaño máximo, ancho mínimo, altura mínima), la miniatura lo muestra desde una URL del objeto y entrada, cambio y fuego sf-input-image-attach; un archivo rechazado se dice bajo el campo y en su lugar rechazado. Con ancho mínimo o altura mínima la imagen se lee primero, y la respuesta es una promesa del resultado. |
| `setError(args: object)` | objeto | Mostrar un mensaje de error y el estado no válido, o borrar ambos con un mensaje vacío. Escribe mensaje de error e inválido. Devuelve el elemento. |
| `setValue(value: object\|string\|null)` | objeto | Establecer la imagen desde el código, en la forma del archivo o como una dirección; null vacía el campo. No dispara nada, ya que un valor establecido desde el código no es un cambio. Devuelve el elemento. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | La imagen fue elegida, soltada, pegada, tomada por dirección, descrita, editada o eliminada: una vez por cambio la persona realizada, un evento personalizado en el host que lleva el valor, el archivo y el nombre del formulario (nombres de origen). Con un cargador, cambio (carga de origen) también sigue una transferencia terminada, el valor que lleva el id almacenado; uno cancelado envía la cancelación de la fuente. El cambio de la entrada de la plataforma y los campos internos no salen del host. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Enviado con cada cambio que la persona hizo, antes de él, con el mismo detalle, como una entrada de archivo nativa envía la entrada y el cambio juntos; mientras que la descripción se escribe, en cada tecla. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | Archivo seleccionado o arrastrado: File para cargar. La aplicación lo carga y fija el valor guardado. |
| `sf-input-image-detach` | `{ value: object, name: string }` | El hombre ha borrado la imagen; detail tiene el valor que era. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Archivos rechazados y sus razones y mensajes: rechazado [{archivo, nombre, razón, mensaje}], donde la razón es tipo  ⁇  vacío  ⁇  tamaño  ⁇  min-width  ⁇  min-height  ⁇  ilegible  ⁇  cuenta (archivos después de la primera en una gota). El evento sf-image-field :reject legado lleva el mismo detalle hasta 2026-12-01. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | El usuario eligió De la biblioteca (fuente bibliotecaria). La página abre su propia biblioteca, como Archivos Larena o imágenes de correo electrónico, luego llama a setValue() con la imagen elegida. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-image>`, contrato `smart.input-image` versión `1.10.8` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como grupo; se desea firmar o `aria-label`; del teclado: `Tab`, `Enter`, `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-image` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-image` |

## Véase también

- [Carga de archivos](/es/smart/forms/file-upload/): varios archivos con lista de transferencias y progreso.
