---
title: "Estructura del panel de administración"
description: "Mantén visibles la ubicación y los destinos de navegación con una barra lateral de secciones y una cabecera con la ruta de la página. En el móvil, las secciones se abren desde el botón de menú."
---

# Estructura del panel de administración

Coloca las secciones en una barra lateral y la ruta de navegación sobre el título. Así, el usuario puede identificar su ubicación y los destinos disponibles. La aplicación usa densidad compacta. En el móvil, la barra se oculta y el botón de menú abre un panel en ese mismo lado.

## Ejemplo

Prueba el panel de una tienda Larena. Al elegir una sección, se marca como actual y cambia el título de la página. «Catálogo» despliega sus subsecciones. Reduce el ancho del ejemplo para abrir el menú desde un botón en el móvil.

:::example {id="recipes/admin-frame/overview" label="Panel de administración de la tienda" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Aplicación con secciones, como el panel de un sitio, SIMAI Pro o un área personal | Esta receta |
| Sitio, tienda o documentación | Usa la receta «Cabecera del sitio» para mostrar las secciones en una sola fila. |
| Grupos y elementos en dos columnas contiguas | Usa por ahora una sola columna con dos niveles. |

## Estados

El menú y la cabecera permanecen disponibles en todos los estados. Solo cambia el contenido de la página.

:::example {id="recipes/admin-frame/states" label="Estados de la estructura" preview=sandbox}
:::

## En el móvil

Abre el primer ejemplo con el ancho de un móvil. La barra lateral se sustituye por un botón situado a la izquierda. Al pulsarlo, se abre el mismo menú por ese lado. El panel se cierra al seleccionar una sección. La ruta sobre el título se abrevia a una línea: «… › sección superior».

## Densidad

Los paneles de administración usan densidad compacta, con filas y botones de 32 píxeles y texto de 14 píxeles. Usa densidad normal cuando lo requiera el producto, por ejemplo en un área personal del sitio. La barra de navegación mide 16 rem en ambas densidades.

:::example {id="recipes/admin-frame/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Nombra las secciones con sustantivos como «Páginas», «Pedidos» y «Copias de seguridad».
- Agrupa las opciones por finalidad, por ejemplo «Sitio» y «Administración».
- Incluye solo las páginas superiores en la ruta. El título ya identifica la página actual.
- El botón principal debe nombrar la acción, por ejemplo «Crear página».
- Si falla una sección, indica qué sigue disponible: «El servidor no ha respondido. Las demás secciones siguen funcionando».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Barra lateral de secciones | [Menú](/es/smart/navigation/menu/) | `appearance="navigation"` con grupos `{group: true, label, items}`. Usa iconos solo en el primer nivel, `current` para la sección actual y `search` para la búsqueda. |
| Ancho de la barra lateral | Estilo de la página | `16rem` en ambas densidades. Por debajo de 60 rem usa el botón de menú y el panel lateral. |
| Ruta | [Ruta de navegación](/es/smart/navigation/breadcrumbs/) | `slot="path"` y `current="none"` muestran solo las secciones superiores |
| Título, recuento y acción | [Encabezado de página](/es/smart/composite/page-header/) | `heading` y `count`. Coloca la acción principal en el slot `actions`. |
| Sin datos y error | [Estado vacío](/es/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| Botón de menú y panel | [Botón con icono](/es/smart/actions/icon-buttons/) y [Panel lateral](/es/smart/overlays/drawer/) | `aria-controls` identifica el panel. Configura `placement="inline-start"` y `controlled`. |
| Densidad | `data-sf-density="compact"` | En toda la aplicación |

## Accesibilidad

Recorrido con el teclado:

1. Tab recorre primero los elementos del menú. El lector de pantalla identifica la página actual.
2. Pulsa Intro o la barra espaciadora en el botón «Catálogo» para desplegar sus opciones. Recorre los enlaces con Tab.
3. Se recorren a continuación la ruta de navegación, el título de la página, «Crear página» y el contenido.
4. En el móvil, el botón de menú comunica si el panel está abierto. El foco permanece dentro del panel. Esc lo cierra y devuelve el foco al botón.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Menú | Navegación «Secciones del panel de administración» | `label` en el menú |
| Recuento junto a «Pedidos» | «Pedidos, 12» | Campo `count` del elemento |
| Botón de menú | «Secciones, contraído» | `aria-label`, `aria-controls` |
| Panel | Diálogo «tienda.example» | `heading` en el panel lateral |

## Buenas prácticas

:::example {id="recipes/admin-frame/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Destaca la sección actual con un fondo y una etiqueta en seminegrita.** Así se reconoce la ubicación de un vistazo.
- **Mantén estable la estructura.** Limita los estados de carga y error al contenido. El menú y la cabecera permanecen visibles.
- **Abre el panel por el lado del botón de menú.** Evita que la mano y la mirada tengan que recorrer toda la pantalla.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Estructura del panel de administración», versión ui-1ed6b6c9a040.
Reglas:
1. Toda la aplicación — data-sf-density="compact".
2. Barra lateral izquierda de 16rem con sf-menu appearance="navigation": grupos {group: true, label, items}, iconos solo en el primer nivel, dos niveles, current — sección actual; muchas secciones — search.
3. Sobre el título sf-header-page — sf-breadcrumbs slot="path" current="none": solo las secciones superiores. Número de registros — count, acción principal — sf-button slot="actions".
4. Por debajo de 60rem se oculta la barra lateral: sf-button-icon icon="menu" aria-label="Secciones" aria-controls="<id del panel>" y sf-drawer placement="inline-start" controlled con el mismo menú; al seleccionar una sección se cierra el panel.
5. Sin datos y error — sf-empty-state en el contenido; el menú y la cabecera permanecen visibles. Primera vista — sf-skeleton con la altura de las filas. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Secciones del panel de administración">
    <sf-menu appearance="navigation" label="Secciones del panel de administración" current="pages" items='[{"group":true,"label":"Sitio","items":[{"id":"pages","label":"Páginas","href":"/admin/pages","icon":"description"},{"id":"orders","label":"Pedidos","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Páginas" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"Sitio","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Crear página"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="tienda.example">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | Todas las secciones del sitio y la tienda |
| SIMAI Pro | Toda la aplicación |
| Portal simai.io | Área personal con densidad normal |

## Detalles de implementación

En el móvil, el botón de cierre queda en el extremo opuesto del panel. Usa `appearance="navigation"` para destacar con un fondo la sección actual del menú agrupado, como en el ejemplo.

## Véase también

- [Menú](/es/smart/navigation/menu/): grupos, niveles y búsqueda
- [Encabezado de página](/es/smart/composite/page-header/): ruta, recuento y acciones
- [Panel lateral](/es/smart/overlays/drawer/) para el menú móvil
