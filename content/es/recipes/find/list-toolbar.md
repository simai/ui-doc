---
title: "Barra de herramientas de una lista"
description: "Agrupa la búsqueda, los filtros, las columnas, las vistas guardadas, el selector de tabla o lista y el menú del botón «Añadir» sobre una lista extensa."
---

# Barra de herramientas de una lista

Una sola barra encima de la lista permite buscar por nombre, aplicar filtros, elegir columnas, recuperar una vista guardada, alternar entre tabla y lista y crear registros. «Añadir producto», la acción más frecuente, requiere un clic. El menú del mismo botón incluye «Añadir sección» e «Importar desde un archivo».

## Ejemplo

Busca «pu-erh», abre el filtro o las columnas y elige una vista guardada en «Todos los productos». El selector situado encima del ejemplo muestra los distintos estados de la barra y de la tabla.

:::example {id="recipes/list-toolbar/overview" label="Productos" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

La tabla utiliza el componente [Vista de datos](/es/sets/view/table/) del conjunto Pro. La página define la barra y desactiva la que incorpora el componente (`toolbar="false"`).

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Hay más registros de los que caben en la pantalla y es necesario buscarlos | Búsqueda y filtro |
| El usuario suele volver a determinadas selecciones de registros | Vistas guardadas en un botón con menú después del filtro y las columnas |
| Se crean registros de dos o tres tipos y uno es el más frecuente | «Añadir…» con menú |
| Hasta veinte registros | Basta con la búsqueda. Se pueden omitir el filtro y el selector de columnas |
| Búsqueda en todo el producto | Sitúa la búsqueda en la cabecera del producto |
| Hay filas seleccionadas | Sustituye la barra por la de selección. Consulta [Selección de filas y acciones en lote](/es/recipes/remove/bulk-actions/) |

## Estados

:::example {id="recipes/list-toolbar/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil aparece solo la lista. La búsqueda ocupa una fila entera. El filtro, las columnas y «Añadir» se muestran como iconos que abren paneles desde la parte inferior. Abre el ejemplo a pantalla completa y selecciona el ancho de un teléfono.

:::example {id="recipes/list-toolbar/phone" label="Móvil" preview=sandbox}
:::

## Densidad

Las listas de administración usan la densidad compacta. Aplicar `data-sf-density="compact"` al elemento raíz reduce en un nivel el tamaño del campo, de los botones y de los espacios de la barra.

:::example {id="recipes/list-toolbar/density" label="Densidad" preview=sandbox}
:::

## Redacción

- **Búsqueda.** Indica los campos admitidos, por ejemplo, «Buscar por nombre o referencia».
- **Botón principal.** Indica qué crea, por ejemplo, «Añadir producto». El menú incluye «Añadir sección» e «Importar desde un archivo».
- **Vista guardada.** Usa nombres que el usuario reconozca, como «Mis borradores» o «Sin existencias».
- **Búsqueda sin resultados.** Explica qué ocurrió y cómo continuar. «No se han encontrado productos. Quita una condición del filtro».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Campo de búsqueda con fondo | [Campo de texto](/es/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filtro con «Aplicar (N)» y «Restablecer» | [Configuración](/es/smart/navigation/settings/) | `look="panel"` `apply="button"`. El botón interior abre el panel |
| Columnas con selección, orden, fijación y búsqueda. Los cambios se aplican de inmediato | [Configuración](/es/smart/navigation/settings/) | `look="panel"` `search`, elemento `type: 'fields'` |
| Vistas guardadas después del filtro y las columnas | [Botón](/es/smart/actions/buttons/) | `menu`. Indica la vista seleccionada en `text` y coloca «Guardar como vista…» al final |
| Tabla o lista | [Control segmentado](/es/smart/actions/segmented/) | Cambia `layout` en la tabla. La elección se guarda en la vista |
| «Añadir producto» con menú | [Botón](/es/smart/actions/buttons/) | `split`, con las acciones menos frecuentes en `menu` |
| Tabla | [Vista de datos](/es/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Espaciado | Página | 8 entre botones de un grupo (`gap-1/3`) y 16 entre grupos (`gap-1`) |

## Accesibilidad

- El campo se llama «Buscar productos». Se anuncia el resultado, por ejemplo, «Se han encontrado 12 productos».
- «Añadir producto» con menú tiene dos paradas de tabulación, una para la acción y otra para la flecha. La flecha anuncia que abre un menú.
- El selector de vista es un grupo de opciones. Usa las flechas ← y → para cambiar de vista.
- Cada panel se abre con un botón. Esc cierra el panel y devuelve el foco al botón.
- Orden del foco: búsqueda → filtro → columnas → vistas → formato de lista → «Añadir» → flecha del menú → tabla.

## Buenas prácticas

- **Un botón principal por barra.** Usa botones con borde para las demás acciones y agrupa las opciones de creación menos habituales en el menú del botón principal.
- **Identifica las vistas por su nombre.** El botón muestra el nombre de la vista activa.
- **Deja 8 entre botones y 16 entre grupos.** Separa la búsqueda, la configuración de la lista y las acciones de creación.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Barra de herramientas de una lista», versión ui-1ed6b6c9a040.
Reglas:
1. Orden: búsqueda (sf-input appearance="filled" icon-start="search") → filtro (sf-settings look="panel" apply="button") → columnas (sf-settings look="panel" search, type fields) → vistas guardadas (sf-button con menu, Texto — nombre de la vista activa) → formato de lista (sf-segmented) → «Añadir …» (sf-button split + menu).
2. Botones del grupo — gap-1/3 (8), grupos — gap-1 (16); la acción de creación se alinea al final.
3. Filtro activo — «Filtro · N» y «Restablecer».
4. Tabla Pro sf-view-table toolbar="false": su barra está desactivada, la página define la barra.
5. En el móvil — solo lista; filtro, columnas y «Añadir» como iconos, del panel — en un panel inferior. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Buscar por nombre o referencia" aria-label="Buscar productos"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filtro"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtro"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Columnas y formato de lista"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Columnas y formato de lista"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="Todos los productos"
      menu='[{"id":"all","text":"Todos los productos"},{"id":"drafts","text":"Mis borradores"},{"kind":"separator"},{"id":"save","text":"Guardar como vista…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="Formato de lista" value="table" items='[{"value":"table","label":"Tabla"},{"value":"list","label":"Lista"}]'></sf-segmented>
    <sf-button text="Añadir producto" icon-start="add" split
      menu='[{"id":"section","text":"Añadir sección"},{"id":"import","text":"Importar desde un archivo"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Dónde se utiliza

- Listas de productos, noticias y páginas en la administración de Larena.
- Tablas de SIMAI Pro.

## Detalles de implementación

El menú de acciones de cada fila se abre con densidad compacta, incluso cuando la tabla usa la densidad normal. El componente de vista de datos incorpora otros controles de búsqueda y configuración, por lo que este ejemplo desactiva su barra.

## Véase también

- [Selección de filas y acciones masivas](/es/recipes/remove/bulk-actions/)
- [Lista de registros](/es/recipes/find/resource-list/), [Filtros en un panel lateral](/es/recipes/find/filter-drawer/)
- [Configuración](/es/smart/navigation/settings/), [Vista de datos](/es/sets/view/table/)
