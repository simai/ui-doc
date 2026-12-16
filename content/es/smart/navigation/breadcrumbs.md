---
title: "Ruta de navegación"
description: "Muestra la ruta desde la raíz del sitio hasta la página actual y contrae los tramos largos."
---

# Ruta de navegación

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

La ruta de navegación sitúa la página en la jerarquía del sitio. Sus enlaces llevan a las secciones superiores y el último elemento identifica la página actual. Si falta espacio, la ruta se contrae automáticamente. Puedes definirla con una cadena o con datos estructurados. Úsala a partir del tercer nivel cuando el lector necesite volver a una sección.

Para usar marcado estático sin JavaScript, consulta [ruta de navegación con clases CSS](/es/components/navigation/breadcrumbs/).

## Ejemplo

:::example {id="smart-components/breadcrumbs/overview" label="Ruta hasta un producto" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Marcado

Establecer la ruta con `items`.

```html
<sf-breadcrumbs aria-label="Ruta de navegación del producto" items="Catálogo::href=/catalog|Lámparas"></sf-breadcrumbs>
```

En la sintaxis abreviada, separa los elementos con `|`. Después de `::`, separa los campos con comas, como en `Catalog::href=/catalog|Lamps`. Puedes usar `href`, `icon`, `target`, `rel` y `aria-label`, además del indicador `disabled`. También puedes pasar un array JSON con los mismos campos y el texto en `label`, o añadir elementos hijos `<sf-breadcrumbs-item>` con los mismos atributos.

El último elemento representa la página actual. Se muestra como texto con `aria-current="page"`. Los demás elementos con `href` se muestran como enlaces. Un elemento sin URL se muestra como botón y la aplicación puede responder a su evento de activación.

## Variantes

### Icono

`separator-icon`, `home-label`, `home-icon` • [referencia de atributos](#atributos)

Usa `icon` para añadir un icono a un elemento. Con `separator-icon` puedes cambiar el separador predeterminado `chevron_right`. Usa `home-label` y `home-icon` para el primer elemento si no tiene rótulo propio.

:::example {id="smart-components/breadcrumbs/icons" label="Icono"}
:::

### Rutas largas

`max-items` • `0` predeterminado • [referencia de atributos](#atributos)

Si la ruta no cabe en una línea, los elementos intermedios se agrupan en un botón con puntos suspensivos (…). El primero y los últimos permanecen visibles. Al pulsar el botón, `item.hiddenItems` contiene los elementos ocultos. Puedes definir `max-items` a partir de 3 para contraer también las rutas que superen ese número. El valor predeterminado, `0`, no impone un límite.

:::example {id="smart-components/breadcrumbs/long-path" label="Ruta larga"}
:::

### Página actual

`current` • `last` predeterminado • [referencia de atributos](#atributos)

Con `current="last"`, el último elemento representa la página actual y se muestra como texto. Usa `current="none"` cuando el título ya identifique la página y quieras mostrar encima los enlaces a las secciones superiores. Todos los elementos con URL siguen siendo enlaces. Esta es la opción predeterminada en la cabecera de `sf-header-page`.

:::example {id="smart-components/breadcrumbs/current" label="Página actual y enlaces a las secciones superiores sobre el título"}
:::

### Secciones del mismo nivel

`siblings` • [referencia de atributos](#atributos)

Activa `siblings` para mostrar un botón de flecha después de un elemento de la ruta. El botón abre un menú con secciones del mismo nivel: por ejemplo, permite pasar de Sartenes a Cacerolas sin volver al catálogo. Indica las secciones relacionadas como una lista de objetos `{label, href}` en el campo `siblings`. Los elementos sin secciones relacionadas no muestran la flecha.

:::example {id="smart-components/breadcrumbs/siblings" label="Menú de secciones del mismo nivel"}
:::

## Estados

### Elemento desactivado

Establecer la bandera `disabled` del elemento para que no esté disponible.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Elemento desactivado"}
:::

## Comportamiento

### Activar un elemento

Al activar un elemento se emite `sf-breadcrumbs-press`, un evento cancelable que se propaga. Su `event.detail` contiene `item` (incluye `label`, `href`, `value`, `ellipsis` y otros campos), `index` (su posición entre los elementos visibles) y `items` (todos los elementos visibles). El elemento con puntos suspensivos contiene `ellipsis: true` y `hiddenItems`. El método auxiliar `onItemClick(handler)` pasa `(item, detail, event)` al manejador.

`event.preventDefault()` cancela la expansión del punto de interrogación solo. Un elemento con `href` sigue siguiendo su enlace.

En una aplicación de página única, asigna `value` al elemento y omite `href`. Se mostrará como botón y la página gestionará la navegación.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

En el ejemplo, cada elemento tiene un `value` y carece de `href`. Un enrutador sencillo muestra la sección seleccionada sin recargar la página.

:::example {id="smart-components/breadcrumbs/router" label="Navegar sin recargar la página" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Accesibilidad

- La raíz es un punto de referencia `nav` con nombre. Su nombre predeterminado se traduce al idioma de la página («Breadcrumb» en inglés). Si la página contiene varias rutas, asigna un `aria-label` distinto a cada una.
- El nombre accesible predeterminado del botón con puntos suspensivos también se traduce («Show hidden breadcrumbs» en inglés). Para cambiarlo, usa `expand-label`.
- Los enlaces y el botón con puntos suspensivos forman parte del recorrido normal con `Tab`. La página actual queda fuera del orden de tabulación y se identifica con `aria-current="page"`.
- Las tecnologías de asistencia omiten los separadores y los iconos. Si el elemento solo tiene un icono, dale un nombre en su campo `aria-label`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `current` | string | `last` | `last`, `none` | Elige qué elemento representa la página actual. Con last se toma el elemento marcado como current o, en su ausencia, el último, salvo que indique current: false. Con none, la ruta muestra las secciones superiores sobre el título y cada elemento con URL se mantiene como enlace. En la ranura path de sf-header-page el valor predeterminado es none. |
| `siblings` | boolean | false | — | Si un elemento tiene entradas del mismo nivel en items[].siblings, añade un botón a continuación para abrir un menú con ellas. Desactivado de forma predeterminada. |
| `separator-icon` | string | `chevron_right` | — | — |
| `home-icon` | string | `home` | — | — |
| `home-label` | string | vacío | — | — |
| `item-class` | string | vacío | — | — |
| `link-class` | string | vacío | — | — |
| `current-class` | string | vacío | — | — |
| `separator-class` | string | vacío | — | — |
| `container-class` | string | vacío | — | — |
| `expand-label` | string | — | — | Si se deja vacío, se usa el texto del idioma de la página («Show hidden breadcrumbs» en inglés). |
| `expand-on-ellipsis` | boolean | true | — | Indica si al pulsar «…» se abre un menú con los elementos ocultos. Con false, la página gestiona por su cuenta el evento sf-breadcrumbs-press. |
| `max-items` | integer | `0` | 0 o superior | Número máximo de elementos visibles (3 o más): se muestran el inicio, los puntos suspensivos y el final. El valor predeterminado es 0, sin límite. En ese caso, la ruta solo se contrae cuando no cabe en una línea. |
| `aria-label` | string | vacío | — | Si se deja vacío, se usa el texto del idioma de la página («Breadcrumb» en inglés). |
| `items` | array | `[]` | — | — |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `getCapturedItems()` | array de objetos | Lee los elementos hijo sf-breadcrumbs-item y devuelve objetos con los campos label, href, icon, current, active, disabled, ellipsis, target, rel, itemClass, containerClass, ariaLabel, value y hiddenItems. |
| `getDisplayItems(items?: array)` | array de objetos | Devuelve los elementos tal como se muestran. Si el menú está cerrado, agrupa bajo un único elemento de puntos suspensivos las entradas ocultas por max-items o por falta de espacio. Vuelve a numerar los elementos y marca como actual uno como máximo. |
| `setState(nextState?: object)` | object | Escribe cada clave como atributo del componente (de camelCase a kebab-case). Serializa los arrays como JSON, escribe un atributo vacío para true y elimina el atributo para false, null o undefined. Devuelve el elemento. |
| `onItemClick(handler: function, options?: object\|boolean)` | object | Añade un manejador para sf-breadcrumbs-press que recibe (item, detail, event). Devuelve el elemento. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-breadcrumbs>`, contrato `smart.breadcrumbs` versión `1.2.11` |
| Distribución | Versión del framework `ui-22467e65a6a9` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio con un esqueleto de línea (`data-sf-skeleton="line"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Punto de referencia de navegación. Proporciona un rótulo o `aria-label`. Usa `Tab` para recorrer la ruta, `Enter` en los enlaces y `Enter` o `Space` en el botón con puntos suspensivos. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/breadcrumbs` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-breadcrumbs` |

## Véase también

- [Pasos](/es/smart/navigation/steps/) muestra etapas de un proceso secuencial.
- [Árbol](/es/smart/navigation/tree/) muestra toda una jerarquía a la vez.
- [Ruta de navegación con clases CSS](/es/components/navigation/breadcrumbs/) representa la misma ruta con marcado estático.
- Recetas: [Entorno de administración](/es/recipes/navigate/admin-frame/), [Tarjeta de registro](/es/recipes/edit/record-card/), [Lista de registros](/es/recipes/find/resource-list/)
