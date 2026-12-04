---
title: "Base del menú de administración"
description: "Formatea la navegación lateral de una aplicación administrativa: paneles, elementos, modo compacto."
profile: reference
---

# Base del menú de administración

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

La navegación lateral de una aplicación de administración muestra secciones con iconos. Permite abrir paneles anidados, buscar una opción por nombre, contraer el menú hasta dejar una columna estrecha y acceder a las opciones que no caben en pantalla. Para el escenario completo con búsqueda y ajustes, usa el [menú de administración Smart](/es/sets/admin/admin-menu/). Para la navegación habitual de un sitio, usa el [menú](/es/components/navigation/menu/).

## Ejemplo

:::example {id="components/admin-menu/overview" label="Menú de administración"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<aside class="sf-admin-menu">` → panel `sf-admin-menu-panel` → cabecera `sf-admin-menu-head`, búsqueda `sf-admin-menu-search`, sección `sf-admin-menu-section sf-admin-menu-main` y pie `sf-admin-menu-bottom`.

- Raíz `sf-admin-menu` con la utilidad `flex` e `aria-label`; panel — con utilidades `flex flex-col`. El ancho del panel lo define el componente.
- La cabecera `sf-admin-menu-head` contiene `sf-admin-menu-head-container` con un icono y un nombre.
- Cada sección es un `<nav>` con `aria-label`. Contiene una lista `<ul class="p-0 m-0">` con elementos `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- Punto — enlace o botón `sf-admin-menu-item flex items-cross-center` con `sf-admin-menu-item-container`: icono `sf-icon` y etiqueta en `<span>`. Después del contenedor se puede colocar un contador [Badge](/es/components/feedback/badges/).
- El nivel inferior `sf-admin-menu-bottom` mantiene los elementos hacia abajo en el panel, por ejemplo, ajustes.

## Variantes

### Panel anidado

El panel anidado es un segundo `sf-admin-menu-panel` con la clase `sf-admin-menu-panel-sub`, la sección `sf-admin-menu-main-sub` y un botón para volver `sf-admin-menu-back-button` en la cabecera. Cuando está cerrado queda fuera del borde del menú. La aplicación añade y quita `open` para mostrarlo u ocultarlo. El botón `button[data-menu="nombre"]` vincula la opción con el panel `section[data-panel="nombre"]`. Al pulsarlo, el script alterna las utilidades `inline-end-full` y `inline-end-0` en el panel.

:::example {id="components/admin-menu/submenu" label="Panel anidado de una sección"}
:::

### Modo compacto

Aplica la clase `small` al panel para reducirlo a una columna de iconos. Se ocultan las etiquetas y se centra la cabecera. El botón con el atributo `data-admin-menu-toggle` alterna entre los dos modos. Como las opciones del panel compacto no tienen una etiqueta visible, proporciónales `aria-label`.

:::example {id="components/admin-menu/compact" label="Panel normal y compacto"}
:::

### Altura limitada

Si el contenedor limita la altura del menú, extiende la raíz y el panel mediante `h-full`. El script muestra las opciones que caben y agrupa el resto bajo «Expandir». Al pulsar esta opción se muestran todas con desplazamiento y la etiqueta cambia a «Contraer». En un contenedor con altura automática se ven todas las opciones.

:::example {id="components/admin-menu/overflow" label="Altura limitada"}
:::

## Estados

El componente resalta la opción al pasar el puntero o pulsarla. Una clase o un atributo `disabled` en la opción elimina el resaltado del puntero, pero no atenúa su aspecto. Es preferible retirar una opción que no está disponible.

### Sección actual

La clase `active` resalta el punto del apartado mediante fondo. Añada un enlace `aria-current="page"`.

:::example {id="components/admin-menu/state-current" label="Sección actual"}
:::

## Accesibilidad

- La raíz es un `<aside>` con `aria-label`. Cada sección es un `<nav>` con `aria-label`.
- Añade `aria-current="page"` y la clase `active` al elemento actual.
- Oculta los iconos mediante `aria-hidden="true"`; en modo compacto, el nombre del elemento proporciona `aria-label`.
- El botón que abre el panel anidado se llama sección; el botón de retorno es aquel hacia donde se dirige.
- Puntos: enlaces y botones nativos. Tab los recorre y Enter los activa.

## JavaScript

El script inicializa cada `.sf-admin-menu`, incluidos los añadidos después de la carga. Omite las raíces dentro del componente Smart `<sf-admin-menu>`. Asocia las opciones con los paneles anidados, alterna el modo compacto y vuelve a calcular las opciones visibles cuando cambia la altura. No emite eventos.

`SF.AdminMenu.init(scope)` conecta el menú dentro de `scope`. El componente registra la clase `AdminMenu`: `SF.Loader` se muestra al evento `sf-loader-init` en `window`, y `SF.Loader.ready('AdminMenu', callback)` activa `callback` cuando el script se carga.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-admin-menu` |
| Partes | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-admin-menu`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-admin-menu-item--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## Véase también

- [Menú](/es/components/navigation/menu/)
- [Menú de administración (componente Smart)](/es/sets/admin/admin-menu/)
