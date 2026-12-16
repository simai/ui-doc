---
title: "Acciones en lote"
description: "Barra para una lista con elementos seleccionados. Indica cuántos hay, permite actuar sobre la selección o seleccionar todos los resultados, pide confirmación antes de una acción destructiva y comunica el resultado."
---

# Acciones en lote

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

La barra de acciones en lote aparece cuando hay elementos seleccionados. Indica cuántos hay, muestra hasta tres acciones como botones y reúne las demás en «⋯». El aspa borra la selección. La misma barra sirve para tablas, tarjetas, galerías, árboles y listas. La lista gestiona los elementos seleccionados y ejecuta la acción. La barra muestra la selección, pide confirmación antes de una acción destructiva y comunica el resultado.

## Ejemplo

Marque varios pedidos y elija una acción. «Archivar» se puede cancelar en el aviso, «Eliminar» en el menú «⋯» pregunta primero. Código — en la pestaña JavaScript.

:::example {id="smart-components/bulk-actions/overview" label="Pedidos: selección y acciones" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Marcado

La lista coloca una barra tras sí y escribe en ella cuántos se han seleccionado:

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` — cuánto se ha seleccionado actualmente. Mientras que `0`, no hay barras. La lista muestra este valor cada vez que cambie la selección.
- `page-count` — número de registros en la pantalla, `total` — número total según el filtro. Cuando se selecciona toda la página y hay más registros según el filtro, la barra ofrece «Seleccionar todos los 240».
- `count-text` — propia línea de cuenta en lugar de «Seleccionado N» («Seleccionado 3 · con anidados 48»).
- `actions` — acciones. La propiedad se define desde el script o en el bloque de configuración `<script type="application/json" data-sf-settings>`:

```js
bar.actions = [
  {id: 'publish', text: 'Publicar', icon: 'public', 'done-text': 'Publicado'},
  {id: 'archive', text: 'En el archivo', icon: 'archive', undo: true},
  {id: 'delete', text: 'Eliminar', icon: 'delete', status: 'danger'},
];
```

| Campo de acción | Qué define |
| :--- | :--- |
| `id`, `text`, `icon` | Clave de la acción en los eventos, etiqueta e icono. En el teléfono, la acción muestra un icono; la acción sin icono se va a «⋯». |
| `status: 'danger'` | Acción peligrosa: siempre el último en «⋯», en rojo, y antes de ello la pregunta «Eliminar 2 elementos?» con «Volver no será posible». |
| `confirm` | Pregunta antes de la acción: `true` — en términos de franjas; objeto — sus propias palabras: `question`, `accept-text`, `consequence`. `false` retira la pregunta del acción peligrosa. |
| `undo: true` | Acción reversible: se ejecuta inmediatamente, y en el aviso aparece «Cancelar». |
| `done-text` | Palabra final: «Eliminado: 5»; sin ella — «Listo: 5». |
| `long` | `true` — la acción se ejecuta en el fondo, `false` — en la barra, independientemente de la cantidad de registros. |
| `min`, `max`, `reason` | La acción está disponible solo con un número específico de elementos seleccionados; la razón la indica la sugerencia. |
| `disabled` | La acción no está disponible; el foco se detiene en él. |
| `priority` | ¿Qué acciones se asignan a los botones: menor número — antes; `pin` — siempre primero. Acción peligrosa sigue en «⋯». |

## Variantes

### Lugar

`place` • por defecto `dock` • [guía](#atributos)

| Valor | Cuándo usarlo |
| :--- | :--- |
| `dock` | A la derecha, ocupando toda su anchura; al desplazarse, la barra se adhiere al borde inferior de la pantalla. |
| `top` | En el lugar de la barra de herramientas, encima de la lista, en el contenedor principal. |
| `float` | Ficha en el centro del borde inferior de la ventana: para galerías y tarjetas sin su línea debajo de la lista. |
| `inline` | Una línea normal en un flujo. |

La lista coloca el elemento por sí mismo: después de `dock` y `inline`, antes de `top`.

:::example {id="smart-components/bulk-actions/place" label="Encima de la lista, debajo o en una fila"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` — nivel de los botones y del contador: `1/2`, `1`, `2`. Sin él, la banda toma el tamaño del elemento más cercano con tamaño circundante — normalmente de una lista. La altura de la banda es la altura del botón de este nivel más 4 px arriba y abajo.

:::example {id="smart-components/bulk-actions/sizes" label="Tres niveles de tamaño"}
:::

## Estados

### Todo según el filtro

`all-selected` · [Referencia](#atributos)

Cuando se selecciona toda la página (`count` igual a `page-count`) y `total` es mayor, la barra muestra «Seleccionar todos 240». En el teléfono, cuando el grupo no cabe en una sola línea, la sugerencia aparece en «⋯». Después de hacer clic, dice «Seleccionados todos 240», establece `all-selected`, y la acción siguiente proviene de `scope: 'all'`. «Solo esta página (12)» vuelve el seleccionado al pantalla; cualquier otro cambio de selección también. Acciones con más de 100 registros se ejecutan en segundo plano: en la barra aparece temporalmente «en segundo plano», el resultado se muestra en el mensaje emergente.

:::example {id="smart-components/bulk-actions/all" label="Seleccionar los 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Movimiento y resultado

`progress()`, `result()` · [Referencia](#métodos)

La barra muestra el avance de una operación breve mediante `progress({done, total})`, por ejemplo «Procesando: 4 de 12», y deshabilita las acciones hasta el final. `result({id, ok, failed})` comunica el resultado. Si todo sale bien, sustituye el contador durante cuatro segundos por «Eliminados: 5». Si hay fallos, muestra «Completados: 10 de 12 · 2 errores». «Más información» indica qué elementos fallaron y por qué. «Reintentar con 2» repite la acción; la lista mantiene seleccionados los elementos pendientes.

:::example {id="smart-components/bulk-actions/result" label="Publicación con dos páginas fallidas" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Comportamiento

### Evento de acción

Cuando se elige una acción y, si corresponde, se confirma, se emite `sf-bulk-actions-action` con `{id, scope, count, long}`. `scope` puede valer `selection` (elementos seleccionados) o `all` (todos los resultados del filtro). `long` indica que la acción se ejecutará en segundo plano. La lista ejecuta la acción y responde mediante `result()`:

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Evento anulado (`preventDefault()`) — la acción no fue tomada; no se muestra el aviso de una acción reversible.

### Dónde se ve el resultado

- Acción rápida — resultado en la banda, en el lugar «Seleccionado N».
- **Las operaciones largas** (más de 100 registros o `long: true`) se ejecutan en segundo plano. Una notificación comunica el resultado. Si hay un error, permanece visible hasta que se cierre y ofrece «Más información». Usa [Progreso de la tarea](/es/smart/feedback/progress-run/) para mostrar el avance: `progress()` rechaza las operaciones sobre más de 100 registros.
- La acción reversible informa sobre el éxito una vez — mediante un aviso con «Cancelar»; el clic se produce como evento `sf-bulk-actions-undo`, y la lista devuelve los registros.
- **Si una acción falla**, se comunica mediante `SF.notify` con el evento `sf-notification` y los datos `source: 'sf-bulk-actions'`. El centro de notificaciones del producto registra el error.

### Quitar la selección

La cruz y `Escape` envían `sf-bulk-actions-clear` con `reason` (`button`, `escape` o `api`); la lista anula la selección y escribe `count="0"`. `Escape` funciona mientras el foco esté en la lista o en la barra y no esté ocupado por un menú, una ventana o un campo de entrada. El método `clear()` realiza lo mismo desde el código.

### Aspecto visual

Variables abiertas: `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap` y `--sf-bulk-actions-radius`.

## Accesibilidad

- Barrilla — área (`role="region"`) con el nombre «Acciones sobre los seleccionados»; su nombre lo define `label`.
- Las botones están en orden normal, según `Tab`: la afirmación «Seleccionar todo», las acciones, «⋯», el signo de exclamación. `Enter` y el espacio presionan el botón.
- El foco no se traslada a la banda cuando la persona marca una fila; la ventana de pregunta devuelve el foco desde donde fue abierta, y el menú — al «⋯».
- El dictador de pantalla oye «Seleccionado 3», «Seleccionados todos 240», «Selección eliminada», el turno y el resultado — calmadamente, después de que la selección se haya estabilizado.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `count` | entero | `0` | desde 0 | ¿Cuántas filas están seleccionadas? 0 oculta la barra (su área activa permanece y dice «Selección eliminada»); el selector mantiene la aplicación y escribe este valor cada vez que cambia. |
| `page-count` | entero | `0` | desde 0 | ¿Cuántas filas se muestran en la pantalla (filas por página)? Cuando `count` es igual a él y `total` es mayor, la barra sugiere «Seleccionar todos los N». 0 — desconocido, no hay sugerencia. |
| `total` | número | — | desde 0 | Número de registros según filtro. No especificado o 0 — desconocido (lista con cursor), "Seleccionar todos N" no disponible. |
| `all-selected` | booleano | falso | — | Se han seleccionado todos los registros que coinciden con el filtro. El contador muestra «240 seleccionados de 240», la opción pasa a «Solo esta página (12)» y la acción se envía con `scope: all`. En la disposición `row`, «Borrar selección» desmarca todos los registros. La barra activa el estado al elegir «Seleccionar los N» y lo desactiva al elegir «Solo esta página», al borrar la selección o cuando `count` deja de coincidir con `page-count`. |
| `count-text` | cadena | vacío | — | Su propia línea de cuenta en lugar de «Seleccionado N» («Seleccionado 3 · con anclados 48» en el árbol). Vacia — texto de la barra. |
| `place` | cadena | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` ocupa todo el borde inferior de la lista y queda fijada abajo durante el desplazamiento. `top` sustituye la barra de herramientas en el contenedor principal. `float` queda centrada en el borde inferior de la ventana. `inline` es una fila en el flujo normal. `row` ocupa su propia fila debajo de la fila de vistas, con la misma altura y un fondo propio. El botón de cierre va al principio y las acciones siguen al contador. La opción de selección permanece visible. Al desplazar la lista, la barra queda fijada debajo de la cabecera de la aplicación y muestra el resultado en una notificación. Coloca el elemento después de la lista para `dock` e `inline`, antes de ella para `top` y bajo la fila de vistas de la cabecera o justo antes de la lista para `row`. |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Nivel de la escala para botones y contador (altura de la banda — altura de la línea de control de este nivel y `space-1/4` arriba y abajo: 42 px en `1/2`, 50 en `1`). No especificado — tamaño del elemento más cercano con tamaño alrededor (lista que coloca la banda), de lo contrario `1`. |
| `label` | cadena | — | — | Nombre del área. Vacío — «Acciones con los seleccionados». |
| `actions` | lista | `[]` | — | Acciones sobre los seleccionados: hasta tres botones con etiqueta y borde, según caben en el ancho (en el teléfono — un botón de icono), los demás en «⋯» (menú general de la página, `SF.menu.open`); peligrosos — siempre al final en «⋯». |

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
| `progress(args: object)` | objeto | Para una operación breve, la barra muestra «Procesando: 4 de 12» (o «`<texto>`: 4 / 12») encima del indicador de progreso. Las acciones permanecen deshabilitadas hasta que `done` alcanza `total` o se recibe `result()`. Con más de 100 registros se rechaza la operación con `{reason: long}`. Ejecútala en segundo plano, comunica el resultado mediante una notificación y usa `sf-progress-run` de la aplicación para mostrar el avance. Sin `total` se devuelve `{reason: invalid}`. |
| `result(args: object)` | objeto | Como se llevó a cabo la acción; los fallos — en lista `[{id, text, reason}]`. Acción rápida sin rechazos: la banda durante 4 segundos muestra «Eliminado: 5» (`done-text` de acción, de lo contrario «Listo: 5») en el lugar del contador y vuelve, mientras elige, puede quedar vacío. Con rechazos — «Listo 10 de 12 · 2 no se lograron» con «Más detalles» (lista en la ventana de pregunta) y «Reintentar para 2»; la aplicación mantiene seleccionadas las grabaciones no realizadas, el resultado se borra cuando cambia la selección. Acción prolongada (`long` en el evento de acción) — notificación: sobre éxito o error que espera con «Más detalles». Cualquier fallo se registra en «Notificaciones»: entrada `sf-notification` de `SF.notify` con `source` `sf-bulk-actions` (el fallo de la acción rápida no se muestra por segunda vez — se muestra en la banda). El éxito de una acción reversible no dice nada más: la notificación con «Cancelar» ya lo indicó. |
| `clear()` | objeto | Envía `clear` con `{reason: api}`, como un signo de cierre. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | La persona elige una acción (después de «sí» en la pregunta, si hay pregunta): la aplicación la ejecuta sobre los seleccionados o sobre todos según el filtro y comunica el resultado mediante `result()`. Si el evento se cancela — la acción no se ha aceptado; no se muestra el aviso sobre una acción reversible. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | La persona pulsó «Cancelar» en el aviso de acción reversible: la aplicación vuelve los registros. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | La persona eligió «Seleccionar todos los N»: se han seleccionado todas las entradas según el filtro (`all-selected` marcado). |
| `sf-bulk-actions-select-page` | `{ count: number }` | La persona eligió «Solo esta página»: la selección se devolvió a los registros en la pantalla (`all-selected` eliminado). |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | La persona pulsó × o Escape (o la página activó `clear()`): la aplicación quita la selección y escribe `count` 0. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-bulk-actions>`, contrato `smart.bulk-actions` versión `1.4.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una región de la página; se necesita una etiqueta o `aria-label`; mediante teclado: Tab llega al elemento, a cada acción, «⋯» y al signo de cruz; Enter o espacio activa el botón; Escape en la lista o en la barra quita la selección, si el foco no está ocupado por un menú, una ventana o un campo de entrada. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## Véase también

- [Lista](/es/smart/content/list/) — filas que la persona marca.
- [Paginación](/es/smart/navigation/pagination/) — páginas del listado, en que se divide la selección.
- [Confirmación](/es/smart/actions/confirm/) — pregunta antes de la acción en el lugar.
- [Procedimiento de ejecución](/es/smart/feedback/progress-run/) — paso del acción prolongada en el fondo.
