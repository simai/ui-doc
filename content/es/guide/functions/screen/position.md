---
title: "Posicionamiento respecto a un anclaje"
description: "Con SF.Position puedes anclar un panel a un botón o campo, elegir el lado y la alineación y ajustar su posición cuando llega al borde de la ventana."
---

# Posicionamiento respecto a un anclaje

Las listas desplegables, los menús, los selectores de fecha y las ayudas emergentes de SIMAI Framework se abren junto a su botón. Si no caben en el lado elegido, cambian de lado o se desplazan hacia dentro para mantenerse en pantalla. Con `SF.Position` puedes aplicar el mismo comportamiento a un panel propio. El panel sigue a su anclaje al desplazarse la página y al cambiar su tamaño.

## Uso

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // recalcular ahora
anchored.side;             // lado en el que se ha colocado el panel
anchored.stop();           // dejar de anclar el panel
```

| Opción | Función |
|:---|:---|
| `side` | Lado del anclaje: `block-end` (debajo, por defecto), `block-start`, `inline-start` o `inline-end`. En la escritura de derecha a izquierda se invierten los lados del eje en línea. |
| `align` | Alineación a lo largo del borde del anclaje: `start` (por defecto), `center` o `end`. |
| `offset` | Distancia al anclaje en píxeles o como longitud CSS, incluidas las variables. Por defecto, `var(--sf-space-1\/4)`. |
| `alignmentOffset` | Desplazamiento a lo largo del borde del anclaje. |
| `padding` | Separación respecto a los bordes de la ventana. Por defecto, `var(--sf-space-1\/2)`. |
| `flip`, `shift` | Cambian el panel de lado si no cabe y lo desplazan hacia el interior de la ventana, respectivamente. Ambas opciones están activadas por defecto. |
| `matchWidth` | Iguala el ancho del panel al del anclaje. |
| `fitHeight` | Limita la altura del panel al espacio disponible en la ventana. Activada por defecto. |
| `autoUpdate` | Recalcula la posición al desplazarse el contenido o cambiar de tamaño. Activada por defecto. |
| `topLayer` | Coloca el panel en la capa superior de la página mientras está anclado. Activada por defecto. |
| `onPosition({side, placement, x, y})` | Se ejecuta después de cada cálculo de posición. |

`anchor` devuelve `{update(), stop(), side}`. Mientras el panel está anclado, su atributo `data-sf-side` indica el lado actual. `stop()` restaura los estilos que modificó el anclaje y saca el panel de la capa superior.

Otros miembros de la API: `resolveLength(value, context)` convierte una longitud CSS a píxeles; `logicalSide` y `physicalPlacement` convierten entre lados lógicos y posiciones físicas en pantalla. `anchorReference`, `referenceRect` y `liftToTopLayer` son funciones que utiliza `anchor`.

## Disponibilidad

Forma parte del núcleo. Se puede usar en cuanto termina de ejecutarse `core.js`.

## Ejemplo

El panel se ancla al botón una sola vez. Desplaza el contenido del marco: el panel sigue al botón, pasa por encima cuando llega al borde inferior y se desplaza hacia dentro al acercarse al borde derecho. El panel indica el lado elegido en el último cálculo. En la pestaña JavaScript puedes ver la llamada a `SF.Position.anchor` que lo mantiene anclado.

:::example {id="guide/functions/position" label="Posicionamiento respecto a un anclaje" preview=sandbox log_console=true}
:::

## Casos especiales

- Si el anclaje no genera un rectángulo propio, como ocurre con un elemento Smart con `display: contents` (por ejemplo, `sf-button`), se mide el contenido que renderiza.
- `anchor` lanza un `TypeError` si el anclaje no es un elemento o el panel no es un elemento HTML. Si el lado o la alineación son desconocidos, el cálculo de `update()` se rechaza con un `TypeError`.
- Se respetan los límites de altura y ancho definidos en los estilos del panel. El anclaje solo puede reducirlos para ajustarlo a la ventana.

## Véase también

- [Ventanas y paneles](/es/guide/smart-components/layers/) — capa superior y orden de los paneles.
- [Panel emergente](/es/smart/overlays/popover/) — panel anclado listo para usar.
