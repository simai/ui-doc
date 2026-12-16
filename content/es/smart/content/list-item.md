---
title: "Elemento de lista"
description: "Sirve como opción de una lista desplegable o como fila de una lista. Admite una etiqueta, una segunda línea, selección y reordenación."
---

# Elemento de lista

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Este componente define una opción de una [lista desplegable](/es/smart/navigation/dropdown/): su valor, su etiqueta y su aspecto, que puede incluir texto, un icono, una casilla, un avatar o una muestra de color. La lista desplegable gestiona el foco, la selección y el valor del formulario. El mismo componente sirve para filas de administración, chat y editores. Consulta [Fila de lista](#elemento-de-lista) para añadir una segunda línea, seleccionar filas, manejarlas con el teclado o reordenarlas en `sf-sortable`.

## Ejemplo

:::example {id="smart-components/list-item/overview" label="Puntos con iconos y color" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Marcado

Coloque `<sf-list-item>` como descendiente directo de `<sf-dropdown>`; el punto necesita una etiqueta `text`, y el valor máquina — `value`:

```html
<sf-dropdown name="owner" label="Responsable" placeholder="Elige al responsable">
  <sf-list-item value="anna" kind="avatar" text="Ana Beltrán" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="Ivan Petrov" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

La lista desplegable lee los atributos de los elementos antes de la primera renderización y construye a partir de ellos la lista. `value` — valor máquina que se transmite a la forma y al evento `change` de la lista desplegable; sin `value` valor, se convierte en `text`. `text` — etiqueta visible, que también es el nombre accesible del elemento. `group` combina puntos consecutivos bajo un mismo encabezado.

El elemento fuera de la lista desplegable sin `interactive` y `sortable-item` se muestra como una línea estática: sin rol, sin foco ni reacción al clic. No puede utilizarse como botón, enlace o marca individual.

## Variantes

### Apariencia de la fila

`kind`, `text`, `icon` · [Referencia](#atributos)

El aspecto de la fila define el atributo `kind`:

- `text` — solo etiqueta, apariencia predeterminada;
- `icon` — icono de `icon` antes de la etiqueta;
- `checkbox` — interruptor que repite el estado seleccionado;
- `avatar` — avatar de `avatar-image-url` con etiqueta de `avatar-title` (por defecto — `text`);
- `color` — marcador de color; el color define la utilidad del fondo en `color-class`, por ejemplo `bg-error`.

El aspecto de la fila define el atributo `kind` — tanto en la lista desplegable como fuera de ella.

:::example {id="smart-components/list-item/kinds" label="Cinco tipos de línea"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` — nivel `1/3`, `1/2`, `1`, `2` o `3`. Sin él, el elemento toma el tamaño de su menú desplegable. La altura de una línea simple es igual a la altura del control de su tamaño.

:::example {id="smart-components/list-item/sizes" label="Tamaños de 1/3 a 3"}
:::

### Segunda fila

`supporting`, `text`, `icon` · [Referencia](#atributos)

`supporting` o descendencia `slot="supporting"` dan la segunda fila bajo el título, y bajan las escaleras 1/3 y 1/2 — 1/3; 1 — 1/2; 2 — 1; 3 — 2La línea de dos líneas es superior a esta línea `text`, `icon` y `checkbox`.

:::example {id="smart-components/list-item/supporting" label="Segunda fila"}
:::

## Estados

### Seleccionado

`selected` · [Referencia](#atributos)

`selected` indica la opción seleccionada durante la carga; la fila seleccionada en la lista obtiene `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Fila seleccionada"}
:::

### Deshabilitada

`disabled` · [Referencia](#atributos)

`disabled` prohíbe la selección de una opción; las flechas saltean la línea inaccesible.

:::example {id="smart-components/list-item/state-disabled" label="Fila no accesible"}
:::

## Comportamiento

### Elemento de lista

Fuera de la lista desplegable `<sf-list-item>` — línea general de la lista: cartas, diálogos, bloques de editor, registros. Los lugares `leading`, `text` y `trailing` son los mismos que en la versión del menú desplegable. En la lista desplegable estas opciones están desactivadas y los elementos de la lista no cambian.

| Atributo | ¿Qué proporciona? |
| :--- | :--- |
| `interactive` | Fila con la que trabajan: posicionamiento, enfoque con teclado y `selected`, puntero-mano y evento `sf-list-item-open` (`detail: {id, trigger}`, `id` — son `value`) por clic o `Enter`. Un clic en un elemento de control dentro de la fila, por ejemplo, en la acción de `trailing`, pertenece a este elemento, no a la fila. |
| `sortable-item="<id>"` | Fila — elemento del entorno `sf-sortable`: obtiene el control de arrastrar antes del contenido y `data-sf-sortable-item` en su bloque. |
| `pinned` | Fila de lista que no se mueve: sin manija y no elemento `sf-sortable`. El lugar de la manija permanece vacío, por lo que el texto comienza allí mismo donde lo hacen las demás filas. |

:::example {id="smart-components/list-item/rows" label="Filas" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Teclado

**Una parada de `Tab` por lista.** Las filas interactivas y reordenables comparten una parada en la lista que las contiene: el `sf-sortable`, `[role="listbox"]`, `[role="list"]` o `[data-sf-list]` más cercano o, en su ausencia, el elemento padre de la fila. `Tab` lleva el foco a la última fila enfocada, a la seleccionada si no la hay o a la primera en su defecto. Las flechas arriba y abajo, `Home` y `End` recorren las filas habilitadas. Un control en `trailing` añade su propia parada de `Tab`. Para conservar una sola parada en la lista, asigna `tabindex="-1"` al control y ofrece la misma acción por otra vía, por ejemplo el menú contextual de la fila.

### Intercambio de filas

El vacío o `Enter` toma una línea, las flechas mueven, el espacio o `Enter` ponen, como cualquier elemento de la lista; por lo tanto, `Enter` no activa la línea que se mueve, lo que hace clic en el botón. La pluma se ve en la línea debajo del índice y en la línea con el foco, en la pantalla sensorial siempre; su posición se mantiene, y nada se mueve. El foco que está repitiendo la lista de `sf-sortable-move` transmite los elementos `sf-list-item`.

## Accesibilidad

- En la lista desplegable, cada elemento recibe `role="option"`, `aria-selected` y `aria-disabled`. El nombre del valor es `text`; `aria-label` lo reemplaza si la etiqueta está acortada o ambigua.
- Las teclas pertenecen al menú desplegable: las flechas desplazan entre las opciones, `Home` y `End` van al primero y último, `Enter` y el espacio seleccionan, `Escape` cierra el menú.
- Ícono, avatar, marcador de color y bandera son decorativos y no generan puntos de interrupción `Tab`. No incluyan en el punto de enlace, botón o campo: el elemento de lista puede tener solo una acción — la selección.
- El color del marcador no debe ser la única diferencia entre las variantes: la etiqueta nombra la variante con palabras.
- En la fila de la lista, el rol de la propia lista: la fila seleccionada obtiene `aria-current="true"`, la no accesible — `aria-disabled="true"`. El foco desde el teclado se dibuja con un marco interno en la fila.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `value` | cadena | vacío | — | id de las filas: valor máquina que lee el padre `sf-dropdown`, e id que lleva su solicitud open. |
| `kind` | cadena | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | Contenido del elemento de la lista: texto simple, icono, marca, avatar o color. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño de la línea por escalera: su texto, imagen y altura (una línea — altura del elemento de este tamaño, dos líneas — del siguiente). |
| `text` | cadena | vacío | — | Título de la fila. |
| `icon` | cadena | `person` | — | Ícono al principio de la línea con icono (nombre Material Symbols). |
| `disabled` | sí/no | ninguno | — | Hace que la fila sea inaccesible: adopta el color apagado y no responde al clic. |
| `color-class` | cadena | `bg-tertiary` | — | Herramienta de fondo para marcar una línea de color, por ejemplo bg-success. |
| `avatar-image-url` | cadena | vacío | — | Imagen de la fila con avatar; vacío — se dibuja un tapón. |
| `avatar-title` | cadena | vacío | — | Título de la fila de avatares; vacío — se toma el texto. |
| `supporting` | cadena | vacío | — | Segunda línea bajo el título. |
| `interactive` | sí/no | ninguno | — | Fila en la que la persona realiza una acción: una pausa Tab en su lista, se abre al hacer clic o con Enter. |
| `sortable-item` | cadena | vacío | — | id del elemento de la fila en la lista adjunta `sf-sortable`; dibuja la manija de arrastrar. |
| `pinned` | sí/no | ninguno | — | Fila de lista `sf-sortable`, que no se rompe: sin borde, su posición se mantiene. |
| `divided` | sí/no | ninguno | — | Línea con margen desde la línea, desde el texto hasta el borde final, excepto en la última línea de la lista (C148 (4)); sin ella no hay líneas entre líneas. |
| `lines` | cadena | `1` | `1`, `2` | ¿Cuántas filas ocupa el encabezado hasta el punto y coma: 1 o 2 — para registros y documentos cuyos nombres difieren al final (C148 (5)); la segunda fila siempre es una, y el encabezado recortado — es una sugerencia de fila. |
| `checked` | sí/no | ninguno | — | Marca el indicador de la fila (fila con marcador o fila de opción de lista con selección múltiple); seleccionado también la marca. |
| `selected` | sí/no | ninguno | — | La fila seleccionada: se muestra como seleccionada, la fila de variante indica aria-selected, la fila del listado con desplazamiento de foco indica aria-current, y su marcado está activado. |
| `aria-label` | cadena | vacío | — | Nombre accesible del elemento de opción o de la línea de lista, en lugar de su texto, al recibir el foco; la opción muestra también este como sugerencia. Vacío — el nombre proporciona el texto. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

A cada atributo le corresponde una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`. La propiedad del atributo `value` se llama `itemValue`.

### Métodos

No hay métodos públicos.

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | La persona pulsó la línea interactiva o presionó Enter en ella: abrir `{id}`, donde id es el valor. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list-item>`, contrato `smart.list-item` versión `1.7.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; se utiliza en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «fila» (el servidor escribe `data-sf-skeleton="line"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | No tiene rol para el hablante de pantalla; se necesita una etiqueta o `aria-label`; desde teclado: `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Barra espaciadora`, `Esc`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-item` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-item` |

## Véase también

- [Lista desplegable](/es/smart/navigation/dropdown/) — lista desplegable que contiene los elementos.
- [Lista desplegable](/es/components/navigation/dropdown/) — clases de la línea de la lista.
