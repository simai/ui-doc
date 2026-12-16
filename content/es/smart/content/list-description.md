---
title: "Lista de datos"
description: "Hechos en pares «etiqueta — valor»: resumen del sitio, información del servidor, encabezado del registro, parámetros de la tarea."
---

# Lista de datos

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Muestra información como pares de etiqueta y valor: el resumen de un sitio, los datos de un servidor, la cabecera de un registro, los parámetros de una tarea o una licencia. Un valor puede incluir un enlace, una ruta en tipografía monoespaciada con un botón para copiarla, un icono de estado o una línea explicativa. La lista presenta datos que ya tiene la página. La obtención y el almacenamiento de los datos corresponden a la aplicación.

Para editar valores directamente, consulta [Propiedades del registro](/es/sets/view/properties/).

## Ejemplo

:::example {id="smart-components/list-description/overview" label="Información del sitio web" preview=sandbox log_console=true log_open=false}
:::

## Marcado

Las filas se pasan como bloque JSON que imprime el servidor, o como propiedad `items`:

```html
<sf-list-description label="Información del sitio web">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Dirección", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "Raíz del sitio web", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "Certificado", "value": "Funciona hasta 12 diciembre", "status": "success",
       "hint": "Let's Encrypt, Se extiende el propio"}
    ]}
  </script>
</sf-list-description>
```

Campos de la línea:

| Campo | | Valor |
| :--- | :--- | :--- |
| `label` | obligatoriamente | Etiqueta; sin ella, la línea no se muestra. |
| `value` | | Valor, siempre texto, no marcado: el número se escribe tal como está, la lista — separada por comas. |
| `id` | | Nombre de la fila; llega en el evento de enlace. |
| `mono` | | Fuente monoespaciada: ruta, hash, clave. |
| `copy` | | Botón de copia después del valor. |
| `href` | | El valor se convierte en enlace. |
| `status` | | `success`, `warning`, `error` o `info` — icono de estado antes del valor; `neutral` o vacío — sin icono. |
| `hint` | | Fila de explicación bajo el valor. |

Las etiquetas se alinean en su columna con ancho igual al de la etiqueta más larga, pero no más ancho `--sf-list-description-label-width` (40 %); los valores aparecen junto, en una sola línea. `label` del elemento: nombre de la lista para el hablante de pantalla, si no hay encabezado encima del listado. Sin filas, el listado no dibuja nada.

## Variantes

### Disposición

