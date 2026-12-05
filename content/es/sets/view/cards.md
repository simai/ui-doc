---
title: "Tarjetas"
description: "sf-view-cards muestra los registros en una cuadrícula de tarjetas con portada, título y hasta cuatro campos. «Mostrar más» añade el siguiente grupo de resultados."
---

# Tarjetas

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

La vista de tarjetas organiza los registros en una cuadrícula con tantas columnas como quepan. Cada tarjeta tiene una portada procedente de un campo de archivo, un título y hasta cuatro campos. Al pulsar «Mostrar más», la aplicación devuelve otro lote de registros y la cuadrícula lo añade al final. Usa tarjetas para registros que se reconozcan por su imagen, como productos, fotos o documentos con portada.

**Componente preliminar del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Consulta la versión del componente en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

La cuadrícula presenta los pedidos en lotes de seis tarjetas. Pulsa una tarjeta para enviar `record.open` a la aplicación. «Mostrar más» solicita otro lote y lo añade al final de la cuadrícula.

:::example {id="smart-components/view-cards/overview" label="Pedidos en tarjetas" preview=sandbox}
:::

## Marcado

Normalmente, la [vista de datos](/es/sets/view/view/) con `layout="cards"` muestra las tarjetas. Solicita a la aplicación una ventana `{page, per_page}` de 24 registros por defecto, pasa la respuesta a la cuadrícula y atiende los eventos de apertura, selección y acciones sobre los registros seleccionados. Pulsa una tarjeta para abrir la [ficha del registro](/es/sets/view/properties/) junto a la lista.

```html
<sf-view layout="cards" aria-label="Productos" preferences-key="shop.products"></sf-view>
```

## Respuesta a la ventana solicitada

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campos de registro, como en una tabla */],
    records: [/* registros de este lote */],
    total: 240,
    view_config: {layouts: {cards: {/* configuración de tarjetas */}}},
  },
}
```

Si la aplicación desconoce el número total de registros, devuelve `has_next: true` en lugar de `total`. El botón «Mostrar más» permanece disponible mientras queden registros.

## Configuración de las tarjetas

Las configuraciones llegan en la respuesta de la aplicación, en `view_config.layouts.cards`:

| Clave | Qué controla |
| :--- | :--- |
| `cover_field` | Campo de archivos que proporciona la imagen de portada. Con `null` no se muestra portada; si se omite, se usa el primer campo con imágenes. |
| `cover` | `fit`: `cover` recorta la imagen para ajustarla al marco y `contain` la muestra completa. Valores de `ratio`: `1:1`, `4:3`, `3:4` y `16:9`. |
| `title_field` | Campo que se muestra como título. Si supera dos líneas, termina en «…». |
| `card_fields` | Hasta cuatro campos debajo del título. Se muestran con los componentes de campo comunes de SIMAI Framework. |
| `card_labels` | Indica si las etiquetas de campo son visibles. Los lectores de pantalla siguen anunciándolas cuando están ocultas visualmente. |
| `size` | `s`, `m`, `l` — anchura mínima de la tarjeta |
| `density` | `default` o `compact` |
| `more` | Con `button` aparece el botón «Mostrar más» debajo de la cuadrícula. |

Las tarjetas no agrupan los registros. Para distribuirlos según el valor de un campo, utiliza el [tablero](/es/sets/view/board/).

## Accesibilidad

Las flechas recorren la cuadrícula por filas. Intro abre el registro, Espacio selecciona la tarjeta, Mayús+F10 abre su menú y Escape quita la selección. Al pulsar «Mostrar más», el foco se mantiene en el mismo lugar.

## Véase también

- [Presentación de datos](/es/sets/view/view/) `layout="cards"` y puerto de datos.
- [Tablero](/es/sets/view/board/) — registros organizados en columnas por el valor del campo.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `view` en la versión `view-b3726e054f88`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view-cards>` |
| Finalidad | Tarjetas del conjunto `view`. Presentan los registros en una cuadrícula cuyo número de columnas se adapta a la anchura disponible. Cada tarjeta incluye una portada, un título y hasta cuatro campos en el resumen. «Mostrar más» añade la página siguiente. `<sf-view layout="cards">` las muestra donde las haya habilitado el autor. |
| Contrato | `smart.view-cards`, versión `1.5.4` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="block"`; mientras espera datos, dibuja su esqueleto ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `size` — `string`, por defecto `1/2`, valores: `1/2`, `1`. Nivel de tamaño de fuente y elementos de tarjeta.
- `card-size` es de tipo `string` y empieza vacío. Admite un valor vacío, `s`, `m` o `l`. Sustituye el tamaño `size` de `layouts.cards`. Los tamaños `s`, `m` y `l` establecen anchuras mínimas de 224, 288 y 352 px en escritorio (`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`). Las columnas se ajustan al espacio disponible. Si se omite, se aplica el tamaño configurado (`m`).
- `selectable` — `boolean`, por defecto `true`. Las tarjetas tienen un marcado de selección; el espacio marca la tarjeta, Shift+espacio marca un rango.
- `creatable` es de tipo `boolean` y su valor predeterminado es `false`. Si la lista está vacía, ofrece la acción «Crear» (evento `create`).
- `total` es de tipo `integer` y admite valores desde 0. Total de registros filtrados que calcula la aplicación. Si se omite, se cuentan los registros visibles.
- `has-next` — `boolean`, por defecto `false`. ¿Existe la página siguiente (`has_next` respuesta)? No especificado — `total` registros mostrados más.
- `count-known` — `boolean`, por defecto `true`. `false`, cuando el host no lo considera: «Mostrado N» sin «de M».
- `keep-selection` es de tipo `boolean` y su valor predeterminado es `false`. Conserva la selección de registros fuera de la pantalla. `sf-view` activa el atributo para mantener la selección entre páginas de tarjetas. Cada modo mantiene su propia selección. `selected` puede identificar registros de otras páginas y la barra los incluye en el total.
- `all-selected` es de tipo `boolean` y su valor predeterminado es `false`. Indica que se han seleccionado todos los registros filtrados mediante «Seleccionar los N» en la barra de tarjetas. La selección de la tabla es independiente. Todas las tarjetas aparecen marcadas, la barra muestra el total y las acciones solicitan `scope: all`. Desmarcar una tarjeta cancela la selección global.
- `bulk-bar` es de tipo `boolean` y su valor predeterminado es `true`. Controla si las tarjetas muestran su propia barra de selección. `sf-view` establece `false` para reutilizar la barra de la lista y mantener una sola barra al cambiar desde la tabla.
- `current` — `string`, por defecto vacío. Registro abierto en la ficha del registro junto con la lista: su ficha está marcada.
- `aria-label` es de tipo `string`. Su valor predeterminado está vacío.
- `records` es de tipo `array` y su valor predeterminado es `[]`. Registros en el orden de la vista. Incluye todas las páginas solicitadas hasta el momento (ventana `{page, per_page}`).
- `fields` es de tipo `array` y su valor predeterminado es `[]`. Descripciones de campos (columnas de `sf-view`), incluidos los de portada, título y contenido. Los campos de la tarjeta se presentan con los renderizadores comunes de SIMAI Framework.
- `options` es de tipo `object` y su valor predeterminado es `{}`. Opciones de `layouts.cards` en `simai.view-config/1`: `cover_field` (campo de archivo o `null`, por defecto el primer campo de imagen), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (hasta cuatro), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`) y `per_page` (24). Este modo no agrupa los registros.
- `actions` — `array`, por defecto `[]`. Acciones del host para los marcados (acciones grupales `sf-view`); también aparecen en el menú de la ficha correspondiente.
- `selected` — `array`, por defecto `[]`. Marcado `id`.
- `empty-context` — `object`, por defecto `{}`. ¿Por qué el listado está vacío, como lo sabe `sf-view`: `{kind: no-data|nothing-found|no-access|error, message?}`; dibuja `sf-empty-state`.

