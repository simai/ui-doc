---
title: "Descarga de archivos"
description: "Muestra el archivo para descargar con nombre y tamaño y notifica al hacer clic."
---

# Descarga de archivos

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

La descarga del archivo muestra el archivo que se puede descargar: icono de descarga, nombre, tipo y tamaño. Con dirección, es un enlace normal al archivo; sin dirección, es un botón que, al hacer clic, prepara el archivo dentro de la aplicación.

Lo mismo para las clases — [descarga del archivo](/es/components/actions/download-file/): para marcado estático sin JavaScript.

## Ejemplo

Haga clic en «Método.csv» o «Logotipo.svg»: el navegador descargará el archivo. «Acta de verificación.csv» será compilado por la aplicación al hacer clic y entregado al navegador cuando el archivo esté listo. El registro, como ejemplo, muestra los eventos.

:::example {id="smart-components/download-file/overview" label="Anexos" preview=sandbox log_console=true log_open=false}
:::

Archivo listo — enlace con dirección, nombre y tamaño:

```html
<sf-file-download href="/files/smeta.csv"
  file-name="Presupuesto.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## Cuándo usarlo

- **El archivo ya está en la dirección** — especifique `href`: esta es una referencia, el navegador descargará el archivo solo.
- **El archivo recoge la aplicación** ○ Sin `href`: Presione el archivo para que se le haga un favor. [Archivo está preparando una aplicación](#el-archivo-prepara-la-aplicación).

## Cuándo evitarlo

- **Acción sin archivo** ○ ordinario [botón](/es/smart/actions/buttons/).
- **El archivo debe mostrarse, no solo descargarse** — miniatura, eliminación, reemplazo: [Vista previa del archivo](/es/smart/content/file-preview/).
- **El hombre selecciona y carga los archivos** — [Carga de archivos](/es/smart/forms/file-upload/).

## Tareas habituales

### Enlace al archivo

`href`, `target` · [Referencia](#atributos)

Enlace al archivo descarga el archivo en la misma pestaña con el nombre indicado en `file-name`. `target="_blank"` en cambio abre el archivo para visualización en una nueva pestaña: al enlace se le muestra el símbolo de pestaña nueva, y el lectores de pantalla escucha «se abrirá en una nueva pesta tenga».

:::example {id="smart-components/download-file/link" label="Enlaces" preview=sandbox}
:::

`file-name` es el nombre visible del archivo. Indícalo siempre. `file-type` muestra su tipo, por ejemplo «PDF» o «XLSX», delante del tamaño: «PDF · 2,4 MB». `file-size` contiene únicamente el tamaño en formato legible, por ejemplo «2,4 MB». Si se omite, el componente consulta una vez la dirección del archivo para obtenerlo. Si conoces el tamaño, indícalo para evitar esa petición.

### El archivo prepara la aplicación.

`sf-file-download-request`, `state` · [Referencia](#eventos)

Sin `href`, el clic dispara un evento y la aplicación realiza el archivo: informe, descarga, archivo. Durante este tiempo establece `state="preparing"`: en el lugar del signo gira un indicador, a su lado aparece «Preparando el archivo…», y el clic repetido no tiene efecto. Cuando el archivo esté listo, la aplicación asigna su tamaño en `file-size`, dirección en `href` y devuelve `state="ready"`: el archivo, al que llegó la persona, se descarga una sola vez.

:::example {id="smart-components/download-file/prepare" label="Descarga" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| Campo `detail` | Contenido |
| :--- | :--- |
| `href` | dirección del archivo; en el botón sin dirección — cadena vacía |
| `fileName` | nombre del archivo |

#### Larga preparación

`value`, `cancelable`, `sf-file-download-cancel` · [Referencia](#atributos)

Si el archivo tarda mucho en prepararse, indique cuánto ya se ha preparado: `value` — porción en porcentaje del 0 al 100. En lugar del signo se dibuja un anillo, junto con «Preparando… 45 %». Sin `value`, el indicador gira y muestra «Preparando el archivo…».

`cancelable` coloca junto a la línea «Cancelar» mientras se prepara el archivo. Al hacer clic, se envía el evento `sf-file-download-cancel`: la aplicación detiene su trabajo y la línea vuelve inmediatamente lista. Si la aplicación cancela este evento, lo devuelve automáticamente `state="ready"`.

:::example {id="smart-components/download-file/progress" label="Larga preparación" preview=sandbox log_console=true log_open=false}
:::

## Aspecto visual

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño adapta el elemento al texto y a los botones adyacentes: cada tamaño de altura coincide con el de el botón de ese mismo nivel — 28, 32, 40, 48 y 56 px en pantalla ancha. En el ejemplo, junto a cada archivo, hay un botón con el mismo nivel de tamaño.

:::example {id="smart-components/download-file/sizes" label="Tamaños" preview=inline}
:::

### Ancho completo

`full-width` · [Referencia](#atributos)

Sin atributo, la línea tiene el ancho del texto, pero no más ancho que el contenedor. `full-width` la estira hasta el ancho completo del contenedor: así, los archivos en la lista de adjuntos se alinean en una columna uniforme de anchura.

:::example {id="smart-components/download-file/full-width" label="Ancho completo" preview=sandbox}
:::

### Tipo de archivo

`file-type` · [Referencia](#atributos)

El tipo de palabra antes del tamaño indica qué archivo; el signo de descarga permanece en su lugar.

:::example {id="smart-components/download-file/icons" label="Tipo de archivo" preview=inline}
:::

## Estados

### Preparación y error

`state`, `error-text` • por defecto `state="ready"` • [guía](#atributos)

Mientras la aplicación prepara el archivo, el elemento muestra el estado de preparación. Si no se logra compilar el archivo, aparece el mensaje «No se pudo preparar el archivo» junto con el botón «Reintentar»: su presión dispara el evento `sf-file-download-retry`, y la aplicación vuelve a preparar el archivo. `error-text` agrega al mensaje que ocurrió y qué hacer.

:::example {id="smart-components/download-file/states" label="Estados" preview=sandbox log_console=true log_open=false}
:::

### Inaccesible

`disabled` · [Referencia](#atributos)

Archivo no accesible — botón sin dirección, incluso si `href` está definido; no envía eventos.

:::example {id="smart-components/download-file/state-disabled" label="Inaccesible"}
:::

## Accesibilidad

El nombre de la etiqueta o del botón se compone del nombre y del tamaño del archivo. `aria-label` lo reemplaza completamente: incluya el nombre del archivo, por ejemplo «Descargar informe del cuarto trimestre, PDF, 2,4 MB».

Enlace y botón: una tecla Tab; el enlace se activa con Enter, el botón — con Enter y espacio. Los signos están ocultos del hablante de pantalla.

El enlace con `target="_blank"` informa al narrador de que se abrirá una pestaña nueva. La preparación del elemento la marca `aria-busy`, y el error se indica mediante un mensaje bajo el archivo; el propio clic no emite ninguna notificación.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño: cuanto mayor sea el número, más grande será. |
| `full-width` | sí/no | ninguno | — | La línea ocupa toda la anchura del contenedor; sin atributo, la línea tiene anchura igual al ancho del texto, pero no es más ancha que el contenedor — como full-width del sf-button. |
| `file-name` | cadena | vacío | — | Nombre visible del archivo y nombre con el que se guarda. Vacío — última parte de la dirección, en caso contrario «Archivo» en el idioma de la página. |
| `file-size` | cadena | vacío | — | Tamaño en unidades de página («2,4 MB»). El lector de pantalla lo escucha en unidades de palabras («2,4 megabytes»). Vacío cuando href apunta al servidor de esta misma página — el tamaño se consulta con una solicitud HEAD y se escribe en el idioma de la página; cualquier otro enlace (fuente diferente, data:, blob:) no se consulta — especifique el tamaño. |
| `file-type` | cadena | vacío | — | El tipo de archivo es una palabra (PDF, XLSX); está frente al tamaño de: &amp; PDF; 2,4 MB &gt; . En file-size, el tipo no escribe. |
| `href` | cadena | vacío | — | Dirección del archivo. |
| `download` | sí/no | ninguno | — | Dejado para compatibilidad: el enlace al archivo lo descarga en la misma pestaña, independientemente de si se ha especificado o no el atributo; solo abre una nueva pestaña si el valor es target="_blank". |
| `disabled` | sí/no | ninguno | — | El botón no es accesible, el enlace no funciona. |
| `state` | cadena | `ready` | `ready`, `preparing`, `error` | ready: el archivo está listo para descargar. preparing: la aplicación está generándolo. Un indicador sustituye al icono (un anillo si se proporciona value), se muestra «Preparando archivo…» o «Preparando… 45 %» y se establece aria-busy. Las pulsaciones no tienen efecto. «Cancelar» permanece disponible mientras sea posible cancelar. El inicio de la operación se anuncia. Cuando la aplicación vuelve a establecer ready con href, el archivo solicitado se descarga si han pasado menos de 10 s y la página sigue visible. En caso contrario, la fila indica «Listo» y ofrece «Descargar». También se anuncia el final. error: si no se pudo generar el archivo, la cuadrícula reúne el icono de error, el mensaje y «Reintentar». Se muestran «No se ha podido descargar» y error-text un nivel por debajo. «Reintentar» aparece al final de la primera línea. Pasa debajo del texto si la columna mide menos de 360 px o quedan menos de 16 caracteres para el nombre. Si tampoco cabe ahí, aparece solo como icono, con nombre en aria-label y en la ayuda. El error se anuncia inmediatamente. |
| `error-text` | cadena | vacío | — | Por qué el archivo no se compiló y qué ocurrirá a continuación: la última línea del texto de la línea de error, dentro de su marco, en un nivel de tamaño menor al nombre («El servidor no respondió. El archivo se compilará de nuevo.»). |
| `target` | cadena | vacío | — | Dónde se abre el enlace. Vacío, por defecto, el archivo se descarga en la misma pestaña. _blank — el archivo se abre para visualización en una nueva pestaña: el enlace muestra el símbolo de nueva pestaña, y el lectores de pantalla escucha «(se abrirá en una nueva pesta tenga)». |
| `value` | número | — | de 0; a 100 | Mientras se prepara el archivo: parte lista en porcentajes (0–100, dentro de ese rango), se dibuja un anillo en lugar del icono y muestra «Preparando… 45 %». No — el indicador de carga y «Preparando el archivo…». |
| `cancelable` | sí/no | ninguno | — | Mientras el archivo se prepara, junto a la línea aparece «Cancelar»; al hacer clic se envía una cancelación, y si el manejador no la anula, la línea vuelve a estar lista — como la cancelación del sf-progress-run. |
| `aria-label` | cadena | vacío | — | Nombre de enlace o botón para lectores de pantalla en lugar del nombre y tamaño del archivo; denomina al archivo en él. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | La persona pulsó el archivo: solicitud de su obtención (sf-file-download-request), que puede cancelarse. La página que la cancela inicia la descarga: mientras se prepara el archivo, establece state="preparing" (y value progresivamente), luego ready con href o error. El nombre anterior sf-file-download-download permanece en funcionamiento hasta 2027-01-01. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | La persona pulsó «Repetir» en la línea que no se pudo preparar: la aplicación la prepara de nuevo y establece el estado; cuando el archivo esté listo, se descarga, como tras el primer clic. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | La persona pulsó «Cancelar» junto al archivo que se está preparando (puede cancelarse): la aplicación para de ejecutarse. Si el manejador no canceló el evento, la línea vuelve inmediatamente lista; la aplicación que lo cancela establece ready por sí misma. En ambos casos, la cancelación se informa. |

### Variables

Variables públicas: nombre estable, valor se asigna al propio elemento o a cualquier padre.

| Variable | Qué define |
| :--- | :--- |
| `--sf-file-download-background-color` | Relleno en estado inactivo; con enfoque, clic y en estado no accesible propio. |
| `--sf-file-download-border-color` | Color del borde en estado inactivo. |
| `--sf-file-download-radius` | Redondez. |
| `--sf-file-download-padding` | Margen interno. |
| `--sf-file-download-gap` | Espacio entre la iconografía, el nombre y el tamaño. |
| `--sf-file-download-icon-size` | Tamaño de la icona. |
| `--sf-file-download-icon-color` | Color de la icona. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-file-download>`, contrato `smart.file-download` versión `1.6.3` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un enlace; se recomienda una etiqueta o `aria-label`; desde teclado: `Tab`, `Enter`, `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-download` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-download` |

## Véase también

- [Botones](/es/smart/actions/buttons/) — acción sin archivo.
- [Descarga del archivo en clases](/es/components/actions/download-file/) — el mismo elemento en marcado estático.
