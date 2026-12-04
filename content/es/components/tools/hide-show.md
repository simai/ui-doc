---
title: "Mostrar y ocultar"
description: "Componente en retirada, compatible hasta el 2027-01-01. Para una sección plegable, usa un acordeón. Para un bloque sencillo, usa details y summary."
profile: reference
---

# Mostrar y ocultar

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework retirará `sf-hide-show`. Su aspecto y comportamiento se mantienen hasta el 2027-01-01, y su primer uso en cada página se registra en `SF.deprecations`. Para marcado nuevo, elige según el contenido:

| Antes | Ahora |
| :--- | :--- |
| sección o grupo de secciones plegables con `sf-hide-show` | [Acordeón](/es/components/content/accordion/) |
| bloque sencillo «Mostrar / Ocultar» | elementos nativos `details` y `summary` |

A continuación se documenta el marcado anterior para las páginas que todavía lo usan.

## Ejemplo

:::example {id="components/hide-show/overview" label="Botones «Mostrar» y «Ocultar»"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: una raíz `sf-hide-show` que contiene los botones con el atributo `data-action` y el contenido con el atributo `data-content`.

- `data-action` admite `show`, `hide` o `toggle`. Los botones y el contenido deben estar dentro de la misma raíz. Si anidas otro `sf-hide-show`, este solo controla sus propias partes.
- Puedes incluir varios elementos de contenido. Todos se muestran u ocultan a la vez. Si no asignas `data-content`, se consideran contenido todos los descendientes de la raíz salvo los botones.
- El script escribe el estado en `data-state` en la raíz: `shown` o `hidden`.
- El componente no tiene CSS propio. El atributo nativo `hidden` oculta el contenido y las utilidades determinan la disposición.

## Variantes

### Botones

Usa dos botones, `show` y `hide`, si cada acción necesita un texto distinto. El script oculta el botón de la acción que acaba de ejecutarse y pasa el foco al segundo botón. Un solo botón `toggle` alterna el estado y permanece en su sitio.

:::example {id="components/hide-show/toggle" label="Un botón de alternancia"}
:::

## Estados

### Oculto

Para que el contenido esté oculto desde la carga inicial, aplica `data-state="hidden"` a la raíz o el atributo `hidden` al contenido. Así no se muestra brevemente antes de que se ejecute el script.

:::example {id="components/hide-show/initial-hidden" label="Oculto"}
:::

## Accesibilidad

- Cada botón recibe `aria-controls` con la lista de `id` de los elementos de contenido, y `aria-expanded` según el estado actual. El script asigna `id` a los elementos que aún no lo tienen.
- El contenido oculto recibe el atributo `hidden`, de modo que no se ve ni lo anuncian los lectores de pantalla.
- Cuando el botón pulsado de un par se oculta, el foco se mueve al otro botón.
- El texto del botón indica la acción o el contenido. Por ejemplo, «Mostrar condiciones» comunica más que «Más».

## JavaScript

El script localiza las raíces `.sf-hide-show` al cargar la página y al añadir marcado posteriormente. Antes de cada cambio, la raíz emite el evento `sf-hide-show:change`, que se propaga. En `detail` incluye `action` (`show`, `hide` o `toggle`), `hidden` y `shown` (nuevo estado). Llama a `preventDefault()` para cancelar el cambio.

:::example {id="components/hide-show/cancel" label="Cancelar la ocultación"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

El componente registra la clase `HideShow`. `new HideShow(root).init()` inicializa la raíz manualmente. Los métodos `show()`, `hide()` y `toggle()` cambian el estado y emiten el mismo evento. `SF.Loader.ready('HideShow', callback)` entrega la clase después del evento `sf-loader-init`. Las clases `sf-show`, `sf-hide` y `sf-hide-show-content` son nombres alternativos de `data-action="show"`, `data-action="hide"` y `data-content`.

## Véase también

- [Acordeón](/es/components/content/accordion/)
