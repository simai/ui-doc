---
title: "Posición de lectura"
description: "Con SF.readingPosition, un flujo de entradas, un registro o un chat conserva la posición de lectura al actualizarse y detecta cuándo se acerca un extremo."
---

# Posición de lectura

En un flujo de entradas, un registro o una conversación, el contenido cambia mientras se lee: se carga el historial por arriba y llegan entradas nuevas por abajo. `SF.readingPosition` mantiene visible lo que se estaba leyendo. Solo desplaza la columna para mostrar una entrada nueva si el lector ya estaba al final. Al acercarse a un extremo, puede solicitar otra tanda de entradas. Este comportamiento lo usan los componentes [Flujo de entradas](/es/smart/content/list-feed/) y [Lista](/es/smart/content/list/).

## Uso

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // añadir historial al principio sin mover lo que se lee
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // seguir la nueva entrada solo si ya se estaba al final
```

| Miembro | Función |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | Crea un controlador para una zona desplazable. `nearEnd` indica a cuántos píxeles del final se considera que el lector sigue abajo (96 por defecto). `nearStart` define la proximidad al inicio (240 px). `onStart` es la función que se llama cuando el inicio está cerca. |
| `watchEdge(sentinel, callback, {root, margin})` | Observa una marca cerca del extremo y llama a `callback` cuando entra en el margen indicado por `margin` (por defecto, `200px`). Devuelve una función para detener la observación. |
| `scrollerOf(node)` | Devuelve el ancestro más cercano de `node` con desplazamiento vertical, o `null` si se desplaza la página. Puedes pasar el resultado en `root`. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Valores predeterminados: 96, 240 y `'200px'`, respectivamente. |

En el controlador, `atEnd()` y `atStart()` indican si se está cerca del final o del inicio. `keep(mutate)` realiza un cambio sin desplazar lo que se lee. `toEnd({instant, settle, then})` lleva al final en el siguiente fotograma, con desplazamiento suave salvo que se indique `instant`. Llama a `check()` al desplazarse. Usa `hold()` y `release()` para suspender y reanudar los avisos de proximidad al inicio. La propiedad `element` contiene la zona desplazable y permite sustituirla.

## Disponibilidad

Forma parte del núcleo. Se puede usar en cuanto termina de ejecutarse `core.js`.

## Ejemplo

En la columna de mensajes puedes añadir una entrada al final. Si has subido para leer mensajes anteriores, la columna conserva su posición. También puedes insertar historial al principio sin mover los mensajes visibles. Desplázate hacia el inicio: el registro mostrará la llamada a `onStart`.

:::example {id="guide/functions/reading-position" label="Posición de lectura" preview=sandbox log_console=true}
:::

## Casos especiales

- Una columna que aún no se ha renderizado se considera situada al final.
- `toEnd` usa un desplazamiento suave. Si el lector ha activado la opción de reducir el movimiento (`prefers-reduced-motion: reduce`), el salto es inmediato.
- Tras sustituir la columna, `toEnd({settle: true})` suspende `onStart` durante un fotograma. Así, pasar de forma momentánea por el inicio no dispara una petición de historial.
- `check()` llama a `onStart` cada vez que se ejecuta cerca del inicio. El código que la utiliza decide si ya hay una petición en curso.
- Sin `IntersectionObserver`, `watchEdge` no hace nada. Ofrece un botón «Mostrar más».

## Véase también

- [Flujo de entradas](/es/smart/content/list-feed/) — componente con carga de entradas adicionales.
- [Lista](/es/smart/content/list/) — lista que conserva la posición de lectura al actualizarse.
