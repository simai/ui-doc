---
title: "Descarga de archivos"
description: "Muestra el archivo para descargar: icono, nombre y tamaño en una sola línea clickeable."
profile: reference
---

# Descarga de archivos

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

Este componente reúne el icono de descarga, el nombre del archivo y su tamaño en un enlace independiente. Úsalo para adjuntos, informes y documentos que el lector puede descargar.

## Ejemplo

:::example {id="components/download-file/overview" label="Enlace al archivo"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. Las partes se anidan así: `a.sf-download-file` → `sf-download-file__body` → `sf-download-file__main`, con el icono `sf-download-file__icon` y el texto `sf-download-file__text`. El texto incluye el nombre `sf-download-file__name` y la línea `sf-download-file__meta`, con el tipo `sf-download-file__type` y el tamaño `sf-download-file__size`.

- Tipo y tamaño en `sf-download-file__meta` son visibles a simple vista, pero ocultos para la lectura de pantalla (`aria-hidden="true"`). A esta lectura le llegan como palabras de `sf-download-file__said` dentro del nombre: «, PDF, 2,4 megabytes».
- Archivo listo — enlace `<a>` con el actual `href`. El atributo `download` define el nombre del archivo guardado.
- Si los direcciones aún no existen y el archivo está preparando la aplicación, toma `<button type="button">`: el script envía el evento, y la aplicación inicia la preparación por sí misma (véase «JavaScript»). No reemplace el enlace por un botón cuando ya existen direcciones.
- Indica el tamaño desde el principio. Si `sf-download-file__size` está vacío, el script solicita `content-length` mediante una petición `HEAD` a `href`. Si el recurso está en otro dominio, el resultado depende de su configuración CORS.
- Icono decorativa: `aria-hidden="true"`.
- Es más fácil no escribir la cadena manualmente, sino compilarla con una clase `DownloadFile` (véase «JavaScript»): ella coloca todas las partes y palabras que necesita el lector de pantalla.

## Variantes

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` modifican de forma coherente el margen, el texto, los espacios y la iconografía. Cada tamaño tiene la misma altura que el botón del mismo tamaño: 28, 32, 40, 48 y 56 px en pantalla ancha. Sin la clase de tamaño, el componente toma el nivel `1`. Elige el tamaño según el texto circundante: en una lista densa de adjuntos — `1/2`, en una tarjeta de documento — `1` o `2`.

:::example {id="components/download-file/sizes" label="Dimensiones de la etiqueta de carga"}
:::

### Ancho

Fila de carga con ancho igual al ancho del texto, pero no más ancho que el contenedor. `sf-download-file--full-width` la estira hasta el ancho completo del contenedor. El nombre del archivo no se recorta: se pasa a la siguiente línea por espacios, y el tipo y el tamaño se colocan debajo del nombre cuando no hay suficiente espacio en la fila. En el teléfono siempre están debajo del nombre.

:::example {id="components/download-file/width" label="Anchura de la fila"}
:::

Preparación del archivo con anillo de progreso, error con el botón «Repetir» y archivo listo junto al botón — ver [componente Smart](/es/smart/actions/download-file/).

## Estados

Hover y clic en el componente muestra el propio: el fondo y el borde cambian de color.

### Desactivado

Botón con nativo `disabled`, y el enlace sin `href` y con clase `disabled` y `aria-disabled="true"`: fila gris, el clic no realiza ninguna acción. El estado debe ser correcto en el marcado incluso antes de la carga del script, por lo que no dejes el enlace no accesible con el efecto `href`.

:::example {id="components/download-file/disabled" label="Desactivado"}
:::

### Foco

Al llegar a la fila con Tab, aparece el anillo de foco mediante `:focus-visible`. El ejemplo utiliza la clase `focus-visible`, que el CSS trata del mismo modo que `:focus-visible`.

:::example {id="components/download-file/state-focus" label="Línea de carga en foco"}
:::

## Accesibilidad

- Nombre accesible — nombre visible del archivo; si es breve, añade `aria-label` con el nombre y el formato, por ejemplo «Descargar informe, PDF, 2,4 MB».
- Tanto el enlace como el botón conservan su comportamiento nativo. Pulsa Intro para abrir el enlace, o Intro o la barra espaciadora para activar el botón.
- Enlace inaccesible sin `href` se despliega fuera de orden Tab; para informar por qué el archivo no está disponible, coloque una explicación junto al texto.
- Cuando la aplicación prepara el archivo al presionar el botón, informe sobre el progreso y el resultado en la zona de estado (`role="status"`).
- La alineación del texto sigue la dirección de escritura.

## JavaScript

El script conecta los elementos `.sf-download-file`, que existen en la página al cargarla. El marcado añadida posteriormente se conecta mediante `SF.DownloadFile.bind(element)`; `SF.DownloadFile.unbind(element)` desactiva la línea, y `SF.DownloadFile.initAll(root)` conecta todas las líneas dentro de `root` (por defecto, todo el documento). Al hacer clic en la línea, se envía un evento pop-up `sf-download-file:click` con `detail`:

| Campo | Valor |
| :--- | :--- |
| `href` | path del archivo o cadena vacía |
| `fileName` | atributo `download`, luego `data-file-name`, luego el texto del nombre |
| `download` | ¿Existe el atributo `download` o `data-download="true"`? |

En un enlace, el evento permite que la navegación continúe. Si un botón tiene una dirección en el atributo `href`, el script inicia la descarga. Sin dirección, el botón solo emite el evento y la aplicación prepara el archivo. Una fila deshabilitada no emite eventos.

:::example {id="components/download-file/action" label="Botón que inicia la preparación del archivo en la aplicación"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('Archivo solicitado', event.detail.fileName);
});
```

El componente registra la clase `DownloadFile`, que agrega una cadena a partir de los parámetros: `fileName`, `fileSize`, `fileType` (tipo de archivo visible y accesible para lectores de pantalla: `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target` y `fullWidth` (cadena que ocupa toda la anchura). Con el enlace, crea una referencia; sin enlace o en estado no disponible, crea un botón. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('DownloadFile', callback)` transmite la clase cuando se registra.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Informe_del_tercer_trimestre.pdf', fileType: 'PDF', fileSize: '2,4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-download-file` |
| Partes | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modificadores | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Tamaños | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

El [componente Smart](/es/smart/actions/download-file/) aplica y representa los estados de preparación y error (`--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon`, `--narrow` y las partes `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live`, `__end`). No hace falta añadirlos al marcado.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-download-file`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-file-download-background-color` | Fondo de la tarjeta en reposo. Los estados de puntero, pulsación y deshabilitado tienen sus propios fondos. | `transparent` |
| `--sf-file-download-border-color` | Borde de la tarjeta en reposo. El borde cambia al pasar el puntero y al deshabilitar la tarjeta. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Redondeo de los bordes de la tarjeta. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | El contenido se desplaza fuera del borde de la tarjeta: incremento del tamaño en altura y campo lateral del botón menos el borde, por lo que la tarjeta tiene la misma altura que el botón de su tamaño. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`; depende del tamaño |
| `--sf-file-download-gap` | Espacio entre el icono y el nombre del archivo, y entre el nombre y el tamaño: separación de la etiqueta del botón de tamaño igual. | `var(--sf-ui-1--text-space-x)`; depende del tamaño |
| `--sf-file-download-icon-size` | Tamaño del icono de descarga: icono del botón de igual tamaño (altura del texto). | `var(--sf-text-height-1)`; depende del tamaño |
| `--sf-file-download-icon-color` | Color del icono de descarga; si el estado es no disponible. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-download-file`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## Véase también

- [Ver archivo](/es/components/content/file-preview/)
- [Descarga de archivos (componente Smart)](/es/smart/actions/download-file/)
