---
title: "Dispositivo: disposición y puntero"
description: "SF.device identifica la disposición phone o desktop según el espacio disponible y el puntero coarse o fine, y filtra elementos por su propiedad devices."
---

# Dispositivo: disposición y puntero

`SF.device` permite aplicar dos criterios independientes de la guía de [pantallas táctiles](/es/guide/size-and-type/touch-screens/). El primero es la **disposición** del componente: `phone` o `desktop`. El segundo es el tipo de **puntero** de la página: `coarse` para el uso táctil sin ratón, o `fine` para el puntero preciso. Con el mismo objeto puedes filtrar los elementos que declaran la propiedad `devices`.

## Uso

```js
SF.device.layoutOf(element);          // 'phone' con menos de 600 px disponibles; en caso contrario, 'desktop'
SF.device.pointer();                  // 'coarse' o 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // elementos visibles en la disposición móvil
SF.device.markDevices(items, {nowrap: ['desktop']});       // marcas de disposición propias del componente
```

| Miembro | Función |
|:---|:---|
| `PHONE_BELOW` | Vale `600`. Si el espacio disponible tiene menos de 600 px de ancho, el componente usa la disposición `phone`. |
| `LAYOUTS` | Nombres de las disposiciones: `['phone', 'desktop']`. |
| `COARSE_QUERY` | Consulta de medios para el puntero de baja precisión: `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | Si recibe un elemento, calcula la disposición según el ancho disponible; si recibe un número, usa ese ancho. Si recibe `phone` o `desktop`, devuelve el mismo valor. |
| `layoutOfWidth(width)` | Devuelve la disposición para un ancho. Con `0` o sin medida, por ejemplo antes de que el navegador calcule el tamaño del elemento, devuelve `desktop`. |
| `layoutPlace(element)` | Devuelve el propio elemento o su ancestro más cercano con `container-type`, incluso si debe atravesar una raíz de Shadow DOM. Devuelve `null` si se toma la página como referencia. |
| `watchLayout(element, callback)` | Llama a `callback(layout)` cuando cambia la disposición. No lo llama al iniciar la observación. Devuelve una función `stop()`. |
| `pointer()` | Devuelve `'coarse'` si se cumple `COARSE_QUERY`; de lo contrario, `'fine'`. |
| `watchPointer(callback)` | Llama a `callback(pointer)` cuando cambia el puntero. Devuelve `stop()`. |
| `devicesOf(item)` | Devuelve las disposiciones asociadas al elemento. `devices` admite un array o una cadena con valores separados por espacios; se descartan los desconocidos. Un resultado `null` indica que el elemento es visible en todas las disposiciones. |
| `inLayout(item, layout)` | Indica si el elemento es visible en esa disposición. |
| `itemsInLayout(items, layout, {options})` | Devuelve los elementos visibles. Aplica el mismo filtro a los `items` anidados y, con `options: true`, también a `options`. Conserva intactos los elementos originales. |
| `markDevices(items, marks)` | Aplica las marcas del componente, como `{id: ['desktop']}` en un objeto o `Map`, a los elementos sin una propiedad `devices` propia, incluidos los anidados. Las marcas del autor tienen prioridad. Devuelve elementos nuevos. |

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto termina de ejecutarse `core.js`. El objeto se incorporó en `core.runtime` 1.69.0. Si tu código debe funcionar con versiones anteriores, comprueba `window.SF?.device`.

## Ejemplo

Usa los botones para ajustar el ancho del contenedor a 320, 480 o 720 píxeles. Cuando su ancho real alcanza los 600 píxeles, la disposición cambia de `phone` a `desktop`. En un dispositivo táctil sin ratón, el indicador de puntero muestra `coarse`.

:::example {id="guide/functions/device" label="Disposición y puntero" preview=sandbox log_console=true}
:::

## Casos especiales

- Se mide el espacio del componente. En una columna lateral estrecha, el componente usa `phone` aunque la página sea ancha.
- Un componente anfitrión que ya conoce su disposición puede pasar el nombre directamente. Así funciona el atributo `device` de [Ajustes](/es/smart/navigation/settings/#móvil-y-escritorio).
- El módulo no guarda estado. La copia incluida en un conjunto de componentes devuelve el mismo resultado que la del núcleo.

## Véase también

- [Pantallas táctiles](/es/guide/size-and-type/touch-screens/) — criterios de disposición y puntero.
- [Pulsación prolongada](/es/guide/functions/screen/long-press/) — `SF.longPress`.
- [Puntos de ruptura](/es/guide/functions/screen/breakpoints/) — umbrales del ancho de ventana para JavaScript.
