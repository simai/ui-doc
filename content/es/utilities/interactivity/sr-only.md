---
title: "Contenido exclusivo para lectores de pantalla"
description: "Oculta el texto visualmente manteniéndolo accesible para los lectores de pantalla y permite volver a mostrarlo."
---

# Contenido exclusivo para lectores de pantalla

La clase `sr-only` oculta el elemento en pantalla, pero lo conserva en el árbol de accesibilidad para que los lectores de pantalla puedan leerlo. `not-sr-only` restablece la visualización normal. Usa estas clases para etiquetas de botones que solo muestran un icono, títulos de secciones que ya se distinguen visualmente y explicaciones destinadas a los lectores de pantalla.

## Ejemplo

En la primera botón en la pantalla solo aparece «×», el texto «Cerrar ventana» está oculto mediante la clase `sr-only`. En la segunda, el mismo texto vuelve a aparecer en la pantalla mediante la clase `not-sr-only`.

:::example {id="utilities/interactivity/sr-only" label="sr-only y not-sr-only"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-px` | `1px` |

## Uso

`sr-only` encoge el elemento hasta un píxel, recorta su contenido y lo remueve del flujo, por lo que no ocupa espacio. El elemento permanece en el DOM y en orden de lectura.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Cerrar ventana</span>
</button>
```

`not-sr-only` anula `sr-only` en el mismo elemento o en el elemento que recibió `sr-only` desde el modelo general.

| Tarea | Clase |
| :--- | :--- |
| ocultar el texto visualmente y mantenerlo accesible para los lectores de pantalla | `sr-only` |
| ocultar a todos | [`hidden`](/es/utilities/layout/display/) o el atributo `hidden` |
| ocultar el contenido a los lectores de pantalla y mantenerlo visible | atributo `aria-hidden="true"` |

## Limitaciones

- El conjunto no tiene prefijos de ancho de pantalla ni de estado: `focus:not-sr-only` no. El enlace «Ir al contenido», que aparece al obtener el foco, se define como su propia regla `:focus`.
- No ocultes los elementos a los que se puede acceder con la tecla Tab: el foco llegará a un punto invisible.
- Dentro de `sf-button`, la clase `sr-only` también oculta visualmente la etiqueta. Su declaración `position: absolute !important` tiene prioridad sobre `position: relative` en la regla `.sf-button > *`. El lector de pantalla sigue reconociendo el nombre del botón. Si el botón carece de etiqueta de texto, asígnale un nombre accesible con `aria-label`.

## Véase también

- [Modo de visualización](/es/utilities/layout/display/)
- [Visibilidad](/es/utilities/layout/visibility/)
- [Foco](/es/guide/size-and-type/focus/)
