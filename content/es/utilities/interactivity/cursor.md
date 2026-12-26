---
title: "Cursor"
description: "Establece el aspecto del indicador del ratón sobre el elemento: mano, prohibición, espera, arrastrar, cambiar el tamaño."
---

# Cursor

Las clases `cursor-*` definen la propiedad `cursor`, que controla la forma del puntero sobre un elemento. Úsalas cuando la etiqueta del elemento no basta para indicar que admite clics, se puede arrastrar o redimensionar, o está temporalmente deshabilitado.

## Ejemplo

### Acciones y estados

Pase el puntero por encima de la ficha: el cursor adquiere la apariencia de su clase.

:::example {id="utilities/interactivity/cursor" label="Cursores de acciones y estados"}
:::

### Cambio de tamaño

Flechas para los bordes y vértices que se arrastran, y para los separadores de columnas y filas.

:::example {id="utilities/interactivity/cursor-resize" label="Cursores de cambio de tamaño"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `cursor-{valor}` | `cursor: {valor}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{valor}-resize` | `cursor: {valor}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Cuando |
| :--- | :--- |
| `cursor-pointer` | elemento sin enlace o botón que responde al clic |
| `cursor-not-allowed` | acción no disponible en este momento |
| `cursor-wait`, `cursor-progress` | Se está cargando; con `progress` la interfaz permanece funcional |
| `cursor-grab`, `cursor-grabbing` | El elemento se puede arrastrar; el segundo — durante el arrastrar |
| `cursor-move` | El elemento se mueve en cualquier dirección |
| `cursor-text` | El texto puede resaltarse o editarse. |
| `cursor-help` | el elemento tiene una ayuda contextual |
| `cursor-zoom-in`, `cursor-zoom-out` | Hacer clic amplía o reduce la imagen |
| `cursor-col-resize`, `cursor-row-resize` | separador de filas o columnas |
| `cursor-{lado}-resize` | Límite o ángulo al que se tira: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Abrir tarjeta</div>
<img src="photo.jpg" alt="Foto del producto" class="cursor-zoom-in">
```

En el enlace con `href` y el botón disponible, el puntero en forma de mano lo proporciona la capa base del framework, no es necesario incluir la clase. El botón que tiene la clase `cursor-*` toma el aspecto desde la clase.

## Limitaciones

- El cursor solo existe para el ratón y el lápiz; en pantallas táctiles, la clase no muestra nada. No transmitas a través del cursor un significado que sea necesario para todos.
- `cursor-not-allowed` no prohíbe el clic: al elemento le es necesario el atributo `disabled` o un manejador que no haga nada.
- El elemento con [`pointer-event-none`](/es/utilities/forms/pointer-events/) no muestra su cursor.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Eventos del puntero](/es/utilities/forms/pointer-events/)
- [Selección de texto](/es/utilities/interactivity/user-select/)
- [Cambio de tamaño](/es/utilities/forms/resize/)
