---
title: "Pie de una lista"
description: "Muestra el número de registros, la posición actual y el tamaño de página. Elige entre números de página, un campo para ir a una página, «Siguiente» o «Mostrar más»."
---

# Pie de una lista

Al pie de la lista, muestra el total, la posición actual y cómo avanzar. En administración se puede escribir una página. En un catálogo, enlaza los números. Para un flujo de actividad, ofrece «Mostrar más».

## Ejemplo

En los pedidos, avanza con la flecha o escribe un número de página. «20 por página» cambia el tamaño y vuelve a la primera. Usa el selector para comparar el pie de un catálogo y el de una lista de actividad.

:::example {id="recipes/list-bottom/overview" label="Pedidos" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Lista | Pie |
| :--- | :--- |
| Tabla o lista con un total conocido en el panel de administración | Una fila: «41–60 de 240 · 20 por página ▾ · ‹ [3] de 12 ›», variante `field` |
| Catálogo o búsqueda del sitio | Números enlazados con `numbers`. Los enlaces `?page=` generados por el servidor funcionan sin JavaScript. Muestra hasta siete posiciones, cinco en el móvil. |
| Número de páginas desconocido | «Anterior / Siguiente», con `arrows`, `count-known="false"` y `has-next` |
| El servidor pagina mediante un cursor sin última página conocida | «Volver al inicio · Siguiente», variante `cursor` |
| Actividad, correo o comentarios | «Mostrar más», variante `more`, independiente de las flechas de navegación |
| Ficha de registro o artículo | Usa [Documento anterior y siguiente](/es/smart/navigation/pager/), por ejemplo «‹ 3 de 240 ›» o «Anterior / Siguiente». |

## Estados

:::example {id="recipes/list-bottom/states" label="Estados del pie de la lista" preview=sandbox}
:::

## En el móvil

Abre el ejemplo con el ancho de un móvil. En administración, la primera fila muestra «1–20 de 340» y «20 por página». La navegación queda centrada debajo. El catálogo muestra cinco posiciones y «Mostrar más» queda centrado.

:::example {id="recipes/list-bottom/phone" label="Pie de la lista en el móvil" preview=sandbox}
:::

## Densidad

En el panel, usa la densidad compacta. Los botones y el campo tienen tamaño 1/2 y menos separación. En el sitio público, usa el tamaño normal.

:::example {id="recipes/list-bottom/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Escribe el intervalo directamente: «41–60 de 240».
- Marca un total aproximado con una tilde: «~12 000». Permite consultar el exacto con «Mostrar recuento».
- Etiqueta «20 por página» y opciones de 10, 20, 50 o 100.
- Si falla la carga, explica qué falta, por ejemplo «No se han podido cargar otros 20 mensajes», y ofrece «Reintentar».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Intervalo | Línea de la página | «41–60 de 240» en un color discreto y con cifras tabulares |
| Tamaño de página | [Botón](/es/smart/actions/buttons/) | `appearance="ghost"` y `scheme="on-surface"` con `menu`. Al recibir el evento `sf-button-select`, vuelve a la primera página. |
| Enlace | [Paginación](/es/smart/navigation/pagination/) | Usa `appearance` según la lista, con `total`, `page-size` y `current`. Al definir `appearance`, el componente solo dibuja la navegación. Coloca al lado el intervalo y el tamaño de página. |
| Mostrar más | [Paginación](/es/smart/navigation/pagination/) | `appearance="more"`, con `show-more-busy` durante la carga y evento `sf-pagination-load-more` |
| Vacío | [Estado vacío](/es/smart/feedback/empty-state/) | `kind="nothing-found"`. Omite el pie. |
| Fila en el móvil | Estilo de la página | Centra la navegación en una fila aparte con `flex-basis: 100%`. |

## Accesibilidad

Recorrido con el teclado:

1. Después de la última fila, Intro abre el menú «20 por página». Las flechas e Intro eligen una opción. A continuación se recorren «Primera», «Anterior», el número de página, «Siguiente» y «Última».
2. Escribe el número de página y pulsa Intro. Si no es válido, se restablece la página actual.
3. Tras cambiar de página, conserva el foco en el botón pulsado. Después de «Mostrar más», muévelo a la primera fila nueva.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Enlace | Navegación «Páginas de pedidos» | `aria-label` |
| Número de página | «Página 5, actual» | Paginación |
| «Anterior» desactivado | «Página anterior, no disponible» | Paginación |
| Tamaño | «20 por página, menú» | Botón con `menu` |

## Buenas prácticas

:::example {id="recipes/list-bottom/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Desactiva los botones en los extremos.** Mantenerlos visibles evita cambios de ancho y pulsaciones accidentales.
- **Omite el pie en una lista vacía.** «0 de 0» y las flechas desactivadas aportan menos que un estado vacío con el siguiente paso.
- **Enlaza los números del catálogo.** Los buscadores y quienes navegan sin JavaScript pueden seguir `?page=`.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Pie de una lista», versión ui-1ed6b6c9a040.
Reglas:
1. Tipo de navegación según la lista: panel de administración — sf-pagination appearance="field"; catálogo — "numbers" con enlaces ?page= del servidor; total desconocido — "arrows" (count-known="false", has-next); cursor — "cursor"; actividad — "more" por separado y centrado.
2. Panel de administración, una sola fila: intervalo «41–60 de 240» texto sencillo en un color discreto · sf-button «Por 20» (appearance="ghost" scheme="on-surface" con menu) · sf-pagination en el extremo opuesto: si se especifica appearance solo dibuja la navegación. Separación gap-1/3.
3. En el móvil, la fila de administración — dos o: arriba, intervalo y «Por 20», debajo, navegación centrada (flex-basis: 100%).
4. Al cambiar el tamaño, vuelve a la primera página. Los botones en los extremos se desactivan, y permanecen visibles.
5. Vacío — sf-empty-state, omite el pie. Carga de más resultados — show-more-busy; error de carga — línea con el motivo y «Reintentar».
6. Densidad compacta del panel — data-sf-density="compact", size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 de 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="Por 20" icon-end="expand_more" menu='[{"id":"20","text":"Por 20"},{"id":"50","text":"Por 50"},{"id":"100","text":"Por 100"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Páginas de pedidos"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | Pedidos, páginas y usuarios: campo de página o cursor |
| Sitios y tiendas de Larena y Bitrix | Catálogo y búsqueda: números enlazados |
| Correo y chat de SIMAI Pro | Bandeja de correo: «Mostrar más» |

## Detalles de implementación

La tabla de la [vista de datos](/es/sets/view/table/) genera por sí misma una fila con el intervalo, el tamaño y la navegación. Para una lista sencilla, combina las piezas como en este ejemplo. La paginación solo gestiona el cambio de página.

## Véase también

- [Paginación](/es/smart/navigation/pagination/): variantes y configuración
- [Documento anterior y siguiente](/es/smart/navigation/pager/) para recorrer registros o artículos
- [Lista de registros](/es/recipes/find/resource-list/): pantalla completa
