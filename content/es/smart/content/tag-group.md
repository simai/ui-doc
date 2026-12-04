---
title: "Grupo de etiquetas"
description: "Una secuencia de etiquetas con un paso Tab, teclas de flecha y Delete, una fila con «+N» y selección de uno o varios filtros."
---

# Grupo de etiquetas

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

El grupo reúne varias [etiquetas](/es/smart/content/tags/) en una fila. Puede representar valores seleccionados que se pueden quitar, filtros sobre una lista o las etiquetas de una celda, una tarjeta o un artículo. El grupo gestiona el espaciado, el contador «+N» en el modo de una línea, el teclado y la semántica de lista para lectores de pantalla. La página solo proporciona las etiquetas. Para elegir entre dos y cinco opciones, utiliza un [selector segmentado](/es/smart/actions/segmented/).

## Ejemplo

Borre la ciudad con un círculo o con la tecla `Delete`: el grupo informa sobre esto, la página elimina el etiquete. El código — en la pestaña JavaScript.

:::example {id="smart-components/tag-group/overview" label="Ciudades seleccionadas" log="sf-tag-close" log_console=true log_open=false}
:::

## Marcado

Dentro del grupo — páginas normales `<sf-tag>`. El grupo no las dibuja de nuevo ni las traslada, sino que las identifica como una secuencia y las distribuye.

```html
<sf-tag-group aria-label="Ciudades">
  <sf-tag kind="default" closable text="Madrid" close-label="Eliminar Moscú"></sf-tag>
  <sf-tag kind="default" closable text="Valencia" close-label="Eliminar Kazán"></sf-tag>
</sf-tag-group>
```

- `aria-label` — nombre de la serie para el dictador de pantalla: ¿qué son estos etiquetas.
- El etiquete elimina la página. El signo de exclamación y `Delete` envían `sf-tag-close` del etiquete, la página elimina el elemento:

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Variantes

### Disposición

`layout` • por defecto `row` • [guía](#atributos)

| Valor | Cuándo usarlo |
| :--- | :--- |
| `row` | Utiliza una sola línea para filtros, celdas o tarjetas. Las etiquetas conservan su tamaño. Las que no caben se ocultan tras el botón «+N» al final de la fila. La primera etiqueta siempre queda visible. |
| `wrap` | Forma: todos los tags son visibles, el conjunto se traslada a líneas siguientes. |

La separación entre etiquetas es de 4 px tanto en horizontal como en vertical. «+N» abre un panel con las etiquetas ocultas. Sus controles de selección y eliminación funcionan igual que en la fila.

:::example {id="smart-components/tag-group/layout" label="Una línea y salto"}
:::

### Selección de filtros

`selection` • por defecto `none` • [guía](#atributos)

Para los elementos de filtro (`kind="checkbox"`), el grupo mantiene la selección:

| Valor | Cuándo usarlo |
| :--- | :--- |
| `none` | Cada etiqueta lo es por sí mismo; el grupo de selección no lo mantiene. |
| `one` | Se ha seleccionado un filtro: la selección de una etiqueta quita la selección de los demás; el clic repetido quita la selección de este. |
| `many` | Los filtros se seleccionan en cualquier compilación. |

Cada etiqueta se identifica por `key` o, en su ausencia, por su texto. `selected` contiene la clave de la etiqueta seleccionada (la primera en `many`). `selectedIds` contiene las claves de todas las seleccionadas en orden. Cuando el usuario cambia la selección, se emite `sf-tag-group-select` con `detail` `{ids, id, selected}`, que incluye la selección completa, la etiqueta pulsada y su nuevo estado.

:::example {id="smart-components/tag-group/selection" label="Un filtro y varios" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Comportamiento

### Teclado

Fila — una parada `Tab`: en el orden del foco entra el elemento cuyo etiqueta es el que el usuario estaba visitando previamente.

| Tecla | Función |
| :--- | :--- |
| `←`, `→` | Etiqueta anterior y siguiente, así como «+N»; en la página de derecha a izquierda, al revés. |
| `Home`, `End` | El primer y último etiquete |
| `Delete`, `Backspace` | Elimina el etiquete en el que se encuentra el foco si es posible; el foco pasa al vecino. |
| `Enter`, `Space` | Hace clic en la etiqueta: selecciona el filtro, abre «+N» |
| `Escape` | Cierra el panel «+N» y vuelve el foco a «+N» |

## Accesibilidad

- Grupo — lista (`role="list"`), cada etiqueta — su elemento. El nombre de la lista recibe `aria-label`: «Ciudades seleccionadas», «Filtros de pedidos».
- Por defecto, el botón de quitar se llama «Eliminar» y no identifica la etiqueta. Define `close-label` en cada etiqueta, por ejemplo «Eliminar Madrid», para que el lector de pantalla distinga los botones.
- `Delete` y `Backspace` eliminan el etiquete y transfieren el foco al etiquete adjacente.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | cadena | `row` | `row`, `wrap` | `row`: una sola línea, para filtros, celdas y tarjetas. «+N» abre un panel con las etiquetas que no caben. `wrap`: la fila admite saltos de línea y todas las etiquetas permanecen visibles, por ejemplo en un formulario. |
| `selection` | cadena | `none` | `none`, `one`, `many` | Para etiquetas de filtro (`kind="checkbox"`). `none`: cada etiqueta es independiente. `one`: selección única; elegir una etiqueta desactiva las demás y se puede desactivar la seleccionada. `many`: se puede elegir cualquier combinación. Con `one` o `many`, el grupo comunica los cambios mediante `sf-tag-group-select`. |
| `selected` | cadena | vacío | — | Clave de la etiqueta seleccionada (`key` o, si falta, su texto). En `selection="many"`, devuelve la primera seleccionada. Al asignar una clave, se selecciona esa etiqueta y se desactivan las demás. |
| `aria-label` | cadena | vacío | — | Nombre accesible que se anuncia con la lista, por ejemplo «Ciudades» o «Filtros». Se recomienda definirlo. Como alternativa, `aria-labelledby` toma el nombre de un encabezado. |
| `selected-ids` | lista | `[]` | — | Claves de los tags seleccionados en orden de fila. La entrada selecciona estos tags y quita la selección de los demás (según `selection="one"` — solo el primero). |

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
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | La persona seleccionó o eliminó el filtro de etiqueta de la serie (`selection` `one` o `many`): `ids` — toda la selección, `id` — etiqueta pulsada, `selected` — seleccionada ahora. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-tag-group>`, contrato `smart.tag-group` versión `1.2.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como una lista. Se recomienda una etiqueta o `aria-label`. Tab incorpora la fila una sola vez al recorrido del teclado. Las flechas izquierda y derecha recorren las etiquetas y «+N». Inicio y Fin llevan a los extremos. Supr o Retroceso quitan la etiqueta enfocada si se puede eliminar y trasladan el foco a la contigua. Intro o espacio sobre «+N» muestran las etiquetas ocultas. Escape cierra el panel. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## Véase también

- [Etiquetas](/es/smart/content/tags/) — un etiqueta: tipos, tamaños, bandera, eliminación.
- [Selector segmentado](/es/smart/actions/segmented/): permite elegir una de dos a cinco opciones mediante botones.
- [Panel emergente](/es/smart/overlays/popover/) — panel en el que «+N» muestra los etiquetes ocultos.
