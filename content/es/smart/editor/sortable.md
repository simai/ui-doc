---
title: "Arrastrar y soltar"
description: "Permite reordenar elementos, moverlos entre listas y copiarlos desde una biblioteca con el ratón, una pantalla táctil o el teclado."
---

# Arrastrar y soltar

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Con este componente puedes reordenar una lista, mover elementos entre listas del mismo grupo o copiar elementos de una biblioteca mediante el ratón, el lápiz, la pantalla táctil o el teclado. El componente comunica la intención del usuario. La aplicación actualiza la página y sus datos.

## Ejemplo

:::example {id="smart-components/sortable/overview" label="Dos columnas de tareas"}
:::

## Marcado

Indica un grupo, un nombre para los anuncios accesibles y elementos con `id`:

```html
<sf-sortable id="todo" group="tasks" label="Se debe hacer">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Reunir los requisitos</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Dibujar el boceto</div>
</sf-sortable>
```

Los elementos de la lista de descendientes `data-sf-sortable-item="<id>"`; `id` entran en los eventos. La pluma `data-sf-sortable-handle` dentro del elemento limita el arrastre y sirve como punto de contacto; la pluma es `sf-button-icon` con el icono `drag_indicator`. La pluma se tira inmediatamente y pulsa sin arrastrar abre el menú estándar ° Es más bajo · Al principio · (`sf-menu-context`): la selección envía el mismo `sf-sortable-move` que el arrastre y se declara en las mismas palabras. Al final de la lista, los puntos innecesarios no están disponibles, pero permanecen en el lugar; después de elegir, el foco vuelve a la pluma de la línea arrastrada.

Sin el bolígrafo, el elemento se arrastra por completo: el ratón es inmediatamente, con el dedo ° largo (0,5 c)) y el movimiento normal del dedo es una página. Los elementos añadidos a la lista se arrastran por sí mismos. El código del componente de carga del SIMAI Framework se conecta cuando se solicita cuando aparece `sf-sortable` en la página.

## Variantes

### Vista previa del lugar

Cuando se arrastra un elemento de la lista, se abre el contorno del tamaño de la lista y se abre el contorno de la entrada; los elementos adyacentes se disuelven (`preview="silhouette"`). `preview="line"`, en su lugar, dibuja una línea fina y deja la lista como está. En la lista, que se traslada a una red (por ejemplo, campos de dos columnas), el contorno ocupa una celda por orden de lectura. El desplazamiento desde el teclado y los objetivos externos siempre muestran una línea.

:::example {id="smart-components/sortable/preview" label="Contorno y línea"}
:::

### Orientación

`orientation="horizontal"` dice que los elementos están en la fila: el lugar de inserción al arrastrar se considera horizontalmente. La lista se fija en las clases, no en este atributos.

:::example {id="smart-components/sortable/orientation" label="Etiquetas en una fila"}
:::

## Comportamiento

### Grupos y biblioteca

`group` es el nombre del grupo de lista de la plantilla `^[a-z][a-z0-9-]{0,31}$`. Los elementos se transfieren entre las listas de un grupo; `accepts` enumera, por espacio de espacio, los grupos adicionales que la lista acepta.

`mode="copy"` convierte la lista en una biblioteca. El elemento original permanece en ella y el evento incluye `mode: 'copy'`. La biblioteca no admite elementos arrastrados desde fuera. Para copiar en el lienzo, utiliza el atributo `accepts` de la [capa del editor](/es/smart/editor/composition-overlay/).

### Evento `sf-sortable-move`

Cuando el usuario libera el elemento, la lista receptora envía `sf-sortable-move` desde `event.detail`:

| Campo | Contenido |
| :--- | :--- |
| `item` | `id` elemento de `data-sf-sortable-item` |
| `from` | `id` del lista original, y sin `id` — su `group` |
| `to` | `id` del listado de receptores, y sin `id` — su `group` |
| `index` | posición final en la lista de receptores |
| `mode` | `move` o `copy` |

