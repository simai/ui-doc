---
title: "Cabecera del sitio"
description: "Reúne el logotipo, las secciones, la búsqueda, el idioma, el tema y el carrito en una fila. En el móvil, desplaza las secciones al menú."
---

# Cabecera del sitio

Reúne el logotipo, las secciones y las herramientas en una sola fila. El visitante puede orientarse, abrir una sección, buscar o cambiar el idioma y el tema. En el móvil, las secciones pasan al menú y la búsqueda y el carrito permanecen en la cabecera.

## Ejemplo

Esta tienda vende bombas de agua. La flecha junto a «Catálogo» despliega sus subsecciones. Abre la búsqueda con la lupa o con ⌘K / Ctrl+K y busca «bomba». Activa «Búsqueda no disponible» para ver el error dentro del diálogo sin interrumpir la navegación.

:::example {id="recipes/site-header/overview" label="Tienda «Aquabur»" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Sitio web, tienda, documentación o portal | Esta receta |
| Aplicación con secciones, como un panel de administración o un área personal | Usa la receta «Estructura del panel de administración» para mostrar las secciones en una barra lateral. |
| Más de siete secciones en el primer nivel | Aplica `overflow="more"` al menú. Las secciones que no caben pasan a «Más» y la que contiene la página actual permanece en la fila. |
| Sitio en un solo idioma | Omite el selector de idioma. |
| Sitio sin tienda | Omite el carrito. Conserva la búsqueda, el idioma y el tema. |

## Estados

:::example {id="recipes/site-header/states" label="Estados de la cabecera" preview=sandbox}
:::

Muestra los errores de búsqueda en el diálogo correspondiente. Para probarlo, activa «Búsqueda no disponible» en el primer ejemplo y abre la búsqueda.

## En el móvil

Abre el ejemplo con el ancho de un móvil. Las secciones y el idioma pasan al menú. En la fila quedan la búsqueda, el tema, el carrito y ☰. En la tableta y el escritorio, el idioma va entre la búsqueda y el tema. El selector de idioma es un botón con menú (`mode="menu"`). Colócalo en el slot `tools` con las clases `hidden sm:inline-flex` y añade un segundo selector al slot `actions` con la clase `sm:hidden` para mostrarlo dentro del menú. Por defecto, el botón de menú queda a la izquierda. En la tienda va a la derecha, después del carrito. El panel se abre por el mismo lado y el botón de cierre ocupa el lugar del botón de menú.

:::example {id="recipes/site-header/phone" label="Botón de menú a la izquierda y a la derecha" preview=sandbox}
:::

## Densidad

Los sitios públicos usan densidad normal. Aplica densidad compacta al contenedor de una cabecera estrecha, por ejemplo en un catálogo o una documentación.

:::example {id="recipes/site-header/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Nombra las secciones con los mismos sustantivos que sus páginas, como «Catálogo», «Entrega» y «Contacto».
- Indica qué se puede buscar, por ejemplo «Buscar una bomba, un filtro o un artículo».
- Da un nombre accesible a los botones sin texto, como «Buscar» y «Carrito». Acompaña el recuento del carrito de su significado, por ejemplo «productos en el carrito».
- Deja claro que el error afecta a la búsqueda y que la cabecera sigue disponible: «Búsqueda no disponible. Inténtalo más tarde».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Cabecera | [Cabecera del sitio](/es/smart/composite/site-header/) | Slots `brand`, `nav` y `tools`. Para la tienda, `menu-placement="inline-end"`. |
| Logotipo | Enlace | `slot="brand"` enlaza con la portada |
| Secciones | [Menú](/es/smart/navigation/menu/) | `orientation="horizontal"` y `appearance="navigation"`. La flecha abre el panel de subsecciones. `current` identifica la sección actual. |
| Herramientas | [Botón con icono](/es/smart/actions/icon-buttons/) e [Idioma](/es/smart/navigation/language/) | En el slot `tools`, coloca búsqueda, idioma, tema y carrito en ese orden. El botón del menú va al final. Usa `gap-1/3` para separarlos. |
| Idioma en el móvil | [Idioma](/es/smart/navigation/language/) | En el slot `actions`, aplica la clase `sm:hidden` para mostrar el idioma en el menú ☰ con las secciones. En la fila, usa las clases `hidden sm:inline-flex`. |
| Tema | [Botón con icono](/es/smart/actions/icon-buttons/) | `theme-cycle` utiliza un botón que recorre los temas: primero el opuesto al visible, después el otro y por último el del sistema. |
| Búsqueda | [Búsqueda](/es/smart/composite/search/) | Diálogo `sf-search` con datos de `provider`. Atajo ⌘K / Ctrl+K. |

## Accesibilidad

Recorrido con el teclado:

1. Tab recorre el logotipo, las secciones, la búsqueda, el idioma, el tema y el carrito. En el móvil, el idioma está en el menú ☰. Las secciones con subsecciones tienen un enlace y un botón de flecha independiente.
2. Intro o la barra espaciadora sobre la flecha abre el panel. Esc lo cierra y devuelve el foco a la flecha.
3. ⌘K / Ctrl+K abre la búsqueda desde cualquier punto. La primera pulsación de Esc borra la consulta y la segunda cierra el diálogo.
4. En el móvil, el botón de menú indica el estado del panel. El foco permanece dentro al abrirlo. El botón de cierre lo cierra y devuelve el foco al botón de menú.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Sección actual | «Catálogo, página actual» | `current` en el menú |
| Carrito | «Carrito, 2 productos en el carrito» | `aria-label` y `badge-label` |
| Tema | «Tema: claro. Pulsar para activar el oscuro» | `theme-cycle` |
| Idioma | «Idioma del sitio: español» | `label` en el selector de idioma |
| Diálogo de búsqueda | Diálogo «Buscar en la tienda» | `label` en la búsqueda |

## Buenas prácticas

:::example {id="recipes/site-header/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Usa un único botón de tema.** El botón cíclico ocupa un solo lugar y su nombre indica qué tema se aplicará al pulsarlo.
- **Deja el carrito al final.** Coloca primero la búsqueda, luego las preferencias y por último el carrito como acción principal de la tienda. En el móvil, el botón de menú va después.
- **Enlaza el logotipo con la portada.** Así puedes omitir «Inicio» de la lista de secciones.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Cabecera del sitio», versión ui-1ed6b6c9a040.
Reglas:
1. Cabecera — sf-header-site; logotipo — enlace a la portada en slot="brand".
2. Secciones — sf-menu orientation="horizontal" appearance="navigation", current en la sección actual; más de siete secciones — overflow="more".
3. Herramientas en slot="tools", en este orden: búsqueda · idioma · tema · carrito; en un sitio sin tienda — búsqueda · idioma · tema. Separación gap-1/3.
4. Tema — sf-button-icon theme-cycle (un solo botón). Idioma — sf-language mode="menu"; omítelo si el sitio tiene un único idioma.
5. En el móvil, el idioma pasa al menú ☰: en slot="tools" se coloca dentro de un contenedor class="hidden sm:inline-flex", segundo sf-language — en slot="actions" con class="sm:hidden". En tabletas y ordenadores, el selector de idioma se mantiene en la fila.
6. Botón de menú en el móvil: a la izquierda por defecto; en una tienda menu-placement="inline-end" — a la derecha, al final, después del carrito.
7. En los botones sin texto aria-label; en el recuento del carrito badge-label.
8. Búsqueda — sf-search con provider; los errores de búsqueda aparecen en su diálogo, la cabecera sigue funcionando. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Secciones de la tienda" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Catálogo","href":"/catalog/"},{"id":"delivery","label":"Entrega","href":"/delivery/"},{"id":"contacts","label":"Contacto","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Búsqueda"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="es en" mode="menu" label="Idioma del sitio"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Carrito" badge-count="2" badge-label="productos en el carrito"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="es en" mode="menu" label="Idioma del sitio"></sf-language></div>
</sf-header-site>
<sf-search label="Buscar en la tienda" placeholder="Buscar una bomba, un filtro o un artículo"></sf-search>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| simai.io y sitios de SIMAI | Cabecera de todas las páginas |
| Sitios y tiendas de Larena | Cabecera del tema del sitio |
| Docara | cabecera de la documentación con el botón de menú a la izquierda |
| ui-effects | Cabecera del catálogo de efectos |

## Botón de idioma

El selector de idioma combina un icono con «ES ▾». En el móvil pasa al menú ☰. La búsqueda, el tema y el carrito permanecen visibles.

## Véase también

- [Cabecera del sitio](/es/smart/composite/site-header/): configuración completa
- [Menú](/es/smart/navigation/menu/): secciones y subsecciones
- [Búsqueda](/es/smart/composite/search/): diálogo y datos
