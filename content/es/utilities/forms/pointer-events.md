---
title: "Eventos del puntero"
description: "Controla si el elemento recibe eventos del ratón y de la pantalla táctil o deja que lleguen al elemento de debajo."
---

# Eventos del puntero

Las clases `pointer-events-none` y `pointer-events-auto` controlan la propiedad `pointer-events`. El elemento puede recibir los clics, el paso del puntero y los toques, o dejar que los reciba el contenido situado debajo. Úsalas para capas decorativas sobre botones y enlaces.

## Ejemplo

Sobre cada botón se coloca una capa semitransparente. Pasa el puntero: la capa con `pointer-events-none` deja que el botón reciba el evento, mientras que la capa con `pointer-events-auto` lo intercepta.

:::example {id="utilities/forms/pointer-events" label="Capa superpuesta a un botón"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Capa decorativa — gradiente, brillo, marco — se vuelve transparente para el indicador, para que en su bajo funcionen enlaces y botones:

```html
<div class="relative">
  <a href="/catalog/">Catálogo</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` se hereda. Para que un elemento internamente vuelva a tener el puntero dentro de este bloque, asigne `pointer-events-auto`.

El nombre de la clase repite la propiedad CSS: `pointer-events-*`. `pointer-event-none` y `pointer-event-auto` son nombres antiguos; funcionan hasta 2027-01-01.

## Limitaciones

- El elemento sigue admitiendo interacción con el teclado: puedes llegar a él con Tab y activarlo con Intro. Para deshabilitar un botón, usa el atributo `disabled`. Para deshabilitar un bloque, usa `inert`.
- En el elemento, no se activan los `pointer-events-none` y las clases `hover:`, y el estilo del cursor `cursor-*`.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Cursor](/es/utilities/interactivity/cursor/)
- [Gestos táctiles](/es/utilities/interactivity/touch-action/)
- [Opacidad](/es/utilities/filters/opacity/)
