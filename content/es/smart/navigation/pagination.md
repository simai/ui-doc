---
title: "Paginación"
description: "Permite recorrer una lista paginada mediante flechas, un campo de número de página, un selector de tamaño y la carga de más resultados."
---

# Paginación

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

La paginación permite recorrer listas largas, como un catálogo, los resultados de una búsqueda o una tabla de administración. Muestra la posición actual y permite cambiar de página. La aplicación proporciona los totales y carga los registros correspondientes en respuesta a los eventos.

Para ir al artículo o registro contiguo, usa [Navegación entre páginas](/es/smart/navigation/pager/). Para el marcado estático, consulta [paginación basada en clases](/es/components/navigation/pagination/).

## Ejemplo

:::example {id="smart-components/pagination/overview" label="Resultado" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Marcado

Proporciona los números de la lista, su apariencia y el nombre del marcador de navegación.

```html
<sf-pagination appearance="numbers" aria-label="Páginas del catálogo"
  current="1" total="240" page-size="20"></sf-pagination>
```

Coloca `total` en el número de registros, `page-size` en el número por página y `current` en el número de página actual, comenzando en 1. El componente calcula el número de páginas y mantiene `current` dentro del rango.

## Variantes

Usa `appearance` para seleccionar un diseño. En los extremos de la lista, el botón no disponible permanece en su lugar y está deshabilitado. La fila mantiene su ancho mientras los usuarios navegan.

### Campo de número de página

`appearance` • `field` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="field"` para una tabla de administración compacta: “|‹ ‹ [3] de 12 › ›|.” Ingresa un número y presiona `Enter`. Los valores fuera de rango se limitan al primer o último página. El campo ajusta al número más largo posible, así que su anchura se mantiene estable.

:::example {id="smart-components/pagination/field" label="Campo de número de página"}
:::

### Números de página

`appearance` • `field` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="numbers"` para un sitio, catálogo o búsqueda: “‹ 1 … 4 [5] 6 … 12 ›.” La fila tiene hasta siete posiciones, o cinco en un teléfono. La primera y última páginas permanecen visibles. Un ellipsis marca un vacío.

:::example {id="smart-components/pagination/numbers" label="Números de página"}
:::

### Anterior y siguiente

`appearance` • `field` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="arrows"` para un número aproximado o desconocido de páginas: “‹ Anterior · Página 3 · Siguiente ›.” No hay un control de página final ni campo de página. “Siguiente” permanece disponible mientras `has-next` indique otra página.

:::example {id="smart-components/pagination/arrows" label="Anterior y siguiente"}
:::

### Inicio y continuación

`appearance` • `field` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="cursor"` para una lista que devuelve lotes y sabe solo si existe otro lote (`has-next`). Muestra “Inicio · Continuar ›” sin números de página ni control de página final.

:::example {id="smart-components/pagination/cursor" label="Inicio y continuación"}
:::

### Cargar más

`appearance` • `field` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="more"` para mostrar un botón «Mostrar 20 más», el estado «Se muestran 40 de 240» y una barra de progreso fina. Al pulsar el botón se solicita otro lote para añadirlo a la lista (`sf-pagination-load-more`). `current` indica cuántos lotes se han mostrado. Cuando todos los registros son visibles, el botón desaparece y el estado permanece. Esta disposición siempre se muestra separada de las flechas de navegación.

:::example {id="smart-components/pagination/more" label="Cargar más" log="sf-pagination-load-more" log_open=false}
:::

### Tamaño

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

`size` es el nivel de la escala de tamaños para los campos, los botones y los números de página: `1` (predeterminado) o `1/2`. La densidad de la administración la define la región, no `size` (consulta «Densidad» más abajo).

:::example {id="smart-components/pagination/sizes" label="Dos tamaños"}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), los campos, los botones y los números de página bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/pagination/density" label="Normal y compacta" preview=inline}
:::

## Estados

### Límites de la lista

En la primera página, Primero y Anterior están desactivados. En la última página, Siguiente y Último están desactivados. Los botones permanecen en su posición.

:::example {id="smart-components/pagination/ends" label="Primera y última página"}
:::

### Cargar más registros

`show-more-busy` • [referencia de atributos](#atributos)

Marca `show-more-busy` para indicar que el botón "Mostrar más" está ocupado mientras la aplicación recupera registros.

:::example {id="smart-components/pagination/show-more-busy" label="Botón Cargar más durante la carga"}
:::

### Total desconocido

`count-known`, `has-next`, `can-count` • [referencia de atributos](#atributos)

Si la lista no cuenta los registros en cada solicitud, establece `count-known="false"` y usa `has-next` para indicar si quedan páginas. El campo omite el total («de 12»). Con `can-count`, la flecha que lleva a la última página solicita primero el total: emite `sf-pagination-count` e indica el motivo en `detail.reason`. El componente muestra un estado de espera. Cuando llegue el total, proporciona `total` y `count-known` y desactiva `counting`.

:::example {id="smart-components/pagination/unknown-count" label="Total desconocido"}
:::

## Comportamiento

### Datos desde un origen

`data-sf-source` • `data-sf-for`

La paginación lee el origen por sí misma (`data-sf-source`) o sigue a una lista cercana: `data-sf-for="<id>"` toma el origen del elemento con ese id, muestra sus páginas, y el cambio de página, «Mostrar más» y el cambio de tamaño leen el mismo origen. Su `page-size` y su página actual definen la primera lectura de la lista, y una nueva consulta la devuelve a la primera página. Mientras no hay páginas, la paginación no las dibuja y establece `aria-busy`; el error y «Reintentar» los muestra la lista a la que sigue. Más información en [Datos de la página](/es/guide/smart-components/data/#datos-de-la-página-data-sf-source).

```html
<sf-list id="orders" label="Pedidos" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### Navegación y eventos

El componente actualiza `current` y emite un evento que se propaga. La aplicación carga entonces los registros. El payload `event.detail` contiene solo datos y omite el elemento.

| Event | Cuándo se emite | Campos `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | Se abre una página diferente. | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | El usuario presiona Cargar más. | `direction` (siempre `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | El componente solicita el número total de elementos. | `reason`, `current`, `pageSize` |

Usa `goToPage(n)` y `showMore()` para las mismas acciones del código. El ayudante `onPageChange(handler)` pasa el nuevo número de página como su primer argumento.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Enlaces y URL de la página

`href`, `page-param`, `page-in-title` • [referencia de atributos](#atributos)

Asigna a `href` una plantilla de URL con `{page}` para el número y `{page-size}` para el tamaño de página, por ejemplo `?page={page}`. Los números y las flechas se muestran como enlaces, incluidos `rel="prev"` y `rel="next"`. Así puede usarse sin JavaScript una lista generada en el servidor. Cancela `sf-pagination-change` para cargar la página en el mismo lugar sin seguir el enlace. Usa `page-param` para guardar el número en la URL y admitir los botones Atrás y Adelante del navegador. Con `page-in-title` se añade el número al título del documento, por ejemplo «Noticias — Página 3».

```html
<sf-pagination appearance="numbers" aria-label="Páginas de noticias"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Pie de una lista administrativa

El rango de registros (“41–60 de 240”) y el selector de tamaño de página (“20 por página ▾”) pertenecen a la lista. El [vista de datos](/es/sets/view/table/) pie de página los muestra junto con `field` paginación, además de acciones para las filas seleccionadas.

### Rótulos

Etiquetas y nombres accesibles de los botones, incluyendo Anterior, Siguiente, Primero, Continuar, Mostrar más y Página, siguen el lenguaje de la página. Sobrescriba términos individuales con `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label` o con los demás atributos del referente.

## Accesibilidad

- El elemento raíz es una región de navegación `nav` con un nombre predeterminado («Result pages» en inglés). Si la página contiene varias listas, asigna a cada una un `aria-label` distinto.
- Los botones o enlaces con iconos de flecha tienen nombres accesibles y herramientas de información. En modo `numbers`, la página actual tiene `aria-current="page"`.
- El campo numérico tiene etiqueta “Página:” y navega por `Enter`. El campo y las flechas son paradas ordinarias `Tab`.
- Un botón de borde deshabilitado permanece en su lugar y expone su estado deshabilitado. Un enlace deshabilitado pierde su URL y adquiere `aria-disabled`.
- En modo `arrows`, la posición es una región en tiempo real. Un lector de pantalla anuncia la nueva página. Si los registros recién cargados aparecen en otro lugar de la página, anuncíalos en una región `role="status"`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `appearance` | string | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | Usa `field` para un campo compacto de página dentro de una tabla, `numbers` para mostrar hasta siete posiciones (cinco por debajo del punto de ruptura sm) con enlaces si está configurado `href`, `arrows` cuando se desconoce el número de páginas, `cursor` para la paginación por cursor o `more` para un botón de carga con contador y barra de progreso. Los controles de los extremos permanecen visibles para conservar la anchura de la fila. Hasta el 1 de enero de 2027, omitir el atributo mantiene el pie anterior: intervalo, selector de tamaño de página, campo de página, fila separada para cargar más y barra de progreso. Las listas nuevas componen estos controles por separado. |
| `middle` | boolean | true | — | Mostrar el resumen de navegación y recolección de páginas. |
| `main-class` | string | vacío | — | Marco de clases de utilidad para la sección de navegación. |
| `page-label` | string | — | — | Prefijo accesible de los botones numerados de página. Si se deja vacío, se usa el texto del idioma de la página («Page» en inglés). |
| `previous-label` | string | — | — | Nombre accesible del botón que lleva a la página anterior. Si se deja vacío, se usa el texto del idioma de la página («Previous page» en inglés). |
| `next-label` | string | — | — | Nombre accesible del botón que lleva a la página siguiente. Si se deja vacío, se usa el texto del idioma de la página («Next page» en inglés). |
| `last-label` | string | — | — | Etiqueta visible del botón de compatibilidad que lleva a la última página. Si se deja vacío, se usa el texto del idioma de la página («Last» en inglés). |
| `show-more-text` | string | — | — | Etiqueta del botón de compatibilidad que muestra más resultados. Si se deja vacío, se usa el texto del idioma de la página («Show more» en inglés). |
| `total` | integer | `10` | 0 o superior | Número total de elementos, mayor o igual que cero. |
| `page-size` | integer | `10` | 1 o superior | Número de elementos por página, mayor que cero. |
| `page-size-label` | string | — | — | Etiqueta visible y accesible del selector de resultados por página. Si se deja vacío, se usa el texto del idioma de la página («Per page:» en inglés). |
| `count-known` | boolean | true | — | Si se conoce el número de registros. Un host que no cuenta cada respuesta lo establece en false, y la vista muestra dicho número en lugar de mostrarlo. |
| `total-exact` | boolean | true | — | false cuando total es una estimación: la fila muestra “~N”, no se ofrece el número de la última página ni el total de páginas como exactos, y el enlace de conteo pide el número (vocabulario 1.1.5 total-exact; puerta 29) |
| `can-count` | boolean | false | — | ¿Puede el anfitrión contar con la solicitud? Sin ella, la vista ofrece nada y pide nada. |
| `counting` | boolean | false | — | ¡Un conteo está en camino; la vista muestra una espera breve en lugar del número. |
| `has-next` | boolean | false | — | Si existe una página más. Es lo que se mueve hacia adelante y Mostrar más cuando no se envió un total. |
| `loading` | sí/no | no | — | Primera página en camino: la paginación no dibuja páginas (no las conoce, y una suposición, «1 2» a partir del total predeterminado, mostraría una página que no existe) y establece `aria-busy`. Con su propio origen muestra el indicador de carga; cuando sigue a otro elemento, lo muestra ese elemento. Cualquier valor quita el error (`load-failed`); el origen sf.data (`data-sf-source` o `data-sf-for`) lo activa por sí mismo y lo quita con la primera página. |
| `show-count-label` | string | — | — | Texto del botón que solicita al componente anfitrión el número total de resultados. Si se deja vacío, se usa el texto del idioma de la página («Show the number» en inglés). |
| `counting-label` | string | — | — | Nombre accesible del indicador de espera mientras se calcula el total. Si se deja vacío, se usa el texto del idioma de la página («Counting» en inglés). |
| `first-label` | string | — | — | Nombre accesible y texto de ayuda del botón que lleva a la primera página. Si se deja vacío, se usa el texto del idioma de la página («First» en inglés). |
| `page-field-label` | string | — | — | Etiqueta del campo donde se introduce el número de página. Si se deja vacío, se usa el texto del idioma de la página («Page:» en inglés). |
| `show-more-busy` | boolean | false | — | Marca el control Mostrar más como funcional mientras el anfitrión recupera la siguiente parte; está deshabilitado y muestra un cargador. |
| `shown-label` | string | — | — | Abajo del botón de carga. Usa `{shown}` para el conteo visible y `{total}` para el total. Por defecto, muestra el texto localizado “Mostrando {shown} de {total}”. Una región de estado educado lo anuncia después de que cada lote se cargue. |
| `load` | string | `button` | `button`, `auto` | Con `button`, presiona “Mostrar 20 más” para solicitar el lote siguiente. Con `auto`, desplazando el botón hacia la vista también solicita un lote, por ejemplo en paneles laterales y seleccionadores. Nunca se activa solo porque la página se cargó. Ambos modos mantienen el botón para usuarios con teclado y navegadores sin IntersectionObserver. Ambos emiten `sf-pagination-load-more`. |
| `size` | string | `1` | `1/2`, `1` | El paso de la escalera de tamaños, sus campos, botones, etiquetas y números de página toman: 1, o el denso 1/2 de un administrador. |
| `href` | string | vacío | — | La dirección de una página como plantilla, {page} para su número y {page-size} para el tamaño de la página (“?page= {page} ”). Configura, las flechas son enlaces con rel prev/next y una página introducida en el campo se abre por su dirección; un oyente que cancela sf-pagination-change interrumpe el movimiento y el enlace no se sigue. Vacío: las flechas son botones. |
| `page-param` | string | vacío | — | El nombre del parámetro de consulta de la dirección que contiene la página ("page"). Establece, la página se lee de la dirección cuando se coloca el elemento y en Atrás y Forward (reportada como sf-pagination-change), y un movimiento la escribe como una entrada nueva en el historial; la página 1 es la dirección sin él. Vacío: la dirección no se modifica. |
| `page-in-title` | boolean | false | — | Agrega el número de página al título del documento, como en “Noticias — Página 3”. Página 1 y al eliminar el elemento se restablece el título original. Activa esta función en solo un componente de paginación por documento. |
| `current` | integer | `1` | 1 o superior | la página que se lee, de 1 (vocabulario 1.1.5 página) |
| `aria-label` | string | vacío | — | Nombre accesible de la región de navegación. Si se deja vacío, se usa el texto del idioma de la página («Result pages» en inglés). |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `goToPage(args: object\|number)` | object | Mueve a una página: el número se interpreta como entero y se limita a 1.. pageCount cuando el conteo es conocido (solo a al menos 1 cuando no lo es). Emite sf-pagination-change cuando realmente cambia la página; no hace nada cuando el total es cero conocido. |
| `showMore()` | object | Emite sf-pagination-load-more con la paginación actual y el elemento dado; no realiza ninguna solicitud y no cambia el estado. |
| `loadFailed(args: object)` | objeto | La primera lectura falló y no hay nada que mostrar: la paginación no dibuja páginas y quita la carga. Con su propio origen muestra el error y, si el origen no está disponible, «Reintentar». El elemento al que sigue muestra su propio error y su propio «Reintentar». Lo quita una página que escribe el anfitrión (cambian `total`, `has-next`, `count-known`, `current` o `page-size`) o el ajuste `loading`. El origen sf.data (`data-sf-source` o `data-sf-for`) lo llama por sí mismo. |
| `getTopSection()` | objeto o null | Devuelve la sección superior (`.sf-pagination-top`), o null si no existe. |
| `getMainSection()` | objeto o null | Devuelve la sección principal (`.sf-pagination-main`), o null si no existe. |
| `getBottomSection()` | objeto o null | Devuelve la sección inferior (`.sf-pagination-bottom`), o null si no existe. |
| `setPageSize(size: number\|string)` | object | Establece un tamaño de página positivo, mantiene la página actual dentro del nuevo número de páginas y emite sf-pagination-size-change.. Un tamaño no positivo, no numérico o no cambiado se ignora. |
| `setAction(action: string)` | object | Elige una acción en lote por valor (un valor vacío elimina la selección) y emite sf-pagination-action-change cuando difiera del actual. |
| `setActionForAll(value: boolean)` | object | Establece si la acción en lote se aplica a todos los registros bajo el filtro y emite sf-pagination-action-for-all-change.; al habilitarlo también solicita el conteo (sf-pagination-count con motivo action-for-all) cuando el conteo aún no se conoce. |
| `setState(nextState: object)` | object | Escribe cada clave como su atributo en kebab-case: false, null, undefined o una cadena vacía elimina el atributo, true lo establece vacío, cualquier otro caso lo convierte en cadena. |
| `onPageChange(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-pagination-change; el manejador se llama con (current, detail, event). Ignora un manejador que no sea una función. |
| `onShowMore(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-pagination-load-more; el manejador se llama con (detalle, evento). Ignora un manejador que no sea una función. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-pagination-retry` | objeto vacío | «Reintentar» en el error del origen propio de la paginación (`load-failed error`; vocabulario §5, `retry`): la paginación muestra el indicador de carga y el anfitrión repite la misma petición (el origen sf.data lo hace por sí mismo). Cancelar el evento deja el error. Una paginación que sigue a otro elemento (`data-sf-for`) deja el error y su «Reintentar» a ese elemento y no envía nada. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-pagination>`, contrato `smart.pagination` versión `1.11.0` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Punto de navegación. Proporciona una etiqueta o `aria-label`. Navega con `Tab`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## Véase también

- [Paginación basada en clases](/es/components/navigation/pagination/) proporciona el mismo diseño en el marcado estático.
- [Lista desplegable](/es/smart/navigation/dropdown/) usa el mismo patrón de selección que el control de tamaño de página.
- Receta: [Pie de la lista](/es/recipes/find/list-bottom/)