`index` ya contiene la posición final. No hace falta recalcularla después de quitar el elemento de su lista de origen. Si la aplicación rechaza el cambio, puede dejar todo como está: el componente no modifica el DOM por su cuenta.

`sf-sortable-state` informa de una sesión: `{state, item}`, donde `state` `picked`, cuando el elemento está tomado, `dropped` o `cancelled`, cuando la sesión ha terminado.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Aplicar a su modelo con revisión esperada; En caso de rechazo, no hacer cambios..
});
```

### Actualización de la lista por el host

El componente informa de la intención y la lista redimensiona la ubicación. Para que los anuncios y el foco sigan funcionando:

1. **Asigna a cada lista su propio `id`.** `from` y `to` identifican las listas mediante sus `id`. El nombre del grupo solo se proporciona cuando una lista carece de `id` y no permite distinguir qué lista se utilizó.
2. ** Reescribir los elementos en lugar de la lista completa.** Entre los niños de la lista, el componente mantiene el área de anuncios `aria-live` y la pista a la que se refieren los elementos a través de `aria-describedby`. Sustitute sólo los elementos `data-sf-sortable-item`. Si el vehículo ha limpiado la lista completa (`replaceChildren()`), el componente devolverá ambos nodos con el mismo `id` de pistas.
3. **El truco después del teclado vuelve él mismo.** Una vez que el elemento se ha colocado desde el teclado, el componente en dos cuadros se centra en el elemento con el mismo elemento `id` en la lista de beneficiarios, pero sólo si el truco está en `body`Si el centro de atención ha sido instalado por sí mismo, el componente no lo toca.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // rechazo: Nada que cambiar
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // zona de declaraciones en el lugar
});
```

### Punto de inserción

`inserter-items` (o propiedad de `inserterItems`) incluye el punto de inserción: +++, entre elementos, antes y después de este último, abre el iniciador con búsquedas de las especies enumeradas. Los párrafos `{value, label, icon, caption, keywords, disabled}`; `{type: "heading", label}` y `{type: "separator"}` agrupan los puntos. La selección se produce con `sf-sortable-insert` con `index`, `item` y `to`: la aplicación crea el elemento y reespecifica la lista. `preventDefault()` rechaza y deja abierto el iniciador. Sin `inserter-items` no hay lugar para insertar.

Con el teclado, el punto de inserción es la última parada de `Tab` en la lista. Las flechas lo mueven entre posiciones. `Enter` o `Space` abren el selector de inserción. Al pulsar `+` sobre un elemento enfocado, el selector se abre en la posición siguiente a ese elemento.

### Objetivos externos

La sesión de arrastrar los componentes de la página inteligente es común a todos. El objetivo, que no es una lista, se activa a través de `SF.Sortable.registerSortableDropTarget({resolve, drop})`: `resolve(x, y, session)` devuelve el lugar bajo el índice o `null`, `drop(session, descriptor)` envía la intención. La llamada devuelve la función que desconecta el objetivo. Así que el editor está conectado a la sesión.

### Columnas de la tabla: `SF.Sortable.attach`

