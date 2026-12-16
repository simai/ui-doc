---
title: "Estado vacío"
description: "Explica por qué una lista, un panel o una página están vacíos: no hay datos o resultados, falta acceso o se ha producido un error."
---

# Estado vacío

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

El estado vacío explica por qué no hay contenido que mostrar en una lista, un panel o una página. Cada motivo tiene un icono, un título, una explicación y, si procede, una acción.

## Ejemplo

:::example {id="smart-components/empty-state/overview" label="Cuatro motivos"}
:::

## Marcado

Basta con indicar el motivo. Si se omite `kind`, se utiliza `no-data`:

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level` (de 2 a 6, predeterminado 3) sitúa el encabezado en el nivel adecuado de la página. Una página completa suele utilizar el nivel 2 y un panel, el 3 o 4. El aspecto del encabezado es independiente del nivel. Pasa las acciones al slot `actions` mediante elementos `sf-button`.

## Variantes

### Motivo

`kind`, `icon`, `heading` · [Referencia](#atributos)

| `kind` | Icono | Título y texto predeterminados |
| :--- | :--- | :--- |
| `no-data` (predeterminado) | `inbox` | «Aún no hay datos» / «Los registros aparecerán aquí cuando estén disponibles» |
| `nothing-found` | `search_off` | «Sin resultados» / «Prueba a cambiar la búsqueda o los filtros» |
| `no-access` | `lock` | «Sin acceso» / «Contacta con el administrador» |
| `error` | `error` | «No se ha podido cargar» / «Vuelve a intentarlo», con el botón «Reintentar» |
| `first-use` | `inbox` | Primera visita a la sección: explicación y botón principal «Crear» |
| `offline` | `cloud_off` | «Sin conexión» con «Reintentar». Vuelve a intentarlo automáticamente al recuperar la conexión |
| `processing` | Indicador de carga | La tarea sigue sin intervención del usuario. Indica qué ocurre y cuánto tardará. Con `value` se muestra un anillo con el porcentaje |

Los textos predeterminados siguen el idioma de la página. Personalízalos con `icon`, `heading` y `text` para concretar el motivo, por ejemplo, «Aún no hay vehículos» y «Crea el primero». Usa `heading` para el encabezado. El atributo HTML `title` aparece como ayuda del navegador al pasar el puntero.

:::example {id="smart-components/empty-state/kinds" label="Motivos y textos personalizados"}
:::

Primera visita, conexión perdida y datos en preparación:

:::example {id="smart-components/empty-state/more-kinds" label="Estados first-use, offline y processing"}
:::

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

- `size="1/2"` dentro de una tabla o panel.
- `size="1"` es el valor predeterminado.
- `size="2"` para una página completa.

El tamaño ajusta el icono, el estilo del encabezado, el texto y los espacios. El ancho máximo es de 28 rem. Puedes modificarlo con `--sf-empty-state-max-inline-size`.

:::example {id="smart-components/empty-state/sizes" label="Tamaños del estado vacío"}
:::

### Formato compacto

`layout`, `size`, `text` · [Referencia](#atributos)

`layout="inline"`, y siempre `size="1/3"`, muestra una fila de la altura de un control 1/2, con el espaciado de una fila de lista. Contiene un icono pequeño, texto (`text` o el título del motivo) y como máximo una acción de enlace. Omite el encabezado separado. Úsalo en menús, desplegables o buscadores. Dentro de `listbox` o de un menú, colócalo fuera de los elementos de la lista para que no cuente como opción.

:::example {id="smart-components/empty-state/inline" label="Formato compacto"}
:::

## Comportamiento

### Acciones

Pasa elementos `sf-button` al slot `actions` o asigna una lista `[{id, text, appearance}]` a la propiedad `actions`. Los botones de la propiedad adoptan el tamaño del componente y emiten `sf-empty-state-action` con `{id}`. `kind="error"` ofrece «Reintentar» (`id: retry`) si no hay acciones propias. Tanto un array vacío en `actions = []` como los botones del slot `actions` sustituyen esa acción. Para recuperarla, asigna `actions = null`.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Accesibilidad

- Con `live="auto"`, el valor predeterminado, la falta de resultados y el error se anuncian con prioridad normal (`role="status"`). Los otros motivos no generan anuncios. Utiliza `live="alert"` para un error producido por una acción del usuario y `live="off"` cuando la propia aplicación emita el anuncio.
- El título es un encabezado real de nivel `heading-level`, por lo que se puede localizar mediante la navegación por encabezados.
- El icono es decorativo.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | cadena | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | Motivo que selecciona el icono, el tono, el título y el texto iniciales. first-use ofrece «Crear» (id create). error y offline ofrecen «Reintentar» (id retry). offline reintenta al recuperar la conexión. processing muestra un indicador giratorio para una tarea que avanza por sí sola o, con value, un anillo con el porcentaje. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` siempre se presenta en línea. Utiliza `1/2` en una tabla o panel y `2` para una página completa. El icono, el estilo del encabezado y el texto siguen el tamaño. El espaciado corresponde a sf-placeholder en todos los tamaños. |
| `icon` | cadena | vacío | — | Icono de sección para no-data y first-use. Usa el mismo que en el menú. El predeterminado es inbox. Para una búsqueda por filtros sin resultados, usa filter_alt_off. Los otros motivos conservan su icono predeterminado salvo que se especifique otro. |
| `heading` | cadena | vacío | — | — |
| `value` | número | — | de 0 a 100 | Solo para processing. Porcentaje completado, entero limitado a 0–100. Con un valor se muestra sf-progress-ring con el porcentaje y, sin él, un indicador giratorio. El formato en línea conserva el indicador giratorio. El nombre del atributo es provisional. |
| `text` | cadena | vacío | — | — |
| `heading-level` | entero | `3` | de 2 a 6 | Nivel del encabezado en la estructura de la página. Su aspecto depende del tamaño. |
| `layout` | cadena | `block` | `block`, `inline` | inline ofrece una fila para menús, desplegables o buscadores. Incluye un icono pequeño, texto y como máximo una acción de enlace, sin encabezado independiente. |
| `live` | cadena | `auto` | `auto`, `alert`, `off` | auto anuncia nothing-found y error con prioridad normal. alert anuncia un error producido por una acción del usuario. off deja los anuncios a la aplicación. |
| `expressive` | booleano | ninguno | — | Añade un círculo suave del color primary detrás del icono en los estados de página completa (tamaño 2) sin datos o sin resultados. Las listas, tablas y tarjetas conservan el aspecto sencillo. Se desactiva por defecto. Actívalo en los descendientes con data-sf-style="expressive" en la raíz o en un contenedor. data-sf-style="strict" restaura el aspecto sencillo. |
| `actions` | lista | — | — | — |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No expone métodos públicos.

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | Se ha activado una acción: retry para error u offline sin acciones propias y create para first-use. En offline también se emite automáticamente con auto: true al recibir el evento online de la ventana. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-empty-state>`, contrato `smart.empty-state`, versión `1.6.10` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en próximas versiones. Funciona en Studio y está pendiente de pruebas en productos. |
| Antes de cargar el código | Durante la carga, el servidor reserva el espacio con un marcador de tipo bloque (`data-sf-skeleton="block"`). Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como una región de estado con el nombre asignado por el componente. Teclado: `Tab`, `Enter` y `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## Véase también

- [Estados vacíos en componentes compuestos](/es/guide/smart-components/data/#estado-vacío)

- [Esqueleto de carga](/es/smart/feedback/skeleton/)
- [Vista de datos](/es/sets/view/table/)
- Recetas: [Estructura de administración](/es/recipes/navigate/admin-frame/), [Pie de lista](/es/recipes/find/list-bottom/), [Primeros pasos](/es/recipes/progress/onboarding-checklist/), [Carga inicial de una página](/es/recipes/progress/first-paint/), [Sección vacía y primera acción](/es/recipes/progress/empty-state/), [Lista de registros](/es/recipes/find/resource-list/) y [Filtros en un panel lateral](/es/recipes/find/filter-drawer/)