`layout` • por defecto `auto` • [guía](#atributos)

`columns` — siempre dos columnas, `stacked` — etiqueta encima del valor, `auto` — columnas, y dentro de la columna ya 24rem (teléfono, panel lateral estrecho) etiqueta encima del valor.

:::example {id="smart-components/list-description/layout" label="Disposición" preview=sandbox}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`1/2` — para la barra lateral, `1` — normal, `2` — grande. El tamaño influye en la etiqueta, el valor, la explicación e la altura de la línea: la línea ocupa una sola línea con altura igual al campo de ese mismo tamaño.

:::example {id="smart-components/list-description/sizes" label="Tamaños 1/2, 1 y 2" preview=sandbox}
:::

### Líneas entre filas

`dividers` • desactivado por defecto • [guía](#atributos)

Una línea delgada entre filas — para una lista larga o para una lista en una tabla de configuración.

:::example {id="smart-components/list-description/dividers" label="Sin líneas y con líneas" preview=sandbox}
:::

### Valores largos

`overflow` • por defecto `wrap` • [guía](#atributos)

`wrap` traslada el valor largo a nuevas líneas — la ruta y el hash también, no separan la página. `truncate` mantiene el valor en una sola línea con el punto y coma: en su totalidad se ve en la sugerencia emergente y se despliega en el lugar, mientras está en foco — después del clic o `Tab`.

:::example {id="smart-components/list-description/overflow" label="Alineación y ellipsis" preview=sandbox}
:::

## Estados

### Valor vacío

`empty-text` • por defecto «—» • [guía](#atributos)

La línea con valor vacío muestra `empty-text`; no tiene enlace ni botón de copia.

:::example {id="smart-components/list-description/empty" label="Valores vacíos" preview=sandbox}
:::

## Comportamiento

### Enlace y copia

Al hacer clic en la referencia de valor, primero se envía `sf-list-description-navigate` con `{id, href}`. Se solicita: la página del enrutador anula el evento y se transita directamente; sin anulación, el navegador navega por `href`. Al hacer clic con una tecla modificador o con el botón central, se abre la referencia en otro lugar y no se solicita confirmación. En el ejemplo al principio de la página, el evento fue anulado y mostrado en el registro.

Botón de copia — [Botón de copia](/es/smart/actions/copy-button/), un nivel de tamaño menor que la lista, centrado en la primera fila de valores; no aumenta la altura de la fila.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Accesibilidad

- Dentro — lista de definiciones `dl`: etiqueta — `dt`, valor — `dd`. El lector de pantalla nombra el número de pares y asocia el valor con la etiqueta.
- Con `label` lista — grupo con este nombre.
- El estado se pronuncia con una palabra antes del valor, el icono — solo con imagen.
- El botón de copia se llama «Copiar: etiqueta».
- La lista de enfoque no se aplica: `Tab` avanza por enlaces, botones de copia y valores truncados; `Enter` abre el enlace o realiza la copia.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `label` | cadena | vacío | — | Nombre de la lista para el lector de pantalla, si no hay un encabezado que la identifique. |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño de la lista: depende de él la etiqueta, el valor, la explicación y la altura de la línea. `1/2` — para el panel lateral. |
| `layout` | cadena | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns` — etiquetas en su columna (ancho igual al más largo de la etiqueta, hasta `--sf-list-description-label-width`), valores a lado; `stacked` — cada etiqueta sobre su valor; `auto` — columnas, y en la columna de 20rem y ya (panel lateral de 20rem) y en el teléfono (ya `md`) — una encima de otra, junto al panel lateral de 24rem (C180 (3)); `grid` — resumen bajo el título del registro: cada etiqueta sobre su valor, tantas columnas como que quepan por 11rem, pero no más de `columns`, cada valor en una línea con el punto de suspensión y el texto completo en `title`. |
| `columns` | cadena | `4` | `1`, `2`, `3`, `4` | En `layout="grid"` — número máximo de columnas (tanto como caben por 11rem). |
| `dividers` | sí/no | ninguno | — | Una línea delgada entre filas. |
| `overflow` | cadena | `wrap` | `wrap`, `truncate` | El valor es más largo que la columna: `wrap` lo traslada a nuevas filas en cualquier lugar, por lo que la ruta y el hash también se trasladan; `truncate` lo mantiene en la misma fila que el punto y coma, y el valor completo se muestra en la sugerencia debajo del cursor y mientras esté en foco. |
| `empty-text` | cadena | — | — | Lo que indica el elemento sin valor si el elemento no tiene sus propios términos `empty`; si no está definido — «No especificado» (Not set). |
| `heading-level` | entero | `3` | de 2; a 6 | Nivel de encabezados de secciones en la estructura de la página. |
| `items` | lista | `[]` | — | Información en orden, cada uno — `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}`, y secciones `{type: "section", label, id?, action?}` que despliegan el apartado de registro. Propiedad o isla de JSON que imprime el servidor. `value` es el texto (los números se escriben tal como son, con dígitos de una misma anchura) o, a través de la propiedad, el nodo DOM o el elemento lit (el lugar «Mostrar» del modelo del campo), que se dibuja en la celda de valor; se copian sus palabras. `slot` indica el slot del elemento, cuyo contenido es el propio dibujo del valor del aplicativo — se coloca en la celda de valor en lugar del texto (`value` permanece como texto para copiar y como indicación del valor recortado; el valor dibujado no tiene enlace `href`; sin contenido en el slot se dibuja el texto). Para un valor vacío (sin texto ni icono) se muestra `empty` del punto o `empty-text`, y en ese caso no hay enlace, ni botón de copia, ni estado. `mono` escribe el valor en fuentes monoespaciadas (ruta, hash, clave), `numeric` con dígitos de una misma anchura (suma), `copy` añade el botón de copia (siempre visible), `href` convierte el valor en enlace, `status` coloca una iconografía de estado antes de él (`success`, `warning`, `error`, `info`; `neutral` o `none` no dibujan nada; `none` con icono — icono de marca única), `badge` dibuja `sf-badge` en la línea del valor (`{text, status \| scheme, icon?}`), `hint` es la línea debajo del valor, `help` coloca la etiqueta de ayuda (`sf-help-mark`) después de la etiqueta, `action` coloca un botón de enlace después del valor, en el caso de valor vacío — y «Indicar» (`{label, event?, href?}`; al hacer clic se solicita `apply`, y con `href` — `navigate`). La etiqueta del apartado es su encabezado del nivel `heading-level`, la acción se coloca al final de su encabezado. Todas las etiquetas del registro con apartados dividen una misma columna. Un punto sin firma se omite. |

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
| `sf-list-description-navigate` | `{ id: string, href: string }` | La persona pulsó el enlace de valor o el enlace de acción (acción según `href`); en el evento `{id, href}`. Este es un pedido: la página lo cancela para pasar por sí misma (router); si no se cancela, el navegador navega por `href`. El clic con una tecla modificadora o con el botón central abre el enlace en otro lugar y no pide confirmación. |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | La persona pulsó el botón de acción de un elemento o sección sin `href`: `action` — evento de acción (`edit`, si no está nombrado), `ids` y `id` — identificador del elemento o sección, `kind` — `item` o `section`. La página ejecuta la acción (abre un formulario, diálogo) y vuelve a establecer la lista. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list-description>`, contrato `smart.list-description` versión `1.4.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un grupo; se recomienda una etiqueta o `aria-label`; mediante teclado: Tab avanza según el orden de lectura según la acción de cada sección, cada marcado de ayuda, cada enlace de valor, cada botón de copia, la acción de cada punto y, con `overflow="truncate"`, según cada valor recortado; Enter avanza al enlace, copia o ejecuta la acción. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-description` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-description` |

## Véase también

- [Lista](/es/smart/content/list/) — filas con las que trabajan: selección, acciones, renombrado.
- [Requiere atención](/es/smart/feedback/list-attention/) — problemas que necesitan una persona.
- Recetas: [Ficha de registro](/es/recipes/edit/record-card/), [Finalización de la compra](/es/recipes/edit/checkout/)