### Métodos

- `appendRecords(args: object)` devuelve `object`. Añade al final la página siguiente de registros que proporciona la aplicación en respuesta a `more` cuando se usa el componente sin `sf-view`. Omite los registros ya visibles.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-cards-open` — `detail`: `{ id: any, trigger: string }`. Pulsar una tarjeta, Intro o «Abrir» en su menú (vocabulario: `open`, con `trigger` igual a `pointer|keyboard|menu|api`) abre la ficha del registro en la aplicación (`sf-view-properties` junto a la lista).
- `sf-view-cards-select` — `detail`: `{ ids: array, all: boolean }`. La selección ha cambiado (vocabulario: `select`). `all` vale `true` mientras «Seleccionados los N» incluya todos los registros filtrados y `false` al cancelar esa selección.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. «Mostrar más» solicita la página siguiente. La aplicación la devuelve y `sf-view` la añade mediante `records`. Si no hay vista de datos, la aplicación llama a `appendRecords`.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. Ahora aparecerá el menú de la ficha (botón derecho, Shift+F10, «⋯»); anule el evento para dibujar su menú del host.
- `sf-view-cards-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Acción de la aplicación elegida para la selección (`scope: selection`) o desde el menú de una tarjeta (`scope: record`). Incluye `scope: all` mientras estén seleccionados todos los registros filtrados.
- `sf-view-cards-create` — no transmite nada. «Crear» en una lista vacía.
- `sf-view-cards-reset` — no transmite nada. «Restablecer filtro», en el que no se encontró nada: el host borra la búsqueda y los filtros.
- `sf-view-cards-refresh` — no transmite nada. «Repetir» después de un fallo al cargar.

### Accesibilidad

- Rol: lista.
- Nombre accesible: interno.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Foco: la lista se anuncia con el nombre indicado por `aria-label` y el número de registros, o «Tarjetas, N» por defecto. La cuadrícula tiene una sola parada de tabulación. Las flechas recorren las filas visibles, Intro abre el registro y Espacio selecciona la tarjeta. Una región dinámica de prioridad baja anuncia la posición y los cambios de selección. Al cerrar la ficha del registro, el foco vuelve a su tarjeta.

### Código fuente

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
