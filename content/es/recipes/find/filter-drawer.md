---
title: "Filtros en un panel lateral"
description: "Abre los filtros de una lista en un panel lateral, indica cuántos resultados coinciden y muestra sobre la lista los filtros activos como etiquetas."
---

# Filtros en un panel lateral

Cuando se combinan filtros como estado, entrega y responsable, agrúpalos en un panel lateral que deje visible la lista. Indica cuántos registros se mostrarán y representa cada filtro aplicado con una etiqueta que se pueda quitar con un clic.

## Ejemplo

Pulsa «Filtros», marca «Pagado» y «Mensajería» o indica un precio máximo. El botón actualiza el número de pedidos. «Mostrar» aplica los filtros y cierra el panel. Las etiquetas sobre la lista permiten quitar los filtros individualmente.

:::example {id="recipes/filter-drawer/overview" label="Pedidos" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## Cuándo usarlo

- Se combinan tres o más criterios.
- La lista es larga y los filtros cambian con poca frecuencia.

Para un solo criterio con dos a cinco valores, pon un [control segmentado](/es/smart/actions/segmented/) sobre la lista, como en [Lista de registros](/es/recipes/find/resource-list/). Para reutilizar una combinación, guárdala como vista en la [vista de datos](/es/sets/view/table/).

## Estados

Los filtros activos siguen visibles al cerrar el panel: el botón dice «Filtros · 2» y cada condición tiene una etiqueta extraíble. Si no hay resultados, ofrece «Restablecer filtros» en el estado vacío. Mientras se actualiza la lista, el botón de aplicación indica actividad.

:::example {id="recipes/filter-drawer/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, «Filtros» es un icono junto a la búsqueda. El panel se abre desde abajo a todo el ancho y las etiquetas quedan debajo de la búsqueda. Prueba el ejemplo a pantalla completa con el ancho de un móvil.

:::example {id="recipes/filter-drawer/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, `data-sf-density="compact"` reduce un nivel las casillas, los controles y los botones del panel de filtros.

:::example {id="recipes/filter-drawer/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Búsqueda | [Campo de texto](/es/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Botón «Filtros» | [Botón](/es/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"` y `data-drawer="toggle"`. `aria-controls` debe apuntar al `id` del panel. |
| Panel | [Panel lateral](/es/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filtros"` |
| Criterio con varios valores | [Casilla](/es/smart/forms/checkbox/) | Dentro de `fieldset` con `legend` |
| Criterio con un solo valor | [Botones de opción](/es/smart/forms/radio/) | En `fieldset`, con «Cualquiera» como primera opción |
| Intervalo de precios | [Control de intervalo](/es/smart/forms/range-slider/) | Usa `field` y `label="Precio (€)"` en un bloque `measure-narrow`. Debajo de la pista, los campos de mínimo y máximo se reparten el ancho por igual, también a pantalla completa en el móvil. Incluye la unidad en la etiqueta y define `lower-label` y `upper-label`. |
| Acciones del panel | [Botón](/es/smart/actions/buttons/) | «Mostrar N pedidos» usa la apariencia predeterminada y se actualiza con cada selección. «Restablecer» usa `appearance="ghost"` y `scheme="on-surface"`. |
| Filtros seleccionados | [Etiqueta](/es/smart/content/tags/) | `kind="default"` y `closable`. Pon el nombre en `close-label`. Después, «Restablecer todo» con `appearance="ghost"` y `size="1/2"`. |
| Sin resultados | [Estado vacío](/es/smart/feedback/empty-state/) | En el slot `empty` de la lista, usa `kind="nothing-found"` y «Restablecer filtros». |

## Accesibilidad

- El botón «Filtros» identifica el panel que abre mediante `aria-controls` e indica el número de criterios: «Filtros, 2 seleccionados».
- El panel es un diálogo llamado «Filtros». `Escape` lo cierra y devuelve el foco al botón.
- Agrupa los criterios en `fieldset` con `legend`.
- Nombra tanto los tiradores como los campos: «Precio mínimo» y «Precio máximo».
- Nombra el botón de cada etiqueta, por ejemplo «Quitar: Pagado». Anuncia cuántos pedidos coinciden al aplicar los filtros.

## Buenas prácticas

:::example {id="recipes/filter-drawer/do-dont" label="Buenas prácticas"}
:::

- **Mantén visibles los filtros activos.** Las etiquetas sobre la lista explican por qué se ven menos registros.
- **Anticipa el resultado.** «Mostrar 3 pedidos» indica qué ocurrirá. «Sin pedidos» permite evitar una búsqueda vacía.
- **Distingue las acciones.** Destaca «Mostrar» y usa una apariencia discreta para «Restablecer».
- **Mantén visible la lista.** El panel no modal (`modal="false"`) queda a su lado y conserva el contenido sin oscurecer.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Filtros en un panel lateral», versión ui-1ed6b6c9a040.
Reglas:
1. Panel — sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filtros"; botón — sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<id del panel>".
2. Criterio con varios valores — sf-checkbox en fieldset con legend; de uno solo — sf-radio en fieldset, primera opción «Cualquiera».
3. Acciones al final del panel: «Mostrar N <registros>» (apariencia predeterminada, N se recalcula con cada selección; si es cero — «<Registros> ninguno») y «Restablecer» appearance="ghost" scheme="on-surface". Evita «Aplicar».
4. Filtros activos — sobre la lista: sf-tag kind="default" closable con close-label, después sf-button appearance="ghost" scheme="on-surface" size="1/2" «Restablecer todo». Sin filtros — omite la fila.
5. Sin resultados — sf-empty-state slot="empty" kind="nothing-found" con la acción «Restablecer filtros».
6. El panel puede trasladar su contenido: busca los campos cuando se produzca el evento, los controladores — con document.
7. Precio — sf-slider-range field label="Precio (€)" lower-label="Precio mínimo" upper-label="Precio máximo": en el bloque class="measure-narrow" campos «desde» y «hasta» se colocan bajo la pista en cualquier panel, también a pantalla completa en el móvil; escribe la unidad en la etiqueta, en lugar de en suffix. Precio, diferente de los extremos, — etiqueta «hasta 50,00 €». -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Número o cliente" aria-label="Buscar pedidos"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtros" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Filtros seleccionados">
    <sf-tag kind="default" closable text="Pagado" close-label="Quitar filtro «Pagado»"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Restablecer todo"></sf-button>
  </div>
  <sf-list id="orders" label="Pedidos">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Ningún pedido coincide con estos filtros."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filtros">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Estado</legend>
        <sf-checkbox name="status" value="new" label="Nuevo"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Pagado" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Entrega</legend>
        <sf-radio name="delivery" value="any" label="Cualquiera" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Mensajería"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Precio (€)" min="0" max="200" step="5" value="0,200" field lower-label="Precio mínimo" upper-label="Precio máximo" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="Mostrar 3 pedidos"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Restablecer"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## Véase también

- [Lista de registros](/es/recipes/find/resource-list/) para filtrar por un solo criterio
- [Estado vacío y primera acción](/es/recipes/progress/empty-state/)