Las celdas del gorro de la tabla no se pueden colocar en `<sf-sortable>`, y la columna se mueve con las celdas de todas las filas. Para ello, `SF.Sortable.attach(container, options)` hace lo mismo con el puntero que arrastra a cualquier contenedor y devuelve la función que lo desconecta. El objeto `SF.Sortable` aparece junto con el script `sf-sortable`, así que espérelo: `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Columnas',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Parámetro | Qué define |
| :--- | :--- |
| `items` | Selector de elementos arrastrables dentro del contenedor; obligatorio |
| `extent` | elemento en cuya altura se levanta el contorno (cuadro); por defecto, el contenedor |
| `cellsOf` | celdas que se ocultan junto con la columna; por omisión, el elemento mismo |
| `groupOf` | grupo de elementos: el elemento se transfiere únicamente entre su grupo |
| `canStart` | ¿Es posible iniciar el arrastrado con este clic? |
| `preview` | `column` (predeterminado): un contorno del ancho de la columna. `line`: una línea fina. |
| `label` | nombre de la lista para anuncios |
| `onIntent` | Recibe el `{item, from, index, group}`: `index` es el lugar entre los elementos del mismo grupo sin arrastrar |

Mientras la columna se arrastra, está apagada en todas las líneas, y en su lugar futuro hay un contorno de puntos. El clic que termina de arrastrar no llega al título, por lo que la clasificación de la fila desde la salida no funciona. El orden aplica la aplicación `onIntent`. La transposición desde el teclado le da un `<sf-sortable>` normal, por ejemplo, una lista de columnas en la configuración de la tabla.

## Accesibilidad

- Seleccione el nombre que aparece en los anuncios, como `label`. Sin él, usará `aria-label` o el nombre del grupo.
- Los elementos se centran y reciben una descripción con instrucciones. El nombre del elemento `aria-label` o el texto visible sin partes de `aria-hidden="true"`, así que marque `aria-hidden`.
- El elemento sin función adquiere un papel (el botón, y si hay una pluma u otro control de grupo dentro) y una descripción de la función de " " " que se mueve " en el idioma de la página. En el bolígrafo de `aria-haspopup="menu"`, pulse el menú de transferencia.
- `Space` o `Enter` toman el elemento, las flechas arriba y abajo cambian de posición, a la izquierda y a la derecha, se transfieren a la lista vecina o a un objetivo externo, `Space` o `Enter` se colocan, `Escape` o `Tab` se cancelan.
- Cada paso se declara en el lenguaje de la página a través de la zona activa.
- En los bordes de la zona que se mueve se activa el desplazamiento automático durante el arrastre.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `group` | cadena | vacío | Plantilla `^[a-z][a-z0-9-]{0,31}$` | Grupo de lista: el elemento se traslada entre las listas de un grupo; es obligatorio para una lista con elementos transferibles. |
| `accepts` | cadena | vacío | — | Otros grupos cuyos elementos aceptan la lista a través de una laguna. |
| `mode` | cadena | `move` | `move`, `copy` | copy: Lista biblioteca; sus elementos se copian y permanecen en el lugar. |
| `orientation` | cadena | `vertical` | `vertical`, `horizontal` | — |
| `label` | cadena | vacío | — | El nombre de la lista es lo que se declara en voz alta. |
| `preview` | cadena | `silhouette` | `silhouette`, `line` | Silhouette abre un espacio del tamaño de un elemento; line dibuja una línea. |
| `inserter-items` | cadena | vacío | — | Opciones del punto de inserción, en JSON o mediante la propiedad `inserterItems`: `[{value, label?, icon?, caption?, keywords?, disabled?}]` con los campos de texto `{type: "heading", label}` y `{type: "separator"}`. `sf-sortable-insert` incluye la opción elegida en `detail.item`. Si se omite, no aparece el punto de inserción. |
| `aria-label` | cadena | vacío | — | — |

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
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Sírvase trasladar (o copiar) el elemento a la ubicación: un arrastre manual, `{id, parent, position}` bajo los nombres de item, to y index; aplica su aplicación. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Paso de arrastrar: arrastrado, soltado o cancelado. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Solicitud del iniciador de colocar un nuevo elemento de palitra en el lugar; cancelada. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | La palabra de la aplicación de lista de tareas antes de que el párrafo se pase (a través de ________________ Mueva a ________________ al boli, arrastrar o arrastrar); se cancela: `preventDefault()` rechaza, `detail.reason` explica la razón en una línea de menú que no está disponible. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-sortable>`, contrato `smart.sortable` versión `1.7.6` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | No hay papel para el distribuidor de pantalla; se desea firmar o `aria-label`; del teclado: `Barra espaciadora`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home`, `End`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## Véase también

- [Capa del editor](/es/smart/editor/composition-overlay/) Un lienzo en el que entran elementos de la biblioteca.
- [Mover bloques y secciones](/es/guide/layouts/editor/moving-blocks/): cómo aplica el editor de páginas la operación de traslado.
