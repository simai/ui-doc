---
title: "Espacio de trabajo"
description: "Una pantalla de aplicación con barra de navegación, lista, área principal y panel que adapta su distribución al ancho del contenedor."
---

# Espacio de trabajo

El **espacio de trabajo** organiza una pantalla de aplicación en una barra de navegación, una lista, un área principal y un panel. Por ejemplo, puede mostrar una lista de conversaciones, la conversación abierta y una vista de su fuente. Responde al ancho del bloque que lo contiene, por lo que funciona tanto dentro de otra página como en una barra lateral. Los estilos están en `core.css` y el comportamiento en `core.js`. No necesita recursos adicionales.

## Ejemplo

:::example {id="guide/workspace/overview" label="Lista, conversación y panel"}
:::

## Marcado

Las regiones son hijos directos de `.sf-workspace`, en el siguiente orden. Todas son opcionales. El orden del marcado determina el orden de lectura y de navegación con `Tab`. El espacio de trabajo ocupa la altura del padre y cada región tiene su propio desplazamiento.

- `.sf-workspace-rail`: barra de navegación.
- `.sf-workspace-list`: lista.
- `.sf-workspace-main`: área principal, que contiene el botón `.sf-workspace-back`.
- `.sf-workspace-panel`: panel.

## Cómo se adapta al ancho

| Ancho del bloque | Regiones visibles |
|:---|:---|
| A partir del umbral ancho (64rem) | Barra, lista, área principal y panel abierto en paralelo |
| A partir del umbral intermedio (40rem) | Barra, lista y área principal en paralelo. El panel abierto se superpone |
| Por debajo del umbral intermedio | Lista con la barra o área principal. El panel abierto se superpone |

Las consultas de contenedor no leen variables, por lo que los umbrales se configuran con clases. Para el intermedio: `sf-workspace--split-g6`, `-h0`, `-h2` y `-h4` (32, 40, 48 y 56rem; por defecto `h0`). Para el ancho: `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0` y `-i2` (56, 64, 72, 80 y 96rem; por defecto `h6`). El umbral intermedio debe ser menor que el ancho.

Los anchos de las regiones se controlan mediante variables públicas:

| Variable | Valor predeterminado | Función |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | Ancho de la barra de navegación. Por defecto se ajusta al contenido |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | Ancho de la lista cuando se muestra junto al área principal |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Ancho del panel tanto en columna como superpuesto |
| `--sf-workspace-gap` | `var(--sf-0)` | Separación entre regiones |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Color de la línea entre regiones |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Fondo del panel superpuesto |

El área principal ocupa el espacio restante. En documentos de derecha a izquierda, la barra aparece a la derecha y el panel se abre desde la izquierda.

## Estado

Los atributos de `.sf-workspace` controlan el estado:

- `data-sf-workspace-view="list"` o `"main"` determina qué región se muestra en el diseño estrecho. El valor predeterminado muestra la lista. A partir del umbral intermedio no tiene efecto.
- `data-sf-workspace-panel="open"` abre el panel. Si se omite, el panel permanece oculto en cualquier ancho. Un panel abierto se mantiene abierto al cambiar el ancho.
- `data-sf-workspace-list="hidden"` oculta la lista en cualquier ancho. Por ejemplo, una barra lateral puede mostrar una única conversación. En este caso también se oculta el botón «Volver».

## Vista estrecha y botón «Volver»

`.sf-workspace-back` solo aparece en un bloque estrecho cuando se muestra el área principal y hay una lista a la que volver. Al pulsarlo se muestra la lista sin necesidad de llamar a ningún método. Para gestionar el clic por tu cuenta, llama a `preventDefault()`.

Marca la fila abierta con `aria-current`. Al volver a la lista, esa fila recibe el foco. Al entrar en el área principal, el foco pasa al botón «Volver». El foco solo se traslada si se oculta la región en la que estaba.

## Panel superpuesto

Por debajo del umbral ancho, el panel se desliza sobre el área principal y oscurece el resto del espacio de trabajo. Mientras está superpuesto se comporta como un [panel deslizante](/es/smart/overlays/drawer/):

- El foco pasa al interior del panel.
- Las demás regiones quedan inactivas (`inert`) y `Tab` permanece dentro del panel.
- `Escape` cierra el panel si es la capa superior. También se cierra al pulsar el fondo oscurecido.
- Al cerrar, el foco regresa al elemento que abrió el panel.

Con `prefers-reduced-motion: reduce` se muestra sin animación.

## Uso desde un script

```js
const workspace = SF.workspace(element);
workspace.show('main');   // o 'list'
workspace.panel(true);    // abrir; panel(false) cierra y panel() alterna
workspace.view;           // 'list' o 'main'
workspace.panelOpen;      // true o false
workspace.layout;         // 'narrow', 'split' o 'wide'
```

Los atributos funcionan del mismo modo. El núcleo los observa en cada `.sf-workspace`. Si insertas más tarde un espacio de trabajo con el panel ya abierto, la primera modificación de un atributo, el primer clic o una llamada a `SF.workspace(element)` lo inicializan. En ese caso, llama explícitamente a esta función. No se observan espacios de trabajo dentro de un DOM en la sombra.

El elemento emite los siguientes eventos, que se propagan con independencia de cómo haya cambiado el estado:

- `sf-workspace-view` con `detail: {view}` al cambiar la vista visible.
- `sf-workspace-panel` con `detail: {open}` al abrir o cerrar el panel. Cambiar entre columna y superposición sin abrirlo ni cerrarlo no emite el evento.

En el ejemplo, los botones llaman a `show()` y `panel()`. Debajo del espacio de trabajo se muestran `view`, `panelOpen` y `layout`, y el registro presenta los eventos. Reduce el ancho con el control de tamaño: en la vista estrecha solo se muestra una pantalla y el panel se superpone.

:::example {id="guide/workspace/script" label="Controlar el espacio de trabajo desde un script" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
