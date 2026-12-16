---
title: "Lista de registros"
description: "Organiza sitios, pedidos o usuarios en una vista de administración con recuento, acción principal, búsqueda, filtro por estado y filas que abren el registro."
---

# Lista de registros

Esta pantalla de administración reúne los registros de un mismo tipo, como sitios, pedidos, usuarios o mensajes. La cabecera muestra el total de registros y una acción principal. Debajo aparecen la búsqueda, los filtros y las filas. Pulsa una fila para abrir el registro y utiliza su menú para las demás acciones.

## Ejemplo

Busca «blog» o elige «Con incidencias». Una búsqueda sin coincidencias muestra un estado vacío con el botón «Mostrar todos». Pulsa una fila para abrirla. Cada fila incluye el menú «⋯».

:::example {id="recipes/resource-list/overview" label="Sitios" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## Cuándo usarlo

- Hay más registros del mismo tipo de los que caben en la pantalla y el usuario busca uno para abrirlo.
- Cada registro tiene un nombre y una segunda línea breve, por ejemplo, dominio y tipo, autor y fecha o importe y cliente.

Si hay que comparar varias columnas, como importes, fechas y responsables, usa la tabla de la [Vista de datos](/es/sets/view/table/). Para mostrar de tres a cinco registros sin búsqueda, coloca una [Lista](/es/smart/content/list/) en una tarjeta y omite la cabecera de página.

## Estados

La lista tiene cuatro estados. Si todavía no hay registros, muestra un estado vacío con «Crear». Si la búsqueda no devuelve resultados, indica qué se buscó y ofrece un botón para ver todos los registros. Durante la carga, reserva el espacio de las filas con marcadores de posición. Si falla la carga, muestra un mensaje de error con «Reintentar».

:::example {id="recipes/resource-list/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el teléfono, la cabecera conserva el número de registros y el icono «Crear». La búsqueda ocupa una fila completa y el selector aparece debajo a todo lo ancho. Las filas de la lista mantienen su contenido. Abre el ejemplo a pantalla completa y elige el ancho de un teléfono.

:::example {id="recipes/resource-list/phone" label="Móvil" preview=sandbox}
:::

## Densidad

La pantalla de administración usa densidad compacta. `data-sf-density="compact"` en el elemento raíz reduce un nivel el tamaño del campo, el selector, los botones y las filas.

:::example {id="recipes/resource-list/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Título, ruta de navegación y total | [Encabezado de página](/es/smart/composite/page-header/) | `heading`, `count`. Coloca la [Ruta de navegación](/es/smart/navigation/breadcrumbs/) en el slot `path` |
| Acción principal | [Botón](/es/smart/actions/buttons/) | En el slot `actions`, con el estilo predeterminado de relleno del color principal. Solo una por pantalla |
| Acción secundaria | [Botón](/es/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Búsqueda | [Campo de texto](/es/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filtro | [Control segmentado](/es/smart/actions/segmented/) | Control con un indicador y dos o tres opciones breves con `count`. Deben caber en una sola fila en el teléfono |
| Filas | [Lista](/es/smart/content/list/) | El script define las filas mediante `text`, `supporting` y `icon`. Reserva `badge` para los registros con incidencias. El menú de cada fila usa `actions` |
| Sin resultados | [Estado vacío](/es/smart/feedback/empty-state/) | En el slot `empty` de la lista, con `kind="nothing-found"` y una acción «Mostrar todos» |

Usa `data-sf-density="compact"` en la raíz de la pantalla de administración para reducir un nivel el tamaño de todos los elementos a la vez. Consulta [Densidad](/es/guide/size-and-type/density/).

## Accesibilidad

- Da al campo el nombre «Buscar sitios». Anuncia el resultado, por ejemplo, «Se han encontrado 3 sitios».
- «Todos / Con incidencias» forma un grupo de opciones que se recorre con las flechas ← y →.
- Cada fila tiene una parada de `Tab`. `Enter` abre el registro. El menú «⋯» es un botón aparte que se llama «Acciones del sitio».
- La insignia comunica el problema también mediante texto, por ejemplo, «Certificado» o «Sin copia».
- Orden del foco: ruta de navegación → «Exportar» → «Crear sitio» → búsqueda → selector → filas.

## Buenas prácticas

:::example {id="recipes/resource-list/do-dont" label="Buenas prácticas"}
:::

- **Una sola acción con relleno.** «Crear» es el único botón con relleno del color principal. «Exportar» e «Importar» tienen borde para que la acción principal destaque.
- **Reserva las insignias para las incidencias.** Identifica los sitios detenidos, aquellos con un certificado a punto de caducar y los que carecen de copia. Repetir «En funcionamiento» en todas las filas dificulta detectar los problemas.
- **La propia fila abre el registro.** Así puedes omitir el botón «Abrir». Agrupa las otras acciones, incluidas las de riesgo, en el menú «⋯».

## Bloque para el asistente de IA

Copia el bloque completo, que reúne el marcado de la pantalla y sus reglas de composición.

```html
<!-- Receta SIMAI Framework «Lista de registros», versión ui-1ed6b6c9a040.
Reglas:
1. Raíz del panel de administración — data-sf-density="compact".
2. sf-header-page: heading — tipo de registro, count — cantidad; ruta — sf-breadcrumbs en slot="path".
3. En slot="actions" un botón con relleno (apariencia predeterminada) — acción principal; los demás appearance="outline" scheme="on-surface".
4. Búsqueda — sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" con aria-label; filtro — sf-segmented, dos-tres opciones breves con count (en el móvil — en una sola fila).
5. Filas — sf-list: text — nombre, supporting — una sola fila «dominio · tipo»; badge {text, tone} solo en los registros con incidencias, una sola-dos palabras.
6. Al pulsar la fila (sf-list-open) se abre el registro; botones «Abrir» se omite en la fila; otras acciones — list.actions.
7. Resultado vacío — sf-empty-state slot="empty" kind="nothing-found" con una acción, que recupera todos los registros.
8. Pide confirmación antes de eliminar — receta «Eliminar un elemento». -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Sitios" count="9">
    <sf-breadcrumbs slot="path" aria-label="Ruta de la página" items='[{"label":"Alojamiento","href":"/hosting/"},{"label":"Sitios"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Exportar"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Crear sitio"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Nombre o dominio" aria-label="Buscar sitios"></sf-input>
    <sf-segmented aria-label="Sitios que se mostrarán" value="all" items='[{"value":"all","label":"Todas","count":9},{"value":"problems","label":"Con incidencias","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Sitios">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Cambia la búsqueda o muestra todos los sitios."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Abrir sitio', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'Tienda «Viento del Norte»', supporting: 'viento-del-norte.example · Tienda', icon: 'storefront'},
    {id: 's3', text: 'Blog de viajes', supporting: 'travel-notes.example · Blog', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## Véase también

- [Ficha de registro](/es/recipes/edit/record-card/): la página que se abre desde la fila
- [Lista vacía](/es/recipes/progress/empty-state/): primera pantalla cuando aún no hay registros
- [Filtros en un panel lateral](/es/recipes/find/filter-drawer/): cuando un solo criterio de selección es insuficiente
- [Eliminar un elemento](/es/recipes/remove/delete/)
